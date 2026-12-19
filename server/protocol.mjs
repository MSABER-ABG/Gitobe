// Protocol analyzer: reads the traffic Gitobe recorded (HTTP responses/requests and WebSocket frames) and works out which
// protocol each exchange speaks and how its messages are laid out. Pure local analysis: no network, no process spawning.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const MAGIC = [
  [[0x1f, 0x8b], "gzip"], [[0x78, 0x9c], "zlib"], [[0x78, 0x01], "zlib"], [[0x78, 0xda], "zlib"], [[0x89, 0x50, 0x4e, 0x47], "PNG"], [[0xff, 0xd8, 0xff], "JPEG"],
  [[0x47, 0x49, 0x46, 0x38], "GIF"], [[0x25, 0x50, 0x44, 0x46], "PDF"], [[0x50, 0x4b, 0x03, 0x04], "ZIP"], [[0x00, 0x61, 0x73, 0x6d], "WebAssembly"],
  [[0x1a, 0x45, 0xdf, 0xa3], "WebM/Matroska"], [[0x52, 0x49, 0x46, 0x46], "RIFF (WebP/WAV)"], [[0x4f, 0x67, 0x67, 0x53], "Ogg"],
];
export const magicOf = (b) => { for (const [m, n] of MAGIC) if (m.every((x, i) => b[i] === x)) return n; return null; };
export function entropy(b) { if (!b.length) return 0; const c = new Array(256).fill(0); for (const x of b) c[x]++; let h = 0; for (const n of c) if (n) { const p = n / b.length; h -= p * Math.log2(p); } return +h.toFixed(2); }

// ---- schema-less protobuf wire decoder (like `protoc --decode_raw`) ----
function varint(b, i) { let r = 0n, s = 0n, n = 0; while (i + n < b.length) { const x = b[i + n++]; r |= BigInt(x & 0x7f) << s; if (!(x & 0x80)) return { v: r, n }; s += 7n; if (s > 63n) return null; } return null; }
const printable = (b) => b.length > 0 && b.every((x) => x === 9 || x === 10 || x === 13 || (x >= 32 && x < 127) || x >= 0xc2);
export function decodeProto(b, depth = 0) {
  const fields = []; let i = 0;
  while (i < b.length) {
    const k = varint(b, i); if (!k) return null; i += k.n; const num = Number(k.v >> 3n), wt = Number(k.v & 7n);
    if (num < 1 || num > 536870911) return null;
    if (wt === 0) { const v = varint(b, i); if (!v) return null; i += v.n; fields.push({ n: num, t: "varint", v: v.v.toString() }); }
    else if (wt === 1) { if (i + 8 > b.length) return null; fields.push({ n: num, t: "fixed64", v: Buffer.from(b.subarray(i, i + 8)).readBigUInt64LE().toString() }); i += 8; }
    else if (wt === 5) { if (i + 4 > b.length) return null; fields.push({ n: num, t: "fixed32", v: Buffer.from(b.subarray(i, i + 4)).readUInt32LE() }); i += 4; }
    else if (wt === 2) {
      const l = varint(b, i); if (!l) return null; i += l.n; const len = Number(l.v); if (len > b.length - i) return null; const body = b.subarray(i, i + len); i += len;
      const sub = depth < 4 && len > 1 ? decodeProto(body, depth + 1) : null;
      if (sub && sub.length && !printable([...body])) fields.push({ n: num, t: "message", v: sub });
      else if (printable([...body])) fields.push({ n: num, t: "string", v: Buffer.from(body).toString("utf8").slice(0, 120) });
      else if (sub && sub.length) fields.push({ n: num, t: "message", v: sub });
      else fields.push({ n: num, t: "bytes", v: Buffer.from(body).toString("hex").slice(0, 64), len });
    } else return null;
  }
  return fields;
}
const shapeOf = (f) => f.map((x) => `${x.n}:${x.t === "message" ? "{" + shapeOf(x.v) + "}" : x.t}`).join(",");

// gRPC / gRPC-Web framing: 1 flag byte + uint32 big-endian length + payload (flag 0x80 marks the trailers frame)
export function grpcFrames(b) {
  const out = []; let i = 0;
  while (i + 5 <= b.length) { const flag = b[i], len = Buffer.from(b.subarray(i + 1, i + 5)).readUInt32BE(); if ((flag & 0x7e) !== 0 || len > b.length - i - 5) return out.length ? out : null; out.push({ trailer: !!(flag & 0x80), compressed: flag === 1, payload: b.subarray(i + 5, i + 5 + len) }); i += 5 + len; }
  return i === b.length ? out : null;
}

const jparse = (s) => { try { return JSON.parse(s); } catch { return null; } };
const tryB64 = (s) => { try { return Buffer.from(s, "base64"); } catch { return Buffer.alloc(0); } };

// classify one HTTP exchange
export function classifyHttp(key, rec) {
  const m = key.match(/^(\w+) (\S+)/) || []; const method = m[1] || "GET", url = m[2] || ""; const ct = (rec.ct || "").toLowerCase();
  const body = tryB64(rec.body || ""); const req = rec.req || ""; const reqJ = req ? jparse(req) : null; const text = body.toString("utf8");
  const notes = []; let proto = "REST/JSON", detail = {};
  if (/graphql/i.test(url) || (reqJ && (reqJ.query || reqJ.operationName) && /(query|mutation|subscription)\s/.test(reqJ.query || ""))) { proto = "GraphQL"; detail.operation = reqJ?.operationName || (reqJ?.query || "").match(/(?:query|mutation|subscription)\s+(\w+)/)?.[1] || null; detail.kind = (reqJ?.query || "").match(/^\s*(query|mutation|subscription)/)?.[1] || "query"; }
  else if (reqJ && reqJ.jsonrpc) { proto = "JSON-RPC"; detail.method = reqJ.method; detail.version = reqJ.jsonrpc; }
  else if (/grpc-web/.test(ct) || /grpc/.test(ct)) { proto = /grpc-web/.test(ct) ? "gRPC-Web" : "gRPC"; const fr = grpcFrames(body); if (fr) { detail.frames = fr.length; const msg = fr.find((f) => !f.trailer); const d = msg && decodeProto(msg.payload); if (d) detail.shape = shapeOf(d); const tr = fr.find((f) => f.trailer); if (tr) detail.trailers = tr.payload.toString("utf8").replace(/\r?\n/g, " ").slice(0, 100); } }
  else if (/protobuf|x-protobuf|proto/.test(ct)) { proto = "Protobuf"; const d = decodeProto(body); if (d) detail.shape = shapeOf(d); else notes.push("تعذّر فك protobuf: قد يكون مضغوطًا أو مشفّرًا"); }
  else if (/msgpack/.test(ct)) proto = "MessagePack";
  else if (/event-stream/.test(ct)) proto = "Server-Sent Events";
  else if (/x-ndjson|jsonl/.test(ct)) proto = "NDJSON";
  else if (/json/.test(ct)) { const j = jparse(text); if (j && typeof j === "object") { const keys = Array.isArray(j) ? [] : Object.keys(j); const env = ["data", "result", "results", "items", "payload"].find((k) => keys.includes(k)); if (env) detail.envelope = env; if (keys.some((k) => /^(next|cursor|nextCursor|next_cursor|page|pageInfo|hasMore|has_more|total|totalCount)$/i.test(k))) detail.pagination = keys.filter((k) => /^(next|cursor|nextCursor|next_cursor|page|pageInfo|hasMore|has_more|total|totalCount)$/i.test(k)); if (keys.some((k) => /^(error|errors|message|detail|code)$/i.test(k)) && rec.status >= 400) detail.errorShape = keys.slice(0, 6); if (Array.isArray(j)) detail.array = j.length; } }
  else if (/octet-stream|binary/.test(ct) || (!/text|html|xml|css|javascript/.test(ct) && body.length && !printable([...body.subarray(0, 64)]))) {
    proto = "Binary"; const mg = magicOf(body); if (mg) detail.magic = mg; detail.entropy = entropy(body.subarray(0, 4096));
    const fr = grpcFrames(body); if (fr) { proto = "gRPC-Web-like (length-prefixed)"; detail.frames = fr.length; }
    else { const d = decodeProto(body); if (d && d.length) { proto = "Protobuf (guessed)"; detail.shape = shapeOf(d); } }
    if (detail.entropy > 7.5 && !mg) notes.push("إنتروبيا عالية: مضغوط أو مشفّر على الأرجح");
  }
  else if (/x-www-form-urlencoded/.test(ct)) proto = "Form";
  else if (/xml/.test(ct)) proto = "XML";
  else if (/html/.test(ct)) proto = "HTML";
  else if (/text\/plain/.test(ct)) { const j = jparse(text); proto = j ? "JSON (as text/plain)" : "Text"; }
  const reqCt = reqJ ? "json" : /^[\w%.\-+]+=/.test(req) ? "form" : req ? "other" : null;
  return { key, method, status: rec.status, proto, ct: ct || "?", bytes: body.length, reqBody: reqCt, detail, notes };
}

// WebSocket frames: [{url, dir:"in"|"out", op:"text"|"binary", data: base64 (truncated)}]
export function classifyWs(frames) {
  const bySocket = new Map();
  for (const f of frames || []) { const g = bySocket.get(f.url) || []; g.push(f); bySocket.set(f.url, g); }
  const sockets = [];
  for (const [url, fs] of bySocket) {
    const flavour = new Set(); const types = new Map(); const seq = [];
    for (const f of fs) {
      const raw = tryB64(f.data || ""); const txt = f.op === "text" ? raw.toString("utf8") : null;
      if (txt != null) {
        if (/^\d{1,2}(\d?\[|\{|$)/.test(txt) && /^(0\{|40|42|2$|3$|4\d\[)/.test(txt)) flavour.add("Socket.IO / Engine.IO");
        if (/^(CONNECT|CONNECTED|SUBSCRIBE|SEND|MESSAGE|ERROR)\n/.test(txt)) flavour.add("STOMP");
        const j = jparse(txt.replace(/^42\d*/, "")) || jparse(txt);
        if (j && typeof j === "object") {
          if (/^graphql-/.test(j.type || "") || ["connection_init", "connection_ack", "subscribe", "next", "complete"].includes(j.type)) flavour.add("GraphQL over WebSocket");
          if (j.jsonrpc) flavour.add("JSON-RPC");
          const t = Array.isArray(j) ? String(j[0]) : j.type || j.event || j.action || j.op || j.method || j.cmd || null;
          if (t) { const k = (f.dir === "out" ? "→ " : "← ") + t; types.set(k, (types.get(k) || 0) + 1); if (seq[seq.length - 1] !== k) seq.push(k); }
        }
      } else { const mg = magicOf(raw); if (mg) flavour.add(mg); const d = decodeProto(raw); if (d && d.length) flavour.add("Protobuf frames"); else flavour.add("Binary frames"); }
    }
    sockets.push({ url, frames: fs.length, in: fs.filter((f) => f.dir === "in").length, out: fs.filter((f) => f.dir === "out").length, flavour: [...flavour], messageTypes: Object.fromEntries([...types].sort((a, b) => b[1] - a[1]).slice(0, 15)), sequence: seq.slice(0, 14) });
  }
  return sockets;
}

export function analyzeProtocols(ctx, out, { host }) {
  const dir = join(out, "backend"); mkdirSync(dir, { recursive: true });
  const http = Object.entries(ctx.apiRec || {}).map(([k, r]) => classifyHttp(k, r));
  const ws = classifyWs(ctx.wsFrames);
  const count = {}; for (const h of http) count[h.proto] = (count[h.proto] || 0) + 1;
  const interesting = http.filter((h) => !/^(REST\/JSON|HTML|Text)$/.test(h.proto) || h.detail.pagination || h.detail.envelope);
  const md = [`# البروتوكولات المرصودة في ${host}`, "", "تحليل محلي لما سجّله Gitobe فعلًا: ردود HTTP وإطارات WebSocket. لا اتصال بأي طرف خارجي.", "",
    "## ملخص", ...Object.entries(count).sort((a, b) => b[1] - a[1]).map(([p, n]) => `- ${p}: ${n}`), ws.length ? `- WebSocket: ${ws.length} اتصال` : "", "",
    "## تفاصيل HTTP (غير المعتاد فقط)", "| الطلب | البروتوكول | الحالة | الحجم | التفاصيل |", "|---|---|---|---|---|",
    ...interesting.slice(0, 80).map((h) => `| ${h.method} \`${h.key.split(" ")[1].slice(0, 70)}\` | ${h.proto} | ${h.status} | ${h.bytes} | ${Object.entries(h.detail).map(([k, v]) => `${k}=${JSON.stringify(v)}`).join("، ").slice(0, 140) || "—"}${h.notes.length ? " · " + h.notes.join("؛ ") : ""} |`), "",
    ws.length ? "## WebSocket" : "", ...ws.flatMap((s) => [`### ${s.url.slice(0, 90)}`, `- الإطارات: ${s.frames} (واردة ${s.in} · صادرة ${s.out})`, `- النمط: ${s.flavour.join("، ") || "غير محدد"}`, s.sequence.length ? `- تسلسل الرسائل: ${s.sequence.join("  ")}` : "", ...Object.entries(s.messageTypes).map(([t, n]) => `- ${t} × ${n}`), ""]),
    "## حدود", "- يُستنتج الشكل من العيّنات المسجّلة فقط. ما لم يرسله الموقع أثناء الاستخراج لا يظهر.", "- فكّ protobuf بلا ملف .proto يعطي أرقام الحقول وأنواعها السلكية فقط، دون أسماء.", "- المحتوى المشفّر أو المضغوط يُوسَم بالإنتروبيا ولا يُفكّ."].filter((x) => x !== "");
  writeFileSync(join(dir, "PROTOCOLS.md"), md.join("\n")); writeFileSync(join(dir, "protocols.json"), JSON.stringify({ host, summary: count, http: http.map(({ key, ...r }) => ({ request: key.slice(0, 200), ...r })), websockets: ws }, null, 1));
  return { protocols: count, websockets: ws.length };
}
