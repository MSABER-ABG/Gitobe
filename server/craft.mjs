// Bridge to Craft Anything (storytold/craft-anything): one MCP stdio session with `craft-anything-cli mcp`.
import { spawn, spawnSync } from "node:child_process";
import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";

export function craftBin() {
  const c = [process.env.CRAFT_CLI];
  for (const root of ["D:/dev/tools/craft-anything", "C:/dev/tools/craft-anything"]) {
    try { for (const d of readdirSync(root)) c.push(join(root, d, "craft-anything-cli.exe")); } catch { /* none */ }
  }
  return c.find((p) => p && existsSync(p)) || null;
}
export function craftInfo() {
  const bin = craftBin(); if (!bin) return { installed: false };
  const v = spawnSync(bin, ["--version"], { encoding: "utf8", timeout: 15000 });
  return { installed: true, bin, version: (v.stdout || "").trim() };
}

export async function craftSession({ deep = true, allowRun = true } = {}) {
  const bin = craftBin(); if (!bin) throw new Error("craft-anything-cli غير مثبّت");
  const args = [...(deep ? ["--deep"] : ["--clean-room"]), ...(allowRun ? ["--allow-run"] : []), "mcp"];
  const p = spawn(bin, args, { stdio: ["pipe", "pipe", "pipe"], windowsHide: true });
  let buf = "", id = 0; const waiters = new Map();
  p.stdout.on("data", (d) => { buf += d; let i; while ((i = buf.indexOf("\n")) >= 0) { const line = buf.slice(0, i); buf = buf.slice(i + 1); if (!line.trim()) continue; try { const m = JSON.parse(line); waiters.get(m.id)?.(m); waiters.delete(m.id); } catch { /* not json */ } } });
  const rpc = (method, params, ms = 120000) => new Promise((ok, no) => {
    const i = ++id; const t = setTimeout(() => { waiters.delete(i); no(new Error(`${method} timeout`)); }, ms);
    waiters.set(i, (m) => { clearTimeout(t); ok(m); }); p.stdin.write(JSON.stringify({ jsonrpc: "2.0", id: i, method, params }) + "\n");
  });
  const init = await rpc("initialize", { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "gitobe", version: "1" } }, 30000);
  p.stdin.write(JSON.stringify({ jsonrpc: "2.0", method: "notifications/initialized" }) + "\n");
  return {
    version: init.result?.serverInfo?.version,
    // returns the parsed evidence/result JSON of a tool call
    async call(name, args = {}, ms = 120000) {
      const r = await rpc("tools/call", { name, arguments: args }, ms);
      if (r.error) throw new Error(r.error.message || "tool error");
      const text = r.result?.content?.[0]?.text; let json = null; try { json = JSON.parse(text); } catch { /* text result */ }
      if (r.result?.isError) throw new Error((json?.message || text || "tool failed").toString().slice(0, 300));
      return json ?? { text };
    },
    close() { try { p.kill(); } catch { /* ignore */ } },
  };
}

// collect every string/array found under keys that match a regex (shape of evidence differs per tool)
export function collect(obj, keyRe, out = new Set(), depth = 0) {
  if (!obj || depth > 8) return out;
  if (Array.isArray(obj)) { for (const x of obj) collect(x, keyRe, out, depth + 1); return out; }
  if (typeof obj === "object") for (const [k, v] of Object.entries(obj)) {
    if (keyRe.test(k)) { if (typeof v === "string") out.add(v); else if (Array.isArray(v)) for (const x of v) { if (typeof x === "string") out.add(x); else if (x && typeof x === "object") { const s = x.url || x.path || x.endpoint || x.pattern || x.route; if (typeof s === "string") out.add(s); } } }
    collect(v, keyRe, out, depth + 1);
  }
  return out;
}
