;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "ee0220f8-435e-62ad-a5c0-4e830676678e");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 405148, (e, t, i) => {
  e.e, (function(e2) {
    "use strict";
    var t2, i2 = void 0 === Number.MAX_SAFE_INTEGER ? 9007199254740991 : Number.MAX_SAFE_INTEGER, r = /* @__PURE__ */ new WeakMap(), n = (t2 = function(e3, t3) {
      return r.set(e3, t3), t3;
    }, function(e3) {
      var n2 = r.get(e3), a = void 0 === n2 ? e3.size : n2 < 1073741824 ? n2 + 1 : 0;
      if (!e3.has(a)) return t2(e3, a);
      if (e3.size < 536870912) {
        for (; e3.has(a); ) a = Math.floor(1073741824 * Math.random());
        return t2(e3, a);
      }
      if (e3.size > i2) throw Error("Congratulations, you created a collection of unique numbers which uses all available integers!");
      for (; e3.has(a); ) a = Math.floor(Math.random() * i2);
      return t2(e3, a);
    });
    e2.addUniqueNumber = function(e3) {
      var t3 = n(e3);
      return e3.add(t3), t3;
    }, e2.generateUniqueNumber = n, Object.defineProperty(e2, "__esModule", { value: true });
  })(i);
}, 867752, (e) => {
  "use strict";
  let t;
  var i = e.i(405148);
  let r = null, n = (t = (e2) => {
    let t2 = /* @__PURE__ */ new Map([[0, () => {
    }]]), r2 = /* @__PURE__ */ new Map([[0, () => {
    }]]), n2 = /* @__PURE__ */ new Map(), a = new Worker(e2);
    return a.addEventListener("message", ({ data: e3 }) => {
      if (void 0 !== e3.method && "call" === e3.method) {
        let { params: { timerId: i2, timerType: a2 } } = e3;
        if ("interval" === a2) {
          let e4 = t2.get(i2);
          if ("number" == typeof e4) {
            let t3 = n2.get(e4);
            if (void 0 === t3 || t3.timerId !== i2 || t3.timerType !== a2) throw Error("The timer is in an undefined state.");
          } else if (void 0 !== e4) e4();
          else throw Error("The timer is in an undefined state.");
        } else if ("timeout" === a2) {
          let e4 = r2.get(i2);
          if ("number" == typeof e4) {
            let t3 = n2.get(e4);
            if (void 0 === t3 || t3.timerId !== i2 || t3.timerType !== a2) throw Error("The timer is in an undefined state.");
          } else if (void 0 !== e4) e4(), r2.delete(i2);
          else throw Error("The timer is in an undefined state.");
        }
      } else if (null === e3.error && "number" == typeof e3.id) {
        let { id: i2 } = e3, a2 = n2.get(i2);
        if (void 0 === a2) throw Error("The timer is in an undefined state.");
        let { timerId: o, timerType: u } = a2;
        n2.delete(i2), "interval" === u ? t2.delete(o) : r2.delete(o);
      } else {
        let { error: { message: t3 } } = e3;
        throw Error(t3);
      }
    }), { clearInterval: (e3) => {
      let r3 = (0, i.generateUniqueNumber)(n2);
      n2.set(r3, { timerId: e3, timerType: "interval" }), t2.set(e3, r3), a.postMessage({ id: r3, method: "clear", params: { timerId: e3, timerType: "interval" } });
    }, clearTimeout: (e3) => {
      let t3 = (0, i.generateUniqueNumber)(n2);
      n2.set(t3, { timerId: e3, timerType: "timeout" }), r2.set(e3, t3), a.postMessage({ id: t3, method: "clear", params: { timerId: e3, timerType: "timeout" } });
    }, setInterval: (e3, r3) => {
      let n3 = (0, i.generateUniqueNumber)(t2);
      return t2.set(n3, () => {
        e3(), "function" == typeof t2.get(n3) && a.postMessage({ id: null, method: "set", params: { delay: r3, now: performance.now(), timerId: n3, timerType: "interval" } });
      }), a.postMessage({ id: null, method: "set", params: { delay: r3, now: performance.now(), timerId: n3, timerType: "interval" } }), n3;
    }, setTimeout: (e3, t3) => {
      let n3 = (0, i.generateUniqueNumber)(r2);
      return r2.set(n3, e3), a.postMessage({ id: null, method: "set", params: { delay: t3, now: performance.now(), timerId: n3, timerType: "timeout" } }), n3;
    } };
  }, () => {
    if (null !== r) return r;
    let e2 = new Blob([`(()=>{"use strict";const e=new Map,t=new Map,r=(e,t)=>{let r,o;const i=performance.now();r=i,o=e-Math.max(0,i-t);return{expected:r+o,remainingDelay:o}},o=(e,t,r,i)=>{const s=performance.now();s>r?postMessage({id:null,method:"call",params:{timerId:t,timerType:i}}):e.set(t,setTimeout(o,r-s,e,t,r,i))};addEventListener("message",(({data:i})=>{try{if("clear"===i.method){const{id:r,params:{timerId:o,timerType:s}}=i;if("interval"===s)(t=>{const r=e.get(t);if(void 0===r)throw new Error('There is no interval scheduled with the given id "'.concat(t,'".'));clearTimeout(r),e.delete(t)})(o),postMessage({error:null,id:r});else{if("timeout"!==s)throw new Error('The given type "'.concat(s,'" is not supported'));(e=>{const r=t.get(e);if(void 0===r)throw new Error('There is no timeout scheduled with the given id "'.concat(e,'".'));clearTimeout(r),t.delete(e)})(o),postMessage({error:null,id:r})}}else{if("set"!==i.method)throw new Error('The given method "'.concat(i.method,'" is not supported'));{const{params:{delay:s,now:n,timerId:a,timerType:d}}=i;if("interval"===d)((t,i,s)=>{const{expected:n,remainingDelay:a}=r(t,s);e.set(i,setTimeout(o,a,e,i,n,"interval"))})(s,a,n);else{if("timeout"!==d)throw new Error('The given type "'.concat(d,'" is not supported'));((e,i,s)=>{const{expected:n,remainingDelay:a}=r(e,s);t.set(i,setTimeout(o,a,t,i,n,"timeout"))})(s,a,n)}}}}catch(e){postMessage({error:{message:e.message},id:i.id,result:null})}}))})();`], { type: "application/javascript; charset=utf-8" }), i2 = URL.createObjectURL(e2);
    return (r = t(i2)).setTimeout(() => URL.revokeObjectURL(i2), 0), r;
  });
  e.s(["x", 0, (e2) => n().clearInterval(e2), "z", 0, (e2) => n().clearTimeout(e2), "y", 0, (e2, t2) => n().setInterval(e2, t2), "Q", 0, (e2, t2) => n().setTimeout(e2, t2)], 867752);
}, 345444, 616696, 842558, 142328, 600498, 224162, 427621, 887879, (e) => {
  "use strict";
  let t, i;
  function r(e10) {
    return e10;
  }
  function n(e10) {
    return e10;
  }
  function a() {
    return (e10) => e10;
  }
  function o(e10) {
  }
  function u(e10) {
    throw Error("Unexpected value in exhaustive check");
  }
  function s(e10) {
  }
  function l(e10) {
    let t10 = Object.values(e10).filter((e11) => "number" == typeof e11);
    return Object.entries(e10).filter(([e11, i10]) => -1 === t10.indexOf(+e11)).map(([e11, t11]) => t11);
  }
  function d(e10, t10 = "|") {
    return e10.map((e11) => K(e11)).join(t10);
  }
  function c(e10, t10) {
    return "bigint" == typeof t10 ? t10.toString() : t10;
  }
  e.s(["$ZodAsyncError", () => eM, "$ZodEncodeError", () => eJ, "$brand", () => eR, "$constructor", () => eC, "NEVER", () => eE, "config", () => eV, "globalConfig", () => eF], 616696), e.s(["BIGINT_FORMAT_RANGES", () => X, "CONSTANT_CATCH", () => ej, "Class", () => ew, "NUMBER_FORMAT_RANGES", () => G, "aborted", () => ea, "allowsEval", () => P, "assert", () => s, "assertEqual", () => r, "assertIs", () => o, "assertNever", () => u, "assertNotEqual", () => n, "assignProp", () => y, "attachSchema", () => ed, "base64ToUint8Array", () => e_, "base64urlToUint8Array", () => eb, "cached", () => f, "captureStackTrace", () => Z, "cleanEnum", () => eh, "cleanRegex", () => v, "clone", () => F, "cloneDef", () => z, "codePointLength", () => ep, "constantCatch", () => eP, "createTransparentProxy", () => B, "defineLazy", () => h, "defineLazyInternal", () => eA, "derived", () => eO, "esc", () => D, "escapeRegex", () => J, "explicitlyAborted", () => eo, "extend", () => Q, "finalizeIssue", () => ec, "floatSafeRemainder", () => g, "getElementAtPath", () => U, "getEnumValues", () => l, "getLengthableOrigin", () => ev, "getParsedType", () => C, "getSizableOrigin", () => em, "hexToUint8Array", () => ek, "hide", () => eU, "installLazyProp", () => eZ, "isObject", () => j, "isPlainObject", () => E, "issue", () => e$, "joinValues", () => d, "jsonStringifyReplacer", () => c, "members", () => eS, "merge", () => ei, "mergeDefs", () => S, "normalizeParams", () => V, "nullish", () => p, "numKeys", () => L, "objectClone", () => _, "omit", () => H, "optionalKeys", () => W, "own", () => ez, "parsedType", () => eg, "partial", () => er, "pick", () => q, "prefixIssues", () => eu, "primitiveTypes", () => M, "promiseAllObject", () => O, "propertyKeyTypes", () => R, "randomString", () => N, "rawShape", () => b, "required", () => en, "safeExtend", () => et, "shallowClone", () => T, "sizeCaps", () => el, "slugify", () => A, "stringifyPrimitive", () => K, "toZod", () => a, "uint8ArrayToBase64", () => ey, "uint8ArrayToBase64url", () => ex, "uint8ArrayToHex", () => eI, "unwrapMessage", () => es], 139604);
  class m {
    constructor(e10) {
      this._getter = e10, this._value = void 0;
    }
    get value() {
      let e10 = this._getter;
      return void 0 !== e10 && (this._value = e10(), this._getter = void 0), this._value;
    }
  }
  function f(e10) {
    return new m(e10);
  }
  function p(e10) {
    return null == e10;
  }
  function v(e10) {
    let t10 = +!!e10.startsWith("^"), i10 = e10.endsWith("$") ? e10.length - 1 : e10.length;
    return e10.slice(t10, i10);
  }
  function g(e10, t10) {
    let i10 = e10 / t10, r10 = Math.round(i10), n10 = 4 * Number.EPSILON * Math.max(Math.abs(i10), 1);
    return Math.abs(i10 - r10) < n10 ? 0 : i10 - r10;
  }
  let $ = /* @__PURE__ */ Symbol("evaluating");
  function h(e10, t10, i10) {
    let r10;
    Object.defineProperty(e10, t10, { get() {
      if (r10 !== $) return void 0 === r10 && (r10 = $, r10 = i10()), r10;
    }, set(i11) {
      Object.defineProperty(e10, t10, { value: i11 });
    }, configurable: true });
  }
  function _(e10) {
    return Object.create(Object.getPrototypeOf(e10), Object.getOwnPropertyDescriptors(e10));
  }
  function y(e10, t10, i10) {
    Object.defineProperty(e10, t10, { value: i10, writable: true, enumerable: true, configurable: true });
  }
  function b(e10) {
    let t10 = Object.getOwnPropertyDescriptor(e10, "shape");
    return t10?.get ? t10.get.raw : t10?.value;
  }
  function x(e10) {
    return b(e10._zod.def) ?? e10._zod.def.shape;
  }
  function k(e10, t10, i10) {
    Object.defineProperty(e10, t10, { get() {
      let e11 = i10();
      return y(this, t10, e11), e11;
    }, enumerable: true, configurable: true });
  }
  function I(e10, t10, i10) {
    t10 in e10 ? y(e10, t10, i10) : e10[t10] = i10;
  }
  function w(e10, t10, i10, r10) {
    let n10 = x(t10);
    for (let a10 of i10) {
      let i11 = Object.getOwnPropertyDescriptor(n10, a10);
      i11.enumerable && (i11.get ? k(e10, a10, () => {
        let e11 = t10._zod.def.shape[a10];
        return r10 ? r10(e11, a10) : e11;
      }) : I(e10, a10, r10 ? r10(i11.value, a10) : i11.value));
    }
  }
  function S(...e10) {
    let t10 = {};
    for (let i10 of e10) Object.assign(t10, Object.getOwnPropertyDescriptors(i10));
    return Object.defineProperties({}, t10);
  }
  function z(e10) {
    return S(e10._zod.def);
  }
  function U(e10, t10) {
    return t10 ? t10.reduce((e11, t11) => e11?.[t11], e10) : e10;
  }
  function O(e10) {
    let t10 = Object.keys(e10);
    return Promise.all(t10.map((t11) => e10[t11])).then((e11) => {
      let i10 = {};
      for (let r10 = 0; r10 < t10.length; r10++) i10[t10[r10]] = e11[r10];
      return i10;
    });
  }
  function N(e10 = 10) {
    let t10 = "abcdefghijklmnopqrstuvwxyz", i10 = "";
    for (let r10 = 0; r10 < e10; r10++) i10 += t10[Math.floor(Math.random() * t10.length)];
    return i10;
  }
  function D(e10) {
    return JSON.stringify(e10);
  }
  function A(e10) {
    return e10.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
  }
  let Z = "captureStackTrace" in Error ? Error.captureStackTrace : (...e10) => {
  };
  function j(e10) {
    return "object" == typeof e10 && null !== e10 && !Array.isArray(e10);
  }
  let P = f(() => {
    if (eF.jitless || "u" > typeof navigator && navigator?.userAgent?.includes("Cloudflare")) return false;
    try {
      return Function(""), true;
    } catch (e10) {
      return false;
    }
  });
  function E(e10) {
    if (false === j(e10)) return false;
    let t10 = e10.constructor;
    if (void 0 === t10 || "function" != typeof t10) return true;
    let i10 = t10.prototype;
    return false !== j(i10) && false !== Object.prototype.hasOwnProperty.call(i10, "isPrototypeOf");
  }
  function T(e10) {
    return E(e10) ? { ...e10 } : Array.isArray(e10) ? [...e10] : e10 instanceof Map ? new Map(e10) : e10 instanceof Set ? new Set(e10) : e10;
  }
  function L(e10) {
    let t10 = 0;
    for (let i10 in e10) Object.prototype.hasOwnProperty.call(e10, i10) && t10++;
    return t10;
  }
  let C = (e10) => {
    let t10 = typeof e10;
    switch (t10) {
      case "undefined":
        return "undefined";
      case "string":
        return "string";
      case "number":
        return Number.isNaN(e10) ? "nan" : "number";
      case "boolean":
        return "boolean";
      case "function":
        return "function";
      case "bigint":
        return "bigint";
      case "symbol":
        return "symbol";
      case "object":
        if (Array.isArray(e10)) return "array";
        if (null === e10) return "null";
        if (e10.then && "function" == typeof e10.then && e10.catch && "function" == typeof e10.catch) return "promise";
        if ("u" > typeof Map && e10 instanceof Map) return "map";
        if ("u" > typeof Set && e10 instanceof Set) return "set";
        if ("u" > typeof Date && e10 instanceof Date) return "date";
        if ("u" > typeof File && e10 instanceof File) return "file";
        return "object";
      default:
        throw Error(`Unknown data type: ${t10}`);
    }
  }, R = /* @__PURE__ */ new Set(["string", "number", "symbol"]), M = /* @__PURE__ */ new Set(["string", "number", "bigint", "boolean", "symbol", "undefined"]);
  function J(e10) {
    return e10.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }
  function F(e10, t10, i10) {
    let r10 = new e10._zod.constr(t10 ?? e10._zod.def);
    return (!t10 || i10?.parent) && (r10._zod.parent = e10), r10;
  }
  function V(e10) {
    if (!e10) return {};
    if ("string" == typeof e10) return { error: () => e10 };
    if (e10?.message !== void 0) {
      if (e10?.error !== void 0) throw Error("Cannot specify both `message` and `error` params");
      e10.error = e10.message;
    }
    return (delete e10.message, "string" == typeof e10.error) ? { ...e10, error: () => e10.error } : e10;
  }
  function B(e10) {
    let t10;
    return new Proxy({}, { get: (i10, r10, n10) => (t10 ?? (t10 = e10()), Reflect.get(t10, r10, n10)), set: (i10, r10, n10, a10) => (t10 ?? (t10 = e10()), Reflect.set(t10, r10, n10, a10)), has: (i10, r10) => (t10 ?? (t10 = e10()), Reflect.has(t10, r10)), deleteProperty: (i10, r10) => (t10 ?? (t10 = e10()), Reflect.deleteProperty(t10, r10)), ownKeys: (i10) => (t10 ?? (t10 = e10()), Reflect.ownKeys(t10)), getOwnPropertyDescriptor: (i10, r10) => (t10 ?? (t10 = e10()), Reflect.getOwnPropertyDescriptor(t10, r10)), defineProperty: (i10, r10, n10) => (t10 ?? (t10 = e10()), Reflect.defineProperty(t10, r10, n10)) });
  }
  function K(e10) {
    return "bigint" == typeof e10 ? e10.toString() + "n" : "string" == typeof e10 ? `"${e10}"` : `${e10}`;
  }
  function W(e10) {
    return Object.keys(e10).filter((t10) => void 0 !== e10[t10]._zod.optin && "optional" === e10[t10]._zod.optout);
  }
  let G = { safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER], int32: [-2147483648, 2147483647], uint32: [0, 4294967295], float32: [-34028234663852886e22, 34028234663852886e22], float64: [-Number.MAX_VALUE, Number.MAX_VALUE] }, X = { int64: [BigInt("-9223372036854775808"), BigInt("9223372036854775807")], uint64: [BigInt(0), BigInt("18446744073709551615")] };
  function q(e10, t10) {
    let i10 = e10._zod.def, r10 = i10.checks;
    if (r10 && r10.length > 0) throw Error(".pick() cannot be used on object schemas containing refinements");
    let n10 = {};
    return w(n10, e10, Y(e10, t10)), F(e10, S(i10, { shape: n10, checks: [] }));
  }
  function Y(e10, t10) {
    let i10 = x(e10), r10 = [];
    for (let e11 of Reflect.ownKeys(t10)) {
      if (!Object.getOwnPropertyDescriptor(i10, e11)?.enumerable) throw Error(`Unrecognized key: "${String(e11)}"`);
      t10[e11] && r10.push(e11);
    }
    return r10;
  }
  function H(e10, t10) {
    let i10 = e10._zod.def, r10 = i10.checks;
    if (r10 && r10.length > 0) throw Error(".omit() cannot be used on object schemas containing refinements");
    let n10 = new Set(Y(e10, t10)), a10 = {};
    return w(a10, e10, Reflect.ownKeys(x(e10)).filter((e11) => !n10.has(e11))), F(e10, S(i10, { shape: a10, checks: [] }));
  }
  function Q(e10, t10) {
    if (!E(t10)) throw Error("Invalid input to extend: expected a plain object");
    let i10 = e10._zod.def.checks;
    if (i10 && i10.length > 0) {
      let i11 = x(e10);
      for (let e11 of Reflect.ownKeys(t10)) if (void 0 !== Object.getOwnPropertyDescriptor(i11, e11)) throw Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
    }
    return F(e10, S(e10._zod.def, { shape: ee(e10, t10) }));
  }
  function ee(e10, t10) {
    let i10 = {};
    w(i10, e10, Reflect.ownKeys(x(e10)));
    for (let e11 of Reflect.ownKeys(t10)) {
      let r10 = Object.getOwnPropertyDescriptor(t10, e11);
      r10.enumerable && (r10.get ? k(i10, e11, () => t10[e11]) : I(i10, e11, r10.value));
    }
    return i10;
  }
  function et(e10, t10) {
    if (!E(t10)) throw Error("Invalid input to safeExtend: expected a plain object");
    return F(e10, S(e10._zod.def, { shape: ee(e10, t10) }));
  }
  function ei(e10, t10) {
    if (!t10?._zod?.def) throw Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");
    if (e10._zod.def.checks?.length) throw Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
    let i10 = {};
    w(i10, e10, Reflect.ownKeys(x(e10))), w(i10, t10, Reflect.ownKeys(x(t10)));
    let r10 = S(e10._zod.def, { shape: i10, get catchall() {
      return t10._zod.def.catchall;
    }, checks: t10._zod.def.checks ?? [] });
    return F(e10, r10);
  }
  function er(e10, t10, i10, r10 = "partial") {
    let n10 = t10._zod.def.checks;
    if (n10 && n10.length > 0) throw Error(`.${r10}() cannot be used on object schemas containing refinements`);
    let a10 = i10 ? new Set(Y(t10, i10)) : void 0, o10 = {};
    return w(o10, t10, Reflect.ownKeys(x(t10)), e10 && ((t11, i11) => a10 && !a10.has(i11) ? t11 : new e10({ type: "optional", innerType: t11 }))), F(t10, S(t10._zod.def, { shape: o10, checks: [] }));
  }
  function en(e10, t10, i10) {
    let r10 = i10 ? new Set(Y(t10, i10)) : void 0, n10 = {};
    return w(n10, t10, Reflect.ownKeys(x(t10)), (t11, i11) => r10 && !r10.has(i11) ? t11 : new e10({ type: "nonoptional", innerType: t11 })), F(t10, S(t10._zod.def, { shape: n10 }));
  }
  function ea(e10, t10 = 0) {
    if (true === e10.aborted) return true;
    for (let i10 = t10; i10 < e10.issues.length; i10++) if (e10.issues[i10]?.continue !== true) return true;
    return false;
  }
  function eo(e10, t10 = 0) {
    if (true === e10.aborted) return true;
    for (let i10 = t10; i10 < e10.issues.length; i10++) if (e10.issues[i10]?.continue === false) return true;
    return false;
  }
  function eu(e10, t10) {
    return t10.map((t11) => (t11.path ?? (t11.path = []), t11.path.unshift(e10), t11));
  }
  function es(e10) {
    return "string" == typeof e10 ? e10 : e10?.message;
  }
  function el(e10) {
    let t10 = [];
    for (let i10 of e10 ?? []) {
      let e11 = i10._zod.def;
      if (!/_(length|size)$|_equals$/.test(e11.check)) break;
      let r10 = e11.maximum ?? e11.length ?? e11.size;
      r10 >= 0 && t10.push([r10, i10]);
    }
    return t10;
  }
  function ed(e10, t10, i10) {
    var r10;
    for (let n10 = t10; n10 < e10.length; n10++) (r10 = e10[n10]).schema ?? (r10.schema = i10);
  }
  function ec(e10, t10, i10) {
    let r10 = e10.inst?._zod?.traits;
    r10?.has("$ZodType") && (r10.has("$ZodCheck") ? e10.schema ?? (e10.schema = e10.inst) : e10.schema = e10.inst);
    let n10 = e10.schema !== e10.inst ? e10.schema?._zod.def?.error : void 0, a10 = e10.message ? e10.message : es(e10.inst?._zod.def?.error?.(e10)) ?? es(n10?.(e10)) ?? es(t10?.error?.(e10)) ?? es(i10.customError?.(e10)) ?? es(i10.localeError?.(e10)) ?? "Invalid input", o10 = {};
    for (let t11 of Object.keys(e10)) "inst" !== t11 && "schema" !== t11 && "continue" !== t11 && "input" !== t11 && "__proto__" !== t11 && (o10[t11] = e10[t11]);
    return o10.path ?? (o10.path = []), o10.message = a10, t10?.reportInput && (o10.input = e10.input), o10;
  }
  function em(e10) {
    return e10 instanceof Set ? "set" : e10 instanceof Map ? "map" : e10 instanceof File ? "file" : "unknown";
  }
  let ef = /[\uD800-\uDBFF]/;
  function ep(e10) {
    let t10 = e10.length;
    if (!ef.test(e10)) return t10;
    let i10 = t10;
    for (let r10 = 0; r10 < t10 - 1; r10++) (64512 & e10.charCodeAt(r10)) == 55296 && (64512 & e10.charCodeAt(r10 + 1)) == 56320 && (i10--, r10++);
    return i10;
  }
  function ev(e10) {
    return Array.isArray(e10) ? "array" : "string" == typeof e10 ? "string" : "unknown";
  }
  function eg(e10) {
    let t10 = typeof e10;
    switch (t10) {
      case "number":
        return Number.isNaN(e10) ? "nan" : "number";
      case "object":
        if (null === e10) return "null";
        if (Array.isArray(e10)) return "array";
        if (e10 && Object.getPrototypeOf(e10) !== Object.prototype && "constructor" in e10 && e10.constructor) return e10.constructor.name;
    }
    return t10;
  }
  function e$(...e10) {
    let [t10, i10, r10] = e10;
    return "string" == typeof t10 ? { message: t10, code: "custom", input: i10, inst: r10 } : { ...t10 };
  }
  function eh(e10) {
    return Object.entries(e10).filter(([e11, t10]) => Number.isNaN(Number.parseInt(e11, 10))).map((e11) => e11[1]);
  }
  function e_(e10) {
    let t10 = atob(e10), i10 = new Uint8Array(t10.length);
    for (let e11 = 0; e11 < t10.length; e11++) i10[e11] = t10.charCodeAt(e11);
    return i10;
  }
  function ey(e10) {
    let t10 = "";
    for (let i10 = 0; i10 < e10.length; i10++) t10 += String.fromCharCode(e10[i10]);
    return btoa(t10);
  }
  function eb(e10) {
    let t10 = e10.replace(/-/g, "+").replace(/_/g, "/"), i10 = "=".repeat((4 - t10.length % 4) % 4);
    return e_(t10 + i10);
  }
  function ex(e10) {
    return ey(e10).replace(/\+/g, "-").replace(/\//g, "_").replace(/=/g, "");
  }
  function ek(e10) {
    let t10 = e10.replace(/^0x/, "");
    if (t10.length % 2 != 0) throw Error("Invalid hex string length");
    let i10 = new Uint8Array(t10.length / 2);
    for (let e11 = 0; e11 < t10.length; e11 += 2) i10[e11 / 2] = Number.parseInt(t10.slice(e11, e11 + 2), 16);
    return i10;
  }
  function eI(e10) {
    return Array.from(e10).map((e11) => e11.toString(16).padStart(2, "0")).join("");
  }
  class ew {
    constructor(...e10) {
    }
  }
  function eS(e10, t10) {
    for (let i10 in t10) {
      let r10 = Object.getOwnPropertyDescriptor(t10, i10);
      r10.get ? Object.defineProperty(e10, i10, { ...r10, enumerable: false }) : (function(e11, t11, i11) {
        Object.defineProperty(e11, t11, { configurable: true, get() {
          return this == null ? i11 : ez(this, t11, i11.bind(this));
        }, set(e12) {
          ez(this, t11, e12);
        } });
      })(e10, i10, r10.value);
    }
  }
  function ez(e10, t10, i10, r10 = true) {
    return Object.defineProperty(e10, t10, { configurable: true, writable: true, enumerable: r10, value: i10 }), i10;
  }
  function eU(e10, t10, i10) {
    return ez(e10, t10, i10, false);
  }
  function eO(e10, t10) {
    for (let i10 in e10) {
      let r10 = e10[i10];
      Object.defineProperty(t10, i10, { configurable: true, enumerable: true, get() {
        return ez(this, i10, r10(this));
      }, set(e11) {
        ez(this, i10, e11);
      } });
    }
    return t10;
  }
  let eN = false, eD = { configurable: true, get() {
    eN = true;
  } };
  function eA(e10, i10, r10) {
    let n10 = Object.getPrototypeOf(e10._zod);
    if (i10 in n10 && t !== e10._zod) {
      t = void 0;
      return;
    }
    t = e10._zod, Object.defineProperty(n10, i10, { configurable: true, get() {
      Object.defineProperty(this, i10, eD);
      let e11 = eN;
      eN = false;
      try {
        let t10 = r10(this);
        return eN ? delete this[i10] : Object.defineProperty(this, i10, { configurable: true, writable: true, value: t10 }), eN = eN || e11, t10;
      } catch (t10) {
        throw delete this[i10], eN = eN || e11, t10;
      }
    }, set(e11) {
      Object.defineProperty(this, i10, { configurable: true, writable: true, value: e11 });
    } });
  }
  function eZ(e10, t10, i10, r10) {
    let n10, a10 = t10 in (n10 = Object.getPrototypeOf(e10)) ? void 0 : n10;
    a10 && Object.defineProperty(a10, t10, { configurable: true, get() {
      let e11 = { configurable: true, writable: true, enumerable: r10, value: void 0 };
      return Object.defineProperty(this, t10, e11), e11.value = i10(this), Object.defineProperty(this, t10, e11), e11.value;
    }, set(e11) {
      Object.defineProperty(this, t10, { configurable: true, writable: true, enumerable: r10, value: e11 });
    } });
  }
  let ej = "~constantCatch";
  function eP(e10) {
    let t10 = () => e10;
    return t10[ej] = true, t10;
  }
  let eE = Object.freeze({ status: "aborted" }), eT = { value: void 0, enumerable: false }, eL = "captureStackTrace" in Error ? Error : null;
  function eC(e10, t10, i10, r10) {
    function n10(e11) {
      this.def = e11, this.constr = l10, this.traits = /* @__PURE__ */ new Set();
    }
    n10.prototype = {};
    let a10 = i10 && /* @__PURE__ */ new WeakSet();
    function o10(r11, o11) {
      if (r11._zod) {
        if (r11._zod.traits.has(e10)) return;
      } else {
        eT.value = new n10(o11);
        try {
          Object.defineProperty(r11, "_zod", eT);
        } finally {
          eT.value = void 0;
        }
      }
      if (r11._zod.traits.add(e10), t10(r11, o11), a10) {
        let e11 = Object.getPrototypeOf(r11), t11 = r11._zod.constr.prototype, n11 = e11;
        for (; n11 && n11 !== t11; ) n11 = Object.getPrototypeOf(n11);
        let o12 = n11 ?? e11;
        a10.has(o12) || (a10.add(o12), eS(o12, i10));
      }
      let u11 = l10.prototype;
      for (let e11 in u11) Object.prototype.hasOwnProperty.call(u11, e11) && (e11 in r11 || (r11[e11] = u11[e11].bind(r11)));
    }
    let u10 = r10?.Parent ?? Object;
    class s10 extends u10 {
    }
    function l10(e11) {
      let t11 = r10?.Parent ? (function(e12) {
        let t12 = eL;
        if (t12) {
          let i12 = t12.stackTraceLimit;
          if ("number" == typeof i12) {
            try {
              t12.stackTraceLimit = 0;
            } catch {
              return eL = null, new e12();
            }
            try {
              return new e12();
            } finally {
              t12.stackTraceLimit = i12;
            }
          }
        }
        return new e12();
      })(s10) : this;
      o10(t11, e11);
      let i11 = t11._zod.deferred;
      if (i11) {
        for (let e12 of i11) e12();
        t11._zod.deferred = void 0;
      }
      let n11 = globalThis.__zod_globalConfig?.postProcessor;
      return n11 && n11(t11), t11;
    }
    return Object.defineProperty(s10, "name", { value: e10 }), Object.defineProperty(l10, "init", { value: o10 }), Object.defineProperty(l10, Symbol.hasInstance, { value: (t11) => !!r10?.Parent && t11 instanceof r10.Parent || t11?._zod?.traits?.has(e10) }), Object.defineProperty(l10, "name", { value: e10 }), l10;
  }
  let eR = /* @__PURE__ */ Symbol("zod_brand");
  class eM extends Error {
    constructor() {
      super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
    }
  }
  class eJ extends Error {
    constructor(e10) {
      super(`Encountered unidirectional transform during encode: ${e10}`), this.name = "ZodEncodeError";
    }
  }
  (n1 = globalThis).__zod_globalConfig ?? (n1.__zod_globalConfig = {});
  let eF = globalThis.__zod_globalConfig;
  function eV(e10) {
    return e10 && Object.assign(eF, e10), eF;
  }
  e.i(616696);
  let eB = { get: function() {
    let e10 = this._zod;
    return e10.message ?? (e10.message = JSON.stringify(e10.def, c, 2)), e10.message;
  }, set: function(e10) {
    this._zod.message = e10;
  }, enumerable: true, configurable: true }, eK = { value: void 0, enumerable: false }, eW = new WeakSet([Object.prototype, Error.prototype]), eG = (e10, t10) => {
    e10.name = "$ZodError", eK.value = t10, Object.defineProperty(e10, "issues", eK), eK.value = void 0, Object.defineProperty(e10, "message", eB);
    let i10 = Object.getPrototypeOf(e10);
    eW.has(i10) || (eW.add(i10), Object.defineProperty(i10, "toString", { configurable: true, enumerable: false, get() {
      let e11 = () => this.message;
      return Object.defineProperty(this, "toString", { value: e11, configurable: true, writable: true }), e11;
    }, set(e11) {
      Object.defineProperty(this, "toString", { value: e11, configurable: true, writable: true });
    } }));
  }, eX = eC("$ZodError", eG), eq = eC("$ZodError", eG, void 0, { Parent: Error });
  function eY(e10, t10 = (e11) => e11.message) {
    let i10 = {}, r10 = [];
    for (let o10 of e10.issues) if (o10.path.length > 0) {
      var n10, a10;
      (n10 = o10.path[0], a10 = () => [], !Object.prototype.hasOwnProperty.call(i10, n10) && ("__proto__" === n10 ? Object.defineProperty(i10, n10, { value: a10(), writable: true, enumerable: true, configurable: true }) : i10[n10] = a10()), i10[n10]).push(t10(o10));
    } else r10.push(t10(o10));
    return { formErrors: r10, fieldErrors: i10 };
  }
  function eH(e10, t10 = (e11) => e11.message) {
    let i10 = { _errors: [] }, r10 = (e11, n10 = []) => {
      for (let a10 of e11.issues) if ("invalid_union" === a10.code && a10.errors.length) a10.errors.map((e12) => r10({ issues: e12 }, [...n10, ...a10.path]));
      else if ("invalid_key" === a10.code) r10({ issues: a10.issues }, [...n10, ...a10.path]);
      else if ("invalid_element" === a10.code) r10({ issues: a10.issues }, [...n10, ...a10.path]);
      else {
        let e12 = [...n10, ...a10.path];
        if (0 === e12.length) i10._errors.push(t10(a10));
        else {
          let r11 = i10, n11 = 0;
          for (; n11 < e12.length; ) {
            let i11 = e12[n11], o10 = n11 === e12.length - 1;
            if ("_errors" === i11) {
              o10 && r11._errors.push(t10(a10)), n11++;
              continue;
            }
            Object.prototype.hasOwnProperty.call(r11, i11) || Object.defineProperty(r11, i11, { value: { _errors: [] }, enumerable: true, writable: true, configurable: true });
            let u10 = r11[i11];
            o10 && u10._errors.push(t10(a10)), r11 = u10, n11++;
          }
        }
      }
    };
    return r10(e10), i10;
  }
  function eQ(e10, t10 = (e11) => e11.message) {
    let i10 = { errors: [] }, r10 = (e11, n10 = []) => {
      var a10;
      for (let o10 of e11.issues) if ("invalid_union" === o10.code && o10.errors.length) o10.errors.map((e12) => r10({ issues: e12 }, [...n10, ...o10.path]));
      else if ("invalid_key" === o10.code) r10({ issues: o10.issues }, [...n10, ...o10.path]);
      else if ("invalid_element" === o10.code) r10({ issues: o10.issues }, [...n10, ...o10.path]);
      else {
        let e12 = [...n10, ...o10.path];
        if (0 === e12.length) {
          i10.errors.push(t10(o10));
          continue;
        }
        let r11 = i10, u10 = 0;
        for (; u10 < e12.length; ) {
          let i11 = e12[u10], n11 = u10 === e12.length - 1;
          "string" == typeof i11 ? (r11.properties ?? (r11.properties = {}), Object.prototype.hasOwnProperty.call(r11.properties, i11) || Object.defineProperty(r11.properties, i11, { value: { errors: [] }, enumerable: true, writable: true, configurable: true }), r11 = r11.properties[i11]) : (r11.items ?? (r11.items = []), (a10 = r11.items)[i11] ?? (a10[i11] = { errors: [] }), r11 = r11.items[i11]), n11 && r11.errors.push(t10(o10)), u10++;
        }
      }
    };
    return r10(e10), i10;
  }
  function e0(e10) {
    let t10 = [];
    for (let i10 of e10.map((e11) => "object" == typeof e11 ? e11.key : e11)) "number" == typeof i10 ? t10.push(`[${i10}]`) : "symbol" == typeof i10 ? t10.push(`[${JSON.stringify(String(i10))}]`) : /[^\w$]/.test(i10) ? t10.push(`[${JSON.stringify(i10)}]`) : (t10.length && t10.push("."), t10.push(i10));
    return t10.join("");
  }
  function e4(e10) {
    let t10 = [];
    for (let i10 of [...e10.issues].sort((e11, t11) => (e11.path ?? []).length - (t11.path ?? []).length)) t10.push(`\u2716 ${i10.message}`), i10.path?.length && t10.push(`  \u2192 at ${e0(i10.path)}`);
    return t10.join("\n");
  }
  function e6(e10, t10) {
    return { callee: t10?.callee ?? e10, Err: t10?.Err };
  }
  e.s(["$ZodError", 0, eX, "$ZodRealError", 0, eq, "flattenError", 0, eY, "formatError", 0, eH, "prettifyError", 0, e4, "toDotPath", 0, e0, "treeifyError", 0, eQ], 936582);
  let e1 = (e10) => {
    let t10 = (i10, r10, n10, a10) => {
      let o10 = n10 ? { ...n10, async: false } : { async: false }, u10 = i10._zod.run({ value: r10, issues: [] }, o10);
      if (u10 instanceof Promise) throw new eM();
      if (u10.issues.length) {
        let i11 = new (a10?.Err ?? e10)(u10.issues.map((e11) => ec(e11, o10, eV())));
        throw Z(i11, a10?.callee ?? t10), i11;
      }
      return u10.value;
    };
    return t10;
  }, e2 = e1(eq), e9 = (e10) => {
    let t10 = async (i10, r10, n10, a10) => {
      let o10 = n10 ? { ...n10, async: true } : { async: true }, u10 = i10._zod.run({ value: r10, issues: [] }, o10);
      if (u10 instanceof Promise && (u10 = await u10), u10.issues.length) {
        let i11 = new (a10?.Err ?? e10)(u10.issues.map((e11) => ec(e11, o10, eV())));
        throw Z(i11, a10?.callee ?? t10), i11;
      }
      return u10.value;
    };
    return t10;
  }, e7 = e9(eq), e5 = (e10) => (t10, i10, r10) => {
    let n10 = r10 ? { ...r10, async: false } : { async: false }, a10 = t10._zod.run({ value: i10, issues: [] }, n10);
    if (a10 instanceof Promise) throw new eM();
    return a10.issues.length ? e8(e10, a10.issues, n10) : { success: true, data: a10.value };
  }, e3 = e5(eq);
  function e8(e10, t10, i10) {
    let r10;
    return { success: false, get error() {
      return r10 || (r10 = new e10(t10.map((e11) => ec(e11, i10, eV()))), t10 = void 0, i10 = void 0), r10;
    }, set error(e11) {
      r10 = e11, t10 = void 0, i10 = void 0;
    } };
  }
  let te = (e10) => async (t10, i10, r10) => {
    let n10 = r10 ? { ...r10, async: true } : { async: true }, a10 = t10._zod.run({ value: i10, issues: [] }, n10);
    return a10 instanceof Promise && (a10 = await a10), a10.issues.length ? e8(e10, a10.issues, n10) : { success: true, data: a10.value };
  }, tt = te(eq), ti = /* @__PURE__ */ Symbol.for("zod.compile.invalid"), tr = /* @__PURE__ */ Symbol.for("zod.compile.fallback"), tn = (e10, t10, i10) => {
    let r10 = e10._zod.bag.validator;
    if (void 0 !== r10) {
      if (r10(t10) !== ti) return true;
      if (true === r10.definite && void 0 === i10) return false;
    }
    var n10 = e10, a10 = t10, o10 = i10;
    let u10, s10 = o10 ? { ...o10, async: false, abortEarly: true } : { async: false, abortEarly: true }, l10 = n10._zod.bag.fallbackRun;
    if (l10 ? (s10[tr] = true, u10 = l10({ value: a10, issues: [] }, s10)) : u10 = n10._zod.run({ value: a10, issues: [] }, s10), u10 instanceof Promise) throw new eM();
    return 0 === u10.issues.length;
  }, ta = async (e10, t10, i10) => {
    let r10 = i10 ? { ...i10, async: true, abortEarly: true } : { async: true, abortEarly: true }, n10 = e10._zod.run({ value: t10, issues: [] }, r10);
    return n10 instanceof Promise && (n10 = await n10), 0 === n10.issues.length;
  }, to = (e10) => {
    let t10 = e1(e10), i10 = (e11, r10, n10, a10) => t10(e11, r10, n10 ? { ...n10, direction: "backward" } : { direction: "backward" }, e6(i10, a10));
    return i10;
  }, tu = to(eq), ts = (e10) => {
    let t10 = e1(e10), i10 = (e11, r10, n10, a10) => t10(e11, r10, n10, e6(i10, a10));
    return i10;
  }, tl = ts(eq), td = (e10) => {
    let t10 = e9(e10), i10 = async (e11, r10, n10, a10) => {
      let o10 = n10 ? { ...n10, direction: "backward" } : { direction: "backward" };
      return await t10(e11, r10, o10, e6(i10, a10));
    };
    return i10;
  }, tc = td(eq), tm = (e10) => {
    let t10 = e9(e10), i10 = async (e11, r10, n10, a10) => await t10(e11, r10, n10, e6(i10, a10));
    return i10;
  }, tf = tm(eq), tp = (e10) => (t10, i10, r10) => {
    let n10 = r10 ? { ...r10, direction: "backward" } : { direction: "backward" };
    return e5(e10)(t10, i10, n10);
  }, tv = tp(eq), tg = (e10) => (t10, i10, r10) => e5(e10)(t10, i10, r10), t$ = tg(eq), th = (e10) => async (t10, i10, r10) => {
    let n10 = r10 ? { ...r10, direction: "backward" } : { direction: "backward" };
    return te(e10)(t10, i10, n10);
  }, t_ = th(eq), ty = (e10) => async (t10, i10, r10) => te(e10)(t10, i10, r10), tb = ty(eq);
  e.s(["_decode", 0, ts, "_decodeAsync", 0, tm, "_encode", 0, to, "_encodeAsync", 0, td, "_parse", 0, e1, "_parseAsync", 0, e9, "_safeDecode", 0, tg, "_safeDecodeAsync", 0, ty, "_safeEncode", 0, tp, "_safeEncodeAsync", 0, th, "_safeParse", 0, e5, "_safeParseAsync", 0, te, "decode", 0, tl, "decodeAsync", 0, tf, "encode", 0, tu, "encodeAsync", 0, tc, "parse", 0, e2, "parseAsync", 0, e7, "safeDecode", 0, t$, "safeDecodeAsync", 0, tb, "safeEncode", 0, tv, "safeEncodeAsync", 0, t_, "safeParse", 0, e3, "safeParseAsync", 0, tt, "validate", 0, tn, "validateAsync", 0, ta], 735571), e.i(735571), e.i(936582);
  let tx = /^[cC][0-9a-z]{6,}$/, tk = /^[0-9a-z]+$/, tI = /^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/, tw = /^[0-9a-vA-V]{20}$/, tS = /^[A-Za-z0-9]{27}$/, tz = /^[a-zA-Z0-9_-]{21}$/;
  function tU(e10) {
    return RegExp(`^[a-zA-Z0-9_-]{${e10}}$`);
  }
  let tO = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/, tN = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/, tD = (e10) => e10 ? RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e10}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`) : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/, tA = tD(4), tZ = tD(6), tj = tD(7), tP = /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/, tE = /^[^\s@"]{1,64}@[^\s@]{1,255}$/u;
  function tT() {
    return RegExp("^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$", "u");
  }
  let tL = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, tC = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/, tR = (e10) => {
    let t10 = J(e10 ?? ":");
    return RegExp(`^(?:[0-9A-F]{2}${t10}){5}[0-9A-F]{2}$|^(?:[0-9a-f]{2}${t10}){5}[0-9a-f]{2}$`);
  }, tM = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/, tJ = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, tF = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/, tV = /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/, tB = /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/, tK = /^(?=.{1,253}$)([a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,63}$/, tW = /^https?$/, tG = /^\+[1-9]\d{6,14}$/, tX = /^\d(?:[ -]?\d){11,18}$/, tq = /^(?:AED|AFN|ALL|AMD|AOA|ARS|AUD|AWG|AZN|BAM|BBD|BDT|BHD|BIF|BMD|BND|BOB|BOV|BRL|BSD|BTN|BWP|BYN|BZD|CAD|CDF|CHE|CHF|CHW|CLF|CLP|CNY|COP|COU|CRC|CUP|CVE|CZK|DJF|DKK|DOP|DZD|EGP|ERN|ETB|EUR|FJD|FKP|GBP|GEL|GHS|GIP|GMD|GNF|GTQ|GYD|HKD|HNL|HTG|HUF|IDR|ILS|INR|IQD|IRR|ISK|JMD|JOD|JPY|KES|KGS|KHR|KMF|KPW|KRW|KWD|KYD|KZT|LAK|LBP|LKR|LRD|LSL|LYD|MAD|MDL|MGA|MKD|MMK|MNT|MOP|MRU|MUR|MVR|MWK|MXN|MXV|MYR|MZN|NAD|NGN|NIO|NOK|NPR|NZD|OMR|PAB|PEN|PGK|PHP|PKR|PLN|PYG|QAR|RON|RSD|RUB|RWF|SAR|SBD|SCR|SDG|SEK|SGD|SHP|SLE|SOS|SRD|SSP|STN|SVC|SYP|SZL|THB|TJS|TMT|TND|TOP|TRY|TTD|TWD|TZS|UAH|UGX|USD|USN|UYI|UYU|UYW|UZS|VED|VES|VND|VUV|WST|XAD|XAF|XAG|XAU|XBA|XBB|XBC|XBD|XCD|XCG|XDR|XOF|XPD|XPF|XPT|XSU|XTS|XUA|XXX|YER|ZAR|ZMW|ZWG)$/, tY = /^[A-Z]{2}(?!00|01|99)\d{2}[A-Z0-9]{11,30}$/, tH = "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))", tQ = RegExp(`^${tH}$`);
  function t0(e10) {
    let t10 = "(?:[01]\\d|2[0-3]):[0-5]\\d";
    return "number" == typeof e10.precision ? -1 === e10.precision ? `${t10}` : 0 === e10.precision ? `${t10}:[0-5]\\d` : `${t10}:[0-5]\\d\\.\\d{${e10.precision}}` : e10.seconds ? `${t10}:[0-5]\\d(?:\\.\\d+)?` : `${t10}(?::[0-5]\\d(?:\\.\\d+)?)?`;
  }
  function t4(e10) {
    return RegExp(`^${t0(e10)}$`);
  }
  function t6(e10) {
    let t10 = ["Z"];
    e10.offset && t10.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");
    let i10 = `${t0({ precision: e10.precision, seconds: true })}(?:${t10.join("|")})`, r10 = e10.local ? `${i10}|${t0({ precision: e10.precision })}` : i10;
    return RegExp(`^${tH}T(?:${r10})$`);
  }
  let t1 = /^[\s\S]{0,}$/, t2 = (e10) => {
    let t10 = e10 ? `[\\s\\S]{${e10?.minimum ?? 0},${e10?.maximum ?? ""}}` : "[\\s\\S]*";
    return RegExp(`^${t10}$`);
  }, t9 = /^-?\d+n?$/, t7 = /^-?\d+$/, t5 = /^-?\d+(?:\.\d+)?$/, t3 = /^(?:true|false)$/i, t8 = /^null$/i, ie = /^undefined$/i, it = /^[^A-Z]*$/, ii = /^[^a-z]*$/, ir = /^[0-9a-fA-F]*$/;
  function ia(e10, t10) {
    return RegExp(`^[A-Za-z0-9+/]{${e10}}${t10}$`);
  }
  function io(e10) {
    return RegExp(`^[A-Za-z0-9_-]{${e10}}$`);
  }
  let iu = ia(22, "=="), is = io(22), il = ia(27, "="), id = io(27), ic = ia(43, "="), im = io(43), ip = ia(64, ""), iv = io(64), ig = ia(86, "=="), i$ = io(86);
  e.s(["anyString", 0, t1, "base64", 0, tF, "base64url", 0, tV, "bigint", 0, t9, "boolean", 0, t3, "browserEmail", 0, /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/, "cidrv4", 0, tM, "cidrv6", 0, tJ, "creditCard", 0, tX, "cuid", 0, tx, "cuid2", 0, tk, "currencyCode", 0, tq, "date", 0, tQ, "datetime", 0, t6, "domain", 0, tK, "duration", 0, tO, "e164", 0, tG, "email", 0, tP, "emoji", 0, tT, "extendedDuration", 0, /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/, "guid", 0, tN, "hex", 0, ir, "hostname", 0, tB, "html5Email", 0, /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/, "httpProtocol", 0, tW, "iban", 0, tY, "idnEmail", 0, tE, "integer", 0, t7, "ipv4", 0, tL, "ipv6", 0, tC, "ksuid", 0, tS, "lowercase", 0, it, "mac", 0, tR, "md5_base64", 0, iu, "md5_base64url", 0, is, "md5_hex", 0, /^[0-9a-fA-F]{32}$/, "nanoid", 0, tz, "nanoidOfLength", 0, tU, "null", 0, t8, "number", 0, t5, "rfc5322Email", 0, /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/, "sha1_base64", 0, il, "sha1_base64url", 0, id, "sha1_hex", 0, /^[0-9a-fA-F]{40}$/, "sha256_base64", 0, ic, "sha256_base64url", 0, im, "sha256_hex", 0, /^[0-9a-fA-F]{64}$/, "sha384_base64", 0, ip, "sha384_base64url", 0, iv, "sha384_hex", 0, /^[0-9a-fA-F]{96}$/, "sha512_base64", 0, ig, "sha512_base64url", 0, i$, "sha512_hex", 0, /^[0-9a-fA-F]{128}$/, "string", 0, t2, "time", 0, t4, "ulid", 0, tI, "undefined", 0, ie, "unicodeEmail", 0, tE, "uppercase", 0, ii, "uuid", 0, tD, "uuid4", 0, tA, "uuid6", 0, tZ, "uuid7", 0, tj, "xid", 0, tw], 559217);
  let ih = eC("$ZodCheck", (e10, t10) => {
    var i10;
    e10._zod ?? (e10._zod = {}), e10._zod.def = t10, (i10 = e10._zod).onattach ?? (i10.onattach = []);
  }), i_ = (e10) => {
    let t10 = e10.value;
    return !p(t10) && void 0 !== t10.size;
  }, iy = (e10) => {
    let t10 = e10.value;
    return !p(t10) && void 0 !== t10.length;
  }, ib = { number: "number", bigint: "bigint", object: "date" }, ix = eC("$ZodCheckLessThan", (e10, t10) => {
    ih.init(e10, t10);
    let i10 = ib[typeof t10.value];
    e10._zod.check = (r10) => {
      (t10.inclusive ? r10.value <= t10.value : r10.value < t10.value) || r10.issues.push({ origin: ib[typeof r10.value] ?? i10, code: "too_big", maximum: "object" == typeof t10.value ? t10.value.getTime() : t10.value, input: r10.value, inclusive: t10.inclusive, inst: e10, continue: !t10.abort });
    };
  }), ik = eC("$ZodCheckGreaterThan", (e10, t10) => {
    ih.init(e10, t10);
    let i10 = ib[typeof t10.value];
    e10._zod.check = (r10) => {
      (t10.inclusive ? r10.value >= t10.value : r10.value > t10.value) || r10.issues.push({ origin: ib[typeof r10.value] ?? i10, code: "too_small", minimum: "object" == typeof t10.value ? t10.value.getTime() : t10.value, input: r10.value, inclusive: t10.inclusive, inst: e10, continue: !t10.abort });
    };
  }), iI = eC("$ZodCheckMultipleOf", (e10, t10) => {
    ih.init(e10, t10), e10._zod.check = (i10) => {
      if (typeof i10.value != typeof t10.value) throw Error("Cannot mix number and bigint in multiple_of check.");
      ("bigint" == typeof i10.value ? t10.value !== BigInt(0) && i10.value % t10.value === BigInt(0) : 0 === g(i10.value, t10.value)) || i10.issues.push({ origin: typeof i10.value, code: "not_multiple_of", divisor: t10.value, input: i10.value, inst: e10, continue: !t10.abort });
    };
  }), iw = eC("$ZodCheckNumberFormat", (e10, t10) => {
    ih.init(e10, t10), t10.format = t10.format || "float64";
    let i10 = t10.format?.includes("int"), r10 = i10 ? "int" : "number", [n10, a10] = G[t10.format];
    e10._zod.check = (o10) => {
      let u10 = o10.value;
      if (i10) {
        if (!Number.isInteger(u10)) return void o10.issues.push({ expected: r10, format: t10.format, code: "invalid_type", continue: false, input: u10, inst: e10 });
        if (!Number.isSafeInteger(u10)) return void (u10 > 0 ? o10.issues.push({ input: u10, code: "too_big", maximum: Number.MAX_SAFE_INTEGER, note: "Integers must be within the safe integer range.", inst: e10, origin: r10, inclusive: true, continue: !t10.abort }) : o10.issues.push({ input: u10, code: "too_small", minimum: Number.MIN_SAFE_INTEGER, note: "Integers must be within the safe integer range.", inst: e10, origin: r10, inclusive: true, continue: !t10.abort }));
      }
      u10 < n10 && o10.issues.push({ origin: "number", input: u10, code: "too_small", minimum: n10, inclusive: true, inst: e10, continue: !t10.abort }), u10 > a10 && o10.issues.push({ origin: "number", input: u10, code: "too_big", maximum: a10, inclusive: true, inst: e10, continue: !t10.abort });
    };
  }), iS = eC("$ZodCheckBigIntFormat", (e10, t10) => {
    ih.init(e10, t10);
    let [i10, r10] = X[t10.format];
    e10._zod.check = (n10) => {
      let a10 = n10.value;
      a10 < i10 && n10.issues.push({ origin: "bigint", input: a10, code: "too_small", minimum: i10, inclusive: true, inst: e10, continue: !t10.abort }), a10 > r10 && n10.issues.push({ origin: "bigint", input: a10, code: "too_big", maximum: r10, inclusive: true, inst: e10, continue: !t10.abort });
    };
  }), iz = eC("$ZodCheckMaxSize", (e10, t10) => {
    var i10;
    ih.init(e10, t10), (i10 = e10._zod.def).when ?? (i10.when = i_), e10._zod.check = (i11) => {
      let r10 = i11.value;
      r10.size <= t10.maximum || i11.issues.push({ origin: em(r10), code: "too_big", maximum: t10.maximum, inclusive: true, input: r10, inst: e10, continue: !t10.abort });
    };
  }), iU = eC("$ZodCheckMinSize", (e10, t10) => {
    var i10;
    ih.init(e10, t10), (i10 = e10._zod.def).when ?? (i10.when = i_), e10._zod.check = (i11) => {
      let r10 = i11.value;
      r10.size >= t10.minimum || i11.issues.push({ origin: em(r10), code: "too_small", minimum: t10.minimum, inclusive: true, input: r10, inst: e10, continue: !t10.abort });
    };
  }), iO = eC("$ZodCheckSizeEquals", (e10, t10) => {
    var i10;
    ih.init(e10, t10), (i10 = e10._zod.def).when ?? (i10.when = i_), e10._zod.check = (i11) => {
      let r10 = i11.value, n10 = r10.size;
      if (n10 === t10.size) return;
      let a10 = n10 > t10.size;
      i11.issues.push({ origin: em(r10), ...a10 ? { code: "too_big", maximum: t10.size } : { code: "too_small", minimum: t10.size }, inclusive: true, exact: true, input: i11.value, inst: e10, continue: !t10.abort });
    };
  }), iN = eC("$ZodCheckMaxLength", (e10, t10) => {
    var i10;
    ih.init(e10, t10), (i10 = e10._zod.def).when ?? (i10.when = iy), e10._zod.check = (i11) => {
      let r10 = i11.value, n10 = r10.length;
      if (("string" == typeof r10 && n10 > t10.maximum ? ep(r10) : n10) <= t10.maximum) return;
      let a10 = ev(r10);
      i11.issues.push({ origin: a10, code: "too_big", maximum: t10.maximum, inclusive: true, input: r10, inst: e10, continue: !t10.abort });
    };
  }), iD = eC("$ZodCheckMinLength", (e10, t10) => {
    var i10;
    ih.init(e10, t10), (i10 = e10._zod.def).when ?? (i10.when = iy), e10._zod.check = (i11) => {
      let r10 = i11.value, n10 = r10.length;
      if (("string" == typeof r10 && n10 >= t10.minimum && n10 < 2 * t10.minimum ? ep(r10) : n10) >= t10.minimum) return;
      let a10 = ev(r10);
      i11.issues.push({ origin: a10, code: "too_small", minimum: t10.minimum, inclusive: true, input: r10, inst: e10, continue: !t10.abort });
    };
  }), iA = eC("$ZodCheckLengthEquals", (e10, t10) => {
    var i10;
    ih.init(e10, t10), (i10 = e10._zod.def).when ?? (i10.when = iy), e10._zod.check = (i11) => {
      let r10 = i11.value, n10 = r10.length, a10 = "string" == typeof r10 && n10 >= t10.length && n10 <= 2 * t10.length ? ep(r10) : n10;
      if (a10 === t10.length) return;
      let o10 = ev(r10), u10 = a10 > t10.length;
      i11.issues.push({ origin: o10, ...u10 ? { code: "too_big", maximum: t10.length } : { code: "too_small", minimum: t10.length }, inclusive: true, exact: true, input: i11.value, inst: e10, continue: !t10.abort });
    };
  }), iZ = eC("$ZodCheckStringFormat", (e10, t10) => {
    var i10, r10;
    ih.init(e10, t10), t10.pattern ? (i10 = e10._zod).check ?? (i10.check = (i11) => {
      t10.pattern.lastIndex = 0, t10.pattern.test(i11.value) || i11.issues.push({ origin: "string", code: "invalid_format", format: t10.format, input: i11.value, ...t10.pattern ? { pattern: t10.pattern.toString() } : {}, inst: e10, continue: !t10.abort });
    }) : (r10 = e10._zod).check ?? (r10.check = () => {
    });
  }), ij = eC("$ZodCheckRegex", (e10, t10) => {
    iZ.init(e10, t10), e10._zod.check = (i10) => {
      t10.pattern.lastIndex = 0, t10.pattern.test(i10.value) || i10.issues.push({ origin: "string", code: "invalid_format", format: "regex", input: i10.value, pattern: t10.pattern.toString(), inst: e10, continue: !t10.abort });
    };
  }), iP = eC("$ZodCheckLowerCase", (e10, t10) => {
    t10.pattern ?? (t10.pattern = it), iZ.init(e10, t10);
  }), iE = eC("$ZodCheckUpperCase", (e10, t10) => {
    t10.pattern ?? (t10.pattern = ii), iZ.init(e10, t10);
  }), iT = eC("$ZodCheckIncludes", (e10, t10) => {
    ih.init(e10, t10);
    let i10 = J(t10.includes), r10 = new RegExp("number" == typeof t10.position ? `^.{${t10.position},}${i10}` : i10);
    t10.pattern = r10, e10._zod.check = (i11) => {
      i11.value.includes(t10.includes, t10.position) || i11.issues.push({ origin: "string", code: "invalid_format", format: "includes", includes: t10.includes, input: i11.value, inst: e10, continue: !t10.abort });
    };
  }), iL = eC("$ZodCheckStartsWith", (e10, t10) => {
    ih.init(e10, t10);
    let i10 = RegExp(`^${J(t10.prefix)}.*`);
    t10.pattern ?? (t10.pattern = i10), e10._zod.check = (i11) => {
      i11.value.startsWith(t10.prefix) || i11.issues.push({ origin: "string", code: "invalid_format", format: "starts_with", prefix: t10.prefix, input: i11.value, inst: e10, continue: !t10.abort });
    };
  }), iC = eC("$ZodCheckEndsWith", (e10, t10) => {
    ih.init(e10, t10);
    let i10 = RegExp(`.*${J(t10.suffix)}$`);
    t10.pattern ?? (t10.pattern = i10), e10._zod.check = (i11) => {
      i11.value.endsWith(t10.suffix) || i11.issues.push({ origin: "string", code: "invalid_format", format: "ends_with", suffix: t10.suffix, input: i11.value, inst: e10, continue: !t10.abort });
    };
  });
  function iR(e10, t10, i10) {
    e10.issues.length && t10.issues.push(...eu(i10, e10.issues));
  }
  let iM = eC("$ZodCheckProperty", (e10, t10) => {
    ih.init(e10, t10), e10._zod.check = (e11) => {
      let i10 = t10.schema._zod.run({ value: e11.value[t10.property], issues: [] }, {});
      if (i10 instanceof Promise) return i10.then((i11) => iR(i11, e11, t10.property));
      iR(i10, e11, t10.property);
    };
  }), iJ = eC("$ZodCheckProperties", (e10, t10) => {
    let i10;
    ih.init(e10, t10), eU(e10, Symbol.iterator, function* () {
      yield e10;
    }), e10._zod.check = (r10) => {
      let n10;
      if (null == r10.value) return void r10.issues.push({ expected: "object", code: "invalid_type", input: r10.value, inst: e10 });
      i10 ?? (i10 = Reflect.ownKeys(t10.shape).map((e11) => [e11, t10.shape[e11]]));
      let a10 = r10.value;
      for (let [e11, t11] of i10) {
        let i11 = t11._zod.run({ value: a10[e11], issues: [] }, {});
        i11 instanceof Promise ? (n10 ?? (n10 = []), n10.push(i11.then((t12) => iR(t12, r10, e11)))) : iR(i11, r10, e11);
      }
      if (n10) return Promise.all(n10).then(() => void 0);
    };
  }), iF = eC("$ZodCheckMimeType", (e10, t10) => {
    ih.init(e10, t10);
    let i10 = new Set(t10.mime);
    e10._zod.check = (r10) => {
      i10.has(r10.value.type) || r10.issues.push({ code: "invalid_value", values: t10.mime, input: r10.value.type, inst: e10, continue: !t10.abort });
    };
  }), iV = eC("$ZodCheckOverwrite", (e10, t10) => {
    ih.init(e10, t10), e10._zod.check = (e11) => {
      e11.value = t10.tx(e11.value);
    };
  });
  e.s(["$ZodCheck", 0, ih, "$ZodCheckBigIntFormat", 0, iS, "$ZodCheckEndsWith", 0, iC, "$ZodCheckGreaterThan", 0, ik, "$ZodCheckIncludes", 0, iT, "$ZodCheckLengthEquals", 0, iA, "$ZodCheckLessThan", 0, ix, "$ZodCheckLowerCase", 0, iP, "$ZodCheckMaxLength", 0, iN, "$ZodCheckMaxSize", 0, iz, "$ZodCheckMimeType", 0, iF, "$ZodCheckMinLength", 0, iD, "$ZodCheckMinSize", 0, iU, "$ZodCheckMultipleOf", 0, iI, "$ZodCheckNumberFormat", 0, iw, "$ZodCheckOverwrite", 0, iV, "$ZodCheckProperties", 0, iJ, "$ZodCheckProperty", 0, iM, "$ZodCheckRegex", 0, ij, "$ZodCheckSizeEquals", 0, iO, "$ZodCheckStartsWith", 0, iL, "$ZodCheckStringFormat", 0, iZ, "$ZodCheckUpperCase", 0, iE], 770012);
  class iB {
    constructor(e10 = [], t10 = {}) {
      this.content = [], this.indent = 0, this.args = e10, this.closed = t10;
    }
    indented(e10) {
      this.indent += 1;
      try {
        e10(this);
      } finally {
        this.indent -= 1;
      }
    }
    write(e10) {
      if ("function" == typeof e10) {
        e10(this, { execution: "sync" }), e10(this, { execution: "async" });
        return;
      }
      let t10 = e10.split("\n").filter((e11) => e11), i10 = Math.min(...t10.map((e11) => e11.length - e11.trimStart().length));
      for (let e11 of t10.map((e12) => e12.slice(i10)).map((e12) => " ".repeat(2 * this.indent) + e12)) this.content.push(e11);
    }
    compile() {
      let e10 = Function, t10 = this?.content ?? [""];
      return new e10(...Object.keys(this.closed), `return function (${this.args.join(", ")}) {
${t10.join("\n")}
};`)(...Object.values(this.closed));
    }
  }
  e.s(["Doc", 0, iB], 334861);
  let iK = { major: 4, minor: 6, patch: 7 };
  e.s(["version", 0, iK], 588606);
  let iW = eC("$ZodType", (e10, t10) => {
    var i10;
    e10 ?? (e10 = {}), e10._zod.def = t10, e10._zod.bag = e10._zod.bag || {}, e10._zod.version = iK;
    let r10 = e10._zod.def.checks, n10 = e10._zod.traits.has("$ZodCheck") ? [e10, ...r10 ?? []] : r10?.length ? [...r10] : [];
    for (let t11 of n10) for (let i11 of t11._zod.onattach) i11(e10);
    if (0 === n10.length) (i10 = e10._zod).deferred ?? (i10.deferred = []), e10._zod.deferred?.push(() => {
      e10._zod.run = e10._zod.parse;
    });
    else {
      let t11 = (t12, i12, r11) => {
        let n11;
        if (t12.memo) return t12;
        let a10 = ea(t12);
        for (let o10 of i12) {
          if (o10._zod.def.when) {
            if (eo(t12) || !o10._zod.def.when(t12)) continue;
          } else if (a10) continue;
          let i13 = t12.issues.length, u10 = o10._zod.check(t12);
          if (u10 instanceof Promise && r11?.async === false) throw new eM();
          if (n11 || u10 instanceof Promise) n11 = (n11 ?? Promise.resolve()).then(async () => {
            await u10, t12.issues.length !== i13 && (ed(t12.issues, i13, e10), a10 || (a10 = ea(t12, i13)));
          });
          else {
            if (t12.issues.length === i13) continue;
            ed(t12.issues, i13, e10), a10 || (a10 = ea(t12, i13));
          }
        }
        return n11 ? n11.then(() => t12) : t12;
      }, i11 = (i12, r11, a10) => {
        if (ea(i12)) return i12.aborted = true, i12;
        let o10 = t11(r11, n10, a10);
        if (o10 instanceof Promise) {
          if (false === a10.async) throw new eM();
          return o10.then((t12) => e10._zod.parse(t12, a10));
        }
        return e10._zod.parse(o10, a10);
      };
      e10._zod.run = (r11, a10) => {
        if (a10.skipChecks) return e10._zod.parse(r11, a10);
        if ("backward" === a10.direction) {
          let t12 = e10._zod.parse({ value: r11.value, issues: [] }, { ...a10, skipChecks: true });
          return t12 instanceof Promise ? t12.then((e11) => i11(e11, r11, a10)) : i11(t12, r11, a10);
        }
        let o10 = e10._zod.parse(r11, a10);
        if (o10 instanceof Promise) {
          if (false === a10.async) throw new eM();
          return o10.then((e11) => t11(e11, n10, a10));
        }
        return t11(o10, n10, a10);
      };
    }
  }, { get "~standard"() {
    return eU(this, "~standard", iq(this));
  }, set "~standard"(e10) {
    ez(this, "~standard", e10);
  } }), iG = (e10, t10) => e10.issues.length ? { issues: e10.issues.map((e11) => ec(e11, t10, eV())) } : { value: e10.value };
  async function iX(e10, t10) {
    let i10 = { async: true };
    return iG(await e10._zod.run({ value: t10, issues: [] }, i10), i10);
  }
  function iq(e10) {
    return { validate: (t10) => {
      let i10 = { async: false };
      try {
        let r10 = e10._zod.run({ value: t10, issues: [] }, i10);
        if (!(r10 instanceof Promise)) return iG(r10, i10);
      } catch (e11) {
      }
      return iX(e10, t10);
    }, vendor: "zod", version: 1 };
  }
  let iY = eC("$ZodString", (e10, t10) => {
    iW.init(e10, t10), e10._zod.pattern = t10.pattern ?? t1, e10._zod.parse = (i10, r10) => {
      if (t10.coerce) try {
        i10.value = String(i10.value);
      } catch (e11) {
      }
      return "string" == typeof i10.value || i10.issues.push({ expected: "string", code: "invalid_type", input: i10.value, inst: e10 }), i10;
    };
  }), iH = eC("$ZodStringFormat", (e10, t10) => {
    iZ.init(e10, t10), iY.init(e10, t10);
  }), iQ = eC("$ZodGUID", (e10, t10) => {
    t10.pattern ?? (t10.pattern = tN), iH.init(e10, t10);
  }), i0 = eC("$ZodUUID", (e10, t10) => {
    if (t10.version) {
      let e11 = { v1: 1, v2: 2, v3: 3, v4: 4, v5: 5, v6: 6, v7: 7, v8: 8 }[t10.version];
      if (void 0 === e11) throw Error(`Invalid UUID version: "${t10.version}"`);
      t10.pattern ?? (t10.pattern = tD(e11));
    } else t10.pattern ?? (t10.pattern = tD());
    iH.init(e10, t10);
  }), i4 = eC("$ZodEmail", (e10, t10) => {
    t10.pattern ?? (t10.pattern = tP), iH.init(e10, t10);
  });
  function i6(e10) {
    try {
      if ("u" > typeof URL && "function" == typeof URL.canParse) return URL.canParse(e10);
      return new URL(e10), true;
    } catch {
      return false;
    }
  }
  function i1(e10, t10) {
    return "normalize" in t10 || "hostname" in t10 || "protocol" in t10 ? i2(e10, t10) : i6(e10) || 2;
  }
  function i2(e10, t10) {
    if (!t10.normalize && t10.protocol?.source === tW.source && !/^https?:\/\//i.test(e10)) return 1;
    try {
      if ("u" > typeof URL) {
        let t11 = URL;
        if ("function" == typeof t11.parse) return t11.parse(e10) ?? 2;
      }
      return new URL(e10);
    } catch {
      return 2;
    }
  }
  let i9 = /[\t\n\r]/g;
  function i7(e10) {
    return e10.replace(i9, "");
  }
  function i5(e10, t10) {
    return t10.lastIndex = 0, t10.test(e10.hostname);
  }
  function i3(e10, t10) {
    return t10.lastIndex = 0, t10.test(e10.protocol.endsWith(":") ? e10.protocol.slice(0, -1) : e10.protocol);
  }
  let i8 = eC("$ZodURL", (e10, t10) => {
    iH.init(e10, t10), e10._zod.check = (i10) => {
      try {
        let r10 = i10.value.trim(), n10 = i1(r10, t10);
        if (1 === n10) return void i10.issues.push({ code: "invalid_format", format: "url", note: "Invalid URL format", input: i10.value, inst: e10, continue: !t10.abort });
        if (2 === n10) return void i10.issues.push({ code: "invalid_format", format: "url", input: i10.value, inst: e10, continue: !t10.abort });
        if (true === n10) {
          i10.value = i7(r10);
          return;
        }
        t10.hostname && !i5(n10, t10.hostname) && i10.issues.push({ code: "invalid_format", format: "url", note: "Invalid hostname", pattern: t10.hostname.source, input: i10.value, inst: e10, continue: !t10.abort }), t10.protocol && !i3(n10, t10.protocol) && i10.issues.push({ code: "invalid_format", format: "url", note: "Invalid protocol", pattern: t10.protocol.source, input: i10.value, inst: e10, continue: !t10.abort }), i10.value = t10.normalize ? n10.href : i7(r10);
        return;
      } catch (r10) {
        i10.issues.push({ code: "invalid_format", format: "url", input: i10.value, inst: e10, continue: !t10.abort });
      }
    };
  }), re = eC("$ZodEmoji", (e10, t10) => {
    t10.pattern ?? (t10.pattern = tT()), iH.init(e10, t10);
  }), rt = eC("$ZodNanoID", (e10, t10) => {
    if (void 0 !== t10.length && (!Number.isInteger(t10.length) || t10.length < 1)) throw Error(`Invalid nanoid length: ${t10.length}`);
    t10.pattern ?? (t10.pattern = void 0 === t10.length ? tz : tU(t10.length)), iH.init(e10, t10);
  }), ri = eC("$ZodCUID", (e10, t10) => {
    t10.pattern ?? (t10.pattern = tx), iH.init(e10, t10);
  }), rr = eC("$ZodCUID2", (e10, t10) => {
    t10.pattern ?? (t10.pattern = tk), iH.init(e10, t10);
  }), rn = eC("$ZodULID", (e10, t10) => {
    t10.pattern ?? (t10.pattern = tI), iH.init(e10, t10);
  }), ra = eC("$ZodXID", (e10, t10) => {
    t10.pattern ?? (t10.pattern = tw), iH.init(e10, t10);
  }), ro = eC("$ZodKSUID", (e10, t10) => {
    t10.pattern ?? (t10.pattern = tS), iH.init(e10, t10);
  }), ru = eC("$ZodISODateTime", (e10, t10) => {
    t10.pattern ?? (t10.pattern = t6(t10)), iH.init(e10, t10);
  }), rs = eC("$ZodISODate", (e10, t10) => {
    t10.pattern ?? (t10.pattern = tQ), iH.init(e10, t10);
  }), rl = eC("$ZodISOTime", (e10, t10) => {
    t10.pattern ?? (t10.pattern = t4(t10)), iH.init(e10, t10);
  }), rd = eC("$ZodISODuration", (e10, t10) => {
    t10.pattern ?? (t10.pattern = tO), iH.init(e10, t10);
  }), rc = eC("$ZodIPv4", (e10, t10) => {
    t10.pattern ?? (t10.pattern = tL), iH.init(e10, t10);
  }), rm = /^[0-9a-fA-F:.]+$/;
  function rf(e10) {
    return !!rm.test(e10) && i6(`http://[${e10}]`);
  }
  let rp = eC("$ZodIPv6", (e10, t10) => {
    t10.pattern ?? (t10.pattern = tC), iH.init(e10, t10), e10._zod.check = (i10) => {
      rf(i10.value) || i10.issues.push({ code: "invalid_format", format: "ipv6", input: i10.value, inst: e10, continue: !t10.abort });
    };
  }), rv = eC("$ZodMAC", (e10, t10) => {
    t10.pattern ?? (t10.pattern = tR(t10.delimiter)), iH.init(e10, t10);
  }), rg = eC("$ZodCIDRv4", (e10, t10) => {
    t10.pattern ?? (t10.pattern = tM), iH.init(e10, t10);
  });
  function r$(e10) {
    let t10 = e10.split("/");
    if (2 !== t10.length) return false;
    let [i10, r10] = t10;
    if (!r10) return false;
    let n10 = Number(r10);
    return `${n10}` === r10 && !(n10 < 0) && !(n10 > 128) && rf(i10);
  }
  let rh = eC("$ZodCIDRv6", (e10, t10) => {
    t10.pattern ?? (t10.pattern = tJ), iH.init(e10, t10), e10._zod.check = (i10) => {
      r$(i10.value) || i10.issues.push({ code: "invalid_format", format: "cidrv6", input: i10.value, inst: e10, continue: !t10.abort });
    };
  });
  function r_(e10) {
    if ("" === e10) return true;
    if (/\s/.test(e10) || e10.length % 4 != 0) return false;
    try {
      return atob(e10), true;
    } catch {
      return false;
    }
  }
  let ry = /^[0-9a-zA-Z+/]*={0,2}$/, rb = eC("$ZodBase64", (e10, t10) => {
    t10.pattern ?? (t10.pattern = ry), iH.init(e10, t10), e10._zod.check = (i10) => {
      r_(i10.value) || i10.issues.push({ code: "invalid_format", format: "base64", input: i10.value, inst: e10, continue: !t10.abort });
    };
  }), rx = /^[A-Za-z0-9_-]*$/;
  function rk(e10) {
    if (!rx.test(e10)) return false;
    let t10 = e10.replace(/[-_]/g, (e11) => "-" === e11 ? "+" : "/");
    return r_(t10.padEnd(4 * Math.ceil(t10.length / 4), "="));
  }
  let rI = eC("$ZodBase64URL", (e10, t10) => {
    t10.pattern ?? (t10.pattern = rx), iH.init(e10, t10), e10._zod.check = (i10) => {
      rk(i10.value) || i10.issues.push({ code: "invalid_format", format: "base64url", input: i10.value, inst: e10, continue: !t10.abort });
    };
  }), rw = eC("$ZodE164", (e10, t10) => {
    t10.pattern ?? (t10.pattern = tG), iH.init(e10, t10);
  }), rS = /[- ]/g;
  function rz(e10) {
    return !!tX.test(e10) && (function(e11) {
      let t10 = e11.length, i10 = 1, r10 = 0;
      for (; t10; ) {
        let n10 = e11.charCodeAt(--t10) - 48;
        i10 ^= 1, r10 += i10 ? [0, 2, 4, 6, 8, 1, 3, 5, 7, 9][n10] : n10;
      }
      return r10 % 10 == 0;
    })(e10.replace(rS, ""));
  }
  let rU = eC("$ZodCreditCard", (e10, t10) => {
    t10.pattern ?? (t10.pattern = tX), iH.init(e10, t10), e10._zod.check = (i10) => {
      rz(i10.value) || i10.issues.push({ code: "invalid_format", format: "credit_card", input: i10.value, inst: e10, continue: !t10.abort });
    };
  });
  function rO(e10) {
    return !!tY.test(e10) && (function(e11) {
      let t10 = 0, i10 = e11.length;
      for (let r10 = 4; r10 < i10; r10++) {
        let i11 = e11.charCodeAt(r10);
        t10 = (i11 >= 65 ? 100 * t10 + (i11 - 55) : 10 * t10 + (i11 - 48)) % 97;
      }
      for (let i11 = 0; i11 < 4; i11++) {
        let r10 = e11.charCodeAt(i11);
        t10 = (r10 >= 65 ? 100 * t10 + (r10 - 55) : 10 * t10 + (r10 - 48)) % 97;
      }
      return 1 === t10;
    })(e10);
  }
  let rN = eC("$ZodIBAN", (e10, t10) => {
    t10.pattern ?? (t10.pattern = tY), iH.init(e10, t10), e10._zod.check = (i10) => {
      rO(i10.value) || i10.issues.push({ code: "invalid_format", format: "iban", input: i10.value, inst: e10, continue: !t10.abort });
    };
  });
  function rD(e10, t10 = null) {
    try {
      let i10 = e10.split(".");
      if (3 !== i10.length) return false;
      let [r10] = i10;
      if (!r10) return false;
      let n10 = JSON.parse(atob(r10));
      if ("typ" in n10 && n10?.typ !== "JWT" || !n10.alg || t10 && (!("alg" in n10) || n10.alg !== t10)) return false;
      return true;
    } catch {
      return false;
    }
  }
  let rA = eC("$ZodJWT", (e10, t10) => {
    iH.init(e10, t10), e10._zod.check = (i10) => {
      rD(i10.value, t10.alg) || i10.issues.push({ code: "invalid_format", format: "jwt", input: i10.value, inst: e10, continue: !t10.abort });
    };
  }), rZ = eC("$ZodCustomStringFormat", (e10, t10) => {
    iH.init(e10, t10), e10._zod.check = (i10) => {
      t10.fn(i10.value) || i10.issues.push({ code: "invalid_format", format: t10.format, input: i10.value, inst: e10, continue: !t10.abort });
    };
  }), rj = eC("$ZodNumber", (e10, t10) => {
    iW.init(e10, t10), e10._zod.pattern = t5, e10._zod.parse = (i10, r10) => {
      if (t10.coerce) try {
        i10.value = Number(i10.value);
      } catch (e11) {
      }
      let n10 = i10.value;
      if ("number" == typeof n10 && !Number.isNaN(n10) && Number.isFinite(n10)) return i10;
      let a10 = "number" == typeof n10 ? Number.isNaN(n10) ? "NaN" : Number.isFinite(n10) ? void 0 : String(n10) : void 0;
      return i10.issues.push({ expected: "number", code: "invalid_type", input: n10, inst: e10, ...a10 ? { received: a10 } : {} }), i10;
    };
  }), rP = eC("$ZodNumberFormat", (e10, t10) => {
    iw.init(e10, t10), rj.init(e10, t10);
  }), rE = eC("$ZodBoolean", (e10, t10) => {
    iW.init(e10, t10), e10._zod.pattern = t3, e10._zod.parse = (i10, r10) => {
      if (t10.coerce) try {
        i10.value = !!i10.value;
      } catch (e11) {
      }
      let n10 = i10.value;
      return "boolean" == typeof n10 || i10.issues.push({ expected: "boolean", code: "invalid_type", input: n10, inst: e10 }), i10;
    };
  }), rT = eC("$ZodBigInt", (e10, t10) => {
    iW.init(e10, t10), e10._zod.pattern = t9, e10._zod.parse = (i10, r10) => {
      if (t10.coerce) try {
        i10.value = BigInt(i10.value);
      } catch (e11) {
      }
      return "bigint" == typeof i10.value || i10.issues.push({ expected: "bigint", code: "invalid_type", input: i10.value, inst: e10 }), i10;
    };
  }), rL = eC("$ZodBigIntFormat", (e10, t10) => {
    iS.init(e10, t10), rT.init(e10, t10);
  }), rC = eC("$ZodSymbol", (e10, t10) => {
    iW.init(e10, t10), e10._zod.parse = (t11, i10) => {
      let r10 = t11.value;
      return "symbol" == typeof r10 || t11.issues.push({ expected: "symbol", code: "invalid_type", input: r10, inst: e10 }), t11;
    };
  }), rR = eC("$ZodUndefined", (e10, t10) => {
    iW.init(e10, t10), e10._zod.pattern = ie, e10._zod.values = /* @__PURE__ */ new Set([void 0]), e10._zod.parse = (t11, i10) => {
      let r10 = t11.value;
      return void 0 === r10 || t11.issues.push({ expected: "undefined", code: "invalid_type", input: r10, inst: e10 }), t11;
    };
  }), rM = eC("$ZodNull", (e10, t10) => {
    iW.init(e10, t10), e10._zod.pattern = t8, e10._zod.values = /* @__PURE__ */ new Set([null]), e10._zod.parse = (t11, i10) => {
      let r10 = t11.value;
      return null === r10 || t11.issues.push({ expected: "null", code: "invalid_type", input: r10, inst: e10 }), t11;
    };
  }), rJ = eC("$ZodAny", (e10, t10) => {
    iW.init(e10, t10), e10._zod.parse = (e11) => e11;
  }), rF = eC("$ZodUnknown", (e10, t10) => {
    iW.init(e10, t10), e10._zod.parse = (e11) => e11;
  }), rV = eC("$ZodNever", (e10, t10) => {
    iW.init(e10, t10), e10._zod.parse = (t11, i10) => (t11.issues.push({ expected: "never", code: "invalid_type", input: t11.value, inst: e10 }), t11);
  }), rB = eC("$ZodVoid", (e10, t10) => {
    iW.init(e10, t10), e10._zod.parse = (t11, i10) => {
      let r10 = t11.value;
      return void 0 === r10 || t11.issues.push({ expected: "void", code: "invalid_type", input: r10, inst: e10 }), t11;
    };
  }), rK = eC("$ZodDate", (e10, t10) => {
    iW.init(e10, t10), e10._zod.parse = (i10, r10) => {
      if (t10.coerce) try {
        i10.value = new Date(i10.value);
      } catch (e11) {
      }
      let n10 = i10.value, a10 = n10 instanceof Date;
      return a10 && !Number.isNaN(n10.getTime()) || i10.issues.push({ expected: "date", code: "invalid_type", input: n10, ...a10 ? { received: "Invalid Date" } : {}, inst: e10 }), i10;
    };
  });
  function rW(e10, t10) {
    let i10 = el(e10._zod.def.checks);
    if (!i10.length) return;
    let r10 = Math.min(...i10.map((e11) => e11[0])), n10 = e10._zod.parse;
    e10._zod.parse = (i11, a10) => {
      let o10 = t10(i11.value);
      if (o10 > r10 && !a10?.skipChecks && a10?.direction !== "backward") {
        for (let [t11, r11] of el(e10._zod.def.checks)) if (o10 > t11 && r11._zod.def.when(i11)) {
          let t12 = i11.issues.length;
          return r11._zod.check(i11), i11.issues[t12].continue = false, ed(i11.issues, t12, e10), i11;
        }
      }
      return n10(i11, a10);
    };
  }
  let rG = (e10) => Array.isArray(e10) ? e10.length : -1, rX = (e10) => e10 instanceof Map ? e10.size : -1, rq = (e10) => e10 instanceof Set ? e10.size : -1;
  function rY(e10, t10, i10) {
    e10.issues.length && t10.issues.push(...eu(i10, e10.issues)), t10.value[i10] = e10.value;
  }
  let rH = eC("$ZodArray", (e10, t10) => {
    iW.init(e10, t10);
    let i10 = eF.memoizer;
    i10?.attach(e10), e10._zod.parse = (r10, n10) => {
      let a10 = r10.value;
      if (!Array.isArray(a10)) return r10.issues.push({ expected: "array", code: "invalid_type", input: a10, inst: e10 }), r10;
      r10.value = i10 ? i10.alloc(e10, r10, Array(a10.length), n10) : Array(a10.length);
      let o10 = [], u10 = n10?.abortEarly;
      for (let e11 = 0; e11 < a10.length; e11++) {
        let i11 = a10[e11], s10 = t10.element._zod.run({ value: i11, issues: [] }, n10);
        if (s10 instanceof Promise) o10.push(s10.then((t11) => rY(t11, r10, e11)));
        else if (rY(s10, r10, e11), u10 && 0 !== s10.issues.length && ea(s10)) break;
      }
      return o10.length ? Promise.all(o10).then(() => r10) : r10;
    }, rW(e10, rG);
  });
  function rQ(e10, t10, i10, r10, n10, a10) {
    let o10 = i10 in r10, u10 = "optional" === a10;
    if (o10 || !u10 || "optional" !== n10) {
      if (e10.issues.length) {
        if (void 0 !== n10 && u10 && !o10) return;
        t10.issues.push(...eu(i10, e10.issues));
      }
      if (!o10 && void 0 === n10) {
        e10.issues.length || t10.issues.push({ code: "invalid_type", expected: "nonoptional", input: void 0, path: [i10] });
        return;
      }
      void 0 === e10.value ? (o10 || "defaulted" === n10 && !u10) && (t10.value[i10] = void 0) : t10.value[i10] = e10.value;
    }
  }
  let r0 = [];
  function r4(e10) {
    let t10 = Object.keys(e10.shape), i10 = Object.getOwnPropertySymbols(e10.shape), r10 = i10.length ? i10 : r0, n10 = r10.length ? [...t10, ...r10] : t10;
    for (let t11 of n10) if (!e10.shape?.[t11]?._zod?.traits?.has("$ZodType")) throw Error(`Invalid element at key "${String(t11)}": expected a Zod schema`);
    let a10 = W(e10.shape);
    return { ...e10, allKeys: n10, symbolKeys: r10, keySet: new Set(t10), numKeys: t10.length, optionalKeys: new Set(a10) };
  }
  function r6(e10, t10, i10, r10, n10, a10, o10) {
    let u10 = [], s10 = n10.keySet, l10 = n10.catchall._zod, d10 = l10.def.type, c10 = l10.optin, m2 = l10.optout, f2 = 0;
    for (let n11 in t10) {
      if (o10 && i10.issues.length !== f2) {
        if (ea(i10, f2)) break;
        f2 = i10.issues.length;
      }
      if (s10.has(n11)) continue;
      if ("__proto__" === n11) {
        "never" === d10 && u10.push(n11);
        continue;
      }
      if ("never" === d10) {
        u10.push(n11);
        continue;
      }
      let a11 = l10.run({ value: t10[n11], issues: [] }, r10);
      a11 instanceof Promise ? e10.push(a11.then((e11) => rQ(e11, i10, n11, t10, c10, m2))) : rQ(a11, i10, n11, t10, c10, m2);
    }
    return (u10.length && i10.issues.push({ code: "unrecognized_keys", keys: u10, input: t10, inst: a10, continue: true }), e10.length) ? Promise.all(e10).then(() => i10) : i10;
  }
  let r1 = eC("$ZodObject", (e10, t10) => {
    let i10;
    iW.init(e10, t10);
    let r10 = Object.getOwnPropertyDescriptor(t10, "shape"), n10 = r10?.get ? r10.get.raw : t10.shape ?? {};
    if (n10) {
      let e11 = () => {
        let i11 = { ...n10 };
        return Object.defineProperty(t10, "shape", { value: i11 }), e11.raw = i11, i11;
      };
      e11.raw = n10, Object.defineProperty(t10, "shape", { get: e11 });
    }
    let a10 = f(() => r4(t10));
    eA(e10, "propValues", (e11) => {
      let t11 = e11.def.shape, i11 = {};
      for (let e12 in t11) {
        let r11 = t11[e12]._zod;
        if (r11.values) {
          for (let t12 of (Object.prototype.hasOwnProperty.call(i11, e12) || y(i11, e12, /* @__PURE__ */ new Set()), r11.values)) i11[e12].add(t12);
          void 0 !== r11.optin && i11[e12].add(void 0);
        }
      }
      return i11;
    });
    let o10 = t10.catchall, u10 = eF.memoizer;
    u10?.attach(e10), e10._zod.parse = (t11, r11) => {
      i10 ?? (i10 = a10.value);
      let n11 = t11.value;
      if (!j(n11)) return t11.issues.push({ expected: "object", code: "invalid_type", input: n11, inst: e10 }), t11;
      t11.value = u10 ? u10.alloc(e10, t11, {}, r11) : {};
      let s10 = [], l10 = i10.shape, d10 = r11?.abortEarly, c10 = t11.issues.length;
      for (let e11 of i10.allKeys) {
        if (d10 && t11.issues.length !== c10) {
          if (ea(t11, c10)) break;
          c10 = t11.issues.length;
        }
        if ("__proto__" === e11) continue;
        let i11 = l10[e11], a11 = i11._zod.optin, o11 = i11._zod.optout, u11 = i11._zod.run({ value: n11[e11], issues: [] }, r11);
        u11 instanceof Promise ? s10.push(u11.then((i12) => rQ(i12, t11, e11, n11, a11, o11))) : rQ(u11, t11, e11, n11, a11, o11);
      }
      return o10 ? r6(s10, n11, t11, r11, a10.value, e10, true === d10) : s10.length ? Promise.all(s10).then(() => t11) : t11;
    };
  }), r2 = eC("$ZodObjectJIT", (e10, t10) => {
    let i10, r10;
    r1.init(e10, t10);
    let n10 = e10._zod.parse, a10 = f(() => r4(t10)), o10 = eF.memoizer, u10 = !eF.jitless, s10 = u10 && P.value, l10 = t10.catchall;
    e10._zod.parse = (d10, c10) => {
      r10 ?? (r10 = a10.value);
      let m2 = d10.value;
      return j(m2) ? u10 && s10 && c10?.async === false && true !== c10.jitless ? (i10 || (i10 = ((t11) => {
        let i11 = a10.value, r11 = i11.symbolKeys, n11 = new iB(["payload", "ctx"], { shape: t11, inst: e10, memo: o10, syms: r11 }), u11 = (e11) => `shape[${e11}]._zod.run({ value: input[${e11}], issues: [] }, ctx)`, s11 = (e11, t12) => `
          let ${e11}_ab = false;
          for (let i = 0; i < ${e11}.issues.length; i++) {
            const iss = ${e11}.issues[i];
            iss.path = iss.path ? [${t12}, ...iss.path] : [${t12}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${e11}_ab = true;
          }
          if (${e11}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;
        n11.write("const input = payload.value;");
        let l11 = /* @__PURE__ */ Object.create(null), d11 = 0;
        for (let e11 of i11.allKeys) l11[e11] = `key_${d11++}`;
        for (let e11 of (n11.write(o10 ? "const newResult = memo.alloc(inst, payload, {}, ctx);" : "const newResult = {};"), i11.allKeys)) {
          if ("__proto__" === e11) continue;
          let i12 = l11[e11], a11 = "symbol" == typeof e11 ? `syms[${r11.indexOf(e11)}]` : D(e11), o11 = `${a11} in input`, d12 = t11[e11], c11 = d12?._zod?.optin, m3 = void 0 !== c11, f2 = d12?._zod?.optout === "optional";
          if (n11.write(`const ${i12} = ${u11(a11)};`), m3 && f2) {
            let e12 = "optional" === c11 ? `${i12}_present` : `${i12}.value !== undefined || ${i12}_present`;
            n11.write(`
        const ${i12}_present = ${o11};
        if (!${i12}.issues.length || ${i12}_present) {
          if (${i12}.issues.length) {${s11(i12, a11)}
          }

          if (${e12}) {
            newResult[${a11}] = ${i12}.value;
          }
        }

      `);
          } else m3 ? (n11.write(`
        if (${i12}.issues.length) {${s11(i12, a11)}
        }
      `), "defaulted" === c11 ? n11.write(`newResult[${a11}] = ${i12}.value;`) : n11.write(`
        if (${i12}.value !== undefined || ${o11}) {
          newResult[${a11}] = ${i12}.value;
        }
      `)) : n11.write(`
        const ${i12}_present = ${o11};
        if (${i12}.issues.length) {${s11(i12, a11)}
        }
        if (!${i12}_present && !${i12}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${a11}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${i12}_present) {
          newResult[${a11}] = ${i12}.value;
        }

      `);
        }
        return n11.write("payload.value = newResult;"), n11.write("return payload;"), n11.compile();
      })(t10.shape)), d10 = i10(d10, c10), l10) ? r6([], m2, d10, c10, r10, e10, c10?.abortEarly === true) : d10 : n10(d10, c10) : (d10.issues.push({ expected: "object", code: "invalid_type", input: m2, inst: e10 }), d10);
    };
  });
  function r9(e10, t10, i10, r10) {
    for (let i11 of e10) if (0 === i11.issues.length) return t10.value = i11.value, t10;
    let n10 = e10.filter((e11) => !ea(e11));
    return 1 === n10.length ? (t10.value = n10[0].value, n10[0]) : (t10.issues.push({ code: "invalid_union", input: t10.value, inst: i10, errors: e10.map((e11) => e11.issues.map((e12) => ec(e12, r10, eV()))) }), t10);
  }
  let r7 = eC("$ZodUnion", (e10, t10) => {
    iW.init(e10, t10), eA(e10, "optin", (e11) => e11.def.options.some((e12) => "defaulted" === e12._zod.optin) ? "defaulted" : e11.def.options.some((e12) => void 0 !== e12._zod.optin) ? "optional" : void 0), eA(e10, "optout", (e11) => e11.def.options.some((e12) => "optional" === e12._zod.optout) ? "optional" : void 0), eA(e10, "values", (e11) => {
      if (e11.def.options.every((e12) => e12._zod.values)) return new Set(e11.def.options.flatMap((e12) => Array.from(e12._zod.values)));
    }), eA(e10, "pattern", (e11) => {
      if (e11.def.options.every((e12) => e12._zod.pattern)) {
        let t11 = e11.def.options.map((e12) => e12._zod.pattern);
        return RegExp(`^(${t11.map((e12) => v(e12.source)).join("|")})$`);
      }
    });
    let i10 = 1 === t10.options.length ? t10.options[0]._zod.run : null;
    e10._zod.parse = (r10, n10) => {
      if (i10) return i10(r10, n10);
      let a10 = false, o10 = [];
      for (let e11 of t10.options) {
        let t11 = e11._zod.run({ value: r10.value, issues: [] }, n10);
        if (t11 instanceof Promise) o10.push(t11), a10 = true;
        else {
          if (0 === t11.issues.length) return t11;
          o10.push(t11);
        }
      }
      return a10 ? Promise.all(o10).then((t11) => r9(t11, r10, e10, n10)) : r9(o10, r10, e10, n10);
    };
  });
  function r5(e10, t10, i10, r10) {
    let n10 = [];
    for (let t11 = 0; t11 < e10.length; t11++) 0 === e10[t11].issues.length && n10.push(t11);
    return 1 === n10.length ? t10.value = e10[n10[0]].value : 0 === n10.length ? t10.issues.push({ code: "invalid_union", input: t10.value, inst: i10, errors: e10.map((e11) => e11.issues.map((e12) => ec(e12, r10, eV()))) }) : t10.issues.push({ code: "invalid_union", input: t10.value, inst: i10, errors: [], inclusive: false, matches: n10 }), t10;
  }
  let r3 = eC("$ZodXor", (e10, t10) => {
    r7.init(e10, t10), t10.inclusive = false;
    let i10 = 1 === t10.options.length ? t10.options[0]._zod.run : null;
    e10._zod.parse = (r10, n10) => {
      if (i10) return i10(r10, n10);
      let a10 = false, o10 = [];
      for (let e11 of t10.options) {
        let t11 = e11._zod.run({ value: r10.value, issues: [] }, n10);
        t11 instanceof Promise ? (o10.push(t11), a10 = true) : o10.push(t11);
      }
      return a10 ? Promise.all(o10).then((t11) => r5(t11, r10, e10, n10)) : r5(o10, r10, e10, n10);
    };
  });
  function r8(e10, t10) {
    let i10 = e10._zod, r10 = i10.bag.optionsMap;
    r10 || (r10 = ne(i10.def), i10.bag.optionsMap = r10);
    let n10 = r10.get(t10);
    if (null === n10) throw Error(`Ambiguous discriminator value "${String(t10)}"`);
    return n10;
  }
  function ne(e10) {
    let t10 = /* @__PURE__ */ new Map();
    for (let i10 of e10.options) {
      let r10 = i10._zod.propValues?.[e10.discriminator];
      if (!r10 || 0 === r10.size) throw Error(`Invalid discriminated union option at index "${e10.options.indexOf(i10)}"`);
      for (let e11 of r10) if (t10.has(e11)) {
        if (void 0 !== e11) throw Error(`Duplicate discriminator value "${String(e11)}"`);
        t10.set(e11, null);
      } else t10.set(e11, i10);
    }
    return t10;
  }
  let nt = eC("$ZodDiscriminatedUnion", (e10, t10) => {
    t10.inclusive = false, r7.init(e10, t10);
    let i10 = e10._zod.parse;
    eA(e10, "propValues", (e11) => {
      let t11 = {}, i11 = 0;
      for (let r11 of e11.def.options) {
        let n10 = r11._zod.propValues;
        if (!n10 || 0 === Object.keys(n10).length) throw Error(`Invalid discriminated union option at index "${e11.def.options.indexOf(r11)}"`);
        for (let [r12, a10] of (n10[e11.def.discriminator]?.has(void 0) && i11++, Object.entries(n10))) for (let e12 of (Object.prototype.hasOwnProperty.call(t11, r12) || y(t11, r12, /* @__PURE__ */ new Set()), a10)) t11[r12].add(e12);
      }
      return !e11.def.unionFallback && i11 > 1 && t11[e11.def.discriminator]?.delete(void 0), t11;
    }), t10.options.forEach((e11, i11) => {
      let r11 = b(e11._zod.def);
      if (r11 && !Object.prototype.hasOwnProperty.call(r11, t10.discriminator)) throw Error(`Invalid discriminated union option at index "${i11}"`);
    });
    let r10 = f(() => ne(t10));
    e10._zod.parse = (n10, a10) => {
      let o10 = n10.value;
      if (!j(o10)) return n10.issues.push({ code: "invalid_type", expected: "object", input: o10, inst: e10 }), n10;
      let u10 = o10?.[t10.discriminator], s10 = r10.value.get(u10);
      return s10 && (void 0 !== u10 || "backward" !== a10.direction) ? s10._zod.run(n10, a10) : t10.unionFallback || "backward" === a10.direction ? i10(n10, a10) : (n10.issues.push({ code: "invalid_union", errors: [], note: "No matching discriminator", discriminator: t10.discriminator, options: Array.from(r10.value.keys()).filter((e11) => null !== r10.value.get(e11)), input: o10, path: [t10.discriminator], inst: e10 }), n10);
    };
  }), ni = eC("$ZodIntersection", (e10, t10) => {
    iW.init(e10, t10), e10._zod.parse = (e11, i10) => {
      let r10 = e11.value, n10 = t10.left._zod.run({ value: r10, issues: [] }, i10), a10 = t10.right._zod.run({ value: r10, issues: [] }, i10);
      return n10 instanceof Promise || a10 instanceof Promise ? Promise.all([n10, a10]).then(([t11, i11]) => nn(e11, t11, i11)) : nn(e11, n10, a10);
    };
  });
  function nr(e10, t10) {
    if (e10 === t10 || e10 instanceof Date && t10 instanceof Date && +e10 == +t10) return { valid: true, data: e10 };
    if (E(e10) && E(t10)) {
      let i10 = Object.keys(t10), r10 = Object.keys(e10).filter((e11) => -1 !== i10.indexOf(e11)), n10 = { ...e10, ...t10 };
      for (let i11 of (Object.prototype.hasOwnProperty.call(n10, "__proto__") && delete n10.__proto__, r10)) {
        if ("__proto__" === i11) continue;
        let r11 = nr(e10[i11], t10[i11]);
        if (!r11.valid) return { valid: false, mergeErrorPath: [i11, ...r11.mergeErrorPath] };
        n10[i11] = r11.data;
      }
      return { valid: true, data: n10 };
    }
    if (Array.isArray(e10) && Array.isArray(t10)) {
      if (e10.length !== t10.length) return { valid: false, mergeErrorPath: [] };
      let i10 = [];
      for (let r10 = 0; r10 < e10.length; r10++) {
        let n10 = nr(e10[r10], t10[r10]);
        if (!n10.valid) return { valid: false, mergeErrorPath: [r10, ...n10.mergeErrorPath] };
        i10.push(n10.data);
      }
      return { valid: true, data: i10 };
    }
    return { valid: false, mergeErrorPath: [] };
  }
  function nn(e10, t10, i10) {
    let r10, n10 = /* @__PURE__ */ new Map(), a10 = /* @__PURE__ */ new Map(), o10 = (e11, t11) => {
      let i11;
      if ("unrecognized_keys" !== e11.code || e11.path?.length) if ("invalid_key" !== e11.code || "record" !== e11.origin || e11.path?.length !== 1) return false;
      else {
        let t12 = String(e11.path[0]);
        a10.has(t12) || a10.set(t12, e11), i11 = [t12];
      }
      else r10 ?? (r10 = e11), i11 = e11.keys;
      for (let e12 of i11) n10.has(e12) || n10.set(e12, {}), n10.get(e12)[t11] = true;
      return true;
    };
    for (let i11 of t10.issues) o10(i11, "l") || e10.issues.push(i11);
    for (let t11 of i10.issues) o10(t11, "r") || e10.issues.push(t11);
    let u10 = [...n10].filter(([, e11]) => e11.l && e11.r).map(([e11]) => e11);
    if (u10.length) {
      let t11 = r10 ? u10.filter((e11) => r10.keys.includes(e11)) : [];
      for (let i11 of (t11.length && e10.issues.push({ ...r10, keys: t11 }), u10)) !t11.includes(i11) && a10.has(i11) && e10.issues.push(a10.get(i11));
    }
    let s10 = nr(t10.value, i10.value);
    if (!s10.valid) {
      if (ea(e10)) return e10;
      throw Error(`Unmergable intersection. Error path: ${JSON.stringify(s10.mergeErrorPath)}`);
    }
    return e10.value = s10.data, e10;
  }
  let na = eC("$ZodTuple", (e10, t10) => {
    iW.init(e10, t10);
    let i10 = t10.items, r10 = eF.memoizer;
    r10?.attach(e10), e10._zod.parse = (n10, a10) => {
      let o10 = n10.value;
      if (!Array.isArray(o10)) return n10.issues.push({ input: o10, inst: e10, expected: "tuple", code: "invalid_type" }), n10;
      n10.value = r10 ? r10.alloc(e10, n10, [], a10) : [];
      let u10 = [], s10 = no(i10, "optin"), l10 = no(i10, "optout");
      if (!t10.rest) {
        if (o10.length < s10) return n10.issues.push({ code: "too_small", minimum: s10, inclusive: true, input: o10, inst: e10, origin: "array" }), n10;
        o10.length > i10.length && n10.issues.push({ code: "too_big", maximum: i10.length, inclusive: true, input: o10, inst: e10, origin: "array" });
      }
      let d10 = Array(i10.length), c10 = t10.rest ? a10?.abortEarly : void 0, m2 = false;
      for (let e11 = 0; e11 < i10.length; e11++) {
        let t11 = i10[e11]._zod.run({ value: o10[e11], issues: [] }, a10);
        t11 instanceof Promise ? u10.push(t11.then((t12) => {
          d10[e11] = t12;
        })) : (d10[e11] = t11, c10 && !m2 && t11.issues.length && (m2 = ea(t11)));
      }
      if (t10.rest && !m2) {
        let e11 = i10.length - 1, r11 = o10.slice(i10.length), s11 = n10.issues.length;
        for (let i11 of r11) {
          if (c10 && n10.issues.length !== s11) {
            if (ea(n10, s11)) break;
            s11 = n10.issues.length;
          }
          e11++;
          let r12 = t10.rest._zod.run({ value: i11, issues: [] }, a10);
          r12 instanceof Promise ? u10.push(r12.then((t11) => nu(t11, n10, e11))) : nu(r12, n10, e11);
        }
      }
      return u10.length ? Promise.all(u10).then(() => ns(d10, n10, i10, o10, l10)) : ns(d10, n10, i10, o10, l10);
    };
  });
  function no(e10, t10) {
    for (let i10 = e10.length - 1; i10 >= 0; i10--) if (!("optin" === t10 ? void 0 !== e10[i10]._zod.optin : "optional" === e10[i10]._zod.optout)) return i10 + 1;
    return 0;
  }
  function nu(e10, t10, i10) {
    e10.issues.length && t10.issues.push(...eu(i10, e10.issues)), t10.value[i10] = e10.value;
  }
  function ns(e10, t10, i10, r10, n10) {
    for (let a10 = 0; a10 < i10.length; a10++) {
      let o10 = e10[a10], u10 = a10 < r10.length;
      if (!u10 && a10 >= n10 && "optional" === i10[a10]._zod.optin) {
        t10.value.length = a10;
        break;
      }
      if (o10.issues.length) {
        if (!u10 && a10 >= n10) {
          t10.value.length = a10;
          break;
        }
        t10.issues.push(...eu(a10, o10.issues));
      }
      t10.value[a10] = o10.value;
    }
    for (let e11 = t10.value.length - 1; e11 >= r10.length; e11--) if ("optional" === i10[e11]._zod.optout && void 0 === t10.value[e11]) t10.value.length = e11;
    else break;
    return t10;
  }
  let nl = eC("$ZodRecord", (e10, t10) => {
    iW.init(e10, t10);
    let i10 = eF.memoizer;
    i10?.attach(e10), e10._zod.parse = (r10, n10) => {
      let a10 = r10.value;
      if (!E(a10)) return r10.issues.push({ expected: "record", code: "invalid_type", input: a10, inst: e10 }), r10;
      let o10 = [], u10 = t10.keyType._zod.values;
      if (u10 && !t10.partial) {
        let s10;
        r10.value = i10 ? i10.alloc(e10, r10, {}, n10) : {};
        let l10 = /* @__PURE__ */ new Set();
        for (let i11 of u10) if ("string" == typeof i11 || "number" == typeof i11 || "symbol" == typeof i11) {
          if (l10.add("number" == typeof i11 ? i11.toString() : i11), "__proto__" === i11) continue;
          let u11 = t10.keyType._zod.run({ value: i11, issues: [] }, n10);
          if (u11 instanceof Promise) throw Error("Async schemas not supported in object keys currently");
          if (u11.issues.length) {
            r10.issues.push({ code: "invalid_key", origin: "record", issues: u11.issues.map((e11) => ec(e11, n10, eV())), input: i11, path: [i11], inst: e10 });
            continue;
          }
          let s11 = u11.value;
          if ("__proto__" === s11) continue;
          let d10 = t10.valueType._zod.run({ value: a10[i11], issues: [] }, n10);
          d10 instanceof Promise ? o10.push(d10.then((e11) => {
            e11.issues.length && r10.issues.push(...eu(i11, e11.issues)), r10.value[s11] = e11.value;
          })) : (d10.issues.length && r10.issues.push(...eu(i11, d10.issues)), r10.value[s11] = d10.value);
        }
        for (let e11 in a10) if (!l10.has(e11)) if ("loose" === t10.mode) {
          if ("__proto__" === e11) continue;
          r10.value[e11] = a10[e11];
        } else (s10 = s10 ?? []).push(e11);
        s10 && s10.length > 0 && r10.issues.push({ code: "unrecognized_keys", input: a10, inst: e10, keys: s10, continue: true });
      } else {
        let s10;
        for (let l10 of (r10.value = i10 ? i10.alloc(e10, r10, {}, n10) : {}, Reflect.ownKeys(a10))) {
          if ("__proto__" === l10 || !Object.prototype.propertyIsEnumerable.call(a10, l10)) continue;
          let i11 = t10.keyType._zod.run({ value: l10, issues: [] }, n10);
          if (i11 instanceof Promise) throw Error("Async schemas not supported in object keys currently");
          if ("string" == typeof l10 && t5.test(l10) && i11.issues.length) {
            let e11 = t10.keyType._zod.run({ value: Number(l10), issues: [] }, n10);
            if (e11 instanceof Promise) throw Error("Async schemas not supported in object keys currently");
            0 === e11.issues.length && (i11 = e11);
          }
          if (i11.issues.length) {
            "loose" === t10.mode ? r10.value[l10] = a10[l10] : u10 ? (s10 = s10 ?? []).push(l10) : r10.issues.push({ code: "invalid_key", origin: "record", issues: i11.issues.map((e11) => ec(e11, n10, eV())), input: l10, path: [l10], inst: e10 });
            continue;
          }
          let d10 = i11.value;
          if ("__proto__" === d10) continue;
          let c10 = t10.valueType._zod.run({ value: a10[l10], issues: [] }, n10);
          c10 instanceof Promise ? o10.push(c10.then((e11) => {
            e11.issues.length && r10.issues.push(...eu(l10, e11.issues)), r10.value[d10] = e11.value;
          })) : (c10.issues.length && r10.issues.push(...eu(l10, c10.issues)), r10.value[d10] = c10.value);
        }
        s10 && s10.length > 0 && r10.issues.push({ code: "unrecognized_keys", input: a10, inst: e10, keys: s10, continue: true });
      }
      return o10.length ? Promise.all(o10).then(() => r10) : r10;
    };
  }), nd = eC("$ZodMap", (e10, t10) => {
    iW.init(e10, t10);
    let i10 = eF.memoizer;
    i10?.attach(e10), e10._zod.parse = (r10, n10) => {
      let a10 = r10.value;
      if (!(a10 instanceof Map)) return r10.issues.push({ expected: "map", code: "invalid_type", input: a10, inst: e10 }), r10;
      let o10 = [];
      r10.value = i10 ? i10.alloc(e10, r10, /* @__PURE__ */ new Map(), n10) : /* @__PURE__ */ new Map();
      let u10 = n10?.abortEarly, s10 = r10.issues.length;
      for (let [i11, l10] of a10) {
        if (u10 && r10.issues.length !== s10) {
          if (ea(r10, s10)) break;
          s10 = r10.issues.length;
        }
        let d10 = t10.keyType._zod.run({ value: i11, issues: [] }, n10), c10 = t10.valueType._zod.run({ value: l10, issues: [] }, n10);
        d10 instanceof Promise || c10 instanceof Promise ? o10.push(Promise.all([d10, c10]).then(([t11, o11]) => {
          nc(t11, o11, r10, i11, a10, e10, n10);
        })) : nc(d10, c10, r10, i11, a10, e10, n10);
      }
      return o10.length ? Promise.all(o10).then(() => r10) : r10;
    }, rW(e10, rX);
  });
  function nc(e10, t10, i10, r10, n10, a10, o10) {
    e10.issues.length && (R.has(typeof r10) ? i10.issues.push(...eu(r10, e10.issues)) : i10.issues.push({ code: "invalid_key", origin: "map", input: n10, inst: a10, issues: e10.issues.map((e11) => ec(e11, o10, eV())) })), t10.issues.length && (R.has(typeof r10) ? i10.issues.push(...eu(r10, t10.issues)) : i10.issues.push({ origin: "map", code: "invalid_element", input: n10, inst: a10, key: r10, issues: t10.issues.map((e11) => ec(e11, o10, eV())) })), i10.value.set(e10.value, t10.value);
  }
  let nm = eC("$ZodSet", (e10, t10) => {
    iW.init(e10, t10);
    let i10 = eF.memoizer;
    i10?.attach(e10), e10._zod.parse = (r10, n10) => {
      let a10 = r10.value;
      if (!(a10 instanceof Set)) return r10.issues.push({ input: a10, inst: e10, expected: "set", code: "invalid_type" }), r10;
      let o10 = [];
      r10.value = i10 ? i10.alloc(e10, r10, /* @__PURE__ */ new Set(), n10) : /* @__PURE__ */ new Set();
      let u10 = n10?.abortEarly, s10 = r10.issues.length;
      for (let e11 of a10) {
        if (u10 && r10.issues.length !== s10) {
          if (ea(r10, s10)) break;
          s10 = r10.issues.length;
        }
        let i11 = t10.valueType._zod.run({ value: e11, issues: [] }, n10);
        i11 instanceof Promise ? o10.push(i11.then((e12) => nf(e12, r10))) : nf(i11, r10);
      }
      return o10.length ? Promise.all(o10).then(() => r10) : r10;
    }, rW(e10, rq);
  });
  function nf(e10, t10) {
    e10.issues.length && t10.issues.push(...e10.issues), t10.value.add(e10.value);
  }
  let np = eC("$ZodEnum", (e10, t10) => {
    iW.init(e10, t10);
    let i10 = l(t10.entries), r10 = new Set(i10);
    e10._zod.values = r10, eA(e10, "pattern", (e11) => {
      let t11 = l(e11.def.entries).filter((e12) => R.has(typeof e12));
      return new RegExp(t11.length ? `^(${t11.map((e12) => J(e12.toString())).join("|")})$` : "^[^\\s\\S]$");
    }), e10._zod.parse = (t11, n10) => {
      let a10 = t11.value;
      return r10.has(a10) || t11.issues.push({ code: "invalid_value", values: i10, input: a10, inst: e10 }), t11;
    };
  }), nv = eC("$ZodLiteral", (e10, t10) => {
    iW.init(e10, t10);
    let i10 = new Set(t10.values);
    e10._zod.values = i10, eA(e10, "pattern", (e11) => {
      let t11 = e11.def.values;
      return new RegExp(t11.length ? `^(${t11.map((e12) => "string" == typeof e12 ? J(e12) : e12 ? J(e12.toString()) : String(e12)).join("|")})$` : "^[^\\s\\S]$");
    }), e10._zod.parse = (r10, n10) => {
      let a10 = r10.value;
      return i10.has(a10) || r10.issues.push({ code: "invalid_value", values: t10.values, input: a10, inst: e10 }), r10;
    };
  }), ng = eC("$ZodFile", (e10, t10) => {
    iW.init(e10, t10), e10._zod.parse = (t11, i10) => {
      let r10 = t11.value;
      return r10 instanceof File || t11.issues.push({ expected: "file", code: "invalid_type", input: r10, inst: e10 }), t11;
    };
  }), n$ = eC("$ZodTransform", (e10, t10) => {
    iW.init(e10, t10), e10._zod.optin = "optional", eF.memoizer?.guard(e10), e10._zod.parse = (i10, r10) => {
      if ("backward" === r10.direction) throw new eJ(e10.constructor.name);
      let n10 = t10.transform(i10.value, i10);
      if (r10.async) return (n10 instanceof Promise ? n10 : Promise.resolve(n10)).then((e11) => (i10.value = e11, i10));
      if (n10 instanceof Promise) throw new eM();
      return i10.value = n10, i10;
    };
  });
  function nh(e10, t10) {
    return e10.value = t10.issues.length ? void 0 : t10.value, e10;
  }
  let n_ = eC("$ZodOptional", (e10, t10) => {
    iW.init(e10, t10), eA(e10, "optin", (e11) => "defaulted" === e11.def.innerType._zod.optin ? "defaulted" : "optional"), e10._zod.optout = "optional", eA(e10, "values", (e11) => {
      let t11 = e11.def.innerType._zod.values;
      return t11 ? /* @__PURE__ */ new Set([...t11, void 0]) : void 0;
    }), eA(e10, "pattern", (e11) => {
      let t11 = e11.def.innerType._zod.pattern;
      return t11 ? RegExp(`^(${v(t11.source)})?$`) : void 0;
    }), e10._zod.parse = (e11, i10) => {
      if (void 0 === e11.value) {
        if ("defaulted" !== t10.innerType._zod.optin) return e11;
        let r10 = t10.innerType._zod.run({ value: e11.value, issues: [] }, i10);
        return r10 instanceof Promise ? r10.then((t11) => nh(e11, t11)) : nh(e11, r10);
      }
      return t10.innerType._zod.run(e11, i10);
    };
  }), ny = eC("$ZodExactOptional", (e10, t10) => {
    n_.init(e10, t10), eA(e10, "values", (e11) => e11.def.innerType._zod.values), eA(e10, "pattern", (e11) => e11.def.innerType._zod.pattern), e10._zod.parse = (e11, i10) => t10.innerType._zod.run(e11, i10);
  }), nb = eC("$ZodNullable", (e10, t10) => {
    iW.init(e10, t10), eA(e10, "optin", (e11) => e11.def.innerType._zod.optin), eA(e10, "optout", (e11) => e11.def.innerType._zod.optout), eA(e10, "pattern", (e11) => {
      let t11 = e11.def.innerType._zod.pattern;
      return t11 ? RegExp(`^(${v(t11.source)}|null)$`) : void 0;
    }), eA(e10, "values", (e11) => e11.def.innerType._zod.values ? /* @__PURE__ */ new Set([...e11.def.innerType._zod.values, null]) : void 0), e10._zod.parse = (e11, i10) => null === e11.value ? e11 : t10.innerType._zod.run(e11, i10);
  }), nx = eC("$ZodDefault", (e10, t10) => {
    iW.init(e10, t10), e10._zod.optin = "defaulted", eA(e10, "values", (e11) => e11.def.innerType._zod.values), e10._zod.parse = (e11, i10) => {
      if ("backward" === i10.direction) return t10.innerType._zod.run(e11, i10);
      if (void 0 === e11.value) return e11.value = t10.defaultValue, e11;
      let r10 = t10.innerType._zod.run(e11, i10);
      return r10 instanceof Promise ? r10.then((e12) => nk(e12, t10)) : nk(r10, t10);
    };
  });
  function nk(e10, t10) {
    return void 0 === e10.value && (e10.value = t10.defaultValue), e10;
  }
  let nI = eC("$ZodPrefault", (e10, t10) => {
    iW.init(e10, t10), e10._zod.optin = "defaulted", eA(e10, "values", (e11) => e11.def.innerType._zod.values), e10._zod.parse = (e11, i10) => ("backward" === i10.direction || void 0 === e11.value && (e11.value = t10.defaultValue), t10.innerType._zod.run(e11, i10));
  }), nw = eC("$ZodNonOptional", (e10, t10) => {
    iW.init(e10, t10), eA(e10, "values", (e11) => {
      let t11 = e11.def.innerType._zod.values;
      return t11 ? new Set([...t11].filter((e12) => void 0 !== e12)) : void 0;
    }), e10._zod.parse = (i10, r10) => {
      let n10 = t10.innerType._zod.run(i10, r10);
      return n10 instanceof Promise ? n10.then((t11) => nS(t11, e10)) : nS(n10, e10);
    };
  });
  function nS(e10, t10) {
    return e10.issues.length || void 0 !== e10.value || e10.issues.push({ code: "invalid_type", expected: "nonoptional", input: e10.value, inst: t10 }), e10;
  }
  let nz = eC("$ZodSuccess", (e10, t10) => {
    iW.init(e10, t10), e10._zod.parse = (e11, i10) => {
      if ("backward" === i10.direction) throw new eJ("ZodSuccess");
      let r10 = t10.innerType._zod.run(e11, i10);
      return r10 instanceof Promise ? r10.then((t11) => (e11.value = 0 === t11.issues.length, e11)) : (e11.value = 0 === r10.issues.length, e11);
    };
  });
  function nU(e10, t10, i10, r10) {
    return t10.issues.length ? e10.value = i10.catchValue({ ...t10, value: e10.value, error: { issues: t10.issues.map((e11) => ec(e11, r10, eV())) }, input: e10.value }) : (e10.value = t10.value, t10.memo && (e10.memo = true)), e10;
  }
  let nO = eC("$ZodCatch", (e10, t10) => {
    iW.init(e10, t10), eA(e10, "optin", (e11) => "defaulted" === e11.def.innerType._zod.optin ? "defaulted" : "optional"), eA(e10, "optout", (e11) => e11.def.innerType._zod.optout), eA(e10, "values", (e11) => e11.def.innerType._zod.values), e10._zod.parse = (e11, i10) => {
      if ("backward" === i10.direction) return t10.innerType._zod.run(e11, i10);
      let r10 = t10.innerType._zod.run({ value: e11.value, issues: [] }, i10);
      return r10 instanceof Promise ? r10.then((r11) => nU(e11, r11, t10, i10)) : nU(e11, r10, t10, i10);
    };
  }), nN = eC("$ZodNaN", (e10, t10) => {
    iW.init(e10, t10), e10._zod.parse = (t11, i10) => ("number" == typeof t11.value && Number.isNaN(t11.value) || t11.issues.push({ input: t11.value, inst: e10, expected: "nan", code: "invalid_type" }), t11);
  }), nD = eC("$ZodPipe", (e10, t10) => {
    iW.init(e10, t10), eA(e10, "values", (e11) => e11.def.in._zod.values), eA(e10, "optin", (e11) => e11.def.in._zod.optin), eA(e10, "optout", (e11) => e11.def.out._zod.optout), eA(e10, "propValues", (e11) => e11.def.in._zod.propValues), e10._zod.parse = (e11, i10) => {
      if ("backward" === i10.direction) {
        let r11 = t10.out._zod.run(e11, i10);
        return r11 instanceof Promise ? r11.then((e12) => nA(e12, t10.in, i10)) : nA(r11, t10.in, i10);
      }
      let r10 = t10.in._zod.run(e11, i10);
      return r10 instanceof Promise ? r10.then((e12) => nA(e12, t10.out, i10)) : nA(r10, t10.out, i10);
    };
  });
  function nA(e10, t10, i10) {
    return e10.issues.some((e11) => "unrecognized_keys" !== e11.code) ? (e10.aborted = true, e10) : t10._zod.run({ value: e10.value, issues: e10.issues }, i10);
  }
  let nZ = eC("$ZodCodec", (e10, t10) => {
    iW.init(e10, t10), eA(e10, "values", (e11) => e11.def.in._zod.values), eA(e10, "optin", (e11) => e11.def.in._zod.optin), eA(e10, "optout", (e11) => e11.def.out._zod.optout), eA(e10, "propValues", (e11) => e11.def.in._zod.propValues), e10._zod.parse = (e11, i10) => {
      if ("forward" === (i10.direction || "forward")) {
        let r10 = t10.in._zod.run(e11, i10);
        return r10 instanceof Promise ? r10.then((e12) => nj(e12, t10, i10)) : nj(r10, t10, i10);
      }
      {
        let r10 = t10.out._zod.run(e11, i10);
        return r10 instanceof Promise ? r10.then((e12) => nj(e12, t10, i10)) : nj(r10, t10, i10);
      }
    };
  });
  function nj(e10, t10, i10) {
    if (e10.issues.length) return e10.aborted = true, e10;
    if ("forward" === (i10.direction || "forward")) {
      let r10 = t10.transform(e10.value, e10);
      return r10 instanceof Promise ? r10.then((r11) => nP(e10, r11, t10.out, i10)) : nP(e10, r10, t10.out, i10);
    }
    {
      let r10 = t10.reverseTransform(e10.value, e10);
      return r10 instanceof Promise ? r10.then((r11) => nP(e10, r11, t10.in, i10)) : nP(e10, r10, t10.in, i10);
    }
  }
  function nP(e10, t10, i10, r10) {
    return e10.issues.length ? (e10.aborted = true, e10) : i10._zod.run({ value: t10, issues: e10.issues }, r10);
  }
  let nE = eC("$ZodPreprocess", (e10, t10) => {
    nD.init(e10, t10);
  }), nT = eC("$ZodReadonly", (e10, t10) => {
    iW.init(e10, t10), eA(e10, "propValues", (e11) => e11.def.innerType._zod.propValues), eA(e10, "values", (e11) => e11.def.innerType._zod.values), eA(e10, "optin", (e11) => e11.def.innerType?._zod?.optin), eA(e10, "optout", (e11) => e11.def.innerType?._zod?.optout), e10._zod.parse = (e11, i10) => {
      if ("backward" === i10.direction) return t10.innerType._zod.run(e11, i10);
      let r10 = t10.innerType._zod.run(e11, i10);
      return r10 instanceof Promise ? r10.then(nL) : nL(r10);
    };
  });
  function nL(e10) {
    return e10.memo || (e10.value = Object.freeze(e10.value)), e10;
  }
  let nC = eC("$ZodTemplateLiteral", (e10, t10) => {
    iW.init(e10, t10);
    let i10 = [];
    for (let e11 of t10.parts) if ("object" == typeof e11 && null !== e11) {
      let t11 = (function e12(t12) {
        let i11 = t12._zod.def, r10 = t12._zod.pattern?.source, n10 = i11.innerType ?? t12._zod.innerType;
        if (n10) {
          let t13 = n10._zod.pattern?.source, i12 = e12(n10);
          return r10 && t13 && i12 && i12 !== t13 ? r10.replace(v(t13), () => v(i12)) : r10;
        }
        if (i11.options) {
          let t13 = i11.options.map(e12);
          if (t13.every(Boolean)) return `^(${t13.map((e13) => v(e13)).join("|")})$`;
        }
        return (function(e13) {
          let t13, i12, r11 = e13._zod.def, n11 = r11.pattern, a10 = !!r11.format?.includes("int");
          for (let e14 of r11.checks ?? []) {
            let r12 = e14._zod.def;
            r12.pattern && (n11 = r12.pattern), a10 || (a10 = !!r12.format?.includes("int"));
            let o11 = r12.minimum ?? r12.length, u10 = r12.maximum ?? r12.length;
            void 0 !== o11 && (void 0 === t13 || o11 > t13) && (t13 = o11), void 0 !== u10 && (void 0 === i12 || u10 < i12) && (i12 = u10);
          }
          if (n11) return n11.source;
          if (void 0 !== t13 && void 0 !== i12 && t13 > i12) return "(?!)";
          if (void 0 !== t13 || void 0 !== i12) return t2({ minimum: t13, maximum: i12 }).source;
          let o10 = e13._zod.pattern;
          return (a10 && o10 === t5 ? t7 : o10)?.source;
        })(t12);
      })(e11);
      if (!t11) throw Error(`Invalid template literal part, no pattern found: ${[...e11._zod.traits].shift()}`);
      i10.push(v(t11));
    } else if (null === e11 || M.has(typeof e11)) i10.push(J(`${e11}`));
    else throw Error(`Invalid template literal part: ${e11}`);
    e10._zod.pattern = RegExp(`^${i10.join("")}$`), e10._zod.parse = (i11, r10) => ("string" != typeof i11.value ? i11.issues.push({ input: i11.value, inst: e10, expected: "string", code: "invalid_type" }) : (e10._zod.pattern.lastIndex = 0, e10._zod.pattern.test(i11.value) || i11.issues.push({ input: i11.value, inst: e10, code: "invalid_format", format: t10.format ?? "template_literal", pattern: e10._zod.pattern.source })), i11);
  }), nR = eC("$ZodFunction", (e10, t10) => (iW.init(e10, t10), Object.defineProperty(e10, "_def", { value: t10 }), e10._zod.def = t10, e10.implement = (t11) => {
    if ("function" != typeof t11) throw Error("implement() must be called with a function");
    return Object.defineProperty(function(...i10) {
      let r10 = Reflect.apply(t11, this, e10._def.input ? e2(e10._def.input, i10) : i10);
      return e10._def.output ? e2(e10._def.output, r10) : r10;
    }, "_zod", { value: e10._zod, enumerable: false });
  }, e10.implementAsync = (t11) => {
    if ("function" != typeof t11) throw Error("implementAsync() must be called with a function");
    return Object.defineProperty(async function(...i10) {
      let r10 = e10._def.input ? await e7(e10._def.input, i10) : i10, n10 = await Reflect.apply(t11, this, r10);
      return e10._def.output ? await e7(e10._def.output, n10) : n10;
    }, "_zod", { value: e10._zod, enumerable: false });
  }, e10._zod.parse = (t11, i10) => ("function" != typeof t11.value ? t11.issues.push({ code: "invalid_type", expected: "function", input: t11.value, inst: e10 }) : e10._def.output && "promise" === e10._def.output._zod.def.type ? t11.value = e10.implementAsync(t11.value) : t11.value = e10.implement(t11.value), t11), e10.input = (...t11) => {
    let i10 = e10.constructor;
    return new i10(Array.isArray(t11[0]) ? { type: "function", input: new na({ type: "tuple", items: t11[0], rest: t11[1] }), output: e10._def.output } : { type: "function", input: t11[0], output: e10._def.output });
  }, e10.output = (t11) => new e10.constructor({ type: "function", input: e10._def.input, output: t11 }), e10)), nM = eC("$ZodPromise", (e10, t10) => {
    iW.init(e10, t10), e10._zod.parse = (e11, i10) => Promise.resolve(e11.value).then((e12) => t10.innerType._zod.run({ value: e12, issues: [] }, i10));
  }), nJ = eC("$ZodLazy", (e10, t10) => {
    iW.init(e10, t10), h(e10._zod, "innerType", () => (t10._cachedInner || (t10._cachedInner = t10.getter()), t10._cachedInner)), eA(e10, "pattern", (e11) => e11.innerType?._zod?.pattern), eA(e10, "propValues", (e11) => e11.innerType?._zod?.propValues), eA(e10, "optin", (e11) => e11.innerType?._zod?.optin ?? void 0), eA(e10, "optout", (e11) => e11.innerType?._zod?.optout ?? void 0), e10._zod.parse = (t11, i10) => e10._zod.innerType._zod.run(t11, i10);
  }), nF = eC("$ZodCustom", (e10, t10) => {
    ih.init(e10, t10), iW.init(e10, t10), e10._zod.parse = (e11, t11) => e11, e10._zod.check = (i10) => {
      let r10 = i10.value, n10 = t10.fn(r10);
      if (n10 instanceof Promise) return n10.then((t11) => nV(t11, i10, r10, e10));
      nV(n10, i10, r10, e10);
    };
  });
  function nV(e10, t10, i10, r10) {
    if (!e10) {
      let e11 = { code: "custom", input: i10, inst: r10, path: [...r10._zod.def.path ?? []], continue: !r10._zod.def.abort };
      r10._zod.def.params && (e11.params = r10._zod.def.params), t10.issues.push(e$(e11));
    }
  }
  e.s(["$ZodAny", 0, rJ, "$ZodArray", 0, rH, "$ZodBase64", 0, rb, "$ZodBase64URL", 0, rI, "$ZodBigInt", 0, rT, "$ZodBigIntFormat", 0, rL, "$ZodBoolean", 0, rE, "$ZodCIDRv4", 0, rg, "$ZodCIDRv6", 0, rh, "$ZodCUID", 0, ri, "$ZodCUID2", 0, rr, "$ZodCatch", 0, nO, "$ZodCodec", 0, nZ, "$ZodCreditCard", 0, rU, "$ZodCustom", 0, nF, "$ZodCustomStringFormat", 0, rZ, "$ZodDate", 0, rK, "$ZodDefault", 0, nx, "$ZodDiscriminatedUnion", 0, nt, "$ZodE164", 0, rw, "$ZodEmail", 0, i4, "$ZodEmoji", 0, re, "$ZodEnum", 0, np, "$ZodExactOptional", 0, ny, "$ZodFile", 0, ng, "$ZodFunction", 0, nR, "$ZodGUID", 0, iQ, "$ZodIBAN", 0, rN, "$ZodIPv4", 0, rc, "$ZodIPv6", 0, rp, "$ZodISODate", 0, rs, "$ZodISODateTime", 0, ru, "$ZodISODuration", 0, rd, "$ZodISOTime", 0, rl, "$ZodIntersection", 0, ni, "$ZodJWT", 0, rA, "$ZodKSUID", 0, ro, "$ZodLazy", 0, nJ, "$ZodLiteral", 0, nv, "$ZodMAC", 0, rv, "$ZodMap", 0, nd, "$ZodNaN", 0, nN, "$ZodNanoID", 0, rt, "$ZodNever", 0, rV, "$ZodNonOptional", 0, nw, "$ZodNull", 0, rM, "$ZodNullable", 0, nb, "$ZodNumber", 0, rj, "$ZodNumberFormat", 0, rP, "$ZodObject", 0, r1, "$ZodObjectJIT", 0, r2, "$ZodOptional", 0, n_, "$ZodPipe", 0, nD, "$ZodPrefault", 0, nI, "$ZodPreprocess", 0, nE, "$ZodPromise", 0, nM, "$ZodReadonly", 0, nT, "$ZodRecord", 0, nl, "$ZodSet", 0, nm, "$ZodString", 0, iY, "$ZodStringFormat", 0, iH, "$ZodSuccess", 0, nz, "$ZodSymbol", 0, rC, "$ZodTemplateLiteral", 0, nC, "$ZodTransform", 0, n$, "$ZodTuple", 0, na, "$ZodType", 0, iW, "$ZodULID", 0, rn, "$ZodURL", 0, i8, "$ZodUUID", 0, i0, "$ZodUndefined", 0, rR, "$ZodUnion", 0, r7, "$ZodUnknown", 0, rF, "$ZodVoid", 0, rB, "$ZodXID", 0, ra, "$ZodXor", 0, r3, "URL_BAD_FORMAT", 0, 1, "URL_UNPARSEABLE", 0, 2, "base64Charset", 0, ry, "base64urlCharset", 0, rx, "canParseURL", 0, i6, "clone", 0, F, "getDiscriminatedOption", 0, r8, "isValidBase64", 0, r_, "isValidBase64URL", 0, rk, "isValidCIDRv6", 0, r$, "isValidCreditCard", 0, rz, "isValidIBAN", 0, rO, "isValidIPv6", 0, rf, "isValidJWT", 0, rD, "mergeValues", 0, nr, "parseURLObject", 0, i2, "standardProps", 0, iq, "stripTabAndNewline", 0, i7, "urlHostnameOk", 0, i5, "urlProtocolOk", 0, i3, "validateURL", 0, i1], 403682), e.i(403682);
  class nB extends Error {
    constructor() {
      super("Cannot parse a reference cycle that closes through a transform"), this.name = "ZodCyclicError";
    }
  }
  let nK = "~memo", nW = [];
  function nG(e10) {
    return null !== e10 && "object" == typeof e10;
  }
  function nX(e10) {
    return e10.map((e11) => e11.path ? { ...e11, path: e11.path.slice() } : { ...e11 });
  }
  let nq = /* @__PURE__ */ new WeakMap();
  function nY(e10, t10, i10) {
    var r10, n10;
    let a10 = nq.get(e10);
    if (void 0 !== a10) return 2 * !!a10;
    if (t10.has(e10)) return 2;
    t10.add(e10);
    let o10 = 0, u10 = (e11) => {
      if (2 !== o10 && e11?._zod) {
        let r11 = nY(e11, t10, i10);
        r11 > o10 && (o10 = r11);
      }
    }, s10 = (e11) => {
      e11 > o10 && (o10 = e11);
    }, l10 = e10._zod.def;
    switch (l10.type) {
      case "object": {
        let e11 = b(l10);
        s10(e11 ? ((e12, r11) => {
          let n11 = 0;
          for (let a11 of Reflect.ownKeys(e12)) {
            let o11 = Object.getOwnPropertyDescriptor(e12, a11);
            if (r11 && !o11.enumerable) continue;
            let u11 = o11.get ? 1 : o11.value?._zod ? nY(o11.value, t10, i10) : 0;
            u11 > n11 && (n11 = u11);
          }
          return n11;
        })(e11, true) : 1), u10(l10.catchall);
        break;
      }
      case "array":
        u10(l10.element);
        break;
      case "tuple":
        for (let e11 of l10.items) u10(e11);
        u10(l10.rest);
        break;
      case "record":
      case "map":
        u10(l10.keyType), u10(l10.valueType);
        break;
      case "set":
        u10(l10.valueType);
        break;
      case "union":
        for (let e11 of l10.options) u10(e11);
        break;
      case "intersection":
        u10(l10.left), u10(l10.right);
        break;
      case "optional":
      case "nullable":
      case "default":
      case "prefault":
      case "catch":
      case "readonly":
      case "nonoptional":
      case "promise":
      case "success":
        u10(l10.innerType);
        break;
      case "pipe":
        u10(l10.in), u10(l10.out);
        break;
      case "function":
        u10(l10.input), u10(l10.output);
        break;
      case "lazy": {
        let r11 = l10._cachedInner ?? (i10 ? e10._zod.innerType : void 0);
        s10(r11 ? nY(r11, t10, false) : 1);
        break;
      }
      case "template_literal":
      case "string":
      case "number":
      case "int":
      case "boolean":
      case "bigint":
      case "symbol":
      case "undefined":
      case "null":
      case "void":
      case "never":
      case "any":
      case "unknown":
      case "date":
      case "nan":
      case "enum":
      case "literal":
      case "file":
      case "transform":
      case "custom":
        break;
      default:
        for (let e11 in l10) {
          let t11 = Object.getOwnPropertyDescriptor(l10, e11);
          if (!t11 || t11.get) continue;
          let i11 = t11.value;
          if (i11 && "object" == typeof i11) {
            if (i11._zod) u10(i11);
            else if (Array.isArray(i11)) for (let e12 of i11) u10(e12);
          }
        }
    }
    return t10.delete(e10), r10 = e10, 1 !== (n10 = o10) && nq.set(r10, 2 === n10), n10;
  }
  function nH(e10) {
    return 0 !== nY(e10, /* @__PURE__ */ new Set(), true);
  }
  let nQ = [], n0 = { alloc(e10, t10, r10) {
    let n10 = i;
    if (!n10) return r10;
    i = void 0;
    let a10 = { value: r10, issues: null };
    return n10.set(t10.value, a10), nQ.push(a10), r10;
  }, guard(e10) {
    var t10;
    (t10 = e10._zod).deferred ?? (t10.deferred = []), e10._zod.deferred.push(() => {
      let t11 = e10._zod.parse, i10 = (e11, i11) => {
        if ("backward" !== i11.direction && n6(i11, e11.value)) throw new nB();
        return t11(e11, i11);
      };
      e10._zod.parse = i10, e10._zod.run === t11 && (e10._zod.run = i10);
    });
  }, attach(e10) {
    var t10;
    let r10, n10, a10, o10 = false;
    (t10 = e10._zod).deferred ?? (t10.deferred = []), e10._zod.deferred.push(() => {
      let t11 = e10._zod.parse, u10 = (s10, l10) => {
        let d10;
        if (void 0 === r10) {
          let i10 = nY(e10, /* @__PURE__ */ new Set(), false);
          if (0 === i10) return e10._zod.parse = t11, e10._zod.run === u10 && (e10._zod.run = t11), t11(s10, l10);
          2 === i10 || o10 ? r10 = true : o10 = true;
        }
        let c10 = s10.value;
        if (!nG(c10)) return t11(s10, l10);
        let m2 = l10[nK];
        if (m2 || (m2 = { buckets: /* @__PURE__ */ new WeakMap(), backEdges: void 0 }, l10[nK] = m2), n10 === l10) d10 = a10;
        else {
          var f2;
          let t12;
          (t12 = (f2 = m2).buckets.get(e10)) || (t12 = /* @__PURE__ */ new WeakMap(), f2.buckets.set(e10, t12)), d10 = t12, n10 = l10, a10 = d10;
        }
        let p2 = d10.get(c10);
        if (p2) return s10.value = p2.value, p2.issues ? p2.issues.length && s10.issues.push(...nX(p2.issues)) : (s10.memo = true, m2.backEdges ?? (m2.backEdges = /* @__PURE__ */ new WeakSet()), m2.backEdges.add(p2.value)), s10;
        i = d10;
        let v2 = nQ.length, g2 = t11(s10, l10);
        i = void 0;
        let $2 = nQ.length > v2 ? nQ.pop() : void 0;
        return g2 instanceof Promise ? g2.then((e11) => ($2 && ($2.issues = e11.issues.length ? nX(e11.issues) : nW), e11)) : ($2 && ($2.issues = g2.issues.length ? nX(g2.issues) : nW), g2);
      };
      e10._zod.parse = u10, e10._zod.run === t11 && (e10._zod.run = u10);
    });
  } };
  function n4() {
    return n0;
  }
  function n6(e10, t10) {
    let i10 = e10[nK]?.backEdges;
    return void 0 !== i10 && nG(t10) && i10.has(t10);
  }
  e.s(["$ZodCyclicError", 0, nB, "isBackEdge", 0, n6, "isRecursiveSchema", 0, nH, "memoizer", 0, n4], 817161), e.i(817161), e.i(770012), e.i(588606);
  var n1, n2, n9, n7 = e.i(139604), n5 = e.i(559217);
  function n3(e10, t10, i10, r10) {
    let n10 = Math.abs(e10), a10 = n10 % 10, o10 = n10 % 100;
    return o10 >= 11 && o10 <= 19 ? r10 : 1 === a10 ? t10 : a10 >= 2 && a10 <= 4 ? i10 : r10;
  }
  function n8() {
    return { localeError: /* @__PURE__ */ (() => {
      let e10 = { string: { unit: "characters", verb: "to have" }, file: { unit: "bytes", verb: "to have" }, array: { unit: "items", verb: "to have" }, set: { unit: "items", verb: "to have" }, map: { unit: "entries", verb: "to have" } }, t10 = { regex: "input", email: "email address", url: "URL", emoji: "emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO datetime", date: "ISO date", time: "ISO time", duration: "ISO duration", ipv4: "IPv4 address", ipv6: "IPv6 address", mac: "MAC address", cidrv4: "IPv4 range", cidrv6: "IPv6 range", base64: "base64-encoded string", base64url: "base64url-encoded string", json_string: "JSON string", e164: "E.164 number", currency_code: "currency code", credit_card: "credit card number", iban: "IBAN", jwt: "JWT", template_literal: "input" }, i10 = { nan: "NaN" };
      function r10(e11, t11) {
        return "number" !== e11 || "number" != typeof t11 || Number.isFinite(t11) ? i10[e11] ?? e11 : String(t11);
      }
      return (i11) => {
        switch (i11.code) {
          case "invalid_type": {
            let e11 = r10(i11.expected), t11 = r10(eg(i11.input), i11.input);
            return `Invalid input: expected ${e11}, received ${t11}`;
          }
          case "invalid_value":
            if (1 === i11.values.length) return `Invalid input: expected ${K(i11.values[0])}`;
            return `Invalid option: expected one of ${d(i11.values, "|")}`;
          case "too_big": {
            let t11 = i11.exact ? "exactly " : i11.inclusive ? "<=" : "<", r11 = e10[i11.origin] ?? null;
            if (r11) return `Too big: expected ${i11.origin ?? "value"} to have ${t11}${i11.maximum.toString()} ${r11.unit ?? "elements"}`;
            return `Too big: expected ${i11.origin ?? "value"} to be ${t11}${i11.maximum.toString()}`;
          }
          case "too_small": {
            let t11 = i11.exact ? "exactly " : i11.inclusive ? ">=" : ">", r11 = e10[i11.origin] ?? null;
            if (r11) return `Too small: expected ${i11.origin} to have ${t11}${i11.minimum.toString()} ${r11.unit}`;
            return `Too small: expected ${i11.origin} to be ${t11}${i11.minimum.toString()}`;
          }
          case "invalid_format":
            if ("starts_with" === i11.format) return `Invalid string: must start with "${i11.prefix}"`;
            if ("ends_with" === i11.format) return `Invalid string: must end with "${i11.suffix}"`;
            if ("includes" === i11.format) return `Invalid string: must include "${i11.includes}"`;
            if ("regex" === i11.format) return `Invalid string: must match pattern ${i11.pattern}`;
            return `Invalid ${t10[i11.format] ?? i11.format}`;
          case "not_multiple_of":
            return `Invalid number: must be a multiple of ${i11.divisor}`;
          case "unrecognized_keys":
            return `Unrecognized key${i11.keys.length > 1 ? "s" : ""}: ${d(i11.keys, ", ")}`;
          case "invalid_key":
            return `Invalid key in ${i11.origin}`;
          case "invalid_union":
            if (i11.options && Array.isArray(i11.options) && i11.options.length > 0) {
              let e11 = i11.options.map((e12) => `'${e12}'`).join(" | ");
              return `Invalid discriminator value. Expected ${e11}`;
            }
            if (false === i11.inclusive) return "Invalid input: more than one option matched";
            return "Invalid input";
          case "invalid_element":
            return `Invalid value in ${i11.origin}`;
          default:
            return "Invalid input";
        }
      };
    })() };
  }
  function ae(e10, t10, i10) {
    return 1 === Math.abs(e10) ? t10 : i10;
  }
  function at(e10) {
    if (!e10) return "";
    let t10 = e10[e10.length - 1];
    return e10 + (["\u0561", "\u0565", "\u0568", "\u056B", "\u0578", "\u0578\u0582", "\u0585"].includes(t10) ? "\u0576" : "\u0568");
  }
  function ai() {
    let e10, t10, i10;
    return { localeError: (e10 = { string: { unit: "\u178F\u17BD\u17A2\u1780\u17D2\u179F\u179A", verb: "\u1782\u17BD\u179A\u1798\u17B6\u1793" }, file: { unit: "\u1794\u17C3", verb: "\u1782\u17BD\u179A\u1798\u17B6\u1793" }, array: { unit: "\u1792\u17B6\u178F\u17BB", verb: "\u1782\u17BD\u179A\u1798\u17B6\u1793" }, set: { unit: "\u1792\u17B6\u178F\u17BB", verb: "\u1782\u17BD\u179A\u1798\u17B6\u1793" }, map: { unit: "\u1792\u17B6\u178F\u17BB", verb: "\u1782\u17BD\u179A\u1798\u17B6\u1793" } }, t10 = { regex: "\u1791\u17B7\u1793\u17D2\u1793\u1793\u17D0\u1799\u1794\u1789\u17D2\u1785\u17BC\u179B", email: "\u17A2\u17B6\u179F\u1799\u178A\u17D2\u178B\u17B6\u1793\u17A2\u17CA\u17B8\u1798\u17C2\u179B", url: "URL", emoji: "\u179F\u1789\u17D2\u1789\u17B6\u17A2\u17B6\u179A\u1798\u17D2\u1798\u178E\u17CD", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "\u1780\u17B6\u179B\u1794\u179A\u17B7\u1785\u17D2\u1786\u17C1\u1791 \u1793\u17B7\u1784\u1798\u17C9\u17C4\u1784 ISO", date: "\u1780\u17B6\u179B\u1794\u179A\u17B7\u1785\u17D2\u1786\u17C1\u1791 ISO", time: "\u1798\u17C9\u17C4\u1784 ISO", duration: "\u179A\u1799\u17C8\u1796\u17C1\u179B ISO", ipv4: "\u17A2\u17B6\u179F\u1799\u178A\u17D2\u178B\u17B6\u1793 IPv4", ipv6: "\u17A2\u17B6\u179F\u1799\u178A\u17D2\u178B\u17B6\u1793 IPv6", mac: "\u17A2\u17B6\u179F\u1799\u178A\u17D2\u178B\u17B6\u1793 MAC", cidrv4: "\u178A\u17C2\u1793\u17A2\u17B6\u179F\u1799\u178A\u17D2\u178B\u17B6\u1793 IPv4", cidrv6: "\u178A\u17C2\u1793\u17A2\u17B6\u179F\u1799\u178A\u17D2\u178B\u17B6\u1793 IPv6", base64: "\u1781\u17D2\u179F\u17C2\u17A2\u1780\u17D2\u179F\u179A\u17A2\u17CA\u17B7\u1780\u17BC\u178A base64", base64url: "\u1781\u17D2\u179F\u17C2\u17A2\u1780\u17D2\u179F\u179A\u17A2\u17CA\u17B7\u1780\u17BC\u178A base64url", json_string: "\u1781\u17D2\u179F\u17C2\u17A2\u1780\u17D2\u179F\u179A JSON", e164: "\u179B\u17C1\u1781 E.164", credit_card: "\u179B\u17C1\u1781\u1794\u17D0\u178E\u17D2\u178E\u17A5\u178E\u1791\u17B6\u1793", currency_code: "\u1780\u17BC\u178A\u179A\u17BC\u1794\u17B7\u1799\u1794\u17D0\u178E\u17D2\u178E", iban: "IBAN", jwt: "JWT", template_literal: "\u1791\u17B7\u1793\u17D2\u1793\u1793\u17D0\u1799\u1794\u1789\u17D2\u1785\u17BC\u179B" }, i10 = { nan: "NaN", number: "\u179B\u17C1\u1781", array: "\u17A2\u17B6\u179A\u17C1 (Array)", null: "\u1782\u17D2\u1798\u17B6\u1793\u178F\u1798\u17D2\u179B\u17C3 (null)" }, (r10) => {
      switch (r10.code) {
        case "invalid_type": {
          let e11 = i10[r10.expected] ?? r10.expected, t11 = eg(r10.input), n10 = i10[t11] ?? t11;
          if (/^[A-Z]/.test(r10.expected)) return `\u1791\u17B7\u1793\u17D2\u1793\u1793\u17D0\u1799\u1794\u1789\u17D2\u1785\u17BC\u179B\u1798\u17B7\u1793\u178F\u17D2\u179A\u17B9\u1798\u178F\u17D2\u179A\u17BC\u179C\u17D6 \u178F\u17D2\u179A\u17BC\u179C\u1780\u17B6\u179A instanceof ${r10.expected} \u1794\u17C9\u17BB\u1793\u17D2\u178F\u17C2\u1791\u1791\u17BD\u179B\u1794\u17B6\u1793 ${n10}`;
          return `\u1791\u17B7\u1793\u17D2\u1793\u1793\u17D0\u1799\u1794\u1789\u17D2\u1785\u17BC\u179B\u1798\u17B7\u1793\u178F\u17D2\u179A\u17B9\u1798\u178F\u17D2\u179A\u17BC\u179C\u17D6 \u178F\u17D2\u179A\u17BC\u179C\u1780\u17B6\u179A ${e11} \u1794\u17C9\u17BB\u1793\u17D2\u178F\u17C2\u1791\u1791\u17BD\u179B\u1794\u17B6\u1793 ${n10}`;
        }
        case "invalid_value":
          if (1 === r10.values.length) return `\u1791\u17B7\u1793\u17D2\u1793\u1793\u17D0\u1799\u1794\u1789\u17D2\u1785\u17BC\u179B\u1798\u17B7\u1793\u178F\u17D2\u179A\u17B9\u1798\u178F\u17D2\u179A\u17BC\u179C\u17D6 \u178F\u17D2\u179A\u17BC\u179C\u1780\u17B6\u179A ${K(r10.values[0])}`;
          return `\u1787\u1798\u17D2\u179A\u17BE\u179F\u1798\u17B7\u1793\u178F\u17D2\u179A\u17B9\u1798\u178F\u17D2\u179A\u17BC\u179C\u17D6 \u178F\u17D2\u179A\u17BC\u179C\u1787\u17B6\u1798\u17BD\u1799\u1780\u17D2\u1793\u17BB\u1784\u1785\u17C6\u178E\u17C4\u1798 ${d(r10.values, "|")}`;
        case "too_big": {
          let t11 = r10.inclusive ? "<=" : "<", i11 = e10[r10.origin] ?? null;
          if (i11) return `\u1792\u17C6\u1796\u17C1\u1780\u17D6 \u178F\u17D2\u179A\u17BC\u179C\u1780\u17B6\u179A ${r10.origin ?? "\u178F\u1798\u17D2\u179B\u17C3"} ${t11} ${r10.maximum.toString()} ${i11.unit ?? "\u1792\u17B6\u178F\u17BB"}`;
          return `\u1792\u17C6\u1796\u17C1\u1780\u17D6 \u178F\u17D2\u179A\u17BC\u179C\u1780\u17B6\u179A ${r10.origin ?? "\u178F\u1798\u17D2\u179B\u17C3"} ${t11} ${r10.maximum.toString()}`;
        }
        case "too_small": {
          let t11 = r10.inclusive ? ">=" : ">", i11 = e10[r10.origin] ?? null;
          if (i11) return `\u178F\u17BC\u1785\u1796\u17C1\u1780\u17D6 \u178F\u17D2\u179A\u17BC\u179C\u1780\u17B6\u179A ${r10.origin} ${t11} ${r10.minimum.toString()} ${i11.unit}`;
          return `\u178F\u17BC\u1785\u1796\u17C1\u1780\u17D6 \u178F\u17D2\u179A\u17BC\u179C\u1780\u17B6\u179A ${r10.origin} ${t11} ${r10.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === r10.format) return `\u1781\u17D2\u179F\u17C2\u17A2\u1780\u17D2\u179F\u179A\u1798\u17B7\u1793\u178F\u17D2\u179A\u17B9\u1798\u178F\u17D2\u179A\u17BC\u179C\u17D6 \u178F\u17D2\u179A\u17BC\u179C\u1785\u17B6\u1794\u17CB\u1795\u17D2\u178F\u17BE\u1798\u178A\u17C4\u1799 "${r10.prefix}"`;
          if ("ends_with" === r10.format) return `\u1781\u17D2\u179F\u17C2\u17A2\u1780\u17D2\u179F\u179A\u1798\u17B7\u1793\u178F\u17D2\u179A\u17B9\u1798\u178F\u17D2\u179A\u17BC\u179C\u17D6 \u178F\u17D2\u179A\u17BC\u179C\u1794\u1789\u17D2\u1785\u1794\u17CB\u178A\u17C4\u1799 "${r10.suffix}"`;
          if ("includes" === r10.format) return `\u1781\u17D2\u179F\u17C2\u17A2\u1780\u17D2\u179F\u179A\u1798\u17B7\u1793\u178F\u17D2\u179A\u17B9\u1798\u178F\u17D2\u179A\u17BC\u179C\u17D6 \u178F\u17D2\u179A\u17BC\u179C\u1798\u17B6\u1793 "${r10.includes}"`;
          if ("regex" === r10.format) return `\u1781\u17D2\u179F\u17C2\u17A2\u1780\u17D2\u179F\u179A\u1798\u17B7\u1793\u178F\u17D2\u179A\u17B9\u1798\u178F\u17D2\u179A\u17BC\u179C\u17D6 \u178F\u17D2\u179A\u17BC\u179C\u178F\u17C2\u1795\u17D2\u1782\u17BC\u1795\u17D2\u1782\u1784\u1793\u17B9\u1784\u1791\u1798\u17D2\u179A\u1784\u17CB\u178A\u17C2\u179B\u1794\u17B6\u1793\u1780\u17C6\u178E\u178F\u17CB ${r10.pattern}`;
          return `\u1798\u17B7\u1793\u178F\u17D2\u179A\u17B9\u1798\u178F\u17D2\u179A\u17BC\u179C\u17D6 ${t10[r10.format] ?? r10.format}`;
        case "not_multiple_of":
          return `\u179B\u17C1\u1781\u1798\u17B7\u1793\u178F\u17D2\u179A\u17B9\u1798\u178F\u17D2\u179A\u17BC\u179C\u17D6 \u178F\u17D2\u179A\u17BC\u179C\u178F\u17C2\u1787\u17B6\u1796\u17A0\u17BB\u1782\u17BB\u178E\u1793\u17C3 ${r10.divisor}`;
        case "unrecognized_keys":
          return `\u179A\u1780\u1783\u17BE\u1789\u179F\u17C4\u1798\u17B7\u1793\u179F\u17D2\u1782\u17B6\u179B\u17CB\u17D6 ${d(r10.keys, ", ")}`;
        case "invalid_key":
          return `\u179F\u17C4\u1798\u17B7\u1793\u178F\u17D2\u179A\u17B9\u1798\u178F\u17D2\u179A\u17BC\u179C\u1793\u17C5\u1780\u17D2\u1793\u17BB\u1784 ${r10.origin}`;
        case "invalid_union":
        default:
          return "\u1791\u17B7\u1793\u17D2\u1793\u1793\u17D0\u1799\u1798\u17B7\u1793\u178F\u17D2\u179A\u17B9\u1798\u178F\u17D2\u179A\u17BC\u179C";
        case "invalid_element":
          return `\u1791\u17B7\u1793\u17D2\u1793\u1793\u17D0\u1799\u1798\u17B7\u1793\u178F\u17D2\u179A\u17B9\u1798\u178F\u17D2\u179A\u17BC\u179C\u1793\u17C5\u1780\u17D2\u1793\u17BB\u1784 ${r10.origin}`;
      }
    }) };
  }
  let ar = (e10) => e10.charAt(0).toUpperCase() + e10.slice(1);
  function an(e10) {
    let t10 = Math.abs(e10), i10 = t10 % 10, r10 = t10 % 100;
    return r10 >= 11 && r10 <= 19 || 0 === i10 ? "many" : 1 === i10 ? "one" : "few";
  }
  function aa(e10, t10, i10, r10) {
    let n10 = Math.abs(e10), a10 = n10 % 10, o10 = n10 % 100;
    return o10 >= 11 && o10 <= 19 ? r10 : 1 === a10 ? t10 : a10 >= 2 && a10 <= 4 ? i10 : r10;
  }
  function ao() {
    let e10, t10, i10;
    return { localeError: (e10 = { string: { unit: "\u0441\u0438\u043C\u0432\u043E\u043B\u0456\u0432", verb: "\u043C\u0430\u0442\u0438\u043C\u0435" }, file: { unit: "\u0431\u0430\u0439\u0442\u0456\u0432", verb: "\u043C\u0430\u0442\u0438\u043C\u0435" }, array: { unit: "\u0435\u043B\u0435\u043C\u0435\u043D\u0442\u0456\u0432", verb: "\u043C\u0430\u0442\u0438\u043C\u0435" }, set: { unit: "\u0435\u043B\u0435\u043C\u0435\u043D\u0442\u0456\u0432", verb: "\u043C\u0430\u0442\u0438\u043C\u0435" }, map: { unit: "\u0435\u043B\u0435\u043C\u0435\u043D\u0442\u0456\u0432", verb: "\u043C\u0430\u0442\u0438\u043C\u0435" } }, t10 = { regex: "\u0432\u0445\u0456\u0434\u043D\u0456 \u0434\u0430\u043D\u0456", email: "\u0430\u0434\u0440\u0435\u0441\u0430 \u0435\u043B\u0435\u043A\u0442\u0440\u043E\u043D\u043D\u043E\u0457 \u043F\u043E\u0448\u0442\u0438", url: "URL", emoji: "\u0435\u043C\u043E\u0434\u0437\u0456", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "\u0434\u0430\u0442\u0430 \u0442\u0430 \u0447\u0430\u0441 ISO", date: "\u0434\u0430\u0442\u0430 ISO", time: "\u0447\u0430\u0441 ISO", duration: "\u0442\u0440\u0438\u0432\u0430\u043B\u0456\u0441\u0442\u044C ISO", ipv4: "\u0430\u0434\u0440\u0435\u0441\u0430 IPv4", ipv6: "\u0430\u0434\u0440\u0435\u0441\u0430 IPv6", mac: "\u0430\u0434\u0440\u0435\u0441\u0430 MAC", cidrv4: "\u0434\u0456\u0430\u043F\u0430\u0437\u043E\u043D IPv4", cidrv6: "\u0434\u0456\u0430\u043F\u0430\u0437\u043E\u043D IPv6", base64: "\u0440\u044F\u0434\u043E\u043A \u0443 \u043A\u043E\u0434\u0443\u0432\u0430\u043D\u043D\u0456 base64", base64url: "\u0440\u044F\u0434\u043E\u043A \u0443 \u043A\u043E\u0434\u0443\u0432\u0430\u043D\u043D\u0456 base64url", json_string: "\u0440\u044F\u0434\u043E\u043A JSON", e164: "\u043D\u043E\u043C\u0435\u0440 E.164", credit_card: "\u043D\u043E\u043C\u0435\u0440 \u043A\u0440\u0435\u0434\u0438\u0442\u043D\u043E\u0457 \u043A\u0430\u0440\u0442\u043A\u0438", currency_code: "\u043A\u043E\u0434 \u0432\u0430\u043B\u044E\u0442\u0438", iban: "IBAN", jwt: "JWT", template_literal: "\u0432\u0445\u0456\u0434\u043D\u0456 \u0434\u0430\u043D\u0456" }, i10 = { nan: "NaN", number: "\u0447\u0438\u0441\u043B\u043E", array: "\u043C\u0430\u0441\u0438\u0432" }, (r10) => {
      switch (r10.code) {
        case "invalid_type": {
          let e11 = i10[r10.expected] ?? r10.expected, t11 = eg(r10.input), n10 = i10[t11] ?? t11;
          if (/^[A-Z]/.test(r10.expected)) return `\u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0456 \u0432\u0445\u0456\u0434\u043D\u0456 \u0434\u0430\u043D\u0456: \u043E\u0447\u0456\u043A\u0443\u0454\u0442\u044C\u0441\u044F instanceof ${r10.expected}, \u043E\u0442\u0440\u0438\u043C\u0430\u043D\u043E ${n10}`;
          return `\u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0456 \u0432\u0445\u0456\u0434\u043D\u0456 \u0434\u0430\u043D\u0456: \u043E\u0447\u0456\u043A\u0443\u0454\u0442\u044C\u0441\u044F ${e11}, \u043E\u0442\u0440\u0438\u043C\u0430\u043D\u043E ${n10}`;
        }
        case "invalid_value":
          if (1 === r10.values.length) return `\u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0456 \u0432\u0445\u0456\u0434\u043D\u0456 \u0434\u0430\u043D\u0456: \u043E\u0447\u0456\u043A\u0443\u0454\u0442\u044C\u0441\u044F ${K(r10.values[0])}`;
          return `\u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0430 \u043E\u043F\u0446\u0456\u044F: \u043E\u0447\u0456\u043A\u0443\u0454\u0442\u044C\u0441\u044F \u043E\u0434\u043D\u0435 \u0437 ${d(r10.values, "|")}`;
        case "too_big": {
          let t11 = r10.inclusive ? "<=" : "<", i11 = e10[r10.origin] ?? null;
          if (i11) return `\u0417\u0430\u043D\u0430\u0434\u0442\u043E \u0432\u0435\u043B\u0438\u043A\u0435: \u043E\u0447\u0456\u043A\u0443\u0454\u0442\u044C\u0441\u044F, \u0449\u043E ${r10.origin ?? "\u0437\u043D\u0430\u0447\u0435\u043D\u043D\u044F"} ${i11.verb} ${t11}${r10.maximum.toString()} ${i11.unit ?? "\u0435\u043B\u0435\u043C\u0435\u043D\u0442\u0456\u0432"}`;
          return `\u0417\u0430\u043D\u0430\u0434\u0442\u043E \u0432\u0435\u043B\u0438\u043A\u0435: \u043E\u0447\u0456\u043A\u0443\u0454\u0442\u044C\u0441\u044F, \u0449\u043E ${r10.origin ?? "\u0437\u043D\u0430\u0447\u0435\u043D\u043D\u044F"} \u0431\u0443\u0434\u0435 ${t11}${r10.maximum.toString()}`;
        }
        case "too_small": {
          let t11 = r10.inclusive ? ">=" : ">", i11 = e10[r10.origin] ?? null;
          if (i11) return `\u0417\u0430\u043D\u0430\u0434\u0442\u043E \u043C\u0430\u043B\u0435: \u043E\u0447\u0456\u043A\u0443\u0454\u0442\u044C\u0441\u044F, \u0449\u043E ${r10.origin} ${i11.verb} ${t11}${r10.minimum.toString()} ${i11.unit}`;
          return `\u0417\u0430\u043D\u0430\u0434\u0442\u043E \u043C\u0430\u043B\u0435: \u043E\u0447\u0456\u043A\u0443\u0454\u0442\u044C\u0441\u044F, \u0449\u043E ${r10.origin} \u0431\u0443\u0434\u0435 ${t11}${r10.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === r10.format) return `\u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0438\u0439 \u0440\u044F\u0434\u043E\u043A: \u043F\u043E\u0432\u0438\u043D\u0435\u043D \u043F\u043E\u0447\u0438\u043D\u0430\u0442\u0438\u0441\u044F \u0437 "${r10.prefix}"`;
          if ("ends_with" === r10.format) return `\u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0438\u0439 \u0440\u044F\u0434\u043E\u043A: \u043F\u043E\u0432\u0438\u043D\u0435\u043D \u0437\u0430\u043A\u0456\u043D\u0447\u0443\u0432\u0430\u0442\u0438\u0441\u044F \u043D\u0430 "${r10.suffix}"`;
          if ("includes" === r10.format) return `\u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0438\u0439 \u0440\u044F\u0434\u043E\u043A: \u043F\u043E\u0432\u0438\u043D\u0435\u043D \u043C\u0456\u0441\u0442\u0438\u0442\u0438 "${r10.includes}"`;
          if ("regex" === r10.format) return `\u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0438\u0439 \u0440\u044F\u0434\u043E\u043A: \u043F\u043E\u0432\u0438\u043D\u0435\u043D \u0432\u0456\u0434\u043F\u043E\u0432\u0456\u0434\u0430\u0442\u0438 \u0448\u0430\u0431\u043B\u043E\u043D\u0443 ${r10.pattern}`;
          return `\u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0438\u0439 ${t10[r10.format] ?? r10.format}`;
        case "not_multiple_of":
          return `\u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0435 \u0447\u0438\u0441\u043B\u043E: \u043F\u043E\u0432\u0438\u043D\u043D\u043E \u0431\u0443\u0442\u0438 \u043A\u0440\u0430\u0442\u043D\u0438\u043C ${r10.divisor}`;
        case "unrecognized_keys":
          return `\u041D\u0435\u0440\u043E\u0437\u043F\u0456\u0437\u043D\u0430\u043D\u0438\u0439 \u043A\u043B\u044E\u0447${r10.keys.length > 1 ? "\u0456" : ""}: ${d(r10.keys, ", ")}`;
        case "invalid_key":
          return `\u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0438\u0439 \u043A\u043B\u044E\u0447 \u0443 ${r10.origin}`;
        case "invalid_union":
        default:
          return "\u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0456 \u0432\u0445\u0456\u0434\u043D\u0456 \u0434\u0430\u043D\u0456";
        case "invalid_element":
          return `\u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u043D\u044F \u0443 ${r10.origin}`;
      }
    }) };
  }
  e.s(["ar", 0, function() {
    let e10, t10, i10;
    return { localeError: (e10 = { string: { unit: "\u062D\u0631\u0641", verb: "\u0623\u0646 \u064A\u062D\u0648\u064A" }, file: { unit: "\u0628\u0627\u064A\u062A", verb: "\u0623\u0646 \u064A\u062D\u0648\u064A" }, array: { unit: "\u0639\u0646\u0635\u0631", verb: "\u0623\u0646 \u064A\u062D\u0648\u064A" }, set: { unit: "\u0639\u0646\u0635\u0631", verb: "\u0623\u0646 \u064A\u062D\u0648\u064A" }, map: { unit: "\u0639\u0646\u0635\u0631", verb: "\u0623\u0646 \u064A\u062D\u0648\u064A" } }, t10 = { regex: "\u0645\u062F\u062E\u0644", email: "\u0628\u0631\u064A\u062F \u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A", url: "\u0631\u0627\u0628\u0637", emoji: "\u0625\u064A\u0645\u0648\u062C\u064A", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "\u062A\u0627\u0631\u064A\u062E \u0648\u0648\u0642\u062A \u0628\u0645\u0639\u064A\u0627\u0631 ISO", date: "\u062A\u0627\u0631\u064A\u062E \u0628\u0645\u0639\u064A\u0627\u0631 ISO", time: "\u0648\u0642\u062A \u0628\u0645\u0639\u064A\u0627\u0631 ISO", duration: "\u0645\u062F\u0629 \u0628\u0645\u0639\u064A\u0627\u0631 ISO", ipv4: "\u0639\u0646\u0648\u0627\u0646 IPv4", ipv6: "\u0639\u0646\u0648\u0627\u0646 IPv6", mac: "\u0639\u0646\u0648\u0627\u0646 MAC", cidrv4: "\u0645\u062F\u0649 \u0639\u0646\u0627\u0648\u064A\u0646 \u0628\u0635\u064A\u063A\u0629 IPv4", cidrv6: "\u0645\u062F\u0649 \u0639\u0646\u0627\u0648\u064A\u0646 \u0628\u0635\u064A\u063A\u0629 IPv6", base64: "\u0646\u064E\u0635 \u0628\u062A\u0631\u0645\u064A\u0632 base64-encoded", base64url: "\u0646\u064E\u0635 \u0628\u062A\u0631\u0645\u064A\u0632 base64url-encoded", json_string: "\u0646\u064E\u0635 \u0639\u0644\u0649 \u0647\u064A\u0626\u0629 JSON", e164: "\u0631\u0642\u0645 \u0647\u0627\u062A\u0641 \u0628\u0645\u0639\u064A\u0627\u0631 E.164", credit_card: "\u0631\u0642\u0645 \u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u0627\u0626\u062A\u0645\u0627\u0646", currency_code: "\u0631\u0645\u0632 \u0627\u0644\u0639\u0645\u0644\u0629", iban: "IBAN", jwt: "JWT", template_literal: "\u0645\u062F\u062E\u0644" }, i10 = { nan: "NaN" }, (r10) => {
      switch (r10.code) {
        case "invalid_type": {
          let e11 = i10[r10.expected] ?? r10.expected, t11 = eg(r10.input), n10 = i10[t11] ?? t11;
          if (/^[A-Z]/.test(r10.expected)) return `\u0645\u062F\u062E\u0644\u0627\u062A \u063A\u064A\u0631 \u0645\u0642\u0628\u0648\u0644\u0629: \u064A\u0641\u062A\u0631\u0636 \u0625\u062F\u062E\u0627\u0644 instanceof ${r10.expected}\u060C \u0648\u0644\u0643\u0646 \u062A\u0645 \u0625\u062F\u062E\u0627\u0644 ${n10}`;
          return `\u0645\u062F\u062E\u0644\u0627\u062A \u063A\u064A\u0631 \u0645\u0642\u0628\u0648\u0644\u0629: \u064A\u0641\u062A\u0631\u0636 \u0625\u062F\u062E\u0627\u0644 ${e11}\u060C \u0648\u0644\u0643\u0646 \u062A\u0645 \u0625\u062F\u062E\u0627\u0644 ${n10}`;
        }
        case "invalid_value":
          if (1 === r10.values.length) return `\u0645\u062F\u062E\u0644\u0627\u062A \u063A\u064A\u0631 \u0645\u0642\u0628\u0648\u0644\u0629: \u064A\u0641\u062A\u0631\u0636 \u0625\u062F\u062E\u0627\u0644 ${K(r10.values[0])}`;
          return `\u0627\u062E\u062A\u064A\u0627\u0631 \u063A\u064A\u0631 \u0645\u0642\u0628\u0648\u0644: \u064A\u062A\u0648\u0642\u0639 \u0627\u0646\u062A\u0642\u0627\u0621 \u0623\u062D\u062F \u0647\u0630\u0647 \u0627\u0644\u062E\u064A\u0627\u0631\u0627\u062A: ${d(r10.values, "|")}`;
        case "too_big": {
          let t11 = r10.inclusive ? "<=" : "<", i11 = e10[r10.origin] ?? null;
          if (i11) return ` \u0623\u0643\u0628\u0631 \u0645\u0646 \u0627\u0644\u0644\u0627\u0632\u0645: \u064A\u0641\u062A\u0631\u0636 \u0623\u0646 \u062A\u0643\u0648\u0646 ${r10.origin ?? "\u0627\u0644\u0642\u064A\u0645\u0629"} ${t11} ${r10.maximum.toString()} ${i11.unit ?? "\u0639\u0646\u0635\u0631"}`;
          return `\u0623\u0643\u0628\u0631 \u0645\u0646 \u0627\u0644\u0644\u0627\u0632\u0645: \u064A\u0641\u062A\u0631\u0636 \u0623\u0646 \u062A\u0643\u0648\u0646 ${r10.origin ?? "\u0627\u0644\u0642\u064A\u0645\u0629"} ${t11} ${r10.maximum.toString()}`;
        }
        case "too_small": {
          let t11 = r10.inclusive ? ">=" : ">", i11 = e10[r10.origin] ?? null;
          if (i11) return `\u0623\u0635\u063A\u0631 \u0645\u0646 \u0627\u0644\u0644\u0627\u0632\u0645: \u064A\u0641\u062A\u0631\u0636 \u0644\u0640 ${r10.origin} \u0623\u0646 \u064A\u0643\u0648\u0646 ${t11} ${r10.minimum.toString()} ${i11.unit}`;
          return `\u0623\u0635\u063A\u0631 \u0645\u0646 \u0627\u0644\u0644\u0627\u0632\u0645: \u064A\u0641\u062A\u0631\u0636 \u0644\u0640 ${r10.origin} \u0623\u0646 \u064A\u0643\u0648\u0646 ${t11} ${r10.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === r10.format) return `\u0646\u064E\u0635 \u063A\u064A\u0631 \u0645\u0642\u0628\u0648\u0644: \u064A\u062C\u0628 \u0623\u0646 \u064A\u0628\u062F\u0623 \u0628\u0640 "${r10.prefix}"`;
          if ("ends_with" === r10.format) return `\u0646\u064E\u0635 \u063A\u064A\u0631 \u0645\u0642\u0628\u0648\u0644: \u064A\u062C\u0628 \u0623\u0646 \u064A\u0646\u062A\u0647\u064A \u0628\u0640 "${r10.suffix}"`;
          if ("includes" === r10.format) return `\u0646\u064E\u0635 \u063A\u064A\u0631 \u0645\u0642\u0628\u0648\u0644: \u064A\u062C\u0628 \u0623\u0646 \u064A\u062A\u0636\u0645\u0651\u064E\u0646 "${r10.includes}"`;
          if ("regex" === r10.format) return `\u0646\u064E\u0635 \u063A\u064A\u0631 \u0645\u0642\u0628\u0648\u0644: \u064A\u062C\u0628 \u0623\u0646 \u064A\u0637\u0627\u0628\u0642 \u0627\u0644\u0646\u0645\u0637 ${r10.pattern}`;
          return `${t10[r10.format] ?? r10.format} \u063A\u064A\u0631 \u0645\u0642\u0628\u0648\u0644`;
        case "not_multiple_of":
          return `\u0631\u0642\u0645 \u063A\u064A\u0631 \u0645\u0642\u0628\u0648\u0644: \u064A\u062C\u0628 \u0623\u0646 \u064A\u0643\u0648\u0646 \u0645\u0646 \u0645\u0636\u0627\u0639\u0641\u0627\u062A ${r10.divisor}`;
        case "unrecognized_keys":
          return `\u0645\u0639\u0631\u0641${r10.keys.length > 1 ? "\u0627\u062A" : ""} \u063A\u0631\u064A\u0628${r10.keys.length > 1 ? "\u0629" : ""}: ${d(r10.keys, "\u060C ")}`;
        case "invalid_key":
          return `\u0645\u0639\u0631\u0641 \u063A\u064A\u0631 \u0645\u0642\u0628\u0648\u0644 \u0641\u064A ${r10.origin}`;
        case "invalid_union":
        default:
          return "\u0645\u062F\u062E\u0644 \u063A\u064A\u0631 \u0645\u0642\u0628\u0648\u0644";
        case "invalid_element":
          return `\u0645\u062F\u062E\u0644 \u063A\u064A\u0631 \u0645\u0642\u0628\u0648\u0644 \u0641\u064A ${r10.origin}`;
      }
    }) };
  }, "az", 0, function() {
    let e10, t10, i10;
    return { localeError: (e10 = { string: { unit: "simvol", verb: "olmal\u0131d\u0131r" }, file: { unit: "bayt", verb: "olmal\u0131d\u0131r" }, array: { unit: "element", verb: "olmal\u0131d\u0131r" }, set: { unit: "element", verb: "olmal\u0131d\u0131r" }, map: { unit: "element", verb: "olmal\u0131d\u0131r" } }, t10 = { regex: "input", email: "email address", url: "URL", emoji: "emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO datetime", date: "ISO date", time: "ISO time", duration: "ISO duration", ipv4: "IPv4 address", ipv6: "IPv6 address", mac: "MAC address", cidrv4: "IPv4 range", cidrv6: "IPv6 range", base64: "base64-encoded string", base64url: "base64url-encoded string", json_string: "JSON string", e164: "E.164 number", credit_card: "kredit kart\u0131 n\xF6mr\u0259si", currency_code: "valyuta kodu", iban: "IBAN", jwt: "JWT", template_literal: "input" }, i10 = { nan: "NaN" }, (r10) => {
      switch (r10.code) {
        case "invalid_type": {
          let e11 = i10[r10.expected] ?? r10.expected, t11 = eg(r10.input), n10 = i10[t11] ?? t11;
          if (/^[A-Z]/.test(r10.expected)) return `Yanl\u0131\u015F d\u0259y\u0259r: g\xF6zl\u0259nil\u0259n instanceof ${r10.expected}, daxil olan ${n10}`;
          return `Yanl\u0131\u015F d\u0259y\u0259r: g\xF6zl\u0259nil\u0259n ${e11}, daxil olan ${n10}`;
        }
        case "invalid_value":
          if (1 === r10.values.length) return `Yanl\u0131\u015F d\u0259y\u0259r: g\xF6zl\u0259nil\u0259n ${K(r10.values[0])}`;
          return `Yanl\u0131\u015F se\xE7im: a\u015Fa\u011F\u0131dak\u0131lardan biri olmal\u0131d\u0131r: ${d(r10.values, "|")}`;
        case "too_big": {
          let t11 = r10.inclusive ? "<=" : "<", i11 = e10[r10.origin] ?? null;
          if (i11) return `\xC7ox b\xF6y\xFCk: g\xF6zl\u0259nil\u0259n ${r10.origin ?? "d\u0259y\u0259r"} ${t11}${r10.maximum.toString()} ${i11.unit ?? "element"}`;
          return `\xC7ox b\xF6y\xFCk: g\xF6zl\u0259nil\u0259n ${r10.origin ?? "d\u0259y\u0259r"} ${t11}${r10.maximum.toString()}`;
        }
        case "too_small": {
          let t11 = r10.inclusive ? ">=" : ">", i11 = e10[r10.origin] ?? null;
          if (i11) return `\xC7ox ki\xE7ik: g\xF6zl\u0259nil\u0259n ${r10.origin} ${t11}${r10.minimum.toString()} ${i11.unit}`;
          return `\xC7ox ki\xE7ik: g\xF6zl\u0259nil\u0259n ${r10.origin} ${t11}${r10.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === r10.format) return `Yanl\u0131\u015F m\u0259tn: "${r10.prefix}" il\u0259 ba\u015Flamal\u0131d\u0131r`;
          if ("ends_with" === r10.format) return `Yanl\u0131\u015F m\u0259tn: "${r10.suffix}" il\u0259 bitm\u0259lidir`;
          if ("includes" === r10.format) return `Yanl\u0131\u015F m\u0259tn: "${r10.includes}" daxil olmal\u0131d\u0131r`;
          if ("regex" === r10.format) return `Yanl\u0131\u015F m\u0259tn: ${r10.pattern} \u015Fablonuna uy\u011Fun olmal\u0131d\u0131r`;
          return `Yanl\u0131\u015F ${t10[r10.format] ?? r10.format}`;
        case "not_multiple_of":
          return `Yanl\u0131\u015F \u0259d\u0259d: ${r10.divisor} il\u0259 b\xF6l\xFCn\u0259 bil\u0259n olmal\u0131d\u0131r`;
        case "unrecognized_keys":
          return `Tan\u0131nmayan a\xE7ar${r10.keys.length > 1 ? "lar" : ""}: ${d(r10.keys, ", ")}`;
        case "invalid_key":
          return `${r10.origin} daxilind\u0259 yanl\u0131\u015F a\xE7ar`;
        case "invalid_union":
        default:
          return "Yanl\u0131\u015F d\u0259y\u0259r";
        case "invalid_element":
          return `${r10.origin} daxilind\u0259 yanl\u0131\u015F d\u0259y\u0259r`;
      }
    }) };
  }, "be", 0, function() {
    let e10, t10, i10;
    return { localeError: (e10 = { string: { unit: { one: "\u0441\u0456\u043C\u0432\u0430\u043B", few: "\u0441\u0456\u043C\u0432\u0430\u043B\u044B", many: "\u0441\u0456\u043C\u0432\u0430\u043B\u0430\u045E" }, verb: "\u043C\u0435\u0446\u044C" }, array: { unit: { one: "\u044D\u043B\u0435\u043C\u0435\u043D\u0442", few: "\u044D\u043B\u0435\u043C\u0435\u043D\u0442\u044B", many: "\u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430\u045E" }, verb: "\u043C\u0435\u0446\u044C" }, set: { unit: { one: "\u044D\u043B\u0435\u043C\u0435\u043D\u0442", few: "\u044D\u043B\u0435\u043C\u0435\u043D\u0442\u044B", many: "\u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430\u045E" }, verb: "\u043C\u0435\u0446\u044C" }, map: { unit: { one: "\u044D\u043B\u0435\u043C\u0435\u043D\u0442", few: "\u044D\u043B\u0435\u043C\u0435\u043D\u0442\u044B", many: "\u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430\u045E" }, verb: "\u043C\u0435\u0446\u044C" }, file: { unit: { one: "\u0431\u0430\u0439\u0442", few: "\u0431\u0430\u0439\u0442\u044B", many: "\u0431\u0430\u0439\u0442\u0430\u045E" }, verb: "\u043C\u0435\u0446\u044C" } }, t10 = { regex: "\u0443\u0432\u043E\u0434", email: "email \u0430\u0434\u0440\u0430\u0441", url: "URL", emoji: "\u044D\u043C\u043E\u0434\u0437\u0456", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO \u0434\u0430\u0442\u0430 \u0456 \u0447\u0430\u0441", date: "ISO \u0434\u0430\u0442\u0430", time: "ISO \u0447\u0430\u0441", duration: "ISO \u043F\u0440\u0430\u0446\u044F\u0433\u043B\u0430\u0441\u0446\u044C", ipv4: "IPv4 \u0430\u0434\u0440\u0430\u0441", ipv6: "IPv6 \u0430\u0434\u0440\u0430\u0441", mac: "MAC \u0430\u0434\u0440\u0430\u0441", cidrv4: "IPv4 \u0434\u044B\u044F\u043F\u0430\u0437\u043E\u043D", cidrv6: "IPv6 \u0434\u044B\u044F\u043F\u0430\u0437\u043E\u043D", base64: "\u0440\u0430\u0434\u043E\u043A \u0443 \u0444\u0430\u0440\u043C\u0430\u0446\u0435 base64", base64url: "\u0440\u0430\u0434\u043E\u043A \u0443 \u0444\u0430\u0440\u043C\u0430\u0446\u0435 base64url", json_string: "JSON \u0440\u0430\u0434\u043E\u043A", e164: "\u043D\u0443\u043C\u0430\u0440 E.164", credit_card: "\u043D\u0443\u043C\u0430\u0440 \u043A\u0440\u044D\u0434\u044B\u0442\u043D\u0430\u0439 \u043A\u0430\u0440\u0442\u044B", currency_code: "\u043A\u043E\u0434 \u0432\u0430\u043B\u044E\u0442\u044B", iban: "IBAN", jwt: "JWT", template_literal: "\u0443\u0432\u043E\u0434" }, i10 = { nan: "NaN", number: "\u043B\u0456\u043A", array: "\u043C\u0430\u0441\u0456\u045E" }, (r10) => {
      switch (r10.code) {
        case "invalid_type": {
          let e11 = i10[r10.expected] ?? r10.expected, t11 = eg(r10.input), n10 = i10[t11] ?? t11;
          if (/^[A-Z]/.test(r10.expected)) return `\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u044B \u045E\u0432\u043E\u0434: \u0447\u0430\u043A\u0430\u045E\u0441\u044F instanceof ${r10.expected}, \u0430\u0442\u0440\u044B\u043C\u0430\u043D\u0430 ${n10}`;
          return `\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u044B \u045E\u0432\u043E\u0434: \u0447\u0430\u043A\u0430\u045E\u0441\u044F ${e11}, \u0430\u0442\u0440\u044B\u043C\u0430\u043D\u0430 ${n10}`;
        }
        case "invalid_value":
          if (1 === r10.values.length) return `\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u044B \u045E\u0432\u043E\u0434: \u0447\u0430\u043A\u0430\u043B\u0430\u0441\u044F ${K(r10.values[0])}`;
          return `\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u044B \u0432\u0430\u0440\u044B\u044F\u043D\u0442: \u0447\u0430\u043A\u0430\u045E\u0441\u044F \u0430\u0434\u0437\u0456\u043D \u0437 ${d(r10.values, "|")}`;
        case "too_big": {
          let t11 = r10.inclusive ? "<=" : "<", i11 = e10[r10.origin] ?? null;
          if (i11) {
            let e11 = n3(Number(r10.maximum), i11.unit.one, i11.unit.few, i11.unit.many);
            return `\u0417\u0430\u043D\u0430\u0434\u0442\u0430 \u0432\u044F\u043B\u0456\u043A\u0456: \u0447\u0430\u043A\u0430\u043B\u0430\u0441\u044F, \u0448\u0442\u043E ${r10.origin ?? "\u0437\u043D\u0430\u0447\u044D\u043D\u043D\u0435"} \u043F\u0430\u0432\u0456\u043D\u043D\u0430 ${i11.verb} ${t11}${r10.maximum.toString()} ${e11}`;
          }
          return `\u0417\u0430\u043D\u0430\u0434\u0442\u0430 \u0432\u044F\u043B\u0456\u043A\u0456: \u0447\u0430\u043A\u0430\u043B\u0430\u0441\u044F, \u0448\u0442\u043E ${r10.origin ?? "\u0437\u043D\u0430\u0447\u044D\u043D\u043D\u0435"} \u043F\u0430\u0432\u0456\u043D\u043D\u0430 \u0431\u044B\u0446\u044C ${t11}${r10.maximum.toString()}`;
        }
        case "too_small": {
          let t11 = r10.inclusive ? ">=" : ">", i11 = e10[r10.origin] ?? null;
          if (i11) {
            let e11 = n3(Number(r10.minimum), i11.unit.one, i11.unit.few, i11.unit.many);
            return `\u0417\u0430\u043D\u0430\u0434\u0442\u0430 \u043C\u0430\u043B\u044B: \u0447\u0430\u043A\u0430\u043B\u0430\u0441\u044F, \u0448\u0442\u043E ${r10.origin} \u043F\u0430\u0432\u0456\u043D\u043D\u0430 ${i11.verb} ${t11}${r10.minimum.toString()} ${e11}`;
          }
          return `\u0417\u0430\u043D\u0430\u0434\u0442\u0430 \u043C\u0430\u043B\u044B: \u0447\u0430\u043A\u0430\u043B\u0430\u0441\u044F, \u0448\u0442\u043E ${r10.origin} \u043F\u0430\u0432\u0456\u043D\u043D\u0430 \u0431\u044B\u0446\u044C ${t11}${r10.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === r10.format) return `\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u044B \u0440\u0430\u0434\u043E\u043A: \u043F\u0430\u0432\u0456\u043D\u0435\u043D \u043F\u0430\u0447\u044B\u043D\u0430\u0446\u0446\u0430 \u0437 "${r10.prefix}"`;
          if ("ends_with" === r10.format) return `\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u044B \u0440\u0430\u0434\u043E\u043A: \u043F\u0430\u0432\u0456\u043D\u0435\u043D \u0437\u0430\u043A\u0430\u043D\u0447\u0432\u0430\u0446\u0446\u0430 \u043D\u0430 "${r10.suffix}"`;
          if ("includes" === r10.format) return `\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u044B \u0440\u0430\u0434\u043E\u043A: \u043F\u0430\u0432\u0456\u043D\u0435\u043D \u0437\u043C\u044F\u0448\u0447\u0430\u0446\u044C "${r10.includes}"`;
          if ("regex" === r10.format) return `\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u044B \u0440\u0430\u0434\u043E\u043A: \u043F\u0430\u0432\u0456\u043D\u0435\u043D \u0430\u0434\u043F\u0430\u0432\u044F\u0434\u0430\u0446\u044C \u0448\u0430\u0431\u043B\u043E\u043D\u0443 ${r10.pattern}`;
          return `\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u044B ${t10[r10.format] ?? r10.format}`;
        case "not_multiple_of":
          return `\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u044B \u043B\u0456\u043A: \u043F\u0430\u0432\u0456\u043D\u0435\u043D \u0431\u044B\u0446\u044C \u043A\u0440\u0430\u0442\u043D\u044B\u043C ${r10.divisor}`;
        case "unrecognized_keys":
          return `\u041D\u0435\u0440\u0430\u0441\u043F\u0430\u0437\u043D\u0430\u043D\u044B ${r10.keys.length > 1 ? "\u043A\u043B\u044E\u0447\u044B" : "\u043A\u043B\u044E\u0447"}: ${d(r10.keys, ", ")}`;
        case "invalid_key":
          return `\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u044B \u043A\u043B\u044E\u0447 \u0443 ${r10.origin}`;
        case "invalid_union":
        default:
          return "\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u044B \u045E\u0432\u043E\u0434";
        case "invalid_element":
          return `\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u0430\u0435 \u0437\u043D\u0430\u0447\u044D\u043D\u043D\u0435 \u045E ${r10.origin}`;
      }
    }) };
  }, "bg", 0, function() {
    let e10, t10, i10;
    return { localeError: (e10 = { string: { unit: "\u0441\u0438\u043C\u0432\u043E\u043B\u0430", verb: "\u0434\u0430 \u0441\u044A\u0434\u044A\u0440\u0436\u0430" }, file: { unit: "\u0431\u0430\u0439\u0442\u0430", verb: "\u0434\u0430 \u0441\u044A\u0434\u044A\u0440\u0436\u0430" }, array: { unit: "\u0435\u043B\u0435\u043C\u0435\u043D\u0442\u0430", verb: "\u0434\u0430 \u0441\u044A\u0434\u044A\u0440\u0436\u0430" }, set: { unit: "\u0435\u043B\u0435\u043C\u0435\u043D\u0442\u0430", verb: "\u0434\u0430 \u0441\u044A\u0434\u044A\u0440\u0436\u0430" }, map: { unit: "\u0435\u043B\u0435\u043C\u0435\u043D\u0442\u0430", verb: "\u0434\u0430 \u0441\u044A\u0434\u044A\u0440\u0436\u0430" } }, t10 = { regex: "\u0432\u0445\u043E\u0434", email: "\u0438\u043C\u0435\u0439\u043B \u0430\u0434\u0440\u0435\u0441", url: "URL", emoji: "\u0435\u043C\u043E\u0434\u0436\u0438", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO \u0432\u0440\u0435\u043C\u0435", date: "ISO \u0434\u0430\u0442\u0430", time: "ISO \u0432\u0440\u0435\u043C\u0435", duration: "ISO \u043F\u0440\u043E\u0434\u044A\u043B\u0436\u0438\u0442\u0435\u043B\u043D\u043E\u0441\u0442", ipv4: "IPv4 \u0430\u0434\u0440\u0435\u0441", ipv6: "IPv6 \u0430\u0434\u0440\u0435\u0441", mac: "MAC \u0430\u0434\u0440\u0435\u0441", cidrv4: "IPv4 \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D", cidrv6: "IPv6 \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D", base64: "base64-\u043A\u043E\u0434\u0438\u0440\u0430\u043D \u043D\u0438\u0437", base64url: "base64url-\u043A\u043E\u0434\u0438\u0440\u0430\u043D \u043D\u0438\u0437", json_string: "JSON \u043D\u0438\u0437", e164: "E.164 \u043D\u043E\u043C\u0435\u0440", credit_card: "\u043D\u043E\u043C\u0435\u0440 \u043D\u0430 \u043A\u0440\u0435\u0434\u0438\u0442\u043D\u0430 \u043A\u0430\u0440\u0442\u0430", currency_code: "\u043A\u043E\u0434 \u043D\u0430 \u0432\u0430\u043B\u0443\u0442\u0430", iban: "IBAN", jwt: "JWT", template_literal: "\u0432\u0445\u043E\u0434" }, i10 = { nan: "NaN", number: "\u0447\u0438\u0441\u043B\u043E", array: "\u043C\u0430\u0441\u0438\u0432" }, (r10) => {
      switch (r10.code) {
        case "invalid_type": {
          let e11 = i10[r10.expected] ?? r10.expected, t11 = eg(r10.input), n10 = i10[t11] ?? t11;
          if (/^[A-Z]/.test(r10.expected)) return `\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u0435\u043D \u0432\u0445\u043E\u0434: \u043E\u0447\u0430\u043A\u0432\u0430\u043D instanceof ${r10.expected}, \u043F\u043E\u043B\u0443\u0447\u0435\u043D ${n10}`;
          return `\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u0435\u043D \u0432\u0445\u043E\u0434: \u043E\u0447\u0430\u043A\u0432\u0430\u043D ${e11}, \u043F\u043E\u043B\u0443\u0447\u0435\u043D ${n10}`;
        }
        case "invalid_value":
          if (1 === r10.values.length) return `\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u0435\u043D \u0432\u0445\u043E\u0434: \u043E\u0447\u0430\u043A\u0432\u0430\u043D ${K(r10.values[0])}`;
          return `\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u043D\u0430 \u043E\u043F\u0446\u0438\u044F: \u043E\u0447\u0430\u043A\u0432\u0430\u043D\u043E \u0435\u0434\u043D\u043E \u043E\u0442 ${d(r10.values, "|")}`;
        case "too_big": {
          let t11 = r10.inclusive ? "<=" : "<", i11 = e10[r10.origin] ?? null;
          if (i11) return `\u0422\u0432\u044A\u0440\u0434\u0435 \u0433\u043E\u043B\u044F\u043C\u043E: \u043E\u0447\u0430\u043A\u0432\u0430 \u0441\u0435 ${r10.origin ?? "\u0441\u0442\u043E\u0439\u043D\u043E\u0441\u0442"} \u0434\u0430 \u0441\u044A\u0434\u044A\u0440\u0436\u0430 ${t11}${r10.maximum.toString()} ${i11.unit ?? "\u0435\u043B\u0435\u043C\u0435\u043D\u0442\u0430"}`;
          return `\u0422\u0432\u044A\u0440\u0434\u0435 \u0433\u043E\u043B\u044F\u043C\u043E: \u043E\u0447\u0430\u043A\u0432\u0430 \u0441\u0435 ${r10.origin ?? "\u0441\u0442\u043E\u0439\u043D\u043E\u0441\u0442"} \u0434\u0430 \u0431\u044A\u0434\u0435 ${t11}${r10.maximum.toString()}`;
        }
        case "too_small": {
          let t11 = r10.inclusive ? ">=" : ">", i11 = e10[r10.origin] ?? null;
          if (i11) return `\u0422\u0432\u044A\u0440\u0434\u0435 \u043C\u0430\u043B\u043A\u043E: \u043E\u0447\u0430\u043A\u0432\u0430 \u0441\u0435 ${r10.origin} \u0434\u0430 \u0441\u044A\u0434\u044A\u0440\u0436\u0430 ${t11}${r10.minimum.toString()} ${i11.unit}`;
          return `\u0422\u0432\u044A\u0440\u0434\u0435 \u043C\u0430\u043B\u043A\u043E: \u043E\u0447\u0430\u043A\u0432\u0430 \u0441\u0435 ${r10.origin} \u0434\u0430 \u0431\u044A\u0434\u0435 ${t11}${r10.minimum.toString()}`;
        }
        case "invalid_format": {
          if ("starts_with" === r10.format) return `\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u0435\u043D \u043D\u0438\u0437: \u0442\u0440\u044F\u0431\u0432\u0430 \u0434\u0430 \u0437\u0430\u043F\u043E\u0447\u0432\u0430 \u0441 "${r10.prefix}"`;
          if ("ends_with" === r10.format) return `\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u0435\u043D \u043D\u0438\u0437: \u0442\u0440\u044F\u0431\u0432\u0430 \u0434\u0430 \u0437\u0430\u0432\u044A\u0440\u0448\u0432\u0430 \u0441 "${r10.suffix}"`;
          if ("includes" === r10.format) return `\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u0435\u043D \u043D\u0438\u0437: \u0442\u0440\u044F\u0431\u0432\u0430 \u0434\u0430 \u0432\u043A\u043B\u044E\u0447\u0432\u0430 "${r10.includes}"`;
          if ("regex" === r10.format) return `\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u0435\u043D \u043D\u0438\u0437: \u0442\u0440\u044F\u0431\u0432\u0430 \u0434\u0430 \u0441\u044A\u0432\u043F\u0430\u0434\u0430 \u0441 ${r10.pattern}`;
          let e11 = "\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u0435\u043D";
          return "emoji" === r10.format && (e11 = "\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u043D\u043E"), "datetime" === r10.format && (e11 = "\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u043D\u043E"), "date" === r10.format && (e11 = "\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u043D\u0430"), "time" === r10.format && (e11 = "\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u043D\u043E"), "duration" === r10.format && (e11 = "\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u043D\u0430"), `${e11} ${t10[r10.format] ?? r10.format}`;
        }
        case "not_multiple_of":
          return `\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u043D\u043E \u0447\u0438\u0441\u043B\u043E: \u0442\u0440\u044F\u0431\u0432\u0430 \u0434\u0430 \u0431\u044A\u0434\u0435 \u043A\u0440\u0430\u0442\u043D\u043E \u043D\u0430 ${r10.divisor}`;
        case "unrecognized_keys":
          return `\u041D\u0435\u0440\u0430\u0437\u043F\u043E\u0437\u043D\u0430\u0442${r10.keys.length > 1 ? "\u0438" : ""} \u043A\u043B\u044E\u0447${r10.keys.length > 1 ? "\u043E\u0432\u0435" : ""}: ${d(r10.keys, ", ")}`;
        case "invalid_key":
          return `\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u0435\u043D \u043A\u043B\u044E\u0447 \u0432 ${r10.origin}`;
        case "invalid_union":
        default:
          return "\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u0435\u043D \u0432\u0445\u043E\u0434";
        case "invalid_element":
          return `\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u043D\u0430 \u0441\u0442\u043E\u0439\u043D\u043E\u0441\u0442 \u0432 ${r10.origin}`;
      }
    }) };
  }, "bn", 0, function() {
    let e10, t10, i10;
    return { localeError: (e10 = { string: { unit: "\u0985\u0995\u09CD\u09B7\u09B0", verb: "\u09A5\u09BE\u0995\u09A4\u09C7 \u09B9\u09AC\u09C7" }, file: { unit: "\u09AC\u09BE\u0987\u099F", verb: "\u09A5\u09BE\u0995\u09A4\u09C7 \u09B9\u09AC\u09C7" }, array: { unit: "\u0986\u0987\u099F\u09C7\u09AE", verb: "\u09A5\u09BE\u0995\u09A4\u09C7 \u09B9\u09AC\u09C7" }, set: { unit: "\u0986\u0987\u099F\u09C7\u09AE", verb: "\u09A5\u09BE\u0995\u09A4\u09C7 \u09B9\u09AC\u09C7" }, map: { unit: "\u098F\u09A8\u09CD\u099F\u09CD\u09B0\u09BF", verb: "\u09A5\u09BE\u0995\u09A4\u09C7 \u09B9\u09AC\u09C7" } }, t10 = { regex: "\u0987\u09A8\u09AA\u09C1\u099F", email: "\u0987\u09AE\u09C7\u0987\u09B2 \u09A0\u09BF\u0995\u09BE\u09A8\u09BE", url: "URL", emoji: "\u0987\u09AE\u09CB\u099C\u09BF", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO \u09A4\u09BE\u09B0\u09BF\u0996 \u0993 \u09B8\u09AE\u09AF\u09BC", date: "ISO \u09A4\u09BE\u09B0\u09BF\u0996", time: "ISO \u09B8\u09AE\u09AF\u09BC", duration: "ISO \u09B8\u09AE\u09AF\u09BC\u0995\u09BE\u09B2", ipv4: "IPv4 \u09A0\u09BF\u0995\u09BE\u09A8\u09BE", ipv6: "IPv6 \u09A0\u09BF\u0995\u09BE\u09A8\u09BE", mac: "MAC \u09A0\u09BF\u0995\u09BE\u09A8\u09BE", cidrv4: "IPv4 \u09B0\u09C7\u099E\u09CD\u099C", cidrv6: "IPv6 \u09B0\u09C7\u099E\u09CD\u099C", base64: "base64-\u098F\u09A8\u0995\u09CB\u09A1\u09C7\u09A1 \u09B8\u09CD\u099F\u09CD\u09B0\u09BF\u0982", base64url: "base64url-\u098F\u09A8\u0995\u09CB\u09A1\u09C7\u09A1 \u09B8\u09CD\u099F\u09CD\u09B0\u09BF\u0982", json_string: "JSON \u09B8\u09CD\u099F\u09CD\u09B0\u09BF\u0982", e164: "E.164 \u09A8\u09AE\u09CD\u09AC\u09B0", credit_card: "\u0995\u09CD\u09B0\u09C7\u09A1\u09BF\u099F \u0995\u09BE\u09B0\u09CD\u09A1 \u09A8\u09AE\u09CD\u09AC\u09B0", currency_code: "\u09AE\u09C1\u09A6\u09CD\u09B0\u09BE \u0995\u09CB\u09A1", iban: "IBAN", jwt: "JWT", template_literal: "\u0987\u09A8\u09AA\u09C1\u099F" }, i10 = { nan: "NaN" }, (r10) => {
      switch (r10.code) {
        case "invalid_type": {
          let e11 = i10[r10.expected] ?? r10.expected, t11 = eg(r10.input), n10 = i10[t11] ?? t11;
          return `\u0985\u09AC\u09C8\u09A7 \u0987\u09A8\u09AA\u09C1\u099F: \u09AA\u09CD\u09B0\u09A4\u09CD\u09AF\u09BE\u09B6\u09BF\u09A4 ${e11}, \u09AA\u09CD\u09B0\u09BE\u09AA\u09CD\u09A4 ${n10}`;
        }
        case "invalid_value":
          if (1 === r10.values.length) return `\u0985\u09AC\u09C8\u09A7 \u0987\u09A8\u09AA\u09C1\u099F: \u09AA\u09CD\u09B0\u09A4\u09CD\u09AF\u09BE\u09B6\u09BF\u09A4 ${K(r10.values[0])}`;
          return `\u0985\u09AC\u09C8\u09A7 \u0985\u09AA\u09B6\u09A8: ${d(r10.values, " | ")} \u098F\u09B0 \u09AE\u09A7\u09CD\u09AF\u09C7 \u098F\u0995\u099F\u09BF \u09AA\u09CD\u09B0\u09A4\u09CD\u09AF\u09BE\u09B6\u09BF\u09A4`;
        case "too_big": {
          let t11 = r10.inclusive ? "<=" : "<", i11 = e10[r10.origin] ?? null;
          if (i11) return `\u0985\u09A8\u09C7\u0995 \u09AC\u09A1\u09BC: ${r10.origin ?? "\u09AE\u09BE\u09A8"} ${t11}${r10.maximum.toString()} ${i11.unit ?? "\u098F\u09B2\u09BF\u09AE\u09C7\u09A8\u09CD\u099F"} \u09B9\u09A4\u09C7 \u09B9\u09AC\u09C7`;
          return `\u0985\u09A8\u09C7\u0995 \u09AC\u09A1\u09BC: ${r10.origin ?? "\u09AE\u09BE\u09A8"} ${t11}${r10.maximum.toString()} \u09B9\u09A4\u09C7 \u09B9\u09AC\u09C7`;
        }
        case "too_small": {
          let t11 = r10.inclusive ? ">=" : ">", i11 = e10[r10.origin] ?? null;
          if (i11) return `\u0985\u09A8\u09C7\u0995 \u099B\u09CB\u099F: ${r10.origin} ${t11}${r10.minimum.toString()} ${i11.unit} \u09B9\u09A4\u09C7 \u09B9\u09AC\u09C7`;
          return `\u0985\u09A8\u09C7\u0995 \u099B\u09CB\u099F: ${r10.origin} ${t11}${r10.minimum.toString()} \u09B9\u09A4\u09C7 \u09B9\u09AC\u09C7`;
        }
        case "invalid_format":
          if ("starts_with" === r10.format) return `\u0985\u09AC\u09C8\u09A7 \u09B8\u09CD\u099F\u09CD\u09B0\u09BF\u0982: "${r10.prefix}" \u09A6\u09BF\u09AF\u09BC\u09C7 \u09B6\u09C1\u09B0\u09C1 \u09B9\u09A4\u09C7 \u09B9\u09AC\u09C7`;
          if ("ends_with" === r10.format) return `\u0985\u09AC\u09C8\u09A7 \u09B8\u09CD\u099F\u09CD\u09B0\u09BF\u0982: "${r10.suffix}" \u09A6\u09BF\u09AF\u09BC\u09C7 \u09B6\u09C7\u09B7 \u09B9\u09A4\u09C7 \u09B9\u09AC\u09C7`;
          if ("includes" === r10.format) return `\u0985\u09AC\u09C8\u09A7 \u09B8\u09CD\u099F\u09CD\u09B0\u09BF\u0982: "${r10.includes}" \u0985\u09A8\u09CD\u09A4\u09B0\u09CD\u09AD\u09C1\u0995\u09CD\u09A4 \u09A5\u09BE\u0995\u09A4\u09C7 \u09B9\u09AC\u09C7`;
          if ("regex" === r10.format) return `\u0985\u09AC\u09C8\u09A7 \u09B8\u09CD\u099F\u09CD\u09B0\u09BF\u0982: ${r10.pattern} \u09AA\u09CD\u09AF\u09BE\u099F\u09BE\u09B0\u09CD\u09A8 \u09AE\u09BF\u09B2\u09A4\u09C7 \u09B9\u09AC\u09C7`;
          return `\u0985\u09AC\u09C8\u09A7 ${t10[r10.format] ?? r10.format}`;
        case "not_multiple_of":
          return `\u0985\u09AC\u09C8\u09A7 \u09A8\u09AE\u09CD\u09AC\u09B0: ${r10.divisor} \u098F\u09B0 \u0997\u09C1\u09A3\u09BF\u09A4\u0995 \u09B9\u09A4\u09C7 \u09B9\u09AC\u09C7`;
        case "unrecognized_keys":
          return `\u0985\u099A\u09C7\u09A8\u09BE \u0995\u09C0${r10.keys.length > 1 ? "\u0997\u09C1\u09B2\u09CB" : ""}: ${d(r10.keys, ", ")}`;
        case "invalid_key":
          return `${r10.origin} \u098F \u0985\u09AC\u09C8\u09A7 \u0995\u09C0`;
        case "invalid_union":
          if (r10.options && Array.isArray(r10.options) && r10.options.length > 0) {
            let e11 = r10.options.map((e12) => `'${e12}'`).join(" | ");
            return `\u0985\u09AC\u09C8\u09A7 \u09A1\u09BF\u09B8\u0995\u09CD\u09B0\u09BF\u09AE\u09BF\u09A8\u09C7\u099F\u09B0 \u09AE\u09BE\u09A8\u0964 \u09AA\u09CD\u09B0\u09A4\u09CD\u09AF\u09BE\u09B6\u09BF\u09A4 ${e11}`;
          }
          return "\u0985\u09AC\u09C8\u09A7 \u0987\u09A8\u09AA\u09C1\u099F";
        case "invalid_element":
          return `${r10.origin} \u098F \u0985\u09AC\u09C8\u09A7 \u09AE\u09BE\u09A8`;
        default:
          return "\u0985\u09AC\u09C8\u09A7 \u0987\u09A8\u09AA\u09C1\u099F";
      }
    }) };
  }, "ca", 0, function() {
    let e10, t10, i10;
    return { localeError: (e10 = { string: { unit: "car\xE0cters", verb: "contenir" }, file: { unit: "bytes", verb: "contenir" }, array: { unit: "elements", verb: "contenir" }, set: { unit: "elements", verb: "contenir" }, map: { unit: "elements", verb: "contenir" } }, t10 = { regex: "entrada", email: "adre\xE7a electr\xF2nica", url: "URL", emoji: "emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "data i hora ISO", date: "data ISO", time: "hora ISO", duration: "durada ISO", ipv4: "adre\xE7a IPv4", ipv6: "adre\xE7a IPv6", mac: "adre\xE7a MAC", cidrv4: "rang IPv4", cidrv6: "rang IPv6", base64: "cadena codificada en base64", base64url: "cadena codificada en base64url", json_string: "cadena JSON", e164: "n\xFAmero E.164", credit_card: "n\xFAmero de targeta de cr\xE8dit", currency_code: "codi de moneda", iban: "IBAN", jwt: "JWT", template_literal: "entrada" }, i10 = { nan: "NaN" }, (r10) => {
      switch (r10.code) {
        case "invalid_type": {
          let e11 = i10[r10.expected] ?? r10.expected, t11 = eg(r10.input), n10 = i10[t11] ?? t11;
          if (/^[A-Z]/.test(r10.expected)) return `Tipus inv\xE0lid: s'esperava instanceof ${r10.expected}, s'ha rebut ${n10}`;
          return `Tipus inv\xE0lid: s'esperava ${e11}, s'ha rebut ${n10}`;
        }
        case "invalid_value":
          if (1 === r10.values.length) return `Valor inv\xE0lid: s'esperava ${K(r10.values[0])}`;
          return `Opci\xF3 inv\xE0lida: s'esperava una de ${d(r10.values, " o ")}`;
        case "too_big": {
          let t11 = r10.inclusive ? "com a m\xE0xim" : "menys de", i11 = e10[r10.origin] ?? null;
          if (i11) return `Massa gran: s'esperava que ${r10.origin ?? "el valor"} contingu\xE9s ${t11} ${r10.maximum.toString()} ${i11.unit ?? "elements"}`;
          return `Massa gran: s'esperava que ${r10.origin ?? "el valor"} fos ${t11} ${r10.maximum.toString()}`;
        }
        case "too_small": {
          let t11 = r10.inclusive ? "com a m\xEDnim" : "m\xE9s de", i11 = e10[r10.origin] ?? null;
          if (i11) return `Massa petit: s'esperava que ${r10.origin} contingu\xE9s ${t11} ${r10.minimum.toString()} ${i11.unit}`;
          return `Massa petit: s'esperava que ${r10.origin} fos ${t11} ${r10.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === r10.format) return `Format inv\xE0lid: ha de comen\xE7ar amb "${r10.prefix}"`;
          if ("ends_with" === r10.format) return `Format inv\xE0lid: ha d'acabar amb "${r10.suffix}"`;
          if ("includes" === r10.format) return `Format inv\xE0lid: ha d'incloure "${r10.includes}"`;
          if ("regex" === r10.format) return `Format inv\xE0lid: ha de coincidir amb el patr\xF3 ${r10.pattern}`;
          return `Format inv\xE0lid per a ${t10[r10.format] ?? r10.format}`;
        case "not_multiple_of":
          return `N\xFAmero inv\xE0lid: ha de ser m\xFAltiple de ${r10.divisor}`;
        case "unrecognized_keys":
          return `Clau${r10.keys.length > 1 ? "s" : ""} no reconeguda${r10.keys.length > 1 ? "s" : ""}: ${d(r10.keys, ", ")}`;
        case "invalid_key":
          return `Clau inv\xE0lida a ${r10.origin}`;
        case "invalid_union":
        default:
          return "Entrada inv\xE0lida";
        case "invalid_element":
          return `Element inv\xE0lid a ${r10.origin}`;
      }
    }) };
  }, "ckb", 0, function() {
    let e10, t10, i10;
    return { localeError: (e10 = { string: { unit: "\u067E\u06CC\u062A", verb: "\u0628\u06CE\u062A" }, file: { unit: "\u0628\u0627\u06CC\u062A", verb: "\u0628\u06CE\u062A" }, array: { unit: "\u062F\u0627\u0646\u06D5", verb: "\u0628\u06CE\u062A" }, set: { unit: "\u062F\u0627\u0646\u06D5", verb: "\u0628\u06CE\u062A" }, map: { unit: "\u062F\u0627\u0646\u06D5", verb: "\u0628\u06CE\u062A" } }, t10 = { regex: "regex", email: "\u0626\u06CC\u0645\u06D5\u06CC\u06B5", url: "\u0628\u06D5\u0633\u062A\u06D5\u0631 (URL)", emoji: "\u0626\u06CC\u0645\u06C6\u062C\u06CC", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "\u0695\u06CE\u06A9\u06D5\u0648\u062A \u0648 \u06A9\u0627\u062A", date: "\u0695\u06CE\u06A9\u06D5\u0648\u062A", time: "\u06A9\u0627\u062A", duration: "\u0645\u0627\u0648\u06D5", ipv4: "\u0646\u0627\u0648\u0646\u06CC\u0634\u0627\u0646\u06CC IPv4", ipv6: "\u0646\u0627\u0648\u0646\u06CC\u0634\u0627\u0646\u06CC IPv6", mac: "\u0646\u0627\u0648\u0646\u06CC\u0634\u0627\u0646\u06CC MAC", cidrv4: "\u0645\u06D5\u0648\u062F\u0627\u06CC IPv4", cidrv6: "\u0645\u06D5\u0648\u062F\u0627\u06CC IPv6", base64: "\u062F\u06D5\u0642\u06CC base64", base64url: "\u062F\u06D5\u0642\u06CC base64url", json_string: "\u062F\u06D5\u0642\u06CC JSON", e164: "\u0698\u0645\u0627\u0631\u06D5\u06CC E.164", credit_card: "\u0698\u0645\u0627\u0631\u06D5\u06CC \u06A9\u0627\u0631\u062A\u06CC \u06A9\u0631\u06CE\u062F\u06CC\u062A", currency_code: "\u06A9\u06C6\u062F\u06CC \u062F\u0631\u0627\u0648", iban: "IBAN", jwt: "JWT", template_literal: "\u062A\u06CE\u06A9\u0631\u062F\u06D5" }, i10 = { nan: "NaN", string: "\u0646\u0648\u0648\u0633\u06CC\u0646", number: "\u0698\u0645\u0627\u0631\u06D5", boolean: "boolean", array: "array", object: "object", date: "\u0695\u06CE\u06A9\u06D5\u0648\u062A", integer: "\u0698\u0645\u0627\u0631\u06D5", float: "\u0698\u0645\u0627\u0631\u06D5", null: "null", undefined: "undefined", function: "function", symbol: "symbol", unknown: "unknown", promise: "promise", void: "void", never: "never", map: "map", set: "set" }, (r10) => {
      switch (r10.code) {
        case "invalid_type": {
          let e11 = i10[r10.expected] ?? r10.expected, t11 = eg(r10.input), n10 = i10[t11] ?? t11, a10 = ["\u0627", "\u0648", "\u06C6", "\u0648\u0648", "\u06D5", "\u06CC", "\u06CE"].some((e12) => n10.endsWith(e12)) ? "\u06CC\u06D5" : "\u06D5", o10 = /^[a-zA-Z]+$/.test(n10);
          if ("null" === t11 || "undefined" === t11) return "\u062F\u0627\u0648\u0627\u06A9\u0631\u0627\u0648\u06D5";
          return `\u0686\u0627\u0648\u06D5\u0695\u0648\u0627\u0646\u06A9\u0631\u0627\u0648\u06D5 ${e11} \u0628\u06CE\u062A\u060C \u0628\u06D5\u06B5\u0627\u0645 ${n10}${o10 ? "" : a10}`;
        }
        case "invalid_value":
          if (1 === r10.values.length) return `\u0628\u06D5\u0647\u0627\u06A9\u06D5 \u0646\u0627\u062F\u0631\u0648\u0648\u0633\u062A\u06D5: \u0686\u0627\u0648\u06D5\u0695\u0648\u0627\u0646\u06A9\u0631\u0627\u0648\u06D5 ${K(r10.values[0])} \u0628\u06CE\u062A`;
          return `\u0647\u06D5\u06B5\u0628\u0698\u0627\u0631\u062F\u06D5\u06CC \u0646\u0627\u062F\u0631\u0648\u0633\u062A: \u0686\u0627\u0648\u06D5\u0695\u0648\u0627\u0646\u06A9\u0631\u0627\u0648\u06D5 \u06CC\u06D5\u06A9\u06CE\u06A9 \u0628\u06CE\u062A \u0644\u06D5 ${d(r10.values, "|")}`;
        case "too_big": {
          let t11 = e10[r10.origin] ?? null;
          if (t11) return `\u067E\u06CE\u0648\u06CC\u0633\u062A\u06D5 \u0628\u06D5 \u0644\u0627\u06CC\u06D5\u0646\u06CC \u0632\u06C6\u0631\u06D5\u0648\u06D5 ${r10.maximum.toString()} ${t11.unit} ${t11.verb}`;
          return `\u067E\u06CE\u0648\u06CC\u0633\u062A\u06D5 \u0628\u06D5 \u0644\u0627\u06CC\u06D5\u0646\u06CC \u0632\u06C6\u0631\u06D5\u0648\u06D5 ${r10.maximum.toString()} \u0628\u06CE\u062A`;
        }
        case "too_small": {
          let t11 = e10[r10.origin] ?? null;
          if (t11) return `\u067E\u06CE\u0648\u06CC\u0633\u062A\u06D5 \u0628\u06D5 \u0644\u0627\u06CC\u06D5\u0646\u06CC \u06A9\u06D5\u0645\u06D5\u0648\u06D5 ${r10.minimum.toString()} ${t11.unit} ${t11.verb}`;
          return `\u067E\u06CE\u0648\u06CC\u0633\u062A\u06D5 \u0628\u06D5 \u0644\u0627\u06CC\u06D5\u0646\u06CC \u06A9\u06D5\u0645\u06D5\u0648\u06D5 ${r10.minimum.toString()} \u0628\u06CE\u062A`;
        }
        case "invalid_format":
          if ("starts_with" === r10.format) return `\u062F\u06D5\u0642\u06CC \u0646\u0627\u062F\u0631\u0648\u0633\u062A: \u067E\u06CE\u0648\u06CC\u0633\u062A\u06D5 \u062F\u06D5\u0633\u062A\u067E\u06CE\u0628\u06A9\u0627\u062A \u0628\u06D5 "${r10.prefix}"`;
          if ("ends_with" === r10.format) return `\u062F\u06D5\u0642\u06CC \u0646\u0627\u062F\u0631\u0648\u0633\u062A: \u067E\u06CE\u0648\u06CC\u0633\u062A\u06D5 \u06A9\u06C6\u062A\u0627\u06CC\u06CC\u0628\u06CE\u062A \u0628\u06D5 "${r10.suffix}"`;
          if ("includes" === r10.format) return `\u062F\u06D5\u0642\u06CC \u0646\u0627\u062F\u0631\u0648\u0633\u062A: \u067E\u06CE\u0648\u06CC\u0633\u062A\u06D5 "${r10.includes}" \u0644\u06D5\u062E\u06C6\u0628\u06AF\u0631\u06CE\u062A`;
          if ("regex" === r10.format) return `\u062F\u06D5\u0642\u06CC \u0646\u0627\u062F\u0631\u0648\u0633\u062A: \u067E\u06CE\u0648\u06CC\u0633\u062A\u06D5 \u0644\u06D5\u06AF\u06D5\u06B5 \u067E\u0627\u062A\u06CE\u0631\u0646\u06CC ${r10.pattern} \u0628\u06AF\u0648\u0646\u062C\u06CE\u062A`;
          return `\u0628\u06D5\u0647\u0627\u06CC ${t10[r10.format] ?? r10.format} \u0646\u0627\u062F\u0631\u0648\u0633\u062A\u06D5`;
        case "not_multiple_of":
          return `\u0698\u0645\u0627\u0631\u06D5\u06CC \u0646\u0627\u062F\u0631\u0648\u0633\u062A: \u062F\u06D5\u0628\u06CE\u062A \u0686\u06D5\u0646\u062F \u0647\u06CE\u0646\u062F\u06D5 \u0628\u06CE\u062A \u0628\u06C6 ${r10.divisor}`;
        case "unrecognized_keys":
          return `\u06A9\u0644\u06CC\u0644\u06CC \u0646\u06D5\u0646\u0627\u0633\u0631\u0627\u0648: ${d(r10.keys, ", ")}`;
        case "invalid_key":
          return `\u06A9\u0644\u06CC\u0644\u06CC \u0646\u0627\u062F\u0631\u0648\u0633\u062A \u0644\u06D5 ${r10.origin}`;
        case "invalid_union":
          if (r10.options && Array.isArray(r10.options) && r10.options.length > 0) {
            let e11 = r10.options.map((e12) => `'${e12}'`).join(" | ");
            return `\u0628\u06D5\u0647\u0627\u06CC \u0646\u06D5\u0646\u0627\u0633\u0631\u0627\u0648 \u0647\u06D5\u06CC\u06D5. \u0628\u06D5\u0647\u0627\u06CC \u0686\u0627\u0648\u06D5\u0695\u0648\u0627\u0646\u06A9\u0631\u0627\u0648: ${e11}`;
          }
          return "\u06CC\u06D5\u06A9\u06AF\u0631\u062A\u0646\u06CC \u0646\u0627\u062F\u0631\u0648\u0633\u062A";
        case "invalid_element":
          return `${r10.origin} \u0628\u06D5\u0647\u0627\u06A9\u06D5 \u0646\u0627\u062F\u0631\u0648\u0633\u062A\u06D5`;
        default:
          return "\u062A\u06CE\u06A9\u0631\u062F\u06D5\u06CC \u0646\u0627\u062F\u0631\u0648\u0633\u062A";
      }
    }) };
  }, "cs", 0, function() {
    let e10, t10, i10;
    return { localeError: (e10 = { string: { unit: "znak\u016F", verb: "m\xEDt" }, file: { unit: "bajt\u016F", verb: "m\xEDt" }, array: { unit: "prvk\u016F", verb: "m\xEDt" }, set: { unit: "prvk\u016F", verb: "m\xEDt" }, map: { unit: "prvk\u016F", verb: "m\xEDt" } }, t10 = { regex: "regul\xE1rn\xED v\xFDraz", email: "e-mailov\xE1 adresa", url: "URL", emoji: "emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "datum a \u010Das ve form\xE1tu ISO", date: "datum ve form\xE1tu ISO", time: "\u010Das ve form\xE1tu ISO", duration: "doba trv\xE1n\xED ISO", ipv4: "IPv4 adresa", ipv6: "IPv6 adresa", mac: "MAC adresa", cidrv4: "rozsah IPv4", cidrv6: "rozsah IPv6", base64: "\u0159et\u011Bzec zak\xF3dovan\xFD ve form\xE1tu base64", base64url: "\u0159et\u011Bzec zak\xF3dovan\xFD ve form\xE1tu base64url", json_string: "\u0159et\u011Bzec ve form\xE1tu JSON", e164: "\u010D\xEDslo E.164", credit_card: "\u010D\xEDslo kreditn\xED karty", currency_code: "k\xF3d m\u011Bny", iban: "IBAN", jwt: "JWT", template_literal: "vstup" }, i10 = { nan: "NaN", number: "\u010D\xEDslo", string: "\u0159et\u011Bzec", function: "funkce", array: "pole" }, (r10) => {
      switch (r10.code) {
        case "invalid_type": {
          let e11 = i10[r10.expected] ?? r10.expected, t11 = eg(r10.input), n10 = i10[t11] ?? t11;
          if (/^[A-Z]/.test(r10.expected)) return `Neplatn\xFD vstup: o\u010Dek\xE1v\xE1no instanceof ${r10.expected}, obdr\u017Eeno ${n10}`;
          return `Neplatn\xFD vstup: o\u010Dek\xE1v\xE1no ${e11}, obdr\u017Eeno ${n10}`;
        }
        case "invalid_value":
          if (1 === r10.values.length) return `Neplatn\xFD vstup: o\u010Dek\xE1v\xE1no ${K(r10.values[0])}`;
          return `Neplatn\xE1 mo\u017Enost: o\u010Dek\xE1v\xE1na jedna z hodnot ${d(r10.values, "|")}`;
        case "too_big": {
          let t11 = r10.inclusive ? "<=" : "<", i11 = e10[r10.origin] ?? null;
          if (i11) return `Hodnota je p\u0159\xEDli\u0161 velk\xE1: ${r10.origin ?? "hodnota"} mus\xED m\xEDt ${t11}${r10.maximum.toString()} ${i11.unit ?? "prvk\u016F"}`;
          return `Hodnota je p\u0159\xEDli\u0161 velk\xE1: ${r10.origin ?? "hodnota"} mus\xED b\xFDt ${t11}${r10.maximum.toString()}`;
        }
        case "too_small": {
          let t11 = r10.inclusive ? ">=" : ">", i11 = e10[r10.origin] ?? null;
          if (i11) return `Hodnota je p\u0159\xEDli\u0161 mal\xE1: ${r10.origin ?? "hodnota"} mus\xED m\xEDt ${t11}${r10.minimum.toString()} ${i11.unit ?? "prvk\u016F"}`;
          return `Hodnota je p\u0159\xEDli\u0161 mal\xE1: ${r10.origin ?? "hodnota"} mus\xED b\xFDt ${t11}${r10.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === r10.format) return `Neplatn\xFD \u0159et\u011Bzec: mus\xED za\u010D\xEDnat na "${r10.prefix}"`;
          if ("ends_with" === r10.format) return `Neplatn\xFD \u0159et\u011Bzec: mus\xED kon\u010Dit na "${r10.suffix}"`;
          if ("includes" === r10.format) return `Neplatn\xFD \u0159et\u011Bzec: mus\xED obsahovat "${r10.includes}"`;
          if ("regex" === r10.format) return `Neplatn\xFD \u0159et\u011Bzec: mus\xED odpov\xEDdat vzoru ${r10.pattern}`;
          return `Neplatn\xFD form\xE1t ${t10[r10.format] ?? r10.format}`;
        case "not_multiple_of":
          return `Neplatn\xE9 \u010D\xEDslo: mus\xED b\xFDt n\xE1sobkem ${r10.divisor}`;
        case "unrecognized_keys":
          return `Nezn\xE1m\xE9 kl\xED\u010De: ${d(r10.keys, ", ")}`;
        case "invalid_key":
          return `Neplatn\xFD kl\xED\u010D v ${r10.origin}`;
        case "invalid_union":
        default:
          return "Neplatn\xFD vstup";
        case "invalid_element":
          return `Neplatn\xE1 hodnota v ${r10.origin}`;
      }
    }) };
  }, "da", 0, function() {
    let e10, t10, i10;
    return { localeError: (e10 = { string: { unit: "tegn", verb: "havde" }, file: { unit: "bytes", verb: "havde" }, array: { unit: "elementer", verb: "indeholdt" }, set: { unit: "elementer", verb: "indeholdt" }, map: { unit: "elementer", verb: "indeholdt" } }, t10 = { regex: "input", email: "e-mailadresse", url: "URL", emoji: "emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO dato- og klokkesl\xE6t", date: "ISO-dato", time: "ISO-klokkesl\xE6t", duration: "ISO-varighed", ipv4: "IPv4-adresse", ipv6: "IPv6-adresse", mac: "MAC-adresse", cidrv4: "IPv4-spektrum", cidrv6: "IPv6-spektrum", base64: "base64-kodet streng", base64url: "base64url-kodet streng", json_string: "JSON-streng", e164: "E.164-nummer", credit_card: "kreditkortnummer", currency_code: "valutakode", iban: "IBAN", jwt: "JWT", template_literal: "input" }, i10 = { nan: "NaN", string: "streng", number: "tal", boolean: "boolean", array: "liste", object: "objekt", set: "s\xE6t", file: "fil" }, (r10) => {
      switch (r10.code) {
        case "invalid_type": {
          let e11 = i10[r10.expected] ?? r10.expected, t11 = eg(r10.input), n10 = i10[t11] ?? t11;
          if (/^[A-Z]/.test(r10.expected)) return `Ugyldigt input: forventede instanceof ${r10.expected}, fik ${n10}`;
          return `Ugyldigt input: forventede ${e11}, fik ${n10}`;
        }
        case "invalid_value":
          if (1 === r10.values.length) return `Ugyldig v\xE6rdi: forventede ${K(r10.values[0])}`;
          return `Ugyldigt valg: forventede en af f\xF8lgende ${d(r10.values, "|")}`;
        case "too_big": {
          let t11 = r10.inclusive ? "<=" : "<", n10 = e10[r10.origin] ?? null, a10 = i10[r10.origin] ?? r10.origin;
          if (n10) return `For stor: forventede ${a10 ?? "value"} ${n10.verb} ${t11} ${r10.maximum.toString()} ${n10.unit ?? "elementer"}`;
          return `For stor: forventede ${a10 ?? "value"} havde ${t11} ${r10.maximum.toString()}`;
        }
        case "too_small": {
          let t11 = r10.inclusive ? ">=" : ">", n10 = e10[r10.origin] ?? null, a10 = i10[r10.origin] ?? r10.origin;
          if (n10) return `For lille: forventede ${a10} ${n10.verb} ${t11} ${r10.minimum.toString()} ${n10.unit}`;
          return `For lille: forventede ${a10} havde ${t11} ${r10.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === r10.format) return `Ugyldig streng: skal starte med "${r10.prefix}"`;
          if ("ends_with" === r10.format) return `Ugyldig streng: skal ende med "${r10.suffix}"`;
          if ("includes" === r10.format) return `Ugyldig streng: skal indeholde "${r10.includes}"`;
          if ("regex" === r10.format) return `Ugyldig streng: skal matche m\xF8nsteret ${r10.pattern}`;
          return `Ugyldig ${t10[r10.format] ?? r10.format}`;
        case "not_multiple_of":
          return `Ugyldigt tal: skal v\xE6re deleligt med ${r10.divisor}`;
        case "unrecognized_keys":
          return `${r10.keys.length > 1 ? "Ukendte n\xF8gler" : "Ukendt n\xF8gle"}: ${d(r10.keys, ", ")}`;
        case "invalid_key":
          return `Ugyldig n\xF8gle i ${r10.origin}`;
        case "invalid_union":
          return "Ugyldigt input: matcher ingen af de tilladte typer";
        case "invalid_element":
          return `Ugyldig v\xE6rdi i ${r10.origin}`;
        default:
          return "Ugyldigt input";
      }
    }) };
  }, "de", 0, function() {
    let e10, t10, i10;
    return { localeError: (e10 = { string: { unit: "Zeichen", verb: "zu haben" }, file: { unit: "Bytes", verb: "zu haben" }, array: { unit: "Elemente", verb: "zu haben" }, set: { unit: "Elemente", verb: "zu haben" }, map: { unit: "Elemente", verb: "zu haben" } }, t10 = { regex: "Eingabe", email: "E-Mail-Adresse", url: "URL", emoji: "Emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO-Datum und -Uhrzeit", date: "ISO-Datum", time: "ISO-Uhrzeit", duration: "ISO-Dauer", ipv4: "IPv4-Adresse", ipv6: "IPv6-Adresse", mac: "MAC-Adresse", cidrv4: "IPv4-Bereich", cidrv6: "IPv6-Bereich", base64: "Base64-codierter String", base64url: "Base64-URL-codierter String", json_string: "JSON-String", e164: "E.164-Nummer", credit_card: "Kreditkartennummer", currency_code: "W\xE4hrungscode", iban: "IBAN", jwt: "JWT", template_literal: "Eingabe" }, i10 = { nan: "NaN", number: "Zahl", array: "Array" }, (r10) => {
      switch (r10.code) {
        case "invalid_type": {
          let e11 = i10[r10.expected] ?? r10.expected, t11 = eg(r10.input), n10 = i10[t11] ?? t11;
          if (/^[A-Z]/.test(r10.expected)) return `Ung\xFCltige Eingabe: erwartet instanceof ${r10.expected}, erhalten ${n10}`;
          return `Ung\xFCltige Eingabe: erwartet ${e11}, erhalten ${n10}`;
        }
        case "invalid_value":
          if (1 === r10.values.length) return `Ung\xFCltige Eingabe: erwartet ${K(r10.values[0])}`;
          return `Ung\xFCltige Option: erwartet eine von ${d(r10.values, "|")}`;
        case "too_big": {
          let t11 = r10.inclusive ? "<=" : "<", i11 = e10[r10.origin] ?? null;
          if (i11) return `Zu gro\xDF: erwartet, dass ${r10.origin ?? "Wert"} ${t11}${r10.maximum.toString()} ${i11.unit ?? "Elemente"} hat`;
          return `Zu gro\xDF: erwartet, dass ${r10.origin ?? "Wert"} ${t11}${r10.maximum.toString()} ist`;
        }
        case "too_small": {
          let t11 = r10.inclusive ? ">=" : ">", i11 = e10[r10.origin] ?? null;
          if (i11) return `Zu klein: erwartet, dass ${r10.origin} ${t11}${r10.minimum.toString()} ${i11.unit} hat`;
          return `Zu klein: erwartet, dass ${r10.origin} ${t11}${r10.minimum.toString()} ist`;
        }
        case "invalid_format":
          if ("starts_with" === r10.format) return `Ung\xFCltiger String: muss mit "${r10.prefix}" beginnen`;
          if ("ends_with" === r10.format) return `Ung\xFCltiger String: muss mit "${r10.suffix}" enden`;
          if ("includes" === r10.format) return `Ung\xFCltiger String: muss "${r10.includes}" enthalten`;
          if ("regex" === r10.format) return `Ung\xFCltiger String: muss dem Muster ${r10.pattern} entsprechen`;
          return `Ung\xFCltig: ${t10[r10.format] ?? r10.format}`;
        case "not_multiple_of":
          return `Ung\xFCltige Zahl: muss ein Vielfaches von ${r10.divisor} sein`;
        case "unrecognized_keys":
          return `${r10.keys.length > 1 ? "Unbekannte Schl\xFCssel" : "Unbekannter Schl\xFCssel"}: ${d(r10.keys, ", ")}`;
        case "invalid_key":
          return `Ung\xFCltiger Schl\xFCssel in ${r10.origin}`;
        case "invalid_union":
        default:
          return "Ung\xFCltige Eingabe";
        case "invalid_element":
          return `Ung\xFCltiger Wert in ${r10.origin}`;
      }
    }) };
  }, "el", 0, function() {
    let e10, t10, i10;
    return { localeError: (e10 = { string: { unit: "\u03C7\u03B1\u03C1\u03B1\u03BA\u03C4\u03AE\u03C1\u03B5\u03C2", verb: "\u03BD\u03B1 \u03AD\u03C7\u03B5\u03B9" }, file: { unit: "bytes", verb: "\u03BD\u03B1 \u03AD\u03C7\u03B5\u03B9" }, array: { unit: "\u03C3\u03C4\u03BF\u03B9\u03C7\u03B5\u03AF\u03B1", verb: "\u03BD\u03B1 \u03AD\u03C7\u03B5\u03B9" }, set: { unit: "\u03C3\u03C4\u03BF\u03B9\u03C7\u03B5\u03AF\u03B1", verb: "\u03BD\u03B1 \u03AD\u03C7\u03B5\u03B9" }, map: { unit: "\u03BA\u03B1\u03C4\u03B1\u03C7\u03C9\u03C1\u03AE\u03C3\u03B5\u03B9\u03C2", verb: "\u03BD\u03B1 \u03AD\u03C7\u03B5\u03B9" } }, t10 = { regex: "\u03B5\u03AF\u03C3\u03BF\u03B4\u03BF\u03C2", email: "\u03B4\u03B9\u03B5\u03CD\u03B8\u03C5\u03BD\u03C3\u03B7 email", url: "URL", emoji: "emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO \u03B7\u03BC\u03B5\u03C1\u03BF\u03BC\u03B7\u03BD\u03AF\u03B1 \u03BA\u03B1\u03B9 \u03CE\u03C1\u03B1", date: "ISO \u03B7\u03BC\u03B5\u03C1\u03BF\u03BC\u03B7\u03BD\u03AF\u03B1", time: "ISO \u03CE\u03C1\u03B1", duration: "ISO \u03B4\u03B9\u03AC\u03C1\u03BA\u03B5\u03B9\u03B1", ipv4: "\u03B4\u03B9\u03B5\u03CD\u03B8\u03C5\u03BD\u03C3\u03B7 IPv4", ipv6: "\u03B4\u03B9\u03B5\u03CD\u03B8\u03C5\u03BD\u03C3\u03B7 IPv6", mac: "\u03B4\u03B9\u03B5\u03CD\u03B8\u03C5\u03BD\u03C3\u03B7 MAC", cidrv4: "\u03B5\u03CD\u03C1\u03BF\u03C2 IPv4", cidrv6: "\u03B5\u03CD\u03C1\u03BF\u03C2 IPv6", base64: "\u03C3\u03C5\u03BC\u03B2\u03BF\u03BB\u03BF\u03C3\u03B5\u03B9\u03C1\u03AC \u03BA\u03C9\u03B4\u03B9\u03BA\u03BF\u03C0\u03BF\u03B9\u03B7\u03BC\u03AD\u03BD\u03B7 \u03C3\u03B5 base64", base64url: "\u03C3\u03C5\u03BC\u03B2\u03BF\u03BB\u03BF\u03C3\u03B5\u03B9\u03C1\u03AC \u03BA\u03C9\u03B4\u03B9\u03BA\u03BF\u03C0\u03BF\u03B9\u03B7\u03BC\u03AD\u03BD\u03B7 \u03C3\u03B5 base64url", json_string: "\u03C3\u03C5\u03BC\u03B2\u03BF\u03BB\u03BF\u03C3\u03B5\u03B9\u03C1\u03AC JSON", e164: "\u03B1\u03C1\u03B9\u03B8\u03BC\u03CC\u03C2 E.164", credit_card: "\u03B1\u03C1\u03B9\u03B8\u03BC\u03CC\u03C2 \u03C0\u03B9\u03C3\u03C4\u03C9\u03C4\u03B9\u03BA\u03AE\u03C2 \u03BA\u03AC\u03C1\u03C4\u03B1\u03C2", currency_code: "\u03BA\u03C9\u03B4\u03B9\u03BA\u03CC\u03C2 \u03BD\u03BF\u03BC\u03AF\u03C3\u03BC\u03B1\u03C4\u03BF\u03C2", iban: "IBAN", jwt: "JWT", template_literal: "\u03B5\u03AF\u03C3\u03BF\u03B4\u03BF\u03C2" }, i10 = { nan: "NaN" }, (r10) => {
      switch (r10.code) {
        case "invalid_type": {
          let e11 = i10[r10.expected] ?? r10.expected, t11 = eg(r10.input), n10 = i10[t11] ?? t11;
          if ("string" == typeof r10.expected && /^[A-Z]/.test(r10.expected)) return `\u039C\u03B7 \u03AD\u03B3\u03BA\u03C5\u03C1\u03B7 \u03B5\u03AF\u03C3\u03BF\u03B4\u03BF\u03C2: \u03B1\u03BD\u03B1\u03BC\u03B5\u03BD\u03CC\u03C4\u03B1\u03BD instanceof ${r10.expected}, \u03BB\u03AE\u03C6\u03B8\u03B7\u03BA\u03B5 ${n10}`;
          return `\u039C\u03B7 \u03AD\u03B3\u03BA\u03C5\u03C1\u03B7 \u03B5\u03AF\u03C3\u03BF\u03B4\u03BF\u03C2: \u03B1\u03BD\u03B1\u03BC\u03B5\u03BD\u03CC\u03C4\u03B1\u03BD ${e11}, \u03BB\u03AE\u03C6\u03B8\u03B7\u03BA\u03B5 ${n10}`;
        }
        case "invalid_value":
          if (1 === r10.values.length) return `\u039C\u03B7 \u03AD\u03B3\u03BA\u03C5\u03C1\u03B7 \u03B5\u03AF\u03C3\u03BF\u03B4\u03BF\u03C2: \u03B1\u03BD\u03B1\u03BC\u03B5\u03BD\u03CC\u03C4\u03B1\u03BD ${K(r10.values[0])}`;
          return `\u039C\u03B7 \u03AD\u03B3\u03BA\u03C5\u03C1\u03B7 \u03B5\u03C0\u03B9\u03BB\u03BF\u03B3\u03AE: \u03B1\u03BD\u03B1\u03BC\u03B5\u03BD\u03CC\u03C4\u03B1\u03BD \u03AD\u03BD\u03B1 \u03B1\u03C0\u03CC ${d(r10.values, "|")}`;
        case "too_big": {
          let t11 = r10.inclusive ? "<=" : "<", i11 = e10[r10.origin] ?? null;
          if (i11) return `\u03A0\u03BF\u03BB\u03CD \u03BC\u03B5\u03B3\u03AC\u03BB\u03BF: \u03B1\u03BD\u03B1\u03BC\u03B5\u03BD\u03CC\u03C4\u03B1\u03BD ${r10.origin ?? "\u03C4\u03B9\u03BC\u03AE"} \u03BD\u03B1 \u03AD\u03C7\u03B5\u03B9 ${t11}${r10.maximum.toString()} ${i11.unit ?? "\u03C3\u03C4\u03BF\u03B9\u03C7\u03B5\u03AF\u03B1"}`;
          return `\u03A0\u03BF\u03BB\u03CD \u03BC\u03B5\u03B3\u03AC\u03BB\u03BF: \u03B1\u03BD\u03B1\u03BC\u03B5\u03BD\u03CC\u03C4\u03B1\u03BD ${r10.origin ?? "\u03C4\u03B9\u03BC\u03AE"} \u03BD\u03B1 \u03B5\u03AF\u03BD\u03B1\u03B9 ${t11}${r10.maximum.toString()}`;
        }
        case "too_small": {
          let t11 = r10.inclusive ? ">=" : ">", i11 = e10[r10.origin] ?? null;
          if (i11) return `\u03A0\u03BF\u03BB\u03CD \u03BC\u03B9\u03BA\u03C1\u03CC: \u03B1\u03BD\u03B1\u03BC\u03B5\u03BD\u03CC\u03C4\u03B1\u03BD ${r10.origin} \u03BD\u03B1 \u03AD\u03C7\u03B5\u03B9 ${t11}${r10.minimum.toString()} ${i11.unit}`;
          return `\u03A0\u03BF\u03BB\u03CD \u03BC\u03B9\u03BA\u03C1\u03CC: \u03B1\u03BD\u03B1\u03BC\u03B5\u03BD\u03CC\u03C4\u03B1\u03BD ${r10.origin} \u03BD\u03B1 \u03B5\u03AF\u03BD\u03B1\u03B9 ${t11}${r10.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === r10.format) return `\u039C\u03B7 \u03AD\u03B3\u03BA\u03C5\u03C1\u03B7 \u03C3\u03C5\u03BC\u03B2\u03BF\u03BB\u03BF\u03C3\u03B5\u03B9\u03C1\u03AC: \u03C0\u03C1\u03AD\u03C0\u03B5\u03B9 \u03BD\u03B1 \u03BE\u03B5\u03BA\u03B9\u03BD\u03AC \u03BC\u03B5 "${r10.prefix}"`;
          if ("ends_with" === r10.format) return `\u039C\u03B7 \u03AD\u03B3\u03BA\u03C5\u03C1\u03B7 \u03C3\u03C5\u03BC\u03B2\u03BF\u03BB\u03BF\u03C3\u03B5\u03B9\u03C1\u03AC: \u03C0\u03C1\u03AD\u03C0\u03B5\u03B9 \u03BD\u03B1 \u03C4\u03B5\u03BB\u03B5\u03B9\u03CE\u03BD\u03B5\u03B9 \u03BC\u03B5 "${r10.suffix}"`;
          if ("includes" === r10.format) return `\u039C\u03B7 \u03AD\u03B3\u03BA\u03C5\u03C1\u03B7 \u03C3\u03C5\u03BC\u03B2\u03BF\u03BB\u03BF\u03C3\u03B5\u03B9\u03C1\u03AC: \u03C0\u03C1\u03AD\u03C0\u03B5\u03B9 \u03BD\u03B1 \u03C0\u03B5\u03C1\u03B9\u03AD\u03C7\u03B5\u03B9 "${r10.includes}"`;
          if ("regex" === r10.format) return `\u039C\u03B7 \u03AD\u03B3\u03BA\u03C5\u03C1\u03B7 \u03C3\u03C5\u03BC\u03B2\u03BF\u03BB\u03BF\u03C3\u03B5\u03B9\u03C1\u03AC: \u03C0\u03C1\u03AD\u03C0\u03B5\u03B9 \u03BD\u03B1 \u03C4\u03B1\u03B9\u03C1\u03B9\u03AC\u03B6\u03B5\u03B9 \u03BC\u03B5 \u03C4\u03BF \u03BC\u03BF\u03C4\u03AF\u03B2\u03BF ${r10.pattern}`;
          return `\u039C\u03B7 \u03AD\u03B3\u03BA\u03C5\u03C1\u03BF: ${t10[r10.format] ?? r10.format}`;
        case "not_multiple_of":
          return `\u039C\u03B7 \u03AD\u03B3\u03BA\u03C5\u03C1\u03BF\u03C2 \u03B1\u03C1\u03B9\u03B8\u03BC\u03CC\u03C2: \u03C0\u03C1\u03AD\u03C0\u03B5\u03B9 \u03BD\u03B1 \u03B5\u03AF\u03BD\u03B1\u03B9 \u03C0\u03BF\u03BB\u03BB\u03B1\u03C0\u03BB\u03AC\u03C3\u03B9\u03BF \u03C4\u03BF\u03C5 ${r10.divisor}`;
        case "unrecognized_keys":
          return `\u0386\u03B3\u03BD\u03C9\u03C3\u03C4${r10.keys.length > 1 ? "\u03B1" : "\u03BF"} \u03BA\u03BB\u03B5\u03B9\u03B4${r10.keys.length > 1 ? "\u03B9\u03AC" : "\u03AF"}: ${d(r10.keys, ", ")}`;
        case "invalid_key":
          return `\u039C\u03B7 \u03AD\u03B3\u03BA\u03C5\u03C1\u03BF \u03BA\u03BB\u03B5\u03B9\u03B4\u03AF \u03C3\u03C4\u03BF ${r10.origin}`;
        case "invalid_union":
        default:
          return "\u039C\u03B7 \u03AD\u03B3\u03BA\u03C5\u03C1\u03B7 \u03B5\u03AF\u03C3\u03BF\u03B4\u03BF\u03C2";
        case "invalid_element":
          return `\u039C\u03B7 \u03AD\u03B3\u03BA\u03C5\u03C1\u03B7 \u03C4\u03B9\u03BC\u03AE \u03C3\u03C4\u03BF ${r10.origin}`;
      }
    }) };
  }, "en", 0, n8, "eo", 0, function() {
    let e10, t10, i10;
    return { localeError: (e10 = { string: { unit: "karaktrojn", verb: "havi" }, file: { unit: "bajtojn", verb: "havi" }, array: { unit: "elementojn", verb: "havi" }, set: { unit: "elementojn", verb: "havi" }, map: { unit: "elementojn", verb: "havi" } }, t10 = { regex: "enigo", email: "retadreso", url: "URL", emoji: "emo\u011Dio", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO-datotempo", date: "ISO-dato", time: "ISO-tempo", duration: "ISO-da\u016Dro", ipv4: "IPv4-adreso", ipv6: "IPv6-adreso", mac: "MAC-adreso", cidrv4: "IPv4-rango", cidrv6: "IPv6-rango", base64: "64-ume kodita karaktraro", base64url: "URL-64-ume kodita karaktraro", json_string: "JSON-karaktraro", e164: "E.164-nombro", credit_card: "kreditkarta numero", currency_code: "valuta kodo", iban: "IBAN", jwt: "JWT", template_literal: "enigo" }, i10 = { nan: "NaN", number: "nombro", array: "tabelo", null: "senvalora" }, (r10) => {
      switch (r10.code) {
        case "invalid_type": {
          let e11 = i10[r10.expected] ?? r10.expected, t11 = eg(r10.input), n10 = i10[t11] ?? t11;
          if (/^[A-Z]/.test(r10.expected)) return `Nevalida enigo: atendi\u011Dis instanceof ${r10.expected}, ricevi\u011Dis ${n10}`;
          return `Nevalida enigo: atendi\u011Dis ${e11}, ricevi\u011Dis ${n10}`;
        }
        case "invalid_value":
          if (1 === r10.values.length) return `Nevalida enigo: atendi\u011Dis ${K(r10.values[0])}`;
          return `Nevalida opcio: atendi\u011Dis unu el ${d(r10.values, "|")}`;
        case "too_big": {
          let t11 = r10.inclusive ? "<=" : "<", i11 = e10[r10.origin] ?? null;
          if (i11) return `Tro granda: atendi\u011Dis ke ${r10.origin ?? "valoro"} havu ${t11}${r10.maximum.toString()} ${i11.unit ?? "elementojn"}`;
          return `Tro granda: atendi\u011Dis ke ${r10.origin ?? "valoro"} havu ${t11}${r10.maximum.toString()}`;
        }
        case "too_small": {
          let t11 = r10.inclusive ? ">=" : ">", i11 = e10[r10.origin] ?? null;
          if (i11) return `Tro malgranda: atendi\u011Dis ke ${r10.origin} havu ${t11}${r10.minimum.toString()} ${i11.unit}`;
          return `Tro malgranda: atendi\u011Dis ke ${r10.origin} estu ${t11}${r10.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === r10.format) return `Nevalida karaktraro: devas komenci\u011Di per "${r10.prefix}"`;
          if ("ends_with" === r10.format) return `Nevalida karaktraro: devas fini\u011Di per "${r10.suffix}"`;
          if ("includes" === r10.format) return `Nevalida karaktraro: devas inkluzivi "${r10.includes}"`;
          if ("regex" === r10.format) return `Nevalida karaktraro: devas kongrui kun la modelo ${r10.pattern}`;
          return `Nevalida ${t10[r10.format] ?? r10.format}`;
        case "not_multiple_of":
          return `Nevalida nombro: devas esti oblo de ${r10.divisor}`;
        case "unrecognized_keys":
          return `Nekonata${r10.keys.length > 1 ? "j" : ""} \u015Dlosilo${r10.keys.length > 1 ? "j" : ""}: ${d(r10.keys, ", ")}`;
        case "invalid_key":
          return `Nevalida \u015Dlosilo en ${r10.origin}`;
        case "invalid_union":
        default:
          return "Nevalida enigo";
        case "invalid_element":
          return `Nevalida valoro en ${r10.origin}`;
      }
    }) };
  }, "es", 0, function() {
    let e10, t10, i10;
    return { localeError: (e10 = { string: { unit: "caracteres", verb: "tener" }, file: { unit: "bytes", verb: "tener" }, array: { unit: "elementos", verb: "tener" }, set: { unit: "elementos", verb: "tener" } }, t10 = { regex: "entrada", email: "direcci\xF3n de correo electr\xF3nico", url: "URL", emoji: "emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "fecha y hora ISO", date: "fecha ISO", time: "hora ISO", duration: "duraci\xF3n ISO", ipv4: "direcci\xF3n IPv4", ipv6: "direcci\xF3n IPv6", mac: "direcci\xF3n MAC", cidrv4: "rango IPv4", cidrv6: "rango IPv6", base64: "cadena codificada en base64", base64url: "URL codificada en base64", json_string: "cadena JSON", e164: "n\xFAmero E.164", credit_card: "n\xFAmero de tarjeta de cr\xE9dito", currency_code: "c\xF3digo de moneda", iban: "IBAN", jwt: "JWT", template_literal: "entrada" }, i10 = { nan: "NaN", string: "texto", number: "n\xFAmero", boolean: "booleano", array: "arreglo", object: "objeto", set: "conjunto", file: "archivo", date: "fecha", bigint: "n\xFAmero grande", symbol: "s\xEDmbolo", undefined: "indefinido", null: "nulo", function: "funci\xF3n", map: "mapa", record: "registro", tuple: "tupla", enum: "enumeraci\xF3n", union: "uni\xF3n", literal: "literal", promise: "promesa", void: "vac\xEDo", never: "nunca", unknown: "desconocido", any: "cualquiera" }, (r10) => {
      switch (r10.code) {
        case "invalid_type": {
          let e11 = i10[r10.expected] ?? r10.expected, t11 = eg(r10.input), n10 = i10[t11] ?? t11;
          if (/^[A-Z]/.test(r10.expected)) return `Entrada inv\xE1lida: se esperaba instanceof ${r10.expected}, recibido ${n10}`;
          return `Entrada inv\xE1lida: se esperaba ${e11}, recibido ${n10}`;
        }
        case "invalid_value":
          if (1 === r10.values.length) return `Entrada inv\xE1lida: se esperaba ${K(r10.values[0])}`;
          return `Opci\xF3n inv\xE1lida: se esperaba una de ${d(r10.values, "|")}`;
        case "too_big": {
          let t11 = r10.inclusive ? "<=" : "<", n10 = e10[r10.origin] ?? null, a10 = i10[r10.origin] ?? r10.origin;
          if (n10) return `Demasiado grande: se esperaba que ${a10 ?? "valor"} tuviera ${t11}${r10.maximum.toString()} ${n10.unit ?? "elementos"}`;
          return `Demasiado grande: se esperaba que ${a10 ?? "valor"} fuera ${t11}${r10.maximum.toString()}`;
        }
        case "too_small": {
          let t11 = r10.inclusive ? ">=" : ">", n10 = e10[r10.origin] ?? null, a10 = i10[r10.origin] ?? r10.origin;
          if (n10) return `Demasiado peque\xF1o: se esperaba que ${a10} tuviera ${t11}${r10.minimum.toString()} ${n10.unit}`;
          return `Demasiado peque\xF1o: se esperaba que ${a10} fuera ${t11}${r10.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === r10.format) return `Cadena inv\xE1lida: debe comenzar con "${r10.prefix}"`;
          if ("ends_with" === r10.format) return `Cadena inv\xE1lida: debe terminar en "${r10.suffix}"`;
          if ("includes" === r10.format) return `Cadena inv\xE1lida: debe incluir "${r10.includes}"`;
          if ("regex" === r10.format) return `Cadena inv\xE1lida: debe coincidir con el patr\xF3n ${r10.pattern}`;
          return `Inv\xE1lido ${t10[r10.format] ?? r10.format}`;
        case "not_multiple_of":
          return `N\xFAmero inv\xE1lido: debe ser m\xFAltiplo de ${r10.divisor}`;
        case "unrecognized_keys":
          return `Llave${r10.keys.length > 1 ? "s" : ""} desconocida${r10.keys.length > 1 ? "s" : ""}: ${d(r10.keys, ", ")}`;
        case "invalid_key":
          return `Llave inv\xE1lida en ${i10[r10.origin] ?? r10.origin}`;
        case "invalid_union":
        default:
          return "Entrada inv\xE1lida";
        case "invalid_element":
          return `Valor inv\xE1lido en ${i10[r10.origin] ?? r10.origin}`;
      }
    }) };
  }, "fa", 0, function() {
    let e10, t10, i10;
    return { localeError: (e10 = { string: { unit: "\u06A9\u0627\u0631\u0627\u06A9\u062A\u0631", verb: "\u062F\u0627\u0634\u062A\u0647 \u0628\u0627\u0634\u062F" }, file: { unit: "\u0628\u0627\u06CC\u062A", verb: "\u062F\u0627\u0634\u062A\u0647 \u0628\u0627\u0634\u062F" }, array: { unit: "\u0622\u06CC\u062A\u0645", verb: "\u062F\u0627\u0634\u062A\u0647 \u0628\u0627\u0634\u062F" }, set: { unit: "\u0622\u06CC\u062A\u0645", verb: "\u062F\u0627\u0634\u062A\u0647 \u0628\u0627\u0634\u062F" }, map: { unit: "\u0622\u06CC\u062A\u0645", verb: "\u062F\u0627\u0634\u062A\u0647 \u0628\u0627\u0634\u062F" } }, t10 = { regex: "\u0648\u0631\u0648\u062F\u06CC", email: "\u0622\u062F\u0631\u0633 \u0627\u06CC\u0645\u06CC\u0644", url: "URL", emoji: "\u0627\u06CC\u0645\u0648\u062C\u06CC", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "\u062A\u0627\u0631\u06CC\u062E \u0648 \u0632\u0645\u0627\u0646 \u0627\u06CC\u0632\u0648", date: "\u062A\u0627\u0631\u06CC\u062E \u0627\u06CC\u0632\u0648", time: "\u0632\u0645\u0627\u0646 \u0627\u06CC\u0632\u0648", duration: "\u0645\u062F\u062A \u0632\u0645\u0627\u0646 \u0627\u06CC\u0632\u0648", ipv4: "IPv4 \u0622\u062F\u0631\u0633", ipv6: "IPv6 \u0622\u062F\u0631\u0633", mac: "MAC \u0622\u062F\u0631\u0633", cidrv4: "IPv4 \u062F\u0627\u0645\u0646\u0647", cidrv6: "IPv6 \u062F\u0627\u0645\u0646\u0647", base64: "base64-encoded \u0631\u0634\u062A\u0647", base64url: "base64url-encoded \u0631\u0634\u062A\u0647", json_string: "JSON \u0631\u0634\u062A\u0647", e164: "E.164 \u0639\u062F\u062F", credit_card: "\u0634\u0645\u0627\u0631\u0647 \u06A9\u0627\u0631\u062A \u0627\u0639\u062A\u0628\u0627\u0631\u06CC", currency_code: "\u06A9\u062F \u0627\u0631\u0632", iban: "IBAN", jwt: "JWT", template_literal: "\u0648\u0631\u0648\u062F\u06CC" }, i10 = { nan: "NaN", number: "\u0639\u062F\u062F", array: "\u0622\u0631\u0627\u06CC\u0647" }, (r10) => {
      switch (r10.code) {
        case "invalid_type": {
          let e11 = i10[r10.expected] ?? r10.expected, t11 = eg(r10.input), n10 = i10[t11] ?? t11;
          if (/^[A-Z]/.test(r10.expected)) return `\u0648\u0631\u0648\u062F\u06CC \u0646\u0627\u0645\u0639\u062A\u0628\u0631: \u0645\u06CC\u200C\u0628\u0627\u06CC\u0633\u062A instanceof ${r10.expected} \u0645\u06CC\u200C\u0628\u0648\u062F\u060C ${n10} \u062F\u0631\u06CC\u0627\u0641\u062A \u0634\u062F`;
          return `\u0648\u0631\u0648\u062F\u06CC \u0646\u0627\u0645\u0639\u062A\u0628\u0631: \u0645\u06CC\u200C\u0628\u0627\u06CC\u0633\u062A ${e11} \u0645\u06CC\u200C\u0628\u0648\u062F\u060C ${n10} \u062F\u0631\u06CC\u0627\u0641\u062A \u0634\u062F`;
        }
        case "invalid_value":
          if (1 === r10.values.length) return `\u0648\u0631\u0648\u062F\u06CC \u0646\u0627\u0645\u0639\u062A\u0628\u0631: \u0645\u06CC\u200C\u0628\u0627\u06CC\u0633\u062A ${K(r10.values[0])} \u0645\u06CC\u200C\u0628\u0648\u062F`;
          return `\u06AF\u0632\u06CC\u0646\u0647 \u0646\u0627\u0645\u0639\u062A\u0628\u0631: \u0645\u06CC\u200C\u0628\u0627\u06CC\u0633\u062A \u06CC\u06A9\u06CC \u0627\u0632 ${d(r10.values, "|")} \u0645\u06CC\u200C\u0628\u0648\u062F`;
        case "too_big": {
          let t11 = r10.inclusive ? "<=" : "<", i11 = e10[r10.origin] ?? null;
          if (i11) return `\u062E\u06CC\u0644\u06CC \u0628\u0632\u0631\u06AF: ${r10.origin ?? "\u0645\u0642\u062F\u0627\u0631"} \u0628\u0627\u06CC\u062F ${t11}${r10.maximum.toString()} ${i11.unit ?? "\u0639\u0646\u0635\u0631"} \u0628\u0627\u0634\u062F`;
          return `\u062E\u06CC\u0644\u06CC \u0628\u0632\u0631\u06AF: ${r10.origin ?? "\u0645\u0642\u062F\u0627\u0631"} \u0628\u0627\u06CC\u062F ${t11}${r10.maximum.toString()} \u0628\u0627\u0634\u062F`;
        }
        case "too_small": {
          let t11 = r10.inclusive ? ">=" : ">", i11 = e10[r10.origin] ?? null;
          if (i11) return `\u062E\u06CC\u0644\u06CC \u06A9\u0648\u0686\u06A9: ${r10.origin} \u0628\u0627\u06CC\u062F ${t11}${r10.minimum.toString()} ${i11.unit} \u0628\u0627\u0634\u062F`;
          return `\u062E\u06CC\u0644\u06CC \u06A9\u0648\u0686\u06A9: ${r10.origin} \u0628\u0627\u06CC\u062F ${t11}${r10.minimum.toString()} \u0628\u0627\u0634\u062F`;
        }
        case "invalid_format":
          if ("starts_with" === r10.format) return `\u0631\u0634\u062A\u0647 \u0646\u0627\u0645\u0639\u062A\u0628\u0631: \u0628\u0627\u06CC\u062F \u0628\u0627 "${r10.prefix}" \u0634\u0631\u0648\u0639 \u0634\u0648\u062F`;
          if ("ends_with" === r10.format) return `\u0631\u0634\u062A\u0647 \u0646\u0627\u0645\u0639\u062A\u0628\u0631: \u0628\u0627\u06CC\u062F \u0628\u0627 "${r10.suffix}" \u062A\u0645\u0627\u0645 \u0634\u0648\u062F`;
          if ("includes" === r10.format) return `\u0631\u0634\u062A\u0647 \u0646\u0627\u0645\u0639\u062A\u0628\u0631: \u0628\u0627\u06CC\u062F \u0634\u0627\u0645\u0644 "${r10.includes}" \u0628\u0627\u0634\u062F`;
          if ("regex" === r10.format) return `\u0631\u0634\u062A\u0647 \u0646\u0627\u0645\u0639\u062A\u0628\u0631: \u0628\u0627\u06CC\u062F \u0628\u0627 \u0627\u0644\u06AF\u0648\u06CC ${r10.pattern} \u0645\u0637\u0627\u0628\u0642\u062A \u062F\u0627\u0634\u062A\u0647 \u0628\u0627\u0634\u062F`;
          return `${t10[r10.format] ?? r10.format} \u0646\u0627\u0645\u0639\u062A\u0628\u0631`;
        case "not_multiple_of":
          return `\u0639\u062F\u062F \u0646\u0627\u0645\u0639\u062A\u0628\u0631: \u0628\u0627\u06CC\u062F \u0645\u0636\u0631\u0628 ${r10.divisor} \u0628\u0627\u0634\u062F`;
        case "unrecognized_keys":
          return `\u06A9\u0644\u06CC\u062F${r10.keys.length > 1 ? "\u0647\u0627\u06CC" : ""} \u0646\u0627\u0634\u0646\u0627\u0633: ${d(r10.keys, ", ")}`;
        case "invalid_key":
          return `\u06A9\u0644\u06CC\u062F \u0646\u0627\u0634\u0646\u0627\u0633 \u062F\u0631 ${r10.origin}`;
        case "invalid_union":
        default:
          return "\u0648\u0631\u0648\u062F\u06CC \u0646\u0627\u0645\u0639\u062A\u0628\u0631";
        case "invalid_element":
          return `\u0645\u0642\u062F\u0627\u0631 \u0646\u0627\u0645\u0639\u062A\u0628\u0631 \u062F\u0631 ${r10.origin}`;
      }
    }) };
  }, "fi", 0, function() {
    let e10, t10, i10;
    return { localeError: (e10 = { string: { unit: "merkki\xE4", subject: "merkkijonon" }, file: { unit: "tavua", subject: "tiedoston" }, array: { unit: "alkiota", subject: "listan" }, set: { unit: "alkiota", subject: "joukon" }, map: { unit: "alkiota", subject: "kuvauksen" }, number: { unit: "", subject: "luvun" }, bigint: { unit: "", subject: "suuren kokonaisluvun" }, int: { unit: "", subject: "kokonaisluvun" }, date: { unit: "", subject: "p\xE4iv\xE4m\xE4\xE4r\xE4n" } }, t10 = { regex: "s\xE4\xE4nn\xF6llinen lauseke", email: "s\xE4hk\xF6postiosoite", url: "URL-osoite", emoji: "emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO-aikaleima", date: "ISO-p\xE4iv\xE4m\xE4\xE4r\xE4", time: "ISO-aika", duration: "ISO-kesto", ipv4: "IPv4-osoite", ipv6: "IPv6-osoite", mac: "MAC-osoite", cidrv4: "IPv4-alue", cidrv6: "IPv6-alue", base64: "base64-koodattu merkkijono", base64url: "base64url-koodattu merkkijono", json_string: "JSON-merkkijono", e164: "E.164-luku", credit_card: "luottokortin numero", currency_code: "valuuttakoodi", iban: "IBAN", jwt: "JWT", template_literal: "templaattimerkkijono" }, i10 = { nan: "NaN" }, (r10) => {
      switch (r10.code) {
        case "invalid_type": {
          let e11 = i10[r10.expected] ?? r10.expected, t11 = eg(r10.input), n10 = i10[t11] ?? t11;
          if (/^[A-Z]/.test(r10.expected)) return `Virheellinen tyyppi: odotettiin instanceof ${r10.expected}, oli ${n10}`;
          return `Virheellinen tyyppi: odotettiin ${e11}, oli ${n10}`;
        }
        case "invalid_value":
          if (1 === r10.values.length) return `Virheellinen sy\xF6te: t\xE4ytyy olla ${K(r10.values[0])}`;
          return `Virheellinen valinta: t\xE4ytyy olla yksi seuraavista: ${d(r10.values, "|")}`;
        case "too_big": {
          let t11 = r10.inclusive ? "<=" : "<", i11 = e10[r10.origin] ?? null;
          if (i11) return `Liian suuri: ${i11.subject} t\xE4ytyy olla ${t11}${r10.maximum.toString()} ${i11.unit}`.trim();
          return `Liian suuri: arvon t\xE4ytyy olla ${t11}${r10.maximum.toString()}`;
        }
        case "too_small": {
          let t11 = r10.inclusive ? ">=" : ">", i11 = e10[r10.origin] ?? null;
          if (i11) return `Liian pieni: ${i11.subject} t\xE4ytyy olla ${t11}${r10.minimum.toString()} ${i11.unit}`.trim();
          return `Liian pieni: arvon t\xE4ytyy olla ${t11}${r10.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === r10.format) return `Virheellinen sy\xF6te: t\xE4ytyy alkaa "${r10.prefix}"`;
          if ("ends_with" === r10.format) return `Virheellinen sy\xF6te: t\xE4ytyy loppua "${r10.suffix}"`;
          if ("includes" === r10.format) return `Virheellinen sy\xF6te: t\xE4ytyy sis\xE4lt\xE4\xE4 "${r10.includes}"`;
          if ("regex" === r10.format) return `Virheellinen sy\xF6te: t\xE4ytyy vastata s\xE4\xE4nn\xF6llist\xE4 lauseketta ${r10.pattern}`;
          return `Virheellinen ${t10[r10.format] ?? r10.format}`;
        case "not_multiple_of":
          return `Virheellinen luku: t\xE4ytyy olla luvun ${r10.divisor} monikerta`;
        case "unrecognized_keys":
          return `${r10.keys.length > 1 ? "Tuntemattomat avaimet" : "Tuntematon avain"}: ${d(r10.keys, ", ")}`;
        case "invalid_key":
          return "Virheellinen avain tietueessa";
        case "invalid_union":
          return "Virheellinen unioni";
        case "invalid_element":
          return "Virheellinen arvo joukossa";
        default:
          return "Virheellinen sy\xF6te";
      }
    }) };
  }, "fr", 0, function() {
    let e10, t10, i10;
    return { localeError: (e10 = { string: { unit: "caract\xE8res", verb: "avoir" }, file: { unit: "octets", verb: "avoir" }, array: { unit: "\xE9l\xE9ments", verb: "avoir" }, set: { unit: "\xE9l\xE9ments", verb: "avoir" } }, t10 = { regex: "expression r\xE9guli\xE8re", email: "adresse e-mail", url: "URL", emoji: "emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "date et heure ISO", date: "date ISO", time: "heure ISO", duration: "dur\xE9e ISO", ipv4: "adresse IPv4", ipv6: "adresse IPv6", mac: "adresse MAC", cidrv4: "plage IPv4", cidrv6: "plage IPv6", base64: "cha\xEEne de caract\xE8res encod\xE9e en base64", base64url: "cha\xEEne de caract\xE8res encod\xE9e en base64url", json_string: "cha\xEEne de caract\xE8res JSON", e164: "num\xE9ro au format E.164", credit_card: "num\xE9ro de carte de cr\xE9dit", currency_code: "code de devise", iban: "IBAN", jwt: "JWT", template_literal: "entr\xE9e" }, i10 = { string: "cha\xEEne de caract\xE8res", number: "nombre", int: "entier", boolean: "bool\xE9en", bigint: "grand entier", symbol: "symbole", undefined: "ind\xE9fini", null: "null", never: "jamais", void: "vide", date: "date", array: "tableau", object: "objet", tuple: "tuple", record: "record", map: "map", set: "ensemble", file: "fichier", nonoptional: "non optionnel", nan: "NaN", function: "fonction" }, (r10) => {
      switch (r10.code) {
        case "invalid_type": {
          let e11 = i10[r10.expected] ?? r10.expected, t11 = eg(r10.input), n10 = i10[t11] ?? t11;
          if (/^[A-Z]/.test(r10.expected)) return `Entr\xE9e invalide : instance de ${r10.expected} attendu, ${n10} re\xE7u`;
          return `Entr\xE9e invalide : ${e11} attendu, ${n10} re\xE7u`;
        }
        case "invalid_value":
          if (1 === r10.values.length) return `Entr\xE9e invalide : ${K(r10.values[0])} attendu`;
          return `Option invalide : une valeur parmi ${d(r10.values, "|")} attendue`;
        case "too_big": {
          let t11 = r10.inclusive ? "<=" : "<", n10 = e10[r10.origin] ?? null;
          if (n10) return `Trop grand : ${i10[r10.origin] ?? "valeur"} doit ${n10.verb} ${t11}${r10.maximum.toString()} ${n10.unit ?? "\xE9l\xE9ment(s)"}`;
          return `Trop grand : ${i10[r10.origin] ?? "valeur"} doit \xEAtre ${t11}${r10.maximum.toString()}`;
        }
        case "too_small": {
          let t11 = r10.inclusive ? ">=" : ">", n10 = e10[r10.origin] ?? null;
          if (n10) return `Trop petit : ${i10[r10.origin] ?? "valeur"} doit ${n10.verb} ${t11}${r10.minimum.toString()} ${n10.unit}`;
          return `Trop petit : ${i10[r10.origin] ?? "valeur"} doit \xEAtre ${t11}${r10.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === r10.format) return `Cha\xEEne de caract\xE8res invalide : doit commencer par "${r10.prefix}"`;
          if ("ends_with" === r10.format) return `Cha\xEEne de caract\xE8res invalide : doit se terminer par "${r10.suffix}"`;
          if ("includes" === r10.format) return `Cha\xEEne de caract\xE8res invalide : doit inclure "${r10.includes}"`;
          if ("regex" === r10.format) return `Cha\xEEne de caract\xE8res invalide : doit correspondre au motif ${r10.pattern}`;
          return `${t10[r10.format] ?? r10.format} invalide`;
        case "not_multiple_of":
          return `Nombre invalide : doit \xEAtre un multiple de ${r10.divisor}`;
        case "unrecognized_keys":
          return `Cl\xE9${r10.keys.length > 1 ? "s" : ""} non reconnue${r10.keys.length > 1 ? "s" : ""} : ${d(r10.keys, ", ")}`;
        case "invalid_key":
          return `Cl\xE9 invalide dans ${r10.origin}`;
        case "invalid_union":
        default:
          return "Entr\xE9e invalide";
        case "invalid_element":
          return `Valeur invalide dans ${r10.origin}`;
      }
    }) };
  }, "frCA", 0, function() {
    let e10, t10, i10;
    return { localeError: (e10 = { string: { unit: "caract\xE8res", verb: "avoir" }, file: { unit: "octets", verb: "avoir" }, array: { unit: "\xE9l\xE9ments", verb: "avoir" }, set: { unit: "\xE9l\xE9ments", verb: "avoir" }, map: { unit: "\xE9l\xE9ments", verb: "avoir" } }, t10 = { regex: "entr\xE9e", email: "adresse courriel", url: "URL", emoji: "emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "date-heure ISO", date: "date ISO", time: "heure ISO", duration: "dur\xE9e ISO", ipv4: "adresse IPv4", ipv6: "adresse IPv6", mac: "adresse MAC", cidrv4: "plage IPv4", cidrv6: "plage IPv6", base64: "cha\xEEne encod\xE9e en base64", base64url: "cha\xEEne encod\xE9e en base64url", json_string: "cha\xEEne JSON", e164: "num\xE9ro E.164", credit_card: "num\xE9ro de carte de cr\xE9dit", currency_code: "code de devise", iban: "IBAN", jwt: "JWT", template_literal: "entr\xE9e" }, i10 = { nan: "NaN" }, (r10) => {
      switch (r10.code) {
        case "invalid_type": {
          let e11 = i10[r10.expected] ?? r10.expected, t11 = eg(r10.input), n10 = i10[t11] ?? t11;
          if (/^[A-Z]/.test(r10.expected)) return `Entr\xE9e invalide : attendu instanceof ${r10.expected}, re\xE7u ${n10}`;
          return `Entr\xE9e invalide : attendu ${e11}, re\xE7u ${n10}`;
        }
        case "invalid_value":
          if (1 === r10.values.length) return `Entr\xE9e invalide : attendu ${K(r10.values[0])}`;
          return `Option invalide : attendu l'une des valeurs suivantes ${d(r10.values, "|")}`;
        case "too_big": {
          let t11 = r10.inclusive ? "\u2264" : "<", i11 = e10[r10.origin] ?? null;
          if (i11) return `Trop grand : attendu que ${r10.origin ?? "la valeur"} ait ${t11}${r10.maximum.toString()} ${i11.unit}`;
          return `Trop grand : attendu que ${r10.origin ?? "la valeur"} soit ${t11}${r10.maximum.toString()}`;
        }
        case "too_small": {
          let t11 = r10.inclusive ? "\u2265" : ">", i11 = e10[r10.origin] ?? null;
          if (i11) return `Trop petit : attendu que ${r10.origin} ait ${t11}${r10.minimum.toString()} ${i11.unit}`;
          return `Trop petit : attendu que ${r10.origin} soit ${t11}${r10.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === r10.format) return `Cha\xEEne invalide : doit commencer par "${r10.prefix}"`;
          if ("ends_with" === r10.format) return `Cha\xEEne invalide : doit se terminer par "${r10.suffix}"`;
          if ("includes" === r10.format) return `Cha\xEEne invalide : doit inclure "${r10.includes}"`;
          if ("regex" === r10.format) return `Cha\xEEne invalide : doit correspondre au motif ${r10.pattern}`;
          return `${t10[r10.format] ?? r10.format} invalide`;
        case "not_multiple_of":
          return `Nombre invalide : doit \xEAtre un multiple de ${r10.divisor}`;
        case "unrecognized_keys":
          return `Cl\xE9${r10.keys.length > 1 ? "s" : ""} non reconnue${r10.keys.length > 1 ? "s" : ""} : ${d(r10.keys, ", ")}`;
        case "invalid_key":
          return `Cl\xE9 invalide dans ${r10.origin}`;
        case "invalid_union":
        default:
          return "Entr\xE9e invalide";
        case "invalid_element":
          return `Valeur invalide dans ${r10.origin}`;
      }
    }) };
  }, "gu", 0, function() {
    let e10, t10, i10;
    return { localeError: (e10 = { string: { unit: "\u0A85\u0A95\u0ACD\u0AB7\u0AB0", verb: "\u0AB9\u0ACB\u0AB5\u0ABE \u0A9C\u0ACB\u0A88\u0A8F" }, file: { unit: "\u0AAC\u0ABE\u0AAF\u0A9F", verb: "\u0AB9\u0ACB\u0AB5\u0ABE \u0A9C\u0ACB\u0A88\u0A8F" }, array: { unit: "\u0A86\u0A87\u0A9F\u0AAE", verb: "\u0AB9\u0ACB\u0AB5\u0ABE \u0A9C\u0ACB\u0A88\u0A8F" }, set: { unit: "\u0A86\u0A87\u0A9F\u0AAE", verb: "\u0AB9\u0ACB\u0AB5\u0ABE \u0A9C\u0ACB\u0A88\u0A8F" }, map: { unit: "\u0A8F\u0AA8\u0ACD\u0A9F\u0ACD\u0AB0\u0AC0", verb: "\u0AB9\u0ACB\u0AB5\u0ABE \u0A9C\u0ACB\u0A88\u0A8F" } }, t10 = { regex: "\u0A87\u0AA8\u0AAA\u0AC1\u0A9F", email: "\u0A88\u0AAE\u0AC7\u0A87\u0AB2 \u0A8F\u0AA1\u0ACD\u0AB0\u0AC7\u0AB8", url: "URL", emoji: "\u0A87\u0AAE\u0ACB\u0A9C\u0AC0", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO \u0AA4\u0ABE\u0AB0\u0AC0\u0A96 \u0A85\u0AA8\u0AC7 \u0AB8\u0AAE\u0AAF", date: "ISO \u0AA4\u0ABE\u0AB0\u0AC0\u0A96", time: "ISO \u0AB8\u0AAE\u0AAF", duration: "ISO \u0A85\u0AB5\u0AA7\u0ABF", ipv4: "IPv4 \u0A8F\u0AA1\u0ACD\u0AB0\u0AC7\u0AB8", ipv6: "IPv6 \u0A8F\u0AA1\u0ACD\u0AB0\u0AC7\u0AB8", mac: "MAC \u0A8F\u0AA1\u0ACD\u0AB0\u0AC7\u0AB8", cidrv4: "IPv4 \u0AB6\u0ACD\u0AB0\u0AC7\u0AA3\u0AC0", cidrv6: "IPv6 \u0AB6\u0ACD\u0AB0\u0AC7\u0AA3\u0AC0", base64: "base64-\u0A8F\u0AA8\u0ACD\u0A95\u0ACB\u0AA1\u0AC7\u0AA1 \u0AB8\u0ACD\u0A9F\u0ACD\u0AB0\u0ABF\u0A82\u0A97", base64url: "base64url-\u0A8F\u0AA8\u0ACD\u0A95\u0ACB\u0AA1\u0AC7\u0AA1 \u0AB8\u0ACD\u0A9F\u0ACD\u0AB0\u0ABF\u0A82\u0A97", json_string: "JSON \u0AB8\u0ACD\u0A9F\u0ACD\u0AB0\u0ABF\u0A82\u0A97", e164: "E.164 \u0AA8\u0A82\u0AAC\u0AB0", credit_card: "\u0A95\u0ACD\u0AB0\u0AC7\u0AA1\u0ABF\u0A9F \u0A95\u0ABE\u0AB0\u0ACD\u0AA1 \u0AA8\u0A82\u0AAC\u0AB0", currency_code: "\u0A9A\u0AB2\u0AA3 \u0A95\u0ACB\u0AA1", iban: "IBAN", jwt: "JWT", template_literal: "\u0A87\u0AA8\u0AAA\u0AC1\u0A9F" }, i10 = { nan: "NaN" }, (r10) => {
      switch (r10.code) {
        case "invalid_type": {
          let e11 = i10[r10.expected] ?? r10.expected, t11 = eg(r10.input), n10 = i10[t11] ?? t11;
          return `\u0A85\u0AAE\u0ABE\u0AA8\u0ACD\u0AAF \u0A87\u0AA8\u0AAA\u0AC1\u0A9F: \u0A85\u0AAA\u0AC7\u0A95\u0ACD\u0AB7\u0ABF\u0AA4 ${e11}, \u0AAA\u0ACD\u0AB0\u0ABE\u0AAA\u0ACD\u0AA4 ${n10}`;
        }
        case "invalid_value":
          if (1 === r10.values.length) return `\u0A85\u0AAE\u0ABE\u0AA8\u0ACD\u0AAF \u0A87\u0AA8\u0AAA\u0AC1\u0A9F: \u0A85\u0AAA\u0AC7\u0A95\u0ACD\u0AB7\u0ABF\u0AA4 ${K(r10.values[0])}`;
          return `\u0A85\u0AAE\u0ABE\u0AA8\u0ACD\u0AAF \u0AB5\u0ABF\u0A95\u0AB2\u0ACD\u0AAA: ${d(r10.values, " | ")} \u0AAE\u0ABE\u0AA7\u0ACD\u0AAF\u0AAE\u0AA5\u0AC0 \u0A8F\u0A95 \u0A85\u0AAA\u0AC7\u0A95\u0ACD\u0AB7\u0ABF\u0AA4`;
        case "too_big": {
          let t11 = r10.inclusive ? "<=" : "<", i11 = e10[r10.origin] ?? null;
          if (i11) return `\u0A96\u0AC2\u0AAC \u0AAE\u0ACB\u0A9F\u0AC1\u0A82: ${r10.origin ?? "\u0AAE\u0AC2\u0AB2\u0ACD\u0AAF"} ${t11}${r10.maximum.toString()} ${i11.unit ?? "\u0A8F\u0AB2\u0ABF\u0AAE\u0AC7\u0AA8\u0ACD\u0A9F"} \u0AB9\u0ACB\u0AB5\u0ABE \u0A9C\u0ACB\u0A88\u0A8F`;
          return `\u0A96\u0AC2\u0AAC \u0AAE\u0ACB\u0A9F\u0AC1\u0A82: ${r10.origin ?? "\u0AAE\u0AC2\u0AB2\u0ACD\u0AAF"} ${t11}${r10.maximum.toString()} \u0AB9\u0ACB\u0AB5\u0AC1\u0A82 \u0A9C\u0ACB\u0A88\u0A8F`;
        }
        case "too_small": {
          let t11 = r10.inclusive ? ">=" : ">", i11 = e10[r10.origin] ?? null;
          if (i11) return `\u0A96\u0AC2\u0AAC \u0AA8\u0ABE\u0AA8\u0AC1\u0A82: ${r10.origin} ${t11}${r10.minimum.toString()} ${i11.unit} \u0AB9\u0ACB\u0AB5\u0ABE \u0A9C\u0ACB\u0A88\u0A8F`;
          return `\u0A96\u0AC2\u0AAC \u0AA8\u0ABE\u0AA8\u0AC1\u0A82: ${r10.origin} ${t11}${r10.minimum.toString()} \u0AB9\u0ACB\u0AB5\u0AC1\u0A82 \u0A9C\u0ACB\u0A88\u0A8F`;
        }
        case "invalid_format":
          if ("starts_with" === r10.format) return `\u0A85\u0AAE\u0ABE\u0AA8\u0ACD\u0AAF \u0AB8\u0ACD\u0A9F\u0ACD\u0AB0\u0ABF\u0A82\u0A97: "${r10.prefix}" \u0AA5\u0AC0 \u0AB6\u0AB0\u0AC2 \u0AA5\u0AB5\u0AC1\u0A82 \u0A9C\u0ACB\u0A88\u0A8F`;
          if ("ends_with" === r10.format) return `\u0A85\u0AAE\u0ABE\u0AA8\u0ACD\u0AAF \u0AB8\u0ACD\u0A9F\u0ACD\u0AB0\u0ABF\u0A82\u0A97: "${r10.suffix}" \u0AAA\u0AB0 \u0AB8\u0AAE\u0ABE\u0AAA\u0ACD\u0AA4 \u0AA5\u0AB5\u0AC1\u0A82 \u0A9C\u0ACB\u0A88\u0A8F`;
          if ("includes" === r10.format) return `\u0A85\u0AAE\u0ABE\u0AA8\u0ACD\u0AAF \u0AB8\u0ACD\u0A9F\u0ACD\u0AB0\u0ABF\u0A82\u0A97: "${r10.includes}" \u0AB6\u0ABE\u0AAE\u0AC7\u0AB2 \u0AB9\u0ACB\u0AB5\u0AC1\u0A82 \u0A9C\u0ACB\u0A88\u0A8F`;
          if ("regex" === r10.format) return `\u0A85\u0AAE\u0ABE\u0AA8\u0ACD\u0AAF \u0AB8\u0ACD\u0A9F\u0ACD\u0AB0\u0ABF\u0A82\u0A97: \u0AAA\u0AC7\u0A9F\u0AB0\u0ACD\u0AA8 ${r10.pattern} \u0AB8\u0ABE\u0AA5\u0AC7 \u0AAE\u0AC7\u0AB3 \u0A96\u0ABE\u0AB5\u0AC1\u0A82 \u0A9C\u0ACB\u0A88\u0A8F`;
          return `\u0A85\u0AAE\u0ABE\u0AA8\u0ACD\u0AAF ${t10[r10.format] ?? r10.format}`;
        case "not_multiple_of":
          return `\u0A85\u0AAE\u0ABE\u0AA8\u0ACD\u0AAF \u0AA8\u0A82\u0AAC\u0AB0: ${r10.divisor} \u0AA8\u0ACB \u0A97\u0AC1\u0AA3\u0ABE\u0A82\u0A95 \u0AB9\u0ACB\u0AB5\u0ACB \u0A9C\u0ACB\u0A88\u0A8F`;
        case "unrecognized_keys":
          return `\u0A93\u0AB3\u0A96\u0AC0 \u0AB6\u0A95\u0ABE\u0AA4\u0ABE \u0AA8\u0AB9\u0AC0\u0A82 \u0AA4\u0AC7 \u0A95\u0AC0${r10.keys.length > 1 ? "\u0A93" : ""}: ${d(r10.keys, ", ")}`;
        case "invalid_key":
          return `${r10.origin} \u0AAE\u0ABE\u0A82 \u0A85\u0AAE\u0ABE\u0AA8\u0ACD\u0AAF \u0A95\u0AC0`;
        case "invalid_union":
          if (r10.options && Array.isArray(r10.options) && r10.options.length > 0) {
            let e11 = r10.options.map((e12) => `'${e12}'`).join(" | ");
            return `\u0A85\u0AAE\u0ABE\u0AA8\u0ACD\u0AAF \u0AA1\u0ABF\u0AB8\u0ACD\u0A95\u0ACD\u0AB0\u0ABF\u0AAE\u0ABF\u0AA8\u0AC7\u0A9F\u0AB0 \u0AAE\u0AC2\u0AB2\u0ACD\u0AAF. \u0A85\u0AAA\u0AC7\u0A95\u0ACD\u0AB7\u0ABF\u0AA4 ${e11}`;
          }
          return "\u0A85\u0AAE\u0ABE\u0AA8\u0ACD\u0AAF \u0A87\u0AA8\u0AAA\u0AC1\u0A9F";
        case "invalid_element":
          return `${r10.origin} \u0AAE\u0ABE\u0A82 \u0A85\u0AAE\u0ABE\u0AA8\u0ACD\u0AAF \u0AAE\u0AC2\u0AB2\u0ACD\u0AAF`;
        default:
          return "\u0A85\u0AAE\u0ABE\u0AA8\u0ACD\u0AAF \u0A87\u0AA8\u0AAA\u0AC1\u0A9F";
      }
    }) };
  }, "he", 0, function() {
    let e10, t10, i10, r10, n10, a10, o10, u10, s10;
    return { localeError: (e10 = { string: { label: "\u05DE\u05D7\u05E8\u05D5\u05D6\u05EA", gender: "f" }, number: { label: "\u05DE\u05E1\u05E4\u05E8", gender: "m" }, boolean: { label: "\u05E2\u05E8\u05DA \u05D1\u05D5\u05DC\u05D9\u05D0\u05E0\u05D9", gender: "m" }, bigint: { label: "BigInt", gender: "m" }, date: { label: "\u05EA\u05D0\u05E8\u05D9\u05DA", gender: "m" }, array: { label: "\u05DE\u05E2\u05E8\u05DA", gender: "m" }, object: { label: "\u05D0\u05D5\u05D1\u05D9\u05D9\u05E7\u05D8", gender: "m" }, null: { label: "\u05E2\u05E8\u05DA \u05E8\u05D9\u05E7 (null)", gender: "m" }, undefined: { label: "\u05E2\u05E8\u05DA \u05DC\u05D0 \u05DE\u05D5\u05D2\u05D3\u05E8 (undefined)", gender: "m" }, symbol: { label: "\u05E1\u05D9\u05DE\u05D1\u05D5\u05DC (Symbol)", gender: "m" }, function: { label: "\u05E4\u05D5\u05E0\u05E7\u05E6\u05D9\u05D4", gender: "f" }, map: { label: "\u05DE\u05E4\u05D4 (Map)", gender: "f" }, set: { label: "\u05E7\u05D1\u05D5\u05E6\u05D4 (Set)", gender: "f" }, file: { label: "\u05E7\u05D5\u05D1\u05E5", gender: "m" }, promise: { label: "Promise", gender: "m" }, NaN: { label: "NaN", gender: "m" }, unknown: { label: "\u05E2\u05E8\u05DA \u05DC\u05D0 \u05D9\u05D3\u05D5\u05E2", gender: "m" }, value: { label: "\u05E2\u05E8\u05DA", gender: "m" } }, t10 = { string: { unit: "\u05EA\u05D5\u05D5\u05D9\u05DD", shortLabel: "\u05E7\u05E6\u05E8", longLabel: "\u05D0\u05E8\u05D5\u05DA" }, file: { unit: "\u05D1\u05D9\u05D9\u05D8\u05D9\u05DD", shortLabel: "\u05E7\u05D8\u05DF", longLabel: "\u05D2\u05D3\u05D5\u05DC" }, array: { unit: "\u05E4\u05E8\u05D9\u05D8\u05D9\u05DD", shortLabel: "\u05E7\u05D8\u05DF", longLabel: "\u05D2\u05D3\u05D5\u05DC" }, set: { unit: "\u05E4\u05E8\u05D9\u05D8\u05D9\u05DD", shortLabel: "\u05E7\u05D8\u05DF", longLabel: "\u05D2\u05D3\u05D5\u05DC" }, number: { unit: "", shortLabel: "\u05E7\u05D8\u05DF", longLabel: "\u05D2\u05D3\u05D5\u05DC" } }, i10 = (t11) => t11 ? e10[t11] : void 0, r10 = (t11) => {
      let r11 = i10(t11);
      return r11 ? r11.label : t11 ?? e10.unknown.label;
    }, n10 = (e11) => `\u05D4${r10(e11)}`, a10 = (e11) => {
      let t11 = i10(e11);
      return "f" === (t11?.gender ?? "m") ? "\u05E6\u05E8\u05D9\u05DB\u05D4 \u05DC\u05D4\u05D9\u05D5\u05EA" : "\u05E6\u05E8\u05D9\u05DA \u05DC\u05D4\u05D9\u05D5\u05EA";
    }, o10 = (e11) => e11 ? t10[e11] ?? null : null, u10 = { regex: { label: "\u05E7\u05DC\u05D8", gender: "m" }, email: { label: "\u05DB\u05EA\u05D5\u05D1\u05EA \u05D0\u05D9\u05DE\u05D9\u05D9\u05DC", gender: "f" }, url: { label: "\u05DB\u05EA\u05D5\u05D1\u05EA \u05E8\u05E9\u05EA", gender: "f" }, emoji: { label: "\u05D0\u05D9\u05DE\u05D5\u05D2'\u05D9", gender: "m" }, uuid: { label: "UUID", gender: "m" }, uuidv4: { label: "UUIDv4", gender: "m" }, uuidv6: { label: "UUIDv6", gender: "m" }, nanoid: { label: "nanoid", gender: "m" }, guid: { label: "GUID", gender: "m" }, cuid: { label: "cuid", gender: "m" }, cuid2: { label: "cuid2", gender: "m" }, ulid: { label: "ULID", gender: "m" }, xid: { label: "XID", gender: "m" }, ksuid: { label: "KSUID", gender: "m" }, datetime: { label: "\u05EA\u05D0\u05E8\u05D9\u05DA \u05D5\u05D6\u05DE\u05DF ISO", gender: "m" }, date: { label: "\u05EA\u05D0\u05E8\u05D9\u05DA ISO", gender: "m" }, time: { label: "\u05D6\u05DE\u05DF ISO", gender: "m" }, duration: { label: "\u05DE\u05E9\u05DA \u05D6\u05DE\u05DF ISO", gender: "m" }, ipv4: { label: "\u05DB\u05EA\u05D5\u05D1\u05EA IPv4", gender: "f" }, ipv6: { label: "\u05DB\u05EA\u05D5\u05D1\u05EA IPv6", gender: "f" }, mac: { label: "\u05DB\u05EA\u05D5\u05D1\u05EA MAC", gender: "f" }, cidrv4: { label: "\u05D8\u05D5\u05D5\u05D7 IPv4", gender: "m" }, cidrv6: { label: "\u05D8\u05D5\u05D5\u05D7 IPv6", gender: "m" }, base64: { label: "\u05DE\u05D7\u05E8\u05D5\u05D6\u05EA \u05D1\u05D1\u05E1\u05D9\u05E1 64", gender: "f" }, base64url: { label: "\u05DE\u05D7\u05E8\u05D5\u05D6\u05EA \u05D1\u05D1\u05E1\u05D9\u05E1 64 \u05DC\u05DB\u05EA\u05D5\u05D1\u05D5\u05EA \u05E8\u05E9\u05EA", gender: "f" }, json_string: { label: "\u05DE\u05D7\u05E8\u05D5\u05D6\u05EA JSON", gender: "f" }, e164: { label: "\u05DE\u05E1\u05E4\u05E8 E.164", gender: "m" }, credit_card: { label: "\u05DE\u05E1\u05E4\u05E8 \u05DB\u05E8\u05D8\u05D9\u05E1 \u05D0\u05E9\u05E8\u05D0\u05D9", gender: "m" }, currency_code: { label: "\u05E7\u05D5\u05D3 \u05DE\u05D8\u05D1\u05E2", gender: "m" }, iban: { label: "IBAN", gender: "m" }, jwt: { label: "JWT", gender: "m" }, template_literal: { label: "\u05E7\u05DC\u05D8", gender: "m" }, ends_with: { label: "\u05E7\u05DC\u05D8", gender: "m" }, includes: { label: "\u05E7\u05DC\u05D8", gender: "m" }, lowercase: { label: "\u05E7\u05DC\u05D8", gender: "m" }, starts_with: { label: "\u05E7\u05DC\u05D8", gender: "m" }, uppercase: { label: "\u05E7\u05DC\u05D8", gender: "m" } }, s10 = { nan: "NaN" }, (t11) => {
      switch (t11.code) {
        case "invalid_type": {
          let i11 = t11.expected, n11 = s10[i11 ?? ""] ?? r10(i11), a11 = eg(t11.input), o11 = s10[a11] ?? e10[a11]?.label ?? a11;
          if (/^[A-Z]/.test(t11.expected)) return `\u05E7\u05DC\u05D8 \u05DC\u05D0 \u05EA\u05E7\u05D9\u05DF: \u05E6\u05E8\u05D9\u05DA \u05DC\u05D4\u05D9\u05D5\u05EA instanceof ${t11.expected}, \u05D4\u05EA\u05E7\u05D1\u05DC ${o11}`;
          return `\u05E7\u05DC\u05D8 \u05DC\u05D0 \u05EA\u05E7\u05D9\u05DF: \u05E6\u05E8\u05D9\u05DA \u05DC\u05D4\u05D9\u05D5\u05EA ${n11}, \u05D4\u05EA\u05E7\u05D1\u05DC ${o11}`;
        }
        case "invalid_value": {
          if (1 === t11.values.length) return `\u05E2\u05E8\u05DA \u05DC\u05D0 \u05EA\u05E7\u05D9\u05DF: \u05D4\u05E2\u05E8\u05DA \u05D7\u05D9\u05D9\u05D1 \u05DC\u05D4\u05D9\u05D5\u05EA ${K(t11.values[0])}`;
          let e11 = t11.values.map((e12) => K(e12));
          if (2 === t11.values.length) return `\u05E2\u05E8\u05DA \u05DC\u05D0 \u05EA\u05E7\u05D9\u05DF: \u05D4\u05D0\u05E4\u05E9\u05E8\u05D5\u05D9\u05D5\u05EA \u05D4\u05DE\u05EA\u05D0\u05D9\u05DE\u05D5\u05EA \u05D4\u05DF ${e11[0]} \u05D0\u05D5 ${e11[1]}`;
          let i11 = e11[e11.length - 1], r11 = e11.slice(0, -1).join(", ");
          return `\u05E2\u05E8\u05DA \u05DC\u05D0 \u05EA\u05E7\u05D9\u05DF: \u05D4\u05D0\u05E4\u05E9\u05E8\u05D5\u05D9\u05D5\u05EA \u05D4\u05DE\u05EA\u05D0\u05D9\u05DE\u05D5\u05EA \u05D4\u05DF ${r11} \u05D0\u05D5 ${i11}`;
        }
        case "too_big": {
          let e11 = o10(t11.origin), i11 = n10(t11.origin ?? "value");
          if ("string" === t11.origin) return `${e11?.longLabel ?? "\u05D0\u05E8\u05D5\u05DA"} \u05DE\u05D3\u05D9: ${i11} \u05E6\u05E8\u05D9\u05DB\u05D4 \u05DC\u05D4\u05DB\u05D9\u05DC ${t11.maximum.toString()} ${e11?.unit ?? ""} ${t11.inclusive ? "\u05D0\u05D5 \u05E4\u05D7\u05D5\u05EA" : "\u05DC\u05DB\u05DC \u05D4\u05D9\u05D5\u05EA\u05E8"}`.trim();
          if ("number" === t11.origin) {
            let e12 = t11.inclusive ? `\u05E7\u05D8\u05DF \u05D0\u05D5 \u05E9\u05D5\u05D5\u05D4 \u05DC-${t11.maximum}` : `\u05E7\u05D8\u05DF \u05DE-${t11.maximum}`;
            return `\u05D2\u05D3\u05D5\u05DC \u05DE\u05D3\u05D9: ${i11} \u05E6\u05E8\u05D9\u05DA \u05DC\u05D4\u05D9\u05D5\u05EA ${e12}`;
          }
          if ("array" === t11.origin || "set" === t11.origin) {
            let r12 = "set" === t11.origin ? "\u05E6\u05E8\u05D9\u05DB\u05D4" : "\u05E6\u05E8\u05D9\u05DA", n11 = t11.inclusive ? `${t11.maximum} ${e11?.unit ?? ""} \u05D0\u05D5 \u05E4\u05D7\u05D5\u05EA` : `\u05E4\u05D7\u05D5\u05EA \u05DE-${t11.maximum} ${e11?.unit ?? ""}`;
            return `\u05D2\u05D3\u05D5\u05DC \u05DE\u05D3\u05D9: ${i11} ${r12} \u05DC\u05D4\u05DB\u05D9\u05DC ${n11}`.trim();
          }
          let r11 = t11.inclusive ? "<=" : "<", u11 = a10(t11.origin ?? "value");
          if (e11?.unit) return `${e11.longLabel} \u05DE\u05D3\u05D9: ${i11} ${u11} ${r11}${t11.maximum.toString()} ${e11.unit}`;
          return `${e11?.longLabel ?? "\u05D2\u05D3\u05D5\u05DC"} \u05DE\u05D3\u05D9: ${i11} ${u11} ${r11}${t11.maximum.toString()}`;
        }
        case "too_small": {
          let e11 = o10(t11.origin), i11 = n10(t11.origin ?? "value");
          if ("string" === t11.origin) return `${e11?.shortLabel ?? "\u05E7\u05E6\u05E8"} \u05DE\u05D3\u05D9: ${i11} \u05E6\u05E8\u05D9\u05DB\u05D4 \u05DC\u05D4\u05DB\u05D9\u05DC ${t11.minimum.toString()} ${e11?.unit ?? ""} ${t11.inclusive ? "\u05D0\u05D5 \u05D9\u05D5\u05EA\u05E8" : "\u05DC\u05E4\u05D7\u05D5\u05EA"}`.trim();
          if ("number" === t11.origin) {
            let e12 = t11.inclusive ? `\u05D2\u05D3\u05D5\u05DC \u05D0\u05D5 \u05E9\u05D5\u05D5\u05D4 \u05DC-${t11.minimum}` : `\u05D2\u05D3\u05D5\u05DC \u05DE-${t11.minimum}`;
            return `\u05E7\u05D8\u05DF \u05DE\u05D3\u05D9: ${i11} \u05E6\u05E8\u05D9\u05DA \u05DC\u05D4\u05D9\u05D5\u05EA ${e12}`;
          }
          if ("array" === t11.origin || "set" === t11.origin) {
            let r12 = "set" === t11.origin ? "\u05E6\u05E8\u05D9\u05DB\u05D4" : "\u05E6\u05E8\u05D9\u05DA";
            if (1 === t11.minimum && t11.inclusive) {
              let e12 = (t11.origin, "\u05DC\u05E4\u05D7\u05D5\u05EA \u05E4\u05E8\u05D9\u05D8 \u05D0\u05D7\u05D3");
              return `\u05E7\u05D8\u05DF \u05DE\u05D3\u05D9: ${i11} ${r12} \u05DC\u05D4\u05DB\u05D9\u05DC ${e12}`;
            }
            let n11 = t11.inclusive ? `${t11.minimum} ${e11?.unit ?? ""} \u05D0\u05D5 \u05D9\u05D5\u05EA\u05E8` : `\u05D9\u05D5\u05EA\u05E8 \u05DE-${t11.minimum} ${e11?.unit ?? ""}`;
            return `\u05E7\u05D8\u05DF \u05DE\u05D3\u05D9: ${i11} ${r12} \u05DC\u05D4\u05DB\u05D9\u05DC ${n11}`.trim();
          }
          let r11 = t11.inclusive ? ">=" : ">", u11 = a10(t11.origin ?? "value");
          if (e11?.unit) return `${e11.shortLabel} \u05DE\u05D3\u05D9: ${i11} ${u11} ${r11}${t11.minimum.toString()} ${e11.unit}`;
          return `${e11?.shortLabel ?? "\u05E7\u05D8\u05DF"} \u05DE\u05D3\u05D9: ${i11} ${u11} ${r11}${t11.minimum.toString()}`;
        }
        case "invalid_format": {
          if ("starts_with" === t11.format) return `\u05D4\u05DE\u05D7\u05E8\u05D5\u05D6\u05EA \u05D7\u05D9\u05D9\u05D1\u05EA \u05DC\u05D4\u05EA\u05D7\u05D9\u05DC \u05D1 "${t11.prefix}"`;
          if ("ends_with" === t11.format) return `\u05D4\u05DE\u05D7\u05E8\u05D5\u05D6\u05EA \u05D7\u05D9\u05D9\u05D1\u05EA \u05DC\u05D4\u05E1\u05EA\u05D9\u05D9\u05DD \u05D1 "${t11.suffix}"`;
          if ("includes" === t11.format) return `\u05D4\u05DE\u05D7\u05E8\u05D5\u05D6\u05EA \u05D7\u05D9\u05D9\u05D1\u05EA \u05DC\u05DB\u05DC\u05D5\u05DC "${t11.includes}"`;
          if ("regex" === t11.format) return `\u05D4\u05DE\u05D7\u05E8\u05D5\u05D6\u05EA \u05D7\u05D9\u05D9\u05D1\u05EA \u05DC\u05D4\u05EA\u05D0\u05D9\u05DD \u05DC\u05EA\u05D1\u05E0\u05D9\u05EA ${t11.pattern}`;
          let e11 = u10[t11.format], i11 = e11?.label ?? t11.format, r11 = e11?.gender ?? "m";
          return `${i11} \u05DC\u05D0 ${"f" === r11 ? "\u05EA\u05E7\u05D9\u05E0\u05D4" : "\u05EA\u05E7\u05D9\u05DF"}`;
        }
        case "not_multiple_of":
          return `\u05DE\u05E1\u05E4\u05E8 \u05DC\u05D0 \u05EA\u05E7\u05D9\u05DF: \u05D7\u05D9\u05D9\u05D1 \u05DC\u05D4\u05D9\u05D5\u05EA \u05DE\u05DB\u05E4\u05DC\u05D4 \u05E9\u05DC ${t11.divisor}`;
        case "unrecognized_keys":
          return `\u05DE\u05E4\u05EA\u05D7${t11.keys.length > 1 ? "\u05D5\u05EA" : ""} \u05DC\u05D0 \u05DE\u05D6\u05D5\u05D4${t11.keys.length > 1 ? "\u05D9\u05DD" : "\u05D4"}: ${d(t11.keys, ", ")}`;
        case "invalid_key":
          return "\u05E9\u05D3\u05D4 \u05DC\u05D0 \u05EA\u05E7\u05D9\u05DF \u05D1\u05D0\u05D5\u05D1\u05D9\u05D9\u05E7\u05D8";
        case "invalid_union":
        default:
          return "\u05E7\u05DC\u05D8 \u05DC\u05D0 \u05EA\u05E7\u05D9\u05DF";
        case "invalid_element": {
          let e11 = n10(t11.origin ?? "array");
          return `\u05E2\u05E8\u05DA \u05DC\u05D0 \u05EA\u05E7\u05D9\u05DF \u05D1${e11}`;
        }
      }
    }) };
  }, "hi", 0, function() {
    let e10, t10, i10;
    return { localeError: (e10 = { string: { unit: "\u0905\u0915\u094D\u0937\u0930", verb: "\u0930\u0916\u0928\u0947 \u0915\u0947 \u0932\u093F\u090F" }, file: { unit: "\u092C\u093E\u0907\u091F\u094D\u0938", verb: "\u0930\u0916\u0928\u0947 \u0915\u0947 \u0932\u093F\u090F" }, array: { unit: "\u0924\u0924\u094D\u0935", verb: "\u0930\u0916\u0928\u0947 \u0915\u0947 \u0932\u093F\u090F" }, set: { unit: "\u0924\u0924\u094D\u0935", verb: "\u0930\u0916\u0928\u0947 \u0915\u0947 \u0932\u093F\u090F" }, map: { unit: "\u092A\u094D\u0930\u0935\u093F\u0937\u094D\u091F\u093F\u092F\u093E\u0901", verb: "\u0930\u0916\u0928\u0947 \u0915\u0947 \u0932\u093F\u090F" } }, t10 = { regex: "\u0907\u0928\u092A\u0941\u091F", email: "\u0908\u092E\u0947\u0932 \u092A\u0924\u093E", url: "URL", emoji: "\u0907\u092E\u094B\u091C\u0940", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO \u0924\u093F\u0925\u093F \u0914\u0930 \u0938\u092E\u092F", date: "ISO \u0924\u093F\u0925\u093F", time: "ISO \u0938\u092E\u092F", duration: "ISO \u0905\u0935\u0927\u093F", ipv4: "IPv4 \u092A\u0924\u093E", ipv6: "IPv6 \u092A\u0924\u093E", mac: "MAC \u092A\u0924\u093E", cidrv4: "IPv4 \u0936\u094D\u0930\u0947\u0923\u0940", cidrv6: "IPv6 \u0936\u094D\u0930\u0947\u0923\u0940", base64: "Base64-\u090F\u0928\u094D\u0915\u094B\u0921\u0947\u0921 \u0938\u094D\u091F\u094D\u0930\u093F\u0902\u0917", base64url: "Base64URL-\u090F\u0928\u094D\u0915\u094B\u0921\u0947\u0921 \u0938\u094D\u091F\u094D\u0930\u093F\u0902\u0917", json_string: "JSON \u0938\u094D\u091F\u094D\u0930\u093F\u0902\u0917", e164: "E.164 \u0938\u0902\u0916\u094D\u092F\u093E", credit_card: "\u0915\u094D\u0930\u0947\u0921\u093F\u091F \u0915\u093E\u0930\u094D\u0921 \u0938\u0902\u0916\u094D\u092F\u093E", currency_code: "\u092E\u0941\u0926\u094D\u0930\u093E \u0915\u094B\u0921", iban: "IBAN", jwt: "JWT", template_literal: "\u0907\u0928\u092A\u0941\u091F" }, i10 = { nan: "NaN" }, (r10) => {
      switch (r10.code) {
        case "invalid_type": {
          let e11 = i10[r10.expected] ?? r10.expected, t11 = eg(r10.input), n10 = i10[t11] ?? t11;
          return `\u0905\u092E\u093E\u0928\u094D\u092F \u0907\u0928\u092A\u0941\u091F: \u0905\u092A\u0947\u0915\u094D\u0937\u093F\u0924 ${e11}, \u092A\u094D\u0930\u093E\u092A\u094D\u0924 ${n10}`;
        }
        case "invalid_value":
          if (1 === r10.values.length) return `\u0905\u092E\u093E\u0928\u094D\u092F \u0907\u0928\u092A\u0941\u091F: \u0905\u092A\u0947\u0915\u094D\u0937\u093F\u0924 ${K(r10.values[0])}`;
          return `\u0905\u092E\u093E\u0928\u094D\u092F \u0935\u093F\u0915\u0932\u094D\u092A: \u0905\u092A\u0947\u0915\u094D\u0937\u093F\u0924 \u092E\u093E\u0928\u094B\u0902 \u092E\u0947\u0902 \u0938\u0947 \u090F\u0915 ${d(r10.values, "|")}`;
        case "too_big": {
          let t11 = r10.inclusive ? "<=" : "<", i11 = e10[r10.origin] ?? null;
          if (i11) return `\u092C\u0939\u0941\u0924 \u092C\u0921\u093C\u093E: \u0905\u092A\u0947\u0915\u094D\u0937\u093F\u0924 \u0925\u093E \u0915\u093F ${r10.origin ?? "\u092E\u093E\u0928"} \u092E\u0947\u0902 ${t11}${r10.maximum} ${i11.unit} \u0939\u094B\u0902`;
          return `\u092C\u0939\u0941\u0924 \u092C\u0921\u093C\u093E: \u0905\u092A\u0947\u0915\u094D\u0937\u093F\u0924 \u0925\u093E \u0915\u093F ${r10.origin ?? "\u092E\u093E\u0928"} ${t11}${r10.maximum} \u0939\u094B`;
        }
        case "too_small": {
          let t11 = r10.inclusive ? ">=" : ">", i11 = e10[r10.origin] ?? null;
          if (i11) return `\u092C\u0939\u0941\u0924 \u091B\u094B\u091F\u093E: \u0905\u092A\u0947\u0915\u094D\u0937\u093F\u0924 \u0925\u093E \u0915\u093F ${r10.origin} \u092E\u0947\u0902 ${t11}${r10.minimum} ${i11.unit} \u0939\u094B\u0902`;
          return `\u092C\u0939\u0941\u0924 \u091B\u094B\u091F\u093E: \u0905\u092A\u0947\u0915\u094D\u0937\u093F\u0924 \u0925\u093E \u0915\u093F ${r10.origin} ${t11}${r10.minimum} \u0939\u094B`;
        }
        case "invalid_format":
          if ("starts_with" === r10.format) return `\u0905\u092E\u093E\u0928\u094D\u092F \u0938\u094D\u091F\u094D\u0930\u093F\u0902\u0917: "${r10.prefix}" \u0938\u0947 \u0936\u0941\u0930\u0942 \u0939\u094B\u0928\u093E \u091A\u093E\u0939\u093F\u090F`;
          if ("ends_with" === r10.format) return `\u0905\u092E\u093E\u0928\u094D\u092F \u0938\u094D\u091F\u094D\u0930\u093F\u0902\u0917: "${r10.suffix}" \u092A\u0930 \u0938\u092E\u093E\u092A\u094D\u0924 \u0939\u094B\u0928\u093E \u091A\u093E\u0939\u093F\u090F`;
          if ("includes" === r10.format) return `\u0905\u092E\u093E\u0928\u094D\u092F \u0938\u094D\u091F\u094D\u0930\u093F\u0902\u0917: \u0907\u0938\u092E\u0947\u0902 "${r10.includes}" \u0936\u093E\u092E\u093F\u0932 \u0939\u094B\u0928\u093E \u091A\u093E\u0939\u093F\u090F`;
          if ("regex" === r10.format) return `\u0905\u092E\u093E\u0928\u094D\u092F \u0938\u094D\u091F\u094D\u0930\u093F\u0902\u0917: \u092A\u0948\u091F\u0930\u094D\u0928 ${r10.pattern} \u0938\u0947 \u092E\u0947\u0932 \u0916\u093E\u0928\u093E \u091A\u093E\u0939\u093F\u090F`;
          return `\u0905\u092E\u093E\u0928\u094D\u092F ${t10[r10.format] ?? r10.format}`;
        case "not_multiple_of":
          return `\u0905\u092E\u093E\u0928\u094D\u092F \u0938\u0902\u0916\u094D\u092F\u093E: \u092F\u0939 ${r10.divisor} \u0915\u093E \u0917\u0941\u0923\u091C \u0939\u094B\u0928\u093E \u091A\u093E\u0939\u093F\u090F`;
        case "unrecognized_keys":
          return `\u0905\u092A\u0930\u093F\u091A\u093F\u0924 \u0915\u0941\u0902\u091C\u0940${r10.keys.length > 1 ? "\u092F\u093E\u0901" : ""}: ${d(r10.keys, ", ")}`;
        case "invalid_key":
          return `\u0905\u092E\u093E\u0928\u094D\u092F \u0915\u0941\u0902\u091C\u0940: ${r10.origin} \u092E\u0947\u0902`;
        case "invalid_union":
          if (r10.options && Array.isArray(r10.options) && r10.options.length > 0) {
            let e11 = r10.options.map((e12) => `'${e12}'`).join(" | ");
            return `\u0905\u092E\u093E\u0928\u094D\u092F \u0921\u093F\u0938\u094D\u0915\u094D\u0930\u093F\u092E\u093F\u0928\u0947\u091F\u0930 \u092E\u093E\u0928: \u0905\u092A\u0947\u0915\u094D\u0937\u093F\u0924 ${e11}`;
          }
          return "\u0905\u092E\u093E\u0928\u094D\u092F \u0907\u0928\u092A\u0941\u091F";
        case "invalid_element":
          return `\u0905\u092E\u093E\u0928\u094D\u092F \u092E\u093E\u0928: ${r10.origin} \u092E\u0947\u0902`;
        default:
          return "\u0905\u092E\u093E\u0928\u094D\u092F \u0907\u0928\u092A\u0941\u091F";
      }
    }) };
  }, "hr", 0, function() {
    let e10, t10, i10;
    return { localeError: (e10 = { string: { unit: "znakova", verb: "imati" }, file: { unit: "bajtova", verb: "imati" }, array: { unit: "stavki", verb: "imati" }, set: { unit: "stavki", verb: "imati" } }, t10 = { regex: "unos", email: "email adresa", url: "URL", emoji: "emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO datum i vrijeme", date: "ISO datum", time: "ISO vrijeme", duration: "ISO trajanje", ipv4: "IPv4 adresa", ipv6: "IPv6 adresa", mac: "MAC adresa", cidrv4: "IPv4 raspon", cidrv6: "IPv6 raspon", base64: "base64 kodirani tekst", base64url: "base64url kodirani tekst", json_string: "JSON tekst", e164: "E.164 broj", credit_card: "broj kreditne kartice", currency_code: "kod valute", iban: "IBAN", jwt: "JWT", template_literal: "unos" }, i10 = { nan: "NaN", string: "tekst", number: "broj", boolean: "boolean", array: "niz", object: "objekt", set: "skup", file: "datoteka", date: "datum", bigint: "bigint", symbol: "simbol", undefined: "undefined", null: "null", function: "funkcija", map: "mapa" }, (r10) => {
      switch (r10.code) {
        case "invalid_type": {
          let e11 = i10[r10.expected] ?? r10.expected, t11 = eg(r10.input), n10 = i10[t11] ?? t11;
          if (/^[A-Z]/.test(r10.expected)) return `Neispravan unos: o\u010Dekuje se instanceof ${r10.expected}, a primljeno je ${n10}`;
          return `Neispravan unos: o\u010Dekuje se ${e11}, a primljeno je ${n10}`;
        }
        case "invalid_value":
          if (1 === r10.values.length) return `Neispravna vrijednost: o\u010Dekivano ${K(r10.values[0])}`;
          return `Neispravna opcija: o\u010Dekivano jedno od ${d(r10.values, "|")}`;
        case "too_big": {
          let t11 = r10.inclusive ? "<=" : "<", n10 = e10[r10.origin] ?? null, a10 = i10[r10.origin] ?? r10.origin;
          if (n10) return `Preveliko: o\u010Dekivano da ${a10 ?? "vrijednost"} ima ${t11}${r10.maximum.toString()} ${n10.unit ?? "elemenata"}`;
          return `Preveliko: o\u010Dekivano da ${a10 ?? "vrijednost"} bude ${t11}${r10.maximum.toString()}`;
        }
        case "too_small": {
          let t11 = r10.inclusive ? ">=" : ">", n10 = e10[r10.origin] ?? null, a10 = i10[r10.origin] ?? r10.origin;
          if (n10) return `Premalo: o\u010Dekivano da ${a10} ima ${t11}${r10.minimum.toString()} ${n10.unit}`;
          return `Premalo: o\u010Dekivano da ${a10} bude ${t11}${r10.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === r10.format) return `Neispravan tekst: mora zapo\u010Dinjati s "${r10.prefix}"`;
          if ("ends_with" === r10.format) return `Neispravan tekst: mora zavr\u0161avati s "${r10.suffix}"`;
          if ("includes" === r10.format) return `Neispravan tekst: mora sadr\u017Eavati "${r10.includes}"`;
          if ("regex" === r10.format) return `Neispravan tekst: mora odgovarati uzorku ${r10.pattern}`;
          return `Neispravna ${t10[r10.format] ?? r10.format}`;
        case "not_multiple_of":
          return `Neispravan broj: mora biti vi\u0161ekratnik od ${r10.divisor}`;
        case "unrecognized_keys":
          return `Neprepoznat${r10.keys.length > 1 ? "i klju\u010Devi" : " klju\u010D"}: ${d(r10.keys, ", ")}`;
        case "invalid_key":
          return `Neispravan klju\u010D u ${i10[r10.origin] ?? r10.origin}`;
        case "invalid_union":
        default:
          return "Neispravan unos";
        case "invalid_element":
          return `Neispravna vrijednost u ${i10[r10.origin] ?? r10.origin}`;
      }
    }) };
  }, "hu", 0, function() {
    let e10, t10, i10;
    return { localeError: (e10 = { string: { unit: "karakter", verb: "legyen" }, file: { unit: "byte", verb: "legyen" }, array: { unit: "elem", verb: "legyen" }, set: { unit: "elem", verb: "legyen" }, map: { unit: "elem", verb: "legyen" } }, t10 = { regex: "bemenet", email: "email c\xEDm", url: "URL", emoji: "emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO id\u0151b\xE9lyeg", date: "ISO d\xE1tum", time: "ISO id\u0151", duration: "ISO id\u0151intervallum", ipv4: "IPv4 c\xEDm", ipv6: "IPv6 c\xEDm", mac: "MAC c\xEDm", cidrv4: "IPv4 tartom\xE1ny", cidrv6: "IPv6 tartom\xE1ny", base64: "base64-k\xF3dolt string", base64url: "base64url-k\xF3dolt string", json_string: "JSON string", e164: "E.164 sz\xE1m", credit_card: "hitelk\xE1rtyasz\xE1m", currency_code: "p\xE9nznemk\xF3d", iban: "IBAN", jwt: "JWT", template_literal: "bemenet" }, i10 = { nan: "NaN", number: "sz\xE1m", array: "t\xF6mb" }, (r10) => {
      switch (r10.code) {
        case "invalid_type": {
          let e11 = i10[r10.expected] ?? r10.expected, t11 = eg(r10.input), n10 = i10[t11] ?? t11;
          if (/^[A-Z]/.test(r10.expected)) return `\xC9rv\xE9nytelen bemenet: a v\xE1rt \xE9rt\xE9k instanceof ${r10.expected}, a kapott \xE9rt\xE9k ${n10}`;
          return `\xC9rv\xE9nytelen bemenet: a v\xE1rt \xE9rt\xE9k ${e11}, a kapott \xE9rt\xE9k ${n10}`;
        }
        case "invalid_value":
          if (1 === r10.values.length) return `\xC9rv\xE9nytelen bemenet: a v\xE1rt \xE9rt\xE9k ${K(r10.values[0])}`;
          return `\xC9rv\xE9nytelen opci\xF3: valamelyik \xE9rt\xE9k v\xE1rt ${d(r10.values, "|")}`;
        case "too_big": {
          let t11 = r10.inclusive ? "<=" : "<", i11 = e10[r10.origin] ?? null;
          if (i11) return `T\xFAl nagy: ${r10.origin ?? "\xE9rt\xE9k"} m\xE9rete t\xFAl nagy ${t11}${r10.maximum.toString()} ${i11.unit ?? "elem"}`;
          return `T\xFAl nagy: a bemeneti \xE9rt\xE9k ${r10.origin ?? "\xE9rt\xE9k"} t\xFAl nagy: ${t11}${r10.maximum.toString()}`;
        }
        case "too_small": {
          let t11 = r10.inclusive ? ">=" : ">", i11 = e10[r10.origin] ?? null;
          if (i11) return `T\xFAl kicsi: a bemeneti \xE9rt\xE9k ${r10.origin} m\xE9rete t\xFAl kicsi ${t11}${r10.minimum.toString()} ${i11.unit}`;
          return `T\xFAl kicsi: a bemeneti \xE9rt\xE9k ${r10.origin} t\xFAl kicsi ${t11}${r10.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === r10.format) return `\xC9rv\xE9nytelen string: "${r10.prefix}" \xE9rt\xE9kkel kell kezd\u0151dnie`;
          if ("ends_with" === r10.format) return `\xC9rv\xE9nytelen string: "${r10.suffix}" \xE9rt\xE9kkel kell v\xE9gz\u0151dnie`;
          if ("includes" === r10.format) return `\xC9rv\xE9nytelen string: "${r10.includes}" \xE9rt\xE9ket kell tartalmaznia`;
          if ("regex" === r10.format) return `\xC9rv\xE9nytelen string: ${r10.pattern} mint\xE1nak kell megfelelnie`;
          return `\xC9rv\xE9nytelen ${t10[r10.format] ?? r10.format}`;
        case "not_multiple_of":
          return `\xC9rv\xE9nytelen sz\xE1m: ${r10.divisor} t\xF6bbsz\xF6r\xF6s\xE9nek kell lennie`;
        case "unrecognized_keys":
          return `Ismeretlen kulcs${r10.keys.length > 1 ? "s" : ""}: ${d(r10.keys, ", ")}`;
        case "invalid_key":
          return `\xC9rv\xE9nytelen kulcs ${r10.origin}`;
        case "invalid_union":
        default:
          return "\xC9rv\xE9nytelen bemenet";
        case "invalid_element":
          return `\xC9rv\xE9nytelen \xE9rt\xE9k: ${r10.origin}`;
      }
    }) };
  }, "hy", 0, function() {
    let e10, t10, i10;
    return { localeError: (e10 = { string: { unit: { one: "\u0576\u0577\u0561\u0576", many: "\u0576\u0577\u0561\u0576\u0576\u0565\u0580" }, verb: "\u0578\u0582\u0576\u0565\u0576\u0561\u056C" }, file: { unit: { one: "\u0562\u0561\u0575\u0569", many: "\u0562\u0561\u0575\u0569\u0565\u0580" }, verb: "\u0578\u0582\u0576\u0565\u0576\u0561\u056C" }, array: { unit: { one: "\u057F\u0561\u0580\u0580", many: "\u057F\u0561\u0580\u0580\u0565\u0580" }, verb: "\u0578\u0582\u0576\u0565\u0576\u0561\u056C" }, set: { unit: { one: "\u057F\u0561\u0580\u0580", many: "\u057F\u0561\u0580\u0580\u0565\u0580" }, verb: "\u0578\u0582\u0576\u0565\u0576\u0561\u056C" }, map: { unit: { one: "\u057F\u0561\u0580\u0580", many: "\u057F\u0561\u0580\u0580\u0565\u0580" }, verb: "\u0578\u0582\u0576\u0565\u0576\u0561\u056C" } }, t10 = { regex: "\u0574\u0578\u0582\u057F\u0584", email: "\u0567\u056C. \u0570\u0561\u057D\u0581\u0565", url: "URL", emoji: "\u0567\u0574\u0578\u057B\u056B", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO \u0561\u0574\u057D\u0561\u0569\u056B\u057E \u0587 \u056A\u0561\u0574", date: "ISO \u0561\u0574\u057D\u0561\u0569\u056B\u057E", time: "ISO \u056A\u0561\u0574", duration: "ISO \u057F\u0587\u0578\u0572\u0578\u0582\u0569\u0575\u0578\u0582\u0576", ipv4: "IPv4 \u0570\u0561\u057D\u0581\u0565", ipv6: "IPv6 \u0570\u0561\u057D\u0581\u0565", mac: "MAC \u0570\u0561\u057D\u0581\u0565", cidrv4: "IPv4 \u0574\u056B\u057B\u0561\u056F\u0561\u0575\u0584", cidrv6: "IPv6 \u0574\u056B\u057B\u0561\u056F\u0561\u0575\u0584", base64: "base64 \u0571\u0587\u0561\u0579\u0561\u0583\u0578\u057E \u057F\u0578\u0572", base64url: "base64url \u0571\u0587\u0561\u0579\u0561\u0583\u0578\u057E \u057F\u0578\u0572", json_string: "JSON \u057F\u0578\u0572", e164: "E.164 \u0570\u0561\u0574\u0561\u0580", credit_card: "\u056F\u0580\u0565\u0564\u056B\u057F \u0584\u0561\u0580\u057F\u056B \u0570\u0561\u0574\u0561\u0580", currency_code: "\u0561\u0580\u056A\u0578\u0582\u0575\u0569\u056B \u056F\u0578\u0564", iban: "IBAN", jwt: "JWT", template_literal: "\u0574\u0578\u0582\u057F\u0584" }, i10 = { nan: "NaN", number: "\u0569\u056B\u057E", array: "\u0566\u0561\u0576\u0563\u057E\u0561\u056E" }, (r10) => {
      switch (r10.code) {
        case "invalid_type": {
          let e11 = i10[r10.expected] ?? r10.expected, t11 = eg(r10.input), n10 = i10[t11] ?? t11;
          if (/^[A-Z]/.test(r10.expected)) return `\u054D\u056D\u0561\u056C \u0574\u0578\u0582\u057F\u0584\u0561\u0563\u0580\u0578\u0582\u0574\u2024 \u057D\u057A\u0561\u057D\u057E\u0578\u0582\u0574 \u0567\u0580 instanceof ${r10.expected}, \u057D\u057F\u0561\u0581\u057E\u0565\u056C \u0567 ${n10}`;
          return `\u054D\u056D\u0561\u056C \u0574\u0578\u0582\u057F\u0584\u0561\u0563\u0580\u0578\u0582\u0574\u2024 \u057D\u057A\u0561\u057D\u057E\u0578\u0582\u0574 \u0567\u0580 ${e11}, \u057D\u057F\u0561\u0581\u057E\u0565\u056C \u0567 ${n10}`;
        }
        case "invalid_value":
          if (1 === r10.values.length) return `\u054D\u056D\u0561\u056C \u0574\u0578\u0582\u057F\u0584\u0561\u0563\u0580\u0578\u0582\u0574\u2024 \u057D\u057A\u0561\u057D\u057E\u0578\u0582\u0574 \u0567\u0580 ${K(r10.values[1])}`;
          return `\u054D\u056D\u0561\u056C \u057F\u0561\u0580\u0562\u0565\u0580\u0561\u056F\u2024 \u057D\u057A\u0561\u057D\u057E\u0578\u0582\u0574 \u0567\u0580 \u0570\u0565\u057F\u0587\u0575\u0561\u056C\u0576\u0565\u0580\u056B\u0581 \u0574\u0565\u056F\u0568\u055D ${d(r10.values, "|")}`;
        case "too_big": {
          let t11 = r10.inclusive ? "<=" : "<", i11 = e10[r10.origin] ?? null;
          if (i11) {
            let e11 = ae(Number(r10.maximum), i11.unit.one, i11.unit.many);
            return `\u0549\u0561\u0583\u0561\u0566\u0561\u0576\u0581 \u0574\u0565\u056E \u0561\u0580\u056A\u0565\u0584\u2024 \u057D\u057A\u0561\u057D\u057E\u0578\u0582\u0574 \u0567, \u0578\u0580 ${at(r10.origin ?? "\u0561\u0580\u056A\u0565\u0584")} \u056F\u0578\u0582\u0576\u0565\u0576\u0561 ${t11}${r10.maximum.toString()} ${e11}`;
          }
          return `\u0549\u0561\u0583\u0561\u0566\u0561\u0576\u0581 \u0574\u0565\u056E \u0561\u0580\u056A\u0565\u0584\u2024 \u057D\u057A\u0561\u057D\u057E\u0578\u0582\u0574 \u0567, \u0578\u0580 ${at(r10.origin ?? "\u0561\u0580\u056A\u0565\u0584")} \u056C\u056B\u0576\u056B ${t11}${r10.maximum.toString()}`;
        }
        case "too_small": {
          let t11 = r10.inclusive ? ">=" : ">", i11 = e10[r10.origin] ?? null;
          if (i11) {
            let e11 = ae(Number(r10.minimum), i11.unit.one, i11.unit.many);
            return `\u0549\u0561\u0583\u0561\u0566\u0561\u0576\u0581 \u0583\u0578\u0584\u0580 \u0561\u0580\u056A\u0565\u0584\u2024 \u057D\u057A\u0561\u057D\u057E\u0578\u0582\u0574 \u0567, \u0578\u0580 ${at(r10.origin)} \u056F\u0578\u0582\u0576\u0565\u0576\u0561 ${t11}${r10.minimum.toString()} ${e11}`;
          }
          return `\u0549\u0561\u0583\u0561\u0566\u0561\u0576\u0581 \u0583\u0578\u0584\u0580 \u0561\u0580\u056A\u0565\u0584\u2024 \u057D\u057A\u0561\u057D\u057E\u0578\u0582\u0574 \u0567, \u0578\u0580 ${at(r10.origin)} \u056C\u056B\u0576\u056B ${t11}${r10.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === r10.format) return `\u054D\u056D\u0561\u056C \u057F\u0578\u0572\u2024 \u057A\u0565\u057F\u0584 \u0567 \u057D\u056F\u057D\u057E\u056B "${r10.prefix}"-\u0578\u057E`;
          if ("ends_with" === r10.format) return `\u054D\u056D\u0561\u056C \u057F\u0578\u0572\u2024 \u057A\u0565\u057F\u0584 \u0567 \u0561\u057E\u0561\u0580\u057F\u057E\u056B "${r10.suffix}"-\u0578\u057E`;
          if ("includes" === r10.format) return `\u054D\u056D\u0561\u056C \u057F\u0578\u0572\u2024 \u057A\u0565\u057F\u0584 \u0567 \u057A\u0561\u0580\u0578\u0582\u0576\u0561\u056F\u056B "${r10.includes}"`;
          if ("regex" === r10.format) return `\u054D\u056D\u0561\u056C \u057F\u0578\u0572\u2024 \u057A\u0565\u057F\u0584 \u0567 \u0570\u0561\u0574\u0561\u057A\u0561\u057F\u0561\u057D\u056D\u0561\u0576\u056B ${r10.pattern} \u0571\u0587\u0561\u0579\u0561\u0583\u056B\u0576`;
          return `\u054D\u056D\u0561\u056C ${t10[r10.format] ?? r10.format}`;
        case "not_multiple_of":
          return `\u054D\u056D\u0561\u056C \u0569\u056B\u057E\u2024 \u057A\u0565\u057F\u0584 \u0567 \u0562\u0561\u0566\u0574\u0561\u057A\u0561\u057F\u056B\u056F \u056C\u056B\u0576\u056B ${r10.divisor}-\u056B`;
        case "unrecognized_keys":
          return `\u0549\u0573\u0561\u0576\u0561\u0579\u057E\u0561\u056E \u0562\u0561\u0576\u0561\u056C\u056B${r10.keys.length > 1 ? "\u0576\u0565\u0580" : ""}. ${d(r10.keys, ", ")}`;
        case "invalid_key":
          return `\u054D\u056D\u0561\u056C \u0562\u0561\u0576\u0561\u056C\u056B ${at(r10.origin)}-\u0578\u0582\u0574`;
        case "invalid_union":
        default:
          return "\u054D\u056D\u0561\u056C \u0574\u0578\u0582\u057F\u0584\u0561\u0563\u0580\u0578\u0582\u0574";
        case "invalid_element":
          return `\u054D\u056D\u0561\u056C \u0561\u0580\u056A\u0565\u0584 ${at(r10.origin)}-\u0578\u0582\u0574`;
      }
    }) };
  }, "id", 0, function() {
    let e10, t10, i10;
    return { localeError: (e10 = { string: { unit: "karakter", verb: "memiliki" }, file: { unit: "byte", verb: "memiliki" }, array: { unit: "item", verb: "memiliki" }, set: { unit: "item", verb: "memiliki" }, map: { unit: "item", verb: "memiliki" } }, t10 = { regex: "input", email: "alamat email", url: "URL", emoji: "emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "tanggal dan waktu format ISO", date: "tanggal format ISO", time: "jam format ISO", duration: "durasi format ISO", ipv4: "alamat IPv4", ipv6: "alamat IPv6", mac: "alamat MAC", cidrv4: "rentang alamat IPv4", cidrv6: "rentang alamat IPv6", base64: "string dengan enkode base64", base64url: "string dengan enkode base64url", json_string: "string JSON", e164: "angka E.164", credit_card: "nomor kartu kredit", currency_code: "kode mata uang", iban: "IBAN", jwt: "JWT", template_literal: "input" }, i10 = { nan: "NaN" }, (r10) => {
      switch (r10.code) {
        case "invalid_type": {
          let e11 = i10[r10.expected] ?? r10.expected, t11 = eg(r10.input), n10 = i10[t11] ?? t11;
          if (/^[A-Z]/.test(r10.expected)) return `Input tidak valid: diharapkan instanceof ${r10.expected}, diterima ${n10}`;
          return `Input tidak valid: diharapkan ${e11}, diterima ${n10}`;
        }
        case "invalid_value":
          if (1 === r10.values.length) return `Input tidak valid: diharapkan ${K(r10.values[0])}`;
          return `Pilihan tidak valid: diharapkan salah satu dari ${d(r10.values, "|")}`;
        case "too_big": {
          let t11 = r10.inclusive ? "<=" : "<", i11 = e10[r10.origin] ?? null;
          if (i11) return `Terlalu besar: diharapkan ${r10.origin ?? "value"} memiliki ${t11}${r10.maximum.toString()} ${i11.unit ?? "elemen"}`;
          return `Terlalu besar: diharapkan ${r10.origin ?? "value"} menjadi ${t11}${r10.maximum.toString()}`;
        }
        case "too_small": {
          let t11 = r10.inclusive ? ">=" : ">", i11 = e10[r10.origin] ?? null;
          if (i11) return `Terlalu kecil: diharapkan ${r10.origin} memiliki ${t11}${r10.minimum.toString()} ${i11.unit}`;
          return `Terlalu kecil: diharapkan ${r10.origin} menjadi ${t11}${r10.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === r10.format) return `String tidak valid: harus dimulai dengan "${r10.prefix}"`;
          if ("ends_with" === r10.format) return `String tidak valid: harus berakhir dengan "${r10.suffix}"`;
          if ("includes" === r10.format) return `String tidak valid: harus menyertakan "${r10.includes}"`;
          if ("regex" === r10.format) return `String tidak valid: harus sesuai pola ${r10.pattern}`;
          return `${t10[r10.format] ?? r10.format} tidak valid`;
        case "not_multiple_of":
          return `Angka tidak valid: harus kelipatan dari ${r10.divisor}`;
        case "unrecognized_keys":
          return `Kunci tidak dikenali ${r10.keys.length > 1 ? "s" : ""}: ${d(r10.keys, ", ")}`;
        case "invalid_key":
          return `Kunci tidak valid di ${r10.origin}`;
        case "invalid_union":
        default:
          return "Input tidak valid";
        case "invalid_element":
          return `Nilai tidak valid di ${r10.origin}`;
      }
    }) };
  }, "is", 0, function() {
    let e10, t10, i10;
    return { localeError: (e10 = { string: { unit: "stafi", verb: "a\xF0 hafa" }, file: { unit: "b\xE6ti", verb: "a\xF0 hafa" }, array: { unit: "hluti", verb: "a\xF0 hafa" }, set: { unit: "hluti", verb: "a\xF0 hafa" }, map: { unit: "hluti", verb: "a\xF0 hafa" } }, t10 = { regex: "gildi", email: "netfang", url: "vefsl\xF3\xF0", emoji: "emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO dagsetning og t\xEDmi", date: "ISO dagsetning", time: "ISO t\xEDmi", duration: "ISO t\xEDmalengd", ipv4: "IPv4 address", ipv6: "IPv6 address", mac: "MAC address", cidrv4: "IPv4 range", cidrv6: "IPv6 range", base64: "base64-encoded strengur", base64url: "base64url-encoded strengur", json_string: "JSON strengur", e164: "E.164 t\xF6lugildi", credit_card: "kreditkortan\xFAmer", currency_code: "gjaldmi\xF0ilsk\xF3\xF0i", iban: "IBAN", jwt: "JWT", template_literal: "gildi" }, i10 = { nan: "NaN", number: "n\xFAmer", array: "fylki" }, (r10) => {
      switch (r10.code) {
        case "invalid_type": {
          let e11 = i10[r10.expected] ?? r10.expected, t11 = eg(r10.input), n10 = i10[t11] ?? t11;
          if (/^[A-Z]/.test(r10.expected)) return `Rangt gildi: \xDE\xFA sl\xF3st inn ${n10} \xFEar sem \xE1 a\xF0 vera instanceof ${r10.expected}`;
          return `Rangt gildi: \xDE\xFA sl\xF3st inn ${n10} \xFEar sem \xE1 a\xF0 vera ${e11}`;
        }
        case "invalid_value":
          if (1 === r10.values.length) return `Rangt gildi: gert r\xE1\xF0 fyrir ${K(r10.values[0])}`;
          return `\xD3gilt val: m\xE1 vera eitt af eftirfarandi ${d(r10.values, "|")}`;
        case "too_big": {
          let t11 = r10.inclusive ? "<=" : "<", i11 = e10[r10.origin] ?? null;
          if (i11) return `Of st\xF3rt: gert er r\xE1\xF0 fyrir a\xF0 ${r10.origin ?? "gildi"} hafi ${t11}${r10.maximum.toString()} ${i11.unit ?? "hluti"}`;
          return `Of st\xF3rt: gert er r\xE1\xF0 fyrir a\xF0 ${r10.origin ?? "gildi"} s\xE9 ${t11}${r10.maximum.toString()}`;
        }
        case "too_small": {
          let t11 = r10.inclusive ? ">=" : ">", i11 = e10[r10.origin] ?? null;
          if (i11) return `Of l\xEDti\xF0: gert er r\xE1\xF0 fyrir a\xF0 ${r10.origin} hafi ${t11}${r10.minimum.toString()} ${i11.unit}`;
          return `Of l\xEDti\xF0: gert er r\xE1\xF0 fyrir a\xF0 ${r10.origin} s\xE9 ${t11}${r10.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === r10.format) return `\xD3gildur strengur: ver\xF0ur a\xF0 byrja \xE1 "${r10.prefix}"`;
          if ("ends_with" === r10.format) return `\xD3gildur strengur: ver\xF0ur a\xF0 enda \xE1 "${r10.suffix}"`;
          if ("includes" === r10.format) return `\xD3gildur strengur: ver\xF0ur a\xF0 innihalda "${r10.includes}"`;
          if ("regex" === r10.format) return `\xD3gildur strengur: ver\xF0ur a\xF0 fylgja mynstri ${r10.pattern}`;
          return `Rangt ${t10[r10.format] ?? r10.format}`;
        case "not_multiple_of":
          return `R\xF6ng tala: ver\xF0ur a\xF0 vera margfeldi af ${r10.divisor}`;
        case "unrecognized_keys":
          return `\xD3\xFEekkt ${r10.keys.length > 1 ? "ir lyklar" : "ur lykill"}: ${d(r10.keys, ", ")}`;
        case "invalid_key":
          return `Rangur lykill \xED ${r10.origin}`;
        case "invalid_union":
        default:
          return "Rangt gildi";
        case "invalid_element":
          return `Rangt gildi \xED ${r10.origin}`;
      }
    }) };
  }, "it", 0, function() {
    let e10, t10, i10;
    return { localeError: (e10 = { string: { unit: "caratteri", verb: "avere" }, file: { unit: "byte", verb: "avere" }, array: { unit: "elementi", verb: "avere" }, set: { unit: "elementi", verb: "avere" }, map: { unit: "elementi", verb: "avere" } }, t10 = { regex: "input", email: "indirizzo email", url: "URL", emoji: "emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "data e ora ISO", date: "data ISO", time: "ora ISO", duration: "durata ISO", ipv4: "indirizzo IPv4", ipv6: "indirizzo IPv6", mac: "indirizzo MAC", cidrv4: "intervallo IPv4", cidrv6: "intervallo IPv6", base64: "stringa codificata in base64", base64url: "URL codificata in base64", json_string: "stringa JSON", e164: "numero E.164", credit_card: "numero di carta di credito", currency_code: "codice valuta", iban: "IBAN", jwt: "JWT", template_literal: "input" }, i10 = { nan: "NaN", number: "numero", array: "vettore" }, (r10) => {
      switch (r10.code) {
        case "invalid_type": {
          let e11 = i10[r10.expected] ?? r10.expected, t11 = eg(r10.input), n10 = i10[t11] ?? t11;
          if (/^[A-Z]/.test(r10.expected)) return `Input non valido: atteso instanceof ${r10.expected}, ricevuto ${n10}`;
          return `Input non valido: atteso ${e11}, ricevuto ${n10}`;
        }
        case "invalid_value":
          if (1 === r10.values.length) return `Input non valido: atteso ${K(r10.values[0])}`;
          return `Opzione non valida: atteso uno tra ${d(r10.values, "|")}`;
        case "too_big": {
          let t11 = r10.inclusive ? "<=" : "<", i11 = e10[r10.origin] ?? null;
          if (i11) return `Troppo grande: ${r10.origin ?? "valore"} deve avere ${t11}${r10.maximum.toString()} ${i11.unit ?? "elementi"}`;
          return `Troppo grande: ${r10.origin ?? "valore"} deve essere ${t11}${r10.maximum.toString()}`;
        }
        case "too_small": {
          let t11 = r10.inclusive ? ">=" : ">", i11 = e10[r10.origin] ?? null;
          if (i11) return `Troppo piccolo: ${r10.origin} deve avere ${t11}${r10.minimum.toString()} ${i11.unit}`;
          return `Troppo piccolo: ${r10.origin} deve essere ${t11}${r10.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === r10.format) return `Stringa non valida: deve iniziare con "${r10.prefix}"`;
          if ("ends_with" === r10.format) return `Stringa non valida: deve terminare con "${r10.suffix}"`;
          if ("includes" === r10.format) return `Stringa non valida: deve includere "${r10.includes}"`;
          if ("regex" === r10.format) return `Stringa non valida: deve corrispondere al pattern ${r10.pattern}`;
          return `Input non valido: ${t10[r10.format] ?? r10.format}`;
        case "not_multiple_of":
          return `Numero non valido: deve essere un multiplo di ${r10.divisor}`;
        case "unrecognized_keys":
          return `Chiav${r10.keys.length > 1 ? "i" : "e"} non riconosciut${r10.keys.length > 1 ? "e" : "a"}: ${d(r10.keys, ", ")}`;
        case "invalid_key":
          return `Chiave non valida in ${r10.origin}`;
        case "invalid_union":
        default:
          return "Input non valido";
        case "invalid_element":
          return `Valore non valido in ${r10.origin}`;
      }
    }) };
  }, "ja", 0, function() {
    let e10, t10, i10;
    return { localeError: (e10 = { string: { unit: "\u6587\u5B57", verb: "\u3067\u3042\u308B" }, file: { unit: "\u30D0\u30A4\u30C8", verb: "\u3067\u3042\u308B" }, array: { unit: "\u8981\u7D20", verb: "\u3067\u3042\u308B" }, set: { unit: "\u8981\u7D20", verb: "\u3067\u3042\u308B" }, map: { unit: "\u8981\u7D20", verb: "\u3067\u3042\u308B" } }, t10 = { regex: "\u5165\u529B\u5024", email: "\u30E1\u30FC\u30EB\u30A2\u30C9\u30EC\u30B9", url: "URL", emoji: "\u7D75\u6587\u5B57", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO\u65E5\u6642", date: "ISO\u65E5\u4ED8", time: "ISO\u6642\u523B", duration: "ISO\u671F\u9593", ipv4: "IPv4\u30A2\u30C9\u30EC\u30B9", ipv6: "IPv6\u30A2\u30C9\u30EC\u30B9", mac: "MAC\u30A2\u30C9\u30EC\u30B9", cidrv4: "IPv4\u7BC4\u56F2", cidrv6: "IPv6\u7BC4\u56F2", base64: "base64\u30A8\u30F3\u30B3\u30FC\u30C9\u6587\u5B57\u5217", base64url: "base64url\u30A8\u30F3\u30B3\u30FC\u30C9\u6587\u5B57\u5217", json_string: "JSON\u6587\u5B57\u5217", e164: "E.164\u756A\u53F7", credit_card: "\u30AF\u30EC\u30B8\u30C3\u30C8\u30AB\u30FC\u30C9\u756A\u53F7", currency_code: "\u901A\u8CA8\u30B3\u30FC\u30C9", iban: "IBAN", jwt: "JWT", template_literal: "\u5165\u529B\u5024" }, i10 = { nan: "NaN", number: "\u6570\u5024", array: "\u914D\u5217" }, (r10) => {
      switch (r10.code) {
        case "invalid_type": {
          let e11 = i10[r10.expected] ?? r10.expected, t11 = eg(r10.input), n10 = i10[t11] ?? t11;
          if (/^[A-Z]/.test(r10.expected)) return `\u7121\u52B9\u306A\u5165\u529B: instanceof ${r10.expected}\u304C\u671F\u5F85\u3055\u308C\u307E\u3057\u305F\u304C\u3001${n10}\u304C\u5165\u529B\u3055\u308C\u307E\u3057\u305F`;
          return `\u7121\u52B9\u306A\u5165\u529B: ${e11}\u304C\u671F\u5F85\u3055\u308C\u307E\u3057\u305F\u304C\u3001${n10}\u304C\u5165\u529B\u3055\u308C\u307E\u3057\u305F`;
        }
        case "invalid_value":
          if (1 === r10.values.length) return `\u7121\u52B9\u306A\u5165\u529B: ${K(r10.values[0])}\u304C\u671F\u5F85\u3055\u308C\u307E\u3057\u305F`;
          return `\u7121\u52B9\u306A\u9078\u629E: ${d(r10.values, "\u3001")}\u306E\u3044\u305A\u308C\u304B\u3067\u3042\u308B\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059`;
        case "too_big": {
          let t11 = r10.inclusive ? "\u4EE5\u4E0B\u3067\u3042\u308B" : "\u3088\u308A\u5C0F\u3055\u3044", i11 = e10[r10.origin] ?? null;
          if (i11) return `\u5927\u304D\u3059\u304E\u308B\u5024: ${r10.origin ?? "\u5024"}\u306F${r10.maximum.toString()}${i11.unit ?? "\u8981\u7D20"}${t11}\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059`;
          return `\u5927\u304D\u3059\u304E\u308B\u5024: ${r10.origin ?? "\u5024"}\u306F${r10.maximum.toString()}${t11}\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059`;
        }
        case "too_small": {
          let t11 = r10.inclusive ? "\u4EE5\u4E0A\u3067\u3042\u308B" : "\u3088\u308A\u5927\u304D\u3044", i11 = e10[r10.origin] ?? null;
          if (i11) return `\u5C0F\u3055\u3059\u304E\u308B\u5024: ${r10.origin}\u306F${r10.minimum.toString()}${i11.unit}${t11}\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059`;
          return `\u5C0F\u3055\u3059\u304E\u308B\u5024: ${r10.origin}\u306F${r10.minimum.toString()}${t11}\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059`;
        }
        case "invalid_format":
          if ("starts_with" === r10.format) return `\u7121\u52B9\u306A\u6587\u5B57\u5217: "${r10.prefix}"\u3067\u59CB\u307E\u308B\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059`;
          if ("ends_with" === r10.format) return `\u7121\u52B9\u306A\u6587\u5B57\u5217: "${r10.suffix}"\u3067\u7D42\u308F\u308B\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059`;
          if ("includes" === r10.format) return `\u7121\u52B9\u306A\u6587\u5B57\u5217: "${r10.includes}"\u3092\u542B\u3080\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059`;
          if ("regex" === r10.format) return `\u7121\u52B9\u306A\u6587\u5B57\u5217: \u30D1\u30BF\u30FC\u30F3${r10.pattern}\u306B\u4E00\u81F4\u3059\u308B\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059`;
          return `\u7121\u52B9\u306A${t10[r10.format] ?? r10.format}`;
        case "not_multiple_of":
          return `\u7121\u52B9\u306A\u6570\u5024: ${r10.divisor}\u306E\u500D\u6570\u3067\u3042\u308B\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059`;
        case "unrecognized_keys":
          return `\u8A8D\u8B58\u3055\u308C\u3066\u3044\u306A\u3044\u30AD\u30FC${r10.keys.length > 1 ? "\u7FA4" : ""}: ${d(r10.keys, "\u3001")}`;
        case "invalid_key":
          return `${r10.origin}\u5185\u306E\u7121\u52B9\u306A\u30AD\u30FC`;
        case "invalid_union":
        default:
          return "\u7121\u52B9\u306A\u5165\u529B";
        case "invalid_element":
          return `${r10.origin}\u5185\u306E\u7121\u52B9\u306A\u5024`;
      }
    }) };
  }, "ka", 0, function() {
    let e10, t10, i10;
    return { localeError: (e10 = { string: { unit: "\u10E1\u10D8\u10DB\u10D1\u10DD\u10DA\u10DD", verb: "\u10E3\u10DC\u10D3\u10D0 \u10E8\u10D4\u10D8\u10EA\u10D0\u10D5\u10D3\u10D4\u10E1" }, file: { unit: "\u10D1\u10D0\u10D8\u10E2\u10D8", verb: "\u10E3\u10DC\u10D3\u10D0 \u10E8\u10D4\u10D8\u10EA\u10D0\u10D5\u10D3\u10D4\u10E1" }, array: { unit: "\u10D4\u10DA\u10D4\u10DB\u10D4\u10DC\u10E2\u10D8", verb: "\u10E3\u10DC\u10D3\u10D0 \u10E8\u10D4\u10D8\u10EA\u10D0\u10D5\u10D3\u10D4\u10E1" }, set: { unit: "\u10D4\u10DA\u10D4\u10DB\u10D4\u10DC\u10E2\u10D8", verb: "\u10E3\u10DC\u10D3\u10D0 \u10E8\u10D4\u10D8\u10EA\u10D0\u10D5\u10D3\u10D4\u10E1" }, map: { unit: "\u10D4\u10DA\u10D4\u10DB\u10D4\u10DC\u10E2\u10D8", verb: "\u10E3\u10DC\u10D3\u10D0 \u10E8\u10D4\u10D8\u10EA\u10D0\u10D5\u10D3\u10D4\u10E1" } }, t10 = { regex: "\u10E8\u10D4\u10E7\u10D5\u10D0\u10DC\u10D0", email: "\u10D4\u10DA-\u10E4\u10DD\u10E1\u10E2\u10D8\u10E1 \u10DB\u10D8\u10E1\u10D0\u10DB\u10D0\u10E0\u10D7\u10D8", url: "URL", emoji: "\u10D4\u10DB\u10DD\u10EF\u10D8", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "\u10D7\u10D0\u10E0\u10D8\u10E6\u10D8-\u10D3\u10E0\u10DD", date: "\u10D7\u10D0\u10E0\u10D8\u10E6\u10D8", time: "\u10D3\u10E0\u10DD", duration: "\u10EE\u10D0\u10DC\u10D2\u10E0\u10EB\u10DA\u10D8\u10D5\u10DD\u10D1\u10D0", ipv4: "IPv4 \u10DB\u10D8\u10E1\u10D0\u10DB\u10D0\u10E0\u10D7\u10D8", ipv6: "IPv6 \u10DB\u10D8\u10E1\u10D0\u10DB\u10D0\u10E0\u10D7\u10D8", mac: "MAC \u10DB\u10D8\u10E1\u10D0\u10DB\u10D0\u10E0\u10D7\u10D8", cidrv4: "IPv4 \u10D3\u10D8\u10D0\u10DE\u10D0\u10D6\u10DD\u10DC\u10D8", cidrv6: "IPv6 \u10D3\u10D8\u10D0\u10DE\u10D0\u10D6\u10DD\u10DC\u10D8", base64: "base64-\u10D9\u10DD\u10D3\u10D8\u10E0\u10D4\u10D1\u10E3\u10DA\u10D8 \u10D5\u10D4\u10DA\u10D8", base64url: "base64url-\u10D9\u10DD\u10D3\u10D8\u10E0\u10D4\u10D1\u10E3\u10DA\u10D8 \u10D5\u10D4\u10DA\u10D8", json_string: "JSON \u10D5\u10D4\u10DA\u10D8", e164: "E.164 \u10DC\u10DD\u10DB\u10D4\u10E0\u10D8", credit_card: "\u10E1\u10D0\u10D9\u10E0\u10D4\u10D3\u10D8\u10E2\u10DD \u10D1\u10D0\u10E0\u10D0\u10D7\u10D8\u10E1 \u10DC\u10DD\u10DB\u10D4\u10E0\u10D8", currency_code: "\u10D5\u10D0\u10DA\u10E3\u10E2\u10D8\u10E1 \u10D9\u10DD\u10D3\u10D8", iban: "IBAN", jwt: "JWT", template_literal: "\u10E8\u10D4\u10E7\u10D5\u10D0\u10DC\u10D0" }, i10 = { nan: "NaN", number: "\u10E0\u10D8\u10EA\u10EE\u10D5\u10D8", string: "\u10D5\u10D4\u10DA\u10D8", boolean: "\u10D1\u10E3\u10DA\u10D4\u10D0\u10DC\u10D8", function: "\u10E4\u10E3\u10DC\u10E5\u10EA\u10D8\u10D0", array: "\u10DB\u10D0\u10E1\u10D8\u10D5\u10D8" }, (r10) => {
      switch (r10.code) {
        case "invalid_type": {
          let e11 = i10[r10.expected] ?? r10.expected, t11 = eg(r10.input), n10 = i10[t11] ?? t11;
          if (/^[A-Z]/.test(r10.expected)) return `\u10D0\u10E0\u10D0\u10E1\u10EC\u10DD\u10E0\u10D8 \u10E8\u10D4\u10E7\u10D5\u10D0\u10DC\u10D0: \u10DB\u10DD\u10E1\u10D0\u10DA\u10DD\u10D3\u10DC\u10D4\u10DA\u10D8 instanceof ${r10.expected}, \u10DB\u10D8\u10E6\u10D4\u10D1\u10E3\u10DA\u10D8 ${n10}`;
          return `\u10D0\u10E0\u10D0\u10E1\u10EC\u10DD\u10E0\u10D8 \u10E8\u10D4\u10E7\u10D5\u10D0\u10DC\u10D0: \u10DB\u10DD\u10E1\u10D0\u10DA\u10DD\u10D3\u10DC\u10D4\u10DA\u10D8 ${e11}, \u10DB\u10D8\u10E6\u10D4\u10D1\u10E3\u10DA\u10D8 ${n10}`;
        }
        case "invalid_value":
          if (1 === r10.values.length) return `\u10D0\u10E0\u10D0\u10E1\u10EC\u10DD\u10E0\u10D8 \u10E8\u10D4\u10E7\u10D5\u10D0\u10DC\u10D0: \u10DB\u10DD\u10E1\u10D0\u10DA\u10DD\u10D3\u10DC\u10D4\u10DA\u10D8 ${K(r10.values[0])}`;
          return `\u10D0\u10E0\u10D0\u10E1\u10EC\u10DD\u10E0\u10D8 \u10D5\u10D0\u10E0\u10D8\u10D0\u10DC\u10E2\u10D8: \u10DB\u10DD\u10E1\u10D0\u10DA\u10DD\u10D3\u10DC\u10D4\u10DA\u10D8\u10D0 \u10D4\u10E0\u10D7-\u10D4\u10E0\u10D7\u10D8 ${d(r10.values, "|")}-\u10D3\u10D0\u10DC`;
        case "too_big": {
          let t11 = r10.inclusive ? "<=" : "<", i11 = e10[r10.origin] ?? null;
          if (i11) return `\u10D6\u10D4\u10D3\u10DB\u10D4\u10E2\u10D0\u10D3 \u10D3\u10D8\u10D3\u10D8: \u10DB\u10DD\u10E1\u10D0\u10DA\u10DD\u10D3\u10DC\u10D4\u10DA\u10D8 ${r10.origin ?? "\u10DB\u10DC\u10D8\u10E8\u10D5\u10DC\u10D4\u10DA\u10DD\u10D1\u10D0"} ${i11.verb} ${t11}${r10.maximum.toString()} ${i11.unit}`;
          return `\u10D6\u10D4\u10D3\u10DB\u10D4\u10E2\u10D0\u10D3 \u10D3\u10D8\u10D3\u10D8: \u10DB\u10DD\u10E1\u10D0\u10DA\u10DD\u10D3\u10DC\u10D4\u10DA\u10D8 ${r10.origin ?? "\u10DB\u10DC\u10D8\u10E8\u10D5\u10DC\u10D4\u10DA\u10DD\u10D1\u10D0"} \u10D8\u10E7\u10DD\u10E1 ${t11}${r10.maximum.toString()}`;
        }
        case "too_small": {
          let t11 = r10.inclusive ? ">=" : ">", i11 = e10[r10.origin] ?? null;
          if (i11) return `\u10D6\u10D4\u10D3\u10DB\u10D4\u10E2\u10D0\u10D3 \u10DE\u10D0\u10E2\u10D0\u10E0\u10D0: \u10DB\u10DD\u10E1\u10D0\u10DA\u10DD\u10D3\u10DC\u10D4\u10DA\u10D8 ${r10.origin} ${i11.verb} ${t11}${r10.minimum.toString()} ${i11.unit}`;
          return `\u10D6\u10D4\u10D3\u10DB\u10D4\u10E2\u10D0\u10D3 \u10DE\u10D0\u10E2\u10D0\u10E0\u10D0: \u10DB\u10DD\u10E1\u10D0\u10DA\u10DD\u10D3\u10DC\u10D4\u10DA\u10D8 ${r10.origin} \u10D8\u10E7\u10DD\u10E1 ${t11}${r10.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === r10.format) return `\u10D0\u10E0\u10D0\u10E1\u10EC\u10DD\u10E0\u10D8 \u10D5\u10D4\u10DA\u10D8: \u10E3\u10DC\u10D3\u10D0 \u10D8\u10EC\u10E7\u10D4\u10D1\u10DD\u10D3\u10D4\u10E1 "${r10.prefix}"-\u10D8\u10D7`;
          if ("ends_with" === r10.format) return `\u10D0\u10E0\u10D0\u10E1\u10EC\u10DD\u10E0\u10D8 \u10D5\u10D4\u10DA\u10D8: \u10E3\u10DC\u10D3\u10D0 \u10DB\u10D7\u10D0\u10D5\u10E0\u10D3\u10D4\u10D1\u10DD\u10D3\u10D4\u10E1 "${r10.suffix}"-\u10D8\u10D7`;
          if ("includes" === r10.format) return `\u10D0\u10E0\u10D0\u10E1\u10EC\u10DD\u10E0\u10D8 \u10D5\u10D4\u10DA\u10D8: \u10E3\u10DC\u10D3\u10D0 \u10E8\u10D4\u10D8\u10EA\u10D0\u10D5\u10D3\u10D4\u10E1 "${r10.includes}"-\u10E1`;
          if ("regex" === r10.format) return `\u10D0\u10E0\u10D0\u10E1\u10EC\u10DD\u10E0\u10D8 \u10D5\u10D4\u10DA\u10D8: \u10E3\u10DC\u10D3\u10D0 \u10E8\u10D4\u10D4\u10E1\u10D0\u10D1\u10D0\u10DB\u10D4\u10D1\u10DD\u10D3\u10D4\u10E1 \u10E8\u10D0\u10D1\u10DA\u10DD\u10DC\u10E1 ${r10.pattern}`;
          return `\u10D0\u10E0\u10D0\u10E1\u10EC\u10DD\u10E0\u10D8 ${t10[r10.format] ?? r10.format}`;
        case "not_multiple_of":
          return `\u10D0\u10E0\u10D0\u10E1\u10EC\u10DD\u10E0\u10D8 \u10E0\u10D8\u10EA\u10EE\u10D5\u10D8: \u10E3\u10DC\u10D3\u10D0 \u10D8\u10E7\u10DD\u10E1 ${r10.divisor}-\u10D8\u10E1 \u10EF\u10D4\u10E0\u10D0\u10D3\u10D8`;
        case "unrecognized_keys":
          return `\u10E3\u10EA\u10DC\u10DD\u10D1\u10D8 \u10D2\u10D0\u10E1\u10D0\u10E6\u10D4\u10D1${r10.keys.length > 1 ? "\u10D4\u10D1\u10D8" : "\u10D8"}: ${d(r10.keys, ", ")}`;
        case "invalid_key":
          return `\u10D0\u10E0\u10D0\u10E1\u10EC\u10DD\u10E0\u10D8 \u10D2\u10D0\u10E1\u10D0\u10E6\u10D4\u10D1\u10D8 ${r10.origin}-\u10E8\u10D8`;
        case "invalid_union":
        default:
          return "\u10D0\u10E0\u10D0\u10E1\u10EC\u10DD\u10E0\u10D8 \u10E8\u10D4\u10E7\u10D5\u10D0\u10DC\u10D0";
        case "invalid_element":
          return `\u10D0\u10E0\u10D0\u10E1\u10EC\u10DD\u10E0\u10D8 \u10DB\u10DC\u10D8\u10E8\u10D5\u10DC\u10D4\u10DA\u10DD\u10D1\u10D0 ${r10.origin}-\u10E8\u10D8`;
      }
    }) };
  }, "kh", 0, function() {
    return ai();
  }, "km", 0, ai, "kn", 0, function() {
    let e10, t10, i10;
    return { localeError: (e10 = { string: { unit: "\u0C85\u0C95\u0CCD\u0CB7\u0CB0\u0C97\u0CB3\u0CC1", verb: "\u0CB9\u0CCA\u0C82\u0CA6\u0CB2\u0CC1" }, file: { unit: "\u0CAC\u0CC8\u0C9F\u0CCD\u200C\u0C97\u0CB3\u0CC1", verb: "\u0CB9\u0CCA\u0C82\u0CA6\u0CB2\u0CC1" }, array: { unit: "\u0CB5\u0CB8\u0CCD\u0CA4\u0CC1\u0C97\u0CB3\u0CC1", verb: "\u0CB9\u0CCA\u0C82\u0CA6\u0CB2\u0CC1" }, set: { unit: "\u0CB5\u0CB8\u0CCD\u0CA4\u0CC1\u0C97\u0CB3\u0CC1", verb: "\u0CB9\u0CCA\u0C82\u0CA6\u0CB2\u0CC1" }, map: { unit: "entries", verb: "\u0CB9\u0CCA\u0C82\u0CA6\u0CB2\u0CC1" } }, t10 = { regex: "\u0C87\u0CA8\u0CCD\u0CAA\u0CC1\u0C9F\u0CCD", email: "email \u0CB5\u0CBF\u0CB3\u0CBE\u0CB8", url: "URL", emoji: "emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO \u0CA6\u0CBF\u0CA8\u0CBE\u0C82\u0C95\u0CA6 \u0CB8\u0CAE\u0CAF", date: "ISO \u0CA6\u0CBF\u0CA8\u0CBE\u0C82\u0C95", time: "ISO \u0CB8\u0CAE\u0CAF", duration: "ISO \u0C85\u0CB5\u0CA7\u0CBF", ipv4: "IPv4 \u0CB5\u0CBF\u0CB3\u0CBE\u0CB8", ipv6: "IPv6 \u0CB5\u0CBF\u0CB3\u0CBE\u0CB8", mac: "MAC \u0CB5\u0CBF\u0CB3\u0CBE\u0CB8", cidrv4: "IPv4 \u0CB5\u0CCD\u0CAF\u0CBE\u0CAA\u0CCD\u0CA4\u0CBF\u0CAF", cidrv6: "IPv6 \u0CB5\u0CCD\u0CAF\u0CBE\u0CAA\u0CCD\u0CA4\u0CBF\u0CAF", base64: "base64-encoded\u0CB8\u0CCD\u0C9F\u0CCD\u0CB0\u0CBF\u0C82\u0C97\u0CCD", base64url: "base64url-encoded\u0CB8\u0CCD\u0C9F\u0CCD\u0CB0\u0CBF\u0C82\u0C97\u0CCD", json_string: "JSON\u0CB8\u0CCD\u0C9F\u0CCD\u0CB0\u0CBF\u0C82\u0C97\u0CCD", e164: "E.164 \u0CB8\u0C82\u0C96\u0CCD\u0CAF\u0CC6", credit_card: "\u0C95\u0CCD\u0CB0\u0CC6\u0CA1\u0CBF\u0C9F\u0CCD \u0C95\u0CBE\u0CB0\u0CCD\u0CA1\u0CCD \u0CB8\u0C82\u0C96\u0CCD\u0CAF\u0CC6", currency_code: "\u0C95\u0CB0\u0CC6\u0CA8\u0CCD\u0CB8\u0CBF \u0C95\u0CCB\u0CA1\u0CCD", iban: "IBAN", jwt: "JWT", template_literal: "\u0C87\u0CA8\u0CCD\u0CAA\u0CC1\u0C9F\u0CCD" }, i10 = { nan: "NaN" }, (r10) => {
      switch (r10.code) {
        case "invalid_type": {
          let e11 = i10[r10.expected] ?? r10.expected, t11 = eg(r10.input), n10 = i10[t11] ?? t11;
          return `\u0C85\u0CAE\u0CBE\u0CA8\u0CCD\u0CAF \u0C87\u0CA8\u0CCD\u200C\u0CAA\u0CC1\u0C9F\u0CCD: \u0CA8\u0CBF\u0CB0\u0CC0\u0C95\u0CCD\u0CB7\u0CBF\u0CB8\u0CB2\u0CBE\u0C97\u0CBF\u0CA6\u0CC6 ${e11}, \u0CB8\u0CCD\u0CB5\u0CC0\u0C95\u0CB0\u0CBF\u0CB8\u0CBF\u0CA6\u0CA8\u0CC1 ${n10}`;
        }
        case "invalid_value":
          if (1 === r10.values.length) return `\u0C85\u0CAE\u0CBE\u0CA8\u0CCD\u0CAF \u0C87\u0CA8\u0CCD\u200C\u0CAA\u0CC1\u0C9F\u0CCD: \u0CA8\u0CBF\u0CB0\u0CC0\u0C95\u0CCD\u0CB7\u0CBF\u0CB8\u0CB2\u0CBE\u0C97\u0CBF\u0CA6\u0CC6 ${K(r10.values[0])}`;
          return `\u0C85\u0CAE\u0CBE\u0CA8\u0CCD\u0CAF \u0C86\u0CAF\u0CCD\u0C95\u0CC6: \u0C87\u0CB5\u0CC1\u0C97\u0CB3\u0CB2\u0CCD\u0CB2\u0CBF \u0C92\u0C82\u0CA6\u0CA8\u0CCD\u0CA8\u0CC1 \u0CA8\u0CBF\u0CB0\u0CC0\u0C95\u0CCD\u0CB7\u0CBF\u0CB8\u0CB2\u0CBE\u0C97\u0CBF\u0CA6\u0CC6 ${d(r10.values, "|")}`;
        case "too_big": {
          let t11 = r10.inclusive ? "<=" : "<", i11 = e10[r10.origin] ?? null;
          if (i11) return `\u0CA4\u0CC1\u0C82\u0CAC\u0CBE \u0CA6\u0CCA\u0CA1\u0CCD\u0CA1\u0CA6\u0CC1: \u0CA8\u0CBF\u0CB0\u0CC0\u0C95\u0CCD\u0CB7\u0CBF\u0CB8\u0CB2\u0CBE\u0C97\u0CBF\u0CA6\u0CC6 ${r10.origin ?? "value"} \u0CB9\u0CCA\u0C82\u0CA6\u0CB2\u0CC1 ${t11}${r10.maximum.toString()} ${i11.unit ?? "\u0C85\u0C82\u0CB6\u0C97\u0CB3\u0CC1"}`;
          return `\u0CA4\u0CC1\u0C82\u0CAC\u0CBE \u0CA6\u0CCA\u0CA1\u0CCD\u0CA1\u0CA6\u0CC1: \u0CA8\u0CBF\u0CB0\u0CC0\u0C95\u0CCD\u0CB7\u0CBF\u0CB8\u0CB2\u0CBE\u0C97\u0CBF\u0CA6\u0CC6 ${r10.origin ?? "value"} \u0C8E\u0C82\u0CA6\u0CC1 ${t11}${r10.maximum.toString()}`;
        }
        case "too_small": {
          let t11 = r10.inclusive ? ">=" : ">", i11 = e10[r10.origin] ?? null;
          if (i11) return `\u0CA4\u0CC1\u0C82\u0CAC\u0CBE \u0C9A\u0CBF\u0C95\u0CCD\u0C95\u0CA6\u0CC1: \u0CA8\u0CBF\u0CB0\u0CC0\u0C95\u0CCD\u0CB7\u0CBF\u0CB8\u0CB2\u0CBE\u0C97\u0CBF\u0CA6\u0CC6 ${r10.origin} \u0CB9\u0CCA\u0C82\u0CA6\u0CB2\u0CC1 ${t11}${r10.minimum.toString()} ${i11.unit}`;
          return `\u0CA4\u0CC1\u0C82\u0CAC\u0CBE \u0C9A\u0CBF\u0C95\u0CCD\u0C95\u0CA6\u0CC1: \u0CA8\u0CBF\u0CB0\u0CC0\u0C95\u0CCD\u0CB7\u0CBF\u0CB8\u0CB2\u0CBE\u0C97\u0CBF\u0CA6\u0CC6 ${r10.origin} \u0C8E\u0C82\u0CA6\u0CC1 ${t11}${r10.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === r10.format) return `\u0C85\u0CAE\u0CBE\u0CA8\u0CCD\u0CAF\u0CB5\u0CBE\u0CA6 \u0CB8\u0CCD\u0C9F\u0CCD\u0CB0\u0CBF\u0C82\u0C97\u0CCD: \u0C87\u0CA6\u0CB0\u0CCA\u0C82\u0CA6\u0CBF\u0C97\u0CC6 \u0CAA\u0CCD\u0CB0\u0CBE\u0CB0\u0C82\u0CAD\u0CBF\u0CB8\u0CAC\u0CC7\u0C95\u0CC1 "${r10.prefix}"`;
          if ("ends_with" === r10.format) return `\u0C85\u0CAE\u0CBE\u0CA8\u0CCD\u0CAF\u0CB5\u0CBE\u0CA6 \u0CB8\u0CCD\u0C9F\u0CCD\u0CB0\u0CBF\u0C82\u0C97\u0CCD: \u0C87\u0CA6\u0CB0\u0CCA\u0C82\u0CA6\u0CBF\u0C97\u0CC6 \u0C95\u0CCA\u0CA8\u0CC6\u0C97\u0CCA\u0CB3\u0CCD\u0CB3\u0CAC\u0CC7\u0C95\u0CC1 "${r10.suffix}"`;
          if ("includes" === r10.format) return `\u0C85\u0CAE\u0CBE\u0CA8\u0CCD\u0CAF \u0CB8\u0CCD\u0C9F\u0CCD\u0CB0\u0CBF\u0C82\u0C97\u0CCD: \u0C92\u0CB3\u0C97\u0CCA\u0C82\u0CA1\u0CBF\u0CB0\u0CAC\u0CC7\u0C95\u0CC1 "${r10.includes}"`;
          if ("regex" === r10.format) return `\u0C85\u0CAE\u0CBE\u0CA8\u0CCD\u0CAF\u0CB5\u0CBE\u0CA6 \u0CB8\u0CCD\u0C9F\u0CCD\u0CB0\u0CBF\u0C82\u0C97\u0CCD: \u0CAE\u0CBE\u0CA6\u0CB0\u0CBF\u0C97\u0CC6 \u0CB9\u0CCA\u0C82\u0CA6\u0CBF\u0C95\u0CC6\u0CAF\u0CBE\u0C97\u0CAC\u0CC7\u0C95\u0CC1 ${r10.pattern}`;
          return `\u0C85\u0CAE\u0CBE\u0CA8\u0CCD\u0CAF ${t10[r10.format] ?? r10.format}`;
        case "not_multiple_of":
          return `\u0C85\u0CAE\u0CBE\u0CA8\u0CCD\u0CAF \u0CB8\u0C82\u0C96\u0CCD\u0CAF\u0CC6: \u0CAC\u0CB9\u0CC1\u0CB8\u0C82\u0C96\u0CCD\u0CAF\u0CC6\u0CAF\u0CBE\u0C97\u0CBF\u0CB0\u0CAC\u0CC7\u0C95\u0CC1 ${r10.divisor}`;
        case "unrecognized_keys":
          return `\u0C97\u0CC1\u0CB0\u0CC1\u0CA4\u0CBF\u0CB8\u0CB2\u0CBE\u0C97\u0CA6 \u0C95\u0CC0 ${r10.keys.length > 1 ? "s" : ""}: ${d(r10.keys, ", ")}`;
        case "invalid_key":
          return `\u0C85\u0CAE\u0CBE\u0CA8\u0CCD\u0CAF\u0CB5\u0CBE\u0CA6 \u0C95\u0CC0 \u0C87\u0CA8\u0CCD ${r10.origin}`;
        case "invalid_union":
          if (r10.options && Array.isArray(r10.options) && r10.options.length > 0) {
            let e11 = r10.options.map((e12) => `'${e12}'`).join(" | ");
            return `\u0C85\u0CAE\u0CBE\u0CA8\u0CCD\u0CAF \u0CA4\u0CBE\u0CB0\u0CA4\u0CAE\u0CCD\u0CAF \u0CAE\u0CCC\u0CB2\u0CCD\u0CAF. \u0CA8\u0CBF\u0CB0\u0CC0\u0C95\u0CCD\u0CB7\u0CBF\u0CB8\u0CB2\u0CBE\u0C97\u0CBF\u0CA6\u0CC6 ${e11}`;
          }
          return "\u0C85\u0CAE\u0CBE\u0CA8\u0CCD\u0CAF \u0C87\u0CA8\u0CCD\u200C\u0CAA\u0CC1\u0C9F\u0CCD";
        case "invalid_element":
          return `\u0CB0\u0CB2\u0CCD\u0CB2\u0CBF \u0C85\u0CAE\u0CBE\u0CA8\u0CCD\u0CAF \u0CAE\u0CCC\u0CB2\u0CCD\u0CAF ${r10.origin}`;
        default:
          return "\u0C85\u0CAE\u0CBE\u0CA8\u0CCD\u0CAF \u0C87\u0CA8\u0CCD\u200C\u0CAA\u0CC1\u0C9F\u0CCD";
      }
    }) };
  }, "ko", 0, function() {
    let e10, t10, i10;
    return { localeError: (e10 = { string: { unit: "\uBB38\uC790", verb: "to have" }, file: { unit: "\uBC14\uC774\uD2B8", verb: "to have" }, array: { unit: "\uAC1C", verb: "to have" }, set: { unit: "\uAC1C", verb: "to have" }, map: { unit: "\uAC1C", verb: "to have" } }, t10 = { regex: "\uC785\uB825", email: "\uC774\uBA54\uC77C \uC8FC\uC18C", url: "URL", emoji: "\uC774\uBAA8\uC9C0", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO \uB0A0\uC9DC\uC2DC\uAC04", date: "ISO \uB0A0\uC9DC", time: "ISO \uC2DC\uAC04", duration: "ISO \uAE30\uAC04", ipv4: "IPv4 \uC8FC\uC18C", ipv6: "IPv6 \uC8FC\uC18C", mac: "MAC \uC8FC\uC18C", cidrv4: "IPv4 \uBC94\uC704", cidrv6: "IPv6 \uBC94\uC704", base64: "base64 \uC778\uCF54\uB529 \uBB38\uC790\uC5F4", base64url: "base64url \uC778\uCF54\uB529 \uBB38\uC790\uC5F4", json_string: "JSON \uBB38\uC790\uC5F4", e164: "E.164 \uBC88\uD638", credit_card: "\uC2E0\uC6A9\uCE74\uB4DC \uBC88\uD638", currency_code: "\uD1B5\uD654 \uCF54\uB4DC", iban: "IBAN", jwt: "JWT", template_literal: "\uC785\uB825" }, i10 = { nan: "NaN" }, (r10) => {
      switch (r10.code) {
        case "invalid_type": {
          let e11 = i10[r10.expected] ?? r10.expected, t11 = eg(r10.input), n10 = i10[t11] ?? t11;
          if (/^[A-Z]/.test(r10.expected)) return `\uC798\uBABB\uB41C \uC785\uB825: \uC608\uC0C1 \uD0C0\uC785\uC740 instanceof ${r10.expected}, \uBC1B\uC740 \uD0C0\uC785\uC740 ${n10}\uC785\uB2C8\uB2E4`;
          return `\uC798\uBABB\uB41C \uC785\uB825: \uC608\uC0C1 \uD0C0\uC785\uC740 ${e11}, \uBC1B\uC740 \uD0C0\uC785\uC740 ${n10}\uC785\uB2C8\uB2E4`;
        }
        case "invalid_value":
          if (1 === r10.values.length) return `\uC798\uBABB\uB41C \uC785\uB825: \uAC12\uC740 ${K(r10.values[0])} \uC774\uC5B4\uC57C \uD569\uB2C8\uB2E4`;
          return `\uC798\uBABB\uB41C \uC635\uC158: ${d(r10.values, "\uB610\uB294 ")} \uC911 \uD558\uB098\uC5EC\uC57C \uD569\uB2C8\uB2E4`;
        case "too_big": {
          let t11 = r10.inclusive ? "\uC774\uD558" : "\uBBF8\uB9CC", i11 = "\uBBF8\uB9CC" === t11 ? "\uC774\uC5B4\uC57C \uD569\uB2C8\uB2E4" : "\uC5EC\uC57C \uD569\uB2C8\uB2E4", n10 = e10[r10.origin] ?? null, a10 = n10?.unit ?? "\uC694\uC18C";
          if (n10) return `${r10.origin ?? "\uAC12"}\uC774 \uB108\uBB34 \uD07D\uB2C8\uB2E4: ${r10.maximum.toString()}${a10} ${t11}${i11}`;
          return `${r10.origin ?? "\uAC12"}\uC774 \uB108\uBB34 \uD07D\uB2C8\uB2E4: ${r10.maximum.toString()} ${t11}${i11}`;
        }
        case "too_small": {
          let t11 = r10.inclusive ? "\uC774\uC0C1" : "\uCD08\uACFC", i11 = "\uC774\uC0C1" === t11 ? "\uC774\uC5B4\uC57C \uD569\uB2C8\uB2E4" : "\uC5EC\uC57C \uD569\uB2C8\uB2E4", n10 = e10[r10.origin] ?? null, a10 = n10?.unit ?? "\uC694\uC18C";
          if (n10) return `${r10.origin ?? "\uAC12"}\uC774 \uB108\uBB34 \uC791\uC2B5\uB2C8\uB2E4: ${r10.minimum.toString()}${a10} ${t11}${i11}`;
          return `${r10.origin ?? "\uAC12"}\uC774 \uB108\uBB34 \uC791\uC2B5\uB2C8\uB2E4: ${r10.minimum.toString()} ${t11}${i11}`;
        }
        case "invalid_format":
          if ("starts_with" === r10.format) return `\uC798\uBABB\uB41C \uBB38\uC790\uC5F4: "${r10.prefix}"(\uC73C)\uB85C \uC2DC\uC791\uD574\uC57C \uD569\uB2C8\uB2E4`;
          if ("ends_with" === r10.format) return `\uC798\uBABB\uB41C \uBB38\uC790\uC5F4: "${r10.suffix}"(\uC73C)\uB85C \uB05D\uB098\uC57C \uD569\uB2C8\uB2E4`;
          if ("includes" === r10.format) return `\uC798\uBABB\uB41C \uBB38\uC790\uC5F4: "${r10.includes}"\uC744(\uB97C) \uD3EC\uD568\uD574\uC57C \uD569\uB2C8\uB2E4`;
          if ("regex" === r10.format) return `\uC798\uBABB\uB41C \uBB38\uC790\uC5F4: \uC815\uADDC\uC2DD ${r10.pattern} \uD328\uD134\uACFC \uC77C\uCE58\uD574\uC57C \uD569\uB2C8\uB2E4`;
          return `\uC798\uBABB\uB41C ${t10[r10.format] ?? r10.format}`;
        case "not_multiple_of":
          return `\uC798\uBABB\uB41C \uC22B\uC790: ${r10.divisor}\uC758 \uBC30\uC218\uC5EC\uC57C \uD569\uB2C8\uB2E4`;
        case "unrecognized_keys":
          return `\uC778\uC2DD\uD560 \uC218 \uC5C6\uB294 \uD0A4: ${d(r10.keys, ", ")}`;
        case "invalid_key":
          return `\uC798\uBABB\uB41C \uD0A4: ${r10.origin}`;
        case "invalid_union":
        default:
          return "\uC798\uBABB\uB41C \uC785\uB825";
        case "invalid_element":
          return `\uC798\uBABB\uB41C \uAC12: ${r10.origin}`;
      }
    }) };
  }, "lt", 0, function() {
    return { localeError: /* @__PURE__ */ (() => {
      let e10 = { string: { unit: { one: "simbolis", few: "simboliai", many: "simboli\u0173" }, verb: { smaller: { inclusive: "turi b\u016Bti ne ilgesn\u0117 kaip", notInclusive: "turi b\u016Bti trumpesn\u0117 kaip" }, bigger: { inclusive: "turi b\u016Bti ne trumpesn\u0117 kaip", notInclusive: "turi b\u016Bti ilgesn\u0117 kaip" } } }, file: { unit: { one: "baitas", few: "baitai", many: "bait\u0173" }, verb: { smaller: { inclusive: "turi b\u016Bti ne didesnis kaip", notInclusive: "turi b\u016Bti ma\u017Eesnis kaip" }, bigger: { inclusive: "turi b\u016Bti ne ma\u017Eesnis kaip", notInclusive: "turi b\u016Bti didesnis kaip" } } }, array: { unit: { one: "element\u0105", few: "elementus", many: "element\u0173" }, verb: { smaller: { inclusive: "turi tur\u0117ti ne daugiau kaip", notInclusive: "turi tur\u0117ti ma\u017Eiau kaip" }, bigger: { inclusive: "turi tur\u0117ti ne ma\u017Eiau kaip", notInclusive: "turi tur\u0117ti daugiau kaip" } } }, set: { unit: { one: "element\u0105", few: "elementus", many: "element\u0173" }, verb: { smaller: { inclusive: "turi tur\u0117ti ne daugiau kaip", notInclusive: "turi tur\u0117ti ma\u017Eiau kaip" }, bigger: { inclusive: "turi tur\u0117ti ne ma\u017Eiau kaip", notInclusive: "turi tur\u0117ti daugiau kaip" } } } };
      function t10(t11, i11, r11, n10) {
        let a10 = e10[t11] ?? null;
        return null === a10 ? a10 : { unit: a10.unit[i11], verb: a10.verb[n10][r11 ? "inclusive" : "notInclusive"] };
      }
      let i10 = { regex: "\u012Fvestis", email: "el. pa\u0161to adresas", url: "URL", emoji: "jaustukas", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO data ir laikas", date: "ISO data", time: "ISO laikas", duration: "ISO trukm\u0117", ipv4: "IPv4 adresas", ipv6: "IPv6 adresas", mac: "MAC adresas", cidrv4: "IPv4 tinklo prefiksas (CIDR)", cidrv6: "IPv6 tinklo prefiksas (CIDR)", base64: "base64 u\u017Ekoduota eilut\u0117", base64url: "base64url u\u017Ekoduota eilut\u0117", json_string: "JSON eilut\u0117", e164: "E.164 numeris", credit_card: "kredito kortel\u0117s numeris", currency_code: "valiutos kodas", iban: "IBAN", jwt: "JWT", template_literal: "\u012Fvestis" }, r10 = { nan: "NaN", number: "skai\u010Dius", bigint: "sveikasis skai\u010Dius", string: "eilut\u0117", boolean: "login\u0117 reik\u0161m\u0117", undefined: "neapibr\u0117\u017Eta reik\u0161m\u0117", function: "funkcija", symbol: "simbolis", array: "masyvas", object: "objektas", null: "nulin\u0117 reik\u0161m\u0117" };
      return (e11) => {
        switch (e11.code) {
          case "invalid_type": {
            let t11 = r10[e11.expected] ?? e11.expected, i11 = eg(e11.input), n10 = r10[i11] ?? i11;
            if (/^[A-Z]/.test(e11.expected)) return `Gautas tipas ${n10}, o tik\u0117tasi - instanceof ${e11.expected}`;
            return `Gautas tipas ${n10}, o tik\u0117tasi - ${t11}`;
          }
          case "invalid_value":
            if (1 === e11.values.length) return `Privalo b\u016Bti ${K(e11.values[0])}`;
            return `Privalo b\u016Bti vienas i\u0161 ${d(e11.values, "|")} pasirinkim\u0173`;
          case "too_big": {
            let i11 = r10[e11.origin] ?? e11.origin, n10 = t10(e11.origin, an(Number(e11.maximum)), e11.inclusive ?? false, "smaller");
            if (n10?.verb) return `${ar(i11 ?? e11.origin ?? "reik\u0161m\u0117")} ${n10.verb} ${e11.maximum.toString()} ${n10.unit ?? "element\u0173"}`;
            let a10 = e11.inclusive ? "ne didesnis kaip" : "ma\u017Eesnis kaip";
            return `${ar(i11 ?? e11.origin ?? "reik\u0161m\u0117")} turi b\u016Bti ${a10} ${e11.maximum.toString()} ${n10?.unit}`;
          }
          case "too_small": {
            let i11 = r10[e11.origin] ?? e11.origin, n10 = t10(e11.origin, an(Number(e11.minimum)), e11.inclusive ?? false, "bigger");
            if (n10?.verb) return `${ar(i11 ?? e11.origin ?? "reik\u0161m\u0117")} ${n10.verb} ${e11.minimum.toString()} ${n10.unit ?? "element\u0173"}`;
            let a10 = e11.inclusive ? "ne ma\u017Eesnis kaip" : "didesnis kaip";
            return `${ar(i11 ?? e11.origin ?? "reik\u0161m\u0117")} turi b\u016Bti ${a10} ${e11.minimum.toString()} ${n10?.unit}`;
          }
          case "invalid_format":
            if ("starts_with" === e11.format) return `Eilut\u0117 privalo prasid\u0117ti "${e11.prefix}"`;
            if ("ends_with" === e11.format) return `Eilut\u0117 privalo pasibaigti "${e11.suffix}"`;
            if ("includes" === e11.format) return `Eilut\u0117 privalo \u012Ftraukti "${e11.includes}"`;
            if ("regex" === e11.format) return `Eilut\u0117 privalo atitikti ${e11.pattern}`;
            return `Neteisingas ${i10[e11.format] ?? e11.format}`;
          case "not_multiple_of":
            return `Skai\u010Dius privalo b\u016Bti ${e11.divisor} kartotinis.`;
          case "unrecognized_keys":
            return `Neatpa\u017Eint${e11.keys.length > 1 ? "i" : "as"} rakt${e11.keys.length > 1 ? "ai" : "as"}: ${d(e11.keys, ", ")}`;
          case "invalid_key":
            return "Rastas klaidingas raktas";
          case "invalid_union":
          default:
            return "Klaidinga \u012Fvestis";
          case "invalid_element": {
            let t11 = r10[e11.origin] ?? e11.origin;
            return `${ar(t11 ?? e11.origin ?? "reik\u0161m\u0117")} turi klaiding\u0105 \u012Fvest\u012F`;
          }
        }
      };
    })() };
  }, "mk", 0, function() {
    let e10, t10, i10;
    return { localeError: (e10 = { string: { unit: "\u0437\u043D\u0430\u0446\u0438", verb: "\u0434\u0430 \u0438\u043C\u0430\u0430\u0442" }, file: { unit: "\u0431\u0430\u0458\u0442\u0438", verb: "\u0434\u0430 \u0438\u043C\u0430\u0430\u0442" }, array: { unit: "\u0441\u0442\u0430\u0432\u043A\u0438", verb: "\u0434\u0430 \u0438\u043C\u0430\u0430\u0442" }, set: { unit: "\u0441\u0442\u0430\u0432\u043A\u0438", verb: "\u0434\u0430 \u0438\u043C\u0430\u0430\u0442" }, map: { unit: "\u0441\u0442\u0430\u0432\u043A\u0438", verb: "\u0434\u0430 \u0438\u043C\u0430\u0430\u0442" } }, t10 = { regex: "\u0432\u043D\u0435\u0441", email: "\u0430\u0434\u0440\u0435\u0441\u0430 \u043D\u0430 \u0435-\u043F\u043E\u0448\u0442\u0430", url: "URL", emoji: "\u0435\u043C\u043E\u045F\u0438", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO \u0434\u0430\u0442\u0443\u043C \u0438 \u0432\u0440\u0435\u043C\u0435", date: "ISO \u0434\u0430\u0442\u0443\u043C", time: "ISO \u0432\u0440\u0435\u043C\u0435", duration: "ISO \u0432\u0440\u0435\u043C\u0435\u0442\u0440\u0430\u0435\u045A\u0435", ipv4: "IPv4 \u0430\u0434\u0440\u0435\u0441\u0430", ipv6: "IPv6 \u0430\u0434\u0440\u0435\u0441\u0430", mac: "MAC \u0430\u0434\u0440\u0435\u0441\u0430", cidrv4: "IPv4 \u043E\u043F\u0441\u0435\u0433", cidrv6: "IPv6 \u043E\u043F\u0441\u0435\u0433", base64: "base64-\u0435\u043D\u043A\u043E\u0434\u0438\u0440\u0430\u043D\u0430 \u043D\u0438\u0437\u0430", base64url: "base64url-\u0435\u043D\u043A\u043E\u0434\u0438\u0440\u0430\u043D\u0430 \u043D\u0438\u0437\u0430", json_string: "JSON \u043D\u0438\u0437\u0430", e164: "E.164 \u0431\u0440\u043E\u0458", credit_card: "\u0431\u0440\u043E\u0458 \u043D\u0430 \u043A\u0440\u0435\u0434\u0438\u0442\u043D\u0430 \u043A\u0430\u0440\u0442\u0438\u0447\u043A\u0430", currency_code: "\u043A\u043E\u0434 \u043D\u0430 \u0432\u0430\u043B\u0443\u0442\u0430", iban: "IBAN", jwt: "JWT", template_literal: "\u0432\u043D\u0435\u0441" }, i10 = { nan: "NaN", number: "\u0431\u0440\u043E\u0458", array: "\u043D\u0438\u0437\u0430" }, (r10) => {
      switch (r10.code) {
        case "invalid_type": {
          let e11 = i10[r10.expected] ?? r10.expected, t11 = eg(r10.input), n10 = i10[t11] ?? t11;
          if (/^[A-Z]/.test(r10.expected)) return `\u0413\u0440\u0435\u0448\u0435\u043D \u0432\u043D\u0435\u0441: \u0441\u0435 \u043E\u0447\u0435\u043A\u0443\u0432\u0430 instanceof ${r10.expected}, \u043F\u0440\u0438\u043C\u0435\u043D\u043E ${n10}`;
          return `\u0413\u0440\u0435\u0448\u0435\u043D \u0432\u043D\u0435\u0441: \u0441\u0435 \u043E\u0447\u0435\u043A\u0443\u0432\u0430 ${e11}, \u043F\u0440\u0438\u043C\u0435\u043D\u043E ${n10}`;
        }
        case "invalid_value":
          if (1 === r10.values.length) return `Invalid input: expected ${K(r10.values[0])}`;
          return `\u0413\u0440\u0435\u0448\u0430\u043D\u0430 \u043E\u043F\u0446\u0438\u0458\u0430: \u0441\u0435 \u043E\u0447\u0435\u043A\u0443\u0432\u0430 \u0435\u0434\u043D\u0430 ${d(r10.values, "|")}`;
        case "too_big": {
          let t11 = r10.inclusive ? "<=" : "<", i11 = e10[r10.origin] ?? null;
          if (i11) return `\u041F\u0440\u0435\u043C\u043D\u043E\u0433\u0443 \u0433\u043E\u043B\u0435\u043C: \u0441\u0435 \u043E\u0447\u0435\u043A\u0443\u0432\u0430 ${r10.origin ?? "\u0432\u0440\u0435\u0434\u043D\u043E\u0441\u0442\u0430"} \u0434\u0430 \u0438\u043C\u0430 ${t11}${r10.maximum.toString()} ${i11.unit ?? "\u0435\u043B\u0435\u043C\u0435\u043D\u0442\u0438"}`;
          return `\u041F\u0440\u0435\u043C\u043D\u043E\u0433\u0443 \u0433\u043E\u043B\u0435\u043C: \u0441\u0435 \u043E\u0447\u0435\u043A\u0443\u0432\u0430 ${r10.origin ?? "\u0432\u0440\u0435\u0434\u043D\u043E\u0441\u0442\u0430"} \u0434\u0430 \u0431\u0438\u0434\u0435 ${t11}${r10.maximum.toString()}`;
        }
        case "too_small": {
          let t11 = r10.inclusive ? ">=" : ">", i11 = e10[r10.origin] ?? null;
          if (i11) return `\u041F\u0440\u0435\u043C\u043D\u043E\u0433\u0443 \u043C\u0430\u043B: \u0441\u0435 \u043E\u0447\u0435\u043A\u0443\u0432\u0430 ${r10.origin} \u0434\u0430 \u0438\u043C\u0430 ${t11}${r10.minimum.toString()} ${i11.unit}`;
          return `\u041F\u0440\u0435\u043C\u043D\u043E\u0433\u0443 \u043C\u0430\u043B: \u0441\u0435 \u043E\u0447\u0435\u043A\u0443\u0432\u0430 ${r10.origin} \u0434\u0430 \u0431\u0438\u0434\u0435 ${t11}${r10.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === r10.format) return `\u041D\u0435\u0432\u0430\u0436\u0435\u0447\u043A\u0430 \u043D\u0438\u0437\u0430: \u043C\u043E\u0440\u0430 \u0434\u0430 \u0437\u0430\u043F\u043E\u0447\u043D\u0443\u0432\u0430 \u0441\u043E "${r10.prefix}"`;
          if ("ends_with" === r10.format) return `\u041D\u0435\u0432\u0430\u0436\u0435\u0447\u043A\u0430 \u043D\u0438\u0437\u0430: \u043C\u043E\u0440\u0430 \u0434\u0430 \u0437\u0430\u0432\u0440\u0448\u0443\u0432\u0430 \u0441\u043E "${r10.suffix}"`;
          if ("includes" === r10.format) return `\u041D\u0435\u0432\u0430\u0436\u0435\u0447\u043A\u0430 \u043D\u0438\u0437\u0430: \u043C\u043E\u0440\u0430 \u0434\u0430 \u0432\u043A\u043B\u0443\u0447\u0443\u0432\u0430 "${r10.includes}"`;
          if ("regex" === r10.format) return `\u041D\u0435\u0432\u0430\u0436\u0435\u0447\u043A\u0430 \u043D\u0438\u0437\u0430: \u043C\u043E\u0440\u0430 \u0434\u0430 \u043E\u0434\u0433\u043E\u0430\u0440\u0430 \u043D\u0430 \u043F\u0430\u0442\u0435\u0440\u043D\u043E\u0442 ${r10.pattern}`;
          return `Invalid ${t10[r10.format] ?? r10.format}`;
        case "not_multiple_of":
          return `\u0413\u0440\u0435\u0448\u0435\u043D \u0431\u0440\u043E\u0458: \u043C\u043E\u0440\u0430 \u0434\u0430 \u0431\u0438\u0434\u0435 \u0434\u0435\u043B\u0438\u0432 \u0441\u043E ${r10.divisor}`;
        case "unrecognized_keys":
          return `${r10.keys.length > 1 ? "\u041D\u0435\u043F\u0440\u0435\u043F\u043E\u0437\u043D\u0430\u0435\u043D\u0438 \u043A\u043B\u0443\u0447\u0435\u0432\u0438" : "\u041D\u0435\u043F\u0440\u0435\u043F\u043E\u0437\u043D\u0430\u0435\u043D \u043A\u043B\u0443\u0447"}: ${d(r10.keys, ", ")}`;
        case "invalid_key":
          return `\u0413\u0440\u0435\u0448\u0435\u043D \u043A\u043B\u0443\u0447 \u0432\u043E ${r10.origin}`;
        case "invalid_union":
        default:
          return "\u0413\u0440\u0435\u0448\u0435\u043D \u0432\u043D\u0435\u0441";
        case "invalid_element":
          return `\u0413\u0440\u0435\u0448\u043D\u0430 \u0432\u0440\u0435\u0434\u043D\u043E\u0441\u0442 \u0432\u043E ${r10.origin}`;
      }
    }) };
  }, "ms", 0, function() {
    let e10, t10, i10;
    return { localeError: (e10 = { string: { unit: "aksara", verb: "mempunyai" }, file: { unit: "bait", verb: "mempunyai" }, array: { unit: "elemen", verb: "mempunyai" }, set: { unit: "elemen", verb: "mempunyai" }, map: { unit: "elemen", verb: "mempunyai" } }, t10 = { regex: "input", email: "alamat e-mel", url: "URL", emoji: "emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "tarikh masa ISO", date: "tarikh ISO", time: "masa ISO", duration: "tempoh ISO", ipv4: "alamat IPv4", ipv6: "alamat IPv6", mac: "alamat MAC", cidrv4: "julat IPv4", cidrv6: "julat IPv6", base64: "string dikodkan base64", base64url: "string dikodkan base64url", json_string: "string JSON", e164: "nombor E.164", credit_card: "nombor kad kredit", currency_code: "kod mata wang", iban: "IBAN", jwt: "JWT", template_literal: "input" }, i10 = { nan: "NaN", number: "nombor" }, (r10) => {
      switch (r10.code) {
        case "invalid_type": {
          let e11 = i10[r10.expected] ?? r10.expected, t11 = eg(r10.input), n10 = i10[t11] ?? t11;
          if (/^[A-Z]/.test(r10.expected)) return `Input tidak sah: dijangka instanceof ${r10.expected}, diterima ${n10}`;
          return `Input tidak sah: dijangka ${e11}, diterima ${n10}`;
        }
        case "invalid_value":
          if (1 === r10.values.length) return `Input tidak sah: dijangka ${K(r10.values[0])}`;
          return `Pilihan tidak sah: dijangka salah satu daripada ${d(r10.values, "|")}`;
        case "too_big": {
          let t11 = r10.inclusive ? "<=" : "<", i11 = e10[r10.origin] ?? null;
          if (i11) return `Terlalu besar: dijangka ${r10.origin ?? "nilai"} ${i11.verb} ${t11}${r10.maximum.toString()} ${i11.unit ?? "elemen"}`;
          return `Terlalu besar: dijangka ${r10.origin ?? "nilai"} adalah ${t11}${r10.maximum.toString()}`;
        }
        case "too_small": {
          let t11 = r10.inclusive ? ">=" : ">", i11 = e10[r10.origin] ?? null;
          if (i11) return `Terlalu kecil: dijangka ${r10.origin} ${i11.verb} ${t11}${r10.minimum.toString()} ${i11.unit}`;
          return `Terlalu kecil: dijangka ${r10.origin} adalah ${t11}${r10.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === r10.format) return `String tidak sah: mesti bermula dengan "${r10.prefix}"`;
          if ("ends_with" === r10.format) return `String tidak sah: mesti berakhir dengan "${r10.suffix}"`;
          if ("includes" === r10.format) return `String tidak sah: mesti mengandungi "${r10.includes}"`;
          if ("regex" === r10.format) return `String tidak sah: mesti sepadan dengan corak ${r10.pattern}`;
          return `${t10[r10.format] ?? r10.format} tidak sah`;
        case "not_multiple_of":
          return `Nombor tidak sah: perlu gandaan ${r10.divisor}`;
        case "unrecognized_keys":
          return `Kunci tidak dikenali: ${d(r10.keys, ", ")}`;
        case "invalid_key":
          return `Kunci tidak sah dalam ${r10.origin}`;
        case "invalid_union":
        default:
          return "Input tidak sah";
        case "invalid_element":
          return `Nilai tidak sah dalam ${r10.origin}`;
      }
    }) };
  }, "ne", 0, function() {
    let e10, t10, i10;
    return { localeError: (e10 = { string: { unit: "\u0905\u0915\u094D\u0937\u0930", verb: "\u0939\u0941\u0928\u0941\u092A\u0930\u094D\u091B" }, file: { unit: "\u092C\u093E\u0907\u091F", verb: "\u0939\u0941\u0928\u0941\u092A\u0930\u094D\u091B" }, array: { unit: "\u0924\u0924\u094D\u0935", verb: "\u0939\u0941\u0928\u0941\u092A\u0930\u094D\u091B" }, set: { unit: "\u0924\u0924\u094D\u0935", verb: "\u0939\u0941\u0928\u0941\u092A\u0930\u094D\u091B" }, map: { unit: "\u092A\u094D\u0930\u0935\u093F\u0937\u094D\u091F\u093F", verb: "\u0939\u0941\u0928\u0941\u092A\u0930\u094D\u091B" } }, t10 = { regex: "\u0907\u0928\u092A\u0941\u091F", email: "\u0907\u092E\u0947\u0932 \u0920\u0947\u0917\u093E\u0928\u093E", url: "URL", emoji: "\u0907\u092E\u094B\u091C\u0940", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO \u092E\u093F\u0924\u093F \u0930 \u0938\u092E\u092F", date: "ISO \u092E\u093F\u0924\u093F", time: "ISO \u0938\u092E\u092F", duration: "ISO \u0905\u0935\u0927\u093F", ipv4: "IPv4 \u0920\u0947\u0917\u093E\u0928\u093E", ipv6: "IPv6 \u0920\u0947\u0917\u093E\u0928\u093E", mac: "MAC \u0920\u0947\u0917\u093E\u0928\u093E", cidrv4: "IPv4 \u0926\u093E\u092F\u0930\u093E", cidrv6: "IPv6 \u0926\u093E\u092F\u0930\u093E", base64: "base64-\u0907\u0928\u094D\u0915\u094B\u0921 \u0917\u0930\u093F\u090F\u0915\u094B \u0938\u094D\u091F\u094D\u0930\u093F\u0919", base64url: "base64url-\u0907\u0928\u094D\u0915\u094B\u0921 \u0917\u0930\u093F\u090F\u0915\u094B \u0938\u094D\u091F\u094D\u0930\u093F\u0919", json_string: "JSON \u0938\u094D\u091F\u094D\u0930\u093F\u0919", e164: "E.164 \u0928\u092E\u094D\u092C\u0930", credit_card: "\u0915\u094D\u0930\u0947\u0921\u093F\u091F \u0915\u093E\u0930\u094D\u0921 \u0928\u092E\u094D\u092C\u0930", currency_code: "\u092E\u0941\u0926\u094D\u0930\u093E \u0915\u094B\u0921", iban: "IBAN", jwt: "JWT", template_literal: "\u0907\u0928\u092A\u0941\u091F" }, i10 = { nan: "NaN" }, (r10) => {
      switch (r10.code) {
        case "invalid_type": {
          let e11 = i10[r10.expected] ?? r10.expected, t11 = eg(r10.input), n10 = i10[t11] ?? t11;
          return `\u0905\u092E\u093E\u0928\u094D\u092F \u0907\u0928\u092A\u0941\u091F: \u0905\u092A\u0947\u0915\u094D\u0937\u093F\u0924 ${e11}, \u092A\u094D\u0930\u093E\u092A\u094D\u0924 ${n10}`;
        }
        case "invalid_value":
          if (1 === r10.values.length) return `\u0905\u092E\u093E\u0928\u094D\u092F \u0907\u0928\u092A\u0941\u091F: \u0905\u092A\u0947\u0915\u094D\u0937\u093F\u0924 ${K(r10.values[0])}`;
          return `\u0905\u092E\u093E\u0928\u094D\u092F \u0935\u093F\u0915\u0932\u094D\u092A: \u0905\u092A\u0947\u0915\u094D\u0937\u093F\u0924 \u092E\u093E\u0928\u0939\u0930\u0942 \u092E\u0927\u094D\u092F\u0947 \u090F\u0915 ${d(r10.values, "|")}`;
        case "too_big": {
          let t11 = r10.inclusive ? "<=" : "<", i11 = e10[r10.origin] ?? null;
          if (i11) return `\u0927\u0947\u0930\u0948 \u0920\u0942\u0932\u094B: ${r10.origin ?? "\u092E\u093E\u0928"} \u092E\u093E ${t11}${r10.maximum.toString()} ${i11.unit} ${i11.verb}`;
          return `\u0927\u0947\u0930\u0948 \u0920\u0942\u0932\u094B: ${r10.origin ?? "\u092E\u093E\u0928"} ${t11}${r10.maximum.toString()} \u0939\u0941\u0928\u0941\u092A\u0930\u094D\u091B`;
        }
        case "too_small": {
          let t11 = r10.inclusive ? ">=" : ">", i11 = e10[r10.origin] ?? null;
          if (i11) return `\u0927\u0947\u0930\u0948 \u0938\u093E\u0928\u094B: ${r10.origin} \u092E\u093E ${t11}${r10.minimum.toString()} ${i11.unit} ${i11.verb}`;
          return `\u0927\u0947\u0930\u0948 \u0938\u093E\u0928\u094B: ${r10.origin} ${t11}${r10.minimum.toString()} \u0939\u0941\u0928\u0941\u092A\u0930\u094D\u091B`;
        }
        case "invalid_format":
          if ("starts_with" === r10.format) return `\u0905\u092E\u093E\u0928\u094D\u092F \u0938\u094D\u091F\u094D\u0930\u093F\u0919: "${r10.prefix}" \u092C\u093E\u091F \u0938\u0941\u0930\u0941 \u0939\u0941\u0928\u0941\u092A\u0930\u094D\u091B`;
          if ("ends_with" === r10.format) return `\u0905\u092E\u093E\u0928\u094D\u092F \u0938\u094D\u091F\u094D\u0930\u093F\u0919: "${r10.suffix}" \u092E\u093E \u0938\u092E\u093E\u092A\u094D\u0924 \u0939\u0941\u0928\u0941\u092A\u0930\u094D\u091B`;
          if ("includes" === r10.format) return `\u0905\u092E\u093E\u0928\u094D\u092F \u0938\u094D\u091F\u094D\u0930\u093F\u0919: "${r10.includes}" \u0938\u092E\u093E\u0935\u0947\u0936 \u0939\u0941\u0928\u0941\u092A\u0930\u094D\u091B`;
          if ("regex" === r10.format) return `\u0905\u092E\u093E\u0928\u094D\u092F \u0938\u094D\u091F\u094D\u0930\u093F\u0919: \u0922\u093E\u0901\u091A\u093E ${r10.pattern} \u0938\u0901\u0917 \u092E\u0947\u0932 \u0916\u093E\u0928\u0941\u092A\u0930\u094D\u091B`;
          return `\u0905\u092E\u093E\u0928\u094D\u092F ${t10[r10.format] ?? r10.format}`;
        case "not_multiple_of":
          return `\u0905\u092E\u093E\u0928\u094D\u092F \u0938\u0902\u0916\u094D\u092F\u093E: ${r10.divisor} \u0915\u094B \u0917\u0941\u0923\u091C \u0939\u0941\u0928\u0941\u092A\u0930\u094D\u091B`;
        case "unrecognized_keys":
          return `\u0905\u092A\u0930\u093F\u091A\u093F\u0924 \u0915\u0941\u091E\u094D\u091C\u0940${r10.keys.length > 1 ? "\u0939\u0930\u0942" : ""}: ${d(r10.keys, ", ")}`;
        case "invalid_key":
          return `\u0905\u092E\u093E\u0928\u094D\u092F \u0915\u0941\u091E\u094D\u091C\u0940: ${r10.origin} \u092E\u093E`;
        case "invalid_union":
          if (r10.options && Array.isArray(r10.options) && r10.options.length > 0) {
            let e11 = r10.options.map((e12) => `'${e12}'`).join(" | ");
            return `\u0905\u092E\u093E\u0928\u094D\u092F \u0921\u093F\u0938\u094D\u0915\u094D\u0930\u093F\u092E\u093F\u0928\u0947\u091F\u0930 \u092E\u093E\u0928: \u0905\u092A\u0947\u0915\u094D\u0937\u093F\u0924 ${e11}`;
          }
          return "\u0905\u092E\u093E\u0928\u094D\u092F \u0907\u0928\u092A\u0941\u091F";
        case "invalid_element":
          return `\u0905\u092E\u093E\u0928\u094D\u092F \u092E\u093E\u0928: ${r10.origin} \u092E\u093E`;
        default:
          return "\u0905\u092E\u093E\u0928\u094D\u092F \u0907\u0928\u092A\u0941\u091F";
      }
    }) };
  }, "nl", 0, function() {
    let e10, t10, i10;
    return { localeError: (e10 = { string: { unit: "tekens", verb: "heeft" }, file: { unit: "bytes", verb: "heeft" }, array: { unit: "elementen", verb: "heeft" }, set: { unit: "elementen", verb: "heeft" }, map: { unit: "elementen", verb: "heeft" } }, t10 = { regex: "invoer", email: "emailadres", url: "URL", emoji: "emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO datum en tijd", date: "ISO datum", time: "ISO tijd", duration: "ISO duur", ipv4: "IPv4-adres", ipv6: "IPv6-adres", mac: "MAC-adres", cidrv4: "IPv4-bereik", cidrv6: "IPv6-bereik", base64: "base64-gecodeerde tekst", base64url: "base64 URL-gecodeerde tekst", json_string: "JSON string", e164: "E.164-nummer", credit_card: "creditcardnummer", currency_code: "valutacode", iban: "IBAN", jwt: "JWT", template_literal: "invoer" }, i10 = { nan: "NaN", number: "getal" }, (r10) => {
      switch (r10.code) {
        case "invalid_type": {
          let e11 = i10[r10.expected] ?? r10.expected, t11 = eg(r10.input), n10 = i10[t11] ?? t11;
          if (/^[A-Z]/.test(r10.expected)) return `Ongeldige invoer: verwacht instanceof ${r10.expected}, ontving ${n10}`;
          return `Ongeldige invoer: verwacht ${e11}, ontving ${n10}`;
        }
        case "invalid_value":
          if (1 === r10.values.length) return `Ongeldige invoer: verwacht ${K(r10.values[0])}`;
          return `Ongeldige optie: verwacht \xE9\xE9n van ${d(r10.values, "|")}`;
        case "too_big": {
          let t11 = r10.inclusive ? "<=" : "<", i11 = e10[r10.origin] ?? null, n10 = "date" === r10.origin ? "laat" : "string" === r10.origin ? "lang" : "groot";
          if (i11) return `Te ${n10}: verwacht dat ${r10.origin ?? "waarde"} ${t11}${r10.maximum.toString()} ${i11.unit ?? "elementen"} ${i11.verb}`;
          return `Te ${n10}: verwacht dat ${r10.origin ?? "waarde"} ${t11}${r10.maximum.toString()} is`;
        }
        case "too_small": {
          let t11 = r10.inclusive ? ">=" : ">", i11 = e10[r10.origin] ?? null, n10 = "date" === r10.origin ? "vroeg" : "string" === r10.origin ? "kort" : "klein";
          if (i11) return `Te ${n10}: verwacht dat ${r10.origin} ${t11}${r10.minimum.toString()} ${i11.unit} ${i11.verb}`;
          return `Te ${n10}: verwacht dat ${r10.origin} ${t11}${r10.minimum.toString()} is`;
        }
        case "invalid_format":
          if ("starts_with" === r10.format) return `Ongeldige tekst: moet met "${r10.prefix}" beginnen`;
          if ("ends_with" === r10.format) return `Ongeldige tekst: moet op "${r10.suffix}" eindigen`;
          if ("includes" === r10.format) return `Ongeldige tekst: moet "${r10.includes}" bevatten`;
          if ("regex" === r10.format) return `Ongeldige tekst: moet overeenkomen met patroon ${r10.pattern}`;
          return `Ongeldig: ${t10[r10.format] ?? r10.format}`;
        case "not_multiple_of":
          return `Ongeldig getal: moet een veelvoud van ${r10.divisor} zijn`;
        case "unrecognized_keys":
          return `Onbekende key${r10.keys.length > 1 ? "s" : ""}: ${d(r10.keys, ", ")}`;
        case "invalid_key":
          return `Ongeldige key in ${r10.origin}`;
        case "invalid_union":
        default:
          return "Ongeldige invoer";
        case "invalid_element":
          return `Ongeldige waarde in ${r10.origin}`;
      }
    }) };
  }, "nn", 0, function() {
    let e10, t10, i10;
    return { localeError: (e10 = { string: { unit: "teikn", verb: "\xE5 ha" }, file: { unit: "bytes", verb: "\xE5 ha" }, array: { unit: "element", verb: "\xE5 innehalde" }, set: { unit: "element", verb: "\xE5 innehalde" }, map: { unit: "element", verb: "\xE5 innehalde" } }, t10 = { regex: "input", email: "e-postadresse", url: "URL", emoji: "emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO dato- og klokkeslett", date: "ISO-dato", time: "ISO-klokkeslett", duration: "ISO-varigheit", ipv4: "IPv4-adresse", ipv6: "IPv6-adresse", mac: "MAC-adresse", cidrv4: "IPv4-spekter", cidrv6: "IPv6-spekter", base64: "base64-enkoda streng", base64url: "base64url-enkoda streng", json_string: "JSON-streng", e164: "E.164-nummer", credit_card: "kredittkortnummer", currency_code: "valutakode", iban: "IBAN", jwt: "JWT", template_literal: "input" }, i10 = { nan: "NaN", number: "tal", array: "liste" }, (r10) => {
      switch (r10.code) {
        case "invalid_type": {
          let e11 = i10[r10.expected] ?? r10.expected, t11 = eg(r10.input), n10 = i10[t11] ?? t11;
          if (/^[A-Z]/.test(r10.expected)) return `Ugyldig input: forventa instanceof ${r10.expected}, fekk ${n10}`;
          return `Ugyldig input: forventa ${e11}, fekk ${n10}`;
        }
        case "invalid_value":
          if (1 === r10.values.length) return `Ugyldig verdi: forventa ${K(r10.values[0])}`;
          return `Ugyldig val: forventa eitt av ${d(r10.values, "|")}`;
        case "too_big": {
          let t11 = r10.inclusive ? "<=" : "<", i11 = e10[r10.origin] ?? null;
          if (i11) return `For stor(t): forventa ${r10.origin ?? "value"} til \xE5 ha ${t11}${r10.maximum.toString()} ${i11.unit ?? "element"}`;
          return `For stor(t): forventa ${r10.origin ?? "value"} til \xE5 ha ${t11}${r10.maximum.toString()}`;
        }
        case "too_small": {
          let t11 = r10.inclusive ? ">=" : ">", i11 = e10[r10.origin] ?? null;
          if (i11) return `For lite(n): forventa ${r10.origin} til \xE5 ha ${t11}${r10.minimum.toString()} ${i11.unit}`;
          return `For lite(n): forventa ${r10.origin} til \xE5 ha ${t11}${r10.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === r10.format) return `Ugyldig streng: m\xE5 starte med "${r10.prefix}"`;
          if ("ends_with" === r10.format) return `Ugyldig streng: m\xE5 slutte med "${r10.suffix}"`;
          if ("includes" === r10.format) return `Ugyldig streng: m\xE5 innehalde "${r10.includes}"`;
          if ("regex" === r10.format) return `Ugyldig streng: m\xE5 matche m\xF8nsteret ${r10.pattern}`;
          return `Ugyldig ${t10[r10.format] ?? r10.format}`;
        case "not_multiple_of":
          return `Ugyldig tal: m\xE5 vere eit multiplum av ${r10.divisor}`;
        case "unrecognized_keys":
          return `${r10.keys.length > 1 ? "Ukjende n\xF8klar" : "Ukjend n\xF8kkel"}: ${d(r10.keys, ", ")}`;
        case "invalid_key":
          return `Ugyldig n\xF8kkel i ${r10.origin}`;
        case "invalid_union":
        default:
          return "Ugyldig input";
        case "invalid_element":
          return `Ugyldig verdi i ${r10.origin}`;
      }
    }) };
  }, "no", 0, function() {
    let e10, t10, i10;
    return { localeError: (e10 = { string: { unit: "tegn", verb: "\xE5 ha" }, file: { unit: "bytes", verb: "\xE5 ha" }, array: { unit: "elementer", verb: "\xE5 inneholde" }, set: { unit: "elementer", verb: "\xE5 inneholde" }, map: { unit: "elementer", verb: "\xE5 inneholde" } }, t10 = { regex: "input", email: "e-postadresse", url: "URL", emoji: "emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO dato- og klokkeslett", date: "ISO-dato", time: "ISO-klokkeslett", duration: "ISO-varighet", ipv4: "IPv4-adresse", ipv6: "IPv6-adresse", mac: "MAC-adresse", cidrv4: "IPv4-spekter", cidrv6: "IPv6-spekter", base64: "base64-enkodet streng", base64url: "base64url-enkodet streng", json_string: "JSON-streng", e164: "E.164-nummer", credit_card: "kredittkortnummer", currency_code: "valutakode", iban: "IBAN", jwt: "JWT", template_literal: "input" }, i10 = { nan: "NaN", number: "tall", array: "liste" }, (r10) => {
      switch (r10.code) {
        case "invalid_type": {
          let e11 = i10[r10.expected] ?? r10.expected, t11 = eg(r10.input), n10 = i10[t11] ?? t11;
          if (/^[A-Z]/.test(r10.expected)) return `Ugyldig input: forventet instanceof ${r10.expected}, fikk ${n10}`;
          return `Ugyldig input: forventet ${e11}, fikk ${n10}`;
        }
        case "invalid_value":
          if (1 === r10.values.length) return `Ugyldig verdi: forventet ${K(r10.values[0])}`;
          return `Ugyldig valg: forventet en av ${d(r10.values, "|")}`;
        case "too_big": {
          let t11 = r10.inclusive ? "<=" : "<", i11 = e10[r10.origin] ?? null;
          if (i11) return `For stor(t): forventet ${r10.origin ?? "value"} til \xE5 ha ${t11}${r10.maximum.toString()} ${i11.unit ?? "elementer"}`;
          return `For stor(t): forventet ${r10.origin ?? "value"} til \xE5 ha ${t11}${r10.maximum.toString()}`;
        }
        case "too_small": {
          let t11 = r10.inclusive ? ">=" : ">", i11 = e10[r10.origin] ?? null;
          if (i11) return `For lite(n): forventet ${r10.origin} til \xE5 ha ${t11}${r10.minimum.toString()} ${i11.unit}`;
          return `For lite(n): forventet ${r10.origin} til \xE5 ha ${t11}${r10.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === r10.format) return `Ugyldig streng: m\xE5 starte med "${r10.prefix}"`;
          if ("ends_with" === r10.format) return `Ugyldig streng: m\xE5 ende med "${r10.suffix}"`;
          if ("includes" === r10.format) return `Ugyldig streng: m\xE5 inneholde "${r10.includes}"`;
          if ("regex" === r10.format) return `Ugyldig streng: m\xE5 matche m\xF8nsteret ${r10.pattern}`;
          return `Ugyldig ${t10[r10.format] ?? r10.format}`;
        case "not_multiple_of":
          return `Ugyldig tall: m\xE5 v\xE6re et multiplum av ${r10.divisor}`;
        case "unrecognized_keys":
          return `${r10.keys.length > 1 ? "Ukjente n\xF8kler" : "Ukjent n\xF8kkel"}: ${d(r10.keys, ", ")}`;
        case "invalid_key":
          return `Ugyldig n\xF8kkel i ${r10.origin}`;
        case "invalid_union":
        default:
          return "Ugyldig input";
        case "invalid_element":
          return `Ugyldig verdi i ${r10.origin}`;
      }
    }) };
  }, "ota", 0, function() {
    let e10, t10, i10;
    return { localeError: (e10 = { string: { unit: "harf", verb: "olmal\u0131d\u0131r" }, file: { unit: "bayt", verb: "olmal\u0131d\u0131r" }, array: { unit: "unsur", verb: "olmal\u0131d\u0131r" }, set: { unit: "unsur", verb: "olmal\u0131d\u0131r" }, map: { unit: "unsur", verb: "olmal\u0131d\u0131r" } }, t10 = { regex: "giren", email: "epostag\xE2h", url: "URL", emoji: "emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO heng\xE2m\u0131", date: "ISO tarihi", time: "ISO zaman\u0131", duration: "ISO m\xFCddeti", ipv4: "IPv4 ni\u015F\xE2n\u0131", ipv6: "IPv6 ni\u015F\xE2n\u0131", mac: "MAC ni\u015F\xE2n\u0131", cidrv4: "IPv4 menzili", cidrv6: "IPv6 menzili", base64: "base64-\u015Fifreli metin", base64url: "base64url-\u015Fifreli metin", json_string: "JSON metin", e164: "E.164 say\u0131s\u0131", credit_card: "i'tib\xE2r kart\u0131 numaras\u0131", currency_code: "para birimi kodu", iban: "IBAN", jwt: "JWT", template_literal: "giren" }, i10 = { nan: "NaN", number: "numara", array: "saf", null: "gayb" }, (r10) => {
      switch (r10.code) {
        case "invalid_type": {
          let e11 = i10[r10.expected] ?? r10.expected, t11 = eg(r10.input), n10 = i10[t11] ?? t11;
          if (/^[A-Z]/.test(r10.expected)) return `F\xE2sit giren: umulan instanceof ${r10.expected}, al\u0131nan ${n10}`;
          return `F\xE2sit giren: umulan ${e11}, al\u0131nan ${n10}`;
        }
        case "invalid_value":
          if (1 === r10.values.length) return `F\xE2sit giren: umulan ${K(r10.values[0])}`;
          return `F\xE2sit tercih: m\xFBteberler ${d(r10.values, "|")}`;
        case "too_big": {
          let t11 = r10.inclusive ? "<=" : "<", i11 = e10[r10.origin] ?? null;
          if (i11) return `Fazla b\xFCy\xFCk: ${r10.origin ?? "value"}, ${t11}${r10.maximum.toString()} ${i11.unit ?? "elements"} sahip olmal\u0131yd\u0131.`;
          return `Fazla b\xFCy\xFCk: ${r10.origin ?? "value"}, ${t11}${r10.maximum.toString()} olmal\u0131yd\u0131.`;
        }
        case "too_small": {
          let t11 = r10.inclusive ? ">=" : ">", i11 = e10[r10.origin] ?? null;
          if (i11) return `Fazla k\xFC\xE7\xFCk: ${r10.origin}, ${t11}${r10.minimum.toString()} ${i11.unit} sahip olmal\u0131yd\u0131.`;
          return `Fazla k\xFC\xE7\xFCk: ${r10.origin}, ${t11}${r10.minimum.toString()} olmal\u0131yd\u0131.`;
        }
        case "invalid_format":
          if ("starts_with" === r10.format) return `F\xE2sit metin: "${r10.prefix}" ile ba\u015Flamal\u0131.`;
          if ("ends_with" === r10.format) return `F\xE2sit metin: "${r10.suffix}" ile bitmeli.`;
          if ("includes" === r10.format) return `F\xE2sit metin: "${r10.includes}" ihtiv\xE2 etmeli.`;
          if ("regex" === r10.format) return `F\xE2sit metin: ${r10.pattern} nak\u015F\u0131na uymal\u0131.`;
          return `F\xE2sit ${t10[r10.format] ?? r10.format}`;
        case "not_multiple_of":
          return `F\xE2sit say\u0131: ${r10.divisor} kat\u0131 olmal\u0131yd\u0131.`;
        case "unrecognized_keys":
          return `Tan\u0131nmayan anahtar ${r10.keys.length > 1 ? "s" : ""}: ${d(r10.keys, ", ")}`;
        case "invalid_key":
          return `${r10.origin} i\xE7in tan\u0131nmayan anahtar var.`;
        case "invalid_union":
          return "Giren tan\u0131namad\u0131.";
        case "invalid_element":
          return `${r10.origin} i\xE7in tan\u0131nmayan k\u0131ymet var.`;
        default:
          return "K\u0131ymet tan\u0131namad\u0131.";
      }
    }) };
  }, "pl", 0, function() {
    let e10, t10, i10;
    return { localeError: (e10 = { string: { unit: "znak\xF3w", verb: "mie\u0107" }, file: { unit: "bajt\xF3w", verb: "mie\u0107" }, array: { unit: "element\xF3w", verb: "mie\u0107" }, set: { unit: "element\xF3w", verb: "mie\u0107" }, map: { unit: "element\xF3w", verb: "mie\u0107" } }, t10 = { regex: "wyra\u017Cenie", email: "adres email", url: "URL", emoji: "emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "data i godzina w formacie ISO", date: "data w formacie ISO", time: "godzina w formacie ISO", duration: "czas trwania ISO", ipv4: "adres IPv4", ipv6: "adres IPv6", mac: "adres MAC", cidrv4: "zakres IPv4", cidrv6: "zakres IPv6", base64: "ci\u0105g znak\xF3w zakodowany w formacie base64", base64url: "ci\u0105g znak\xF3w zakodowany w formacie base64url", json_string: "ci\u0105g znak\xF3w w formacie JSON", e164: "liczba E.164", credit_card: "numer karty kredytowej", currency_code: "kod waluty", iban: "IBAN", jwt: "JWT", template_literal: "wej\u015Bcie" }, i10 = { nan: "NaN", number: "liczba", array: "tablica" }, (r10) => {
      switch (r10.code) {
        case "invalid_type": {
          let e11 = i10[r10.expected] ?? r10.expected, t11 = eg(r10.input), n10 = i10[t11] ?? t11;
          if (/^[A-Z]/.test(r10.expected)) return `Nieprawid\u0142owe dane wej\u015Bciowe: oczekiwano instanceof ${r10.expected}, otrzymano ${n10}`;
          return `Nieprawid\u0142owe dane wej\u015Bciowe: oczekiwano ${e11}, otrzymano ${n10}`;
        }
        case "invalid_value":
          if (1 === r10.values.length) return `Nieprawid\u0142owe dane wej\u015Bciowe: oczekiwano ${K(r10.values[0])}`;
          return `Nieprawid\u0142owa opcja: oczekiwano jednej z warto\u015Bci ${d(r10.values, "|")}`;
        case "too_big": {
          let t11 = r10.inclusive ? "<=" : "<", i11 = e10[r10.origin] ?? null;
          if (i11) return `Za du\u017Ca warto\u015B\u0107: oczekiwano, \u017Ce ${r10.origin ?? "warto\u015B\u0107"} b\u0119dzie mie\u0107 ${t11}${r10.maximum.toString()} ${i11.unit ?? "element\xF3w"}`;
          return `Zbyt du\u017C(y/a/e): oczekiwano, \u017Ce ${r10.origin ?? "warto\u015B\u0107"} b\u0119dzie wynosi\u0107 ${t11}${r10.maximum.toString()}`;
        }
        case "too_small": {
          let t11 = r10.inclusive ? ">=" : ">", i11 = e10[r10.origin] ?? null;
          if (i11) return `Za ma\u0142a warto\u015B\u0107: oczekiwano, \u017Ce ${r10.origin ?? "warto\u015B\u0107"} b\u0119dzie mie\u0107 ${t11}${r10.minimum.toString()} ${i11.unit ?? "element\xF3w"}`;
          return `Zbyt ma\u0142(y/a/e): oczekiwano, \u017Ce ${r10.origin ?? "warto\u015B\u0107"} b\u0119dzie wynosi\u0107 ${t11}${r10.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === r10.format) return `Nieprawid\u0142owy ci\u0105g znak\xF3w: musi zaczyna\u0107 si\u0119 od "${r10.prefix}"`;
          if ("ends_with" === r10.format) return `Nieprawid\u0142owy ci\u0105g znak\xF3w: musi ko\u0144czy\u0107 si\u0119 na "${r10.suffix}"`;
          if ("includes" === r10.format) return `Nieprawid\u0142owy ci\u0105g znak\xF3w: musi zawiera\u0107 "${r10.includes}"`;
          if ("regex" === r10.format) return `Nieprawid\u0142owy ci\u0105g znak\xF3w: musi odpowiada\u0107 wzorcowi ${r10.pattern}`;
          return `Nieprawid\u0142ow(y/a/e) ${t10[r10.format] ?? r10.format}`;
        case "not_multiple_of":
          return `Nieprawid\u0142owa liczba: musi by\u0107 wielokrotno\u015Bci\u0105 ${r10.divisor}`;
        case "unrecognized_keys":
          return `Nierozpoznane klucze${r10.keys.length > 1 ? "s" : ""}: ${d(r10.keys, ", ")}`;
        case "invalid_key":
          return `Nieprawid\u0142owy klucz w ${r10.origin}`;
        case "invalid_union":
        default:
          return "Nieprawid\u0142owe dane wej\u015Bciowe";
        case "invalid_element":
          return `Nieprawid\u0142owa warto\u015B\u0107 w ${r10.origin}`;
      }
    }) };
  }, "ps", 0, function() {
    let e10, t10, i10;
    return { localeError: (e10 = { string: { unit: "\u062A\u0648\u06A9\u064A", verb: "\u0648\u0644\u0631\u064A" }, file: { unit: "\u0628\u0627\u06CC\u067C\u0633", verb: "\u0648\u0644\u0631\u064A" }, array: { unit: "\u062A\u0648\u06A9\u064A", verb: "\u0648\u0644\u0631\u064A" }, set: { unit: "\u062A\u0648\u06A9\u064A", verb: "\u0648\u0644\u0631\u064A" }, map: { unit: "\u062A\u0648\u06A9\u064A", verb: "\u0648\u0644\u0631\u064A" } }, t10 = { regex: "\u0648\u0631\u0648\u062F\u064A", email: "\u0628\u0631\u06CC\u069A\u0646\u0627\u0644\u06CC\u06A9", url: "\u06CC\u0648 \u0622\u0631 \u0627\u0644", emoji: "\u0627\u06CC\u0645\u0648\u062C\u064A", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "\u0646\u06CC\u067C\u0647 \u0627\u0648 \u0648\u062E\u062A", date: "\u0646\u06D0\u067C\u0647", time: "\u0648\u062E\u062A", duration: "\u0645\u0648\u062F\u0647", ipv4: "\u062F IPv4 \u067E\u062A\u0647", ipv6: "\u062F IPv6 \u067E\u062A\u0647", mac: "\u062F MAC \u067E\u062A\u0647", cidrv4: "\u062F IPv4 \u0633\u0627\u062D\u0647", cidrv6: "\u062F IPv6 \u0633\u0627\u062D\u0647", base64: "base64-encoded \u0645\u062A\u0646", base64url: "base64url-encoded \u0645\u062A\u0646", json_string: "JSON \u0645\u062A\u0646", e164: "\u062F E.164 \u0634\u0645\u06D0\u0631\u0647", credit_card: "\u062F \u06A9\u0631\u06CC\u0689\u06CC\u067C \u06A9\u0627\u0631\u062A \u0634\u0645\u06CC\u0631\u0647", currency_code: "\u062F \u0627\u0633\u0639\u0627\u0631\u0648 \u06A9\u0648\u0689", iban: "IBAN", jwt: "JWT", template_literal: "\u0648\u0631\u0648\u062F\u064A" }, i10 = { nan: "NaN", number: "\u0639\u062F\u062F", array: "\u0627\u0631\u06D0" }, (r10) => {
      switch (r10.code) {
        case "invalid_type": {
          let e11 = i10[r10.expected] ?? r10.expected, t11 = eg(r10.input), n10 = i10[t11] ?? t11;
          if (/^[A-Z]/.test(r10.expected)) return `\u0646\u0627\u0633\u0645 \u0648\u0631\u0648\u062F\u064A: \u0628\u0627\u06CC\u062F instanceof ${r10.expected} \u0648\u0627\u06CC, \u0645\u06AB\u0631 ${n10} \u062A\u0631\u0644\u0627\u0633\u0647 \u0634\u0648`;
          return `\u0646\u0627\u0633\u0645 \u0648\u0631\u0648\u062F\u064A: \u0628\u0627\u06CC\u062F ${e11} \u0648\u0627\u06CC, \u0645\u06AB\u0631 ${n10} \u062A\u0631\u0644\u0627\u0633\u0647 \u0634\u0648`;
        }
        case "invalid_value":
          if (1 === r10.values.length) return `\u0646\u0627\u0633\u0645 \u0648\u0631\u0648\u062F\u064A: \u0628\u0627\u06CC\u062F ${K(r10.values[0])} \u0648\u0627\u06CC`;
          return `\u0646\u0627\u0633\u0645 \u0627\u0646\u062A\u062E\u0627\u0628: \u0628\u0627\u06CC\u062F \u06CC\u0648 \u0644\u0647 ${d(r10.values, "|")} \u0685\u062E\u0647 \u0648\u0627\u06CC`;
        case "too_big": {
          let t11 = r10.inclusive ? "<=" : "<", i11 = e10[r10.origin] ?? null;
          if (i11) return `\u0689\u06CC\u0631 \u0644\u0648\u06CC: ${r10.origin ?? "\u0627\u0631\u0632\u069A\u062A"} \u0628\u0627\u06CC\u062F ${t11}${r10.maximum.toString()} ${i11.unit ?? "\u0639\u0646\u0635\u0631\u0648\u0646\u0647"} \u0648\u0644\u0631\u064A`;
          return `\u0689\u06CC\u0631 \u0644\u0648\u06CC: ${r10.origin ?? "\u0627\u0631\u0632\u069A\u062A"} \u0628\u0627\u06CC\u062F ${t11}${r10.maximum.toString()} \u0648\u064A`;
        }
        case "too_small": {
          let t11 = r10.inclusive ? ">=" : ">", i11 = e10[r10.origin] ?? null;
          if (i11) return `\u0689\u06CC\u0631 \u06A9\u0648\u0686\u0646\u06CC: ${r10.origin} \u0628\u0627\u06CC\u062F ${t11}${r10.minimum.toString()} ${i11.unit} \u0648\u0644\u0631\u064A`;
          return `\u0689\u06CC\u0631 \u06A9\u0648\u0686\u0646\u06CC: ${r10.origin} \u0628\u0627\u06CC\u062F ${t11}${r10.minimum.toString()} \u0648\u064A`;
        }
        case "invalid_format":
          if ("starts_with" === r10.format) return `\u0646\u0627\u0633\u0645 \u0645\u062A\u0646: \u0628\u0627\u06CC\u062F \u062F "${r10.prefix}" \u0633\u0631\u0647 \u067E\u06CC\u0644 \u0634\u064A`;
          if ("ends_with" === r10.format) return `\u0646\u0627\u0633\u0645 \u0645\u062A\u0646: \u0628\u0627\u06CC\u062F \u062F "${r10.suffix}" \u0633\u0631\u0647 \u067E\u0627\u06CC \u062A\u0647 \u0648\u0631\u0633\u064A\u0696\u064A`;
          if ("includes" === r10.format) return `\u0646\u0627\u0633\u0645 \u0645\u062A\u0646: \u0628\u0627\u06CC\u062F "${r10.includes}" \u0648\u0644\u0631\u064A`;
          if ("regex" === r10.format) return `\u0646\u0627\u0633\u0645 \u0645\u062A\u0646: \u0628\u0627\u06CC\u062F \u062F ${r10.pattern} \u0633\u0631\u0647 \u0645\u0637\u0627\u0628\u0642\u062A \u0648\u0644\u0631\u064A`;
          return `${t10[r10.format] ?? r10.format} \u0646\u0627\u0633\u0645 \u062F\u06CC`;
        case "not_multiple_of":
          return `\u0646\u0627\u0633\u0645 \u0639\u062F\u062F: \u0628\u0627\u06CC\u062F \u062F ${r10.divisor} \u0645\u0636\u0631\u0628 \u0648\u064A`;
        case "unrecognized_keys":
          return `\u0646\u0627\u0633\u0645 ${r10.keys.length > 1 ? "\u06A9\u0644\u06CC\u0689\u0648\u0646\u0647" : "\u06A9\u0644\u06CC\u0689"}: ${d(r10.keys, ", ")}`;
        case "invalid_key":
          return `\u0646\u0627\u0633\u0645 \u06A9\u0644\u06CC\u0689 \u067E\u0647 ${r10.origin} \u06A9\u06D0`;
        case "invalid_union":
        default:
          return "\u0646\u0627\u0633\u0645\u0647 \u0648\u0631\u0648\u062F\u064A";
        case "invalid_element":
          return `\u0646\u0627\u0633\u0645 \u0639\u0646\u0635\u0631 \u067E\u0647 ${r10.origin} \u06A9\u06D0`;
      }
    }) };
  }, "pt", 0, function() {
    return { localeError: /* @__PURE__ */ (() => {
      let e10 = { string: { unit: "caracteres" }, file: { unit: "bytes" }, array: { unit: "elementos" }, set: { unit: "elementos" }, map: { unit: "entradas" } }, t10 = { regex: "a entrada", email: "o endere\xE7o de e-mail", url: "o URL", emoji: "o emoji", uuid: "o UUID", uuidv4: "o UUIDv4", uuidv6: "o UUIDv6", nanoid: "o nanoid", guid: "o GUID", cuid: "o cuid", cuid2: "o cuid2", ulid: "o ULID", xid: "o XID", ksuid: "o KSUID", datetime: "a data e hora ISO", date: "a data ISO", time: "a hora ISO", duration: "a dura\xE7\xE3o ISO", ipv4: "o endere\xE7o IPv4", ipv6: "o endere\xE7o IPv6", mac: "o endere\xE7o MAC", cidrv4: "o intervalo de endere\xE7os IPv4", cidrv6: "o intervalo de endere\xE7os IPv6", base64: "o texto codificado em base64", base64url: "o texto codificado em base64url", json_string: "o texto JSON", e164: "o n\xFAmero E.164", credit_card: "o n\xFAmero de cart\xE3o de cr\xE9dito", currency_code: "o c\xF3digo de moeda", iban: "o IBAN", jwt: "o JWT", template_literal: "a entrada" }, i10 = { definite: "o", indefinite: "um" }, r10 = { definite: "a", indefinite: "uma" }, n10 = { string: { name: "texto", articles: i10 }, number: { name: "n\xFAmero", articles: i10 }, int: { name: "n\xFAmero inteiro", articles: i10 }, boolean: { name: "valor booleano", articles: i10 }, bigint: { name: "n\xFAmero bigint", articles: i10 }, symbol: { name: "s\xEDmbolo", articles: i10 }, undefined: { name: 'valor "undefined"', articles: i10 }, null: { name: 'valor "nulo"', articles: i10 }, never: { name: 'valor "never"', articles: i10 }, void: { name: 'valor "void"', articles: i10 }, date: { name: "data", articles: r10 }, array: { name: "vetor", articles: i10 }, object: { name: "objeto", articles: i10 }, tuple: { name: "tuplo", articles: i10 }, record: { name: "registo", articles: i10 }, map: { name: "mapa", articles: i10 }, set: { name: "conjunto", articles: i10 }, file: { name: "ficheiro", articles: i10 }, nonoptional: { name: "valor n\xE3o opcional", articles: i10 }, nan: { name: 'valor "NaN"', articles: i10 }, function: { name: "fun\xE7\xE3o", articles: r10 } };
      function a10(e11, t11) {
        let r11 = n10[e11] ?? { name: `valor "${e11}"`, articles: i10 };
        return `${r11.articles[t11]} ${r11.name}`;
      }
      return (i11) => {
        switch (i11.code) {
          case "invalid_type": {
            let e11 = a10(i11.expected, "indefinite"), t11 = a10(eg(i11.input), "indefinite");
            return `Entrada inv\xE1lida: esperava ${e11}, recebeu ${t11}`;
          }
          case "invalid_value":
            if (1 === i11.values.length) return `Entrada inv\xE1lida: esperava ${K(i11.values[0])}`;
            return `Op\xE7\xE3o inv\xE1lida: esperava uma das seguintes op\xE7\xF5es: ${d(i11.values, "|")}`;
          case "too_big": {
            let t11 = i11.inclusive ? "<=" : "<", r11 = e10[i11.origin] ?? null;
            if (r11) return `Demasiado grande: esperava que ${a10(i11.origin, "definite")} tivesse ${t11} ${i11.maximum.toString()} ${r11.unit ?? "elementos"}`;
            return `Demasiado grande: esperava que ${a10(i11.origin, "definite")} fosse ${t11} ${i11.maximum.toString()}`;
          }
          case "too_small": {
            let t11 = i11.inclusive ? ">=" : ">", r11 = e10[i11.origin] ?? null;
            if (r11) return `Demasiado pequeno: esperava que ${a10(i11.origin, "definite")} tivesse ${t11} ${i11.minimum.toString()} ${r11.unit ?? "elementos"}`;
            return `Demasiado pequeno: esperava que ${a10(i11.origin, "definite")} fosse ${t11} ${i11.minimum.toString()}`;
          }
          case "invalid_format":
            if ("starts_with" === i11.format) return `Texto inv\xE1lido: deve come\xE7ar por "${i11.prefix}"`;
            if ("ends_with" === i11.format) return `Texto inv\xE1lido: deve terminar em "${i11.suffix}"`;
            if ("includes" === i11.format) return `Texto inv\xE1lido: deve incluir "${i11.includes}"`;
            if ("regex" === i11.format) return `Texto inv\xE1lido: deve corresponder ao padr\xE3o ${i11.pattern}`;
            return `Formato d${t10[i11.format] ?? i11.format} inv\xE1lido`;
          case "not_multiple_of":
            return `N\xFAmero inv\xE1lido: deve ser m\xFAltiplo de ${i11.divisor}`;
          case "unrecognized_keys": {
            let e11 = i11.keys.length > 1 ? "s" : "";
            return `Chave${e11} inv\xE1lida${e11}: ${d(i11.keys, ", ")}`;
          }
          case "invalid_key":
          case "invalid_element":
            return `Entrada inv\xE1lida n${a10(i11.origin, "definite")}`;
          case "invalid_union":
            if (i11.options && Array.isArray(i11.options) && i11.options.length > 0) {
              let e11 = i11.options.map((e12) => `'${e12}'`).join(" | ");
              return `Valor de discrimina\xE7\xE3o inv\xE1lido. Esperava ${e11}`;
            }
            return "Entrada inv\xE1lida";
          default:
            return "Entrada inv\xE1lida";
        }
      };
    })() };
  }, "ptBR", 0, function() {
    return { localeError: /* @__PURE__ */ (() => {
      let e10 = { string: { unit: "caracteres" }, file: { unit: "bytes" }, array: { unit: "elementos" }, set: { unit: "elementos" }, map: { unit: "entradas" } }, t10 = { regex: "a entrada", email: "o endere\xE7o de e-mail", url: "o URL", emoji: "o emoji", uuid: "o UUID", uuidv4: "o UUIDv4", uuidv6: "o UUIDv6", nanoid: "o nanoid", guid: "o GUID", cuid: "o cuid", cuid2: "o cuid2", ulid: "o ULID", xid: "o XID", ksuid: "o KSUID", datetime: "a data e hora ISO", date: "a data ISO", time: "a hora ISO", duration: "a dura\xE7\xE3o ISO", ipv4: "o endere\xE7o IPv4", ipv6: "o endere\xE7o IPv6", mac: "o endere\xE7o MAC", cidrv4: "a faixa de endere\xE7os IPv4", cidrv6: "a faixa de endere\xE7os IPv6", base64: "o texto codificado em base64", base64url: "o texto codificado em base64url", json_string: "o texto JSON", e164: "o n\xFAmero E.164", credit_card: "o n\xFAmero de cart\xE3o de cr\xE9dito", currency_code: "o c\xF3digo de moeda", iban: "o IBAN", jwt: "o JWT", template_literal: "a entrada" }, i10 = { definite: "o", indefinite: "um" }, r10 = { definite: "a", indefinite: "uma" }, n10 = { string: { name: "texto", articles: i10 }, number: { name: "n\xFAmero", articles: i10 }, int: { name: "n\xFAmero inteiro", articles: i10 }, boolean: { name: "valor booleano", articles: i10 }, bigint: { name: "n\xFAmero bigint", articles: i10 }, symbol: { name: "s\xEDmbolo", articles: i10 }, undefined: { name: 'valor "undefined"', articles: i10 }, null: { name: 'valor "nulo"', articles: i10 }, never: { name: 'valor "never"', articles: i10 }, void: { name: 'valor "void"', articles: i10 }, date: { name: "data", articles: r10 }, array: { name: "vetor", articles: i10 }, object: { name: "objeto", articles: i10 }, tuple: { name: "tupla", articles: r10 }, record: { name: "registro", articles: i10 }, map: { name: "mapa", articles: i10 }, set: { name: "conjunto", articles: i10 }, file: { name: "arquivo", articles: i10 }, nonoptional: { name: "valor n\xE3o opcional", articles: i10 }, nan: { name: 'valor "NaN"', articles: i10 }, function: { name: "fun\xE7\xE3o", articles: r10 } };
      function a10(e11, t11) {
        let r11 = n10[e11] ?? { name: `valor "${e11}"`, articles: i10 };
        return `${r11.articles[t11]} ${r11.name}`;
      }
      return (i11) => {
        switch (i11.code) {
          case "invalid_type": {
            let e11 = a10(i11.expected, "indefinite"), t11 = a10(eg(i11.input), "indefinite");
            return `Entrada inv\xE1lida: esperava ${e11}, recebeu ${t11}`;
          }
          case "invalid_value":
            if (1 === i11.values.length) return `Entrada inv\xE1lida: esperava ${K(i11.values[0])}`;
            return `Op\xE7\xE3o inv\xE1lida: esperava uma das seguintes op\xE7\xF5es: ${d(i11.values, "|")}`;
          case "too_big": {
            let t11 = i11.inclusive ? "<=" : "<", r11 = e10[i11.origin] ?? null;
            if (r11) return `Grande demais: esperava que ${a10(i11.origin, "definite")} tivesse ${t11} ${i11.maximum.toString()} ${r11.unit ?? "elementos"}`;
            return `Grande demais: esperava que ${a10(i11.origin, "definite")} fosse ${t11} ${i11.maximum.toString()}`;
          }
          case "too_small": {
            let t11 = i11.inclusive ? ">=" : ">", r11 = e10[i11.origin] ?? null;
            if (r11) return `Pequeno demais: esperava que ${a10(i11.origin, "definite")} tivesse ${t11} ${i11.minimum.toString()} ${r11.unit ?? "elementos"}`;
            return `Pequeno demais: esperava que ${a10(i11.origin, "definite")} fosse ${t11} ${i11.minimum.toString()}`;
          }
          case "invalid_format":
            if ("starts_with" === i11.format) return `Texto inv\xE1lido: deve come\xE7ar com "${i11.prefix}"`;
            if ("ends_with" === i11.format) return `Texto inv\xE1lido: deve terminar com "${i11.suffix}"`;
            if ("includes" === i11.format) return `Texto inv\xE1lido: deve incluir "${i11.includes}"`;
            if ("regex" === i11.format) return `Texto inv\xE1lido: deve corresponder ao padr\xE3o ${i11.pattern}`;
            return `Formato d${t10[i11.format] ?? i11.format} inv\xE1lido`;
          case "not_multiple_of":
            return `N\xFAmero inv\xE1lido: deve ser m\xFAltiplo de ${i11.divisor}`;
          case "unrecognized_keys": {
            let e11 = i11.keys.length > 1 ? "s" : "";
            return `Chave${e11} inv\xE1lida${e11}: ${d(i11.keys, ", ")}`;
          }
          case "invalid_key":
          case "invalid_element":
            return `Entrada inv\xE1lida n${a10(i11.origin, "definite")}`;
          case "invalid_union":
            if (i11.options && Array.isArray(i11.options) && i11.options.length > 0) {
              let e11 = i11.options.map((e12) => `'${e12}'`).join(" | ");
              return `Valor de discrimina\xE7\xE3o inv\xE1lido. Esperava ${e11}`;
            }
            return "Entrada inv\xE1lida";
          default:
            return "Entrada inv\xE1lida";
        }
      };
    })() };
  }, "ro", 0, function() {
    let e10, t10, i10;
    return { localeError: (e10 = { string: { unit: "caractere", verb: "s\u0103 aib\u0103" }, file: { unit: "octe\u021Bi", verb: "s\u0103 aib\u0103" }, array: { unit: "elemente", verb: "s\u0103 aib\u0103" }, set: { unit: "elemente", verb: "s\u0103 aib\u0103" }, map: { unit: "intr\u0103ri", verb: "s\u0103 aib\u0103" } }, t10 = { regex: "intrare", email: "adres\u0103 de email", url: "URL", emoji: "emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "dat\u0103 \u0219i or\u0103 ISO", date: "dat\u0103 ISO", time: "or\u0103 ISO", duration: "durat\u0103 ISO", ipv4: "adres\u0103 IPv4", ipv6: "adres\u0103 IPv6", mac: "adres\u0103 MAC", cidrv4: "interval IPv4", cidrv6: "interval IPv6", base64: "\u0219ir codat base64", base64url: "\u0219ir codat base64url", json_string: "\u0219ir JSON", e164: "num\u0103r E.164", credit_card: "num\u0103r de card de credit", currency_code: "cod valutar", iban: "IBAN", jwt: "JWT", template_literal: "intrare" }, i10 = { nan: "NaN", string: "\u0219ir", number: "num\u0103r", boolean: "boolean", function: "func\u021Bie", array: "matrice", object: "obiect", undefined: "nedefinit", symbol: "simbol", bigint: "num\u0103r mare", void: "void", never: "never", map: "hart\u0103", set: "set" }, (r10) => {
      switch (r10.code) {
        case "invalid_type": {
          let e11 = i10[r10.expected] ?? r10.expected, t11 = eg(r10.input), n10 = i10[t11] ?? t11;
          return `Intrare invalid\u0103: a\u0219teptat ${e11}, primit ${n10}`;
        }
        case "invalid_value":
          if (1 === r10.values.length) return `Intrare invalid\u0103: a\u0219teptat ${K(r10.values[0])}`;
          return `Op\u021Biune invalid\u0103: a\u0219teptat una dintre ${d(r10.values, "|")}`;
        case "too_big": {
          let t11 = r10.inclusive ? "<=" : "<", i11 = e10[r10.origin] ?? null;
          if (i11) return `Prea mare: a\u0219teptat ca ${r10.origin ?? "valoarea"} ${i11.verb} ${t11}${r10.maximum.toString()} ${i11.unit ?? "elemente"}`;
          return `Prea mare: a\u0219teptat ca ${r10.origin ?? "valoarea"} s\u0103 fie ${t11}${r10.maximum.toString()}`;
        }
        case "too_small": {
          let t11 = r10.inclusive ? ">=" : ">", i11 = e10[r10.origin] ?? null;
          if (i11) return `Prea mic: a\u0219teptat ca ${r10.origin} ${i11.verb} ${t11}${r10.minimum.toString()} ${i11.unit}`;
          return `Prea mic: a\u0219teptat ca ${r10.origin} s\u0103 fie ${t11}${r10.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === r10.format) return `\u0218ir invalid: trebuie s\u0103 \xEEnceap\u0103 cu "${r10.prefix}"`;
          if ("ends_with" === r10.format) return `\u0218ir invalid: trebuie s\u0103 se termine cu "${r10.suffix}"`;
          if ("includes" === r10.format) return `\u0218ir invalid: trebuie s\u0103 includ\u0103 "${r10.includes}"`;
          if ("regex" === r10.format) return `\u0218ir invalid: trebuie s\u0103 se potriveasc\u0103 cu modelul ${r10.pattern}`;
          return `Format invalid: ${t10[r10.format] ?? r10.format}`;
        case "not_multiple_of":
          return `Num\u0103r invalid: trebuie s\u0103 fie multiplu de ${r10.divisor}`;
        case "unrecognized_keys":
          return `Chei nerecunoscute: ${d(r10.keys, ", ")}`;
        case "invalid_key":
          return `Cheie invalid\u0103 \xEEn ${r10.origin}`;
        case "invalid_union":
        default:
          return "Intrare invalid\u0103";
        case "invalid_element":
          return `Valoare invalid\u0103 \xEEn ${r10.origin}`;
      }
    }) };
  }, "ru", 0, function() {
    let e10, t10, i10;
    return { localeError: (e10 = { string: { unit: { one: "\u0441\u0438\u043C\u0432\u043E\u043B", few: "\u0441\u0438\u043C\u0432\u043E\u043B\u0430", many: "\u0441\u0438\u043C\u0432\u043E\u043B\u043E\u0432" }, verb: "\u0438\u043C\u0435\u0442\u044C" }, file: { unit: { one: "\u0431\u0430\u0439\u0442", few: "\u0431\u0430\u0439\u0442\u0430", many: "\u0431\u0430\u0439\u0442" }, verb: "\u0438\u043C\u0435\u0442\u044C" }, array: { unit: { one: "\u044D\u043B\u0435\u043C\u0435\u043D\u0442", few: "\u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430", many: "\u044D\u043B\u0435\u043C\u0435\u043D\u0442\u043E\u0432" }, verb: "\u0438\u043C\u0435\u0442\u044C" }, set: { unit: { one: "\u044D\u043B\u0435\u043C\u0435\u043D\u0442", few: "\u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430", many: "\u044D\u043B\u0435\u043C\u0435\u043D\u0442\u043E\u0432" }, verb: "\u0438\u043C\u0435\u0442\u044C" }, map: { unit: { one: "\u044D\u043B\u0435\u043C\u0435\u043D\u0442", few: "\u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430", many: "\u044D\u043B\u0435\u043C\u0435\u043D\u0442\u043E\u0432" }, verb: "\u0438\u043C\u0435\u0442\u044C" } }, t10 = { regex: "\u0432\u0432\u043E\u0434", email: "email \u0430\u0434\u0440\u0435\u0441", url: "URL", emoji: "\u044D\u043C\u043E\u0434\u0437\u0438", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO \u0434\u0430\u0442\u0430 \u0438 \u0432\u0440\u0435\u043C\u044F", date: "ISO \u0434\u0430\u0442\u0430", time: "ISO \u0432\u0440\u0435\u043C\u044F", duration: "ISO \u0434\u043B\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C", ipv4: "IPv4 \u0430\u0434\u0440\u0435\u0441", ipv6: "IPv6 \u0430\u0434\u0440\u0435\u0441", mac: "MAC \u0430\u0434\u0440\u0435\u0441", cidrv4: "IPv4 \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D", cidrv6: "IPv6 \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D", base64: "\u0441\u0442\u0440\u043E\u043A\u0430 \u0432 \u0444\u043E\u0440\u043C\u0430\u0442\u0435 base64", base64url: "\u0441\u0442\u0440\u043E\u043A\u0430 \u0432 \u0444\u043E\u0440\u043C\u0430\u0442\u0435 base64url", json_string: "JSON \u0441\u0442\u0440\u043E\u043A\u0430", e164: "\u043D\u043E\u043C\u0435\u0440 E.164", credit_card: "\u043D\u043E\u043C\u0435\u0440 \u043A\u0440\u0435\u0434\u0438\u0442\u043D\u043E\u0439 \u043A\u0430\u0440\u0442\u044B", currency_code: "\u043A\u043E\u0434 \u0432\u0430\u043B\u044E\u0442\u044B", iban: "IBAN", jwt: "JWT", template_literal: "\u0432\u0432\u043E\u0434" }, i10 = { nan: "NaN", number: "\u0447\u0438\u0441\u043B\u043E", array: "\u043C\u0430\u0441\u0441\u0438\u0432" }, (r10) => {
      switch (r10.code) {
        case "invalid_type": {
          let e11 = i10[r10.expected] ?? r10.expected, t11 = eg(r10.input), n10 = i10[t11] ?? t11;
          if (/^[A-Z]/.test(r10.expected)) return `\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0432\u0432\u043E\u0434: \u043E\u0436\u0438\u0434\u0430\u043B\u043E\u0441\u044C instanceof ${r10.expected}, \u043F\u043E\u043B\u0443\u0447\u0435\u043D\u043E ${n10}`;
          return `\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0432\u0432\u043E\u0434: \u043E\u0436\u0438\u0434\u0430\u043B\u043E\u0441\u044C ${e11}, \u043F\u043E\u043B\u0443\u0447\u0435\u043D\u043E ${n10}`;
        }
        case "invalid_value":
          if (1 === r10.values.length) return `\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0432\u0432\u043E\u0434: \u043E\u0436\u0438\u0434\u0430\u043B\u043E\u0441\u044C ${K(r10.values[0])}`;
          return `\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0432\u0430\u0440\u0438\u0430\u043D\u0442: \u043E\u0436\u0438\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0434\u043D\u043E \u0438\u0437 ${d(r10.values, "|")}`;
        case "too_big": {
          let t11 = r10.inclusive ? "<=" : "<", i11 = e10[r10.origin] ?? null;
          if (i11) {
            let e11 = aa(Number(r10.maximum), i11.unit.one, i11.unit.few, i11.unit.many);
            return `\u0421\u043B\u0438\u0448\u043A\u043E\u043C \u0431\u043E\u043B\u044C\u0448\u043E\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435: \u043E\u0436\u0438\u0434\u0430\u043B\u043E\u0441\u044C, \u0447\u0442\u043E ${r10.origin ?? "\u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435"} \u0431\u0443\u0434\u0435\u0442 \u0438\u043C\u0435\u0442\u044C ${t11}${r10.maximum.toString()} ${e11}`;
          }
          return `\u0421\u043B\u0438\u0448\u043A\u043E\u043C \u0431\u043E\u043B\u044C\u0448\u043E\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435: \u043E\u0436\u0438\u0434\u0430\u043B\u043E\u0441\u044C, \u0447\u0442\u043E ${r10.origin ?? "\u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435"} \u0431\u0443\u0434\u0435\u0442 ${t11}${r10.maximum.toString()}`;
        }
        case "too_small": {
          let t11 = r10.inclusive ? ">=" : ">", i11 = e10[r10.origin] ?? null;
          if (i11) {
            let e11 = aa(Number(r10.minimum), i11.unit.one, i11.unit.few, i11.unit.many);
            return `\u0421\u043B\u0438\u0448\u043A\u043E\u043C \u043C\u0430\u043B\u0435\u043D\u044C\u043A\u043E\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435: \u043E\u0436\u0438\u0434\u0430\u043B\u043E\u0441\u044C, \u0447\u0442\u043E ${r10.origin} \u0431\u0443\u0434\u0435\u0442 \u0438\u043C\u0435\u0442\u044C ${t11}${r10.minimum.toString()} ${e11}`;
          }
          return `\u0421\u043B\u0438\u0448\u043A\u043E\u043C \u043C\u0430\u043B\u0435\u043D\u044C\u043A\u043E\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435: \u043E\u0436\u0438\u0434\u0430\u043B\u043E\u0441\u044C, \u0447\u0442\u043E ${r10.origin} \u0431\u0443\u0434\u0435\u0442 ${t11}${r10.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === r10.format) return `\u041D\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0441\u0442\u0440\u043E\u043A\u0430: \u0434\u043E\u043B\u0436\u043D\u0430 \u043D\u0430\u0447\u0438\u043D\u0430\u0442\u044C\u0441\u044F \u0441 "${r10.prefix}"`;
          if ("ends_with" === r10.format) return `\u041D\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0441\u0442\u0440\u043E\u043A\u0430: \u0434\u043E\u043B\u0436\u043D\u0430 \u0437\u0430\u043A\u0430\u043D\u0447\u0438\u0432\u0430\u0442\u044C\u0441\u044F \u043D\u0430 "${r10.suffix}"`;
          if ("includes" === r10.format) return `\u041D\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0441\u0442\u0440\u043E\u043A\u0430: \u0434\u043E\u043B\u0436\u043D\u0430 \u0441\u043E\u0434\u0435\u0440\u0436\u0430\u0442\u044C "${r10.includes}"`;
          if ("regex" === r10.format) return `\u041D\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0441\u0442\u0440\u043E\u043A\u0430: \u0434\u043E\u043B\u0436\u043D\u0430 \u0441\u043E\u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u043E\u0432\u0430\u0442\u044C \u0448\u0430\u0431\u043B\u043E\u043D\u0443 ${r10.pattern}`;
          return `\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 ${t10[r10.format] ?? r10.format}`;
        case "not_multiple_of":
          return `\u041D\u0435\u0432\u0435\u0440\u043D\u043E\u0435 \u0447\u0438\u0441\u043B\u043E: \u0434\u043E\u043B\u0436\u043D\u043E \u0431\u044B\u0442\u044C \u043A\u0440\u0430\u0442\u043D\u044B\u043C ${r10.divisor}`;
        case "unrecognized_keys":
          return `\u041D\u0435\u0440\u0430\u0441\u043F\u043E\u0437\u043D\u0430\u043D\u043D${r10.keys.length > 1 ? "\u044B\u0435" : "\u044B\u0439"} \u043A\u043B\u044E\u0447${r10.keys.length > 1 ? "\u0438" : ""}: ${d(r10.keys, ", ")}`;
        case "invalid_key":
          return `\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u043A\u043B\u044E\u0447 \u0432 ${r10.origin}`;
        case "invalid_union":
        default:
          return "\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u0432\u0445\u043E\u0434\u043D\u044B\u0435 \u0434\u0430\u043D\u043D\u044B\u0435";
        case "invalid_element":
          return `\u041D\u0435\u0432\u0435\u0440\u043D\u043E\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u0432 ${r10.origin}`;
      }
    }) };
  }, "sk", 0, function() {
    let e10, t10, i10;
    return { localeError: (e10 = { string: { unit: "znakov", verb: "ma\u0165" }, file: { unit: "bajtov", verb: "ma\u0165" }, array: { unit: "prvkov", verb: "ma\u0165" }, set: { unit: "prvkov", verb: "ma\u0165" }, map: { unit: "polo\u017Eiek", verb: "ma\u0165" } }, t10 = { regex: "regul\xE1rny v\xFDraz", email: "e-mailov\xE1 adresa", url: "URL", emoji: "emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "d\xE1tum a \u010Das vo form\xE1te ISO", date: "d\xE1tum vo form\xE1te ISO", time: "\u010Das vo form\xE1te ISO", duration: "doba trvania ISO", ipv4: "IPv4 adresa", ipv6: "IPv6 adresa", mac: "MAC adresa", cidrv4: "rozsah IPv4", cidrv6: "rozsah IPv6", base64: "re\u0165azec zak\xF3dovan\xFD vo form\xE1te base64", base64url: "re\u0165azec zak\xF3dovan\xFD vo form\xE1te base64url", json_string: "re\u0165azec vo form\xE1te JSON", e164: "\u010D\xEDslo E.164", credit_card: "\u010D\xEDslo kreditnej karty", currency_code: "k\xF3d meny", iban: "IBAN", jwt: "JWT", template_literal: "vstup" }, i10 = { nan: "NaN", number: "\u010D\xEDslo", string: "re\u0165azec", function: "funkcia", array: "pole" }, (r10) => {
      switch (r10.code) {
        case "invalid_type": {
          let e11 = i10[r10.expected] ?? r10.expected, t11 = eg(r10.input), n10 = i10[t11] ?? t11;
          if (/^[A-Z]/.test(r10.expected)) return `Neplatn\xFD vstup: o\u010Dak\xE1van\xE9 instanceof ${r10.expected}, obdr\u017Ean\xE9 ${n10}`;
          return `Neplatn\xFD vstup: o\u010Dak\xE1van\xE9 ${e11}, obdr\u017Ean\xE9 ${n10}`;
        }
        case "invalid_value":
          if (1 === r10.values.length) return `Neplatn\xFD vstup: o\u010Dak\xE1van\xE9 ${K(r10.values[0])}`;
          return `Neplatn\xFD vstup: o\u010Dak\xE1van\xE1 jedna z hodn\xF4t ${d(r10.values, "|")}`;
        case "too_big": {
          let t11 = r10.inclusive ? "<=" : "<", i11 = e10[r10.origin] ?? null;
          if (i11) return `Hodnota je pr\xEDli\u0161 ve\u013Ek\xE1: ${r10.origin ?? "hodnota"} mus\xED ma\u0165 ${t11}${r10.maximum.toString()} ${i11.unit ?? "prvkov"}`;
          return `Hodnota je pr\xEDli\u0161 ve\u013Ek\xE1: ${r10.origin ?? "hodnota"} mus\xED by\u0165 ${t11}${r10.maximum.toString()}`;
        }
        case "too_small": {
          let t11 = r10.inclusive ? ">=" : ">", i11 = e10[r10.origin] ?? null;
          if (i11) return `Hodnota je pr\xEDli\u0161 mal\xE1: ${r10.origin ?? "hodnota"} mus\xED ma\u0165 ${t11}${r10.minimum.toString()} ${i11.unit ?? "prvkov"}`;
          return `Hodnota je pr\xEDli\u0161 mal\xE1: ${r10.origin ?? "hodnota"} mus\xED by\u0165 ${t11}${r10.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === r10.format) return `Neplatn\xFD re\u0165azec: mus\xED za\u010D\xEDna\u0165 na "${r10.prefix}"`;
          if ("ends_with" === r10.format) return `Neplatn\xFD re\u0165azec: mus\xED kon\u010Di\u0165 na "${r10.suffix}"`;
          if ("includes" === r10.format) return `Neplatn\xFD re\u0165azec: mus\xED obsahova\u0165 "${r10.includes}"`;
          if ("regex" === r10.format) return `Neplatn\xFD re\u0165azec: mus\xED zodpoveda\u0165 vzoru ${r10.pattern}`;
          return `Neplatn\xFD form\xE1t ${t10[r10.format] ?? r10.format}`;
        case "not_multiple_of":
          return `Neplatn\xE9 \u010D\xEDslo: mus\xED by\u0165 n\xE1sobkom ${r10.divisor}`;
        case "unrecognized_keys":
          return `Nezn\xE1me kl\xFA\u010De: ${d(r10.keys, ", ")}`;
        case "invalid_key":
          return `Neplatn\xFD kl\xFA\u010D v ${r10.origin}`;
        case "invalid_union":
        default:
          return "Neplatn\xFD vstup";
        case "invalid_element":
          return `Neplatn\xE1 hodnota v ${r10.origin}`;
      }
    }) };
  }, "sl", 0, function() {
    let e10, t10, i10;
    return { localeError: (e10 = { string: { unit: "znakov", verb: "imeti" }, file: { unit: "bajtov", verb: "imeti" }, array: { unit: "elementov", verb: "imeti" }, set: { unit: "elementov", verb: "imeti" }, map: { unit: "elementov", verb: "imeti" } }, t10 = { regex: "vnos", email: "e-po\u0161tni naslov", url: "URL", emoji: "emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO datum in \u010Das", date: "ISO datum", time: "ISO \u010Das", duration: "ISO trajanje", ipv4: "IPv4 naslov", ipv6: "IPv6 naslov", mac: "MAC naslov", cidrv4: "obseg IPv4", cidrv6: "obseg IPv6", base64: "base64 kodiran niz", base64url: "base64url kodiran niz", json_string: "JSON niz", e164: "E.164 \u0161tevilka", credit_card: "\u0161tevilka kreditne kartice", currency_code: "koda valute", iban: "IBAN", jwt: "JWT", template_literal: "vnos" }, i10 = { nan: "NaN", number: "\u0161tevilo", array: "tabela" }, (r10) => {
      switch (r10.code) {
        case "invalid_type": {
          let e11 = i10[r10.expected] ?? r10.expected, t11 = eg(r10.input), n10 = i10[t11] ?? t11;
          if (/^[A-Z]/.test(r10.expected)) return `Neveljaven vnos: pri\u010Dakovano instanceof ${r10.expected}, prejeto ${n10}`;
          return `Neveljaven vnos: pri\u010Dakovano ${e11}, prejeto ${n10}`;
        }
        case "invalid_value":
          if (1 === r10.values.length) return `Neveljaven vnos: pri\u010Dakovano ${K(r10.values[0])}`;
          return `Neveljavna mo\u017Enost: pri\u010Dakovano eno izmed ${d(r10.values, "|")}`;
        case "too_big": {
          let t11 = r10.inclusive ? "<=" : "<", i11 = e10[r10.origin] ?? null;
          if (i11) return `Preveliko: pri\u010Dakovano, da bo ${r10.origin ?? "vrednost"} imelo ${t11}${r10.maximum.toString()} ${i11.unit ?? "elementov"}`;
          return `Preveliko: pri\u010Dakovano, da bo ${r10.origin ?? "vrednost"} ${t11}${r10.maximum.toString()}`;
        }
        case "too_small": {
          let t11 = r10.inclusive ? ">=" : ">", i11 = e10[r10.origin] ?? null;
          if (i11) return `Premajhno: pri\u010Dakovano, da bo ${r10.origin} imelo ${t11}${r10.minimum.toString()} ${i11.unit}`;
          return `Premajhno: pri\u010Dakovano, da bo ${r10.origin} ${t11}${r10.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === r10.format) return `Neveljaven niz: mora se za\u010Deti z "${r10.prefix}"`;
          if ("ends_with" === r10.format) return `Neveljaven niz: mora se kon\u010Dati z "${r10.suffix}"`;
          if ("includes" === r10.format) return `Neveljaven niz: mora vsebovati "${r10.includes}"`;
          if ("regex" === r10.format) return `Neveljaven niz: mora ustrezati vzorcu ${r10.pattern}`;
          return `Neveljaven ${t10[r10.format] ?? r10.format}`;
        case "not_multiple_of":
          return `Neveljavno \u0161tevilo: mora biti ve\u010Dkratnik ${r10.divisor}`;
        case "unrecognized_keys":
          return `Neprepoznan${r10.keys.length > 1 ? "i klju\u010Di" : " klju\u010D"}: ${d(r10.keys, ", ")}`;
        case "invalid_key":
          return `Neveljaven klju\u010D v ${r10.origin}`;
        case "invalid_union":
        default:
          return "Neveljaven vnos";
        case "invalid_element":
          return `Neveljavna vrednost v ${r10.origin}`;
      }
    }) };
  }, "sv", 0, function() {
    let e10, t10, i10;
    return { localeError: (e10 = { string: { unit: "tecken", verb: "att ha" }, file: { unit: "bytes", verb: "att ha" }, array: { unit: "objekt", verb: "att inneh\xE5lla" }, set: { unit: "objekt", verb: "att inneh\xE5lla" }, map: { unit: "objekt", verb: "att inneh\xE5lla" } }, t10 = { regex: "regulj\xE4rt uttryck", email: "e-postadress", url: "URL", emoji: "emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO-datum och tid", date: "ISO-datum", time: "ISO-tid", duration: "ISO-varaktighet", ipv4: "IPv4-adress", ipv6: "IPv6-adress", mac: "MAC-adress", cidrv4: "IPv4-spektrum", cidrv6: "IPv6-spektrum", base64: "base64-kodad str\xE4ng", base64url: "base64url-kodad str\xE4ng", json_string: "JSON-str\xE4ng", e164: "E.164-nummer", credit_card: "kreditkortsnummer", currency_code: "valutakod", iban: "IBAN", jwt: "JWT", template_literal: "mall-literal" }, i10 = { nan: "NaN", number: "antal", array: "lista" }, (r10) => {
      switch (r10.code) {
        case "invalid_type": {
          let e11 = i10[r10.expected] ?? r10.expected, t11 = eg(r10.input), n10 = i10[t11] ?? t11;
          if (/^[A-Z]/.test(r10.expected)) return `Ogiltig inmatning: f\xF6rv\xE4ntat instanceof ${r10.expected}, fick ${n10}`;
          return `Ogiltig inmatning: f\xF6rv\xE4ntat ${e11}, fick ${n10}`;
        }
        case "invalid_value":
          if (1 === r10.values.length) return `Ogiltig inmatning: f\xF6rv\xE4ntat ${K(r10.values[0])}`;
          return `Ogiltigt val: f\xF6rv\xE4ntade en av ${d(r10.values, "|")}`;
        case "too_big": {
          let t11 = r10.inclusive ? "<=" : "<", i11 = e10[r10.origin] ?? null;
          if (i11) return `F\xF6r stor(t): f\xF6rv\xE4ntade ${r10.origin ?? "v\xE4rdet"} att ha ${t11}${r10.maximum.toString()} ${i11.unit ?? "element"}`;
          return `F\xF6r stor(t): f\xF6rv\xE4ntat ${r10.origin ?? "v\xE4rdet"} att ha ${t11}${r10.maximum.toString()}`;
        }
        case "too_small": {
          let t11 = r10.inclusive ? ">=" : ">", i11 = e10[r10.origin] ?? null;
          if (i11) return `F\xF6r lite(t): f\xF6rv\xE4ntade ${r10.origin ?? "v\xE4rdet"} att ha ${t11}${r10.minimum.toString()} ${i11.unit}`;
          return `F\xF6r lite(t): f\xF6rv\xE4ntade ${r10.origin ?? "v\xE4rdet"} att ha ${t11}${r10.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === r10.format) return `Ogiltig str\xE4ng: m\xE5ste b\xF6rja med "${r10.prefix}"`;
          if ("ends_with" === r10.format) return `Ogiltig str\xE4ng: m\xE5ste sluta med "${r10.suffix}"`;
          if ("includes" === r10.format) return `Ogiltig str\xE4ng: m\xE5ste inneh\xE5lla "${r10.includes}"`;
          if ("regex" === r10.format) return `Ogiltig str\xE4ng: m\xE5ste matcha m\xF6nstret "${r10.pattern}"`;
          return `Ogiltig(t) ${t10[r10.format] ?? r10.format}`;
        case "not_multiple_of":
          return `Ogiltigt tal: m\xE5ste vara en multipel av ${r10.divisor}`;
        case "unrecognized_keys":
          return `${r10.keys.length > 1 ? "Ok\xE4nda nycklar" : "Ok\xE4nd nyckel"}: ${d(r10.keys, ", ")}`;
        case "invalid_key":
          return `Ogiltig nyckel i ${r10.origin ?? "v\xE4rdet"}`;
        case "invalid_union":
        default:
          return "Ogiltig input";
        case "invalid_element":
          return `Ogiltigt v\xE4rde i ${r10.origin ?? "v\xE4rdet"}`;
      }
    }) };
  }, "ta", 0, function() {
    let e10, t10, i10;
    return { localeError: (e10 = { string: { unit: "\u0B8E\u0BB4\u0BC1\u0BA4\u0BCD\u0BA4\u0BC1\u0B95\u0BCD\u0B95\u0BB3\u0BCD", verb: "\u0B95\u0BCA\u0BA3\u0BCD\u0B9F\u0BBF\u0BB0\u0BC1\u0B95\u0BCD\u0B95 \u0BB5\u0BC7\u0BA3\u0BCD\u0B9F\u0BC1\u0BAE\u0BCD" }, file: { unit: "\u0BAA\u0BC8\u0B9F\u0BCD\u0B9F\u0BC1\u0B95\u0BB3\u0BCD", verb: "\u0B95\u0BCA\u0BA3\u0BCD\u0B9F\u0BBF\u0BB0\u0BC1\u0B95\u0BCD\u0B95 \u0BB5\u0BC7\u0BA3\u0BCD\u0B9F\u0BC1\u0BAE\u0BCD" }, array: { unit: "\u0B89\u0BB1\u0BC1\u0BAA\u0BCD\u0BAA\u0BC1\u0B95\u0BB3\u0BCD", verb: "\u0B95\u0BCA\u0BA3\u0BCD\u0B9F\u0BBF\u0BB0\u0BC1\u0B95\u0BCD\u0B95 \u0BB5\u0BC7\u0BA3\u0BCD\u0B9F\u0BC1\u0BAE\u0BCD" }, set: { unit: "\u0B89\u0BB1\u0BC1\u0BAA\u0BCD\u0BAA\u0BC1\u0B95\u0BB3\u0BCD", verb: "\u0B95\u0BCA\u0BA3\u0BCD\u0B9F\u0BBF\u0BB0\u0BC1\u0B95\u0BCD\u0B95 \u0BB5\u0BC7\u0BA3\u0BCD\u0B9F\u0BC1\u0BAE\u0BCD" }, map: { unit: "\u0B89\u0BB1\u0BC1\u0BAA\u0BCD\u0BAA\u0BC1\u0B95\u0BB3\u0BCD", verb: "\u0B95\u0BCA\u0BA3\u0BCD\u0B9F\u0BBF\u0BB0\u0BC1\u0B95\u0BCD\u0B95 \u0BB5\u0BC7\u0BA3\u0BCD\u0B9F\u0BC1\u0BAE\u0BCD" } }, t10 = { regex: "\u0B89\u0BB3\u0BCD\u0BB3\u0BC0\u0B9F\u0BC1", email: "\u0BAE\u0BBF\u0BA9\u0BCD\u0BA9\u0B9E\u0BCD\u0B9A\u0BB2\u0BCD \u0BAE\u0BC1\u0B95\u0BB5\u0BB0\u0BBF", url: "URL", emoji: "emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO \u0BA4\u0BC7\u0BA4\u0BBF \u0BA8\u0BC7\u0BB0\u0BAE\u0BCD", date: "ISO \u0BA4\u0BC7\u0BA4\u0BBF", time: "ISO \u0BA8\u0BC7\u0BB0\u0BAE\u0BCD", duration: "ISO \u0B95\u0BBE\u0BB2 \u0B85\u0BB3\u0BB5\u0BC1", ipv4: "IPv4 \u0BAE\u0BC1\u0B95\u0BB5\u0BB0\u0BBF", ipv6: "IPv6 \u0BAE\u0BC1\u0B95\u0BB5\u0BB0\u0BBF", mac: "MAC \u0BAE\u0BC1\u0B95\u0BB5\u0BB0\u0BBF", cidrv4: "IPv4 \u0BB5\u0BB0\u0BAE\u0BCD\u0BAA\u0BC1", cidrv6: "IPv6 \u0BB5\u0BB0\u0BAE\u0BCD\u0BAA\u0BC1", base64: "base64-encoded \u0B9A\u0BB0\u0BAE\u0BCD", base64url: "base64url-encoded \u0B9A\u0BB0\u0BAE\u0BCD", json_string: "JSON \u0B9A\u0BB0\u0BAE\u0BCD", e164: "E.164 \u0B8E\u0BA3\u0BCD", credit_card: "\u0B95\u0B9F\u0BA9\u0BCD \u0B85\u0B9F\u0BCD\u0B9F\u0BC8 \u0B8E\u0BA3\u0BCD", currency_code: "\u0BA8\u0BBE\u0BA3\u0BAF\u0B95\u0BCD \u0B95\u0BC1\u0BB1\u0BBF\u0BAF\u0BC0\u0B9F\u0BC1", iban: "IBAN", jwt: "JWT", template_literal: "input" }, i10 = { nan: "NaN", number: "\u0B8E\u0BA3\u0BCD", array: "\u0B85\u0BA3\u0BBF", null: "\u0BB5\u0BC6\u0BB1\u0BC1\u0BAE\u0BC8" }, (r10) => {
      switch (r10.code) {
        case "invalid_type": {
          let e11 = i10[r10.expected] ?? r10.expected, t11 = eg(r10.input), n10 = i10[t11] ?? t11;
          if (/^[A-Z]/.test(r10.expected)) return `\u0BA4\u0BB5\u0BB1\u0BBE\u0BA9 \u0B89\u0BB3\u0BCD\u0BB3\u0BC0\u0B9F\u0BC1: \u0B8E\u0BA4\u0BBF\u0BB0\u0BCD\u0BAA\u0BBE\u0BB0\u0BCD\u0B95\u0BCD\u0B95\u0BAA\u0BCD\u0BAA\u0B9F\u0BCD\u0B9F\u0BA4\u0BC1 instanceof ${r10.expected}, \u0BAA\u0BC6\u0BB1\u0BAA\u0BCD\u0BAA\u0B9F\u0BCD\u0B9F\u0BA4\u0BC1 ${n10}`;
          return `\u0BA4\u0BB5\u0BB1\u0BBE\u0BA9 \u0B89\u0BB3\u0BCD\u0BB3\u0BC0\u0B9F\u0BC1: \u0B8E\u0BA4\u0BBF\u0BB0\u0BCD\u0BAA\u0BBE\u0BB0\u0BCD\u0B95\u0BCD\u0B95\u0BAA\u0BCD\u0BAA\u0B9F\u0BCD\u0B9F\u0BA4\u0BC1 ${e11}, \u0BAA\u0BC6\u0BB1\u0BAA\u0BCD\u0BAA\u0B9F\u0BCD\u0B9F\u0BA4\u0BC1 ${n10}`;
        }
        case "invalid_value":
          if (1 === r10.values.length) return `\u0BA4\u0BB5\u0BB1\u0BBE\u0BA9 \u0B89\u0BB3\u0BCD\u0BB3\u0BC0\u0B9F\u0BC1: \u0B8E\u0BA4\u0BBF\u0BB0\u0BCD\u0BAA\u0BBE\u0BB0\u0BCD\u0B95\u0BCD\u0B95\u0BAA\u0BCD\u0BAA\u0B9F\u0BCD\u0B9F\u0BA4\u0BC1 ${K(r10.values[0])}`;
          return `\u0BA4\u0BB5\u0BB1\u0BBE\u0BA9 \u0BB5\u0BBF\u0BB0\u0BC1\u0BAA\u0BCD\u0BAA\u0BAE\u0BCD: \u0B8E\u0BA4\u0BBF\u0BB0\u0BCD\u0BAA\u0BBE\u0BB0\u0BCD\u0B95\u0BCD\u0B95\u0BAA\u0BCD\u0BAA\u0B9F\u0BCD\u0B9F\u0BA4\u0BC1 ${d(r10.values, "|")} \u0B87\u0BB2\u0BCD \u0B92\u0BA9\u0BCD\u0BB1\u0BC1`;
        case "too_big": {
          let t11 = r10.inclusive ? "<=" : "<", i11 = e10[r10.origin] ?? null;
          if (i11) return `\u0BAE\u0BBF\u0B95 \u0BAA\u0BC6\u0BB0\u0BBF\u0BAF\u0BA4\u0BC1: \u0B8E\u0BA4\u0BBF\u0BB0\u0BCD\u0BAA\u0BBE\u0BB0\u0BCD\u0B95\u0BCD\u0B95\u0BAA\u0BCD\u0BAA\u0B9F\u0BCD\u0B9F\u0BA4\u0BC1 ${r10.origin ?? "\u0BAE\u0BA4\u0BBF\u0BAA\u0BCD\u0BAA\u0BC1"} ${t11}${r10.maximum.toString()} ${i11.unit ?? "\u0B89\u0BB1\u0BC1\u0BAA\u0BCD\u0BAA\u0BC1\u0B95\u0BB3\u0BCD"} \u0B86\u0B95 \u0B87\u0BB0\u0BC1\u0B95\u0BCD\u0B95 \u0BB5\u0BC7\u0BA3\u0BCD\u0B9F\u0BC1\u0BAE\u0BCD`;
          return `\u0BAE\u0BBF\u0B95 \u0BAA\u0BC6\u0BB0\u0BBF\u0BAF\u0BA4\u0BC1: \u0B8E\u0BA4\u0BBF\u0BB0\u0BCD\u0BAA\u0BBE\u0BB0\u0BCD\u0B95\u0BCD\u0B95\u0BAA\u0BCD\u0BAA\u0B9F\u0BCD\u0B9F\u0BA4\u0BC1 ${r10.origin ?? "\u0BAE\u0BA4\u0BBF\u0BAA\u0BCD\u0BAA\u0BC1"} ${t11}${r10.maximum.toString()} \u0B86\u0B95 \u0B87\u0BB0\u0BC1\u0B95\u0BCD\u0B95 \u0BB5\u0BC7\u0BA3\u0BCD\u0B9F\u0BC1\u0BAE\u0BCD`;
        }
        case "too_small": {
          let t11 = r10.inclusive ? ">=" : ">", i11 = e10[r10.origin] ?? null;
          if (i11) return `\u0BAE\u0BBF\u0B95\u0B9A\u0BCD \u0B9A\u0BBF\u0BB1\u0BBF\u0BAF\u0BA4\u0BC1: \u0B8E\u0BA4\u0BBF\u0BB0\u0BCD\u0BAA\u0BBE\u0BB0\u0BCD\u0B95\u0BCD\u0B95\u0BAA\u0BCD\u0BAA\u0B9F\u0BCD\u0B9F\u0BA4\u0BC1 ${r10.origin} ${t11}${r10.minimum.toString()} ${i11.unit} \u0B86\u0B95 \u0B87\u0BB0\u0BC1\u0B95\u0BCD\u0B95 \u0BB5\u0BC7\u0BA3\u0BCD\u0B9F\u0BC1\u0BAE\u0BCD`;
          return `\u0BAE\u0BBF\u0B95\u0B9A\u0BCD \u0B9A\u0BBF\u0BB1\u0BBF\u0BAF\u0BA4\u0BC1: \u0B8E\u0BA4\u0BBF\u0BB0\u0BCD\u0BAA\u0BBE\u0BB0\u0BCD\u0B95\u0BCD\u0B95\u0BAA\u0BCD\u0BAA\u0B9F\u0BCD\u0B9F\u0BA4\u0BC1 ${r10.origin} ${t11}${r10.minimum.toString()} \u0B86\u0B95 \u0B87\u0BB0\u0BC1\u0B95\u0BCD\u0B95 \u0BB5\u0BC7\u0BA3\u0BCD\u0B9F\u0BC1\u0BAE\u0BCD`;
        }
        case "invalid_format":
          if ("starts_with" === r10.format) return `\u0BA4\u0BB5\u0BB1\u0BBE\u0BA9 \u0B9A\u0BB0\u0BAE\u0BCD: "${r10.prefix}" \u0B87\u0BB2\u0BCD \u0BA4\u0BCA\u0B9F\u0B99\u0BCD\u0B95 \u0BB5\u0BC7\u0BA3\u0BCD\u0B9F\u0BC1\u0BAE\u0BCD`;
          if ("ends_with" === r10.format) return `\u0BA4\u0BB5\u0BB1\u0BBE\u0BA9 \u0B9A\u0BB0\u0BAE\u0BCD: "${r10.suffix}" \u0B87\u0BB2\u0BCD \u0BAE\u0BC1\u0B9F\u0BBF\u0BB5\u0B9F\u0BC8\u0BAF \u0BB5\u0BC7\u0BA3\u0BCD\u0B9F\u0BC1\u0BAE\u0BCD`;
          if ("includes" === r10.format) return `\u0BA4\u0BB5\u0BB1\u0BBE\u0BA9 \u0B9A\u0BB0\u0BAE\u0BCD: "${r10.includes}" \u0B90 \u0B89\u0BB3\u0BCD\u0BB3\u0B9F\u0B95\u0BCD\u0B95 \u0BB5\u0BC7\u0BA3\u0BCD\u0B9F\u0BC1\u0BAE\u0BCD`;
          if ("regex" === r10.format) return `\u0BA4\u0BB5\u0BB1\u0BBE\u0BA9 \u0B9A\u0BB0\u0BAE\u0BCD: ${r10.pattern} \u0BAE\u0BC1\u0BB1\u0BC8\u0BAA\u0BBE\u0B9F\u0BCD\u0B9F\u0BC1\u0B9F\u0BA9\u0BCD \u0BAA\u0BCA\u0BB0\u0BC1\u0BA8\u0BCD\u0BA4 \u0BB5\u0BC7\u0BA3\u0BCD\u0B9F\u0BC1\u0BAE\u0BCD`;
          return `\u0BA4\u0BB5\u0BB1\u0BBE\u0BA9 ${t10[r10.format] ?? r10.format}`;
        case "not_multiple_of":
          return `\u0BA4\u0BB5\u0BB1\u0BBE\u0BA9 \u0B8E\u0BA3\u0BCD: ${r10.divisor} \u0B87\u0BA9\u0BCD \u0BAA\u0BB2\u0BAE\u0BBE\u0B95 \u0B87\u0BB0\u0BC1\u0B95\u0BCD\u0B95 \u0BB5\u0BC7\u0BA3\u0BCD\u0B9F\u0BC1\u0BAE\u0BCD`;
        case "unrecognized_keys":
          return `\u0B85\u0B9F\u0BC8\u0BAF\u0BBE\u0BB3\u0BAE\u0BCD \u0BA4\u0BC6\u0BB0\u0BBF\u0BAF\u0BBE\u0BA4 \u0BB5\u0BBF\u0B9A\u0BC8${r10.keys.length > 1 ? "\u0B95\u0BB3\u0BCD" : ""}: ${d(r10.keys, ", ")}`;
        case "invalid_key":
          return `${r10.origin} \u0B87\u0BB2\u0BCD \u0BA4\u0BB5\u0BB1\u0BBE\u0BA9 \u0BB5\u0BBF\u0B9A\u0BC8`;
        case "invalid_union":
        default:
          return "\u0BA4\u0BB5\u0BB1\u0BBE\u0BA9 \u0B89\u0BB3\u0BCD\u0BB3\u0BC0\u0B9F\u0BC1";
        case "invalid_element":
          return `${r10.origin} \u0B87\u0BB2\u0BCD \u0BA4\u0BB5\u0BB1\u0BBE\u0BA9 \u0BAE\u0BA4\u0BBF\u0BAA\u0BCD\u0BAA\u0BC1`;
      }
    }) };
  }, "tg", 0, function() {
    let e10, t10, i10;
    return { localeError: (e10 = { string: { unit: "\u0430\u043B\u043E\u043C\u0430\u0442", verb: "\u0434\u043E\u0448\u0442\u0430 \u0431\u043E\u0448\u0430\u0434" }, file: { unit: "\u0431\u0430\u0439\u0442", verb: "\u0434\u043E\u0448\u0442\u0430 \u0431\u043E\u0448\u0430\u0434" }, array: { unit: "\u0443\u043D\u0441\u0443\u0440", verb: "\u0434\u043E\u0448\u0442\u0430 \u0431\u043E\u0448\u0430\u0434" }, set: { unit: "\u0443\u043D\u0441\u0443\u0440", verb: "\u0434\u043E\u0448\u0442\u0430 \u0431\u043E\u0448\u0430\u0434" }, map: { unit: "\u0441\u0430\u0431\u0442", verb: "\u0434\u043E\u0448\u0442\u0430 \u0431\u043E\u0448\u0430\u0434" } }, t10 = { regex: "\u0432\u0443\u0440\u0443\u0434", email: "\u0441\u0443\u0440\u043E\u0493\u0430\u0438 email", url: "URL", emoji: "\u044D\u043C\u043E\u04B7\u0438", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "\u0441\u0430\u043D\u0430\u0432\u0443 \u0432\u0430\u049B\u0442\u0438 ISO", date: "\u0441\u0430\u043D\u0430\u0438 ISO", time: "\u0432\u0430\u049B\u0442\u0438 ISO", duration: "\u0434\u0430\u0432\u043E\u043C\u043D\u043E\u043A\u0438\u0438 ISO", ipv4: "\u0441\u0443\u0440\u043E\u0493\u0430\u0438 IPv4", ipv6: "\u0441\u0443\u0440\u043E\u0493\u0430\u0438 IPv6", mac: "\u0441\u0443\u0440\u043E\u0493\u0430\u0438 MAC", cidrv4: "\u043C\u0430\u04B3\u0434\u0443\u0434\u0430\u0438 IPv4", cidrv6: "\u043C\u0430\u04B3\u0434\u0443\u0434\u0430\u0438 IPv6", base64: "\u0441\u0430\u0442\u0440\u0438 \u0434\u0430\u0440 \u0444\u043E\u0440\u043C\u0430\u0442\u0438 base64", base64url: "\u0441\u0430\u0442\u0440\u0438 \u0434\u0430\u0440 \u0444\u043E\u0440\u043C\u0430\u0442\u0438 base64url", json_string: "\u0441\u0430\u0442\u0440\u0438 JSON", e164: "\u0440\u0430\u049B\u0430\u043C\u0438 E.164", credit_card: "\u0440\u0430\u049B\u0430\u043C\u0438 \u043A\u043E\u0440\u0442\u0438 \u043A\u0440\u0435\u0434\u0438\u0442\u04E3", currency_code: "\u0440\u0430\u043C\u0437\u0438 \u0430\u0441\u044A\u043E\u0440", iban: "IBAN", jwt: "JWT", template_literal: "\u0432\u0443\u0440\u0443\u0434" }, i10 = { nan: "NaN", number: "\u0440\u0430\u049B\u0430\u043C", string: "\u0441\u0430\u0442\u0440", array: "\u043C\u0430\u0441\u0441\u0438\u0432", object: "\u043E\u0431\u044A\u0435\u043A\u0442", date: "\u0441\u0430\u043D\u0430" }, (r10) => {
      switch (r10.code) {
        case "invalid_type": {
          let e11 = i10[r10.expected] ?? r10.expected, t11 = eg(r10.input), n10 = i10[t11] ?? t11;
          return `\u0412\u0443\u0440\u0443\u0434\u0438 \u043D\u043E\u0434\u0443\u0440\u0443\u0441\u0442: ${e11} \u0438\u043D\u0442\u0438\u0437\u043E\u0440 \u043C\u0435\u0440\u0430\u0444\u0442, ${n10} \u0433\u0438\u0440\u0438\u0444\u0442\u0430 \u0448\u0443\u0434`;
        }
        case "invalid_value":
          if (1 === r10.values.length) return `\u0412\u0443\u0440\u0443\u0434\u0438 \u043D\u043E\u0434\u0443\u0440\u0443\u0441\u0442: ${K(r10.values[0])} \u0438\u043D\u0442\u0438\u0437\u043E\u0440 \u043C\u0435\u0440\u0430\u0444\u0442`;
          return `\u0418\u043D\u0442\u0438\u0445\u043E\u0431\u0438 \u043D\u043E\u0434\u0443\u0440\u0443\u0441\u0442: \u044F\u043A\u0435 \u0430\u0437 ${d(r10.values, "|")} \u0438\u043D\u0442\u0438\u0437\u043E\u0440 \u043C\u0435\u0440\u0430\u0444\u0442`;
        case "too_big": {
          let t11 = r10.inclusive ? "<=" : "<", i11 = e10[r10.origin] ?? null;
          if (i11) return `\u0425\u0435\u043B\u0435 \u043A\u0430\u043B\u043E\u043D: ${r10.origin ?? "\u049B\u0438\u043C\u0430\u0442"} \u0431\u043E\u044F\u0434 ${t11}${r10.maximum.toString()} ${i11.unit} ${i11.verb}`;
          return `\u0425\u0435\u043B\u0435 \u043A\u0430\u043B\u043E\u043D: ${r10.origin ?? "\u049B\u0438\u043C\u0430\u0442"} \u0431\u043E\u044F\u0434 ${t11}${r10.maximum.toString()} \u0431\u043E\u0448\u0430\u0434`;
        }
        case "too_small": {
          let t11 = r10.inclusive ? ">=" : ">", i11 = e10[r10.origin] ?? null;
          if (i11) return `\u0425\u0435\u043B\u0435 \u0445\u0443\u0440\u0434: ${r10.origin} \u0431\u043E\u044F\u0434 ${t11}${r10.minimum.toString()} ${i11.unit} ${i11.verb}`;
          return `\u0425\u0435\u043B\u0435 \u0445\u0443\u0440\u0434: ${r10.origin} \u0431\u043E\u044F\u0434 ${t11}${r10.minimum.toString()} \u0431\u043E\u0448\u0430\u0434`;
        }
        case "invalid_format":
          if ("starts_with" === r10.format) return `\u0421\u0430\u0442\u0440\u0438 \u043D\u043E\u0434\u0443\u0440\u0443\u0441\u0442: \u0431\u043E\u044F\u0434 \u0431\u043E "${r10.prefix}" \u043E\u0493\u043E\u0437 \u0448\u0430\u0432\u0430\u0434`;
          if ("ends_with" === r10.format) return `\u0421\u0430\u0442\u0440\u0438 \u043D\u043E\u0434\u0443\u0440\u0443\u0441\u0442: \u0431\u043E\u044F\u0434 \u0431\u043E "${r10.suffix}" \u0430\u043D\u04B7\u043E\u043C \u0451\u0431\u0430\u0434`;
          if ("includes" === r10.format) return `\u0421\u0430\u0442\u0440\u0438 \u043D\u043E\u0434\u0443\u0440\u0443\u0441\u0442: \u0431\u043E\u044F\u0434 "${r10.includes}"-\u0440\u043E \u0434\u0430\u0440 \u0431\u0430\u0440 \u0433\u0438\u0440\u0430\u0434`;
          if ("regex" === r10.format) return `\u0421\u0430\u0442\u0440\u0438 \u043D\u043E\u0434\u0443\u0440\u0443\u0441\u0442: \u0431\u043E\u044F\u0434 \u0431\u0430 \u043D\u0430\u043C\u0443\u043D\u0430\u0438 ${r10.pattern} \u043C\u0443\u0432\u043E\u0444\u0438\u049B\u0430\u0442 \u043A\u0443\u043D\u0430\u0434`;
          return `${t10[r10.format] ?? r10.format}-\u0438 \u043D\u043E\u0434\u0443\u0440\u0443\u0441\u0442`;
        case "not_multiple_of":
          return `\u0420\u0430\u049B\u0430\u043C\u0438 \u043D\u043E\u0434\u0443\u0440\u0443\u0441\u0442: \u0431\u043E\u044F\u0434 \u0431\u0430 ${r10.divisor} \u0431\u0435 \u0431\u0430\u049B\u0438\u044F \u0442\u0430\u049B\u0441\u0438\u043C \u0448\u0430\u0432\u0430\u0434`;
        case "unrecognized_keys":
          return `\u041A\u0430\u043B\u0438\u0434${r10.keys.length > 1 ? "\u04B3\u043E\u0438" : "\u0438"} \u043D\u043E\u043C\u0430\u044A\u043B\u0443\u043C: ${d(r10.keys, ", ")}`;
        case "invalid_key":
          return `\u041A\u0430\u043B\u0438\u0434\u0438 \u043D\u043E\u0434\u0443\u0440\u0443\u0441\u0442 \u0434\u0430\u0440 ${r10.origin}`;
        case "invalid_union":
          if (r10.options && Array.isArray(r10.options) && r10.options.length > 0) {
            let e11 = r10.options.map((e12) => `'${e12}'`).join(" | ");
            return `\u049A\u0438\u043C\u0430\u0442\u0438 \u043D\u043E\u0434\u0443\u0440\u0443\u0441\u0442\u0438 \u0434\u0438\u0441\u043A\u0440\u0438\u043C\u0438\u043D\u0430\u0442\u043E\u0440: ${e11} \u0438\u043D\u0442\u0438\u0437\u043E\u0440 \u043C\u0435\u0440\u0430\u0444\u0442`;
          }
          return "\u0412\u0443\u0440\u0443\u0434\u0438 \u043D\u043E\u0434\u0443\u0440\u0443\u0441\u0442";
        case "invalid_element":
          return `\u049A\u0438\u043C\u0430\u0442\u0438 \u043D\u043E\u0434\u0443\u0440\u0443\u0441\u0442 \u0434\u0430\u0440 ${r10.origin}`;
        default:
          return "\u0412\u0443\u0440\u0443\u0434\u0438 \u043D\u043E\u0434\u0443\u0440\u0443\u0441\u0442";
      }
    }) };
  }, "th", 0, function() {
    let e10, t10, i10;
    return { localeError: (e10 = { string: { unit: "\u0E15\u0E31\u0E27\u0E2D\u0E31\u0E01\u0E29\u0E23", verb: "\u0E04\u0E27\u0E23\u0E21\u0E35" }, file: { unit: "\u0E44\u0E1A\u0E15\u0E4C", verb: "\u0E04\u0E27\u0E23\u0E21\u0E35" }, array: { unit: "\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23", verb: "\u0E04\u0E27\u0E23\u0E21\u0E35" }, set: { unit: "\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23", verb: "\u0E04\u0E27\u0E23\u0E21\u0E35" }, map: { unit: "\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23", verb: "\u0E04\u0E27\u0E23\u0E21\u0E35" } }, t10 = { regex: "\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E17\u0E35\u0E48\u0E1B\u0E49\u0E2D\u0E19", email: "\u0E17\u0E35\u0E48\u0E2D\u0E22\u0E39\u0E48\u0E2D\u0E35\u0E40\u0E21\u0E25", url: "URL", emoji: "\u0E2D\u0E34\u0E42\u0E21\u0E08\u0E34", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "\u0E27\u0E31\u0E19\u0E17\u0E35\u0E48\u0E40\u0E27\u0E25\u0E32\u0E41\u0E1A\u0E1A ISO", date: "\u0E27\u0E31\u0E19\u0E17\u0E35\u0E48\u0E41\u0E1A\u0E1A ISO", time: "\u0E40\u0E27\u0E25\u0E32\u0E41\u0E1A\u0E1A ISO", duration: "\u0E0A\u0E48\u0E27\u0E07\u0E40\u0E27\u0E25\u0E32\u0E41\u0E1A\u0E1A ISO", ipv4: "\u0E17\u0E35\u0E48\u0E2D\u0E22\u0E39\u0E48 IPv4", ipv6: "\u0E17\u0E35\u0E48\u0E2D\u0E22\u0E39\u0E48 IPv6", mac: "\u0E17\u0E35\u0E48\u0E2D\u0E22\u0E39\u0E48 MAC", cidrv4: "\u0E0A\u0E48\u0E27\u0E07 IP \u0E41\u0E1A\u0E1A IPv4", cidrv6: "\u0E0A\u0E48\u0E27\u0E07 IP \u0E41\u0E1A\u0E1A IPv6", base64: "\u0E02\u0E49\u0E2D\u0E04\u0E27\u0E32\u0E21\u0E41\u0E1A\u0E1A Base64", base64url: "\u0E02\u0E49\u0E2D\u0E04\u0E27\u0E32\u0E21\u0E41\u0E1A\u0E1A Base64 \u0E2A\u0E33\u0E2B\u0E23\u0E31\u0E1A URL", json_string: "\u0E02\u0E49\u0E2D\u0E04\u0E27\u0E32\u0E21\u0E41\u0E1A\u0E1A JSON", e164: "\u0E40\u0E1A\u0E2D\u0E23\u0E4C\u0E42\u0E17\u0E23\u0E28\u0E31\u0E1E\u0E17\u0E4C\u0E23\u0E30\u0E2B\u0E27\u0E48\u0E32\u0E07\u0E1B\u0E23\u0E30\u0E40\u0E17\u0E28 (E.164)", credit_card: "\u0E2B\u0E21\u0E32\u0E22\u0E40\u0E25\u0E02\u0E1A\u0E31\u0E15\u0E23\u0E40\u0E04\u0E23\u0E14\u0E34\u0E15", currency_code: "\u0E23\u0E2B\u0E31\u0E2A\u0E2A\u0E01\u0E38\u0E25\u0E40\u0E07\u0E34\u0E19", iban: "IBAN", jwt: "\u0E42\u0E17\u0E40\u0E04\u0E19 JWT", template_literal: "\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E17\u0E35\u0E48\u0E1B\u0E49\u0E2D\u0E19" }, i10 = { nan: "NaN", number: "\u0E15\u0E31\u0E27\u0E40\u0E25\u0E02", array: "\u0E2D\u0E32\u0E23\u0E4C\u0E40\u0E23\u0E22\u0E4C (Array)", null: "\u0E44\u0E21\u0E48\u0E21\u0E35\u0E04\u0E48\u0E32 (null)" }, (r10) => {
      switch (r10.code) {
        case "invalid_type": {
          let e11 = i10[r10.expected] ?? r10.expected, t11 = eg(r10.input), n10 = i10[t11] ?? t11;
          if (/^[A-Z]/.test(r10.expected)) return `\u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07: \u0E04\u0E27\u0E23\u0E40\u0E1B\u0E47\u0E19 instanceof ${r10.expected} \u0E41\u0E15\u0E48\u0E44\u0E14\u0E49\u0E23\u0E31\u0E1A ${n10}`;
          return `\u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07: \u0E04\u0E27\u0E23\u0E40\u0E1B\u0E47\u0E19 ${e11} \u0E41\u0E15\u0E48\u0E44\u0E14\u0E49\u0E23\u0E31\u0E1A ${n10}`;
        }
        case "invalid_value":
          if (1 === r10.values.length) return `\u0E04\u0E48\u0E32\u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07: \u0E04\u0E27\u0E23\u0E40\u0E1B\u0E47\u0E19 ${K(r10.values[0])}`;
          return `\u0E15\u0E31\u0E27\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07: \u0E04\u0E27\u0E23\u0E40\u0E1B\u0E47\u0E19\u0E2B\u0E19\u0E36\u0E48\u0E07\u0E43\u0E19 ${d(r10.values, "|")}`;
        case "too_big": {
          let t11 = r10.inclusive ? "\u0E44\u0E21\u0E48\u0E40\u0E01\u0E34\u0E19" : "\u0E19\u0E49\u0E2D\u0E22\u0E01\u0E27\u0E48\u0E32", i11 = e10[r10.origin] ?? null;
          if (i11) return `\u0E40\u0E01\u0E34\u0E19\u0E01\u0E33\u0E2B\u0E19\u0E14: ${r10.origin ?? "\u0E04\u0E48\u0E32"} \u0E04\u0E27\u0E23\u0E21\u0E35${t11} ${r10.maximum.toString()} ${i11.unit ?? "\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23"}`;
          return `\u0E40\u0E01\u0E34\u0E19\u0E01\u0E33\u0E2B\u0E19\u0E14: ${r10.origin ?? "\u0E04\u0E48\u0E32"} \u0E04\u0E27\u0E23\u0E21\u0E35${t11} ${r10.maximum.toString()}`;
        }
        case "too_small": {
          let t11 = r10.inclusive ? "\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E19\u0E49\u0E2D\u0E22" : "\u0E21\u0E32\u0E01\u0E01\u0E27\u0E48\u0E32", i11 = e10[r10.origin] ?? null;
          if (i11) return `\u0E19\u0E49\u0E2D\u0E22\u0E01\u0E27\u0E48\u0E32\u0E01\u0E33\u0E2B\u0E19\u0E14: ${r10.origin} \u0E04\u0E27\u0E23\u0E21\u0E35${t11} ${r10.minimum.toString()} ${i11.unit}`;
          return `\u0E19\u0E49\u0E2D\u0E22\u0E01\u0E27\u0E48\u0E32\u0E01\u0E33\u0E2B\u0E19\u0E14: ${r10.origin} \u0E04\u0E27\u0E23\u0E21\u0E35${t11} ${r10.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === r10.format) return `\u0E23\u0E39\u0E1B\u0E41\u0E1A\u0E1A\u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07: \u0E02\u0E49\u0E2D\u0E04\u0E27\u0E32\u0E21\u0E15\u0E49\u0E2D\u0E07\u0E02\u0E36\u0E49\u0E19\u0E15\u0E49\u0E19\u0E14\u0E49\u0E27\u0E22 "${r10.prefix}"`;
          if ("ends_with" === r10.format) return `\u0E23\u0E39\u0E1B\u0E41\u0E1A\u0E1A\u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07: \u0E02\u0E49\u0E2D\u0E04\u0E27\u0E32\u0E21\u0E15\u0E49\u0E2D\u0E07\u0E25\u0E07\u0E17\u0E49\u0E32\u0E22\u0E14\u0E49\u0E27\u0E22 "${r10.suffix}"`;
          if ("includes" === r10.format) return `\u0E23\u0E39\u0E1B\u0E41\u0E1A\u0E1A\u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07: \u0E02\u0E49\u0E2D\u0E04\u0E27\u0E32\u0E21\u0E15\u0E49\u0E2D\u0E07\u0E21\u0E35 "${r10.includes}" \u0E2D\u0E22\u0E39\u0E48\u0E43\u0E19\u0E02\u0E49\u0E2D\u0E04\u0E27\u0E32\u0E21`;
          if ("regex" === r10.format) return `\u0E23\u0E39\u0E1B\u0E41\u0E1A\u0E1A\u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07: \u0E15\u0E49\u0E2D\u0E07\u0E15\u0E23\u0E07\u0E01\u0E31\u0E1A\u0E23\u0E39\u0E1B\u0E41\u0E1A\u0E1A\u0E17\u0E35\u0E48\u0E01\u0E33\u0E2B\u0E19\u0E14 ${r10.pattern}`;
          return `\u0E23\u0E39\u0E1B\u0E41\u0E1A\u0E1A\u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07: ${t10[r10.format] ?? r10.format}`;
        case "not_multiple_of":
          return `\u0E15\u0E31\u0E27\u0E40\u0E25\u0E02\u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07: \u0E15\u0E49\u0E2D\u0E07\u0E40\u0E1B\u0E47\u0E19\u0E08\u0E33\u0E19\u0E27\u0E19\u0E17\u0E35\u0E48\u0E2B\u0E32\u0E23\u0E14\u0E49\u0E27\u0E22 ${r10.divisor} \u0E44\u0E14\u0E49\u0E25\u0E07\u0E15\u0E31\u0E27`;
        case "unrecognized_keys":
          return `\u0E1E\u0E1A\u0E04\u0E35\u0E22\u0E4C\u0E17\u0E35\u0E48\u0E44\u0E21\u0E48\u0E23\u0E39\u0E49\u0E08\u0E31\u0E01: ${d(r10.keys, ", ")}`;
        case "invalid_key":
          return `\u0E04\u0E35\u0E22\u0E4C\u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07\u0E43\u0E19 ${r10.origin}`;
        case "invalid_union":
          return "\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07: \u0E44\u0E21\u0E48\u0E15\u0E23\u0E07\u0E01\u0E31\u0E1A\u0E23\u0E39\u0E1B\u0E41\u0E1A\u0E1A\u0E22\u0E39\u0E40\u0E19\u0E35\u0E22\u0E19\u0E17\u0E35\u0E48\u0E01\u0E33\u0E2B\u0E19\u0E14\u0E44\u0E27\u0E49";
        case "invalid_element":
          return `\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07\u0E43\u0E19 ${r10.origin}`;
        default:
          return "\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07";
      }
    }) };
  }, "tk", 0, function() {
    let e10, t10, i10;
    return { localeError: (e10 = { string: { unit: "simwol", verb: "bolmaly" }, file: { unit: "ba\xFDt", verb: "bolmaly" }, array: { unit: "elementler", verb: "bolmaly" }, set: { unit: "elementler", verb: "bolmaly" }, map: { unit: "elementler", verb: "bolmaly" } }, t10 = { regex: "giri\u015F", email: "e-po\xE7ta salgysy", url: "URL", emoji: "emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO sene we wagt", date: "ISO sene", time: "ISO wagt", duration: "ISO wagt aralygy", ipv4: "IPv4 salgysy", ipv6: "IPv6 salgysy", mac: "MAC salgysy", cidrv4: "IPv4 aralygy", cidrv6: "IPv6 aralygy", base64: "base64 bilen \u015Fifrlenen setir", base64url: "base64url bilen \u015Fifrlenen setir", json_string: "JSON setiri", e164: "E.164 nomeri", credit_card: "kredit kartyny\u0148 nomeri", currency_code: "wal\xFDuta kody", iban: "IBAN", jwt: "JWT", template_literal: "\u015Fablon" }, i10 = { nan: "NaN" }, (r10) => {
      switch (r10.code) {
        case "invalid_type": {
          let e11 = i10[r10.expected] ?? r10.expected, t11 = eg(r10.input), n10 = i10[t11] ?? t11;
          return `N\xE4dogry baha: gara\u015Fylan ${e11} \xFDerine ${n10} alyndy`;
        }
        case "invalid_value":
          if (1 === r10.values.length) return `N\xE4dogry baha: ${K(r10.values[0])} bolmaly`;
          return `N\xE4dogry sa\xFDlaw: a\u015Fakdakylardan biri bolmaly: ${d(r10.values, "|")}`;
        case "too_big": {
          let t11 = r10.inclusive ? "<=" : "<", i11 = e10[r10.origin] ?? null;
          if (i11) return `Has uly: gara\u015Fyl\xFDan ${r10.origin ?? "baha"} ${t11} ${r10.maximum.toString()} ${i11.unit ?? "element"}`;
          return `Has uly: gara\u015Fyl\xFDan ${r10.origin ?? "baha"} ${t11} ${r10.maximum.toString()}`;
        }
        case "too_small": {
          let t11 = r10.inclusive ? ">=" : ">", i11 = e10[r10.origin] ?? null;
          if (i11) return `Has ki\xE7i: gara\u015Fyl\xFDan ${r10.origin} ${t11} ${r10.minimum.toString()} ${i11.unit}`;
          return `Has ki\xE7i: gara\u015Fyl\xFDan ${r10.origin} ${t11} ${r10.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === r10.format) return `N\xE4dogry setir: "${r10.prefix}" bilen ba\u015Flamaly`;
          if ("ends_with" === r10.format) return `N\xE4dogry setir: "${r10.suffix}" bilen gutarmaly`;
          if ("includes" === r10.format) return `N\xE4dogry setir: "${r10.includes}" saklamaly`;
          if ("regex" === r10.format) return `N\xE4dogry setir: ${r10.pattern} nusga la\xFDyk bolmaly`;
          return `N\xE4dogry ${t10[r10.format] ?? r10.format}`;
        case "not_multiple_of":
          return `N\xE4dogry san: ${r10.divisor} bilen galyndysyz b\xF6l\xFCnmeli`;
        case "unrecognized_keys":
          return `Tanalma\xFDan a\xE7ar${r10.keys.length > 1 ? "lar" : ""}: ${d(r10.keys, ", ")}`;
        case "invalid_key":
          return `${r10.origin} i\xE7inde n\xE4dogry a\xE7ar`;
        case "invalid_union":
        default:
          return "N\xE4dogry baha";
        case "invalid_element":
          return `${r10.origin} i\xE7inde n\xE4dogry baha`;
      }
    }) };
  }, "tr", 0, function() {
    let e10, t10, i10;
    return { localeError: (e10 = { string: { unit: "karakter", verb: "olmal\u0131" }, file: { unit: "bayt", verb: "olmal\u0131" }, array: { unit: "\xF6\u011Fe", verb: "olmal\u0131" }, set: { unit: "\xF6\u011Fe", verb: "olmal\u0131" }, map: { unit: "\xF6\u011Fe", verb: "olmal\u0131" } }, t10 = { regex: "girdi", email: "e-posta adresi", url: "URL", emoji: "emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO tarih ve saat", date: "ISO tarih", time: "ISO saat", duration: "ISO s\xFCre", ipv4: "IPv4 adresi", ipv6: "IPv6 adresi", mac: "MAC adresi", cidrv4: "IPv4 aral\u0131\u011F\u0131", cidrv6: "IPv6 aral\u0131\u011F\u0131", base64: "base64 ile \u015Fifrelenmi\u015F metin", base64url: "base64url ile \u015Fifrelenmi\u015F metin", json_string: "JSON dizesi", e164: "E.164 say\u0131s\u0131", credit_card: "kredi kart\u0131 numaras\u0131", currency_code: "para birimi kodu", iban: "IBAN", jwt: "JWT", template_literal: "\u015Eablon dizesi" }, i10 = { nan: "NaN" }, (r10) => {
      switch (r10.code) {
        case "invalid_type": {
          let e11 = i10[r10.expected] ?? r10.expected, t11 = eg(r10.input), n10 = i10[t11] ?? t11;
          if (/^[A-Z]/.test(r10.expected)) return `Ge\xE7ersiz de\u011Fer: beklenen instanceof ${r10.expected}, al\u0131nan ${n10}`;
          return `Ge\xE7ersiz de\u011Fer: beklenen ${e11}, al\u0131nan ${n10}`;
        }
        case "invalid_value":
          if (1 === r10.values.length) return `Ge\xE7ersiz de\u011Fer: beklenen ${K(r10.values[0])}`;
          return `Ge\xE7ersiz se\xE7enek: a\u015Fa\u011F\u0131dakilerden biri olmal\u0131: ${d(r10.values, "|")}`;
        case "too_big": {
          let t11 = r10.inclusive ? "<=" : "<", i11 = e10[r10.origin] ?? null;
          if (i11) return `\xC7ok b\xFCy\xFCk: beklenen ${r10.origin ?? "de\u011Fer"} ${t11}${r10.maximum.toString()} ${i11.unit ?? "\xF6\u011Fe"}`;
          return `\xC7ok b\xFCy\xFCk: beklenen ${r10.origin ?? "de\u011Fer"} ${t11}${r10.maximum.toString()}`;
        }
        case "too_small": {
          let t11 = r10.inclusive ? ">=" : ">", i11 = e10[r10.origin] ?? null;
          if (i11) return `\xC7ok k\xFC\xE7\xFCk: beklenen ${r10.origin} ${t11}${r10.minimum.toString()} ${i11.unit}`;
          return `\xC7ok k\xFC\xE7\xFCk: beklenen ${r10.origin} ${t11}${r10.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === r10.format) return `Ge\xE7ersiz metin: "${r10.prefix}" ile ba\u015Flamal\u0131`;
          if ("ends_with" === r10.format) return `Ge\xE7ersiz metin: "${r10.suffix}" ile bitmeli`;
          if ("includes" === r10.format) return `Ge\xE7ersiz metin: "${r10.includes}" i\xE7ermeli`;
          if ("regex" === r10.format) return `Ge\xE7ersiz metin: ${r10.pattern} desenine uymal\u0131`;
          return `Ge\xE7ersiz ${t10[r10.format] ?? r10.format}`;
        case "not_multiple_of":
          return `Ge\xE7ersiz say\u0131: ${r10.divisor} ile tam b\xF6l\xFCnebilmeli`;
        case "unrecognized_keys":
          return `Tan\u0131nmayan anahtar${r10.keys.length > 1 ? "lar" : ""}: ${d(r10.keys, ", ")}`;
        case "invalid_key":
          return `${r10.origin} i\xE7inde ge\xE7ersiz anahtar`;
        case "invalid_union":
        default:
          return "Ge\xE7ersiz de\u011Fer";
        case "invalid_element":
          return `${r10.origin} i\xE7inde ge\xE7ersiz de\u011Fer`;
      }
    }) };
  }, "ua", 0, function() {
    return ao();
  }, "uk", 0, ao, "ur", 0, function() {
    let e10, t10, i10;
    return { localeError: (e10 = { string: { unit: "\u062D\u0631\u0648\u0641", verb: "\u06C1\u0648\u0646\u0627" }, file: { unit: "\u0628\u0627\u0626\u0679\u0633", verb: "\u06C1\u0648\u0646\u0627" }, array: { unit: "\u0622\u0626\u0679\u0645\u0632", verb: "\u06C1\u0648\u0646\u0627" }, set: { unit: "\u0622\u0626\u0679\u0645\u0632", verb: "\u06C1\u0648\u0646\u0627" }, map: { unit: "\u0622\u0626\u0679\u0645\u0632", verb: "\u06C1\u0648\u0646\u0627" } }, t10 = { regex: "\u0627\u0646 \u067E\u0679", email: "\u0627\u06CC \u0645\u06CC\u0644 \u0627\u06CC\u0688\u0631\u06CC\u0633", url: "\u06CC\u0648 \u0622\u0631 \u0627\u06CC\u0644", emoji: "\u0627\u06CC\u0645\u0648\u062C\u06CC", uuid: "\u06CC\u0648 \u06CC\u0648 \u0622\u0626\u06CC \u0688\u06CC", uuidv4: "\u06CC\u0648 \u06CC\u0648 \u0622\u0626\u06CC \u0688\u06CC \u0648\u06CC 4", uuidv6: "\u06CC\u0648 \u06CC\u0648 \u0622\u0626\u06CC \u0688\u06CC \u0648\u06CC 6", nanoid: "\u0646\u06CC\u0646\u0648 \u0622\u0626\u06CC \u0688\u06CC", guid: "\u062C\u06CC \u06CC\u0648 \u0622\u0626\u06CC \u0688\u06CC", cuid: "\u0633\u06CC \u06CC\u0648 \u0622\u0626\u06CC \u0688\u06CC", cuid2: "\u0633\u06CC \u06CC\u0648 \u0622\u0626\u06CC \u0688\u06CC 2", ulid: "\u06CC\u0648 \u0627\u06CC\u0644 \u0622\u0626\u06CC \u0688\u06CC", xid: "\u0627\u06CC\u06A9\u0633 \u0622\u0626\u06CC \u0688\u06CC", ksuid: "\u06A9\u06D2 \u0627\u06CC\u0633 \u06CC\u0648 \u0622\u0626\u06CC \u0688\u06CC", datetime: "\u0622\u0626\u06CC \u0627\u06CC\u0633 \u0627\u0648 \u0688\u06CC\u0679 \u0679\u0627\u0626\u0645", date: "\u0622\u0626\u06CC \u0627\u06CC\u0633 \u0627\u0648 \u062A\u0627\u0631\u06CC\u062E", time: "\u0622\u0626\u06CC \u0627\u06CC\u0633 \u0627\u0648 \u0648\u0642\u062A", duration: "\u0622\u0626\u06CC \u0627\u06CC\u0633 \u0627\u0648 \u0645\u062F\u062A", ipv4: "\u0622\u0626\u06CC \u067E\u06CC \u0648\u06CC 4 \u0627\u06CC\u0688\u0631\u06CC\u0633", ipv6: "\u0622\u0626\u06CC \u067E\u06CC \u0648\u06CC 6 \u0627\u06CC\u0688\u0631\u06CC\u0633", mac: "\u0627\u06CC\u0645 \u0627\u06D2 \u0633\u06CC \u0627\u06CC\u0688\u0631\u06CC\u0633", cidrv4: "\u0622\u0626\u06CC \u067E\u06CC \u0648\u06CC 4 \u0631\u06CC\u0646\u062C", cidrv6: "\u0622\u0626\u06CC \u067E\u06CC \u0648\u06CC 6 \u0631\u06CC\u0646\u062C", base64: "\u0628\u06CC\u0633 64 \u0627\u0646 \u06A9\u0648\u0688\u0688 \u0633\u0679\u0631\u0646\u06AF", base64url: "\u0628\u06CC\u0633 64 \u06CC\u0648 \u0622\u0631 \u0627\u06CC\u0644 \u0627\u0646 \u06A9\u0648\u0688\u0688 \u0633\u0679\u0631\u0646\u06AF", json_string: "\u062C\u06D2 \u0627\u06CC\u0633 \u0627\u0648 \u0627\u06CC\u0646 \u0633\u0679\u0631\u0646\u06AF", e164: "\u0627\u06CC 164 \u0646\u0645\u0628\u0631", credit_card: "\u06A9\u0631\u06CC\u0688\u0679 \u06A9\u0627\u0631\u0688 \u0646\u0645\u0628\u0631", currency_code: "\u06A9\u0631\u0646\u0633\u06CC \u06A9\u0648\u0688", iban: "IBAN", jwt: "\u062C\u06D2 \u0688\u0628\u0644\u06CC\u0648 \u0679\u06CC", template_literal: "\u0627\u0646 \u067E\u0679" }, i10 = { nan: "NaN", number: "\u0646\u0645\u0628\u0631", array: "\u0622\u0631\u06D2", null: "\u0646\u0644" }, (r10) => {
      switch (r10.code) {
        case "invalid_type": {
          let e11 = i10[r10.expected] ?? r10.expected, t11 = eg(r10.input), n10 = i10[t11] ?? t11;
          if (/^[A-Z]/.test(r10.expected)) return `\u063A\u0644\u0637 \u0627\u0646 \u067E\u0679: instanceof ${r10.expected} \u0645\u062A\u0648\u0642\u0639 \u062A\u06BE\u0627\u060C ${n10} \u0645\u0648\u0635\u0648\u0644 \u06C1\u0648\u0627`;
          return `\u063A\u0644\u0637 \u0627\u0646 \u067E\u0679: ${e11} \u0645\u062A\u0648\u0642\u0639 \u062A\u06BE\u0627\u060C ${n10} \u0645\u0648\u0635\u0648\u0644 \u06C1\u0648\u0627`;
        }
        case "invalid_value":
          if (1 === r10.values.length) return `\u063A\u0644\u0637 \u0627\u0646 \u067E\u0679: ${K(r10.values[0])} \u0645\u062A\u0648\u0642\u0639 \u062A\u06BE\u0627`;
          return `\u063A\u0644\u0637 \u0622\u067E\u0634\u0646: ${d(r10.values, "|")} \u0645\u06CC\u06BA \u0633\u06D2 \u0627\u06CC\u06A9 \u0645\u062A\u0648\u0642\u0639 \u062A\u06BE\u0627`;
        case "too_big": {
          let t11 = r10.inclusive ? "<=" : "<", i11 = e10[r10.origin] ?? null;
          if (i11) return `\u0628\u06C1\u062A \u0628\u0691\u0627: ${r10.origin ?? "\u0648\u06CC\u0644\u06CC\u0648"} \u06A9\u06D2 ${t11}${r10.maximum.toString()} ${i11.unit ?? "\u0639\u0646\u0627\u0635\u0631"} \u06C1\u0648\u0646\u06D2 \u0645\u062A\u0648\u0642\u0639 \u062A\u06BE\u06D2`;
          return `\u0628\u06C1\u062A \u0628\u0691\u0627: ${r10.origin ?? "\u0648\u06CC\u0644\u06CC\u0648"} \u06A9\u0627 ${t11}${r10.maximum.toString()} \u06C1\u0648\u0646\u0627 \u0645\u062A\u0648\u0642\u0639 \u062A\u06BE\u0627`;
        }
        case "too_small": {
          let t11 = r10.inclusive ? ">=" : ">", i11 = e10[r10.origin] ?? null;
          if (i11) return `\u0628\u06C1\u062A \u0686\u06BE\u0648\u0679\u0627: ${r10.origin} \u06A9\u06D2 ${t11}${r10.minimum.toString()} ${i11.unit} \u06C1\u0648\u0646\u06D2 \u0645\u062A\u0648\u0642\u0639 \u062A\u06BE\u06D2`;
          return `\u0628\u06C1\u062A \u0686\u06BE\u0648\u0679\u0627: ${r10.origin} \u06A9\u0627 ${t11}${r10.minimum.toString()} \u06C1\u0648\u0646\u0627 \u0645\u062A\u0648\u0642\u0639 \u062A\u06BE\u0627`;
        }
        case "invalid_format":
          if ("starts_with" === r10.format) return `\u063A\u0644\u0637 \u0633\u0679\u0631\u0646\u06AF: "${r10.prefix}" \u0633\u06D2 \u0634\u0631\u0648\u0639 \u06C1\u0648\u0646\u0627 \u0686\u0627\u06C1\u06CC\u06D2`;
          if ("ends_with" === r10.format) return `\u063A\u0644\u0637 \u0633\u0679\u0631\u0646\u06AF: "${r10.suffix}" \u067E\u0631 \u062E\u062A\u0645 \u06C1\u0648\u0646\u0627 \u0686\u0627\u06C1\u06CC\u06D2`;
          if ("includes" === r10.format) return `\u063A\u0644\u0637 \u0633\u0679\u0631\u0646\u06AF: "${r10.includes}" \u0634\u0627\u0645\u0644 \u06C1\u0648\u0646\u0627 \u0686\u0627\u06C1\u06CC\u06D2`;
          if ("regex" === r10.format) return `\u063A\u0644\u0637 \u0633\u0679\u0631\u0646\u06AF: \u067E\u06CC\u0679\u0631\u0646 ${r10.pattern} \u0633\u06D2 \u0645\u06CC\u0686 \u06C1\u0648\u0646\u0627 \u0686\u0627\u06C1\u06CC\u06D2`;
          return `\u063A\u0644\u0637 ${t10[r10.format] ?? r10.format}`;
        case "not_multiple_of":
          return `\u063A\u0644\u0637 \u0646\u0645\u0628\u0631: ${r10.divisor} \u06A9\u0627 \u0645\u0636\u0627\u0639\u0641 \u06C1\u0648\u0646\u0627 \u0686\u0627\u06C1\u06CC\u06D2`;
        case "unrecognized_keys":
          return `\u063A\u06CC\u0631 \u062A\u0633\u0644\u06CC\u0645 \u0634\u062F\u06C1 \u06A9\u06CC${r10.keys.length > 1 ? "\u0632" : ""}: ${d(r10.keys, "\u060C ")}`;
        case "invalid_key":
          return `${r10.origin} \u0645\u06CC\u06BA \u063A\u0644\u0637 \u06A9\u06CC`;
        case "invalid_union":
        default:
          return "\u063A\u0644\u0637 \u0627\u0646 \u067E\u0679";
        case "invalid_element":
          return `${r10.origin} \u0645\u06CC\u06BA \u063A\u0644\u0637 \u0648\u06CC\u0644\u06CC\u0648`;
      }
    }) };
  }, "uz", 0, function() {
    let e10, t10, i10;
    return { localeError: (e10 = { string: { unit: "belgi", verb: "bo\u2018lishi kerak" }, file: { unit: "bayt", verb: "bo\u2018lishi kerak" }, array: { unit: "element", verb: "bo\u2018lishi kerak" }, set: { unit: "element", verb: "bo\u2018lishi kerak" }, map: { unit: "yozuv", verb: "bo\u2018lishi kerak" } }, t10 = { regex: "kirish", email: "elektron pochta manzili", url: "URL", emoji: "emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO sana va vaqti", date: "ISO sana", time: "ISO vaqt", duration: "ISO davomiylik", ipv4: "IPv4 manzil", ipv6: "IPv6 manzil", mac: "MAC manzil", cidrv4: "IPv4 diapazon", cidrv6: "IPv6 diapazon", base64: "base64 kodlangan satr", base64url: "base64url kodlangan satr", json_string: "JSON satr", e164: "E.164 raqam", credit_card: "kredit karta raqami", currency_code: "valyuta kodi", iban: "IBAN", jwt: "JWT", template_literal: "kirish" }, i10 = { nan: "NaN", number: "raqam", array: "massiv" }, (r10) => {
      switch (r10.code) {
        case "invalid_type": {
          let e11 = i10[r10.expected] ?? r10.expected, t11 = eg(r10.input), n10 = i10[t11] ?? t11;
          if (/^[A-Z]/.test(r10.expected)) return `Noto\u2018g\u2018ri kirish: kutilgan instanceof ${r10.expected}, qabul qilingan ${n10}`;
          return `Noto\u2018g\u2018ri kirish: kutilgan ${e11}, qabul qilingan ${n10}`;
        }
        case "invalid_value":
          if (1 === r10.values.length) return `Noto\u2018g\u2018ri kirish: kutilgan ${K(r10.values[0])}`;
          return `Noto\u2018g\u2018ri variant: quyidagilardan biri kutilgan ${d(r10.values, "|")}`;
        case "too_big": {
          let t11 = r10.inclusive ? "<=" : "<", i11 = e10[r10.origin] ?? null;
          if (i11) return `Juda katta: kutilgan ${r10.origin ?? "qiymat"} ${t11}${r10.maximum.toString()} ${i11.unit} ${i11.verb}`;
          return `Juda katta: kutilgan ${r10.origin ?? "qiymat"} ${t11}${r10.maximum.toString()}`;
        }
        case "too_small": {
          let t11 = r10.inclusive ? ">=" : ">", i11 = e10[r10.origin] ?? null;
          if (i11) return `Juda kichik: kutilgan ${r10.origin} ${t11}${r10.minimum.toString()} ${i11.unit} ${i11.verb}`;
          return `Juda kichik: kutilgan ${r10.origin} ${t11}${r10.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === r10.format) return `Noto\u2018g\u2018ri satr: "${r10.prefix}" bilan boshlanishi kerak`;
          if ("ends_with" === r10.format) return `Noto\u2018g\u2018ri satr: "${r10.suffix}" bilan tugashi kerak`;
          if ("includes" === r10.format) return `Noto\u2018g\u2018ri satr: "${r10.includes}" ni o\u2018z ichiga olishi kerak`;
          if ("regex" === r10.format) return `Noto\u2018g\u2018ri satr: ${r10.pattern} shabloniga mos kelishi kerak`;
          return `Noto\u2018g\u2018ri ${t10[r10.format] ?? r10.format}`;
        case "not_multiple_of":
          return `Noto\u2018g\u2018ri raqam: ${r10.divisor} ning karralisi bo\u2018lishi kerak`;
        case "unrecognized_keys":
          return `Noma\u2019lum kalit${r10.keys.length > 1 ? "lar" : ""}: ${d(r10.keys, ", ")}`;
        case "invalid_key":
          return `${r10.origin} dagi kalit noto\u2018g\u2018ri`;
        case "invalid_union":
        default:
          return "Noto\u2018g\u2018ri kirish";
        case "invalid_element":
          return `${r10.origin} da noto\u2018g\u2018ri qiymat`;
      }
    }) };
  }, "vi", 0, function() {
    let e10, t10, i10;
    return { localeError: (e10 = { string: { unit: "k\xFD t\u1EF1", verb: "c\xF3" }, file: { unit: "byte", verb: "c\xF3" }, array: { unit: "ph\u1EA7n t\u1EED", verb: "c\xF3" }, set: { unit: "ph\u1EA7n t\u1EED", verb: "c\xF3" }, map: { unit: "ph\u1EA7n t\u1EED", verb: "c\xF3" } }, t10 = { regex: "\u0111\u1EA7u v\xE0o", email: "\u0111\u1ECBa ch\u1EC9 email", url: "URL", emoji: "emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ng\xE0y gi\u1EDD ISO", date: "ng\xE0y ISO", time: "gi\u1EDD ISO", duration: "kho\u1EA3ng th\u1EDDi gian ISO", ipv4: "\u0111\u1ECBa ch\u1EC9 IPv4", ipv6: "\u0111\u1ECBa ch\u1EC9 IPv6", mac: "\u0111\u1ECBa ch\u1EC9 MAC", cidrv4: "d\u1EA3i IPv4", cidrv6: "d\u1EA3i IPv6", base64: "chu\u1ED7i m\xE3 h\xF3a base64", base64url: "chu\u1ED7i m\xE3 h\xF3a base64url", json_string: "chu\u1ED7i JSON", e164: "s\u1ED1 E.164", credit_card: "s\u1ED1 th\u1EBB t\xEDn d\u1EE5ng", currency_code: "m\xE3 ti\u1EC1n t\u1EC7", iban: "IBAN", jwt: "JWT", template_literal: "\u0111\u1EA7u v\xE0o" }, i10 = { nan: "NaN", number: "s\u1ED1", array: "m\u1EA3ng" }, (r10) => {
      switch (r10.code) {
        case "invalid_type": {
          let e11 = i10[r10.expected] ?? r10.expected, t11 = eg(r10.input), n10 = i10[t11] ?? t11;
          if (/^[A-Z]/.test(r10.expected)) return `\u0110\u1EA7u v\xE0o kh\xF4ng h\u1EE3p l\u1EC7: mong \u0111\u1EE3i instanceof ${r10.expected}, nh\u1EADn \u0111\u01B0\u1EE3c ${n10}`;
          return `\u0110\u1EA7u v\xE0o kh\xF4ng h\u1EE3p l\u1EC7: mong \u0111\u1EE3i ${e11}, nh\u1EADn \u0111\u01B0\u1EE3c ${n10}`;
        }
        case "invalid_value":
          if (1 === r10.values.length) return `\u0110\u1EA7u v\xE0o kh\xF4ng h\u1EE3p l\u1EC7: mong \u0111\u1EE3i ${K(r10.values[0])}`;
          return `T\xF9y ch\u1ECDn kh\xF4ng h\u1EE3p l\u1EC7: mong \u0111\u1EE3i m\u1ED9t trong c\xE1c gi\xE1 tr\u1ECB ${d(r10.values, "|")}`;
        case "too_big": {
          let t11 = r10.inclusive ? "<=" : "<", i11 = e10[r10.origin] ?? null;
          if (i11) return `Qu\xE1 l\u1EDBn: mong \u0111\u1EE3i ${r10.origin ?? "gi\xE1 tr\u1ECB"} ${i11.verb} ${t11}${r10.maximum.toString()} ${i11.unit ?? "ph\u1EA7n t\u1EED"}`;
          return `Qu\xE1 l\u1EDBn: mong \u0111\u1EE3i ${r10.origin ?? "gi\xE1 tr\u1ECB"} ${t11}${r10.maximum.toString()}`;
        }
        case "too_small": {
          let t11 = r10.inclusive ? ">=" : ">", i11 = e10[r10.origin] ?? null;
          if (i11) return `Qu\xE1 nh\u1ECF: mong \u0111\u1EE3i ${r10.origin} ${i11.verb} ${t11}${r10.minimum.toString()} ${i11.unit}`;
          return `Qu\xE1 nh\u1ECF: mong \u0111\u1EE3i ${r10.origin} ${t11}${r10.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === r10.format) return `Chu\u1ED7i kh\xF4ng h\u1EE3p l\u1EC7: ph\u1EA3i b\u1EAFt \u0111\u1EA7u b\u1EB1ng "${r10.prefix}"`;
          if ("ends_with" === r10.format) return `Chu\u1ED7i kh\xF4ng h\u1EE3p l\u1EC7: ph\u1EA3i k\u1EBFt th\xFAc b\u1EB1ng "${r10.suffix}"`;
          if ("includes" === r10.format) return `Chu\u1ED7i kh\xF4ng h\u1EE3p l\u1EC7: ph\u1EA3i bao g\u1ED3m "${r10.includes}"`;
          if ("regex" === r10.format) return `Chu\u1ED7i kh\xF4ng h\u1EE3p l\u1EC7: ph\u1EA3i kh\u1EDBp v\u1EDBi m\u1EABu ${r10.pattern}`;
          return `${t10[r10.format] ?? r10.format} kh\xF4ng h\u1EE3p l\u1EC7`;
        case "not_multiple_of":
          return `S\u1ED1 kh\xF4ng h\u1EE3p l\u1EC7: ph\u1EA3i l\xE0 b\u1ED9i s\u1ED1 c\u1EE7a ${r10.divisor}`;
        case "unrecognized_keys":
          return `Kh\xF3a kh\xF4ng \u0111\u01B0\u1EE3c nh\u1EADn d\u1EA1ng: ${d(r10.keys, ", ")}`;
        case "invalid_key":
          return `Kh\xF3a kh\xF4ng h\u1EE3p l\u1EC7 trong ${r10.origin}`;
        case "invalid_union":
        default:
          return "\u0110\u1EA7u v\xE0o kh\xF4ng h\u1EE3p l\u1EC7";
        case "invalid_element":
          return `Gi\xE1 tr\u1ECB kh\xF4ng h\u1EE3p l\u1EC7 trong ${r10.origin}`;
      }
    }) };
  }, "yo", 0, function() {
    let e10, t10, i10;
    return { localeError: (e10 = { string: { unit: "\xE0mi", verb: "n\xED" }, file: { unit: "bytes", verb: "n\xED" }, array: { unit: "nkan", verb: "n\xED" }, set: { unit: "nkan", verb: "n\xED" }, map: { unit: "nkan", verb: "n\xED" } }, t10 = { regex: "\u1EB9\u0300r\u1ECD \xECb\xE1w\u1ECDl\xE9", email: "\xE0d\xEDr\u1EB9\u0301s\xEC \xECm\u1EB9\u0301l\xEC", url: "URL", emoji: "emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "\xE0k\xF3k\xF2 ISO", date: "\u1ECDj\u1ECD\u0301 ISO", time: "\xE0k\xF3k\xF2 ISO", duration: "\xE0k\xF3k\xF2 t\xF3 p\xE9 ISO", ipv4: "\xE0d\xEDr\u1EB9\u0301s\xEC IPv4", ipv6: "\xE0d\xEDr\u1EB9\u0301s\xEC IPv6", mac: "\xE0d\xEDr\u1EB9\u0301s\xEC MAC", cidrv4: "\xE0gb\xE8gb\xE8 IPv4", cidrv6: "\xE0gb\xE8gb\xE8 IPv6", base64: "\u1ECD\u0300r\u1ECD\u0300 t\xED a k\u1ECD\u0301 n\xED base64", base64url: "\u1ECD\u0300r\u1ECD\u0300 base64url", json_string: "\u1ECD\u0300r\u1ECD\u0300 JSON", e164: "n\u1ECD\u0301mb\xE0 E.164", credit_card: "n\u1ECDmba kaadi gbese", currency_code: "koodu ow\xF3", iban: "IBAN", jwt: "JWT", template_literal: "\u1EB9\u0300r\u1ECD \xECb\xE1w\u1ECDl\xE9" }, i10 = { nan: "NaN", number: "n\u1ECD\u0301mb\xE0", array: "akop\u1ECD" }, (r10) => {
      switch (r10.code) {
        case "invalid_type": {
          let e11 = i10[r10.expected] ?? r10.expected, t11 = eg(r10.input), n10 = i10[t11] ?? t11;
          if (/^[A-Z]/.test(r10.expected)) return `\xCCb\xE1w\u1ECDl\xE9 a\u1E63\xEC\u1E63e: a n\xED l\xE1ti fi instanceof ${r10.expected}, \xE0m\u1ECD\u0300 a r\xED ${n10}`;
          return `\xCCb\xE1w\u1ECDl\xE9 a\u1E63\xEC\u1E63e: a n\xED l\xE1ti fi ${e11}, \xE0m\u1ECD\u0300 a r\xED ${n10}`;
        }
        case "invalid_value":
          if (1 === r10.values.length) return `\xCCb\xE1w\u1ECDl\xE9 a\u1E63\xEC\u1E63e: a n\xED l\xE1ti fi ${K(r10.values[0])}`;
          return `\xC0\u1E63\xE0y\xE0n a\u1E63\xEC\u1E63e: yan \u1ECD\u0300kan l\xE1ra ${d(r10.values, "|")}`;
        case "too_big": {
          let t11 = r10.inclusive ? "<=" : "<", i11 = e10[r10.origin] ?? null;
          if (i11) return `T\xF3 p\u1ECD\u0300 j\xF9: a n\xED l\xE1ti j\u1EB9\u0301 p\xE9 ${r10.origin ?? "iye"} ${i11.verb} ${t11}${r10.maximum} ${i11.unit}`;
          return `T\xF3 p\u1ECD\u0300 j\xF9: a n\xED l\xE1ti j\u1EB9\u0301 ${t11}${r10.maximum}`;
        }
        case "too_small": {
          let t11 = r10.inclusive ? ">=" : ">", i11 = e10[r10.origin] ?? null;
          if (i11) return `K\xE9r\xE9 ju: a n\xED l\xE1ti j\u1EB9\u0301 p\xE9 ${r10.origin} ${i11.verb} ${t11}${r10.minimum} ${i11.unit}`;
          return `K\xE9r\xE9 ju: a n\xED l\xE1ti j\u1EB9\u0301 ${t11}${r10.minimum}`;
        }
        case "invalid_format":
          if ("starts_with" === r10.format) return `\u1ECC\u0300r\u1ECD\u0300 a\u1E63\xEC\u1E63e: gb\u1ECD\u0301d\u1ECD\u0300 b\u1EB9\u0300r\u1EB9\u0300 p\u1EB9\u0300l\xFA "${r10.prefix}"`;
          if ("ends_with" === r10.format) return `\u1ECC\u0300r\u1ECD\u0300 a\u1E63\xEC\u1E63e: gb\u1ECD\u0301d\u1ECD\u0300 par\xED p\u1EB9\u0300l\xFA "${r10.suffix}"`;
          if ("includes" === r10.format) return `\u1ECC\u0300r\u1ECD\u0300 a\u1E63\xEC\u1E63e: gb\u1ECD\u0301d\u1ECD\u0300 n\xED "${r10.includes}"`;
          if ("regex" === r10.format) return `\u1ECC\u0300r\u1ECD\u0300 a\u1E63\xEC\u1E63e: gb\u1ECD\u0301d\u1ECD\u0300 b\xE1 \xE0p\u1EB9\u1EB9r\u1EB9 mu ${r10.pattern}`;
          return `A\u1E63\xEC\u1E63e: ${t10[r10.format] ?? r10.format}`;
        case "not_multiple_of":
          return `N\u1ECD\u0301mb\xE0 a\u1E63\xEC\u1E63e: gb\u1ECD\u0301d\u1ECD\u0300 j\u1EB9\u0301 \xE8y\xE0 p\xEDp\xEDn ti ${r10.divisor}`;
        case "unrecognized_keys":
          return `B\u1ECDt\xECn\xEC \xE0\xECm\u1ECD\u0300: ${d(r10.keys, ", ")}`;
        case "invalid_key":
          return `B\u1ECDt\xECn\xEC a\u1E63\xEC\u1E63e n\xEDn\xFA ${r10.origin}`;
        case "invalid_union":
        default:
          return "\xCCb\xE1w\u1ECDl\xE9 a\u1E63\xEC\u1E63e";
        case "invalid_element":
          return `Iye a\u1E63\xEC\u1E63e n\xEDn\xFA ${r10.origin}`;
      }
    }) };
  }, "zhCN", 0, function() {
    let e10, t10, i10;
    return { localeError: (e10 = { string: { unit: "\u5B57\u7B26", verb: "\u5305\u542B" }, file: { unit: "\u5B57\u8282", verb: "\u5305\u542B" }, array: { unit: "\u9879", verb: "\u5305\u542B" }, set: { unit: "\u9879", verb: "\u5305\u542B" }, map: { unit: "\u9879", verb: "\u5305\u542B" } }, t10 = { regex: "\u8F93\u5165", email: "\u7535\u5B50\u90AE\u4EF6", url: "URL", emoji: "\u8868\u60C5\u7B26\u53F7", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO\u65E5\u671F\u65F6\u95F4", date: "ISO\u65E5\u671F", time: "ISO\u65F6\u95F4", duration: "ISO\u65F6\u957F", ipv4: "IPv4\u5730\u5740", ipv6: "IPv6\u5730\u5740", mac: "MAC\u5730\u5740", cidrv4: "IPv4\u7F51\u6BB5", cidrv6: "IPv6\u7F51\u6BB5", base64: "base64\u7F16\u7801\u5B57\u7B26\u4E32", base64url: "base64url\u7F16\u7801\u5B57\u7B26\u4E32", json_string: "JSON\u5B57\u7B26\u4E32", e164: "E.164\u53F7\u7801", credit_card: "\u4FE1\u7528\u5361\u53F7", currency_code: "\u8D27\u5E01\u4EE3\u7801", iban: "IBAN", jwt: "JWT", template_literal: "\u8F93\u5165" }, i10 = { nan: "NaN", number: "\u6570\u5B57", array: "\u6570\u7EC4", null: "\u7A7A\u503C(null)" }, (r10) => {
      switch (r10.code) {
        case "invalid_type": {
          let e11 = i10[r10.expected] ?? r10.expected, t11 = eg(r10.input), n10 = i10[t11] ?? t11;
          if (/^[A-Z]/.test(r10.expected)) return `\u65E0\u6548\u8F93\u5165\uFF1A\u671F\u671B instanceof ${r10.expected}\uFF0C\u5B9E\u9645\u63A5\u6536 ${n10}`;
          return `\u65E0\u6548\u8F93\u5165\uFF1A\u671F\u671B ${e11}\uFF0C\u5B9E\u9645\u63A5\u6536 ${n10}`;
        }
        case "invalid_value":
          if (1 === r10.values.length) return `\u65E0\u6548\u8F93\u5165\uFF1A\u671F\u671B ${K(r10.values[0])}`;
          return `\u65E0\u6548\u9009\u9879\uFF1A\u671F\u671B\u4EE5\u4E0B\u4E4B\u4E00 ${d(r10.values, "|")}`;
        case "too_big": {
          let t11 = r10.inclusive ? "<=" : "<", i11 = e10[r10.origin] ?? null;
          if (i11) return `\u6570\u503C\u8FC7\u5927\uFF1A\u671F\u671B ${r10.origin ?? "\u503C"} ${t11}${r10.maximum.toString()} ${i11.unit ?? "\u4E2A\u5143\u7D20"}`;
          return `\u6570\u503C\u8FC7\u5927\uFF1A\u671F\u671B ${r10.origin ?? "\u503C"} ${t11}${r10.maximum.toString()}`;
        }
        case "too_small": {
          let t11 = r10.inclusive ? ">=" : ">", i11 = e10[r10.origin] ?? null;
          if (i11) return `\u6570\u503C\u8FC7\u5C0F\uFF1A\u671F\u671B ${r10.origin} ${t11}${r10.minimum.toString()} ${i11.unit}`;
          return `\u6570\u503C\u8FC7\u5C0F\uFF1A\u671F\u671B ${r10.origin} ${t11}${r10.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === r10.format) return `\u65E0\u6548\u5B57\u7B26\u4E32\uFF1A\u5FC5\u987B\u4EE5 "${r10.prefix}" \u5F00\u5934`;
          if ("ends_with" === r10.format) return `\u65E0\u6548\u5B57\u7B26\u4E32\uFF1A\u5FC5\u987B\u4EE5 "${r10.suffix}" \u7ED3\u5C3E`;
          if ("includes" === r10.format) return `\u65E0\u6548\u5B57\u7B26\u4E32\uFF1A\u5FC5\u987B\u5305\u542B "${r10.includes}"`;
          if ("regex" === r10.format) return `\u65E0\u6548\u5B57\u7B26\u4E32\uFF1A\u5FC5\u987B\u6EE1\u8DB3\u6B63\u5219\u8868\u8FBE\u5F0F ${r10.pattern}`;
          return `\u65E0\u6548${t10[r10.format] ?? r10.format}`;
        case "not_multiple_of":
          return `\u65E0\u6548\u6570\u5B57\uFF1A\u5FC5\u987B\u662F ${r10.divisor} \u7684\u500D\u6570`;
        case "unrecognized_keys":
          return `\u51FA\u73B0\u672A\u77E5\u7684\u952E(key): ${d(r10.keys, ", ")}`;
        case "invalid_key":
          return `${r10.origin} \u4E2D\u7684\u952E(key)\u65E0\u6548`;
        case "invalid_union":
        default:
          return "\u65E0\u6548\u8F93\u5165";
        case "invalid_element":
          return `${r10.origin} \u4E2D\u5305\u542B\u65E0\u6548\u503C(value)`;
      }
    }) };
  }, "zhTW", 0, function() {
    let e10, t10, i10;
    return { localeError: (e10 = { string: { unit: "\u5B57\u5143", verb: "\u64C1\u6709" }, file: { unit: "\u4F4D\u5143\u7D44", verb: "\u64C1\u6709" }, array: { unit: "\u9805\u76EE", verb: "\u64C1\u6709" }, set: { unit: "\u9805\u76EE", verb: "\u64C1\u6709" }, map: { unit: "\u9805\u76EE", verb: "\u64C1\u6709" } }, t10 = { regex: "\u8F38\u5165", email: "\u90F5\u4EF6\u5730\u5740", url: "URL", emoji: "emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO \u65E5\u671F\u6642\u9593", date: "ISO \u65E5\u671F", time: "ISO \u6642\u9593", duration: "ISO \u671F\u9593", ipv4: "IPv4 \u4F4D\u5740", ipv6: "IPv6 \u4F4D\u5740", mac: "MAC \u4F4D\u5740", cidrv4: "IPv4 \u7BC4\u570D", cidrv6: "IPv6 \u7BC4\u570D", base64: "base64 \u7DE8\u78BC\u5B57\u4E32", base64url: "base64url \u7DE8\u78BC\u5B57\u4E32", json_string: "JSON \u5B57\u4E32", e164: "E.164 \u6578\u503C", credit_card: "\u4FE1\u7528\u5361\u865F", currency_code: "\u8CA8\u5E63\u4EE3\u78BC", iban: "IBAN", jwt: "JWT", template_literal: "\u8F38\u5165" }, i10 = { nan: "NaN" }, (r10) => {
      switch (r10.code) {
        case "invalid_type": {
          let e11 = i10[r10.expected] ?? r10.expected, t11 = eg(r10.input), n10 = i10[t11] ?? t11;
          if (/^[A-Z]/.test(r10.expected)) return `\u7121\u6548\u7684\u8F38\u5165\u503C\uFF1A\u9810\u671F\u70BA instanceof ${r10.expected}\uFF0C\u4F46\u6536\u5230 ${n10}`;
          return `\u7121\u6548\u7684\u8F38\u5165\u503C\uFF1A\u9810\u671F\u70BA ${e11}\uFF0C\u4F46\u6536\u5230 ${n10}`;
        }
        case "invalid_value":
          if (1 === r10.values.length) return `\u7121\u6548\u7684\u8F38\u5165\u503C\uFF1A\u9810\u671F\u70BA ${K(r10.values[0])}`;
          return `\u7121\u6548\u7684\u9078\u9805\uFF1A\u9810\u671F\u70BA\u4EE5\u4E0B\u5176\u4E2D\u4E4B\u4E00 ${d(r10.values, "|")}`;
        case "too_big": {
          let t11 = r10.inclusive ? "<=" : "<", i11 = e10[r10.origin] ?? null;
          if (i11) return `\u6578\u503C\u904E\u5927\uFF1A\u9810\u671F ${r10.origin ?? "\u503C"} \u61C9\u70BA ${t11}${r10.maximum.toString()} ${i11.unit ?? "\u500B\u5143\u7D20"}`;
          return `\u6578\u503C\u904E\u5927\uFF1A\u9810\u671F ${r10.origin ?? "\u503C"} \u61C9\u70BA ${t11}${r10.maximum.toString()}`;
        }
        case "too_small": {
          let t11 = r10.inclusive ? ">=" : ">", i11 = e10[r10.origin] ?? null;
          if (i11) return `\u6578\u503C\u904E\u5C0F\uFF1A\u9810\u671F ${r10.origin} \u61C9\u70BA ${t11}${r10.minimum.toString()} ${i11.unit}`;
          return `\u6578\u503C\u904E\u5C0F\uFF1A\u9810\u671F ${r10.origin} \u61C9\u70BA ${t11}${r10.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === r10.format) return `\u7121\u6548\u7684\u5B57\u4E32\uFF1A\u5FC5\u9808\u4EE5 "${r10.prefix}" \u958B\u982D`;
          if ("ends_with" === r10.format) return `\u7121\u6548\u7684\u5B57\u4E32\uFF1A\u5FC5\u9808\u4EE5 "${r10.suffix}" \u7D50\u5C3E`;
          if ("includes" === r10.format) return `\u7121\u6548\u7684\u5B57\u4E32\uFF1A\u5FC5\u9808\u5305\u542B "${r10.includes}"`;
          if ("regex" === r10.format) return `\u7121\u6548\u7684\u5B57\u4E32\uFF1A\u5FC5\u9808\u7B26\u5408\u683C\u5F0F ${r10.pattern}`;
          return `\u7121\u6548\u7684 ${t10[r10.format] ?? r10.format}`;
        case "not_multiple_of":
          return `\u7121\u6548\u7684\u6578\u5B57\uFF1A\u5FC5\u9808\u70BA ${r10.divisor} \u7684\u500D\u6578`;
        case "unrecognized_keys":
          return `\u7121\u6CD5\u8B58\u5225\u7684\u9375\u503C${r10.keys.length > 1 ? "\u5011" : ""}\uFF1A${d(r10.keys, "\u3001")}`;
        case "invalid_key":
          return `${r10.origin} \u4E2D\u6709\u7121\u6548\u7684\u9375\u503C`;
        case "invalid_union":
        default:
          return "\u7121\u6548\u7684\u8F38\u5165\u503C";
        case "invalid_element":
          return `${r10.origin} \u4E2D\u6709\u7121\u6548\u7684\u503C`;
      }
    }) };
  }], 242625);
  var au = e.i(242625);
  let as = /* @__PURE__ */ Symbol("ZodOutput"), al = /* @__PURE__ */ Symbol("ZodInput");
  class ad {
    constructor() {
      this._map = /* @__PURE__ */ new WeakMap(), this._idmap = /* @__PURE__ */ new Map();
    }
    add(e10, ...t10) {
      let i10 = t10[0];
      return this._map.set(e10, i10), i10 && "object" == typeof i10 && "id" in i10 && this._idmap.set(i10.id, e10), this;
    }
    clear() {
      return this._map = /* @__PURE__ */ new WeakMap(), this._idmap = /* @__PURE__ */ new Map(), this;
    }
    remove(e10) {
      let t10 = this._map.get(e10);
      return t10 && "object" == typeof t10 && "id" in t10 && this._idmap.delete(t10.id), this._map.delete(e10), this;
    }
    get(e10) {
      let t10 = e10._zod.parent;
      if (t10) {
        let i10 = { ...this.get(t10) ?? {} };
        delete i10.id;
        let r10 = { ...i10, ...this._map.get(e10) };
        return Object.keys(r10).length ? r10 : void 0;
      }
      return this._map.get(e10);
    }
    has(e10) {
      return this._map.has(e10);
    }
  }
  function ac() {
    return new ad();
  }
  (n2 = globalThis).__zod_globalRegistry ?? (n2.__zod_globalRegistry = ac());
  let am = globalThis.__zod_globalRegistry;
  e.s(["$ZodRegistry", 0, ad, "$input", 0, al, "$output", 0, as, "globalRegistry", 0, am, "registry", 0, ac], 268808), e.i(268808), e.i(334861);
  let af = /* @__PURE__ */ Symbol.for("zod.compile.invalid"), ap = /* @__PURE__ */ Symbol.for("zod.compile.fallback");
  class av extends Error {
    constructor(e10 = "z.compile does not support async refinements, transforms, or checks") {
      super(e10), this.name = "ZodCompileAsyncError";
    }
  }
  class ag extends Error {
    constructor(e10, t10 = true) {
      super(`z.compile does not support ${e10}; this schema must use the runtime parser`), this.name = "ZodCompileUnsupportedError", this.islandable = t10;
    }
  }
  function a$(e10, t10) {
    try {
      let t11 = a_(e10), i10 = ah(e10, t11);
      return i10._zod.bag.validator = (function(e11, t12) {
        try {
          return a_(e11, { assertOnly: true });
        } catch {
          return t12;
        }
      })(e10, t11), i10;
    } catch (i10) {
      if (t10?.strict) throw i10;
      return e10;
    }
  }
  function ah(e10, t10) {
    if (nH(e10)) throw new ag("a schema whose subtree contains a reference cycle");
    let i10 = F(e10), r10 = e10._zod.run, n10 = r10.__originalRun ?? r10, a10 = (e11, i11) => {
      if (i11?.async || i11?.direction === "backward" || i11?.skipChecks || i11?.[ap] || i11 && n6(i11, e11.value)) return n10(e11, i11);
      let r11 = t10(e11.value);
      return r11 !== af ? (e11.value = r11, e11) : (i11 && (i11[ap] = true), n10(e11, i11));
    };
    return a10.__originalRun = n10, i10._zod.bag.fallbackRun = n10, i10._zod.bag.validator = t10, i10._zod.run = a10, r10.__originalRun || (function(e11, t11, i11) {
      if ("function" == typeof t11.safeParse) {
        let r11 = t11.safeParse;
        e11.safeParse = (e12, t12) => {
          let n11 = i11(e12);
          return n11 !== af ? { success: true, data: n11 } : r11(e12, t12);
        };
      }
      if ("function" == typeof t11.parse) {
        let r11 = t11.parse;
        e11.parse = (e12, t12) => {
          let n11 = i11(e12);
          return n11 !== af ? n11 : r11(e12, t12);
        };
      }
    })(i10, e10, t10), i10;
  }
  function a_(e10, t10) {
    let i10, r10 = true;
    try {
      r10 = nH(e10);
    } catch {
    }
    if (r10) throw new ag("a schema whose subtree contains a reference cycle");
    let n10 = { constants: /* @__PURE__ */ new Map(), constantCounter: 0, varCounter: 0, definite: true }, a10 = new iB(["input"]), o10 = aj(a10, n10, e10, "input", !t10?.assertOnly);
    a10.write(null === o10 ? "return true;" : `return ${o10};`);
    let u10 = ["INVALID", ...n10.constants.keys()], s10 = [af, ...n10.constants.values()], l10 = a10.content.join("\n"), d10 = t10?.debug ? u10.length > 0 ? `// Constants: ${u10.join(", ")}
${l10}` : l10 : "", c10 = Function, m2 = `return (input) => {
${l10}
}`;
    try {
      i10 = new c10(...u10, m2)(...s10);
    } catch (e11) {
      throw new ag(`this schema (generated code failed to evaluate: ${e11.message})`);
    }
    return t10?.debug && (i10.code = d10), i10.definite = n10.definite, i10;
  }
  function ay(e10, t10) {
    for (let [i11, r10] of e10.constants) if (r10 === t10) return i11;
    let i10 = `c${e10.constantCounter++}`;
    return e10.constants.set(i10, t10), i10;
  }
  function ab(e10, t10) {
    return e10.definite = false, ay(e10, t10);
  }
  function ax(e10) {
    return `v${e10.varCounter++}`;
  }
  function ak(e10, t10) {
    let i10 = e10._zod.run({ value: t10, issues: [] }, {});
    return i10 && "function" == typeof i10.then ? af : 0 === i10.issues.length ? i10.value : af;
  }
  function aI(e10, t10, i10, r10, n10 = true) {
    let a10 = e10.content.length, o10 = t10.constants.size, u10 = t10.constantCounter, s10 = t10.varCounter;
    try {
      return aj(e10, t10, i10, r10, n10);
    } catch (v2) {
      var l10, d10, c10, m2;
      let n11, f2, p2;
      if (!(v2 instanceof ag) || !v2.islandable) throw v2;
      if (e10.content.length = a10, t10.constants.size > o10) for (let e11 of Array.from(t10.constants.keys()).slice(o10)) t10.constants.delete(e11);
      return t10.constantCounter = u10, t10.varCounter = s10, l10 = e10, d10 = t10, c10 = i10, m2 = r10, d10.definite = false, n11 = ay(d10, c10), f2 = ay(d10, ak), p2 = ax(d10), l10.write(`const ${p2} = ${f2}(${n11}, ${m2});`), l10.write(`if (${p2} === INVALID) return INVALID;`), p2;
    }
  }
  let aw = /* @__PURE__ */ new Set(["max_size", "min_size", "size_equals", "max_length", "min_length", "length_equals"]);
  function aS(e10, t10, i10, r10) {
    let n10 = ay(t10, ep), a10 = ax(t10);
    return e10.write(`const ${a10} = typeof ${i10} === "string" && ${r10} ? ${n10}(${i10}) : ${i10}.length;`), a10;
  }
  function az(e10, t10) {
    if ("number" != typeof e10 || !Number.isFinite(e10)) throw new ag(`${t10} bound of type ${typeof e10}`);
    return `${e10}`;
  }
  function aU(e10, t10) {
    if ("bigint" == typeof t10) return `${t10}n`;
    if ("number" == typeof t10) {
      if (Number.isNaN(t10)) throw new ag("comparison check with NaN bound");
      return `${t10}`;
    }
    if (t10 instanceof Date) {
      if (Number.isNaN(t10.getTime())) throw new ag("comparison check with Invalid Date bound");
      return ay(e10, t10);
    }
    throw new ag(`comparison check bound of type ${typeof t10}`);
  }
  function aO(e10, t10, i10) {
    let r10 = t10.format;
    switch (r10) {
      case "safeint":
        e10.write(`if (!Number.isSafeInteger(${i10})) return INVALID;`);
        break;
      case "int32":
        e10.write(`if (!Number.isInteger(${i10}) || ${i10} < -2147483648 || ${i10} > 2147483647) return INVALID;`);
        break;
      case "uint32":
        e10.write(`if (!Number.isInteger(${i10}) || ${i10} < 0 || ${i10} > 4294967295) return INVALID;`);
        break;
      case "float32":
        e10.write(`if (!Number.isFinite(${i10}) || ${i10} < -3.4028234663852886e38 || ${i10} > 3.4028234663852886e38) return INVALID;`);
        break;
      case "float64":
        e10.write(`if (!Number.isFinite(${i10})) return INVALID;`);
        break;
      default:
        throw new ag(`number format ${r10}`);
    }
  }
  function aN() {
    throw new eM();
  }
  function aD(e10) {
    this.issues.push(e10);
  }
  let aA = /* @__PURE__ */ new Set(["cidrv4", "cuid", "cuid2", "date", "datetime", "duration", "e164", "email", "emoji", "ends_with", "guid", "includes", "ipv4", "ksuid", "lowercase", "mac", "nanoid", "regex", "starts_with", "time", "ulid", "uppercase", "uuid", "xid"]);
  function aZ(e10, t10, i10, r10, n10 = true) {
    let a10 = i10.format;
    if ("base64" === a10) {
      let i11 = ay(t10, r_);
      return e10.write(`if (!${i11}(${r10})) return INVALID;`), r10;
    }
    if ("base64url" === a10) {
      let i11 = ay(t10, rk);
      return e10.write(`if (!${i11}(${r10})) return INVALID;`), r10;
    }
    if ("jwt" === a10) {
      let n11 = ay(t10, rD), a11 = ay(t10, i10.alg ?? null);
      return e10.write(`if (!${n11}(${r10}, ${a11})) return INVALID;`), r10;
    }
    if ("ipv6" === a10) {
      let i11 = ay(t10, rf);
      return e10.write(`if (!${i11}(${r10})) return INVALID;`), r10;
    }
    if ("cidrv6" === a10) {
      let i11 = ay(t10, r$);
      return e10.write(`if (!${i11}(${r10})) return INVALID;`), r10;
    }
    if ("credit_card" === a10) {
      let i11 = ay(t10, rz);
      return e10.write(`if (!${i11}(${r10})) return INVALID;`), r10;
    }
    if ("iban" === a10) {
      let i11 = ay(t10, rO);
      return e10.write(`if (!${i11}(${r10})) return INVALID;`), r10;
    }
    if ("url" === a10 || "httpurl" === a10 || i10.normalize || void 0 !== i10.hostname || void 0 !== i10.protocol) {
      let a11 = ay(t10, i1), o11 = ay(t10, i10), u11 = ax(t10), s10 = ax(t10);
      if (e10.write(`const ${u11} = ${r10}.trim();`), e10.write(`const ${s10} = ${a11}(${u11}, ${o11});`), e10.write(`if (typeof ${s10} === "number") return INVALID;`), void 0 !== i10.hostname) {
        let i11 = ay(t10, i5);
        e10.write(`if (!${i11}(${s10}, ${o11}.hostname)) return INVALID;`);
      }
      if (void 0 !== i10.protocol) {
        let i11 = ay(t10, i3);
        e10.write(`if (!${i11}(${s10}, ${o11}.protocol)) return INVALID;`);
      }
      if (!n10) return null;
      let l10 = ax(t10), d10 = i10.normalize ? `${s10}.href` : `${ay(t10, i7)}(${u11})`;
      return e10.write(`const ${l10} = ${d10};`), l10;
    }
    let o10 = i10.fn;
    if (o10) {
      if (aM(o10)) throw new ag(`async string format ${a10}`);
      let i11 = ay(t10, o10);
      return e10.write(`if (!${i11}(${r10})) return INVALID;`), r10;
    }
    if (aA.has(a10) && i10.pattern) {
      let n11 = ay(t10, i10.pattern);
      return e10.write(`${n11}.lastIndex = 0;`), e10.write(`if (!${n11}.test(${r10})) return INVALID;`), r10;
    }
    let u10 = i10.format;
    switch (u10) {
      case "regex":
        throw new ag("regex format without a pattern");
      case "lowercase":
        e10.write(`if (${r10} !== ${r10}.toLowerCase()) return INVALID;`);
        break;
      case "uppercase":
        e10.write(`if (${r10} !== ${r10}.toUpperCase()) return INVALID;`);
        break;
      case "includes":
        e10.write(`if (!${r10}.includes(${D(i10.includes)})) return INVALID;`);
        break;
      case "starts_with": {
        let t11 = i10.prefix;
        e10.write(`if (${r10}.slice(0, ${t11.length}) !== ${D(t11)}) return INVALID;`);
        break;
      }
      case "ends_with": {
        let t11 = i10.suffix;
        e10.write(`if (${r10}.slice(-${t11.length}) !== ${D(t11)}) return INVALID;`);
        break;
      }
      default:
        throw new ag(`string format ${u10}`);
    }
    return r10;
  }
  function aj(e10, t10, i10, r10, n10 = true) {
    var a10, o10, u10, s10, l10, d10, c10, m2, f2, p2, v2, $2, h2, _2, y2, b2, x2, k2, I2, w2, S2, z2, U2, O2, N2, A2, Z2, j2, P2, L2, C2, R2, M2, J2, F2, V2, B2, K2, W2;
    let G2, X2 = i10._zod.def, q2 = X2.type;
    if (X2.coerce) throw new ag(`coercion (z.coerce.${q2}())`);
    let Y2 = n10 || !!X2.checks?.length;
    switch (q2) {
      case "string":
        G2 = (function(e11, t11, i11, r11, n11 = true) {
          e11.write(`if (typeof ${r11} !== "string") return INVALID;`);
          let a11 = i11._zod.def;
          return void 0 === a11.format ? r11 : aZ(e11, t11, a11, r11, n11);
        })(e10, t10, i10, r10, Y2);
        break;
      case "number":
        let H2;
        a10 = e10, o10 = i10, u10 = r10, a10.write(`if (typeof ${u10} !== "number" || !Number.isFinite(${u10})) return INVALID;`), "number_format" === (H2 = o10._zod.def).check && H2.format && aO(a10, { format: H2.format }, u10), G2 = u10;
        break;
      case "boolean":
        s10 = e10, l10 = r10, s10.write(`if (typeof ${l10} !== "boolean") return INVALID;`), G2 = l10;
        break;
      case "bigint":
        G2 = (function(e11, t11, i11) {
          e11.write(`if (typeof ${i11} !== "bigint") return INVALID;`);
          let r11 = t11._zod.def;
          if (r11.format) switch (r11.format) {
            case "int64":
              e11.write(`if (${i11} < -9223372036854775808n || ${i11} > 9223372036854775807n) return INVALID;`);
              break;
            case "uint64":
              e11.write(`if (${i11} < 0n || ${i11} > 18446744073709551615n) return INVALID;`);
          }
          return i11;
        })(e10, i10, r10);
        break;
      case "symbol":
        d10 = e10, c10 = r10, d10.write(`if (typeof ${c10} !== "symbol") return INVALID;`), G2 = c10;
        break;
      case "undefined":
        m2 = e10, f2 = r10, m2.write(`if (${f2} !== undefined) return INVALID;`), G2 = f2;
        break;
      case "null":
        p2 = e10, v2 = r10, p2.write(`if (${v2} !== null) return INVALID;`), G2 = v2;
        break;
      case "any":
      case "unknown":
        G2 = r10;
        break;
      case "never":
        e10.write("return INVALID;"), G2 = r10;
        break;
      case "void":
        $2 = e10, h2 = r10, $2.write(`if (${h2} !== undefined) return INVALID;`), G2 = h2;
        break;
      case "nan":
        _2 = e10, y2 = r10, _2.write(`if (typeof ${y2} !== "number" || !Number.isNaN(${y2})) return INVALID;`), G2 = y2;
        break;
      case "date":
        b2 = e10, x2 = r10, b2.write(`if (!(${x2} instanceof Date) || Number.isNaN(${x2}.getTime())) return INVALID;`), G2 = x2;
        break;
      case "object":
        G2 = (function(e11, t11, i11, r11, n11 = true) {
          let a11 = i11._zod.def;
          e11.write(`if (typeof ${r11} !== "object" || ${r11} === null || Array.isArray(${r11})) return INVALID;`);
          let o11 = a11.shape, u11 = Object.keys(o11), s11 = Object.getOwnPropertySymbols(o11), l11 = s11.length ? [...u11, ...s11] : u11, d11 = (e12) => "symbol" == typeof e12 ? ay(t11, e12) : D(e12);
          if (u11.includes("__proto__")) throw new ag('object shape key "__proto__"');
          let c11 = /* @__PURE__ */ new Map();
          for (let i12 of l11) {
            let a12 = o11[i12], u12 = d11(i12), s12 = ax(t11);
            if (e11.write(`const ${s12} = ${r11}[${u12}];`), void 0 !== a12._zod.optin) {
              let n12 = ax(t11);
              e11.write(`let ${n12} = (() => {`), e11.indented((e12) => {
                let i13 = aI(e12, t11, a12, s12);
                e12.write(`return ${i13};`);
              }), e11.write("})();"), "optional" === a12._zod.optout ? (e11.write(`if (${n12} === INVALID) {`), e11.indented((e12) => {
                e12.write(`if (${u12} in ${r11}) return INVALID;`), e12.write(`${n12} = undefined;`);
              }), e11.write("}")) : e11.write(`if (${n12} === INVALID) return INVALID;`), c11.set(i12, n12);
            } else {
              var m3;
              void 0 === (m3 = a12)._zod.optin && (function e12(t12) {
                if (t12._zod.def.coerce) return true;
                let i13 = t12._zod.def;
                switch (i13.type) {
                  case "any":
                  case "unknown":
                  case "undefined":
                  case "void":
                  case "default":
                  case "prefault":
                  case "transform":
                  case "custom":
                  case "lazy":
                  case "catch":
                  default:
                    return true;
                  case "string":
                  case "number":
                  case "boolean":
                  case "bigint":
                  case "symbol":
                  case "null":
                  case "never":
                  case "nan":
                  case "date":
                  case "object":
                  case "array":
                  case "tuple":
                  case "record":
                  case "map":
                  case "set":
                  case "file":
                  case "template_literal":
                    return false;
                  case "nonoptional":
                    return !!i13.innerType && e12(i13.innerType);
                  case "literal":
                    return !!i13.values?.includes(void 0);
                  case "enum":
                    return !!t12._zod.values?.has(void 0);
                  case "optional":
                  case "nullable":
                  case "readonly":
                  case "success":
                    return !i13.innerType || e12(i13.innerType);
                  case "union":
                    return !i13.options || i13.options.some(e12);
                  case "intersection":
                    if (!i13.left || !i13.right) return true;
                    return e12(i13.left) && e12(i13.right);
                  case "pipe":
                    return !i13.in || e12(i13.in);
                }
              })(m3) && e11.write(`if (!(${u12} in ${r11})) return INVALID;`);
              let o12 = aI(e11, t11, a12, s12, n11);
              null !== o12 && c11.set(i12, o12);
            }
          }
          let f3 = a11.catchall, p3 = "none";
          if (f3) {
            let t12 = f3._zod.def.type;
            if ("never" === t12) {
              let t13 = u11.map((e12) => `k !== ${D(e12)}`).join(" && ") || "true";
              e11.write(`for (const k in ${r11}) {`), e11.indented((e12) => {
                e12.write(`if (${t13}) return INVALID;`);
              }), e11.write("}");
            } else p3 = "unknown" !== t12 && "any" !== t12 || f3._zod.def.checks?.length ? "schema" : "passthrough";
          }
          let v3 = ax(t11), g2 = l11.some((e12) => aE(o11[e12]) || aP(o11[e12]));
          if (!n11) {
            if ("schema" === p3) {
              let i12 = u11.length > 0 ? ay(t11, new Set(u11)) : null;
              e11.write(`for (const k in ${r11}) {`), e11.indented((e12) => {
                e12.write('if (k === "__proto__") continue;'), i12 && e12.write(`if (${i12}.has(k)) continue;`);
                let n12 = ax(t11);
                e12.write(`const ${n12} = ${r11}[k];`), aI(e12, t11, f3, n12, false);
              }), e11.write("}");
            }
            return null;
          }
          if (g2) for (let t12 of (e11.write(`const ${v3} = {};`), l11)) {
            let i12 = d11(t12), n12 = c11.get(t12);
            aP(o11[t12]) ? e11.write(`if (${i12} in ${r11}) ${v3}[${i12}] = ${n12};`) : aE(o11[t12]) ? e11.write(`if (${n12} !== undefined || ${i12} in ${r11}) ${v3}[${i12}] = ${n12};`) : e11.write(`${v3}[${i12}] = ${n12};`);
          }
          else {
            let t12 = l11.map((e12) => `${"symbol" == typeof e12 ? `[${d11(e12)}]` : D(e12)}: ${c11.get(e12)}`).join(", ");
            e11.write(`const ${v3} = { ${t12} };`);
          }
          if ("none" !== p3) {
            let i12 = u11.length > 0 ? ay(t11, new Set(u11)) : null;
            e11.write(`for (const k in ${r11}) {`), e11.indented((e12) => {
              if (e12.write('if (k === "__proto__") continue;'), i12 && e12.write(`if (${i12}.has(k)) continue;`), "passthrough" === p3) e12.write(`${v3}[k] = ${r11}[k];`);
              else {
                let i13 = ax(t11);
                e12.write(`const ${i13} = ${r11}[k];`);
                let n12 = aI(e12, t11, f3, i13);
                e12.write(`${v3}[k] = ${n12};`);
              }
            }), e11.write("}");
          }
          return v3;
        })(e10, t10, i10, r10, Y2);
        break;
      case "optional":
        G2 = (function(e11, t11, i11, r11, n11 = true) {
          var a11;
          let o11 = i11._zod.def;
          if (a11 = i11, a11._zod.traits?.has("$ZodExactOptional") === true) return aj(e11, t11, o11.innerType, r11, n11);
          if ("defaulted" === o11.innerType._zod.optin) {
            let i12 = ax(t11), n12 = ax(t11);
            return e11.write(`let ${i12};`), e11.write(`if (${r11} === undefined) {`), e11.indented((e12) => {
              e12.write(`const ${n12} = (() => {`), e12.indented((e13) => {
                let i13 = aj(e13, t11, o11.innerType, r11);
                e13.write(`return ${i13};`);
              }), e12.write("})();"), e12.write(`if (${n12} !== INVALID) ${i12} = ${n12};`);
            }), e11.write("} else {"), e11.indented((e12) => {
              let n13 = aj(e12, t11, o11.innerType, r11);
              e12.write(`${i12} = ${n13};`);
            }), e11.write("}"), i12;
          }
          let u11 = n11 ? ax(t11) : null;
          return u11 && e11.write(`let ${u11};`), e11.write(`if (${r11} !== undefined) {`), e11.indented((e12) => {
            let i12 = aj(e12, t11, o11.innerType, r11, n11);
            u11 && null !== i12 && e12.write(`${u11} = ${i12};`);
          }), e11.write("}"), u11;
        })(e10, t10, i10, r10, Y2);
        break;
      case "nullable":
        G2 = (function(e11, t11, i11, r11, n11 = true) {
          let a11 = i11._zod.def, o11 = n11 ? ax(t11) : null;
          return o11 && e11.write(`let ${o11} = null;`), e11.write(`if (${r11} !== null) {`), e11.indented((e12) => {
            let i12 = aj(e12, t11, a11.innerType, r11, n11);
            o11 && null !== i12 && e12.write(`${o11} = ${i12};`);
          }), e11.write("}"), o11;
        })(e10, t10, i10, r10, Y2);
        break;
      case "array":
        G2 = (function(e11, t11, i11, r11, n11 = true) {
          let a11 = i11._zod.def;
          e11.write(`if (!Array.isArray(${r11})) return INVALID;`), aT(e11, i11, `${r11}.length`);
          let o11 = n11 ? ax(t11) : null, u11 = ax(t11), s11 = ax(t11);
          return o11 && e11.write(`const ${o11} = new Array(${r11}.length);`), e11.write(`for (let ${u11} = 0; ${u11} < ${r11}.length; ${u11}++) {`), e11.indented((e12) => {
            e12.write(`const ${s11} = ${r11}[${u11}];`);
            let i12 = aI(e12, t11, a11.element, s11, n11);
            o11 && null !== i12 && e12.write(`${o11}[${u11}] = ${i12};`);
          }), e11.write("}"), o11;
        })(e10, t10, i10, r10, Y2);
        break;
      case "literal":
        G2 = (function(e11, t11, i11, r11) {
          let n11 = i11._zod.def.values;
          if (1 !== n11.length) {
            let i12 = ay(t11, new Set(n11));
            return e11.write(`if (!${i12}.has(${r11})) return INVALID;`), r11;
          }
          let a11 = n11[0];
          if ("number" == typeof a11 && Number.isNaN(a11)) {
            let i12 = ay(t11, new Set(n11));
            return e11.write(`if (!${i12}.has(${r11})) return INVALID;`), r11;
          }
          if ("string" == typeof a11) e11.write(`if (${r11} !== ${D(a11)}) return INVALID;`);
          else if ("number" == typeof a11 || "boolean" == typeof a11) e11.write(`if (${r11} !== ${a11}) return INVALID;`);
          else if (null === a11) e11.write(`if (${r11} !== null) return INVALID;`);
          else if (void 0 === a11) e11.write(`if (${r11} !== undefined) return INVALID;`);
          else if ("bigint" == typeof a11) e11.write(`if (${r11} !== ${a11}n) return INVALID;`);
          else throw new ag(`literal type ${typeof a11}`);
          return r11;
        })(e10, t10, i10, r10);
        break;
      case "enum":
        G2 = (function(e11, t11, i11, r11) {
          let n11 = i11._zod.values;
          if (!n11) throw new ag("enum schema without enumerated values");
          let a11 = ay(t11, n11);
          return e11.write(`if (!${a11}.has(${r11})) return INVALID;`), r11;
        })(e10, t10, i10, r10);
        break;
      case "readonly": {
        let n11 = aL(e10, t10, i10, r10), a11 = ax(t10);
        e10.write(`const ${a11} = Object.freeze(${n11});`), G2 = a11;
        break;
      }
      case "success":
        aL(e10, t10, i10, r10), G2 = "true";
        break;
      case "default":
      case "prefault":
        G2 = (function(e11, t11, i11, r11) {
          let n11 = i11._zod.def, a11 = Object.getOwnPropertyDescriptor(i11._zod.def, "defaultValue") ? () => i11._zod.def.defaultValue : void 0;
          if ("prefault" === i11._zod.def.type) {
            if (!a11) return aj(e11, t11, n11.innerType, r11);
            let i12 = ay(t11, a11), o12 = ax(t11);
            return e11.write(`let ${o12} = ${r11};`), e11.write(`if (${r11} === undefined) ${o12} = ${i12}();`), aj(e11, t11, n11.innerType, o12);
          }
          let o11 = ax(t11);
          if (a11) {
            let i12 = ay(t11, a11), u11 = ay(t11, T);
            e11.write(`let ${o11};`), e11.write(`if (${r11} === undefined) {`), e11.indented((e12) => {
              e12.write(`${o11} = ${u11}(${i12}());`);
            }), e11.write("} else {"), e11.indented((e12) => {
              let a12 = aj(e12, t11, n11.innerType, r11);
              e12.write(`${o11} = ${a12} === undefined ? ${u11}(${i12}()) : ${a12};`);
            }), e11.write("}");
          } else e11.write(`let ${o11};`), e11.write(`if (${r11} !== undefined) {`), e11.indented((e12) => {
            let i12 = aj(e12, t11, n11.innerType, r11);
            e12.write(`${o11} = ${i12};`);
          }), e11.write("}");
          return o11;
        })(e10, t10, i10, r10);
        break;
      case "nonoptional":
        let Q2, ee2;
        k2 = e10, I2 = t10, w2 = i10, S2 = r10, Q2 = aj(k2, I2, w2._zod.def.innerType, S2), ee2 = ax(I2), k2.write(`const ${ee2} = ${Q2};`), k2.write(`if (${ee2} === undefined) return INVALID;`), G2 = ee2;
        break;
      case "tuple":
        G2 = (function(e11, t11, i11, r11) {
          let n11 = i11._zod.def, a11 = n11.items, o11 = n11.rest;
          e11.write(`if (!Array.isArray(${r11})) return INVALID;`);
          let u11 = aC(a11, "optin"), s11 = aC(a11, "optout");
          o11 ? e11.write(`if (${r11}.length < ${u11}) return INVALID;`) : e11.write(`if (${r11}.length < ${u11} || ${r11}.length > ${a11.length}) return INVALID;`);
          let l11 = ax(t11);
          e11.write(`const ${l11} = [];`);
          for (let i12 = 0; i12 < a11.length; i12++) {
            let n12 = a11[i12];
            if (i12 >= s11) e11.write(`if (${l11}.length === ${i12}) {`), e11.indented((e12) => {
              e12.write(`if (${i12} < ${r11}.length) {`), e12.indented((e13) => {
                let a12 = ax(t11);
                e13.write(`const ${a12} = ${r11}[${i12}];`);
                let o12 = aI(e13, t11, n12, a12);
                e13.write(`${l11}[${i12}] = ${o12};`);
              }), e12.write("} else {"), e12.indented((e13) => {
                if (aP(n12)) return void e13.write(`${l11}.length = ${i12};`);
                let r12 = ax(t11), a12 = ax(t11);
                e13.write(`const ${r12} = undefined;`), e13.write(`const ${a12} = (() => {`), e13.indented((e14) => {
                  let i13 = aI(e14, t11, n12, r12);
                  e14.write(`return ${i13};`);
                }), e13.write("})();"), e13.write(`if (${a12} === INVALID || ${a12} === undefined) ${l11}.length = ${i12};`), e13.write(`else ${l11}[${i12}] = ${a12};`);
              }), e12.write("}");
            }), e11.write("}");
            else {
              let a12 = ax(t11);
              e11.write(`const ${a12} = ${r11}[${i12}];`);
              let o12 = aI(e11, t11, n12, a12);
              e11.write(`${l11}[${i12}] = ${o12};`);
            }
          }
          if (o11) {
            let i12 = ax(t11), n12 = ax(t11);
            e11.write(`for (let ${i12} = ${a11.length}; ${i12} < ${r11}.length; ${i12}++) {`), e11.indented((e12) => {
              e12.write(`const ${n12} = ${r11}[${i12}];`);
              let a12 = aI(e12, t11, o11, n12);
              e12.write(`${l11}[${i12}] = ${a12};`);
            }), e11.write("}");
          }
          return l11;
        })(e10, t10, i10, r10);
        break;
      case "union":
        G2 = (function(e11, t11, i11, r11) {
          let n11 = i11._zod.def, a11 = n11.options;
          if (n11.discriminator) return (function(e12, t12, i12, r12) {
            if (i12.unionFallback) throw new ag("discriminated union with unionFallback");
            if (0 === i12.options.length) return e12.write("return INVALID;"), r12;
            let n12 = ax(t12), a12 = ax(t12);
            e12.write(`const ${n12} = ${r12}?.[${D(i12.discriminator)}];`), e12.write(`let ${a12};`);
            let o12 = true, u11 = /* @__PURE__ */ new Set();
            for (let s11 of i12.options) {
              let l11 = s11._zod.propValues?.[i12.discriminator];
              if (!l11 || 0 === l11.size) throw new ag("discriminated union option without static discriminator values");
              for (let e13 of l11) {
                if (u11.has(e13)) throw new ag(`duplicate discriminator value ${String(e13)}`);
                u11.add(e13);
              }
              let d11 = Array.from(l11, (e13) => (function(e14, t13, i13) {
                if ("string" == typeof i13) return `${t13} === ${D(i13)}`;
                if ("number" == typeof i13) return Number.isNaN(i13) ? `Number.isNaN(${t13})` : `${t13} === ${i13}`;
                if ("boolean" == typeof i13) return `${t13} === ${i13}`;
                if (null === i13) return `${t13} === null`;
                if (void 0 === i13) return `${t13} === undefined`;
                if ("bigint" == typeof i13) return `${t13} === ${i13}n`;
                if ("symbol" == typeof i13) {
                  let r13 = ay(e14, i13);
                  return `${t13} === ${r13}`;
                }
                throw new ag(`literal discriminator value ${String(i13)}`);
              })(t12, n12, e13)), c11 = o12 ? "if" : "else if";
              e12.write(`${c11} (${d11.join(" || ")}) {`), e12.indented((e13) => {
                let i13 = aj(e13, t12, s11, r12);
                e13.write(`${a12} = ${i13};`);
              }), e12.write("}"), o12 = false;
            }
            return e12.write("else { return INVALID; }"), a12;
          })(e11, t11, n11, r11);
          if (false === n11.inclusive) throw new ag("exclusive unions (z.xor)");
          if (0 === a11.length) return e11.write("return INVALID;"), r11;
          if (1 === a11.length) return aj(e11, t11, a11[0], r11);
          if (a11.every((e12) => "literal" === e12._zod.def.type && !e12._zod.def.checks?.length)) {
            let i12 = ay(t11, new Set(a11.flatMap((e12) => e12._zod.def.values)));
            return e11.write(`if (!${i12}.has(${r11})) return INVALID;`), r11;
          }
          let o11 = ax(t11);
          e11.write(`let ${o11};`);
          for (let i12 = 0; i12 < a11.length; i12++) {
            let n12 = a11[i12];
            0 === i12 ? e11.write(`${o11} = (() => {`) : e11.write(`if (${o11} === INVALID) ${o11} = (() => {`), e11.indented((e12) => {
              let i13 = aj(e12, t11, n12, r11);
              e12.write(`return ${i13};`);
            }), e11.write("})();");
          }
          return e11.write(`if (${o11} === INVALID) return INVALID;`), o11;
        })(e10, t10, i10, r10);
        break;
      case "intersection":
        let et2, ei2, er2, en2, ea2;
        z2 = e10, U2 = t10, O2 = i10, N2 = r10, et2 = O2._zod.def, U2.definite = false, ei2 = aI(z2, U2, et2.left, N2), er2 = aI(z2, U2, et2.right, N2), en2 = ay(U2, nr), ea2 = ax(U2), z2.write(`const ${ea2} = ${en2}(${ei2}, ${er2});`), z2.write(`if (!${ea2}.valid) return INVALID;`), G2 = `${ea2}.data`;
        break;
      case "record":
        G2 = (function(e11, t11, i11, r11) {
          let n11 = i11._zod.def, a11 = ay(t11, E);
          e11.write(`if (!${a11}(${r11})) return INVALID;`);
          let o11 = ax(t11), u11 = ax(t11), s11 = ax(t11);
          e11.write(`const ${o11} = {};`);
          let l11 = n11.partial ? void 0 : n11.keyType._zod.values;
          if (l11) {
            let i12 = [];
            for (let a13 of l11) {
              var d11, c11;
              if ("string" != typeof a13 && "number" != typeof a13 && "symbol" != typeof a13) throw new ag(`record key value ${String(a13)}`);
              let u12 = "number" == typeof a13 ? a13.toString() : a13;
              if ("__proto__" === u12) throw new ag('record key "__proto__"');
              i12.push(u12);
              let s12 = ay(t11, a13), l12 = aj(e11, t11, n11.keyType, s12), m4 = ax(t11);
              e11.write(`const ${m4} = ${r11}[${d11 = t11, "string" == typeof (c11 = u12) ? D(c11) : ay(d11, c11)}];`);
              let f3 = aI(e11, t11, n11.valueType, m4);
              e11.write(`${o11}[${l12}] = ${f3};`);
            }
            let a12 = ay(t11, new Set(i12));
            return e11.write(`for (const ${u11} in ${r11}) {`), e11.indented((e12) => {
              e12.write(`if (${a12}.has(${u11})) continue;`), "loose" === n11.mode ? e12.write(`if (${u11} !== "__proto__") ${o11}[${u11}] = ${r11}[${u11}];`) : e12.write("return INVALID;");
            }), e11.write("}"), o11;
          }
          let m3 = n11.keyType._zod.def;
          if (!("string" === m3.type && void 0 === m3.format && !m3.coerce && (m3.checks?.length ?? 0) === 0)) {
            let i12 = "loose" === n11.mode, a12 = a_(n11.keyType);
            false === a12.definite && (t11.definite = false);
            let s12 = ay(t11, a12), l12 = ay(t11, t5), d12 = ax(t11);
            return aR(e11, t11, r11, u11, (e12) => {
              e12.write(`let ${d12} = ${s12}(${u11});`), e12.write(`if (${d12} === INVALID && typeof ${u11} === "string" && ${l12}.test(${u11})) ${d12} = ${s12}(Number(${u11}));`), i12 ? e12.write(`if (${d12} === INVALID) { ${o11}[${u11}] = ${r11}[${u11}]; continue; }`) : e12.write(`if (${d12} === INVALID) return INVALID;`), e12.write(`if (${d12} === "__proto__") continue;`);
              let a13 = ax(t11);
              e12.write(`const ${a13} = ${r11}[${u11}];`);
              let c12 = aI(e12, t11, n11.valueType, a13);
              e12.write(`${o11}[${d12}] = ${c12};`);
            }), o11;
          }
          return aR(e11, t11, r11, u11, (e12) => {
            e12.write(`const ${s11} = ${r11}[${u11}];`);
            let i12 = aI(e12, t11, n11.valueType, s11);
            e12.write(`${o11}[${u11}] = ${i12};`);
          }, "return INVALID;"), o11;
        })(e10, t10, i10, r10);
        break;
      case "map":
        let eo2, eu2, es2, el2;
        A2 = e10, Z2 = t10, j2 = i10, P2 = r10, eo2 = j2._zod.def, A2.write(`if (!(${P2} instanceof Map)) return INVALID;`), aT(A2, j2, `${P2}.size`), eu2 = ax(Z2), es2 = ax(Z2), el2 = ax(Z2), A2.write(`const ${eu2} = new Map();`), A2.write(`for (const [${es2}, ${el2}] of ${P2}) {`), A2.indented((e11) => {
          let t11 = aj(e11, Z2, eo2.keyType, es2), i11 = aj(e11, Z2, eo2.valueType, el2);
          e11.write(`${eu2}.set(${t11}, ${i11});`);
        }), A2.write("}"), G2 = eu2;
        break;
      case "set":
        let ed2, ec2, em2;
        L2 = e10, C2 = t10, R2 = i10, M2 = r10, ed2 = R2._zod.def, L2.write(`if (!(${M2} instanceof Set)) return INVALID;`), aT(L2, R2, `${M2}.size`), ec2 = ax(C2), em2 = ax(C2), L2.write(`const ${ec2} = new Set();`), L2.write(`for (const ${em2} of ${M2}) {`), L2.indented((e11) => {
          let t11 = aj(e11, C2, ed2.valueType, em2);
          e11.write(`${ec2}.add(${t11});`);
        }), L2.write("}"), G2 = ec2;
        break;
      case "file":
        J2 = e10, F2 = r10, J2.write(`if (!(${F2} instanceof File)) return INVALID;`), G2 = F2;
        break;
      case "template_literal":
        G2 = (function(e11, t11, i11, r11) {
          e11.write(`if (typeof ${r11} !== "string") return INVALID;`);
          let n11 = i11._zod.pattern;
          if (n11) {
            let i12 = ay(t11, n11);
            e11.write(`${i12}.lastIndex = 0;`), e11.write(`if (!${i12}.test(${r11})) return INVALID;`);
          }
          return r11;
        })(e10, t10, i10, r10);
        break;
      case "lazy":
        let ef2, ep2, ev2;
        V2 = e10, B2 = t10, K2 = i10, W2 = r10, ef2 = ab(B2, K2._zod.def.getter), ep2 = ay(B2, { parser: null }), V2.write(`if (!${ep2}.parser) {`), V2.indented((e11) => {
          e11.write(`const inner = ${ef2}();`), e11.write(`${ep2}.parser = function(input) {`), e11.indented((e12) => {
            e12.write("const result = inner._zod.run({ value: input, issues: [] }, {});"), e12.write("return result.issues.length === 0 ? result.value : INVALID;");
          }), e11.write("};");
        }), V2.write("}"), ev2 = ax(B2), V2.write(`const ${ev2} = ${ep2}.parser(${W2});`), V2.write(`if (${ev2} === INVALID) return INVALID;`), G2 = ev2;
        break;
      case "pipe":
        G2 = (function(e11, t11, i11, r11) {
          let n11 = i11._zod.def, a11 = aj(e11, t11, n11.in, r11);
          if (!n11.transform) return aj(e11, t11, n11.out, a11);
          {
            if (aM(n11.transform)) throw new av("z.compile: async transforms in pipes are not supported");
            let i12 = n11.transform, r12 = ab(t11, (e12) => {
              let t12 = { value: e12, issues: [], addIssue: aD }, r13 = i12(e12, t12);
              return r13 instanceof Promise ? af : 0 === t12.issues.length ? r13 : af;
            }), o11 = ax(t11);
            return e11.write(`const ${o11} = ${r12}(${a11});`), e11.write(`if (${o11} === INVALID) return INVALID;`), aj(e11, t11, n11.out, o11);
          }
        })(e10, t10, i10, r10);
        break;
      case "custom":
        G2 = (function(e11, t11, i11, r11) {
          let n11 = i11._zod.def;
          if (n11.fn) {
            if (aM(n11.fn)) throw new av("z.compile: async custom predicates are not supported");
            let i12 = ab(t11, n11.fn), a11 = ay(t11, aN), o11 = ax(t11);
            e11.write(`const ${o11} = ${i12}(${r11});`), e11.write(`if (${o11} instanceof Promise) ${a11}();`), e11.write(`if (!${o11}) return INVALID;`);
          } else throw new ag("custom schema without a predicate function");
          return r11;
        })(e10, t10, i10, r10);
        break;
      case "transform":
        G2 = (function(e11, t11, i11, r11) {
          let n11 = i11._zod.def;
          if (n11.transform) {
            if (aM(n11.transform)) throw new av("z.compile: async transforms are not supported");
            let i12 = n11.transform, a11 = ab(t11, (e12) => {
              let t12 = { value: e12, issues: [], addIssue: aD }, r12 = i12(e12, t12);
              return r12 instanceof Promise ? af : 0 === t12.issues.length ? r12 : af;
            }), o11 = ax(t11);
            return e11.write(`const ${o11} = ${a11}(${r11});`), e11.write(`if (${o11} === INVALID) return INVALID;`), o11;
          }
          return r11;
        })(e10, t10, i10, r10);
        break;
      case "catch":
        G2 = (function(e11, t11, i11, r11) {
          let n11 = i11._zod.def;
          if (!n11.catchValue[ej]) throw new ag("catch with a callback (only a constant catch value compiles)", false);
          let a11 = ax(t11);
          e11.write(`let ${a11} = (() => {`), e11.indented((e12) => {
            let i12 = aI(e12, t11, n11.innerType, r11);
            e12.write(`return ${i12};`);
          }), e11.write("})();");
          let o11 = ay(t11, n11.innerType), u11 = ab(t11, n11.catchValue), s11 = ay(t11, aJ);
          return e11.write(`if (${a11} === INVALID) {`), e11.indented((e12) => {
            e12.write(`${a11} = ${s11}(${o11}, ${u11}, ${r11});`), e12.write(`if (${a11} === INVALID) return INVALID;`);
          }), e11.write("}"), a11;
        })(e10, t10, i10, r10);
        break;
      default:
        throw new ag(`schema type ${q2}`);
    }
    return null === G2 ? null : (function(e11, t11, i11, r11) {
      let n11 = i11._zod.def.checks;
      if (!n11 || 0 === n11.length) return r11;
      let a11 = r11;
      for (let i12 of n11) {
        let r12 = i12._zod.def;
        if (r12.when && !aw.has(r12.check)) throw new ag('check with a custom "when" condition');
        switch (r12.check) {
          case "greater_than":
            !(function(e12, t12, i13, r13) {
              let n12 = i13.inclusive ? "<" : "<=";
              e12.write(`if (${r13} ${n12} ${aU(t12, i13.value)}) return INVALID;`);
            })(e11, t11, r12, a11);
            break;
          case "less_than":
            !(function(e12, t12, i13, r13) {
              let n12 = i13.inclusive ? ">" : ">=";
              e12.write(`if (${r13} ${n12} ${aU(t12, i13.value)}) return INVALID;`);
            })(e11, t11, r12, a11);
            break;
          case "multiple_of":
            !(function(e12, t12, i13, r13) {
              if ("bigint" == typeof i13.value) {
                if (i13.value === BigInt(0)) throw new ag("multiple_of check with a zero divisor");
                e12.write(`if (${r13} % ${i13.value}n !== 0n) return INVALID;`);
              } else {
                let n12 = ay(t12, g);
                e12.write(`if (${n12}(${r13}, ${az(i13.value, "multiple_of")}) !== 0) return INVALID;`);
              }
            })(e11, t11, r12, a11);
            break;
          case "number_format":
            aO(e11, r12, a11);
            break;
          case "min_length": {
            let i13 = az(r12.minimum, "min_length"), n12 = aS(e11, t11, a11, `${a11}.length >= ${i13} && ${a11}.length < ${2 * r12.minimum}`);
            e11.write(`if (${n12} < ${i13}) return INVALID;`);
            break;
          }
          case "max_length": {
            let i13 = az(r12.maximum, "max_length"), n12 = aS(e11, t11, a11, `${a11}.length > ${i13}`);
            e11.write(`if (${n12} > ${i13}) return INVALID;`);
            break;
          }
          case "length_equals": {
            let i13 = az(r12.length, "length_equals"), n12 = aS(e11, t11, a11, `${a11}.length >= ${i13} && ${a11}.length <= ${2 * r12.length}`);
            e11.write(`if (${n12} !== ${i13}) return INVALID;`);
            break;
          }
          case "min_size":
            e11.write(`if (${a11}.size < ${az(r12.minimum, "min_size")}) return INVALID;`);
            break;
          case "max_size":
            e11.write(`if (${a11}.size > ${az(r12.maximum, "max_size")}) return INVALID;`);
            break;
          case "size_equals":
            e11.write(`if (${a11}.size !== ${az(r12.size, "size_equals")}) return INVALID;`);
            break;
          case "string_format":
            a11 = aZ(e11, t11, r12, a11);
            break;
          case "custom":
            a11 = (function(e12, t12, i13, r13) {
              let n12 = i13._zod.def;
              if (n12.fn) {
                if (aM(n12.fn)) throw new av("z.compile: async .refine() predicates are not supported");
                let i14 = ab(t12, n12.fn), a12 = ay(t12, aN), o11 = ax(t12);
                return e12.write(`const ${o11} = ${i14}(${r13});`), e12.write(`if (${o11} instanceof Promise) ${a12}();`), e12.write(`if (!${o11}) return INVALID;`), r13;
              }
              if (i13._zod.check) {
                if (aM(i13._zod.check)) throw new av("z.compile: async .superRefine() / check functions are not supported");
                let n13 = i13._zod.check, a12 = ab(t12, (e13) => {
                  let t13 = { value: e13, issues: [], addIssue: aD };
                  return n13(t13) instanceof Promise && aN(), 0 === t13.issues.length ? t13.value : af;
                }), o11 = ax(t12);
                return e12.write(`const ${o11} = ${a12}(${r13});`), e12.write(`if (${o11} === INVALID) return INVALID;`), o11;
              }
              throw new ag("custom check without a predicate or check function");
            })(e11, t11, i12, a11);
            break;
          case "bigint_format":
            !(function(e12, t12, i13) {
              let r13 = t12.format;
              if (r13) switch (r13) {
                case "int64":
                  e12.write(`if (${i13} < -9223372036854775808n || ${i13} > 9223372036854775807n) return INVALID;`);
                  break;
                case "uint64":
                  e12.write(`if (${i13} < 0n || ${i13} > 18446744073709551615n) return INVALID;`);
                  break;
                default:
                  throw new ag(`bigint format ${r13}`);
              }
            })(e11, r12, a11);
            break;
          case "mime_type":
            !(function(e12, t12, i13, r13) {
              let n12 = i13.mime;
              if (n12 && n12.length > 0) {
                let i14 = ay(t12, new Set(n12));
                e12.write(`if (!${i14}.has(${r13}.type)) return INVALID;`);
              }
            })(e11, t11, r12, a11);
            break;
          case "property":
            !(function(e12, t12, i13, r13) {
              let n12 = `${r13}[${JSON.stringify(i13.property)}]`;
              aj(e12, t12, i13.schema, n12);
            })(e11, t11, r12, a11);
            break;
          case "properties":
            !(function(e12, t12, i13, r13) {
              if (i13.when) throw new ag('check with a custom "when" condition');
              e12.write(`if (${r13} == null) return INVALID;`);
              let n12 = i13.shape;
              for (let i14 of Reflect.ownKeys(n12)) {
                let a12 = "symbol" == typeof i14 ? ay(t12, i14) : D(i14), o11 = ax(t12);
                e12.write(`const ${o11} = ${r13}[${a12}];`), aI(e12, t12, n12[i14], o11, false);
              }
            })(e11, t11, r12, a11);
            break;
          case "overwrite": {
            let r13 = ax(t11);
            (function(e12, t12, i13, r14, n12) {
              let a12 = i13._zod.def.tx;
              if (!a12) throw new ag("overwrite check without a transform function");
              if (aM(a12)) throw new av("z.compile: async overwrite transforms are not supported");
              let o11 = ay(t12, a12);
              e12.write(`const ${n12} = ${o11}(${r14});`);
            })(e11, t11, i12, a11, r13), a11 = r13;
            break;
          }
          default:
            throw new ag(`check type ${r12.check}`);
        }
      }
      return a11;
    })(e10, t10, i10, G2);
  }
  function aP(e10) {
    return "optional" === e10._zod.optin && "optional" === e10._zod.optout;
  }
  function aE(e10) {
    return ("defaulted" !== e10._zod.optin || "optional" === e10._zod.optout) && (function e11(t10) {
      let i10 = t10._zod.def;
      switch (i10.type) {
        case "string":
        case "number":
        case "boolean":
        case "bigint":
        case "symbol":
        case "null":
        case "nan":
        case "date":
        case "object":
        case "array":
        case "tuple":
        case "record":
        case "map":
        case "set":
        case "file":
        case "template_literal":
        case "never":
        case "success":
          return false;
        case "literal":
          return !!i10.values?.includes(void 0);
        case "enum":
          return !!t10._zod.values?.has(void 0);
        case "optional":
        default:
          return true;
        case "nullable":
        case "readonly":
        case "nonoptional":
          return !i10.innerType || e11(i10.innerType);
        case "union":
          return !i10.options || i10.options.some(e11);
        case "intersection":
          return !i10.left || !i10.right || e11(i10.left) || e11(i10.right);
        case "pipe":
          return !i10.out || e11(i10.out);
      }
    })(e10);
  }
  function aT(e10, t10, i10) {
    for (let [r10, n10] of el(t10._zod.def.checks)) e10.write(`if (${i10} > ${az(r10, n10._zod.def.check)}) return INVALID;`);
  }
  function aL(e10, t10, i10, r10) {
    return aj(e10, t10, i10._zod.def.innerType, r10);
  }
  function aC(e10, t10) {
    for (let i10 = e10.length - 1; i10 >= 0; i10--) if (!("optin" === t10 ? void 0 !== e10[i10]._zod.optin : "optional" === e10[i10]._zod.optout)) return i10 + 1;
    return 0;
  }
  function aR(e10, t10, i10, r10, n10, a10) {
    let o10 = ay(t10, Object.prototype.propertyIsEnumerable), u10 = ax(t10), s10 = ax(t10), l10 = ax(t10);
    e10.write(`const ${u10} = Object.getOwnPropertySymbols(${i10});`), e10.write(`const ${s10} = Object.getOwnPropertyNames(${i10});`), e10.write(`for (let ${l10} = 0; ${l10} < ${s10}.length; ${l10}++) {`), e10.indented((e11) => {
      e11.write(`const ${r10} = ${s10}[${l10}];`), e11.write(`if (${r10} === "__proto__" || !${o10}.call(${i10}, ${r10})) continue;`), n10(e11);
    }), e10.write("}"), e10.write(`for (let ${l10} = 0; ${l10} < ${u10}.length; ${l10}++) {`), e10.indented((e11) => {
      e11.write(`const ${r10} = ${u10}[${l10}];`), e11.write(`if (!${o10}.call(${i10}, ${r10})) continue;`), a10 ? e11.write(a10) : n10(e11);
    }), e10.write("}");
  }
  function aM(e10) {
    return "function" == typeof e10 && ("AsyncFunction" === e10.constructor.name || "AsyncFunction" === e10[Symbol.toStringTag]);
  }
  function aJ(e10, t10, i10) {
    let r10 = e10._zod.run({ value: i10, issues: [] }, {});
    return r10 && "function" == typeof r10.then ? af : 0 === r10.issues.length ? r10.value : t10();
  }
  function aF(e10) {
    return e10.checks && (e10.checks = [...e10.checks]), e10;
  }
  function aV(e10, t10) {
    return new e10(aF({ type: "string", ...V(t10) }));
  }
  function aB(e10, t10) {
    return new e10(aF({ type: "string", coerce: true, ...V(t10) }));
  }
  function aK(e10, t10) {
    return new e10({ type: "string", format: "email", check: "string_format", abort: false, ...V(t10) });
  }
  function aW(e10, t10) {
    return new e10({ type: "string", format: "guid", check: "string_format", abort: false, ...V(t10) });
  }
  function aG(e10, t10) {
    return new e10({ type: "string", format: "uuid", check: "string_format", abort: false, ...V(t10) });
  }
  function aX(e10, t10) {
    return new e10({ type: "string", format: "uuid", check: "string_format", abort: false, version: "v4", ...V(t10) });
  }
  function aq(e10, t10) {
    return new e10({ type: "string", format: "uuid", check: "string_format", abort: false, version: "v6", ...V(t10) });
  }
  function aY(e10, t10) {
    return new e10({ type: "string", format: "uuid", check: "string_format", abort: false, version: "v7", ...V(t10) });
  }
  function aH(e10, t10) {
    return new e10({ type: "string", format: "url", check: "string_format", abort: false, ...V(t10) });
  }
  function aQ(e10, t10) {
    return new e10({ type: "string", format: "emoji", check: "string_format", abort: false, ...V(t10) });
  }
  function a0(e10, t10) {
    return new e10({ type: "string", format: "nanoid", check: "string_format", abort: false, ...V(t10) });
  }
  function a4(e10, t10) {
    return new e10({ type: "string", format: "cuid", check: "string_format", abort: false, ...V(t10) });
  }
  function a6(e10, t10) {
    return new e10({ type: "string", format: "cuid2", check: "string_format", abort: false, ...V(t10) });
  }
  function a1(e10, t10) {
    return new e10({ type: "string", format: "ulid", check: "string_format", abort: false, ...V(t10) });
  }
  function a2(e10, t10) {
    return new e10({ type: "string", format: "xid", check: "string_format", abort: false, ...V(t10) });
  }
  function a9(e10, t10) {
    return new e10({ type: "string", format: "ksuid", check: "string_format", abort: false, ...V(t10) });
  }
  function a7(e10, t10) {
    return new e10({ type: "string", format: "ipv4", check: "string_format", abort: false, ...V(t10) });
  }
  function a5(e10, t10) {
    return new e10({ type: "string", format: "ipv6", check: "string_format", abort: false, ...V(t10) });
  }
  function a3(e10, t10) {
    return new e10({ type: "string", format: "mac", check: "string_format", abort: false, ...V(t10) });
  }
  function a8(e10, t10) {
    return new e10({ type: "string", format: "cidrv4", check: "string_format", abort: false, ...V(t10) });
  }
  function oe(e10, t10) {
    return new e10({ type: "string", format: "cidrv6", check: "string_format", abort: false, ...V(t10) });
  }
  function ot(e10, t10) {
    return new e10({ type: "string", format: "base64", check: "string_format", abort: false, ...V(t10) });
  }
  function oi(e10, t10) {
    return new e10({ type: "string", format: "base64url", check: "string_format", abort: false, ...V(t10) });
  }
  function or(e10, t10) {
    return new e10({ type: "string", format: "e164", check: "string_format", abort: false, ...V(t10) });
  }
  function on(e10, t10) {
    return new e10({ type: "string", format: "credit_card", check: "string_format", abort: false, ...V(t10) });
  }
  function oa(e10, t10) {
    return new e10({ type: "string", format: "iban", check: "string_format", abort: false, ...V(t10) });
  }
  function oo(e10, t10) {
    return new e10({ type: "string", format: "jwt", check: "string_format", abort: false, ...V(t10) });
  }
  e.s(["INVALID", 0, af, "ZodCompileAsyncError", 0, av, "ZodCompileUnsupportedError", 0, ag, "compile", 0, a$, "compileFn", 0, a_, "withParser", 0, ah], 354055), e.i(354055);
  let ou = { Any: null, Minute: -1, Second: 0, Millisecond: 3, Microsecond: 6 };
  function os(e10, t10) {
    return new e10({ type: "string", format: "datetime", check: "string_format", offset: false, local: false, precision: null, ...V(t10) });
  }
  function ol(e10, t10) {
    return new e10({ type: "string", format: "date", check: "string_format", ...V(t10) });
  }
  function od(e10, t10) {
    return new e10({ type: "string", format: "time", check: "string_format", precision: null, ...V(t10) });
  }
  function oc(e10, t10) {
    return new e10({ type: "string", format: "duration", check: "string_format", ...V(t10) });
  }
  function om(e10, t10) {
    return new e10(aF({ type: "number", checks: [], ...V(t10) }));
  }
  function of(e10, t10) {
    return new e10(aF({ type: "number", coerce: true, checks: [], ...V(t10) }));
  }
  function op(e10, t10) {
    return new e10({ type: "number", check: "number_format", abort: false, format: "safeint", ...V(t10) });
  }
  function ov(e10, t10) {
    return new e10({ type: "number", check: "number_format", abort: false, format: "float32", ...V(t10) });
  }
  function og(e10, t10) {
    return new e10({ type: "number", check: "number_format", abort: false, format: "float64", ...V(t10) });
  }
  function o$(e10, t10) {
    return new e10({ type: "number", check: "number_format", abort: false, format: "int32", ...V(t10) });
  }
  function oh(e10, t10) {
    return new e10({ type: "number", check: "number_format", abort: false, format: "uint32", ...V(t10) });
  }
  function o_(e10, t10) {
    return new e10({ type: "boolean", ...V(t10) });
  }
  function oy(e10, t10) {
    return new e10({ type: "boolean", coerce: true, ...V(t10) });
  }
  function ob(e10, t10) {
    return new e10({ type: "bigint", ...V(t10) });
  }
  function ox(e10, t10) {
    return new e10({ type: "bigint", coerce: true, ...V(t10) });
  }
  function ok(e10, t10) {
    return new e10({ type: "bigint", check: "bigint_format", abort: false, format: "int64", ...V(t10) });
  }
  function oI(e10, t10) {
    return new e10({ type: "bigint", check: "bigint_format", abort: false, format: "uint64", ...V(t10) });
  }
  function ow(e10, t10) {
    return new e10({ type: "symbol", ...V(t10) });
  }
  function oS(e10, t10) {
    return new e10({ type: "undefined", ...V(t10) });
  }
  function oz(e10, t10) {
    return new e10({ type: "null", ...V(t10) });
  }
  function oU(e10) {
    return new e10({ type: "any" });
  }
  function oO(e10) {
    return new e10({ type: "unknown" });
  }
  function oN(e10, t10) {
    return new e10({ type: "never", ...V(t10) });
  }
  function oD(e10, t10) {
    return new e10({ type: "void", ...V(t10) });
  }
  function oA(e10, t10) {
    return new e10({ type: "date", ...V(t10) });
  }
  function oZ(e10, t10) {
    return new e10({ type: "date", coerce: true, ...V(t10) });
  }
  function oj(e10, t10) {
    return new e10({ type: "nan", ...V(t10) });
  }
  function oP(e10, t10) {
    return new ix({ check: "less_than", ...V(t10), value: e10, inclusive: false });
  }
  function oE(e10, t10) {
    return new ix({ check: "less_than", ...V(t10), value: e10, inclusive: true });
  }
  function oT(e10, t10) {
    return new ik({ check: "greater_than", ...V(t10), value: e10, inclusive: false });
  }
  function oL(e10, t10) {
    return new ik({ check: "greater_than", ...V(t10), value: e10, inclusive: true });
  }
  function oC(e10) {
    return oT(0, e10);
  }
  function oR(e10) {
    return oP(0, e10);
  }
  function oM(e10) {
    return oE(0, e10);
  }
  function oJ(e10) {
    return oL(0, e10);
  }
  function oF(e10, t10) {
    return new iI({ check: "multiple_of", ...V(t10), value: e10 });
  }
  function oV(e10, t10) {
    return new iz({ check: "max_size", ...V(t10), maximum: e10 });
  }
  function oB(e10, t10) {
    return new iU({ check: "min_size", ...V(t10), minimum: e10 });
  }
  function oK(e10, t10) {
    return new iO({ check: "size_equals", ...V(t10), size: e10 });
  }
  function oW(e10, t10) {
    return new iN({ check: "max_length", ...V(t10), maximum: e10 });
  }
  function oG(e10, t10) {
    return new iD({ check: "min_length", ...V(t10), minimum: e10 });
  }
  function oX(e10, t10) {
    return new iA({ check: "length_equals", ...V(t10), length: e10 });
  }
  function oq(e10, t10) {
    return new ij({ check: "string_format", format: "regex", ...V(t10), pattern: e10 });
  }
  function oY(e10) {
    return new iP({ check: "string_format", format: "lowercase", ...V(e10) });
  }
  function oH(e10) {
    return new iE({ check: "string_format", format: "uppercase", ...V(e10) });
  }
  function oQ(e10, t10) {
    return new iT({ check: "string_format", format: "includes", ...V(t10), includes: e10 });
  }
  function o0(e10, t10) {
    return new iL({ check: "string_format", format: "starts_with", ...V(t10), prefix: e10 });
  }
  function o4(e10, t10) {
    return new iC({ check: "string_format", format: "ends_with", ...V(t10), suffix: e10 });
  }
  function o6(e10, t10, i10) {
    return new iM({ check: "property", property: e10, schema: t10, ...V(i10) });
  }
  function o1(e10, t10) {
    return new iJ({ check: "properties", shape: e10, ...V(t10) });
  }
  function o2(e10, t10) {
    return new iF({ check: "mime_type", mime: e10, ...V(t10) });
  }
  function o9(e10) {
    return new iV({ check: "overwrite", tx: e10 });
  }
  function o7(e10) {
    return o9((t10) => t10.normalize(e10));
  }
  function o5() {
    return o9((e10) => e10.trim());
  }
  function o3() {
    return o9((e10) => e10.toLowerCase());
  }
  function o8() {
    return o9((e10) => e10.toUpperCase());
  }
  function ue() {
    return o9((e10) => A(e10));
  }
  function ut(e10, t10, i10) {
    return new e10({ type: "array", element: t10, ...V(i10) });
  }
  function ui(e10, t10, i10) {
    return new e10({ type: "union", options: t10, ...V(i10) });
  }
  function ur(e10, t10, i10) {
    return new e10({ type: "union", options: t10, inclusive: false, ...V(i10) });
  }
  function un(e10, t10, i10, r10) {
    return new e10({ type: "union", options: i10, discriminator: t10, ...V(r10) });
  }
  function ua(e10, t10, i10) {
    return new e10({ type: "intersection", left: t10, right: i10 });
  }
  function uo(e10, t10, i10, r10) {
    let n10 = i10 instanceof iW, a10 = n10 ? r10 : i10;
    return new e10({ type: "tuple", items: t10, rest: n10 ? i10 : null, ...V(a10) });
  }
  function uu(e10, t10, i10, r10) {
    return new e10({ type: "record", keyType: t10, valueType: i10, ...V(r10) });
  }
  function us(e10, t10, i10, r10) {
    return new e10({ type: "map", keyType: t10, valueType: i10, ...V(r10) });
  }
  function ul(e10, t10, i10) {
    return new e10({ type: "set", valueType: t10, ...V(i10) });
  }
  function ud(e10, t10, i10) {
    return new e10({ type: "enum", entries: Array.isArray(t10) ? Object.fromEntries(t10.map((e11) => [e11, e11])) : t10, ...V(i10) });
  }
  function uc(e10, t10, i10) {
    return new e10({ type: "enum", entries: t10, ...V(i10) });
  }
  function um(e10, t10, i10) {
    return new e10({ type: "literal", values: Array.isArray(t10) ? t10 : [t10], ...V(i10) });
  }
  function uf(e10, t10) {
    return new e10({ type: "file", ...V(t10) });
  }
  function up(e10, t10) {
    return new e10({ type: "transform", transform: t10 });
  }
  function uv(e10, t10) {
    return new e10({ type: "optional", innerType: t10 });
  }
  function ug(e10, t10) {
    return new e10({ type: "nullable", innerType: t10 });
  }
  function u$(e10, t10, i10) {
    return new e10({ type: "default", innerType: t10, get defaultValue() {
      return "function" == typeof i10 ? i10() : T(i10);
    } });
  }
  function uh(e10, t10, i10) {
    return new e10({ type: "nonoptional", innerType: t10, ...V(i10) });
  }
  function u_(e10, t10) {
    return new e10({ type: "success", innerType: t10 });
  }
  function uy(e10, t10, i10) {
    return new e10({ type: "catch", innerType: t10, catchValue: "function" == typeof i10 ? i10 : eP(i10) });
  }
  function ub(e10, t10, i10) {
    return new e10({ type: "pipe", in: t10, out: i10 });
  }
  function ux(e10, t10) {
    return new e10({ type: "readonly", innerType: t10 });
  }
  function uk(e10, t10, i10) {
    return new e10({ type: "template_literal", parts: t10, ...V(i10) });
  }
  function uI(e10, t10) {
    return new e10({ type: "lazy", getter: t10 });
  }
  function uw(e10, t10) {
    return new e10({ type: "promise", innerType: t10 });
  }
  function uS(e10, t10, i10) {
    let r10 = V(i10);
    return r10.abort ?? (r10.abort = true), new e10({ type: "custom", check: "custom", fn: t10, ...r10 });
  }
  function uz(e10, t10, i10) {
    return new e10({ type: "custom", check: "custom", fn: t10, ...V(i10) });
  }
  function uU(e10, t10) {
    let i10 = uO((t11) => (t11.addIssue = (e11) => {
      "string" == typeof e11 ? t11.issues.push(e$(e11, t11.value, i10._zod.def)) : (e11.fatal && (e11.continue = false), e11.code ?? (e11.code = "custom"), "input" in e11 || (e11.input = t11.value), e11.inst ?? (e11.inst = i10), e11.continue ?? (e11.continue = !i10._zod.def.abort), t11.issues.push(e$(e11)));
    }, e10(t11.value, t11)), t10);
    return i10;
  }
  function uO(e10, t10) {
    let i10 = new ih({ check: "custom", ...V(t10) });
    return i10._zod.check = e10, i10;
  }
  function uN(e10) {
    let t10 = new ih({ check: "describe" });
    return t10._zod.onattach = [(t11) => {
      let i10 = am.get(t11) ?? {};
      am.add(t11, { ...i10, description: e10 });
    }], t10._zod.check = () => {
    }, t10;
  }
  function uD(e10) {
    let t10 = new ih({ check: "meta" });
    return t10._zod.onattach = [(t11) => {
      let i10 = am.get(t11) ?? {};
      am.add(t11, { ...i10, ...e10 });
    }], t10._zod.check = () => {
    }, t10;
  }
  function uA(e10, t10) {
    let i10 = V(t10), r10 = i10.truthy ?? ["true", "1", "yes", "on", "y", "enabled"], n10 = i10.falsy ?? ["false", "0", "no", "off", "n", "disabled"];
    "sensitive" !== i10.case && (r10 = r10.map((e11) => "string" == typeof e11 ? e11.toLowerCase() : e11), n10 = n10.map((e11) => "string" == typeof e11 ? e11.toLowerCase() : e11));
    let a10 = new Set(r10), o10 = new Set(n10), u10 = e10.Codec ?? nZ, s10 = e10.Boolean ?? rE, l10 = new u10({ type: "pipe", in: new (e10.String ?? iY)({ type: "string", error: i10.error }), out: new s10({ type: "boolean", error: i10.error }), transform: (e11, t11) => {
      let r11 = e11;
      return "sensitive" !== i10.case && (r11 = r11.toLowerCase()), !!a10.has(r11) || !o10.has(r11) && (t11.issues.push({ code: "invalid_value", expected: "stringbool", values: [...a10, ...o10], input: t11.value, inst: l10, continue: false }), {});
    }, reverseTransform: (e11, t11) => true === e11 ? r10[0] || "true" : n10[0] || "false", error: i10.error });
    return l10._zod.bag.truthy = r10, l10._zod.bag.falsy = n10, l10._zod.bag.case = i10.case ?? "insensitive", l10;
  }
  function uZ(e10, t10, i10, r10 = {}) {
    let n10 = { check: "string_format", type: "string", format: t10, fn: "function" == typeof i10 ? i10 : (e11) => i10.test(e11), ...V(r10) };
    return i10 instanceof RegExp && (n10.pattern = i10), new e10(n10);
  }
  function uj(e10, ...t10) {
    for (let i10 of t10) for (let t11 of Reflect.ownKeys(i10)) Object.prototype.propertyIsEnumerable.call(i10, t11) && y(e10, t11, i10[t11]);
    return e10;
  }
  function uP(e10) {
    let t10 = e10?.target ?? "draft-2020-12";
    return "draft-4" === t10 && (t10 = "draft-04"), "draft-7" === t10 && (t10 = "draft-07"), { processors: e10.processors ?? {}, metadataRegistry: e10?.metadata ?? am, target: t10, unrepresentable: e10?.unrepresentable ?? "throw", override: e10?.override ?? (() => {
    }), io: e10?.io ?? "output", counter: 0, seen: /* @__PURE__ */ new Map(), sharedDefsExtractedFor: void 0, sharedEmitDoneFor: void 0, cycles: e10?.cycles ?? "ref", reused: e10?.reused ?? "inline", intersections: [], deferred: [], external: e10?.external ?? void 0 };
  }
  function uE(e10, t10, i10, r10, n10) {
    let a10 = "function" == typeof t10.unrepresentable ? t10.unrepresentable({ zodSchema: e10, path: r10.path, message: n10 }) : t10.unrepresentable;
    if ("any" === a10) return false;
    if (void 0 === a10 || "throw" === a10) throw Error(n10);
    return Object.assign(i10, a10), true;
  }
  function uT(e10, t10, i10 = { path: [], schemaPath: [] }) {
    var r10;
    let n10 = e10._zod.def, a10 = t10.seen.get(e10);
    if (a10) return a10.count++, i10.schemaPath.includes(e10) && (a10.cycle = i10.path), a10.schema;
    let o10 = { schema: {}, count: 1, cycle: void 0, path: i10.path };
    t10.seen.set(e10, o10), t10.sharedDefsExtractedFor = void 0, t10.sharedEmitDoneFor = void 0;
    let u10 = e10._zod.toJSONSchema?.();
    if (u10) o10.schema = u10;
    else {
      let r11 = { ...i10, schemaPath: [...i10.schemaPath, e10], path: i10.path };
      if (e10._zod.processJSONSchema) e10._zod.processJSONSchema(t10, o10.schema, r11);
      else {
        let i11 = o10.schema, a12 = t10.processors[n10.type];
        if (!a12) throw Error(`[toJSONSchema]: Non-representable type encountered: ${n10.type}`);
        a12(e10, t10, i11, r11);
      }
      let a11 = e10._zod.parent;
      a11 && (o10.ref || (o10.ref = a11), uT(a11, t10, r11), t10.seen.get(a11).isParent = true);
    }
    let s10 = t10.metadataRegistry.get(e10);
    return s10 && uj(o10.schema, s10), "input" === t10.io && (function e11(t11, i11) {
      let r11 = i11 ?? { seen: /* @__PURE__ */ new Set() };
      if (r11.seen.has(t11)) return false;
      r11.seen.add(t11);
      let n11 = t11._zod.def;
      if ("transform" === n11.type) return true;
      if ("array" === n11.type) return e11(n11.element, r11);
      if ("set" === n11.type) return e11(n11.valueType, r11);
      if ("lazy" === n11.type) return e11(n11.getter(), r11);
      if ("promise" === n11.type || "optional" === n11.type || "nonoptional" === n11.type || "nullable" === n11.type || "readonly" === n11.type || "default" === n11.type || "prefault" === n11.type || "catch" === n11.type) return e11(n11.innerType, r11);
      if ("intersection" === n11.type) return e11(n11.left, r11) || e11(n11.right, r11);
      if ("record" === n11.type || "map" === n11.type) return e11(n11.keyType, r11) || e11(n11.valueType, r11);
      if ("pipe" === n11.type) return !!t11._zod.traits.has("$ZodCodec") || e11(n11.in, r11) || e11(n11.out, r11);
      if ("object" === n11.type) {
        for (let t12 in n11.shape) if (e11(n11.shape[t12], r11)) return true;
        return false;
      }
      if ("union" === n11.type) {
        for (let t12 of n11.options) if (e11(t12, r11)) return true;
        return false;
      }
      if ("tuple" === n11.type) {
        for (let t12 of n11.items) if (e11(t12, r11)) return true;
        if (n11.rest && e11(n11.rest, r11)) return true;
      }
      return false;
    })(e10) && (delete o10.schema.examples, delete o10.schema.default), "input" === t10.io && "_prefault" in o10.schema && ((r10 = o10.schema).default ?? (r10.default = o10.schema._prefault)), delete o10.schema._prefault, t10.seen.get(e10).schema;
  }
  function uL(e10) {
    return e10.replace(/~/g, "~0").replace(/\//g, "~1");
  }
  function uC(e10, t10) {
    let i10 = e10.seen.get(t10);
    if (!i10) throw Error("Unprocessed schema. This is a bug in Zod.");
    if (e10.external && e10.sharedDefsExtractedFor === e10.external) return;
    let r10 = /* @__PURE__ */ new Map();
    for (let t11 of e10.seen.entries()) {
      let i11 = e10.metadataRegistry.get(t11[0])?.id;
      if (i11) {
        let e11 = r10.get(i11);
        if (e11 && e11 !== t11[0]) throw Error(`Duplicate schema id "${i11}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);
        r10.set(i11, t11[0]);
      }
    }
    let n10 = (t11) => {
      if (t11[1].schema.$ref) return;
      let r11 = t11[1], { ref: n11, defId: a10 } = ((t12) => {
        let r12 = "draft-2020-12" === e10.target ? "$defs" : "definitions";
        if (e10.external) {
          let i11 = e10.external.registry.get(t12[0])?.id, n13 = e10.external.uri ?? ((e11) => e11);
          if (i11) return { ref: n13(i11) };
          let a12 = t12[1].defId ?? t12[1].schema.id ?? `schema${e10.counter++}`;
          return t12[1].defId = a12, { defId: a12, ref: `${n13("__shared")}#/${r12}/${uL(a12)}` };
        }
        let n12 = `#/${r12}/`;
        if (t12[1] === i10 && !t12[1].schema.id) return { ref: "#" };
        let a11 = t12[1].schema.id ?? `__schema${e10.counter++}`;
        return { defId: a11, ref: n12 + uL(a11) };
      })(t11);
      r11.def = { ...r11.schema }, a10 && (r11.defId = a10);
      let o10 = r11.schema;
      for (let e11 in o10) delete o10[e11];
      o10.$ref = n11;
    };
    if ("throw" === e10.cycles) for (let t11 of e10.seen.entries()) {
      let e11 = t11[1];
      if (e11.cycle) throw Error(`Cycle detected: #/${e11.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`);
    }
    for (let i11 of e10.seen.entries()) {
      let r11 = i11[1];
      if (t10 === i11[0]) {
        n10(i11);
        continue;
      }
      if (e10.external) {
        let r12 = e10.external.registry.get(i11[0])?.id;
        if (t10 !== i11[0] && r12) {
          n10(i11);
          continue;
        }
      }
      if (e10.metadataRegistry.get(i11[0])?.id || r11.cycle) {
        n10(i11);
        continue;
      }
      r11.count > 1 && "ref" === e10.reused && n10(i11);
    }
    e10.external && (e10.sharedDefsExtractedFor = e10.external);
  }
  e.s(["TimePrecision", 0, ou, "_any", 0, oU, "_array", 0, ut, "_base64", 0, ot, "_base64url", 0, oi, "_bigint", 0, ob, "_boolean", 0, o_, "_catch", 0, uy, "_check", 0, uO, "_cidrv4", 0, a8, "_cidrv6", 0, oe, "_coercedBigint", 0, ox, "_coercedBoolean", 0, oy, "_coercedDate", 0, oZ, "_coercedNumber", 0, of, "_coercedString", 0, aB, "_creditCard", 0, on, "_cuid", 0, a4, "_cuid2", 0, a6, "_custom", 0, uS, "_date", 0, oA, "_default", 0, u$, "_discriminatedUnion", 0, un, "_e164", 0, or, "_email", 0, aK, "_emoji", 0, aQ, "_endsWith", 0, o4, "_enum", 0, ud, "_file", 0, uf, "_float32", 0, ov, "_float64", 0, og, "_gt", 0, oT, "_gte", 0, oL, "_guid", 0, aW, "_iban", 0, oa, "_includes", 0, oQ, "_int", 0, op, "_int32", 0, o$, "_int64", 0, ok, "_intersection", 0, ua, "_ipv4", 0, a7, "_ipv6", 0, a5, "_isoDate", 0, ol, "_isoDateTime", 0, os, "_isoDuration", 0, oc, "_isoTime", 0, od, "_jwt", 0, oo, "_ksuid", 0, a9, "_lazy", 0, uI, "_length", 0, oX, "_literal", 0, um, "_lowercase", 0, oY, "_lt", 0, oP, "_lte", 0, oE, "_mac", 0, a3, "_map", 0, us, "_max", 0, oE, "_maxLength", 0, oW, "_maxSize", 0, oV, "_mime", 0, o2, "_min", 0, oL, "_minLength", 0, oG, "_minSize", 0, oB, "_multipleOf", 0, oF, "_nan", 0, oj, "_nanoid", 0, a0, "_nativeEnum", 0, uc, "_negative", 0, oR, "_never", 0, oN, "_nonnegative", 0, oJ, "_nonoptional", 0, uh, "_nonpositive", 0, oM, "_normalize", 0, o7, "_null", 0, oz, "_nullable", 0, ug, "_number", 0, om, "_optional", 0, uv, "_overwrite", 0, o9, "_pipe", 0, ub, "_positive", 0, oC, "_promise", 0, uw, "_properties", 0, o1, "_property", 0, o6, "_readonly", 0, ux, "_record", 0, uu, "_refine", 0, uz, "_regex", 0, oq, "_set", 0, ul, "_size", 0, oK, "_slugify", 0, ue, "_startsWith", 0, o0, "_string", 0, aV, "_stringFormat", 0, uZ, "_stringbool", 0, uA, "_success", 0, u_, "_superRefine", 0, uU, "_symbol", 0, ow, "_templateLiteral", 0, uk, "_toLowerCase", 0, o3, "_toUpperCase", 0, o8, "_transform", 0, up, "_trim", 0, o5, "_tuple", 0, uo, "_uint32", 0, oh, "_uint64", 0, oI, "_ulid", 0, a1, "_undefined", 0, oS, "_union", 0, ui, "_unknown", 0, oO, "_uppercase", 0, oH, "_url", 0, aH, "_uuid", 0, aG, "_uuidv4", 0, aX, "_uuidv6", 0, aq, "_uuidv7", 0, aY, "_void", 0, oD, "_xid", 0, a2, "_xor", 0, ur, "describe", 0, uN, "meta", 0, uD], 595732), e.i(595732);
  let uR = /* @__PURE__ */ new Set(["type", "properties", "required", "additionalProperties"]), uM = ["oneOf", "anyOf"];
  function uJ(e10) {
    let t10 = e10.additionalProperties;
    return void 0 === t10 || false === t10 || "object" != typeof t10 || null === t10 ? null : Object.keys(t10).length ? t10 : null;
  }
  function uF(e10) {
    let t10 = [];
    for (let i11 of e10) {
      if ("object" != typeof i11 || "object" !== i11.type) return null;
      for (let e11 in i11) if (!uR.has(e11)) return null;
      t10.push(i11);
    }
    let i10 = {}, r10 = /* @__PURE__ */ new Set();
    for (let e11 of t10) {
      for (let r11 in e11.properties) {
        if (Object.prototype.hasOwnProperty.call(i10, r11)) continue;
        let e12 = [];
        for (let i11 of t10) {
          let t11 = i11.properties?.[r11] ?? uJ(i11);
          null != t11 && (e12.some((e13) => JSON.stringify(e13) === JSON.stringify(t11)) || e12.push(t11));
        }
        y(i10, r11, 1 === e12.length ? e12[0] : uF(e12) ?? { allOf: e12 });
      }
      for (let t11 of e11.required ?? []) r10.add(t11);
    }
    let n10 = { type: "object", properties: i10 };
    if (r10.size && (n10.required = [...r10]), t10.every((e11) => false === e11.additionalProperties)) n10.additionalProperties = false;
    else {
      let e11 = [];
      for (let i11 of t10) {
        let t11 = uJ(i11);
        t11 && !e11.some((e12) => JSON.stringify(e12) === JSON.stringify(t11)) && e11.push(t11);
      }
      1 === e11.length ? n10.additionalProperties = e11[0] : e11.length > 1 && (n10.additionalProperties = { allOf: e11 });
    }
    return n10;
  }
  function uV(e10, t10) {
    let i10 = e10.seen.get(t10);
    if (!i10) throw Error("Unprocessed schema. This is a bug in Zod.");
    let r10 = (t11) => {
      let i11 = e10.seen.get(t11);
      if (null === i11.ref) return;
      let n11 = i11.def ?? i11.schema, a11 = { ...n11 }, o11 = i11.ref;
      if (i11.ref = null, o11) {
        r10(o11);
        let i12 = e10.seen.get(o11), u11 = i12.schema;
        if (u11.$ref && ("draft-07" === e10.target || "draft-04" === e10.target || "openapi-3.0" === e10.target) ? (n11.allOf = n11.allOf ?? [], n11.allOf.push(u11)) : uj(n11, u11), uj(n11, a11), t11._zod.parent === o11) for (let e11 in n11) "$ref" !== e11 && "allOf" !== e11 && (e11 in a11 || delete n11[e11]);
        if (u11.$ref && i12.def) for (let e11 in n11) "$ref" !== e11 && "allOf" !== e11 && e11 in i12.def && JSON.stringify(n11[e11]) === JSON.stringify(i12.def[e11]) && delete n11[e11];
      }
      let u10 = t11._zod.parent;
      if (u10 && u10 !== o11) {
        r10(u10);
        let t12 = e10.seen.get(u10);
        if (t12?.schema.$ref && (n11.$ref = t12.schema.$ref, t12.def)) for (let e11 in n11) "$ref" !== e11 && "allOf" !== e11 && e11 in t12.def && JSON.stringify(n11[e11]) === JSON.stringify(t12.def[e11]) && delete n11[e11];
      }
      e10.override({ zodSchema: t11, jsonSchema: n11, path: i11.path ?? [] });
    };
    if (!e10.external || e10.sharedEmitDoneFor !== e10.external) {
      for (let t11 of [...e10.seen.entries()].reverse()) r10(t11[0]);
      if ("openapi-3.0" !== e10.target) for (let t11 of e10.seen.entries()) !(function e11(t12) {
        let i11 = t12.anyOf;
        if (!Array.isArray(i11) || 0 === i11.length || void 0 !== t12.type) return;
        let r11 = [];
        for (let t13 of i11) {
          if (!t13 || "object" != typeof t13) return;
          e11(t13);
          let i12 = Object.keys(t13);
          if (1 !== i12.length || "type" !== i12[0]) return;
          let n11 = t13.type;
          for (let e12 of Array.isArray(n11) ? n11 : [n11]) {
            if ("string" != typeof e12) return;
            r11.includes(e12) || r11.push(e12);
          }
        }
        delete t12.anyOf, t12.type = 1 === r11.length ? r11[0] : r11;
      })(t11[1].def ?? t11[1].schema);
      for (let t11 of e10.deferred) t11();
      if (e10.intersections.length) {
        let t11 = /* @__PURE__ */ new Map();
        for (let i11 of e10.seen.values()) for (let e11 of [i11.schema, i11.def]) {
          let i12 = e11?.allOf;
          if (!Array.isArray(i12)) continue;
          let r11 = t11.get(i12);
          r11 ? r11.push(e11) : t11.set(i12, [e11]);
        }
        for (let i11 of e10.intersections) for (let e11 of t11.get(i11) ?? []) !(function(e12) {
          let t12 = e12.allOf;
          if (!Array.isArray(t12) || t12.length < 2) return;
          for (let t13 of uR) if (t13 in e12) return;
          let i12 = t12.filter((e13) => uM.some((t13) => Array.isArray(e13[t13]))), r11 = null;
          if (i12.length) {
            let e13 = i12[0], n11 = uM.find((t13) => Array.isArray(e13[t13]));
            if (1 !== Object.keys(e13).length) return;
            let a11 = t12.filter((t13) => t13 !== e13), o11 = e13[n11].map((e14) => uF([...a11, e14]));
            if (o11.some((e14) => !e14)) return;
            r11 = { [n11]: o11 };
          } else r11 = uF(t12);
          r11 && (delete e12.allOf, uj(e12, r11));
        })(e11);
      }
    }
    let n10 = {};
    if ("draft-2020-12" === e10.target ? n10.$schema = "https://json-schema.org/draft/2020-12/schema" : "draft-07" === e10.target ? n10.$schema = "http://json-schema.org/draft-07/schema#" : "draft-04" === e10.target ? n10.$schema = "http://json-schema.org/draft-04/schema#" : e10.target, e10.external?.uri) {
      let i11 = e10.external.registry.get(t10)?.id;
      if (!i11) throw Error("Schema is missing an `id` property");
      n10.$id = e10.external.uri(i11);
    }
    uj(n10, i10.defId ? i10.schema : i10.def ?? i10.schema);
    let a10 = e10.metadataRegistry.get(t10)?.id;
    void 0 !== a10 && n10.id === a10 && delete n10.id;
    let o10 = e10.external?.defs ?? {};
    if (!e10.external || e10.sharedEmitDoneFor !== e10.external) for (let t11 of e10.seen.entries()) {
      let e11 = t11[1];
      e11.def && e11.defId && (e11.def.id === e11.defId && delete e11.def.id, y(o10, e11.defId, e11.def));
    }
    e10.external && (e10.sharedEmitDoneFor = e10.external), e10.external || Object.keys(o10).length > 0 && ("draft-2020-12" === e10.target ? n10.$defs = o10 : n10.definitions = o10);
    try {
      let i11 = JSON.parse(JSON.stringify(n10));
      return Object.defineProperty(i11, "~standard", { value: { ...t10["~standard"], jsonSchema: { input: uK(t10, "input", e10.processors), output: uK(t10, "output", e10.processors) } }, enumerable: false, writable: false }), i11;
    } catch (e11) {
      throw Error("Error converting schema to JSON.");
    }
  }
  let uB = (e10, t10 = {}) => (i10) => {
    let r10 = uP({ ...i10, processors: t10 });
    return uT(e10, r10), uC(r10, e10), uV(r10, e10);
  }, uK = (e10, t10, i10 = {}) => (r10) => {
    let { libraryOptions: n10, target: a10 } = r10 ?? {}, o10 = uP({ ...n10 ?? {}, target: a10, io: t10, processors: i10 });
    return uT(e10, o10), uC(o10, e10), uV(o10, e10);
  };
  e.s(["createStandardJSONSchemaMethod", 0, uK, "createToJSONSchemaMethod", 0, uB, "extractDefs", 0, uC, "finalize", 0, uV, "handleUnrepresentable", 0, uE, "initializeContext", 0, uP, "process", 0, uT, "processSchema", 0, uT], 87434), e.i(87434);
  let uW = (e10, t10, i10) => {
    (void 0 === e10[t10] || i10 > e10[t10]) && (e10[t10] = i10);
  }, uG = (e10, t10, i10) => {
    (void 0 === e10[t10] || i10 < e10[t10]) && (e10[t10] = i10);
  }, uX = (e10, t10) => {
    uW(e10, "minimum", t10), uG(e10, "maximum", t10);
  }, uq = (e10, t10) => {
    e10.multipleOf ?? (e10.multipleOf = []), e10.multipleOf.includes(t10) || e10.multipleOf.push(t10);
  }, uY = (e10, t10) => {
    e10.patterns ?? (e10.patterns = /* @__PURE__ */ new Set()), e10.patterns.add(t10);
  }, uH = (e10, t10) => {
    e10.mime = e10.mime ? e10.mime.filter((e11) => t10.includes(e11)) : [...t10];
  }, uQ = (e10, t10) => {
    e10.format = t10, t10.includes("int") && (e10.isInt = true);
  }, u0 = (e10, t10) => uW(e10, "minimum", t10.minimum), u4 = (e10, t10) => uG(e10, "maximum", t10.maximum), u6 = (e10) => (t10, i10) => {
    uQ(t10, i10.format);
    let [r10, n10] = e10[i10.format];
    uW(t10, "minimum", r10), uG(t10, "maximum", n10);
  }, u1 = { greater_than: (e10, t10) => uW(e10, t10.inclusive ? "minimum" : "exclusiveMinimum", t10.value), less_than: (e10, t10) => uG(e10, t10.inclusive ? "maximum" : "exclusiveMaximum", t10.value), multiple_of: (e10, t10) => uq(e10, t10.value), number_format: u6(G), bigint_format: u6(X), min_length: u0, max_length: u4, length_equals: (e10, t10) => uX(e10, t10.length), min_size: u0, max_size: u4, size_equals: (e10, t10) => uX(e10, t10.size), string_format: (e10, t10) => {
    uQ(e10, t10.format), t10.pattern && uY(e10, t10.pattern), ("base64" === t10.format || "base64url" === t10.format) && (e10.contentEncoding = t10.format), (t10.local || -1 === t10.precision) && (e10.laxFormat = true);
  }, mime_type: (e10, t10) => uH(e10, t10.mime) };
  function u2(e10) {
    let t10 = {}, i10 = e10._zod.def;
    for (let r11 of e10._zod.traits.has("$ZodCheck") ? [e10, ...i10.checks ?? []] : i10.checks ?? []) u1[r11._zod.def.check]?.(t10, r11._zod.def);
    let r10 = e10._zod.bag;
    for (let e11 of (void 0 !== r10.minimum && uW(t10, "minimum", r10.minimum), void 0 !== r10.exclusiveMinimum && uW(t10, "exclusiveMinimum", r10.exclusiveMinimum), void 0 !== r10.maximum && uG(t10, "maximum", r10.maximum), void 0 !== r10.exclusiveMaximum && uG(t10, "exclusiveMaximum", r10.exclusiveMaximum), void 0 !== r10.multipleOf && uq(t10, r10.multipleOf), void 0 !== r10.format && (t10.format ?? (t10.format = r10.format), r10.format.includes("int") && (t10.isInt = true)), r10.mime && uH(t10, r10.mime), r10.patterns ?? [])) uY(t10, e11);
    return t10;
  }
  let u9 = { guid: "uuid", url: "uri", datetime: "date-time", json_string: "json-string", regex: "" }, u7 = /* @__PURE__ */ new Map([[ry, tF], [rx, tV]]), u5 = (e10) => u7.get(e10) ?? e10, u3 = (e10, t10, i10, r10) => {
    i10.type = "string";
    let { minimum: n10, maximum: a10, format: o10, patterns: u10, contentEncoding: s10, laxFormat: l10 } = u2(e10);
    if ("number" == typeof n10 && (i10.minLength = n10), "number" == typeof a10 && (i10.maxLength = a10), o10 && (i10.format = u9[o10] ?? o10, "" === i10.format && delete i10.format, ("time" === o10 || l10) && delete i10.format), s10 && (i10.contentEncoding = s10), u10 && u10.size > 0) {
      let e11 = [...u10].map(u5);
      1 === e11.length ? i10.pattern = e11[0].source : e11.length > 1 && (i10.allOf = [...e11.map((e12) => ({ ..."draft-07" === t10.target || "draft-04" === t10.target || "openapi-3.0" === t10.target ? { type: "string" } : {}, pattern: e12.source }))]);
    }
  }, u8 = (e10, t10, i10, r10) => {
    let { minimum: n10, maximum: a10, multipleOf: o10, exclusiveMaximum: u10, exclusiveMinimum: s10, isInt: l10 } = u2(e10);
    i10.type = l10 ? "integer" : "number";
    let d10 = "number" == typeof s10 && s10 >= (n10 ?? -1 / 0), c10 = "number" == typeof u10 && u10 <= (a10 ?? 1 / 0), m2 = "draft-04" === t10.target || "openapi-3.0" === t10.target;
    if (d10 ? m2 ? (i10.minimum = s10, i10.exclusiveMinimum = true) : i10.exclusiveMinimum = s10 : "number" == typeof n10 && (i10.minimum = n10), c10 ? m2 ? (i10.maximum = u10, i10.exclusiveMaximum = true) : i10.exclusiveMaximum = u10 : "number" == typeof a10 && (i10.maximum = a10), o10) {
      let n11 = /* @__PURE__ */ new Set();
      for (let a12 of o10) Number.isFinite(a12) && 0 !== a12 ? n11.add(Math.abs(a12)) : uE(e10, t10, i10, r10, `A multipleOf divisor of ${a12} cannot be represented in JSON Schema`);
      let [a11, ...u11] = n11;
      void 0 !== a11 && (i10.multipleOf = a11), u11.length && (i10.allOf = [...i10.allOf ?? [], ...u11.map((e11) => ({ multipleOf: e11 }))]);
    }
  }, se = (e10, t10, i10, r10) => {
    i10.type = "boolean";
  }, st = (e10, t10, i10, r10) => {
    uE(e10, t10, i10, r10, "BigInt cannot be represented in JSON Schema");
  }, si = (e10, t10, i10, r10) => {
    uE(e10, t10, i10, r10, "Symbols cannot be represented in JSON Schema");
  }, sr = (e10, t10, i10, r10) => {
    "openapi-3.0" === t10.target ? (i10.type = "string", i10.nullable = true, i10.enum = [null]) : i10.type = "null";
  }, sn = (e10, t10, i10, r10) => {
    uE(e10, t10, i10, r10, "Undefined cannot be represented in JSON Schema");
  }, sa = (e10, t10, i10, r10) => {
    uE(e10, t10, i10, r10, "Void cannot be represented in JSON Schema");
  }, so = (e10, t10, i10, r10) => {
    i10.not = {};
  }, su = (e10, t10, i10, r10) => {
  }, ss = (e10, t10, i10, r10) => {
  }, sl = (e10, t10, i10, r10) => {
    uE(e10, t10, i10, r10, "Date cannot be represented in JSON Schema");
  }, sd = (e10, t10, i10, r10) => {
    let n10 = l(e10._zod.def.entries);
    if (0 === n10.length) {
      i10.not = {};
      return;
    }
    n10.every((e11) => "number" == typeof e11) && (i10.type = "number"), n10.every((e11) => "string" == typeof e11) && (i10.type = "string"), i10.enum = n10;
  }, sc = (e10, t10, i10, r10) => {
    let n10 = e10._zod.def;
    if (0 === n10.values.length) {
      i10.not = {};
      return;
    }
    let a10 = [];
    for (let o10 of n10.values) if (void 0 === o10) {
      if (uE(e10, t10, i10, r10, "Literal `undefined` cannot be represented in JSON Schema")) return;
    } else if ("bigint" == typeof o10) {
      if (uE(e10, t10, i10, r10, "BigInt literals cannot be represented in JSON Schema")) return;
      a10.push(Number(o10));
    } else a10.push(o10);
    if (0 === a10.length) ;
    else if (1 === a10.length) {
      let e11 = a10[0];
      i10.type = null === e11 ? "null" : typeof e11, "draft-04" === t10.target || "openapi-3.0" === t10.target ? i10.enum = [e11] : i10.const = e11;
    } else a10.every((e11) => "number" == typeof e11) && (i10.type = "number"), a10.every((e11) => "string" == typeof e11) && (i10.type = "string"), a10.every((e11) => "boolean" == typeof e11) && (i10.type = "boolean"), a10.every((e11) => null === e11) && (i10.type = "null"), i10.enum = a10;
  }, sm = (e10, t10, i10, r10) => {
    uE(e10, t10, i10, r10, "NaN cannot be represented in JSON Schema");
  }, sf = (e10, t10, i10, r10) => {
    let n10 = e10._zod.pattern;
    if (!n10) throw Error("Pattern not found in template literal");
    i10.type = "string", i10.pattern = n10.source;
  }, sp = (e10, t10, i10, r10) => {
    i10.type = "string", i10.format = "binary", i10.contentEncoding = "binary";
    let { minimum: n10, maximum: a10, mime: o10 } = u2(e10);
    void 0 !== n10 && (i10.minLength = n10), void 0 !== a10 && (i10.maxLength = a10), o10 && (0 === o10.length ? i10.not = {} : 1 === o10.length ? i10.contentMediaType = o10[0] : i10.anyOf = o10.map((e11) => ({ contentMediaType: e11 })));
  }, sv = (e10, t10, i10, r10) => {
    i10.type = "boolean";
  }, sg = (e10, t10, i10, r10) => {
    uE(e10, t10, i10, r10, "Custom types cannot be represented in JSON Schema");
  }, s$ = (e10, t10, i10, r10) => {
    uE(e10, t10, i10, r10, "Function types cannot be represented in JSON Schema");
  }, sh = (e10, t10, i10, r10) => {
    uE(e10, t10, i10, r10, "Transforms cannot be represented in JSON Schema");
  }, s_ = (e10, t10, i10, r10) => {
    uE(e10, t10, i10, r10, "Map cannot be represented in JSON Schema");
  }, sy = (e10, t10, i10, r10) => {
    uE(e10, t10, i10, r10, "Set cannot be represented in JSON Schema");
  }, sb = (e10, t10, i10, r10) => {
    let n10 = e10._zod.def, { minimum: a10, maximum: o10 } = u2(e10);
    "number" == typeof a10 && (i10.minItems = a10), "number" == typeof o10 && (i10.maxItems = o10), i10.type = "array", i10.items = uT(n10.element, t10, { ...r10, path: [...r10.path, "items"] });
  };
  function sx(e10) {
    let t10 = e10._zod.def;
    return "pipe" === t10.type && t10.in._zod.traits.has("$ZodTransform") ? sx(t10.out) : "catch" === t10.type ? sx(t10.innerType) : e10._zod.optin;
  }
  let sk = (e10, t10, i10, r10) => {
    let n10 = e10._zod.def, a10 = n10.shape;
    if (Object.getOwnPropertySymbols(a10).length && uE(e10, t10, i10, r10, "Symbol keys cannot be represented in JSON Schema")) return;
    for (let e11 in i10.type = "object", i10.properties = {}, a10) y(i10.properties, e11, uT(a10[e11], t10, { ...r10, path: [...r10.path, "properties", e11] }));
    let o10 = [];
    for (let e11 of Object.keys(a10)) {
      let i11 = n10.shape[e11];
      ("input" === t10.io ? void 0 === sx(i11) : void 0 === i11._zod.optout) && o10.push(e11);
    }
    o10.length > 0 && (i10.required = o10), n10.catchall?._zod.def.type === "never" ? i10.additionalProperties = false : n10.catchall ? n10.catchall && (i10.additionalProperties = uT(n10.catchall, t10, { ...r10, path: [...r10.path, "additionalProperties"] })) : "output" === t10.io && (i10.additionalProperties = false);
  }, sI = (e10, t10, i10, r10) => {
    let n10 = e10._zod.def, a10 = false === n10.inclusive, o10 = n10.options.map((e11, i11) => uT(e11, t10, { ...r10, path: [...r10.path, a10 ? "oneOf" : "anyOf", i11] }));
    a10 ? i10.oneOf = o10 : i10.anyOf = o10;
  }, sw = (e10, t10, i10, r10) => {
    let n10 = e10._zod.def, a10 = uT(n10.left, t10, { ...r10, path: [...r10.path, "allOf", 0] }), o10 = uT(n10.right, t10, { ...r10, path: [...r10.path, "allOf", 1] }), u10 = (e11) => "allOf" in e11 && 1 === Object.keys(e11).length, s10 = [...u10(a10) ? a10.allOf : [a10], ...u10(o10) ? o10.allOf : [o10]];
    i10.allOf = s10, t10.intersections.push(s10);
  }, sS = (e10, t10, i10, r10) => {
    let n10 = e10._zod.def;
    i10.type = "array";
    let a10 = "draft-2020-12" === t10.target ? "prefixItems" : "items", o10 = "draft-2020-12" === t10.target || "openapi-3.0" === t10.target ? "items" : "additionalItems", u10 = n10.items.map((e11, i11) => uT(e11, t10, { ...r10, path: [...r10.path, a10, i11] })), s10 = n10.rest ? uT(n10.rest, t10, { ...r10, path: [...r10.path, o10, ..."openapi-3.0" === t10.target ? [n10.items.length] : []] }) : null, l10 = n10.items.length;
    for (; l10 > 0; ) {
      let e11 = n10.items[l10 - 1];
      if (!("input" === t10.io ? void 0 !== sx(e11) : "optional" === e11._zod.optout)) break;
      l10--;
    }
    let d10 = n10.items.length, c10 = !n10.rest;
    "draft-2020-12" === t10.target ? (i10.prefixItems = u10, c10 ? i10.items = false : s10 && (i10.items = s10)) : "openapi-3.0" === t10.target ? (i10.items = { anyOf: u10 }, s10 && i10.items.anyOf.push(s10)) : (i10.items = u10, c10 ? i10.additionalItems = false : s10 && (i10.additionalItems = s10)), l10 > 0 && (i10.minItems = l10), c10 && (i10.maxItems = d10);
    let { minimum: m2, maximum: f2 } = u2(e10);
    "number" == typeof m2 && (i10.minItems = m2), "number" == typeof f2 && (i10.maxItems = f2);
  }, sz = /* @__PURE__ */ new WeakMap(), sU = (e10, t10, i10, r10) => {
    let n10 = e10._zod.def;
    i10.type = "object";
    let a10 = n10.keyType, o10 = u2(a10).patterns;
    if ("loose" === n10.mode && o10 && o10.size > 0) {
      let e11 = uT(n10.valueType, t10, { ...r10, path: [...r10.path, "patternProperties", "*"] });
      for (let t11 of (i10.patternProperties = {}, o10)) y(i10.patternProperties, u5(t11).source, e11);
    } else {
      if ("draft-07" === t10.target || "draft-2020-12" === t10.target) {
        i10.propertyNames = uT(n10.keyType, t10, { ...r10, path: [...r10.path, "propertyNames"] });
        let a11 = sz.get(t10);
        a11 || (a11 = [], sz.set(t10, a11), t10.deferred.push(() => (function(e11) {
          let t11 = /* @__PURE__ */ new Map();
          for (let i12 of e11.seen.values()) i12.def && !t11.has(i12.schema) && t11.set(i12.schema, i12);
          let i11 = /* @__PURE__ */ new Map();
          for (let r11 of sz.get(e11) ?? []) {
            let n11 = e11.seen.get(r11), a12 = (n11?.def ?? n11?.schema)?.propertyNames;
            if (!a12 || true === a12 || i11.has(a12)) continue;
            let o11 = (function e12(t12, i12, r12) {
              if (i12.$ref) {
                if (r12.has(i12)) return i12;
                r12.add(i12);
                let n13 = t12.get(i12)?.def;
                if (!n13) return i12;
                let a14 = e12(t12, n13, r12);
                return a14 === n13 ? i12 : a14;
              }
              for (let n13 of ["anyOf", "oneOf"]) {
                let a14 = i12[n13];
                if (!Array.isArray(a14)) continue;
                let o13 = a14.map((i13) => e12(t12, i13, r12));
                o13.some((e13, t13) => e13 !== a14[t13]) && (i12 = { ...i12, [n13]: o13 });
              }
              let n12 = Array.isArray(i12.type) ? i12.type : [i12.type], a13 = !n12.includes("string") && n12.some((e13) => "number" === e13 || "integer" === e13), o12 = i12.enum ?? (void 0 !== i12.const ? [i12.const] : void 0);
              if (!a13 && !o12?.some((e13) => "number" == typeof e13)) return i12;
              let { minimum: u11, maximum: s11, exclusiveMinimum: l10, exclusiveMaximum: d10, multipleOf: c10, format: m2, id: f2, ...p2 } = i12;
              return p2.enum ? p2.enum = p2.enum.map((e13) => "number" == typeof e13 ? String(e13) : e13) : "number" == typeof p2.const && (p2.const = String(p2.const)), a13 && (p2.type = "string", o12 || (p2.pattern = (n12.includes("number") ? t5 : t7).source)), p2;
            })(t11, a12, /* @__PURE__ */ new Set());
            o11 !== a12 && i11.set(a12, o11);
          }
          if (i11.size) for (let t12 of e11.seen.values()) for (let e12 of [t12.schema, t12.def]) {
            let t13 = e12 && i11.get(e12.propertyNames);
            t13 && (e12.propertyNames = t13);
          }
        })(t10))), a11.push(e10);
      }
      i10.additionalProperties = uT(n10.valueType, t10, { ...r10, path: [...r10.path, "additionalProperties"] });
    }
    let u10 = a10._zod.values, s10 = "input" === t10.io && void 0 !== sx(n10.valueType);
    if (u10 && !n10.partial && !s10) {
      let e11 = [...u10].filter((e12) => "string" == typeof e12 || "number" == typeof e12);
      e11.length > 0 && (i10.required = e11.map(String));
    }
  }, sO = (e10, t10, i10, r10) => {
    let n10 = e10._zod.def, a10 = uT(n10.innerType, t10, r10), o10 = t10.seen.get(e10);
    "openapi-3.0" === t10.target ? (o10.ref = n10.innerType, i10.nullable = true) : i10.anyOf = [a10, { type: "null" }];
  }, sN = (e10, t10, i10, r10) => {
    let n10 = e10._zod.def;
    uT(n10.innerType, t10, r10), t10.seen.get(e10).ref = n10.innerType;
  }, sD = /* @__PURE__ */ Symbol();
  function sA(e10, t10, i10, r10, n10) {
    let a10 = false, o10 = JSON.stringify(e10, (e11, t11) => "bigint" != typeof t11 ? t11 : (a10 = true, null));
    return a10 ? (uE(t10, i10, r10, n10, "BigInt defaults cannot be represented in JSON Schema"), sD) : JSON.parse(o10);
  }
  let sZ = (e10, t10, i10, r10) => {
    let n10 = e10._zod.def;
    uT(n10.innerType, t10, r10), t10.seen.get(e10).ref = n10.innerType;
    let a10 = sA(n10.defaultValue, e10, t10, i10, r10);
    a10 !== sD && (i10.default = a10);
  }, sj = (e10, t10, i10, r10) => {
    let n10 = e10._zod.def;
    if (uT(n10.innerType, t10, r10), t10.seen.get(e10).ref = n10.innerType, "input" !== t10.io) return;
    let a10 = sA(n10.defaultValue, e10, t10, i10, r10);
    a10 !== sD && (i10._prefault = a10);
  }, sP = (e10, t10, i10, r10) => {
    let n10, a10 = e10._zod.def;
    uT(a10.innerType, t10, r10), t10.seen.get(e10).ref = a10.innerType;
    try {
      n10 = a10.catchValue(void 0);
    } catch {
      uE(e10, t10, i10, r10, "Dynamic catch values are not supported in JSON Schema");
      return;
    }
    i10.default = n10;
  }, sE = (e10, t10, i10, r10) => {
    let n10 = e10._zod.def, a10 = n10.in._zod.traits.has("$ZodTransform"), o10 = "input" === t10.io ? a10 ? n10.out : n10.in : n10.out;
    uT(o10, t10, r10), t10.seen.get(e10).ref = o10;
  }, sT = (e10, t10, i10, r10) => {
    let n10 = e10._zod.def;
    uT(n10.innerType, t10, r10), t10.seen.get(e10).ref = n10.innerType, i10.readOnly = true;
  }, sL = (e10, t10, i10, r10) => {
    let n10 = e10._zod.def;
    uT(n10.innerType, t10, r10), t10.seen.get(e10).ref = n10.innerType;
  }, sC = (e10, t10, i10, r10) => {
    let n10 = e10._zod.def;
    uT(n10.innerType, t10, r10), t10.seen.get(e10).ref = n10.innerType;
  }, sR = (e10, t10, i10, r10) => {
    let n10 = e10._zod.innerType;
    uT(n10, t10, r10), t10.seen.get(e10).ref = n10;
  }, sM = { string: u3, number: u8, boolean: se, bigint: st, symbol: si, null: sr, undefined: sn, void: sa, never: so, any: su, unknown: ss, date: sl, enum: sd, literal: sc, nan: sm, template_literal: sf, file: sp, success: sv, custom: sg, function: s$, transform: sh, map: s_, set: sy, array: sb, object: sk, union: sI, intersection: sw, tuple: sS, record: sU, nullable: sO, nonoptional: sN, default: sZ, prefault: sj, catch: sP, pipe: sE, readonly: sT, promise: sL, optional: sC, lazy: sR };
  function sJ(e10, t10) {
    if ("_idmap" in e10) {
      let i11 = uP({ ...t10, processors: sM }), r10 = {};
      for (let t11 of e10._idmap.entries()) {
        let [e11, r11] = t11;
        uT(r11, i11);
      }
      let n10 = {};
      for (let a10 of (i11.external = { registry: e10, uri: t10?.uri, defs: r10 }, e10._idmap.entries())) {
        let [e11, t11] = a10;
        uC(i11, t11), y(n10, e11, uV(i11, t11));
      }
      return Object.keys(r10).length > 0 && (n10.__shared = { ["draft-2020-12" === i11.target ? "$defs" : "definitions"]: r10 }), { schemas: n10 };
    }
    let i10 = uP({ ...t10, processors: sM });
    return uT(e10, i10), uC(i10, e10), uV(i10, e10);
  }
  e.s(["E", 0, u2, "O", 0, sM, "k", 0, su, "G", 0, sb, "b", 0, st, "c", 0, se, "x", 0, sP, "t", 0, sg, "n", 0, sl, "u", 0, sZ, "R", 0, sd, "B", 0, sp, "$", 0, s$, "y", 0, sw, "i", 0, sR, "j", 0, sc, "v", 0, s_, "C", 0, sm, "o", 0, so, "l", 0, sN, "m", 0, sr, "e", 0, sO, "Y", 0, u8, "L", 0, sk, "P", 0, sC, "w", 0, sE, "r", 0, sj, "F", 0, sL, "Q", 0, sT, "d", 0, sU, "H", 0, sy, "D", 0, u3, "p", 0, sv, "q", 0, si, "J", 0, sf, "z", 0, sJ, "_", 0, sh, "N", 0, sS, "g", 0, sn, "A", 0, sI, "s", 0, ss, "I", 0, sa], 842558), e.s([], 594440);
  var sF = e.i(594440);
  e.s(["$ZodAny", 0, rJ, "$ZodArray", 0, rH, "$ZodAsyncError", 0, eM, "$ZodBase64", 0, rb, "$ZodBase64URL", 0, rI, "$ZodBigInt", 0, rT, "$ZodBigIntFormat", 0, rL, "$ZodBoolean", 0, rE, "$ZodCIDRv4", 0, rg, "$ZodCIDRv6", 0, rh, "$ZodCUID", 0, ri, "$ZodCUID2", 0, rr, "$ZodCatch", 0, nO, "$ZodCheck", 0, ih, "$ZodCheckBigIntFormat", 0, iS, "$ZodCheckEndsWith", 0, iC, "$ZodCheckGreaterThan", 0, ik, "$ZodCheckIncludes", 0, iT, "$ZodCheckLengthEquals", 0, iA, "$ZodCheckLessThan", 0, ix, "$ZodCheckLowerCase", 0, iP, "$ZodCheckMaxLength", 0, iN, "$ZodCheckMaxSize", 0, iz, "$ZodCheckMimeType", 0, iF, "$ZodCheckMinLength", 0, iD, "$ZodCheckMinSize", 0, iU, "$ZodCheckMultipleOf", 0, iI, "$ZodCheckNumberFormat", 0, iw, "$ZodCheckOverwrite", 0, iV, "$ZodCheckProperties", 0, iJ, "$ZodCheckProperty", 0, iM, "$ZodCheckRegex", 0, ij, "$ZodCheckSizeEquals", 0, iO, "$ZodCheckStartsWith", 0, iL, "$ZodCheckStringFormat", 0, iZ, "$ZodCheckUpperCase", 0, iE, "$ZodCodec", 0, nZ, "$ZodCreditCard", 0, rU, "$ZodCustom", 0, nF, "$ZodCustomStringFormat", 0, rZ, "$ZodCyclicError", 0, nB, "$ZodDate", 0, rK, "$ZodDefault", 0, nx, "$ZodDiscriminatedUnion", 0, nt, "$ZodE164", 0, rw, "$ZodEmail", 0, i4, "$ZodEmoji", 0, re, "$ZodEncodeError", 0, eJ, "$ZodEnum", 0, np, "$ZodError", 0, eX, "$ZodExactOptional", 0, ny, "$ZodFile", 0, ng, "$ZodFunction", 0, nR, "$ZodGUID", 0, iQ, "$ZodIBAN", 0, rN, "$ZodIPv4", 0, rc, "$ZodIPv6", 0, rp, "$ZodISODate", 0, rs, "$ZodISODateTime", 0, ru, "$ZodISODuration", 0, rd, "$ZodISOTime", 0, rl, "$ZodIntersection", 0, ni, "$ZodJWT", 0, rA, "$ZodKSUID", 0, ro, "$ZodLazy", 0, nJ, "$ZodLiteral", 0, nv, "$ZodMAC", 0, rv, "$ZodMap", 0, nd, "$ZodNaN", 0, nN, "$ZodNanoID", 0, rt, "$ZodNever", 0, rV, "$ZodNonOptional", 0, nw, "$ZodNull", 0, rM, "$ZodNullable", 0, nb, "$ZodNumber", 0, rj, "$ZodNumberFormat", 0, rP, "$ZodObject", 0, r1, "$ZodObjectJIT", 0, r2, "$ZodOptional", 0, n_, "$ZodPipe", 0, nD, "$ZodPrefault", 0, nI, "$ZodPreprocess", 0, nE, "$ZodPromise", 0, nM, "$ZodReadonly", 0, nT, "$ZodRealError", 0, eq, "$ZodRecord", 0, nl, "$ZodRegistry", 0, ad, "$ZodSet", 0, nm, "$ZodString", 0, iY, "$ZodStringFormat", 0, iH, "$ZodSuccess", 0, nz, "$ZodSymbol", 0, rC, "$ZodTemplateLiteral", 0, nC, "$ZodTransform", 0, n$, "$ZodTuple", 0, na, "$ZodType", 0, iW, "$ZodULID", 0, rn, "$ZodURL", 0, i8, "$ZodUUID", 0, i0, "$ZodUndefined", 0, rR, "$ZodUnion", 0, r7, "$ZodUnknown", 0, rF, "$ZodVoid", 0, rB, "$ZodXID", 0, ra, "$ZodXor", 0, r3, "$brand", 0, eR, "$constructor", 0, eC, "$input", 0, al, "$output", 0, as, "Doc", 0, iB, "INVALID", 0, af, "JSONSchema", 0, sF, "JSONSchemaGenerator", 0, class {
    get metadataRegistry() {
      return this.ctx.metadataRegistry;
    }
    get target() {
      return this.ctx.target;
    }
    get unrepresentable() {
      return this.ctx.unrepresentable;
    }
    get override() {
      return this.ctx.override;
    }
    get io() {
      return this.ctx.io;
    }
    get counter() {
      return this.ctx.counter;
    }
    set counter(e10) {
      this.ctx.counter = e10;
    }
    get seen() {
      return this.ctx.seen;
    }
    constructor(e10) {
      let t10 = e10?.target ?? "draft-2020-12";
      "draft-4" === t10 && (t10 = "draft-04"), "draft-7" === t10 && (t10 = "draft-07"), this.ctx = uP({ processors: sM, target: t10, ...e10?.metadata && { metadata: e10.metadata }, ...e10?.unrepresentable && { unrepresentable: e10.unrepresentable }, ...e10?.override && { override: e10.override }, ...e10?.io && { io: e10.io } });
    }
    process(e10, t10 = { path: [], schemaPath: [] }) {
      return uT(e10, this.ctx, t10);
    }
    emit(e10, t10) {
      t10 && (t10.cycles && (this.ctx.cycles = t10.cycles), t10.reused && (this.ctx.reused = t10.reused), t10.external && (this.ctx.external = t10.external)), this.ctx.sharedDefsExtractedFor = void 0, this.ctx.sharedEmitDoneFor = void 0, uC(this.ctx, e10);
      let { "~standard": i10, ...r10 } = uV(this.ctx, e10);
      return r10;
    }
  }, "NEVER", 0, eE, "TimePrecision", 0, ou, "URL_BAD_FORMAT", 0, 1, "URL_UNPARSEABLE", 0, 2, "ZodCompileAsyncError", 0, av, "ZodCompileUnsupportedError", 0, ag, "_any", 0, oU, "_array", 0, ut, "_base64", 0, ot, "_base64url", 0, oi, "_bigint", 0, ob, "_boolean", 0, o_, "_catch", 0, uy, "_check", 0, uO, "_cidrv4", 0, a8, "_cidrv6", 0, oe, "_coercedBigint", 0, ox, "_coercedBoolean", 0, oy, "_coercedDate", 0, oZ, "_coercedNumber", 0, of, "_coercedString", 0, aB, "_creditCard", 0, on, "_cuid", 0, a4, "_cuid2", 0, a6, "_custom", 0, uS, "_date", 0, oA, "_decode", 0, ts, "_decodeAsync", 0, tm, "_default", 0, u$, "_discriminatedUnion", 0, un, "_e164", 0, or, "_email", 0, aK, "_emoji", 0, aQ, "_encode", 0, to, "_encodeAsync", 0, td, "_endsWith", 0, o4, "_enum", 0, ud, "_file", 0, uf, "_float32", 0, ov, "_float64", 0, og, "_gt", 0, oT, "_gte", 0, oL, "_guid", 0, aW, "_iban", 0, oa, "_includes", 0, oQ, "_int", 0, op, "_int32", 0, o$, "_int64", 0, ok, "_intersection", 0, ua, "_ipv4", 0, a7, "_ipv6", 0, a5, "_isoDate", 0, ol, "_isoDateTime", 0, os, "_isoDuration", 0, oc, "_isoTime", 0, od, "_jwt", 0, oo, "_ksuid", 0, a9, "_lazy", 0, uI, "_length", 0, oX, "_literal", 0, um, "_lowercase", 0, oY, "_lt", 0, oP, "_lte", 0, oE, "_mac", 0, a3, "_map", 0, us, "_max", 0, oE, "_maxLength", 0, oW, "_maxSize", 0, oV, "_mime", 0, o2, "_min", 0, oL, "_minLength", 0, oG, "_minSize", 0, oB, "_multipleOf", 0, oF, "_nan", 0, oj, "_nanoid", 0, a0, "_nativeEnum", 0, uc, "_negative", 0, oR, "_never", 0, oN, "_nonnegative", 0, oJ, "_nonoptional", 0, uh, "_nonpositive", 0, oM, "_normalize", 0, o7, "_null", 0, oz, "_nullable", 0, ug, "_number", 0, om, "_optional", 0, uv, "_overwrite", 0, o9, "_parse", 0, e1, "_parseAsync", 0, e9, "_pipe", 0, ub, "_positive", 0, oC, "_promise", 0, uw, "_properties", 0, o1, "_property", 0, o6, "_readonly", 0, ux, "_record", 0, uu, "_refine", 0, uz, "_regex", 0, oq, "_safeDecode", 0, tg, "_safeDecodeAsync", 0, ty, "_safeEncode", 0, tp, "_safeEncodeAsync", 0, th, "_safeParse", 0, e5, "_safeParseAsync", 0, te, "_set", 0, ul, "_size", 0, oK, "_slugify", 0, ue, "_startsWith", 0, o0, "_string", 0, aV, "_stringFormat", 0, uZ, "_stringbool", 0, uA, "_success", 0, u_, "_superRefine", 0, uU, "_symbol", 0, ow, "_templateLiteral", 0, uk, "_toLowerCase", 0, o3, "_toUpperCase", 0, o8, "_transform", 0, up, "_trim", 0, o5, "_tuple", 0, uo, "_uint32", 0, oh, "_uint64", 0, oI, "_ulid", 0, a1, "_undefined", 0, oS, "_union", 0, ui, "_unknown", 0, oO, "_uppercase", 0, oH, "_url", 0, aH, "_uuid", 0, aG, "_uuidv4", 0, aX, "_uuidv6", 0, aq, "_uuidv7", 0, aY, "_void", 0, oD, "_xid", 0, a2, "_xor", 0, ur, "base64Charset", 0, ry, "base64urlCharset", 0, rx, "canParseURL", 0, i6, "clone", 0, F, "compile", 0, a$, "compileFn", 0, a_, "config", 0, eV, "createStandardJSONSchemaMethod", 0, uK, "createToJSONSchemaMethod", 0, uB, "decode", 0, tl, "decodeAsync", 0, tf, "describe", 0, uN, "encode", 0, tu, "encodeAsync", 0, tc, "extractDefs", 0, uC, "finalize", 0, uV, "flattenError", 0, eY, "formatError", 0, eH, "getDiscriminatedOption", 0, r8, "globalConfig", 0, eF, "globalRegistry", 0, am, "handleUnrepresentable", 0, uE, "initializeContext", 0, uP, "isBackEdge", 0, n6, "isRecursiveSchema", 0, nH, "isValidBase64", 0, r_, "isValidBase64URL", 0, rk, "isValidCIDRv6", 0, r$, "isValidCreditCard", 0, rz, "isValidIBAN", 0, rO, "isValidIPv6", 0, rf, "isValidJWT", 0, rD, "locales", 0, au, "memoizer", 0, n4, "mergeValues", 0, nr, "meta", 0, uD, "parse", 0, e2, "parseAsync", 0, e7, "parseURLObject", 0, i2, "prettifyError", 0, e4, "process", 0, uT, "processSchema", 0, uT, "regexes", 0, n5, "registry", 0, ac, "safeDecode", 0, t$, "safeDecodeAsync", 0, tb, "safeEncode", 0, tv, "safeEncodeAsync", 0, t_, "safeParse", 0, e3, "safeParseAsync", 0, tt, "standardProps", 0, iq, "stripTabAndNewline", 0, i7, "toDotPath", 0, e0, "toJSONSchema", 0, sJ, "toZod", 0, a, "treeifyError", 0, eQ, "urlHostnameOk", 0, i5, "urlProtocolOk", 0, i3, "util", 0, n7, "validate", 0, tn, "validateAsync", 0, ta, "validateURL", 0, i1, "version", 0, iK, "withParser", 0, ah], 755766);
  var sV = e.i(755766), sB = n5, sK = n7;
  let sW = new WeakSet([Object.prototype, Error.prototype]);
  function sG(e10, t10, i10) {
    Object.defineProperty(e10, t10, { configurable: true, enumerable: false, get() {
      let e11 = i10(this);
      return Object.defineProperty(this, t10, { value: e11, configurable: true, writable: true }), e11;
    }, set(e11) {
      Object.defineProperty(this, t10, { value: e11, configurable: true, writable: true });
    } });
  }
  let sX = (e10, t10) => {
    eX.init(e10, t10), e10.name = "ZodError";
    let i10 = Object.getPrototypeOf(e10);
    sW.has(i10) || (sW.add(i10), sG(i10, "format", (e11) => (t11) => eH(e11, t11)), sG(i10, "flatten", (e11) => (t11) => eY(e11, t11)), sG(i10, "addIssue", (e11) => (t11) => {
      e11.issues.push(t11), e11.message = JSON.stringify(e11.issues, c, 2);
    }), sG(i10, "addIssues", (e11) => (t11) => {
      e11.issues.push(...t11), e11.message = JSON.stringify(e11.issues, c, 2);
    }), Object.defineProperty(i10, "isEmpty", { configurable: true, enumerable: false, get() {
      return 0 === this.issues.length;
    } }));
  }, sq = eC("ZodError", sX), sY = eC("ZodError", sX, void 0, { Parent: Error });
  e.s(["ZodError", 0, sq, "ZodRealError", 0, sY], 854264);
  let sH = e1(sY), sQ = e9(sY), s0 = e5(sY), s4 = te(sY), s6 = to(sY), s1 = ts(sY), s2 = td(sY), s9 = tm(sY), s7 = tp(sY), s5 = tg(sY), s3 = th(sY), s8 = ty(sY);
  function le() {
    eF.memoizer || eV({ memoizer: n4() });
  }
  e.s(["G", 0, s1, "a", 0, s9, "q", 0, s6, "W", 0, s2, "x", 0, sH, "s", 0, sQ, "$", 0, s5, "X", 0, s8, "f", 0, s7, "j", 0, s3, "p", 0, s0, "l", 0, s4], 142328);
  let lt = eC("ZodType", (e10, t10) => (eF.localeError || eV(n8()), iW.init(e10, t10), e10.def = t10, e10.type = t10.type, e10), { check(...e10) {
    let t10 = this.def;
    return this.clone(n7.mergeDefs(t10, { checks: [...t10.checks ?? [], ...e10.map((e11) => "function" == typeof e11 ? { _zod: { check: e11, def: { check: "custom" }, onattach: [] } } : e11)] }), { parent: true });
  }, with(...e10) {
    return this.check(...e10);
  }, clone(e10, t10) {
    return F(this, e10, t10);
  }, brand() {
    return this;
  }, register(e10, t10) {
    return e10.add(this, t10), this;
  }, refine(e10, t10) {
    return this.check(cR(e10, t10));
  }, superRefine(e10, t10) {
    return this.check(cM(e10, t10));
  }, overwrite(e10) {
    return this.check(o9(e10));
  }, optional() {
    return cr(this);
  }, exactOptional() {
    return ca(this);
  }, nullable() {
    return cu(this);
  }, nullish() {
    return cr(cu(this));
  }, nonoptional(e10) {
    return cp(this, e10);
  }, array() {
    return dZ(this);
  }, or(e10) {
    return dR([this, e10]);
  }, and(e10) {
    return dK(this, e10);
  }, transform(e10) {
    return cx(this, ct(e10));
  }, default(e10) {
    return cd(this, e10);
  }, prefault(e10) {
    return cm(this, e10);
  }, catch(e10) {
    return ch(this, e10);
  }, pipe(e10) {
    return cx(this, e10);
  }, readonly() {
    return cU(this);
  }, describe(e10) {
    let t10 = this.clone();
    return am.add(t10, { description: e10 }), t10;
  }, meta(...e10) {
    if (0 === e10.length) return am.get(this);
    let t10 = this.clone();
    return am.add(t10, e10[0]), t10;
  }, isOptional() {
    return this.safeParse(void 0).success;
  }, isNullable() {
    return this.safeParse(null).success;
  }, apply(e10, ...t10) {
    return 0 === t10.length ? e10(this) : e10(this, ...t10);
  }, get "~standard"() {
    return n7.hide(this, "~standard", { ...iq(this), jsonSchema: { input: uK(this, "input"), output: uK(this, "output") } });
  }, set "~standard"(e10) {
    n7.own(this, "~standard", e10);
  }, parse: function e10(t10, i10) {
    return sH(this, t10, i10, { callee: e10 });
  }, parseAsync: async function e10(t10, i10) {
    return await sQ(this, t10, i10, { callee: e10 });
  }, safeParse(e10, t10) {
    return s0(this, e10, t10);
  }, async safeParseAsync(e10, t10) {
    return s4(this, e10, t10);
  }, get spa() {
    return this?.safeParseAsync;
  }, set spa(e10) {
    n7.own(this, "spa", e10);
  }, validate(e10, t10) {
    return tn(this, e10, t10);
  }, validateAsync(e10, t10) {
    return ta(this, e10, t10);
  }, encode: function e10(t10, i10) {
    return s6(this, t10, i10, { callee: e10 });
  }, decode: function e10(t10, i10) {
    return s1(this, t10, i10, { callee: e10 });
  }, encodeAsync: async function e10(t10, i10) {
    return await s2(this, t10, i10, { callee: e10 });
  }, decodeAsync: async function e10(t10, i10) {
    return await s9(this, t10, i10, { callee: e10 });
  }, safeEncode(e10, t10) {
    return s7(this, e10, t10);
  }, safeDecode(e10, t10) {
    return s5(this, e10, t10);
  }, async safeEncodeAsync(e10, t10) {
    return s3(this, e10, t10);
  }, async safeDecodeAsync(e10, t10) {
    return s8(this, e10, t10);
  }, toJSONSchema(e10) {
    return uB(this, {})(e10);
  }, get description() {
    return am.get(this)?.description;
  }, get _def() {
    return this._zod.def;
  } }), li = eC("_ZodString", (e10, t10) => {
    iY.init(e10, t10), lt.init(e10, t10), e10._zod.processJSONSchema = (t11, i10, r10) => u3(e10, t11, i10, r10);
  }, n7.derived({ format: (e10) => u2(e10).format ?? null, minLength: (e10) => u2(e10).minimum ?? null, maxLength: (e10) => u2(e10).maximum ?? null }, { regex(...e10) {
    return this.check(oq(...e10));
  }, includes(...e10) {
    return this.check(oQ(...e10));
  }, startsWith(...e10) {
    return this.check(o0(...e10));
  }, endsWith(...e10) {
    return this.check(o4(...e10));
  }, min(...e10) {
    return this.check(oG(...e10));
  }, max(...e10) {
    return this.check(oW(...e10));
  }, length(...e10) {
    return this.check(oX(...e10));
  }, nonempty(...e10) {
    return this.check(oG(1, ...e10));
  }, lowercase(e10) {
    return this.check(oY(e10));
  }, uppercase(e10) {
    return this.check(oH(e10));
  }, trim() {
    return this.check(o5());
  }, normalize(...e10) {
    return this.check(o7(...e10));
  }, toLowerCase() {
    return this.check(o3());
  }, toUpperCase() {
    return this.check(o8());
  }, slugify() {
    return this.check(ue());
  } })), lr = eC("ZodString", (e10, t10) => {
    iY.init(e10, t10), li.init(e10, t10);
  }, { email(e10) {
    return this.check(aK(ld, e10));
  }, url(e10) {
    return this.check(aH(l_, e10));
  }, jwt(e10) {
    return this.check(oo(l6, e10));
  }, emoji(e10) {
    return this.check(aQ(lx, e10));
  }, guid(e10) {
    return this.check(aW(lm, e10));
  }, uuid(e10) {
    return this.check(aG(lp, e10));
  }, uuidv4(e10) {
    return this.check(aX(lp, e10));
  }, uuidv6(e10) {
    return this.check(aq(lp, e10));
  }, uuidv7(e10) {
    return this.check(aY(lp, e10));
  }, nanoid(e10) {
    return this.check(a0(lI, e10));
  }, cuid(e10) {
    return this.check(a4(lS, e10));
  }, cuid2(e10) {
    return this.check(a6(lU, e10));
  }, ulid(e10) {
    return this.check(a1(lN, e10));
  }, base64(e10) {
    return this.check(ot(lK, e10));
  }, base64url(e10) {
    return this.check(oi(lG, e10));
  }, xid(e10) {
    return this.check(a2(lA, e10));
  }, ksuid(e10) {
    return this.check(a9(lj, e10));
  }, ipv4(e10) {
    return this.check(a7(lE, e10));
  }, ipv6(e10) {
    return this.check(a5(lR, e10));
  }, cidrv4(e10) {
    return this.check(a8(lJ, e10));
  }, cidrv6(e10) {
    return this.check(oe(lV, e10));
  }, e164(e10) {
    return this.check(or(lq, e10));
  }, datetime(e10) {
    return this.check(os(lo, e10));
  }, date(e10) {
    return this.check(ol(lu, e10));
  }, time(e10) {
    return this.check(od(ls, e10));
  }, duration(e10) {
    return this.check(oc(ll, e10));
  } });
  function ln(e10) {
    return aV(lr, e10);
  }
  let la = eC("ZodStringFormat", (e10, t10) => {
    iH.init(e10, t10), li.init(e10, t10);
  }), lo = eC("ZodISODateTime", (e10, t10) => {
    ru.init(e10, t10), la.init(e10, t10);
  }), lu = eC("ZodISODate", (e10, t10) => {
    rs.init(e10, t10), la.init(e10, t10);
  }), ls = eC("ZodISOTime", (e10, t10) => {
    rl.init(e10, t10), la.init(e10, t10);
  }), ll = eC("ZodISODuration", (e10, t10) => {
    rd.init(e10, t10), la.init(e10, t10);
  }), ld = eC("ZodEmail", (e10, t10) => {
    i4.init(e10, t10), la.init(e10, t10);
  });
  function lc(e10) {
    return aK(ld, e10);
  }
  let lm = eC("ZodGUID", (e10, t10) => {
    iQ.init(e10, t10), la.init(e10, t10);
  });
  function lf(e10) {
    return aW(lm, e10);
  }
  let lp = eC("ZodUUID", (e10, t10) => {
    i0.init(e10, t10), la.init(e10, t10);
  });
  function lv(e10) {
    return aG(lp, e10);
  }
  function lg(e10) {
    return aX(lp, e10);
  }
  function l$(e10) {
    return aq(lp, e10);
  }
  function lh(e10) {
    return aY(lp, e10);
  }
  let l_ = eC("ZodURL", (e10, t10) => {
    i8.init(e10, t10), la.init(e10, t10);
  });
  function ly(e10) {
    return aH(l_, e10);
  }
  function lb(e10) {
    return aH(l_, { protocol: tW, hostname: tK, ...n7.normalizeParams(e10) });
  }
  let lx = eC("ZodEmoji", (e10, t10) => {
    re.init(e10, t10), la.init(e10, t10);
  });
  function lk(e10) {
    return aQ(lx, e10);
  }
  let lI = eC("ZodNanoID", (e10, t10) => {
    rt.init(e10, t10), la.init(e10, t10);
  });
  function lw(e10) {
    return a0(lI, e10);
  }
  let lS = eC("ZodCUID", (e10, t10) => {
    ri.init(e10, t10), la.init(e10, t10);
  });
  function lz(e10) {
    return a4(lS, e10);
  }
  let lU = eC("ZodCUID2", (e10, t10) => {
    rr.init(e10, t10), la.init(e10, t10);
  });
  function lO(e10) {
    return a6(lU, e10);
  }
  let lN = eC("ZodULID", (e10, t10) => {
    rn.init(e10, t10), la.init(e10, t10);
  });
  function lD(e10) {
    return a1(lN, e10);
  }
  let lA = eC("ZodXID", (e10, t10) => {
    ra.init(e10, t10), la.init(e10, t10);
  });
  function lZ(e10) {
    return a2(lA, e10);
  }
  let lj = eC("ZodKSUID", (e10, t10) => {
    ro.init(e10, t10), la.init(e10, t10);
  });
  function lP(e10) {
    return a9(lj, e10);
  }
  let lE = eC("ZodIPv4", (e10, t10) => {
    rc.init(e10, t10), la.init(e10, t10);
  });
  function lT(e10) {
    return a7(lE, e10);
  }
  let lL = eC("ZodMAC", (e10, t10) => {
    rv.init(e10, t10), la.init(e10, t10);
  });
  function lC(e10) {
    return a3(lL, e10);
  }
  let lR = eC("ZodIPv6", (e10, t10) => {
    rp.init(e10, t10), la.init(e10, t10);
  });
  function lM(e10) {
    return a5(lR, e10);
  }
  let lJ = eC("ZodCIDRv4", (e10, t10) => {
    rg.init(e10, t10), la.init(e10, t10);
  });
  function lF(e10) {
    return a8(lJ, e10);
  }
  let lV = eC("ZodCIDRv6", (e10, t10) => {
    rh.init(e10, t10), la.init(e10, t10);
  });
  function lB(e10) {
    return oe(lV, e10);
  }
  let lK = eC("ZodBase64", (e10, t10) => {
    rb.init(e10, t10), la.init(e10, t10);
  });
  function lW(e10) {
    return ot(lK, e10);
  }
  let lG = eC("ZodBase64URL", (e10, t10) => {
    rI.init(e10, t10), la.init(e10, t10);
  });
  function lX(e10) {
    return oi(lG, e10);
  }
  let lq = eC("ZodE164", (e10, t10) => {
    rw.init(e10, t10), la.init(e10, t10);
  });
  function lY(e10) {
    return or(lq, e10);
  }
  let lH = eC("ZodCreditCard", (e10, t10) => {
    rU.init(e10, t10), la.init(e10, t10);
  });
  function lQ(e10) {
    return on(lH, e10);
  }
  let l0 = eC("ZodIBAN", (e10, t10) => {
    rN.init(e10, t10), la.init(e10, t10);
  });
  function l4(e10) {
    return oa(l0, e10);
  }
  let l6 = eC("ZodJWT", (e10, t10) => {
    rA.init(e10, t10), la.init(e10, t10);
  });
  function l1(e10) {
    return oo(l6, e10);
  }
  let l2 = eC("ZodCustomStringFormat", (e10, t10) => {
    rZ.init(e10, t10), la.init(e10, t10);
  });
  function l9(e10, t10, i10 = {}) {
    return uZ(l2, e10, t10, i10);
  }
  function l7(e10) {
    return uZ(l2, "hostname", tB, e10);
  }
  function l5(e10) {
    return uZ(l2, "hex", ir, e10);
  }
  function l3(e10) {
    return uZ(l2, "currency_code", tq, e10);
  }
  function l8(e10, t10) {
    let i10 = t10?.enc ?? "hex", r10 = `${e10}_${i10}`, n10 = sB[r10];
    if (!n10) throw Error(`Unrecognized hash format: ${r10}`);
    return uZ(l2, r10, n10, t10);
  }
  let de = eC("ZodNumber", (e10, t10) => {
    rj.init(e10, t10), lt.init(e10, t10), e10._zod.processJSONSchema = (t11, i10, r10) => u8(e10, t11, i10, r10), e10.isFinite = true;
  }, n7.derived({ minValue: (e10) => {
    let { minimum: t10, exclusiveMinimum: i10 } = u2(e10);
    return Math.max(t10 ?? -1 / 0, i10 ?? -1 / 0);
  }, maxValue: (e10) => {
    let { maximum: t10, exclusiveMaximum: i10 } = u2(e10);
    return Math.min(t10 ?? 1 / 0, i10 ?? 1 / 0);
  }, isInt: (e10) => {
    let { isInt: t10, multipleOf: i10 } = u2(e10);
    return !!t10 || !!i10?.some(Number.isSafeInteger);
  }, format: (e10) => u2(e10).format ?? null }, { gt(e10, t10) {
    return this.check(oT(e10, t10));
  }, gte(e10, t10) {
    return this.check(oL(e10, t10));
  }, min(e10, t10) {
    return this.check(oL(e10, t10));
  }, lt(e10, t10) {
    return this.check(oP(e10, t10));
  }, lte(e10, t10) {
    return this.check(oE(e10, t10));
  }, max(e10, t10) {
    return this.check(oE(e10, t10));
  }, int(e10) {
    return this.check(dr(e10));
  }, safe(e10) {
    return this.check(dr(e10));
  }, positive(e10) {
    return this.check(oT(0, e10));
  }, nonnegative(e10) {
    return this.check(oL(0, e10));
  }, negative(e10) {
    return this.check(oP(0, e10));
  }, nonpositive(e10) {
    return this.check(oE(0, e10));
  }, multipleOf(e10, t10) {
    return this.check(oF(e10, t10));
  }, step(e10, t10) {
    return this.check(oF(e10, t10));
  }, finite() {
    return this;
  } }));
  function dt(e10) {
    return om(de, e10);
  }
  let di = eC("ZodNumberFormat", (e10, t10) => {
    rP.init(e10, t10), de.init(e10, t10);
  });
  function dr(e10) {
    return op(di, e10);
  }
  function dn(e10) {
    return ov(di, e10);
  }
  function da(e10) {
    return og(di, e10);
  }
  function du(e10) {
    return o$(di, e10);
  }
  function ds(e10) {
    return oh(di, e10);
  }
  let dl = eC("ZodBoolean", (e10, t10) => {
    rE.init(e10, t10), lt.init(e10, t10), e10._zod.processJSONSchema = (t11, i10, r10) => se(e10, t11, i10, r10);
  });
  function dd(e10) {
    return o_(dl, e10);
  }
  let dc = eC("ZodBigInt", (e10, t10) => {
    rT.init(e10, t10), lt.init(e10, t10), e10._zod.processJSONSchema = (t11, i10, r10) => st(e10, t11, i10, r10);
  }, n7.derived({ minValue: (e10) => u2(e10).minimum ?? null, maxValue: (e10) => u2(e10).maximum ?? null, format: (e10) => u2(e10).format ?? null }, { gte(e10, t10) {
    return this.check(oL(e10, t10));
  }, min(e10, t10) {
    return this.check(oL(e10, t10));
  }, gt(e10, t10) {
    return this.check(oT(e10, t10));
  }, lt(e10, t10) {
    return this.check(oP(e10, t10));
  }, lte(e10, t10) {
    return this.check(oE(e10, t10));
  }, max(e10, t10) {
    return this.check(oE(e10, t10));
  }, positive(e10) {
    return this.check(oT(BigInt(0), e10));
  }, negative(e10) {
    return this.check(oP(BigInt(0), e10));
  }, nonpositive(e10) {
    return this.check(oE(BigInt(0), e10));
  }, nonnegative(e10) {
    return this.check(oL(BigInt(0), e10));
  }, multipleOf(e10, t10) {
    return this.check(oF(e10, t10));
  } }));
  function dm(e10) {
    return ob(dc, e10);
  }
  let df = eC("ZodBigIntFormat", (e10, t10) => {
    rL.init(e10, t10), dc.init(e10, t10);
  });
  function dp(e10) {
    return ok(df, e10);
  }
  function dv(e10) {
    return oI(df, e10);
  }
  let dg = eC("ZodSymbol", (e10, t10) => {
    rC.init(e10, t10), lt.init(e10, t10), e10._zod.processJSONSchema = (t11, i10, r10) => si(e10, t11, i10, r10);
  });
  function d$(e10) {
    return ow(dg, e10);
  }
  let dh = eC("ZodUndefined", (e10, t10) => {
    rR.init(e10, t10), lt.init(e10, t10), e10._zod.processJSONSchema = (t11, i10, r10) => sn(e10, t11, i10, r10);
  });
  function d_(e10) {
    return oS(dh, e10);
  }
  let dy = eC("ZodNull", (e10, t10) => {
    rM.init(e10, t10), lt.init(e10, t10), e10._zod.processJSONSchema = (t11, i10, r10) => sr(e10, t11, i10, r10);
  });
  function db(e10) {
    return oz(dy, e10);
  }
  let dx = eC("ZodAny", (e10, t10) => {
    rJ.init(e10, t10), lt.init(e10, t10), e10._zod.processJSONSchema = (t11, i10, r10) => su(e10, t11, i10, r10);
  });
  function dk() {
    return oU(dx);
  }
  let dI = eC("ZodUnknown", (e10, t10) => {
    rF.init(e10, t10), lt.init(e10, t10), e10._zod.processJSONSchema = (t11, i10, r10) => ss(e10, t11, i10, r10);
  });
  function dw() {
    return oO(dI);
  }
  let dS = eC("ZodNever", (e10, t10) => {
    rV.init(e10, t10), lt.init(e10, t10), e10._zod.processJSONSchema = (t11, i10, r10) => so(e10, t11, i10, r10);
  });
  function dz(e10) {
    return oN(dS, e10);
  }
  let dU = eC("ZodVoid", (e10, t10) => {
    rB.init(e10, t10), lt.init(e10, t10), e10._zod.processJSONSchema = (t11, i10, r10) => sa(e10, t11, i10, r10);
  });
  function dO(e10) {
    return oD(dU, e10);
  }
  let dN = eC("ZodDate", (e10, t10) => {
    rK.init(e10, t10), lt.init(e10, t10), e10._zod.processJSONSchema = (t11, i10, r10) => sl(e10, t11, i10, r10), e10.min = (t11, i10) => e10.check(oL(t11, i10)), e10.max = (t11, i10) => e10.check(oE(t11, i10));
  }, n7.derived({ minDate: (e10) => {
    let { minimum: t10 } = u2(e10);
    return t10 ? new Date(t10) : null;
  }, maxDate: (e10) => {
    let { maximum: t10 } = u2(e10);
    return t10 ? new Date(t10) : null;
  } }, {}));
  function dD(e10) {
    return oA(dN, e10);
  }
  let dA = eC("ZodArray", (e10, t10) => {
    le(), rH.init(e10, t10), lt.init(e10, t10), e10._zod.processJSONSchema = (t11, i10, r10) => sb(e10, t11, i10, r10), e10.element = t10.element;
  }, { min(e10, t10) {
    return this.check(oG(e10, t10));
  }, nonempty(e10) {
    return this.check(oG(1, e10));
  }, max(e10, t10) {
    return this.check(oW(e10, t10));
  }, length(e10, t10) {
    return this.check(oX(e10, t10));
  }, unwrap() {
    return this.element;
  } });
  function dZ(e10, t10) {
    return ut(dA, e10, t10);
  }
  function dj(e10) {
    return d2(Object.keys(e10._zod.def.shape));
  }
  let dP = eC("ZodObject", (e10, t10) => {
    le(), r2.init(e10, t10), lt.init(e10, t10), e10._zod.processJSONSchema = (t11, i10, r10) => sk(e10, t11, i10, r10), n7.installLazyProp(e10, "shape", (e11) => e11._zod.def.shape, false);
  }, { keyof() {
    return d2(Object.keys(this._zod.def.shape));
  }, catchall(e10) {
    return this.clone(n7.mergeDefs(this._zod.def, { catchall: e10 }));
  }, passthrough() {
    return this.clone(n7.mergeDefs(this._zod.def, { catchall: dw() }));
  }, loose() {
    return this.clone(n7.mergeDefs(this._zod.def, { catchall: dw() }));
  }, strict() {
    return this.clone(n7.mergeDefs(this._zod.def, { catchall: dz() }));
  }, strip() {
    return this.clone(n7.mergeDefs(this._zod.def, { catchall: void 0 }));
  }, extend(e10) {
    return n7.extend(this, e10);
  }, safeExtend(e10) {
    return n7.safeExtend(this, e10);
  }, merge(e10) {
    return n7.merge(this, e10);
  }, pick(e10) {
    return n7.pick(this, e10);
  }, omit(e10) {
    return n7.omit(this, e10);
  }, partial(...e10) {
    return n7.partial(ci, this, e10[0]);
  }, exactPartial(...e10) {
    return n7.partial(cn, this, e10[0], "exactPartial");
  }, required(...e10) {
    return n7.required(cf, this, e10[0]);
  } });
  function dE(e10, t10) {
    return new dP({ type: "object", shape: e10 ?? {}, ...n7.normalizeParams(t10) });
  }
  function dT(e10, t10) {
    return new dP({ type: "object", shape: e10, catchall: dz(), ...n7.normalizeParams(t10) });
  }
  function dL(e10, t10) {
    return new dP({ type: "object", shape: e10, catchall: dw(), ...n7.normalizeParams(t10) });
  }
  let dC = eC("ZodUnion", (e10, t10) => {
    r7.init(e10, t10), lt.init(e10, t10), e10._zod.processJSONSchema = (t11, i10, r10) => sI(e10, t11, i10, r10), e10.options = t10.options;
  });
  function dR(e10, t10) {
    return new dC({ type: "union", options: e10, ...n7.normalizeParams(t10) });
  }
  let dM = eC("ZodXor", (e10, t10) => {
    dC.init(e10, t10), r3.init(e10, t10), e10._zod.processJSONSchema = (t11, i10, r10) => sI(e10, t11, i10, r10), e10.options = t10.options;
  });
  function dJ(e10, t10) {
    return new dM({ type: "union", options: e10, inclusive: false, ...n7.normalizeParams(t10) });
  }
  let dF = eC("ZodDiscriminatedUnion", (e10, t10) => {
    dC.init(e10, t10), nt.init(e10, t10);
  });
  function dV(e10, t10, i10) {
    return new dF({ type: "union", options: t10, discriminator: e10, ...n7.normalizeParams(i10) });
  }
  let dB = eC("ZodIntersection", (e10, t10) => {
    ni.init(e10, t10), lt.init(e10, t10), e10._zod.processJSONSchema = (t11, i10, r10) => sw(e10, t11, i10, r10);
  });
  function dK(e10, t10) {
    return new dB({ type: "intersection", left: e10, right: t10 });
  }
  let dW = eC("ZodTuple", (e10, t10) => {
    le(), na.init(e10, t10), lt.init(e10, t10), e10._zod.processJSONSchema = (t11, i10, r10) => sS(e10, t11, i10, r10);
  }, { rest(e10) {
    return this.clone({ ...this._zod.def, rest: e10 });
  }, partial() {
    let e10 = this._zod.def;
    if (e10.checks?.length) throw Error(".partial() cannot be used on tuple schemas containing refinements");
    return this.clone({ ...e10, items: e10.items.map((e11) => new ci({ type: "optional", innerType: e11 })) });
  } });
  function dG(e10, t10, i10) {
    let r10 = t10 instanceof iW, n10 = r10 ? i10 : t10;
    return new dW({ type: "tuple", items: e10, rest: r10 ? t10 : null, ...n7.normalizeParams(n10) });
  }
  let dX = eC("ZodRecord", (e10, t10) => {
    le(), nl.init(e10, t10), lt.init(e10, t10), e10._zod.processJSONSchema = (t11, i10, r10) => sU(e10, t11, i10, r10), e10.keyType = t10.keyType, e10.valueType = t10.valueType;
  });
  function dq(e10, t10, i10) {
    return new dX(t10 && t10._zod ? { type: "record", keyType: e10, valueType: t10, ...n7.normalizeParams(i10) } : { type: "record", keyType: ln(), valueType: e10, ...n7.normalizeParams(t10) });
  }
  function dY(e10, t10, i10) {
    return new dX({ type: "record", keyType: e10, valueType: t10, ...n7.normalizeParams(i10), partial: true });
  }
  function dH(e10, t10, i10) {
    return new dX({ type: "record", keyType: e10, valueType: t10, mode: "loose", ...n7.normalizeParams(i10) });
  }
  let dQ = eC("ZodMap", (e10, t10) => {
    le(), nd.init(e10, t10), lt.init(e10, t10), e10._zod.processJSONSchema = (t11, i10, r10) => s_(e10, t11, i10, r10), e10.keyType = t10.keyType, e10.valueType = t10.valueType, e10.min = (...t11) => e10.check(oB(...t11)), e10.nonempty = (t11) => e10.check(oB(1, t11)), e10.max = (...t11) => e10.check(oV(...t11)), e10.size = (...t11) => e10.check(oK(...t11));
  });
  function d0(e10, t10, i10) {
    return new dQ({ type: "map", keyType: e10, valueType: t10, ...n7.normalizeParams(i10) });
  }
  let d4 = eC("ZodSet", (e10, t10) => {
    le(), nm.init(e10, t10), lt.init(e10, t10), e10._zod.processJSONSchema = (t11, i10, r10) => sy(e10, t11, i10, r10), e10.min = (...t11) => e10.check(oB(...t11)), e10.nonempty = (t11) => e10.check(oB(1, t11)), e10.max = (...t11) => e10.check(oV(...t11)), e10.size = (...t11) => e10.check(oK(...t11));
  });
  function d6(e10, t10) {
    return new d4({ type: "set", valueType: e10, ...n7.normalizeParams(t10) });
  }
  let d1 = eC("ZodEnum", (e10, t10) => {
    np.init(e10, t10), lt.init(e10, t10), e10._zod.processJSONSchema = (t11, i11, r10) => sd(e10, t11, i11, r10), e10.enum = t10.entries, e10.options = [...e10._zod.values];
    let i10 = new Set(Object.keys(t10.entries));
    e10.extract = (e11, r10) => {
      let n10 = {};
      for (let r11 of e11) if (i10.has(r11)) n10[r11] = t10.entries[r11];
      else throw Error(`Key ${r11} not found in enum`);
      return new d1({ ...t10, checks: [], ...n7.normalizeParams(r10), entries: n10 });
    }, e10.exclude = (e11, r10) => {
      let n10 = { ...t10.entries };
      for (let t11 of e11) if (i10.has(t11)) delete n10[t11];
      else throw Error(`Key ${t11} not found in enum`);
      return new d1({ ...t10, checks: [], ...n7.normalizeParams(r10), entries: n10 });
    };
  });
  function d2(e10, t10) {
    return new d1({ type: "enum", entries: Array.isArray(e10) ? Object.fromEntries(e10.map((e11) => [e11, e11])) : e10, ...n7.normalizeParams(t10) });
  }
  function d9(e10, t10) {
    return new d1({ type: "enum", entries: e10, ...n7.normalizeParams(t10) });
  }
  let d7 = eC("ZodLiteral", (e10, t10) => {
    nv.init(e10, t10), lt.init(e10, t10), e10._zod.processJSONSchema = (t11, i10, r10) => sc(e10, t11, i10, r10), e10.values = new Set(t10.values), Object.defineProperty(e10, "value", { get() {
      if (t10.values.length > 1) throw Error("This schema contains multiple valid literal values. Use `.values` instead.");
      return t10.values[0];
    } });
  });
  function d5(e10, t10) {
    return new d7({ type: "literal", values: Array.isArray(e10) ? e10 : [e10], ...n7.normalizeParams(t10) });
  }
  let d3 = eC("ZodFile", (e10, t10) => {
    ng.init(e10, t10), lt.init(e10, t10), e10._zod.processJSONSchema = (t11, i10, r10) => sp(e10, t11, i10, r10), e10.min = (t11, i10) => e10.check(oB(t11, i10)), e10.max = (t11, i10) => e10.check(oV(t11, i10)), e10.mime = (t11, i10) => e10.check(o2(Array.isArray(t11) ? t11 : [t11], i10));
  });
  function d8(e10) {
    return uf(d3, e10);
  }
  let ce = eC("ZodTransform", (e10, t10) => {
    le(), n$.init(e10, t10), lt.init(e10, t10), e10._zod.processJSONSchema = (t11, i10, r10) => sh(e10, t11, i10, r10), e10._zod.parse = (i10, r10) => {
      if ("backward" === r10.direction) throw new eJ(e10.constructor.name);
      i10.addIssue = (r11) => {
        "string" == typeof r11 ? i10.issues.push(n7.issue(r11, i10.value, t10)) : (r11.fatal && (r11.continue = false), r11.code ?? (r11.code = "custom"), "input" in r11 || (r11.input = i10.value), r11.inst ?? (r11.inst = e10), i10.issues.push(n7.issue(r11)));
      };
      let n10 = t10.transform(i10.value, i10);
      return n10 instanceof Promise ? n10.then((e11) => (i10.value = e11, i10)) : (i10.value = n10, i10);
    };
  });
  function ct(e10) {
    return new ce({ type: "transform", transform: e10 });
  }
  let ci = eC("ZodOptional", (e10, t10) => {
    n_.init(e10, t10), lt.init(e10, t10), e10._zod.processJSONSchema = (t11, i10, r10) => sC(e10, t11, i10, r10), e10.unwrap = () => e10._zod.def.innerType;
  });
  function cr(e10) {
    return new ci({ type: "optional", innerType: e10 });
  }
  let cn = eC("ZodExactOptional", (e10, t10) => {
    ny.init(e10, t10), lt.init(e10, t10), e10._zod.processJSONSchema = (t11, i10, r10) => sC(e10, t11, i10, r10), e10.unwrap = () => e10._zod.def.innerType;
  });
  function ca(e10) {
    return new cn({ type: "optional", innerType: e10 });
  }
  let co = eC("ZodNullable", (e10, t10) => {
    nb.init(e10, t10), lt.init(e10, t10), e10._zod.processJSONSchema = (t11, i10, r10) => sO(e10, t11, i10, r10), e10.unwrap = () => e10._zod.def.innerType;
  });
  function cu(e10) {
    return new co({ type: "nullable", innerType: e10 });
  }
  function cs(e10) {
    return cr(cu(e10));
  }
  let cl = eC("ZodDefault", (e10, t10) => {
    nx.init(e10, t10), lt.init(e10, t10), e10._zod.processJSONSchema = (t11, i10, r10) => sZ(e10, t11, i10, r10), e10.unwrap = () => e10._zod.def.innerType, e10.removeDefault = e10.unwrap;
  });
  function cd(e10, t10) {
    return new cl({ type: "default", innerType: e10, get defaultValue() {
      return "function" == typeof t10 ? t10() : n7.shallowClone(t10);
    } });
  }
  let cc = eC("ZodPrefault", (e10, t10) => {
    nI.init(e10, t10), lt.init(e10, t10), e10._zod.processJSONSchema = (t11, i10, r10) => sj(e10, t11, i10, r10), e10.unwrap = () => e10._zod.def.innerType;
  });
  function cm(e10, t10) {
    return new cc({ type: "prefault", innerType: e10, get defaultValue() {
      return "function" == typeof t10 ? t10() : n7.shallowClone(t10);
    } });
  }
  let cf = eC("ZodNonOptional", (e10, t10) => {
    nw.init(e10, t10), lt.init(e10, t10), e10._zod.processJSONSchema = (t11, i10, r10) => sN(e10, t11, i10, r10), e10.unwrap = () => e10._zod.def.innerType;
  });
  function cp(e10, t10) {
    return new cf({ type: "nonoptional", innerType: e10, ...n7.normalizeParams(t10) });
  }
  let cv = eC("ZodSuccess", (e10, t10) => {
    nz.init(e10, t10), lt.init(e10, t10), e10._zod.processJSONSchema = (t11, i10, r10) => sv(e10, t11, i10, r10), e10.unwrap = () => e10._zod.def.innerType;
  });
  function cg(e10) {
    return new cv({ type: "success", innerType: e10 });
  }
  let c$ = eC("ZodCatch", (e10, t10) => {
    nO.init(e10, t10), lt.init(e10, t10), e10._zod.processJSONSchema = (t11, i10, r10) => sP(e10, t11, i10, r10), e10.unwrap = () => e10._zod.def.innerType, e10.removeCatch = e10.unwrap;
  });
  function ch(e10, t10) {
    return new c$({ type: "catch", innerType: e10, catchValue: "function" == typeof t10 ? t10 : sK.constantCatch(t10) });
  }
  let c_ = eC("ZodNaN", (e10, t10) => {
    nN.init(e10, t10), lt.init(e10, t10), e10._zod.processJSONSchema = (t11, i10, r10) => sm(e10, t11, i10, r10);
  });
  function cy(e10) {
    return oj(c_, e10);
  }
  let cb = eC("ZodPipe", (e10, t10) => {
    nD.init(e10, t10), lt.init(e10, t10), e10._zod.processJSONSchema = (t11, i10, r10) => sE(e10, t11, i10, r10), e10.in = t10.in, e10.out = t10.out;
  });
  function cx(e10, t10) {
    return new cb({ type: "pipe", in: e10, out: t10 });
  }
  let ck = eC("ZodCodec", (e10, t10) => {
    cb.init(e10, t10), nZ.init(e10, t10);
  });
  function cI(e10, t10, i10) {
    return new ck({ type: "pipe", in: e10, out: t10, transform: i10.decode, reverseTransform: i10.encode });
  }
  function cw(e10) {
    let t10 = e10._zod.def;
    return new ck({ type: "pipe", in: t10.out, out: t10.in, transform: t10.reverseTransform, reverseTransform: t10.transform });
  }
  let cS = eC("ZodPreprocess", (e10, t10) => {
    cb.init(e10, t10), nE.init(e10, t10);
  }), cz = eC("ZodReadonly", (e10, t10) => {
    nT.init(e10, t10), lt.init(e10, t10), e10._zod.processJSONSchema = (t11, i10, r10) => sT(e10, t11, i10, r10), e10.unwrap = () => e10._zod.def.innerType;
  });
  function cU(e10) {
    return new cz({ type: "readonly", innerType: e10 });
  }
  let cO = eC("ZodTemplateLiteral", (e10, t10) => {
    nC.init(e10, t10), lt.init(e10, t10), e10._zod.processJSONSchema = (t11, i10, r10) => sf(e10, t11, i10, r10);
  });
  function cN(e10, t10) {
    return new cO({ type: "template_literal", parts: e10, ...n7.normalizeParams(t10) });
  }
  let cD = eC("ZodLazy", (e10, t10) => {
    nJ.init(e10, t10), lt.init(e10, t10), e10._zod.processJSONSchema = (t11, i10, r10) => sR(e10, t11, i10, r10), e10.unwrap = () => e10._zod.def.getter();
  });
  function cA(e10) {
    return new cD({ type: "lazy", getter: e10 });
  }
  let cZ = eC("ZodPromise", (e10, t10) => {
    nM.init(e10, t10), lt.init(e10, t10), e10._zod.processJSONSchema = (t11, i10, r10) => sL(e10, t11, i10, r10), e10.unwrap = () => e10._zod.def.innerType;
  });
  function cj(e10) {
    return new cZ({ type: "promise", innerType: e10 });
  }
  let cP = eC("ZodFunction", (e10, t10) => {
    nR.init(e10, t10), lt.init(e10, t10), e10._zod.processJSONSchema = (t11, i10, r10) => s$(e10, t11, i10, r10);
  });
  function cE(e10) {
    return new cP({ type: "function", input: Array.isArray(e10?.input) ? dG(e10?.input) : e10?.input ?? dZ(dw()), output: e10?.output ?? dw() });
  }
  let cT = eC("ZodCustom", (e10, t10) => {
    nF.init(e10, t10), lt.init(e10, t10), e10._zod.processJSONSchema = (t11, i10, r10) => sg(e10, t11, i10, r10);
  });
  function cL(e10) {
    let t10 = new ih({ check: "custom" });
    return t10._zod.check = e10, t10;
  }
  function cC(e10, t10) {
    return uS(cT, e10 ?? (() => true), t10);
  }
  function cR(e10, t10 = {}) {
    return uz(cT, e10, t10);
  }
  function cM(e10, t10) {
    return uU(e10, t10);
  }
  let cJ = eC("ZodInstanceOf", (e10, t10) => {
    cT.init(e10, t10);
  }, { properties(e10, t10) {
    return this.check(o1(e10, t10));
  } });
  function cF(e10, t10 = {}) {
    let i10 = new cJ({ type: "custom", check: "custom", fn: (t11) => t11 instanceof e10, abort: true, ...n7.normalizeParams(t10) });
    return i10._zod.bag.Class = e10, i10._zod.check = (t11) => {
      t11.value instanceof e10 || t11.issues.push({ code: "invalid_type", expected: e10.name, input: t11.value, inst: i10, path: [...i10._zod.def.path ?? []] });
    }, i10;
  }
  let cV = (...e10) => uA({ Codec: ck, Boolean: dl, String: lr }, ...e10);
  function cB(e10) {
    let t10 = cA(() => dR([ln(e10), dt(), dd(), db(), dZ(t10), dq(ln(), t10)]));
    return t10;
  }
  function cK(e10, t10) {
    return new cS({ type: "pipe", in: ct(e10), out: t10 });
  }
  e.s(["ZodAny", 0, dx, "ZodArray", 0, dA, "ZodBase64", 0, lK, "ZodBase64URL", 0, lG, "ZodBigInt", 0, dc, "ZodBigIntFormat", 0, df, "ZodBoolean", 0, dl, "ZodCIDRv4", 0, lJ, "ZodCIDRv6", 0, lV, "ZodCUID", 0, lS, "ZodCUID2", 0, lU, "ZodCatch", 0, c$, "ZodCodec", 0, ck, "ZodCreditCard", 0, lH, "ZodCustom", 0, cT, "ZodCustomStringFormat", 0, l2, "ZodDate", 0, dN, "ZodDefault", 0, cl, "ZodDiscriminatedUnion", 0, dF, "ZodE164", 0, lq, "ZodEmail", 0, ld, "ZodEmoji", 0, lx, "ZodEnum", 0, d1, "ZodExactOptional", 0, cn, "ZodFile", 0, d3, "ZodFunction", 0, cP, "ZodGUID", 0, lm, "ZodIBAN", 0, l0, "ZodIPv4", 0, lE, "ZodIPv6", 0, lR, "ZodISODate", 0, lu, "ZodISODateTime", 0, lo, "ZodISODuration", 0, ll, "ZodISOTime", 0, ls, "ZodInstanceOf", 0, cJ, "ZodIntersection", 0, dB, "ZodJWT", 0, l6, "ZodKSUID", 0, lj, "ZodLazy", 0, cD, "ZodLiteral", 0, d7, "ZodMAC", 0, lL, "ZodMap", 0, dQ, "ZodNaN", 0, c_, "ZodNanoID", 0, lI, "ZodNever", 0, dS, "ZodNonOptional", 0, cf, "ZodNull", 0, dy, "ZodNullable", 0, co, "ZodNumber", 0, de, "ZodNumberFormat", 0, di, "ZodObject", 0, dP, "ZodOptional", 0, ci, "ZodPipe", 0, cb, "ZodPrefault", 0, cc, "ZodPreprocess", 0, cS, "ZodPromise", 0, cZ, "ZodReadonly", 0, cz, "ZodRecord", 0, dX, "ZodSet", 0, d4, "ZodString", 0, lr, "ZodStringFormat", 0, la, "ZodSuccess", 0, cv, "ZodSymbol", 0, dg, "ZodTemplateLiteral", 0, cO, "ZodTransform", 0, ce, "ZodTuple", 0, dW, "ZodType", 0, lt, "ZodULID", 0, lN, "ZodURL", 0, l_, "ZodUUID", 0, lp, "ZodUndefined", 0, dh, "ZodUnion", 0, dC, "ZodUnknown", 0, dI, "ZodVoid", 0, dU, "ZodXID", 0, lA, "ZodXor", 0, dM, "_ZodString", 0, li, "_default", 0, cd, "_function", 0, cE, "any", 0, dk, "array", 0, dZ, "base64", 0, lW, "base64url", 0, lX, "bigint", 0, dm, "boolean", 0, dd, "catch", 0, ch, "check", 0, cL, "cidrv4", 0, lF, "cidrv6", 0, lB, "codec", 0, cI, "creditCard", 0, lQ, "cuid", 0, lz, "cuid2", 0, lO, "currencyCode", 0, l3, "custom", 0, cC, "date", 0, dD, "describe", 0, uN, "discriminatedUnion", 0, dV, "e164", 0, lY, "email", 0, lc, "emoji", 0, lk, "enum", 0, d2, "exactOptional", 0, ca, "file", 0, d8, "float32", 0, dn, "float64", 0, da, "function", 0, cE, "guid", 0, lf, "hash", 0, l8, "hex", 0, l5, "hostname", 0, l7, "httpUrl", 0, lb, "iban", 0, l4, "instanceof", 0, cF, "int", 0, dr, "int32", 0, du, "int64", 0, dp, "intersection", 0, dK, "invertCodec", 0, cw, "ipv4", 0, lT, "ipv6", 0, lM, "json", 0, cB, "jwt", 0, l1, "keyof", 0, dj, "ksuid", 0, lP, "lazy", 0, cA, "literal", 0, d5, "looseObject", 0, dL, "looseRecord", 0, dH, "mac", 0, lC, "map", 0, d0, "meta", 0, uD, "nan", 0, cy, "nanoid", 0, lw, "nativeEnum", 0, d9, "never", 0, dz, "nonoptional", 0, cp, "null", 0, db, "nullable", 0, cu, "nullish", 0, cs, "number", 0, dt, "object", 0, dE, "optional", 0, cr, "partialRecord", 0, dY, "pipe", 0, cx, "prefault", 0, cm, "preprocess", 0, cK, "promise", 0, cj, "readonly", 0, cU, "record", 0, dq, "refine", 0, cR, "set", 0, d6, "strictObject", 0, dT, "string", 0, ln, "stringFormat", 0, l9, "stringbool", 0, cV, "success", 0, cg, "superRefine", 0, cM, "symbol", 0, d$, "templateLiteral", 0, cN, "transform", 0, ct, "tuple", 0, dG, "uint32", 0, ds, "uint64", 0, dv, "ulid", 0, lD, "undefined", 0, d_, "union", 0, dR, "unknown", 0, dw, "url", 0, ly, "uuid", 0, lv, "uuidv4", 0, lg, "uuidv6", 0, l$, "uuidv7", 0, lh, "void", 0, dO, "xid", 0, lZ, "xor", 0, dJ], 600498);
  var cW = e.i(600498);
  e.s(["endsWith", 0, o4, "gt", 0, oT, "gte", 0, oL, "includes", 0, oQ, "length", 0, oX, "lowercase", 0, oY, "lt", 0, oP, "lte", 0, oE, "maxLength", 0, oW, "maxSize", 0, oV, "mime", 0, o2, "minLength", 0, oG, "minSize", 0, oB, "multipleOf", 0, oF, "negative", 0, oR, "nonnegative", 0, oJ, "nonpositive", 0, oM, "normalize", 0, o7, "overwrite", 0, o9, "positive", 0, oC, "properties", 0, o1, "property", 0, o6, "regex", 0, oq, "size", 0, oK, "slugify", 0, ue, "startsWith", 0, o0, "toLowerCase", 0, o3, "toUpperCase", 0, o8, "trim", 0, o5, "uppercase", 0, oH], 355763);
  var cG = e.i(355763);
  e.i(854264), e.s(["decode", 0, s1, "decodeAsync", 0, s9, "encode", 0, s6, "encodeAsync", 0, s2, "parse", 0, sH, "parseAsync", 0, sQ, "safeDecode", 0, s5, "safeDecodeAsync", 0, s8, "safeEncode", 0, s7, "safeEncodeAsync", 0, s3, "safeParse", 0, s0, "safeParseAsync", 0, s4, "validate", 0, tn, "validateAsync", 0, ta], 684029), e.i(684029);
  let cX = { invalid_type: "invalid_type", too_big: "too_big", too_small: "too_small", invalid_format: "invalid_format", not_multiple_of: "not_multiple_of", unrecognized_keys: "unrecognized_keys", invalid_union: "invalid_union", invalid_key: "invalid_key", invalid_element: "invalid_element", invalid_value: "invalid_value", custom: "custom" };
  function cq(e10) {
    eV({ customError: e10 });
  }
  function cY() {
    return eV().customError;
  }
  n9 || (n9 = {}), e.s(["L", 0, n9, "n", 0, cX, "I", 0, cY, "o", 0, cq], 224162), e.s(["$brand", 0, eR, "ZodFirstPartyTypeKind", 0, n9, "ZodIssueCode", 0, cX, "config", 0, eV, "getErrorMap", 0, cY, "setErrorMap", 0, cq], 527748), e.i(527748);
  var sB = n5, sK = n7;
  e.s(["ZodISODate", 0, lu, "ZodISODateTime", 0, lo, "ZodISODuration", 0, ll, "ZodISOTime", 0, ls, "date", 0, function(e10) {
    return ol(lu, e10);
  }, "datetime", 0, function(e10) {
    return os(lo, e10);
  }, "duration", 0, function(e10) {
    return oc(ll, e10);
  }, "time", 0, function(e10) {
    return od(ls, e10);
  }], 427621);
  var cH = e.i(427621);
  let cQ = { ...cW, ...cG, iso: cH }, c0 = /* @__PURE__ */ new Set(["$schema", "$ref", "$defs", "definitions", "$id", "id", "$comment", "$anchor", "$vocabulary", "$dynamicRef", "$dynamicAnchor", "type", "enum", "const", "anyOf", "oneOf", "allOf", "not", "properties", "required", "additionalProperties", "patternProperties", "propertyNames", "minProperties", "maxProperties", "items", "prefixItems", "additionalItems", "minItems", "maxItems", "uniqueItems", "contains", "minContains", "maxContains", "minLength", "maxLength", "pattern", "format", "minimum", "maximum", "exclusiveMinimum", "exclusiveMaximum", "multipleOf", "description", "default", "contentEncoding", "contentMediaType", "contentSchema", "unevaluatedItems", "unevaluatedProperties", "if", "then", "else", "dependentSchemas", "dependentRequired", "nullable", "readOnly"]);
  function c4(e10, t10) {
    return e10.map((e11, i10) => i10 < t10 ? e11 : e11.optional());
  }
  let c6 = /* @__PURE__ */ new Set(["items", "prefixItems", "additionalItems", "additionalProperties", "contains", "propertyNames", "not", "if", "then", "else", "allOf", "anyOf", "oneOf", "unevaluatedItems", "unevaluatedProperties", "contentSchema"]), c1 = /* @__PURE__ */ new Set(["properties", "patternProperties", "dependentSchemas", "dependencies", "$defs", "definitions"]);
  function c2(e10) {
    return "object" == typeof e10 && null !== e10 && (Array.isArray(e10) ? e10.some(c2) : "string" == typeof e10.$ref || Object.entries(e10).some(([e11, t10]) => c6.has(e11) ? c2(t10) : !!c1.has(e11) && "object" == typeof t10 && null !== t10 && Object.values(t10).some(c2)));
  }
  function c9(e10) {
    return 1 === e10 ? "element" : "elements";
  }
  function c7(e10, t10) {
    if (false !== e10) return void 0 === e10 || true === e10 ? cQ.any() : c3(e10, t10);
  }
  let c5 = /^(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)$/;
  function c3(e10, t10) {
    if ("boolean" == typeof e10) return e10 ? cQ.any() : cQ.never();
    let i10 = (function e11(t11, i11) {
      var r11, n11, a10, o10;
      let u10;
      if (void 0 !== t11.not) {
        if ("object" == typeof t11.not && 0 === Object.keys(t11.not).length) return cQ.never();
        throw Error("not is not supported in Zod (except { not: {} } for never)");
      }
      if (void 0 !== t11.unevaluatedItems) throw Error("unevaluatedItems is not supported");
      if (void 0 !== t11.unevaluatedProperties) throw Error("unevaluatedProperties is not supported");
      if (void 0 !== t11.if || void 0 !== t11.then || void 0 !== t11.else) throw Error("Conditional schemas (if/then/else) are not supported");
      if (void 0 !== t11.dependentSchemas || void 0 !== t11.dependentRequired) throw Error("dependentSchemas and dependentRequired are not supported");
      if (t11.$ref) {
        let e12 = t11.$ref;
        if (i11.refs.has(e12)) return i11.refs.get(e12);
        if (i11.processing.has(e12)) return cQ.lazy(() => {
          if (!i11.refs.has(e12)) throw Error(`Circular reference not resolved: ${e12}`);
          return i11.refs.get(e12);
        });
        i11.processing.add(e12);
        let r12 = c3((function(e13, t12) {
          if (!e13.startsWith("#")) throw Error("External $ref is not supported, only local refs (#/...) are allowed");
          let i12 = e13.slice(1).split("/").filter(Boolean);
          if (0 === i12.length) return t12.rootSchema;
          let r13 = "draft-2020-12" === t12.version ? "$defs" : "definitions";
          if (i12[0] === r13) {
            let r14 = void 0 === i12[1] ? void 0 : i12[1].replace(/~1/g, "/").replace(/~0/g, "~");
            if (!r14 || !t12.defs[r14]) throw Error(`Reference not found: ${e13}`);
            return t12.defs[r14];
          }
          throw Error(`Reference not found: ${e13}`);
        })(e12, i11), i11);
        return i11.refs.set(e12, r12), i11.processing.delete(e12), r12;
      }
      if (void 0 !== t11.enum) {
        let e12 = t11.enum;
        if ("openapi-3.0" === i11.version && true === t11.nullable && 1 === e12.length && null === e12[0]) return cQ.null();
        if (0 === e12.length) return cQ.never();
        if (1 === e12.length) return cQ.literal(e12[0]);
        if (e12.every((e13) => "string" == typeof e13)) return cQ.enum(e12);
        let r12 = e12.map((e13) => cQ.literal(e13));
        return r12.length < 2 ? r12[0] : cQ.union([r12[0], r12[1], ...r12.slice(2)]);
      }
      if (void 0 !== t11.const) return cQ.literal(t11.const);
      let s10 = t11.type;
      if (Array.isArray(s10)) {
        let r12 = s10.map((r13) => e11({ ...t11, type: r13 }, i11));
        return 0 === r12.length ? cQ.never() : 1 === r12.length ? r12[0] : cQ.union(r12);
      }
      if (!s10) return cQ.any();
      switch (s10) {
        case "string": {
          let e12 = cQ.string();
          if (t11.format) {
            let i12 = t11.format;
            "email" === i12 ? e12 = e12.check(cQ.email()) : "uri" === i12 || "uri-reference" === i12 ? e12 = e12.check(cQ.url()) : "uuid" === i12 || "guid" === i12 ? e12 = e12.check(cQ.uuid()) : "date-time" === i12 ? e12 = e12.check(cQ.iso.datetime({ offset: true })) : "date" === i12 ? e12 = e12.check(cQ.iso.date()) : "time" === i12 ? e12 = e12.check(cQ.regex(c5)) : "duration" === i12 ? e12 = e12.check(cQ.iso.duration()) : "hostname" === i12 ? e12 = e12.check(cQ.hostname()) : "ipv4" === i12 ? e12 = e12.check(cQ.ipv4()) : "ipv6" === i12 ? e12 = e12.check(cQ.ipv6()) : "mac" === i12 ? e12 = e12.check(cQ.mac()) : "cidr" === i12 ? e12 = e12.check(cQ.cidrv4()) : "cidr-v6" === i12 ? e12 = e12.check(cQ.cidrv6()) : "base64" === i12 ? e12 = e12.check(cQ.base64()) : "base64url" === i12 ? e12 = e12.check(cQ.base64url()) : "e164" === i12 ? e12 = e12.check(cQ.e164()) : "credit_card" === i12 ? e12 = e12.check(cQ.creditCard()) : "iban" === i12 ? e12 = e12.check(cQ.iban()) : "jwt" === i12 ? e12 = e12.check(cQ.jwt()) : "emoji" === i12 ? e12 = e12.check(cQ.emoji()) : "nanoid" === i12 ? e12 = e12.check(cQ.nanoid()) : "cuid" === i12 ? e12 = e12.check(cQ.cuid()) : "cuid2" === i12 ? e12 = e12.check(cQ.cuid2()) : "ulid" === i12 ? e12 = e12.check(cQ.ulid()) : "xid" === i12 ? e12 = e12.check(cQ.xid()) : "ksuid" === i12 && (e12 = e12.check(cQ.ksuid()));
          }
          "number" == typeof t11.minLength && (e12 = e12.min(t11.minLength)), "number" == typeof t11.maxLength && (e12 = e12.max(t11.maxLength)), t11.pattern && (e12 = e12.regex(new RegExp(t11.pattern))), u10 = e12;
          break;
        }
        case "number":
        case "integer": {
          let e12 = "integer" === s10 ? cQ.number().int() : cQ.number();
          "number" == typeof t11.minimum && true !== t11.exclusiveMinimum && (e12 = e12.min(t11.minimum)), "number" == typeof t11.maximum && true !== t11.exclusiveMaximum && (e12 = e12.max(t11.maximum)), "number" == typeof t11.exclusiveMinimum ? e12 = e12.gt(t11.exclusiveMinimum) : true === t11.exclusiveMinimum && "number" == typeof t11.minimum && (e12 = e12.gt(t11.minimum)), "number" == typeof t11.exclusiveMaximum ? e12 = e12.lt(t11.exclusiveMaximum) : true === t11.exclusiveMaximum && "number" == typeof t11.maximum && (e12 = e12.lt(t11.maximum)), "number" == typeof t11.multipleOf && (e12 = e12.multipleOf(t11.multipleOf)), u10 = e12;
          break;
        }
        case "boolean":
          u10 = cQ.boolean();
          break;
        case "null":
          u10 = cQ.null();
          break;
        case "object": {
          let e12 = {}, a11 = t11.properties || {}, o11 = new Set(t11.required || []), s11 = "object" == typeof t11.additionalProperties ? c3(t11.additionalProperties, i11) : void 0;
          for (let [t12, r12] of Object.entries(a11)) {
            let n12 = c3(r12, i11);
            y(e12, t12, o11.has(t12) ? n12 : n12.optional());
          }
          if (t11.patternProperties) {
            let r12 = t11.patternProperties, n12 = Object.keys(r12), a12 = [];
            for (let e13 of n12) {
              let t12 = c3(r12[e13], i11), n13 = cQ.string().regex(new RegExp(e13));
              a12.push(cQ.looseRecord(n13, t12));
            }
            let o12 = [];
            if (Object.keys(e12).length > 0 && o12.push(cQ.object(e12).passthrough()), o12.push(...a12), 0 === o12.length) u10 = cQ.object({}).passthrough();
            else if (1 === o12.length) u10 = o12[0];
            else {
              let e13 = cQ.intersection(o12[0], o12[1]);
              for (let t12 = 2; t12 < o12.length; t12++) e13 = cQ.intersection(e13, o12[t12]);
              u10 = e13;
            }
            if (false === t11.additionalProperties) {
              let t12 = Object.keys(e12), i12 = n12.map((e13) => new RegExp(e13)), r13 = u10;
              u10 = u10.check((e13) => {
                if (!E(e13.value)) return;
                let n13 = [];
                for (let r14 of Object.keys(e13.value)) !t12.includes(r14) && (i12.some((e14) => e14.test(r14)) || n13.push(r14));
                n13.length && e13.issues.push({ code: "unrecognized_keys", keys: n13, input: e13.value, inst: r13 });
              });
            }
          } else {
            let i12 = cQ.object(e12);
            u10 = false === t11.additionalProperties ? i12.strict() : s11 ? i12.catchall(s11) : i12.passthrough();
          }
          let l10 = void 0 !== t11.propertyNames && true !== t11.propertyNames, d10 = "number" == typeof t11.minProperties ? t11.minProperties : void 0, c10 = "number" == typeof t11.maxProperties ? t11.maxProperties : void 0;
          if (l10 || void 0 !== d10 || void 0 !== c10) {
            let e13;
            l10 && (e13 = c3("object" == typeof t11.propertyNames && void 0 === t11.propertyNames.type ? { type: "string", ...t11.propertyNames } : t11.propertyNames, i11)), r11 = u10, n11 = { keySchema: e13, minProperties: d10, maxProperties: c10 }, u10 = cQ.transform((e14) => e14).check((e14) => {
              let t12 = e14.value;
              if ("object" != typeof t12 || null === t12 || Array.isArray(t12)) return;
              let i12 = Object.getOwnPropertyNames(t12);
              if (void 0 !== n11.minProperties && i12.length < n11.minProperties && e14.issues.push({ origin: "object", code: "too_small", minimum: n11.minProperties, inclusive: true, message: `Too small: expected object to have >=${n11.minProperties} properties`, input: t12, inst: r11, continue: true }), void 0 !== n11.maxProperties && i12.length > n11.maxProperties && e14.issues.push({ origin: "object", code: "too_big", maximum: n11.maxProperties, inclusive: true, message: `Too big: expected object to have <=${n11.maxProperties} properties`, input: t12, inst: r11, continue: true }), n11.keySchema) for (let t13 of i12) {
                let i13 = n11.keySchema.safeParse(t13);
                i13.success || e14.issues.push({ code: "invalid_key", origin: "record", issues: i13.error.issues, input: t13, path: [t13], continue: true });
              }
            }).pipe(r11);
          }
          break;
        }
        case "array": {
          let e12 = t11.prefixItems, r12 = t11.items;
          if (e12 && Array.isArray(e12)) {
            let n12 = "number" == typeof t11.minItems ? t11.minItems : 0, a11 = c4(e12.map((e13) => c3(e13, i11)), n12), o11 = Array.isArray(r12) ? void 0 : c7(r12, i11), s11 = cQ.tuple(a11);
            u10 = o11 ? s11.rest(o11) : s11, "number" == typeof t11.minItems && (u10 = u10.check(cQ.minLength(t11.minItems))), "number" == typeof t11.maxItems && (u10 = u10.check(cQ.maxLength(t11.maxItems)));
          } else if (Array.isArray(r12)) {
            let e13 = "number" == typeof t11.minItems ? t11.minItems : 0, n12 = c4(r12.map((e14) => c3(e14, i11)), e13), a11 = c7(t11.additionalItems, i11), o11 = cQ.tuple(n12);
            u10 = a11 ? o11.rest(a11) : o11, "number" == typeof t11.minItems && (u10 = u10.check(cQ.minLength(t11.minItems))), "number" == typeof t11.maxItems && (u10 = u10.check(cQ.maxLength(t11.maxItems)));
          } else if (void 0 !== r12) {
            let e13 = c3(r12, i11), n12 = cQ.array(e13);
            "number" == typeof t11.minItems && (n12 = n12.min(t11.minItems)), "number" == typeof t11.maxItems && (n12 = n12.max(t11.maxItems)), u10 = n12;
          } else u10 = cQ.array(cQ.any());
          (true === t11.uniqueItems || void 0 !== t11.contains) && (a10 = u10, o10 = { uniqueItems: true === t11.uniqueItems, containsSchema: void 0 !== t11.contains ? c3(t11.contains, i11) : void 0, minContains: "number" == typeof t11.minContains ? t11.minContains : void 0, maxContains: "number" == typeof t11.maxContains ? t11.maxContains : void 0 }, u10 = cQ.transform((e13) => e13).check((e13) => {
            let t12 = e13.value;
            if (Array.isArray(t12)) {
              if (true === o10.uniqueItems) {
                let i12 = /* @__PURE__ */ new Map();
                for (let r13 = 0; r13 < t12.length; r13++) {
                  let n12 = (function e14(t13, i13) {
                    if (null === t13) return "z";
                    let r14 = typeof t13;
                    if ("object" !== r14) {
                      if ("number" === r14 && Number.isNaN(t13)) return null;
                      let e15 = String(t13);
                      return `${r14[0]}${e15.length}:${e15}`;
                    }
                    if (i13.has(t13)) return null;
                    i13.add(t13);
                    try {
                      if (Array.isArray(t13)) {
                        let r16 = [];
                        for (let n14 of t13) {
                          let t14 = e14(n14, i13);
                          if (null === t14) return null;
                          r16.push(t14);
                        }
                        return `a${r16.length}:[${r16.join(",")}]`;
                      }
                      let r15 = Object.keys(t13).sort(), n13 = [];
                      for (let a12 of r15) {
                        let r16 = e14(t13[a12], i13);
                        if (null === r16) return null;
                        n13.push(`${a12.length}:${a12}=${r16}`);
                      }
                      return `o${n13.length}:{${n13.join(",")}}`;
                    } finally {
                      i13.delete(t13);
                    }
                  })(t12[r13], /* @__PURE__ */ new Set());
                  if (null === n12) continue;
                  let a11 = i12.get(n12);
                  if (void 0 === a11) {
                    i12.set(n12, r13);
                    continue;
                  }
                  e13.issues.push({ code: "custom", message: `Array items must be unique: element at index ${r13} duplicates the one at index ${a11}`, input: t12, path: [r13], continue: true });
                }
              }
              if (o10.containsSchema) {
                let i12 = o10.minContains ?? 1, r13 = void 0 !== o10.maxContains ? o10.maxContains + 1 : 1 / 0, n12 = 0;
                for (let e14 of t12) if (o10.containsSchema.safeParse(e14).success && ++n12 >= r13) break;
                n12 < i12 && e13.issues.push({ code: "custom", message: `Array must contain at least ${i12} matching ${c9(i12)}; found ${n12}`, input: t12, continue: true }), void 0 !== o10.maxContains && n12 > o10.maxContains && e13.issues.push({ code: "custom", message: `Array must contain at most ${o10.maxContains} matching ${c9(o10.maxContains)}`, input: t12, continue: true });
              }
            }
          }).pipe(a10));
          break;
        }
        default:
          throw Error(`Unsupported type: ${s10}`);
      }
      return u10;
    })(e10, t10), r10 = e10.type || void 0 !== e10.enum || void 0 !== e10.const;
    if (e10.anyOf && Array.isArray(e10.anyOf)) {
      let n11 = e10.anyOf.map((e11) => c3(e11, t10)), a10 = cQ.union(n11);
      i10 = r10 ? cQ.intersection(i10, a10) : a10;
    }
    if (e10.oneOf && Array.isArray(e10.oneOf)) {
      let n11 = e10.oneOf.map((e11) => c3(e11, t10)), a10 = cQ.xor(n11);
      i10 = r10 ? cQ.intersection(i10, a10) : a10;
    }
    if (e10.allOf && Array.isArray(e10.allOf)) if (0 === e10.allOf.length) i10 = r10 ? i10 : cQ.any();
    else {
      let n11 = r10 ? i10 : c3(e10.allOf[0], t10), a10 = +!r10;
      for (let i11 = a10; i11 < e10.allOf.length; i11++) n11 = cQ.intersection(n11, c3(e10.allOf[i11], t10));
      i10 = n11;
    }
    true === e10.nullable && "openapi-3.0" === t10.version && (i10 = cQ.nullable(i10)), true === e10.readOnly && (i10 = cQ.readonly(i10)), void 0 !== e10.default && (i10 = i10.default(e10.default));
    let n10 = {};
    for (let t11 of ["$id", "id", "$comment", "$anchor", "$vocabulary", "$dynamicRef", "$dynamicAnchor"]) t11 in e10 && (n10[t11] = e10[t11]);
    for (let t11 of ["contentEncoding", "contentMediaType", "contentSchema"]) t11 in e10 && (n10[t11] = e10[t11]);
    if ("object" === e10.type && void 0 === e10.$ref) for (let t11 of (void 0 === e10.propertyNames || c2(e10.propertyNames) || (n10.propertyNames = e10.propertyNames), ["minProperties", "maxProperties"])) void 0 !== e10[t11] && (n10[t11] = e10[t11]);
    if ("array" === e10.type && void 0 === e10.$ref) for (let t11 of (void 0 === e10.contains || c2(e10.contains) || (n10.contains = e10.contains), ["uniqueItems", "minContains", "maxContains"])) void 0 !== e10[t11] && (n10[t11] = e10[t11]);
    for (let t11 of Object.keys(e10)) c0.has(t11) || y(n10, t11, e10[t11]);
    return Object.keys(n10).length > 0 && t10.registry.add(i10, n10), e10.description && (i10 = i10.describe(e10.description)), i10;
  }
  let c8 = /* @__PURE__ */ Symbol("z.visit/resolving");
  function me(e10, t10) {
    let i10 = "function" == typeof t10 ? t10 : (e11, i11) => {
      let r11 = t10[e11._zod.def.type];
      return r11 ? r11(e11, i11) : e11;
    }, r10 = /* @__PURE__ */ new Map();
    return (function e11(t11) {
      let n10 = r10.get(t11);
      if (n10 === c8) return new nJ({ type: "lazy", getter: () => r10.get(t11) });
      if (void 0 !== n10) return n10;
      r10.set(t11, c8);
      let a10 = (function(t12) {
        let i11 = t12._zod.def;
        switch (i11.type) {
          case "object": {
            let r11 = i11.shape, n11 = Object.keys(r11), a11 = false, o11 = {};
            for (let t13 of n11) {
              let i12 = e11(r11[t13]);
              i12 !== r11[t13] && (a11 = true), o11[t13] = i12;
            }
            let u10 = i11.catchall;
            return i11.catchall && (u10 = e11(i11.catchall)) !== i11.catchall && (a11 = true), a11 ? F(t12, { ...i11, shape: o11, catchall: u10 }) : t12;
          }
          case "array": {
            let r11 = e11(i11.element);
            return r11 === i11.element ? t12 : F(t12, { ...i11, element: r11 });
          }
          case "tuple": {
            let r11 = i11.items, n11 = false, a11 = [];
            for (let t13 of r11) {
              let i12 = e11(t13);
              i12 !== t13 && (n11 = true), a11.push(i12);
            }
            let o11 = i11.rest;
            return i11.rest && (o11 = e11(i11.rest)) !== i11.rest && (n11 = true), n11 ? F(t12, { ...i11, items: a11, rest: o11 }) : t12;
          }
          case "record":
          case "map": {
            let r11 = e11(i11.keyType), n11 = e11(i11.valueType);
            return r11 === i11.keyType && n11 === i11.valueType ? t12 : F(t12, { ...i11, keyType: r11, valueType: n11 });
          }
          case "set": {
            let r11 = e11(i11.valueType);
            return r11 === i11.valueType ? t12 : F(t12, { ...i11, valueType: r11 });
          }
          case "union": {
            let r11 = i11.options, n11 = false, a11 = [];
            for (let t13 of r11) {
              let i12 = e11(t13);
              i12 !== t13 && (n11 = true), a11.push(i12);
            }
            return n11 ? F(t12, { ...i11, options: a11 }) : t12;
          }
          case "intersection": {
            let r11 = e11(i11.left), n11 = e11(i11.right);
            return r11 === i11.left && n11 === i11.right ? t12 : F(t12, { ...i11, left: r11, right: n11 });
          }
          case "optional":
          case "nullable":
          case "default":
          case "prefault":
          case "catch":
          case "readonly":
          case "nonoptional":
          case "promise":
          case "success": {
            let r11 = e11(i11.innerType);
            return r11 === i11.innerType ? t12 : F(t12, { ...i11, innerType: r11 });
          }
          case "pipe": {
            let r11 = e11(i11.in), n11 = e11(i11.out);
            return r11 === i11.in && n11 === i11.out ? t12 : F(t12, { ...i11, in: r11, out: n11 });
          }
          case "function": {
            let r11 = e11(i11.input), n11 = e11(i11.output);
            return r11 === i11.input && n11 === i11.output ? t12 : F(t12, { ...i11, input: r11, output: n11 });
          }
          case "lazy": {
            let r11 = i11.getter, { _cachedInner: n11, ...a11 } = i11;
            return F(t12, { ...a11, getter: () => e11(r11()) });
          }
          default:
            return t12;
        }
      })(t11), o10 = i10(a10, a10 !== t11);
      return r10.set(t11, o10), o10;
    })(e10);
  }
  function mt(e10) {
    return (function(e11, t10) {
      if (!t10?.length) return e11;
      let i10 = e11._zod.def;
      return F(e11, S(i10, { checks: [...i10.checks ?? [], ...t10] }), { parent: true });
    })(e10.out, e10.checks);
  }
  e.s(["bigint", 0, function(e10) {
    return ox(dc, e10);
  }, "boolean", 0, function(e10) {
    return oy(dl, e10);
  }, "date", 0, function(e10) {
    return oZ(dN, e10);
  }, "number", 0, function(e10) {
    return of(de, e10);
  }, "string", 0, function(e10) {
    return aB(lr, e10);
  }], 887879);
  var mi = e.i(887879);
  e.s(["$brand", 0, eR, "$input", 0, al, "$output", 0, as, "INVALID", 0, af, "NEVER", 0, eE, "TimePrecision", 0, ou, "ZodAny", 0, dx, "ZodArray", 0, dA, "ZodBase64", 0, lK, "ZodBase64URL", 0, lG, "ZodBigInt", 0, dc, "ZodBigIntFormat", 0, df, "ZodBoolean", 0, dl, "ZodCIDRv4", 0, lJ, "ZodCIDRv6", 0, lV, "ZodCUID", 0, lS, "ZodCUID2", 0, lU, "ZodCatch", 0, c$, "ZodCodec", 0, ck, "ZodCompileAsyncError", 0, av, "ZodCompileUnsupportedError", 0, ag, "ZodCreditCard", 0, lH, "ZodCustom", 0, cT, "ZodCustomStringFormat", 0, l2, "ZodDate", 0, dN, "ZodDefault", 0, cl, "ZodDiscriminatedUnion", 0, dF, "ZodE164", 0, lq, "ZodEmail", 0, ld, "ZodEmoji", 0, lx, "ZodEnum", 0, d1, "ZodError", 0, sq, "ZodExactOptional", 0, cn, "ZodFile", 0, d3, "ZodFirstPartyTypeKind", 0, n9, "ZodFunction", 0, cP, "ZodGUID", 0, lm, "ZodIBAN", 0, l0, "ZodIPv4", 0, lE, "ZodIPv6", 0, lR, "ZodISODate", 0, lu, "ZodISODateTime", 0, lo, "ZodISODuration", 0, ll, "ZodISOTime", 0, ls, "ZodInstanceOf", 0, cJ, "ZodIntersection", 0, dB, "ZodIssueCode", 0, cX, "ZodJWT", 0, l6, "ZodKSUID", 0, lj, "ZodLazy", 0, cD, "ZodLiteral", 0, d7, "ZodMAC", 0, lL, "ZodMap", 0, dQ, "ZodNaN", 0, c_, "ZodNanoID", 0, lI, "ZodNever", 0, dS, "ZodNonOptional", 0, cf, "ZodNull", 0, dy, "ZodNullable", 0, co, "ZodNumber", 0, de, "ZodNumberFormat", 0, di, "ZodObject", 0, dP, "ZodOptional", 0, ci, "ZodPipe", 0, cb, "ZodPrefault", 0, cc, "ZodPreprocess", 0, cS, "ZodPromise", 0, cZ, "ZodReadonly", 0, cz, "ZodRealError", 0, sY, "ZodRecord", 0, dX, "ZodSet", 0, d4, "ZodString", 0, lr, "ZodStringFormat", 0, la, "ZodSuccess", 0, cv, "ZodSymbol", 0, dg, "ZodTemplateLiteral", 0, cO, "ZodTransform", 0, ce, "ZodTuple", 0, dW, "ZodType", 0, lt, "ZodULID", 0, lN, "ZodURL", 0, l_, "ZodUUID", 0, lp, "ZodUndefined", 0, dh, "ZodUnion", 0, dC, "ZodUnknown", 0, dI, "ZodVoid", 0, dU, "ZodXID", 0, lA, "ZodXor", 0, dM, "_ZodString", 0, li, "_default", 0, cd, "_function", 0, cE, "any", 0, dk, "array", 0, dZ, "base64", 0, lW, "base64url", 0, lX, "bigint", 0, dm, "boolean", 0, dd, "catch", 0, ch, "check", 0, cL, "cidrv4", 0, lF, "cidrv6", 0, lB, "clone", 0, F, "codec", 0, cI, "coerce", 0, mi, "compile", 0, a$, "config", 0, eV, "core", 0, sV, "creditCard", 0, lQ, "cuid", 0, lz, "cuid2", 0, lO, "currencyCode", 0, l3, "custom", 0, cC, "date", 0, dD, "decode", 0, s1, "decodeAsync", 0, s9, "deepPartial", 0, function(e10) {
    return me(e10, { object: (e11) => e11.partial(), union: (e11) => {
      let t10 = e11._zod.def;
      return void 0 === t10.discriminator ? e11 : dR(t10.options);
    } });
  }, "describe", 0, uN, "discriminatedUnion", 0, dV, "e164", 0, lY, "email", 0, lc, "emoji", 0, lk, "encode", 0, s6, "encodeAsync", 0, s2, "endsWith", 0, o4, "enum", 0, d2, "exactOptional", 0, ca, "file", 0, d8, "flattenError", 0, eY, "float32", 0, dn, "float64", 0, da, "formatError", 0, eH, "fromJSONSchema", 0, function(e10, t10) {
    var i10, r10;
    let n10, a10;
    if ("boolean" == typeof e10) return e10 ? cQ.any() : cQ.never();
    try {
      n10 = JSON.parse(JSON.stringify(e10));
    } catch {
      throw Error("fromJSONSchema input is not valid JSON (possibly cyclic); use $defs/$ref for recursive schemas");
    }
    let o10 = { version: (i10 = n10, r10 = t10?.defaultTarget, "https://json-schema.org/draft/2020-12/schema" === (a10 = i10.$schema) ? "draft-2020-12" : "http://json-schema.org/draft-07/schema#" === a10 ? "draft-7" : "http://json-schema.org/draft-04/schema#" === a10 ? "draft-4" : r10 ?? "draft-2020-12"), defs: n10.$defs || n10.definitions || {}, refs: /* @__PURE__ */ new Map(), processing: /* @__PURE__ */ new Set(), rootSchema: n10, registry: t10?.registry ?? am };
    return c3(n10, o10);
  }, "function", 0, cE, "getDiscriminatedOption", 0, r8, "getErrorMap", 0, cY, "globalRegistry", 0, am, "gt", 0, oT, "gte", 0, oL, "guid", 0, lf, "hash", 0, l8, "hex", 0, l5, "hostname", 0, l7, "httpUrl", 0, lb, "iban", 0, l4, "includes", 0, oQ, "input", 0, function(e10) {
    return me(e10, { pipe: (e11) => {
      var t10;
      return (t10 = e11._zod.def).in._zod.traits.has("$ZodTransform") ? mt(t10) : t10.in;
    }, default: (e11, t10) => t10 ? cr(e11._zod.def.innerType) : e11, catch: (e11, t10) => t10 ? e11._zod.def.innerType : e11 });
  }, "instanceof", 0, cF, "int", 0, dr, "int32", 0, du, "int64", 0, dp, "intersection", 0, dK, "invertCodec", 0, cw, "ipv4", 0, lT, "ipv6", 0, lM, "iso", 0, cH, "json", 0, cB, "jwt", 0, l1, "keyof", 0, dj, "ksuid", 0, lP, "lazy", 0, cA, "length", 0, oX, "literal", 0, d5, "locales", 0, au, "looseObject", 0, dL, "looseRecord", 0, dH, "lowercase", 0, oY, "lt", 0, oP, "lte", 0, oE, "mac", 0, lC, "map", 0, d0, "maxLength", 0, oW, "maxSize", 0, oV, "memoizer", 0, n4, "meta", 0, uD, "mime", 0, o2, "minLength", 0, oG, "minSize", 0, oB, "multipleOf", 0, oF, "nan", 0, cy, "nanoid", 0, lw, "nativeEnum", 0, d9, "negative", 0, oR, "never", 0, dz, "nonnegative", 0, oJ, "nonoptional", 0, cp, "nonpositive", 0, oM, "normalize", 0, o7, "null", 0, db, "nullable", 0, cu, "nullish", 0, cs, "number", 0, dt, "object", 0, dE, "optional", 0, cr, "output", 0, function(e10) {
    return me(e10, { pipe: (e11) => mt(e11._zod.def), prefault: (e11, t10) => t10 ? e11._zod.def.innerType : e11 });
  }, "overwrite", 0, o9, "parse", 0, sH, "parseAsync", 0, sQ, "partialRecord", 0, dY, "pipe", 0, cx, "positive", 0, oC, "prefault", 0, cm, "preprocess", 0, cK, "prettifyError", 0, e4, "promise", 0, cj, "properties", 0, o1, "property", 0, o6, "readonly", 0, cU, "record", 0, dq, "refine", 0, cR, "regex", 0, oq, "regexes", () => sB, "registry", 0, ac, "safeDecode", 0, s5, "safeDecodeAsync", 0, s8, "safeEncode", 0, s7, "safeEncodeAsync", 0, s3, "safeParse", 0, s0, "safeParseAsync", 0, s4, "set", 0, d6, "setErrorMap", 0, cq, "size", 0, oK, "slugify", 0, ue, "startsWith", 0, o0, "strictObject", 0, dT, "string", 0, ln, "stringFormat", 0, l9, "stringbool", 0, cV, "success", 0, cg, "superRefine", 0, cM, "symbol", 0, d$, "templateLiteral", 0, cN, "toJSONSchema", 0, sJ, "toLowerCase", 0, o3, "toUpperCase", 0, o8, "toZod", 0, a, "transform", 0, ct, "treeifyError", 0, eQ, "trim", 0, o5, "tuple", 0, dG, "uint32", 0, ds, "uint64", 0, dv, "ulid", 0, lD, "undefined", 0, d_, "union", 0, dR, "unknown", 0, dw, "uppercase", 0, oH, "url", 0, ly, "util", () => sK, "uuid", 0, lv, "uuidv4", 0, lg, "uuidv6", 0, l$, "uuidv7", 0, lh, "validate", 0, tn, "validateAsync", 0, ta, "void", 0, dO, "withParser", 0, ah, "xid", 0, lZ, "xor", 0, dJ], 345444);
}, 400468, (e) => {
  "use strict";
  var t = e.i(345444);
  e.s(["z", 0, t]);
}, 236999, (e) => {
  "use strict";
  var t = e.i(345444);
  e.s(["z", 0, t]);
}, 379527, (e) => {
  "use strict";
  var t = e.i(345444);
  e.s(["z", 0, t]);
}, 961260, (e) => {
  "use strict";
  var t = e.i(345444);
  e.s(["z", 0, t]);
}, 829549, (e) => {
  "use strict";
  var t = e.i(345444);
  e.s(["z", 0, t]);
}, 559862, (e) => {
  "use strict";
  var t = e.i(345444);
  e.s(["z", 0, t]);
}, 405054, 910175, (e) => {
  "use strict";
  var t = e.i(308254);
  let i = { ar: "private_beta", bg: "public_beta", bs: "public_beta", cs: "public_beta", da: "public_beta", de: "public_beta", en: "ga", el: "public_beta", es: "ga", et: "public_beta", fa: "private_beta", fi: "public_beta", fr: "ga", he: "private_beta", hi: "public_beta", hr: "public_beta", hu: "public_beta", id: "public_beta", it: "public_beta", ja: "ga", kn: "public_beta", ko: "ga", lt: "public_beta", lv: "public_beta", nl: "public_beta", no: "public_beta", pl: "public_beta", "pt-br": "ga", ro: "public_beta", ru: "public_beta", sl: "public_beta", sq: "public_beta", sr: "public_beta", sv: "public_beta", th: "public_beta", tl: "public_beta", tr: "public_beta", uk: "public_beta", ur: "private_beta", uz: "public_beta", vi: "public_beta", "zh-cn": "ga", "zh-tw": "ga" };
  e.s(["O", 0, i, "A", 0, ["en", "es", "ja", "ko", "fr", "pt-br", "zh-cn", "zh-tw", "de", "ar"]], 910175);
  let r = () => window.navigator.language.toLowerCase(), n = (e2) => {
    if (e2) {
      let i2 = e2.toLowerCase();
      if (t.SUPPORTED_LOCALE_KEYS.includes(i2)) return i2;
      if (void 0 !== t.FALLBACK_LOCALES[i2]) return t.FALLBACK_LOCALES[i2];
    }
    return t.DEFAULT_GAMMA_LOCALE;
  };
  e.s(["s", 0, () => n(r()), "_", 0, n, "l", 0, (e2 = "") => {
    let i2 = e2.toLowerCase().trim();
    return t.SUPPORTED_LOCALE_KEYS.includes(i2) || void 0 !== t.FALLBACK_LOCALES[i2];
  }, "q", 0, () => {
    let e2 = r();
    return "ga" === i[t.SUPPORTED_LOCALE_KEYS.includes(e2) ? e2 : t.FALLBACK_LOCALES[e2]];
  }], 405054);
}, 905506, 274970, (e) => {
  "use strict";
  let t, i, r, n, a, o;
  e.i(84723), e.i(267158), e.i(512164), e.i(437769), e.i(497980), e.i(45652), e.i(576032);
  var u = e.i(191788);
  e.i(867752);
  var s = e.i(979021);
  let l = (t = false, i = false, r = null, n = /* @__PURE__ */ new Set(), a = () => {
    n.forEach((e2) => {
      try {
        e2(i);
      } catch (e3) {
        console.error(e3);
      }
    });
  }, o = (0, s.default)(() => {
    i = true, a(), r && (clearTimeout(r), r = null), r = setTimeout(() => {
      i = false, a(), r = null;
    }, 350);
  }, 250, { leading: true, trailing: true, maxWait: 250 }), function() {
    let [e2, r2] = (0, u.useState)(i);
    return (0, u.useEffect)(() => (n.add(r2), t || (window.addEventListener("resize", o), t = true), () => {
      n.delete(r2), 0 === n.size && (window?.removeEventListener("resize", o), t = false);
    }), []), e2;
  });
  e.s(["f", 0, l], 274970), e.s([], 905506);
}, 84723, 267158, 512164, 437769, 497980, (e) => {
  "use strict";
  var t = e.i(620020), i = e.i(979021), r = e.i(131254), n = e.i(191788);
  e.s(["C", 0, function(e2, t2, r2) {
    let a2 = (0, n.useMemo)(() => (0, i.default)(e2, t2, r2), [e2, t2, r2]);
    return (0, n.useEffect)(() => () => a2.cancel(), [a2]), a2;
  }, "V", 0, (e2, t2) => {
    let r2 = (0, n.useRef)(null);
    return (0, n.useEffect)(() => {
      r2.current = e2;
    }, [e2]), (0, n.useMemo)(() => (0, i.default)((e3) => {
      r2.current?.(e3);
    }, t2), []);
  }, "p", 0, function(e2, i2) {
    let r2 = (0, t.f)();
    (0, n.useEffect)(() => {
      i2 && r2({ title: e2, description: `${i2.message}.`, status: "error", duration: 5e3, isClosable: true, position: "top" });
    }, [e2, r2, i2]);
  }, "m", 0, function(e2, t2, i2) {
    let [a2, o2] = (0, n.useState)(() => (0, r.default)(e2, t2, i2));
    return (0, n.useEffect)(() => {
      let n2 = (0, r.default)(e2, t2, i2);
      return o2(() => n2), () => n2.cancel();
    }, [e2, t2, i2]), a2;
  }], 84723), e.s(["f", 0, (e2, t2, i2, r2 = true) => {
    let a2 = (0, n.useRef)(i2 || []), o2 = a2.current === i2 && r2 || !a2.current.every((e3, t3) => e3 === i2[t3]);
    a2.current = i2;
    let u2 = t2.map(() => null);
    return (0, n.useEffect)(o2 ? e2 : () => {
    }, o2 ? t2 : u2);
  }], 267158);
  var a = e.i(256266);
  let o = ({ enterDelay: e2 = 0, leaveDelay: t2 = 0, disabled: i2 = (0, a.r)() || false }) => {
    let [r2, o2] = (0, n.useState)(null), u2 = (0, n.useRef)(null), s2 = (0, n.useRef)(null), l = (0, n.useRef)(null), d = (0, n.useCallback)(() => {
      u2.current && (clearTimeout(u2.current), u2.current = null), l.current && clearTimeout(l.current), s2.current = window.setTimeout(() => {
        o2(true);
      }, e2);
    }, [e2]), c = (0, n.useCallback)(() => {
      s2.current && clearTimeout(s2.current), l.current = window.setTimeout(() => {
        o2(false);
      }, t2);
    }, [t2]);
    return (0, n.useEffect)(() => {
      i2 && o2(false);
    }, [i2]), { onMouseOver: i2 ? void 0 : d, onMouseOut: i2 ? void 0 : c, delayedClose: (0, n.useCallback)((e3) => {
      u2.current = window.setTimeout(() => {
        s2.current && (clearTimeout(s2.current), s2.current = null), o2(false);
      }, e3);
    }, []), isHovering: r2 };
  };
  e.s(["V", 0, function() {
    let [e2, t2] = (0, n.useState)(false), i2 = (0, n.useRef)(null), r2 = () => t2(true), a2 = () => t2(false);
    return (0, n.useEffect)(() => {
      let e3 = i2.current;
      return e3 ? (e3.addEventListener("mouseenter", r2), e3.addEventListener("mouseleave", a2), () => {
        e3.removeEventListener("mouseenter", r2), e3.removeEventListener("mouseleave", a2);
      }) : () => {
      };
    }, [i2.current]), [i2, e2];
  }, "z", 0, o], 512164);
  var u = e.i(467868);
  let s = { enterDelay: 100, leaveDelay: 50, gutter: 16, placement: "top", flip: true };
  e.s(["b", 0, { initial: { opacity: 0 }, animate: { opacity: 1, transition: { delay: 0.1, duration: 0.2 } }, exit: { opacity: 0 }, transition: { duration: 0.2 } }, "t", 0, (e2) => {
    let t2 = { ...s, ...e2 }, { update: i2, referenceRef: r2, popperRef: a2, getPopperProps: l } = (0, u.f)(t2), { disabled: d, enterDelay: c, leaveDelay: m } = t2, { isHovering: f, onMouseOut: p, onMouseOver: v } = o({ disabled: d, enterDelay: c, leaveDelay: m });
    return (0, n.useEffect)(() => {
      f && i2 && i2();
    }, [f, i2]), { referenceRef: r2, popperRef: a2, isHovering: f, onMouseOver: v, onMouseOut: p, getPopperProps: l };
  }], 437769), e.s(["f", 0, (e2, { predicate: t2, onload: i2 = null, onerror: r2 }) => {
    (0, n.useEffect)(() => {
      if (t2?.() === false) return;
      let n2 = document.createElement("script");
      return n2.src = e2, n2.async = true, n2.defer = true, n2.onload = i2, n2.onerror = (e3) => {
        console.error(`Failed to load script from ${e3.target.src}`), r2?.(e3);
      }, document.body.appendChild(n2), () => {
        document.body.removeChild(n2);
      };
    }, [e2, t2, i2, r2]);
  }], 497980);
}, 45652, (e) => {
  "use strict";
  var t = e.i(191788);
  let i = false;
  e.s(["d", 0, () => {
    (0, t.useEffect)(() => {
      i = true;
    }, []);
  }, "Q", 0, () => {
    let [e2, r] = (0, t.useState)(i);
    return (0, t.useEffect)(() => r(true), []), e2;
  }]);
}, 576032, (e) => {
  "use strict";
  var t = e.i(191788);
  e.s(["f", 0, function(e2, i) {
    let [r, n] = (0, t.useState)(e2);
    return (0, t.useEffect)(() => {
      let t2 = setTimeout(() => {
        n(e2);
      }, i);
      return () => {
        clearTimeout(t2);
      };
    }, [e2, i]), r;
  }]);
}, 308254, (e, t, i) => {
  "use strict";
  Object.defineProperty(i, "__esModule", { value: true }), i.FALLBACK_LOCALES = i.SUPPORTED_LOCALE_KEYS = i.DEFAULT_GAMMA_LOCALE = i.PSEUDO_LOCALE_KEY = void 0, i.PSEUDO_LOCALE_KEY = "pseudo-LOCALE", i.DEFAULT_GAMMA_LOCALE = "en", i.SUPPORTED_LOCALE_KEYS = [i.DEFAULT_GAMMA_LOCALE, "ar", "bg", "bs", "cs", "da", "de", "el", "es", "et", "fa", "fi", "fr", "he", "hi", "hr", "hu", "id", "it", "ja", "kn", "ko", "lt", "lv", "nl", "no", "pl", "pt-br", "ro", "ru", "sl", "sq", "sr", "sv", "th", "tl", "tr", "ur", "uk", "uz", "vi", "zh-cn", "zh-tw", i.PSEUDO_LOCALE_KEY], i.FALLBACK_LOCALES = { default: i.DEFAULT_GAMMA_LOCALE, PSEUDO_LOCALE_KEY: i.DEFAULT_GAMMA_LOCALE, "de-at": "de", "de-be": "de", "de-li": "de", "de-lu": "de", "de-ch": "de", "ja-jp": "ja", "ko-kr": "ko", "fr-be": "fr", "fr-ca": "fr", "fr-ch": "fr", "fr-fr": "fr", "fr-lu": "fr", "fr-mc": "fr", "pt-pt": "pt-br", "zh-hans": "zh-cn", "zh-sg": "zh-cn", zh: "zh-cn", "zh-hant": "zh-tw", "zh-hk": "zh-tw", "zh-mo": "zh-tw", "es-ar": "es", "es-bo": "es", "es-cl": "es", "es-co": "es", "es-cr": "es", "es-do": "es", "es-ec": "es", "es-es": "es", "es-gt": "es", "es-hn": "es", "es-mx": "es", "es-ni": "es", "es-pa": "es", "es-pe": "es", "es-pr": "es", "es-py": "es", "es-sv": "es", "es-uy": "es", "es-ve": "es" };
}]);
