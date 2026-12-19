const R = () => ({ files: [], hadFileItems: false, hadDirectories: false, errors: [] }), u = (i) => (i ?? "").replace(/\\/g, "/").replace(/^\/+/, "").replace(/\/+/g, "/"), b = (i, n) => {
  const a = u(n);
  return i ? a ? `${u(i)}/${a}` : u(i) : a;
}, T = (i, n) => i instanceof Error && i.message ? i.message : typeof i == "string" && i ? i : n, D = (i, n) => {
  const a = u(n);
  if (!a || i.webkitRelativePath) return i;
  try {
    Object.defineProperty(i, "webkitRelativePath", { configurable: true, enumerable: true, value: a });
  } catch {
  }
  return i;
}, w = (i, n, a) => new Promise((y) => {
  let d = false;
  const p = setTimeout(() => {
    d || (d = true, a(n), y({ timedOut: true }));
  }, 5e3), c = (o) => {
    d || (d = true, clearTimeout(p), y(o));
  };
  try {
    i((o) => c({ value: o, timedOut: false }), (o) => c({ error: o, timedOut: false }));
  } catch (o) {
    c({ error: o, timedOut: false });
  }
}), $ = (i) => {
  let n;
  if (i.getAsEntry) try {
    const a = i.getAsEntry.call(i);
    if (a) return a;
  } catch (a) {
    n = a;
  }
  if (i.webkitGetAsEntry) try {
    const a = i.webkitGetAsEntry.call(i);
    if (a) return a;
  } catch (a) {
    throw n ?? a;
  }
  if (n) throw n;
  return null;
}, O = (i) => {
  try {
    return i.items ? Array.from(i.items).map((n) => n) : [];
  } catch {
    return [];
  }
}, M = (i) => {
  try {
    return i.files ? Array.from(i.files) : [];
  } catch {
    return [];
  }
};
async function C(i) {
  const n = R(), a = i.dataTransfer;
  if (!a) return n;
  const y = O(a), d = M(a), p = /* @__PURE__ */ new Set(), c = (e, r) => {
    p.has(e) || (p.add(e), n.files.push(D(e, r ?? e.webkitRelativePath)));
  }, o = (e, r, t, s) => {
    n.errors.push({ kind: e, message: T(r, t), ...s ? { path: u(s) } : {} });
  }, m = (e) => {
    o("timeout", void 0, "File system entry operation timed out.", e);
  }, v = async (e, r) => {
    if (typeof e.file != "function") {
      o("file-read", void 0, "File system entry did not provide a file.", r);
      return;
    }
    const t = await w(e.file.bind(e), r, m);
    if (!t.timedOut) {
      if (t.error) {
        o("file-read", t.error, "Unable to read dropped file.", r);
        return;
      }
      t.value ? c(t.value, r) : o("file-read", void 0, "Dropped file was empty.", r);
    }
  }, k = async (e, r) => {
    if (typeof e.createReader != "function") return o("directory-read", void 0, "Directory entry did not provide a reader.", r), [];
    let t;
    try {
      t = e.createReader.call(e);
    } catch (l) {
      return o("directory-read", l, "Unable to read dropped directory.", r), [];
    }
    const s = [];
    let f = false;
    for (; !f; ) {
      const l = await w((A, U) => t.readEntries(A, U), r, m);
      if (l.timedOut) break;
      if (l.error) {
        o("directory-read", l.error, "Unable to read dropped directory.", r);
        break;
      }
      const h = l.value ?? [];
      if (!h.length) {
        f = true;
        break;
      }
      s.push(...h);
    }
    return s;
  }, F = async (e, r = "") => {
    const t = u(e.fullPath) || b(r, e.name), s = e.isDirectory === true || typeof e.createReader == "function", f = e.isFile === true || typeof e.file == "function";
    if (s && !f) {
      n.hadDirectories = true;
      const l = await k(e, t);
      for (const h of l) await F(h, t);
      return;
    }
    if (f) {
      await v(e, t);
      return;
    }
    o("item-read", void 0, "Unsupported dropped file system entry.", t);
  }, g = async (e, r = "") => {
    const t = b(r, e.name);
    if (e.kind === "directory") {
      if (n.hadDirectories = true, typeof e.values != "function") {
        o("directory-read", void 0, "Directory handle did not provide entries.", t);
        return;
      }
      try {
        const s = e.values();
        for await (const f of s) await g(f, t);
      } catch (s) {
        o("directory-read", s, "Unable to read dropped directory.", t);
      }
      return;
    }
    if (e.kind === "file" && typeof e.getFile == "function") {
      try {
        c(await e.getFile(), t);
      } catch (s) {
        o("file-read", s, "Unable to read dropped file.", t);
      }
      return;
    }
    o("item-read", void 0, "Unsupported dropped file system handle.", t);
  }, P = () => {
    d.length && (n.hadFileItems = true);
    const e = /* @__PURE__ */ new Map();
    for (const r of n.files) {
      const t = `${r.name}\0${r.size}\0${r.type}\0${r.lastModified}`;
      e.set(t, (e.get(t) ?? 0) + 1);
    }
    for (const r of d) {
      const t = `${r.name}\0${r.size}\0${r.type}\0${r.lastModified}`, s = e.get(t) ?? 0;
      s > 0 ? e.set(t, s - 1) : c(r);
    }
  }, E = [];
  for (const e of y) {
    if (e.kind !== "file") continue;
    const r = { item: e, entry: null };
    try {
      r.entry = $(e);
    } catch (t) {
      r.entryError = t;
    }
    try {
      const t = e.getAsFileSystemHandle;
      typeof t == "function" && (r.handlePromise = Promise.resolve(t.call(e)).catch((s) => (r.handleError = s, null)));
    } catch (t) {
      r.handleError = t;
    }
    try {
      r.directFile = e.getAsFile?.call(e) ?? null;
    } catch (t) {
      r.directFileError = t;
    }
    E.push(r);
  }
  for (const e of E) {
    if (n.hadFileItems = true, e.entryError && o("item-read", e.entryError, "Unable to inspect dropped file."), e.entry) {
      const r = n.files.length;
      await F(e.entry), n.files.length === r && e.entry.isFile === true && e.directFile && c(e.directFile, e.entry.fullPath);
      continue;
    }
    if (e.handlePromise) try {
      const r = await e.handlePromise;
      if (r) {
        const t = n.files.length;
        await g(r), n.files.length === t && r.kind === "file" && e.directFile && c(e.directFile, r.name);
        continue;
      }
    } catch (r) {
      o("item-read", r, "Unable to inspect dropped file.");
    }
    e.handleError && o("item-read", e.handleError, "Unable to inspect dropped file."), e.directFileError && o("item-read", e.directFileError, "Unable to read dropped file."), e.directFile && c(e.directFile);
  }
  return P(), n;
}
export { C as e };
