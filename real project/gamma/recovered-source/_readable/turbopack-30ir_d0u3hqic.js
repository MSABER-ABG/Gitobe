;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "cecb4885-ae41-4d6f-718d-294f955a5e58");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, { otherChunks: ["static/immutable/chunks/1o_g-8_mpm5rt.js", "static/immutable/chunks/29e7xdi4nlthj.js", "static/immutable/chunks/2vspa5c981wl4.js", "static/immutable/chunks/1s58h-c9yptsk.js", "static/immutable/chunks/2syxx98xbgc2e.js", "static/immutable/chunks/030-nzs313tg9.js", "static/immutable/chunks/0bwtpmsy3s569.js", "static/immutable/chunks/2sr9euijjnsgf.js", "static/immutable/chunks/1_n78x8wzrdts.js", "static/immutable/chunks/1p7jvqx0c9jnw.js", "static/immutable/chunks/1vdskmi5097-r.js", "static/immutable/chunks/2h1xbvt-8k04o.js", "static/immutable/chunks/3emov0wf8cb0w.js", "static/immutable/chunks/0-w0lmga8j45i.js", "static/immutable/chunks/2xbteov317zj6.js", "static/immutable/chunks/0htwi09e_--6c.js", "static/immutable/chunks/1_1rx3_k32v60.js", "static/immutable/chunks/0g9ypiffbmk0u.js", "static/immutable/chunks/3o0y5pl899yl3.js", "static/immutable/chunks/3p0v8-yih8frx.js", "static/immutable/chunks/2a02g-qy-e5-3.js", "static/immutable/chunks/23e_kvtyt9xh7.js", "static/immutable/chunks/3h4q32_6gc9z0.js", "static/immutable/chunks/3oblddnh5bpjr.js", "static/immutable/chunks/0hj9n462xi_w1.js", "static/immutable/chunks/2scofgu-x97oy.js", "static/immutable/chunks/2a--5v58cjca3.js", "static/immutable/chunks/3ufsxv1mzz99e.js", "static/immutable/chunks/0xdbcvh32sr9q.js", "static/immutable/chunks/3jmc447mdprdv.js", "static/immutable/chunks/0m5kuesws1rmr.js", "static/immutable/chunks/1cifkvxaj7jk4.js", "static/immutable/chunks/1eb6ws-jdwbsk.js", "static/immutable/chunks/2p986721q9i4k.js", "static/immutable/chunks/1n4e54yevepgv.js", "static/immutable/chunks/0gsdat6x78nou.js", "static/immutable/chunks/2_gry0jersswz.js", "static/immutable/chunks/2sau2r2wvxvvj.js", "static/immutable/chunks/2aagehlgklcwz.js", "static/immutable/chunks/3ild7k0h6v22l.js", "static/immutable/chunks/26krsygz4puog.js", "static/immutable/chunks/1gqpiebuql072.js", "static/immutable/chunks/22itdiqurffa0.js", "static/immutable/chunks/01-nrpu5qr5k6.js", "static/immutable/chunks/452gkk7ju0oyw.js", "static/immutable/chunks/2h9y04v8j8zac.js", "static/immutable/chunks/0cu-3ok-8aaz0.css", "static/immutable/chunks/3wt6-vqmda1mc.css", "static/immutable/chunks/1nya_u831m4-f.css"], runtimeModuleIds: [910783, 938779] }]), (() => {
  let e;
  var t, r = globalThis.TURBOPACK;
  if (void 0 === r) r = [];
  else if (!Array.isArray(r)) return;
  var n = (function() {
    if (null != self.TURBOPACK_ASSET_SUFFIX) return self.TURBOPACK_ASSET_SUFFIX;
    let e2 = document?.currentScript?.getAttribute?.("src") ?? "", t2 = e2.indexOf("?");
    return t2 >= 0 ? e2.slice(t2) : "";
  })(), s = ((t = s || {})[t.Runtime = 0] = "Runtime", t[t.Parent = 1] = "Parent", t[t.Update = 2] = "Update", t);
  let i = /* @__PURE__ */ new WeakMap();
  function u(e2, t2) {
    this.m = e2, this.e = t2;
  }
  let o = u.prototype, l = Object.prototype.hasOwnProperty, c = "u" > typeof Symbol && Symbol.toStringTag;
  function a(e2, t2, r2) {
    l.call(e2, t2) || Object.defineProperty(e2, t2, r2);
  }
  function f(e2, t2) {
    let r2 = e2.get(t2);
    return void 0 === r2 && (r2 = m(t2), e2.set(t2, r2)), r2;
  }
  function m(e2) {
    return { exports: {}, error: void 0, id: e2, namespaceObject: void 0 };
  }
  function h(e2, t2, r2) {
    a(e2, "__esModule", { value: true }), c && a(e2, c, { value: "Module" });
    let n2 = 0;
    for (; n2 < t2.length; ) {
      let r3 = t2[n2++], s2 = t2[n2++];
      if ("number" == typeof s2) if (0 === s2) a(e2, r3, { value: t2[n2++], enumerable: true, writable: false });
      else throw Error(`unexpected tag: ${s2}`);
      else "function" == typeof t2[n2] ? a(e2, r3, { get: s2, set: t2[n2++], enumerable: true }) : a(e2, r3, { get: s2, enumerable: true });
    }
    r2 || Object.seal(e2);
  }
  function p(e2, t2, r2) {
    let n2, s2;
    null != t2 ? s2 = (n2 = f(this.c, t2)).exports : (n2 = this.m, s2 = this.e), n2.namespaceObject = s2, h(s2, e2, r2);
  }
  function d(e2, t2, r2, n2) {
    let s2 = Reflect.getOwnPropertyDescriptor(r2, n2);
    if (s2) {
      if ("value" in s2) return void e2.push(t2, 0, s2.value);
      if (s2.get) return void e2.push(t2, s2.get);
    }
    e2.push(t2, () => r2[n2]);
  }
  function b(e2, t2) {
    (null != t2 ? f(this.c, t2) : this.m).exports = e2;
  }
  o.s = p, o.S = function(e2, t2) {
    let r2 = [], n2 = 0;
    for (; n2 < e2.length; ) {
      let t3 = e2[n2++], s2 = n2;
      for (; n2 < e2.length && 0 !== e2[n2]; ) n2++;
      let i2 = n2;
      n2++;
      let u2 = "string" == typeof t3 || "number" == typeof t3 ? y.call(this, t3) : t3;
      if (i2 - s2 == 1) {
        let t4 = e2[s2].split(",");
        for (let e3 = 0; e3 < t4.length; e3 += 2) d(r2, t4[e3], u2, t4[e3 + 1]);
      } else for (let t4 = s2; t4 < i2; t4 += 2) d(r2, e2[t4], u2, e2[t4 + 1]);
    }
    p.call(this, r2, t2);
  }, o.j = function(e2, t2) {
    let r2, n2;
    null != t2 ? n2 = (r2 = f(this.c, t2)).exports : (r2 = this.m, n2 = this.e);
    let s2 = (function(e3, t3) {
      let r3 = i.get(e3);
      if (!r3) {
        i.set(e3, r3 = []);
        let n3 = (e4) => {
          if ("default" !== e4) {
            for (let t4 of r3) if (l.call(t4, e4)) return t4;
          }
        };
        e3.exports = e3.namespaceObject = new Proxy(t3, { get(e4, t4) {
          if (l.call(e4, t4) || "default" === t4 || "__esModule" === t4) return Reflect.get(e4, t4);
          let r4 = n3(t4);
          return r4 && Reflect.get(r4, t4);
        }, set: () => false, defineProperty: () => false, deleteProperty: () => false, has: (e4, t4) => !!Reflect.has(e4, t4) || "default" !== t4 && "__esModule" !== t4 && void 0 !== n3(t4), ownKeys(e4) {
          let t4 = Reflect.ownKeys(e4);
          for (let e5 of r3) for (let r4 of Reflect.ownKeys(e5)) "default" === r4 || t4.includes(r4) || t4.push(r4);
          return t4;
        }, getOwnPropertyDescriptor(e4, t4) {
          let r4 = Reflect.getOwnPropertyDescriptor(e4, t4);
          if (r4 || "default" === t4 || "__esModule" === t4) return r4;
          let s3 = n3(t4);
          if (s3) return { enumerable: true, configurable: true, get: () => Reflect.get(s3, t4) };
        } });
      }
      return r3;
    })(r2, n2);
    "object" == typeof e2 && null !== e2 && s2.push(e2);
  }, o.v = b, o.n = function(e2, t2) {
    let r2;
    (r2 = null != t2 ? f(this.c, t2) : this.m).exports = r2.namespaceObject = e2;
  };
  let k = Object.getPrototypeOf ? (e2) => Object.getPrototypeOf(e2) : (e2) => e2.__proto__, j = [null, k({}), k([]), k(k)];
  function g(e2, t2, r2) {
    let n2 = [], s2 = -1;
    for (let t3 = e2; ("object" == typeof t3 || "function" == typeof t3) && !j.includes(t3); t3 = k(t3)) for (let r3 of Object.getOwnPropertyNames(t3)) n2.push(r3, /* @__PURE__ */ (function(e3, t4) {
      return () => e3[t4];
    })(e2, r3)), -1 === s2 && "default" === r3 && (s2 = n2.length - 1);
    return r2 && s2 >= 0 || (s2 >= 0 ? n2.splice(s2, 1, 0, e2) : n2.push("default", 0, e2)), h(t2, n2), t2;
  }
  function y(e2) {
    let t2 = D(e2, this.m);
    if (t2.namespaceObject) return t2.namespaceObject;
    let r2 = t2.exports;
    return t2.namespaceObject = g(r2, "function" == typeof r2 ? function(...e3) {
      return r2.apply(this, e3);
    } : /* @__PURE__ */ Object.create(null), r2 && r2.__esModule);
  }
  function w(e2) {
    let t2 = e2.indexOf("#");
    -1 !== t2 && (e2 = e2.substring(0, t2));
    let r2 = e2.indexOf("?");
    return -1 !== r2 && (e2 = e2.substring(0, r2)), e2;
  }
  o.i = y, o.A = function(e2) {
    return this.r(e2)(y.bind(this));
  }, o.t = "function" == typeof require ? require : function() {
    throw Error("Unexpected use of runtime require");
  }, o.r = function(e2) {
    return D(e2, this.m).exports;
  }, o.f = function(e2) {
    function t2(t3) {
      if (t3 = w(t3), l.call(e2, t3)) return e2[t3].module();
      let r2 = Error(`Cannot find module '${t3}'`);
      throw r2.code = "MODULE_NOT_FOUND", r2;
    }
    return t2.keys = () => Object.keys(e2), t2.resolve = (t3) => {
      if (t3 = w(t3), l.call(e2, t3)) return e2[t3].id();
      let r2 = Error(`Cannot find module '${t3}'`);
      throw r2.code = "MODULE_NOT_FOUND", r2;
    }, t2.import = async (e3) => await t2(e3), t2;
  };
  let v = function(e2) {
    let t2 = new URL(e2, "x:/"), r2 = {};
    for (let e3 in t2) r2[e3] = t2[e3];
    for (let t3 in r2.href = e2, r2.pathname = e2.replace(/[?#].*/, ""), r2.origin = r2.protocol = "", r2.toString = r2.toJSON = (...t4) => e2, r2) Object.defineProperty(this, t3, { enumerable: true, configurable: true, value: r2[t3] });
  };
  function O(e2, t2) {
    throw Error(`Invariant: ${t2(e2)}`);
  }
  v.prototype = URL.prototype, o.U = v, o.z = function(e2) {
    throw Error("dynamic usage of require is not supported");
  }, o.g = globalThis;
  let _ = /* @__PURE__ */ Symbol("turbopack queues"), x = /* @__PURE__ */ Symbol("turbopack exports"), C = /* @__PURE__ */ Symbol("turbopack error");
  function R() {
    let e2, t2;
    return { promise: new Promise((r2, n2) => {
      t2 = n2, e2 = r2;
    }), resolve: e2, reject: t2 };
  }
  function U(e2) {
    e2 && 1 !== e2.status && (e2.status = 1, e2.forEach((e3) => e3.queueCount--), e2.forEach((e3) => e3.queueCount-- ? e3.queueCount++ : e3()));
  }
  o.a = function(e2, t2) {
    let r2 = this.m, n2 = t2 ? Object.assign([], { status: -1 }) : void 0, s2 = /* @__PURE__ */ new Set(), { resolve: i2, reject: u2, promise: o2 } = R(), l2 = Object.assign(o2, { [x]: r2.exports, [_]: (e3) => {
      n2 && e3(n2), s2.forEach(e3), l2.catch(() => {
      });
    } }), c2 = { get: () => l2, set(e3) {
      e3 !== l2 && (l2[x] = e3);
    } };
    Object.defineProperty(r2, "exports", c2), Object.defineProperty(r2, "namespaceObject", c2), e2(function(e3) {
      let t3 = e3.map((e4) => {
        if (null !== e4 && "object" == typeof e4) {
          if (_ in e4) return e4;
          if (null != e4 && "object" == typeof e4 && "then" in e4 && "function" == typeof e4.then) {
            let t4 = Object.assign([], { status: 0 }), r4 = { [x]: {}, [_]: (e5) => e5(t4) };
            return e4.then((e5) => {
              r4[x] = e5, U(t4);
            }, (e5) => {
              r4[C] = e5, U(t4);
            }), r4;
          }
        }
        return { [x]: e4, [_]: () => {
        } };
      }), r3 = () => t3.map((e4) => {
        if (e4[C]) throw e4[C];
        return e4[x];
      }), { promise: i3, resolve: u3 } = R(), o3 = Object.assign(() => u3(r3), { queueCount: 0 });
      function l3(e4) {
        e4 !== n2 && !s2.has(e4) && (s2.add(e4), e4 && 0 === e4.status && (o3.queueCount++, e4.push(o3)));
      }
      return t3.map((e4) => e4[_](l3)), o3.queueCount ? i3 : r3();
    }, function(e3) {
      e3 ? u2(l2[C] = e3) : i2(l2[x]), U(n2);
    }), n2 && -1 === n2.status && (n2.status = 0);
  };
  let P = u.prototype, $ = "string" == typeof TURBOPACK_CHUNK_BASE_PATH ? TURBOPACK_CHUNK_BASE_PATH : "/_next/", S = /* @__PURE__ */ new Map();
  o.M = S;
  let A = /* @__PURE__ */ new Map(), E = /* @__PURE__ */ new Map(), T = /* @__PURE__ */ new Map();
  async function M(e2, t2, r2) {
    let n2;
    if ("string" == typeof r2) return (function(e3, t3, r3) {
      return N(e3, t3, r3);
    })(e2, t2, B(r2));
    let s2 = r2.included || [], i2 = s2.map((e3) => !!S.has(e3) || A.get(e3));
    if (i2.length > 0 && i2.every((e3) => e3)) return void await Promise.all(i2);
    for (let i3 of (n2 = N(e2, t2, B(r2.path)), s2)) A.has(i3) || A.set(i3, n2);
    await n2;
  }
  P.l = function(e2) {
    return M(s.Parent, this.m.id, e2);
  };
  let q = Promise.resolve(void 0), K = /* @__PURE__ */ new WeakMap();
  function N(t2, r2, n2) {
    let i2 = e.loadChunkCached(t2, n2), u2 = K.get(i2);
    if (void 0 === u2) {
      let e2 = K.set.bind(K, i2, q);
      u2 = i2.then(e2).catch((e3) => {
        let i3;
        switch (t2) {
          case s.Runtime:
            i3 = `as a runtime dependency of chunk ${r2}`;
            break;
          case s.Parent:
            i3 = `from module ${r2}`;
            break;
          case s.Update:
            i3 = "from an HMR update";
            break;
          default:
            O(t2, (e4) => `Unknown source type: ${e4}`);
        }
        let u3 = Error(`Failed to load chunk ${n2} ${i3}${e3 ? `: ${e3}` : ""}`, e3 ? { cause: e3 } : void 0);
        throw u3.name = "ChunkLoadError", u3;
      }), K.set(i2, u2);
    }
    return u2;
  }
  P.L = function(e2) {
    var t2, r2;
    return t2 = s.Parent, r2 = this.m.id, N(t2, r2, e2);
  };
  P.R = function(e2) {
    let t2 = this.r(e2);
    return t2?.default ?? t2;
  }, P.P = function(e2) {
    return `/ROOT/${e2 ?? ""}`;
  }, P.F = function(e2, t2) {
    return `file:///${encodeURIComponent(t2 ?? "ROOT")}/${e2.split("/").map(encodeURIComponent).join("/")}`;
  }, P.q = function(e2, t2) {
    b.call(this, `${e2}${n}`, t2);
  };
  let z = /[^A-Za-z0-9\-_.!~*'()/]/;
  function B(e2, t2 = $) {
    let r2 = z.test(e2) ? e2.split("/").map(encodeURIComponent).join("/") : e2;
    return `${t2}${r2}${n}`;
  }
  function L(e2, t2) {
    let r2, n2 = e2.indexOf("?");
    if (-1 !== n2) r2 = n2;
    else {
      let t3 = e2.indexOf("#");
      r2 = -1 !== t3 ? t3 : e2.length;
    }
    return r2 >= t2.length && e2.startsWith(t2, r2 - t2.length);
  }
  P.b = $, P.X = n, P.h = B;
  function I(e2) {
    return L(e2, ".css");
  }
  let H = /* @__PURE__ */ new Map();
  o.c = H;
  let D = (e2, t2) => {
    let r2 = H.get(e2);
    if (r2) {
      if (r2.error) throw r2.error;
      return r2;
    }
    return F(e2, s.Parent, t2.id);
  };
  function F(e2, t2, r2) {
    let n2 = S.get(e2);
    if ("function" != typeof n2) throw Error((function(e3, t3, r3) {
      let n3;
      switch (t3) {
        case 0:
          n3 = `as a runtime entry of chunk ${r3}`;
          break;
        case 1:
          n3 = `because it was required from module ${r3}`;
          break;
        case 2:
          n3 = "because of an HMR update";
          break;
        default:
          O(t3, (e4) => `Unknown source type: ${e4}`);
      }
      return `Module ${e3} was instantiated ${n3}, but the module factory is not available.`;
    })(e2, t2, r2));
    let s2 = m(e2), i2 = s2.exports;
    H.set(e2, s2);
    let o2 = new u(s2, i2);
    try {
      n2(o2, s2, i2);
    } catch (e3) {
      throw s2.error = e3, e3;
    }
    return s2.namespaceObject && s2.exports !== s2.namespaceObject && g(s2.exports, s2.namespaceObject), s2;
  }
  function W(t2) {
    let r2;
    if (!Array.isArray(t2)) return e.registerChunk(void 0, t2);
    let n2 = (function(e2) {
      if ("string" == typeof e2) return e2;
      if (e2) return { src: e2.getAttribute("src") };
      if ("u" > typeof TURBOPACK_NEXT_CHUNK_URLS) return { src: TURBOPACK_NEXT_CHUNK_URLS.pop() };
      throw Error("chunk path empty but not in a worker");
    })(t2[0]);
    return 2 === t2.length ? r2 = t2[1] : (r2 = void 0, !(function(e2, t3) {
      let r3 = 1;
      for (; r3 < e2.length; ) {
        let n3, s2 = r3 + 1;
        for (; s2 < e2.length && "function" != typeof e2[s2]; ) s2++;
        if (s2 === e2.length) throw Error("malformed chunk format, expected a factory function");
        let i2 = e2[s2];
        for (let i3 = r3; i3 < s2; i3++) {
          let r4 = e2[i3], s3 = t3.get(r4);
          if (s3) {
            n3 = s3;
            break;
          }
        }
        let u2 = n3 ?? i2, o2 = false;
        for (let n4 = r3; n4 < s2; n4++) {
          let r4 = e2[n4];
          t3.has(r4) || (o2 || (u2 === i2 && Object.defineProperty(i2, "name", { value: "module evaluation" }), o2 = true), t3.set(r4, u2));
        }
        r3 = s2 + 1;
      }
    })(t2, S)), e.registerChunk(n2, r2);
  }
  let X = /* @__PURE__ */ new Map();
  function J(e2) {
    let t2 = X.get(e2);
    if (!t2) {
      let r2, n2;
      t2 = { resolved: false, loadingStarted: false, retryAttempts: 0, promise: new Promise((e3, t3) => {
        r2 = e3, n2 = t3;
      }), resolve: () => {
        t2.resolved = true, r2();
      }, reject: n2 }, X.set(e2, t2);
    }
    return t2;
  }
  function Z(e2, t2, r2, n2, s2) {
    !(null == n2 || n2 instanceof DOMException && "NetworkError" === n2.name) || r2.retryAttempts >= 1 || X.get(t2) !== r2 ? (X.get(t2) === r2 && X.delete(t2), r2.reject(n2)) : (r2.retryAttempts++, setTimeout(() => {
      r2.resolved || X.get(t2) !== r2 || (s2 ? s2() : (r2.loadingStarted = false, G(e2, t2)));
    }, 200 + Math.floor(401 * Math.random())));
  }
  function G(e2, t2) {
    let r2 = J(t2);
    if (r2.loadingStarted) return r2.promise;
    if (e2 === s.Runtime) return r2.loadingStarted = true, I(t2) && r2.resolve(), r2.promise;
    if ("function" == typeof importScripts) if (I(t2)) ;
    else if (L(t2, ".js")) {
      self.TURBOPACK_NEXT_CHUNK_URLS.push(t2);
      try {
        importScripts(t2);
      } catch (n2) {
        Z(e2, t2, r2, n2);
      }
    } else throw Error(`can't infer type of chunk from URL ${t2} in worker`);
    else {
      let n2 = decodeURI(t2);
      if (I(t2)) if (document.querySelectorAll(`link[rel=stylesheet][href="${t2}"],link[rel=stylesheet][href^="${t2}?"],link[rel=stylesheet][href="${n2}"],link[rel=stylesheet][href^="${n2}?"]`).length > 0) r2.resolve();
      else {
        let n3 = () => {
          let s2 = document.createElement("link");
          return s2.rel = "stylesheet", s2.crossOrigin = null, s2.href = t2, s2.onerror = () => {
            let i2 = document.createComment("");
            s2.replaceWith(i2), Z(e2, t2, r2, void 0, () => i2.replaceWith(n3()));
          }, s2.onload = () => {
            r2.resolve();
          }, s2;
        };
        document.head.appendChild(n3());
      }
      else if (L(t2, ".js")) {
        let s2 = document.querySelectorAll(`script[src="${t2}"],script[src^="${t2}?"],script[src="${n2}"],script[src^="${n2}?"]`);
        if (s2.length > 0) for (let n3 of Array.from(s2)) n3.addEventListener("error", () => {
          n3.remove(), Z(e2, t2, r2);
        }, { once: true });
        else {
          let n3 = document.createElement("script");
          n3.crossOrigin = null, n3.src = t2, n3.onerror = () => {
            n3.remove(), Z(e2, t2, r2);
          }, document.head.appendChild(n3);
        }
      } else throw Error(`can't infer type of chunk from URL ${t2}`);
    }
    return r2.loadingStarted = true, r2.promise;
  }
  e = { async registerChunk(e2, t2) {
    let r2;
    if (null != e2 && (r2 = (function(e3) {
      if ("string" == typeof e3) return e3;
      let t3 = decodeURIComponent(e3.src.replace(/[?#].*$/, ""));
      return t3.startsWith($) ? t3.slice($.length) : t3;
    })(e2), J("string" == typeof e2 ? B(e2) : e2.src).resolve()), null != t2) {
      for (let e3 of t2.otherChunks) J(B("string" == typeof e3 ? e3 : e3.path));
      if (await Promise.all(t2.otherChunks.map((e3) => {
        var t3;
        return t3 = r2, M(s.Runtime, t3, e3);
      })), t2.runtimeModuleIds.length > 0) for (let e3 of t2.runtimeModuleIds) !(function(e4, t3) {
        let r3 = H.get(t3);
        if (r3) {
          if (r3.error) throw r3.error;
          return;
        }
        F(t3, s.Runtime, e4);
      })(r2, e3);
    }
  }, loadChunkCached: (e2, t2) => G(e2, t2) }, globalThis.TURBOPACK = { push: W }, r.forEach(W);
})();
