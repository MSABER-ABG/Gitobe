;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "2b9e5cc7-703d-f934-96a0-0392c60a2f74");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 60944, (e) => {
  "use strict";
  let n, t = Array(128).fill(void 0);
  t.push(void 0, null, true, false);
  let r = t.length;
  function _(e2) {
    let n2 = t[e2];
    return e2 < 132 || (t[e2] = r, r = e2), n2;
  }
  let i = 0, o = null;
  function d() {
    return (null === o || 0 === o.byteLength) && (o = new Uint8Array(n.memory.buffer)), o;
  }
  let l = new ("u" < typeof TextEncoder ? (0, module.require)("util").TextEncoder : TextEncoder)("utf-8"), a = "function" == typeof l.encodeInto ? function(e2, n2) {
    return l.encodeInto(e2, n2);
  } : function(e2, n2) {
    let t2 = l.encode(e2);
    return n2.set(t2), { read: e2.length, written: t2.length };
  };
  function b(e2, n2, t2) {
    if (void 0 === t2) {
      let t3 = l.encode(e2), r3 = n2(t3.length);
      return d().subarray(r3, r3 + t3.length).set(t3), i = t3.length, r3;
    }
    let r2 = e2.length, _2 = n2(r2), o2 = d(), b2 = 0;
    for (; b2 < r2; b2++) {
      let n3 = e2.charCodeAt(b2);
      if (n3 > 127) break;
      o2[_2 + b2] = n3;
    }
    if (b2 !== r2) {
      0 !== b2 && (e2 = e2.slice(b2)), _2 = t2(_2, r2, r2 = b2 + 3 * e2.length);
      let n3 = a(e2, d().subarray(_2 + b2, _2 + r2));
      b2 += n3.written;
    }
    return i = b2, _2;
  }
  let u = null;
  function s() {
    return (null === u || 0 === u.byteLength) && (u = new Int32Array(n.memory.buffer)), u;
  }
  let c = new ("u" < typeof TextDecoder ? (0, module.require)("util").TextDecoder : TextDecoder)("utf-8", { ignoreBOM: true, fatal: true });
  function p(e2, n2) {
    return c.decode(d().subarray(e2, e2 + n2));
  }
  function g(e2) {
    r === t.length && t.push(t.length + 1);
    let n2 = r;
    return r = t[n2], t[n2] = e2, n2;
  }
  c.decode();
  let w = null;
  function f() {
    return (null === w || 0 === w.byteLength) && (w = new Uint32Array(n.memory.buffer)), w;
  }
  function y(e2, n2) {
    return f().subarray(e2 / 4, e2 / 4 + n2);
  }
  function k(e2, n2) {
    return d().subarray(e2 / 1, e2 / 1 + n2);
  }
  function h(e2, t2) {
    if (null == n) throw Error("@dqbd/tiktoken: WASM binary has not been propery initialized.");
    try {
      let d2 = n.__wbindgen_add_to_stack_pointer(-16), l2 = b(e2, n.__wbindgen_export_0, n.__wbindgen_export_1), a2 = i;
      n.get_encoding(d2, l2, a2, g(t2));
      var r2 = s()[d2 / 4 + 0], o2 = s()[d2 / 4 + 1];
      if (s()[d2 / 4 + 2]) throw _(o2);
      return A.__wrap(r2);
    } finally {
      n.__wbindgen_add_to_stack_pointer(16);
    }
  }
  function x(e2, t2) {
    try {
      return e2.apply(this, t2);
    } catch (e3) {
      n.__wbindgen_export_3(g(e3));
    }
  }
  class A {
    static __wrap(e2) {
      let n2 = Object.create(A.prototype);
      return n2.ptr = e2, n2;
    }
    __destroy_into_raw() {
      let e2 = this.ptr;
      return this.ptr = 0, e2;
    }
    free() {
      if (null == n) throw Error("@dqbd/tiktoken: WASM binary has not been propery initialized.");
      let e2 = this.__destroy_into_raw();
      n.__wbg_tiktoken_free(e2);
    }
    constructor(e2, t2, r2) {
      if (null == n) throw Error("@dqbd/tiktoken: WASM binary has not been propery initialized.");
      let _2 = b(e2, n.__wbindgen_export_0, n.__wbindgen_export_1), o2 = i, d2 = b(r2, n.__wbindgen_export_0, n.__wbindgen_export_1), l2 = i, a2 = n.tiktoken_new(_2, o2, g(t2), d2, l2);
      return A.__wrap(a2);
    }
    get name() {
      try {
        let r2, _2 = n.__wbindgen_add_to_stack_pointer(-16);
        n.tiktoken_name(_2, this.ptr);
        var e2 = s()[_2 / 4 + 0], t2 = s()[_2 / 4 + 1];
        return 0 !== e2 && (r2 = p(e2, t2).slice(), n.__wbindgen_export_2(e2, +t2)), r2;
      } finally {
        n.__wbindgen_add_to_stack_pointer(16);
      }
    }
    encode(e2, t2, r2) {
      if (null == n) throw Error("@dqbd/tiktoken: WASM binary has not been propery initialized.");
      try {
        let u2 = n.__wbindgen_add_to_stack_pointer(-16), c2 = b(e2, n.__wbindgen_export_0, n.__wbindgen_export_1), p2 = i;
        n.tiktoken_encode(u2, this.ptr, c2, p2, g(t2), g(r2));
        var o2 = s()[u2 / 4 + 0], d2 = s()[u2 / 4 + 1], l2 = s()[u2 / 4 + 2];
        if (s()[u2 / 4 + 3]) throw _(l2);
        var a2 = y(o2, d2).slice();
        return n.__wbindgen_export_2(o2, 4 * d2), a2;
      } finally {
        n.__wbindgen_add_to_stack_pointer(16);
      }
    }
    encode_ordinary(e2) {
      if (null == n) throw Error("@dqbd/tiktoken: WASM binary has not been propery initialized.");
      try {
        let o2 = n.__wbindgen_add_to_stack_pointer(-16), d2 = b(e2, n.__wbindgen_export_0, n.__wbindgen_export_1), l2 = i;
        n.tiktoken_encode_ordinary(o2, this.ptr, d2, l2);
        var t2 = s()[o2 / 4 + 0], r2 = s()[o2 / 4 + 1], _2 = y(t2, r2).slice();
        return n.__wbindgen_export_2(t2, 4 * r2), _2;
      } finally {
        n.__wbindgen_add_to_stack_pointer(16);
      }
    }
    encode_with_unstable(e2, t2, r2) {
      if (null == n) throw Error("@dqbd/tiktoken: WASM binary has not been propery initialized.");
      try {
        let l2 = n.__wbindgen_add_to_stack_pointer(-16), a2 = b(e2, n.__wbindgen_export_0, n.__wbindgen_export_1), u2 = i;
        n.tiktoken_encode_with_unstable(l2, this.ptr, a2, u2, g(t2), g(r2));
        var o2 = s()[l2 / 4 + 0], d2 = s()[l2 / 4 + 1];
        if (s()[l2 / 4 + 2]) throw _(d2);
        return _(o2);
      } finally {
        n.__wbindgen_add_to_stack_pointer(16);
      }
    }
    encode_single_token(e2) {
      let t2;
      if (null == n) throw Error("@dqbd/tiktoken: WASM binary has not been propery initialized.");
      let r2 = (t2 = (0, n.__wbindgen_export_0)(+e2.length), d().set(e2, t2 / 1), i = e2.length, t2), _2 = i;
      return n.tiktoken_encode_single_token(this.ptr, r2, _2) >>> 0;
    }
    decode(e2) {
      if (null == n) throw Error("@dqbd/tiktoken: WASM binary has not been propery initialized.");
      try {
        let o2, d2 = n.__wbindgen_add_to_stack_pointer(-16), l2 = (o2 = (0, n.__wbindgen_export_0)(4 * e2.length), f().set(e2, o2 / 4), i = e2.length, o2), a2 = i;
        n.tiktoken_decode(d2, this.ptr, l2, a2);
        var t2 = s()[d2 / 4 + 0], r2 = s()[d2 / 4 + 1], _2 = k(t2, r2).slice();
        return n.__wbindgen_export_2(t2, +r2), _2;
      } finally {
        n.__wbindgen_add_to_stack_pointer(16);
      }
    }
    decode_single_token_bytes(e2) {
      if (null == n) throw Error("@dqbd/tiktoken: WASM binary has not been propery initialized.");
      try {
        let i2 = n.__wbindgen_add_to_stack_pointer(-16);
        n.tiktoken_decode_single_token_bytes(i2, this.ptr, e2);
        var t2 = s()[i2 / 4 + 0], r2 = s()[i2 / 4 + 1], _2 = k(t2, r2).slice();
        return n.__wbindgen_export_2(t2, +r2), _2;
      } finally {
        n.__wbindgen_add_to_stack_pointer(16);
      }
    }
    token_byte_values() {
      if (null == n) throw Error("@dqbd/tiktoken: WASM binary has not been propery initialized.");
      return _(n.tiktoken_token_byte_values(this.ptr));
    }
  }
  e.s(["Tiktoken", 0, A, "__wbg_parse_3ac95b51fc312db8", 0, function() {
    return x(function(e2, n2) {
      return g(JSON.parse(p(e2, n2)));
    }, arguments);
  }, "__wbg_set_wasm", 0, function(e2) {
    n = e2;
  }, "__wbg_stringify_029a979dfb73aa17", 0, function() {
    return x(function(e2) {
      return g(JSON.stringify(t[e2]));
    }, arguments);
  }, "__wbindgen_error_new", 0, function(e2, n2) {
    return g(Error(p(e2, n2)));
  }, "__wbindgen_is_undefined", 0, function(e2) {
    return void 0 === t[e2];
  }, "__wbindgen_object_drop_ref", 0, function(e2) {
    _(e2);
  }, "__wbindgen_string_get", 0, function(e2, r2) {
    if (null == n) throw Error("@dqbd/tiktoken: WASM binary has not been propery initialized.");
    let _2 = t[r2], o2 = "string" == typeof _2 ? _2 : void 0;
    var d2 = null == o2 ? 0 : b(o2, n.__wbindgen_export_0, n.__wbindgen_export_1), l2 = i;
    s()[e2 / 4 + 1] = l2, s()[e2 / 4 + 0] = d2;
  }, "__wbindgen_throw", 0, function(e2, n2) {
    throw Error(p(e2, n2));
  }, "encoding_for_model", 0, function(e2, t2) {
    if (null == n) throw Error("@dqbd/tiktoken: WASM binary has not been propery initialized.");
    try {
      let d2 = n.__wbindgen_add_to_stack_pointer(-16), l2 = b(e2, n.__wbindgen_export_0, n.__wbindgen_export_1), a2 = i;
      n.encoding_for_model(d2, l2, a2, g(t2));
      var r2 = s()[d2 / 4 + 0], o2 = s()[d2 / 4 + 1];
      if (s()[d2 / 4 + 2]) throw _(o2);
      return A.__wrap(r2);
    } finally {
      n.__wbindgen_add_to_stack_pointer(16);
    }
  }, "get_encoding", 0, h], 871614);
  var v = e.i(871614);
  let m = false;
  async function E(e2) {
    if (m) return v;
    let n2 = await e2({ "./tiktoken_bg.js": v }), t2 = "instance" in n2 && n2.instance instanceof WebAssembly.Instance ? n2.instance : n2 instanceof WebAssembly.Instance ? n2 : null;
    if (null == t2) throw Error("Missing instance");
    return v.__wbg_set_wasm(t2.exports), m = true, v;
  }
  e.s(["get_encoding", 0, h, "init", 0, E], 60944);
}]);
