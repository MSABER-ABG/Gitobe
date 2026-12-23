"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([[26136], { 422: (t, e, n) => {
  let i;
  function r(t2) {
    return (r = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t3) {
      return typeof t3;
    } : function(t3) {
      return t3 && "function" == typeof Symbol && t3.constructor === Symbol && t3 !== Symbol.prototype ? "symbol" : typeof t3;
    })(t2);
  }
  function s(t2, e2, n2) {
    var i2;
    return (i2 = (function(t3, e3) {
      if ("object" != r(t3) || !t3) return t3;
      var n3 = t3[Symbol.toPrimitive];
      if (void 0 !== n3) {
        var i3 = n3.call(t3, e3 || "default");
        if ("object" != r(i3)) return i3;
        throw TypeError("@@toPrimitive must return a primitive value.");
      }
      return ("string" === e3 ? String : Number)(t3);
    })(e2, "string"), (e2 = "symbol" == r(i2) ? i2 : i2 + "") in t2) ? Object.defineProperty(t2, e2, { value: n2, enumerable: true, configurable: true, writable: true }) : t2[e2] = n2, t2;
  }
  n.d(e, { T: () => tl, j: () => Y });
  var a = class {
    requestAnimationFrame(t2) {
      return requestAnimationFrame(t2);
    }
    cancelAnimationFrame(t2) {
      cancelAnimationFrame(t2);
    }
  }, o = class {
    constructor() {
      s(this, "_lastHandleId", 0), s(this, "_lastImmediate", null);
    }
    requestAnimationFrame(t2) {
      return this._lastHandleId >= 9007199254740992 - 1 && (this._lastHandleId = 0), this._lastHandleId += 1, this._lastImmediate = setImmediate(() => {
        t2(performance.now());
      }), this._lastHandleId;
    }
    cancelAnimationFrame(t2) {
      this._lastImmediate && clearImmediate(this._lastImmediate);
    }
  }, _ = class {
    constructor() {
      s(this, "_strategy", void 0), this._strategy = "function" == typeof requestAnimationFrame ? new a() : new o();
    }
    requestAnimationFrame(t2) {
      return this._strategy.requestAnimationFrame(t2);
    }
    cancelAnimationFrame(t2) {
      this._strategy.cancelAnimationFrame(t2);
    }
  };
  let d = "u" > typeof window && void 0 !== window.document, l = new Uint8Array([80, 75, 3, 4]), h = ["v", "ip", "op", "layers", "fr", "w", "h"], c = Array(128).fill(void 0);
  c.push(void 0, null, true, false);
  let u = c.length;
  function p(t2) {
    u === c.length && c.push(c.length + 1);
    let e2 = u;
    return u = c[e2], c[e2] = t2, e2;
  }
  function g(t2, e2) {
    try {
      return t2.apply(this, e2);
    } catch (t3) {
      i.__wbindgen_export_0(p(t3));
    }
  }
  let m = 0, w = null;
  function f() {
    return (null === w || 0 === w.byteLength) && (w = new Uint8Array(i.memory.buffer)), w;
  }
  let b = "u" > typeof TextEncoder ? new TextEncoder("utf-8") : { encode: () => {
    throw Error("TextEncoder not available");
  } }, v = "function" == typeof b.encodeInto ? function(t2, e2) {
    return b.encodeInto(t2, e2);
  } : function(t2, e2) {
    let n2 = b.encode(t2);
    return e2.set(n2), { read: t2.length, written: n2.length };
  };
  function y(t2, e2, n2) {
    if (void 0 === n2) {
      let n3 = b.encode(t2), i3 = e2(n3.length, 1) >>> 0;
      return f().subarray(i3, i3 + n3.length).set(n3), m = n3.length, i3;
    }
    let i2 = t2.length, r2 = e2(i2, 1) >>> 0, s2 = f(), a2 = 0;
    for (; a2 < i2; a2++) {
      let e3 = t2.charCodeAt(a2);
      if (e3 > 127) break;
      s2[r2 + a2] = e3;
    }
    if (a2 !== i2) {
      0 !== a2 && (t2 = t2.slice(a2)), r2 = n2(r2, i2, i2 = a2 + 3 * t2.length, 1) >>> 0;
      let e3 = v(t2, f().subarray(r2 + a2, r2 + i2));
      a2 += e3.written, r2 = n2(r2, i2, a2, 1) >>> 0;
    }
    return m = a2, r2;
  }
  let L = null;
  function C() {
    return (null === L || true === L.buffer.detached || void 0 === L.buffer.detached && L.buffer !== i.memory.buffer) && (L = new DataView(i.memory.buffer)), L;
  }
  let I = "u" > typeof TextDecoder ? new TextDecoder("utf-8", { ignoreBOM: true, fatal: true }) : { decode: () => {
    throw Error("TextDecoder not available");
  } };
  function M(t2, e2) {
    return t2 >>>= 0, I.decode(f().subarray(t2, t2 + e2));
  }
  function S(t2) {
    let e2 = c[t2];
    return t2 < 132 || (c[t2] = u, u = t2), e2;
  }
  "u" > typeof TextDecoder && I.decode();
  function E(t2, e2) {
    let n2 = e2(+t2.length, 1) >>> 0;
    return f().set(t2, n2 / 1), m = t2.length, n2;
  }
  let x = null;
  function k(t2, e2) {
    let n2 = e2(4 * t2.length, 4) >>> 0;
    return ((null === x || 0 === x.byteLength) && (x = new Float32Array(i.memory.buffer)), x).set(t2, n2 / 4), m = t2.length, n2;
  }
  let P = Object.freeze({ Forward: 0, 0: "Forward", Reverse: 1, 1: "Reverse", Bounce: 2, 2: "Bounce", ReverseBounce: 3, 3: "ReverseBounce" }), O = Object.freeze({ Idle: 0, 0: "Idle", Playing: 1, 1: "Playing", Paused: 2, 2: "Paused", Stopped: 3, 3: "Stopped", Tweening: 4, 4: "Tweening" }), A = typeof FinalizationRegistry > "u" ? { register: () => {
  }, unregister: () => {
  } } : new FinalizationRegistry((t2) => i.__wbg_dotlottieplayerwasm_free(t2 >>> 0, 1));
  var F = class {
    __destroy_into_raw() {
      let t2 = this.__wbg_ptr;
      return this.__wbg_ptr = 0, A.unregister(this), t2;
    }
    free() {
      let t2 = this.__destroy_into_raw();
      i.__wbg_dotlottieplayerwasm_free(t2, 0);
    }
    clear_slot(t2) {
      let e2 = y(t2, i.__wbindgen_export_1, i.__wbindgen_export_2), n2 = m;
      return 0 !== i.dotlottieplayerwasm_clear_slot(this.__wbg_ptr, e2, n2);
    }
    layout_fit() {
      let t2, e2;
      try {
        let s2 = i.__wbindgen_add_to_stack_pointer(-16);
        i.dotlottieplayerwasm_layout_fit(s2, this.__wbg_ptr);
        var n2 = C().getInt32(s2 + 0, true), r2 = C().getInt32(s2 + 4, true);
        return t2 = n2, e2 = r2, M(n2, r2);
      } finally {
        i.__wbindgen_add_to_stack_pointer(16), i.__wbindgen_export_3(t2, e2, 1);
      }
    }
    loop_count() {
      return i.dotlottieplayerwasm_loop_count(this.__wbg_ptr) >>> 0;
    }
    poll_event() {
      return S(i.dotlottieplayerwasm_poll_event(this.__wbg_ptr));
    }
    reset_slot(t2) {
      let e2 = y(t2, i.__wbindgen_export_1, i.__wbindgen_export_2), n2 = m;
      return 0 !== i.dotlottieplayerwasm_reset_slot(this.__wbg_ptr, e2, n2);
    }
    set_layout(t2, e2, n2) {
      let r2 = y(t2, i.__wbindgen_export_1, i.__wbindgen_export_2), s2 = m;
      return 0 !== i.dotlottieplayerwasm_set_layout(this.__wbg_ptr, r2, s2, e2, n2);
    }
    set_marker(t2) {
      let e2 = y(t2, i.__wbindgen_export_1, i.__wbindgen_export_2), n2 = m;
      i.dotlottieplayerwasm_set_marker(this.__wbg_ptr, e2, n2);
    }
    clear_slots() {
      return 0 !== i.dotlottieplayerwasm_clear_slots(this.__wbg_ptr);
    }
    is_complete() {
      return 0 !== i.dotlottieplayerwasm_is_complete(this.__wbg_ptr);
    }
    reset_slots() {
      return 0 !== i.dotlottieplayerwasm_reset_slots(this.__wbg_ptr);
    }
    reset_theme() {
      return 0 !== i.dotlottieplayerwasm_reset_theme(this.__wbg_ptr);
    }
    segment_end() {
      return i.dotlottieplayerwasm_segment_end(this.__wbg_ptr);
    }
    set_quality(t2) {
      return 0 !== i.dotlottieplayerwasm_set_quality(this.__wbg_ptr, t2);
    }
    set_segment(t2, e2) {
      return 0 !== i.dotlottieplayerwasm_set_segment(this.__wbg_ptr, t2, e2);
    }
    sm_set_seed(t2) {
      return 0 !== i.dotlottieplayerwasm_sm_set_seed(this.__wbg_ptr, t2);
    }
    static unload_font(t2) {
      let e2 = y(t2, i.__wbindgen_export_1, i.__wbindgen_export_2), n2 = m;
      return 0 !== i.dotlottieplayerwasm_unload_font(e2, n2);
    }
    animation_id() {
      try {
        let n2, r2 = i.__wbindgen_add_to_stack_pointer(-16);
        i.dotlottieplayerwasm_animation_id(r2, this.__wbg_ptr);
        var t2 = C().getInt32(r2 + 0, true), e2 = C().getInt32(r2 + 4, true);
        return 0 !== t2 && (n2 = M(t2, e2).slice(), i.__wbindgen_export_3(t2, +e2, 1)), n2;
      } finally {
        i.__wbindgen_add_to_stack_pointer(16);
      }
    }
    audio_volume() {
      return i.dotlottieplayerwasm_audio_volume(this.__wbg_ptr);
    }
    background_a() {
      return i.dotlottieplayerwasm_background_a(this.__wbg_ptr);
    }
    background_b() {
      return i.dotlottieplayerwasm_background_b(this.__wbg_ptr);
    }
    background_g() {
      return i.dotlottieplayerwasm_background_g(this.__wbg_ptr);
    }
    background_r() {
      return i.dotlottieplayerwasm_background_r(this.__wbg_ptr);
    }
    clear_marker() {
      i.dotlottieplayerwasm_clear_marker(this.__wbg_ptr);
    }
    emit_on_loop() {
      i.dotlottieplayerwasm_emit_on_loop(this.__wbg_ptr);
    }
    get_slot_ids() {
      return S(i.dotlottieplayerwasm_get_slot_ids(this.__wbg_ptr));
    }
    get_slot_str(t2) {
      try {
        let r2, s2 = i.__wbindgen_add_to_stack_pointer(-16), a2 = y(t2, i.__wbindgen_export_1, i.__wbindgen_export_2), o2 = m;
        i.dotlottieplayerwasm_get_slot_str(s2, this.__wbg_ptr, a2, o2);
        var e2 = C().getInt32(s2 + 0, true), n2 = C().getInt32(s2 + 4, true);
        return 0 !== e2 && (r2 = M(e2, n2).slice(), i.__wbindgen_export_3(e2, +n2, 1)), r2;
      } finally {
        i.__wbindgen_add_to_stack_pointer(16);
      }
    }
    marker_names() {
      return S(i.dotlottieplayerwasm_marker_names(this.__wbg_ptr));
    }
    set_autoplay(t2) {
      i.dotlottieplayerwasm_set_autoplay(this.__wbg_ptr, t2);
    }
    set_slot_str(t2, e2) {
      let n2 = y(t2, i.__wbindgen_export_1, i.__wbindgen_export_2), r2 = m, s2 = y(e2, i.__wbindgen_export_1, i.__wbindgen_export_2), a2 = m;
      return 0 !== i.dotlottieplayerwasm_set_slot_str(this.__wbg_ptr, n2, r2, s2, a2);
    }
    set_viewport(t2, e2, n2, r2) {
      return 0 !== i.dotlottieplayerwasm_set_viewport(this.__wbg_ptr, t2, e2, n2, r2);
    }
    total_frames() {
      return i.dotlottieplayerwasm_total_frames(this.__wbg_ptr);
    }
    clear_segment() {
      return 0 !== i.dotlottieplayerwasm_clear_segment(this.__wbg_ptr);
    }
    current_frame() {
      return i.dotlottieplayerwasm_current_frame(this.__wbg_ptr);
    }
    get_slot_type(t2) {
      try {
        let r2, s2 = i.__wbindgen_add_to_stack_pointer(-16), a2 = y(t2, i.__wbindgen_export_1, i.__wbindgen_export_2), o2 = m;
        i.dotlottieplayerwasm_get_slot_type(s2, this.__wbg_ptr, a2, o2);
        var e2 = C().getInt32(s2 + 0, true), n2 = C().getInt32(s2 + 4, true);
        return 0 !== e2 && (r2 = M(e2, n2).slice(), i.__wbindgen_export_3(e2, +n2, 1)), r2;
      } finally {
        i.__wbindgen_add_to_stack_pointer(16);
      }
    }
    get_slots_str() {
      let t2, e2;
      try {
        let s2 = i.__wbindgen_add_to_stack_pointer(-16);
        i.dotlottieplayerwasm_get_slots_str(s2, this.__wbg_ptr);
        var n2 = C().getInt32(s2 + 0, true), r2 = C().getInt32(s2 + 4, true);
        return t2 = n2, e2 = r2, M(n2, r2);
      } finally {
        i.__wbindgen_add_to_stack_pointer(16), i.__wbindgen_export_3(t2, e2, 1);
      }
    }
    get_transform() {
      return S(i.dotlottieplayerwasm_get_transform(this.__wbg_ptr));
    }
    segment_start() {
      return i.dotlottieplayerwasm_segment_start(this.__wbg_ptr);
    }
    set_slots_str(t2) {
      let e2 = y(t2, i.__wbindgen_export_1, i.__wbindgen_export_2), n2 = m;
      return 0 !== i.dotlottieplayerwasm_set_slots_str(this.__wbg_ptr, e2, n2);
    }
    set_text_slot(t2, e2) {
      let n2 = y(t2, i.__wbindgen_export_1, i.__wbindgen_export_2), r2 = m, s2 = y(e2, i.__wbindgen_export_1, i.__wbindgen_export_2), a2 = m;
      return 0 !== i.dotlottieplayerwasm_set_text_slot(this.__wbg_ptr, n2, r2, s2, a2);
    }
    set_transform(t2) {
      let e2 = k(t2, i.__wbindgen_export_1), n2 = m;
      return 0 !== i.dotlottieplayerwasm_set_transform(this.__wbg_ptr, e2, n2);
    }
    sm_get_inputs() {
      return S(i.dotlottieplayerwasm_sm_get_inputs(this.__wbg_ptr));
    }
    sm_poll_event() {
      return S(i.dotlottieplayerwasm_sm_poll_event(this.__wbg_ptr));
    }
    sm_post_click(t2, e2) {
      i.dotlottieplayerwasm_sm_post_click(this.__wbg_ptr, t2, e2);
    }
    animation_size() {
      return S(i.dotlottieplayerwasm_animation_size(this.__wbg_ptr));
    }
    current_marker() {
      try {
        let n2, r2 = i.__wbindgen_add_to_stack_pointer(-16);
        i.dotlottieplayerwasm_current_marker(r2, this.__wbg_ptr);
        var t2 = C().getInt32(r2 + 0, true), e2 = C().getInt32(r2 + 4, true);
        return 0 !== t2 && (n2 = M(t2, e2).slice(), i.__wbindgen_export_3(t2, +e2, 1)), n2;
      } finally {
        i.__wbindgen_add_to_stack_pointer(16);
      }
    }
    layout_align_x() {
      return i.dotlottieplayerwasm_layout_align_x(this.__wbg_ptr);
    }
    layout_align_y() {
      return i.dotlottieplayerwasm_layout_align_y(this.__wbg_ptr);
    }
    load_animation(t2) {
      let e2 = y(t2, i.__wbindgen_export_1, i.__wbindgen_export_2), n2 = m;
      return 0 !== i.dotlottieplayerwasm_load_animation(this.__wbg_ptr, e2, n2);
    }
    loop_animation() {
      return 0 !== i.dotlottieplayerwasm_loop_animation(this.__wbg_ptr);
    }
    set_background(t2, e2, n2, r2) {
      return 0 !== i.dotlottieplayerwasm_set_background(this.__wbg_ptr, t2, e2, n2, r2);
    }
    set_color_slot(t2, e2, n2, r2) {
      let s2 = y(t2, i.__wbindgen_export_1, i.__wbindgen_export_2), a2 = m;
      return 0 !== i.dotlottieplayerwasm_set_color_slot(this.__wbg_ptr, s2, a2, e2, n2, r2);
    }
    set_image_slot(t2, e2) {
      let n2 = y(t2, i.__wbindgen_export_1, i.__wbindgen_export_2), r2 = m, s2 = y(e2, i.__wbindgen_export_1, i.__wbindgen_export_2), a2 = m;
      return 0 !== i.dotlottieplayerwasm_set_image_slot(this.__wbg_ptr, n2, r2, s2, a2);
    }
    set_loop_count(t2) {
      i.dotlottieplayerwasm_set_loop_count(this.__wbg_ptr, t2);
    }
    set_theme_data(t2) {
      let e2 = y(t2, i.__wbindgen_export_1, i.__wbindgen_export_2), n2 = m;
      return 0 !== i.dotlottieplayerwasm_set_theme_data(this.__wbg_ptr, e2, n2);
    }
    sm_reset_input(t2) {
      let e2 = y(t2, i.__wbindgen_export_1, i.__wbindgen_export_2), n2 = m;
      i.dotlottieplayerwasm_sm_reset_input(this.__wbg_ptr, e2, n2);
    }
    manifest_string() {
      let t2, e2;
      try {
        let s2 = i.__wbindgen_add_to_stack_pointer(-16);
        i.dotlottieplayerwasm_manifest_string(s2, this.__wbg_ptr);
        var n2 = C().getInt32(s2 + 0, true), r2 = C().getInt32(s2 + 4, true);
        return t2 = n2, e2 = r2, M(n2, r2);
      } finally {
        i.__wbindgen_add_to_stack_pointer(16), i.__wbindgen_export_3(t2, e2, 1);
      }
    }
    set_scalar_slot(t2, e2) {
      let n2 = y(t2, i.__wbindgen_export_1, i.__wbindgen_export_2), r2 = m;
      return 0 !== i.dotlottieplayerwasm_set_scalar_slot(this.__wbg_ptr, n2, r2, e2);
    }
    set_vector_slot(t2, e2, n2) {
      let r2 = y(t2, i.__wbindgen_export_1, i.__wbindgen_export_2), s2 = m;
      return 0 !== i.dotlottieplayerwasm_set_vector_slot(this.__wbg_ptr, r2, s2, e2, n2);
    }
    setup_sw_target(t2, e2) {
      return 0 !== i.dotlottieplayerwasm_setup_sw_target(this.__wbg_ptr, t2, e2);
    }
    get_pixel_buffer() {
      return S(i.dotlottieplayerwasm_get_pixel_buffer(this.__wbg_ptr));
    }
    set_audio_volume(t2) {
      i.dotlottieplayerwasm_set_audio_volume(this.__wbg_ptr, t2);
    }
    sm_current_state() {
      let t2, e2;
      try {
        let s2 = i.__wbindgen_add_to_stack_pointer(-16);
        i.dotlottieplayerwasm_sm_current_state(s2, this.__wbg_ptr);
        var n2 = C().getInt32(s2 + 0, true), r2 = C().getInt32(s2 + 4, true);
        return t2 = n2, e2 = r2, M(n2, r2);
      } finally {
        i.__wbindgen_add_to_stack_pointer(16), i.__wbindgen_export_3(t2, e2, 1);
      }
    }
    state_machine_id() {
      try {
        let n2, r2 = i.__wbindgen_add_to_stack_pointer(-16);
        i.dotlottieplayerwasm_state_machine_id(r2, this.__wbg_ptr);
        var t2 = C().getInt32(r2 + 0, true), e2 = C().getInt32(r2 + 4, true);
        return 0 !== t2 && (n2 = M(t2, e2).slice(), i.__wbindgen_export_3(t2, +e2, 1)), n2;
      } finally {
        i.__wbindgen_add_to_stack_pointer(16);
      }
    }
    get_state_machine(t2) {
      try {
        let r2, s2 = i.__wbindgen_add_to_stack_pointer(-16), a2 = y(t2, i.__wbindgen_export_1, i.__wbindgen_export_2), o2 = m;
        i.dotlottieplayerwasm_get_state_machine(s2, this.__wbg_ptr, a2, o2);
        var e2 = C().getInt32(s2 + 0, true), n2 = C().getInt32(s2 + 4, true);
        return 0 !== e2 && (r2 = M(e2, n2).slice(), i.__wbindgen_export_3(e2, +n2, 1)), r2;
      } finally {
        i.__wbindgen_add_to_stack_pointer(16);
      }
    }
    set_position_slot(t2, e2, n2) {
      let r2 = y(t2, i.__wbindgen_export_1, i.__wbindgen_export_2), s2 = m;
      return 0 !== i.dotlottieplayerwasm_set_position_slot(this.__wbg_ptr, r2, s2, e2, n2);
    }
    current_loop_count() {
      return i.dotlottieplayerwasm_current_loop_count(this.__wbg_ptr) >>> 0;
    }
    set_asset_resolver(t2) {
      i.dotlottieplayerwasm_set_asset_resolver(this.__wbg_ptr, null == t2 ? 0 : p(t2));
    }
    sm_framework_setup() {
      return S(i.dotlottieplayerwasm_sm_framework_setup(this.__wbg_ptr));
    }
    sm_post_pointer_up(t2, e2) {
      i.dotlottieplayerwasm_sm_post_pointer_up(this.__wbg_ptr, t2, e2);
    }
    state_machine_load(t2) {
      let e2 = y(t2, i.__wbindgen_export_1, i.__wbindgen_export_2), n2 = m;
      return 0 !== i.dotlottieplayerwasm_state_machine_load(this.__wbg_ptr, e2, n2);
    }
    load_dotlottie_data(t2) {
      let e2 = E(t2, i.__wbindgen_export_1), n2 = m;
      return 0 !== i.dotlottieplayerwasm_load_dotlottie_data(this.__wbg_ptr, e2, n2);
    }
    sm_get_string_input(t2) {
      try {
        let r2, s2 = i.__wbindgen_add_to_stack_pointer(-16), a2 = y(t2, i.__wbindgen_export_1, i.__wbindgen_export_2), o2 = m;
        i.dotlottieplayerwasm_sm_get_string_input(s2, this.__wbg_ptr, a2, o2);
        var e2 = C().getInt32(s2 + 0, true), n2 = C().getInt32(s2 + 4, true);
        return 0 !== e2 && (r2 = M(e2, n2).slice(), i.__wbindgen_export_3(e2, +n2, 1)), r2;
      } finally {
        i.__wbindgen_add_to_stack_pointer(16);
      }
    }
    sm_set_string_input(t2, e2) {
      let n2 = y(t2, i.__wbindgen_export_1, i.__wbindgen_export_2), r2 = m, s2 = y(e2, i.__wbindgen_export_1, i.__wbindgen_export_2), a2 = m;
      return 0 !== i.dotlottieplayerwasm_sm_set_string_input(this.__wbg_ptr, n2, r2, s2, a2);
    }
    set_bezier_path_slot(t2, e2, n2, r2, s2) {
      let a2 = y(t2, i.__wbindgen_export_1, i.__wbindgen_export_2), o2 = m, _2 = k(e2, i.__wbindgen_export_1), d2 = m;
      var l2 = null == r2 ? 0 : k(r2, i.__wbindgen_export_1), h2 = m, c2 = null == s2 ? 0 : k(s2, i.__wbindgen_export_1), u2 = m;
      return 0 !== i.dotlottieplayerwasm_set_bezier_path_slot(this.__wbg_ptr, a2, o2, _2, d2, n2, l2, h2, c2, u2);
    }
    sm_get_boolean_input(t2) {
      let e2 = y(t2, i.__wbindgen_export_1, i.__wbindgen_export_2), n2 = m, r2 = i.dotlottieplayerwasm_sm_get_boolean_input(this.__wbg_ptr, e2, n2);
      return 16777215 === r2 ? void 0 : 0 !== r2;
    }
    sm_get_numeric_input(t2) {
      let e2 = y(t2, i.__wbindgen_export_1, i.__wbindgen_export_2), n2 = m, r2 = i.dotlottieplayerwasm_sm_get_numeric_input(this.__wbg_ptr, e2, n2);
      return 4294967297 === r2 ? void 0 : r2;
    }
    sm_post_pointer_down(t2, e2) {
      i.dotlottieplayerwasm_sm_post_pointer_down(this.__wbg_ptr, t2, e2);
    }
    sm_post_pointer_exit(t2, e2) {
      i.dotlottieplayerwasm_sm_post_pointer_exit(this.__wbg_ptr, t2, e2);
    }
    sm_post_pointer_move(t2, e2) {
      i.dotlottieplayerwasm_sm_post_pointer_move(this.__wbg_ptr, t2, e2);
    }
    sm_set_boolean_input(t2, e2) {
      let n2 = y(t2, i.__wbindgen_export_1, i.__wbindgen_export_2), r2 = m;
      return 0 !== i.dotlottieplayerwasm_sm_set_boolean_input(this.__wbg_ptr, n2, r2, e2);
    }
    sm_set_numeric_input(t2, e2) {
      let n2 = y(t2, i.__wbindgen_export_1, i.__wbindgen_export_2), r2 = m;
      return 0 !== i.dotlottieplayerwasm_sm_set_numeric_input(this.__wbg_ptr, n2, r2, e2);
    }
    state_machine_unload() {
      i.dotlottieplayerwasm_state_machine_unload(this.__wbg_ptr);
    }
    sm_post_pointer_enter(t2, e2) {
      i.dotlottieplayerwasm_sm_post_pointer_enter(this.__wbg_ptr, t2, e2);
    }
    load_animation_from_id(t2) {
      let e2 = y(t2, i.__wbindgen_export_1, i.__wbindgen_export_2), n2 = m;
      return 0 !== i.dotlottieplayerwasm_load_animation_from_id(this.__wbg_ptr, e2, n2);
    }
    sm_poll_internal_event() {
      return S(i.dotlottieplayerwasm_sm_poll_internal_event(this.__wbg_ptr));
    }
    use_frame_interpolation() {
      return 0 !== i.dotlottieplayerwasm_use_frame_interpolation(this.__wbg_ptr);
    }
    reset_current_loop_count() {
      i.dotlottieplayerwasm_reset_current_loop_count(this.__wbg_ptr);
    }
    sm_override_current_state(t2, e2) {
      let n2 = y(t2, i.__wbindgen_export_1, i.__wbindgen_export_2), r2 = m;
      return 0 !== i.dotlottieplayerwasm_sm_override_current_state(this.__wbg_ptr, n2, r2, e2);
    }
    state_machine_load_from_id(t2) {
      let e2 = y(t2, i.__wbindgen_export_1, i.__wbindgen_export_2), n2 = m;
      return 0 !== i.dotlottieplayerwasm_state_machine_load_from_id(this.__wbg_ptr, e2, n2);
    }
    set_use_frame_interpolation(t2) {
      i.dotlottieplayerwasm_set_use_frame_interpolation(this.__wbg_ptr, t2);
    }
    constructor() {
      let t2 = i.dotlottieplayerwasm_new();
      return this.__wbg_ptr = t2 >>> 0, A.register(this, this.__wbg_ptr, this), this;
    }
    mode() {
      return i.dotlottieplayerwasm_mode(this.__wbg_ptr);
    }
    play() {
      return 0 !== i.dotlottieplayerwasm_play(this.__wbg_ptr);
    }
    stop() {
      return 0 !== i.dotlottieplayerwasm_stop(this.__wbg_ptr);
    }
    tick(t2) {
      return 0 !== i.dotlottieplayerwasm_tick(this.__wbg_ptr, t2);
    }
    pause() {
      return 0 !== i.dotlottieplayerwasm_pause(this.__wbg_ptr);
    }
    speed() {
      return i.dotlottieplayerwasm_speed(this.__wbg_ptr);
    }
    width() {
      return i.dotlottieplayerwasm_width(this.__wbg_ptr) >>> 0;
    }
    height() {
      return i.dotlottieplayerwasm_height(this.__wbg_ptr) >>> 0;
    }
    render() {
      return 0 !== i.dotlottieplayerwasm_render(this.__wbg_ptr);
    }
    status() {
      return i.dotlottieplayerwasm_status(this.__wbg_ptr);
    }
    markers() {
      return S(i.dotlottieplayerwasm_markers(this.__wbg_ptr));
    }
    sm_fire(t2) {
      let e2 = y(t2, i.__wbindgen_export_1, i.__wbindgen_export_2), n2 = m;
      return 0 !== i.dotlottieplayerwasm_sm_fire(this.__wbg_ptr, e2, n2);
    }
    sm_stop() {
      return 0 !== i.dotlottieplayerwasm_sm_stop(this.__wbg_ptr);
    }
    sm_tick(t2) {
      return 0 !== i.dotlottieplayerwasm_sm_tick(this.__wbg_ptr, t2);
    }
    autoplay() {
      return 0 !== i.dotlottieplayerwasm_autoplay(this.__wbg_ptr);
    }
    duration() {
      return i.dotlottieplayerwasm_duration(this.__wbg_ptr);
    }
    set_loop(t2) {
      i.dotlottieplayerwasm_set_loop(this.__wbg_ptr, t2);
    }
    set_mode(t2) {
      i.dotlottieplayerwasm_set_mode(this.__wbg_ptr, t2);
    }
    sm_start(t2, e2) {
      let n2 = (function(t3, e3) {
        let n3 = e3(4 * t3.length, 4) >>> 0, i2 = C();
        for (let e4 = 0; e4 < t3.length; e4++) i2.setUint32(n3 + 4 * e4, p(t3[e4]), true);
        return m = t3.length, n3;
      })(e2, i.__wbindgen_export_1), r2 = m;
      return 0 !== i.dotlottieplayerwasm_sm_start(this.__wbg_ptr, t2, n2, r2);
    }
    theme_id() {
      try {
        let n2, r2 = i.__wbindgen_add_to_stack_pointer(-16);
        i.dotlottieplayerwasm_theme_id(r2, this.__wbg_ptr);
        var t2 = C().getInt32(r2 + 0, true), e2 = C().getInt32(r2 + 4, true);
        return 0 !== t2 && (n2 = M(t2, e2).slice(), i.__wbindgen_export_3(t2, +e2, 1)), n2;
      } finally {
        i.__wbindgen_add_to_stack_pointer(16);
      }
    }
    load_font(t2, e2) {
      let n2 = y(t2, i.__wbindgen_export_1, i.__wbindgen_export_2), r2 = m, s2 = E(e2, i.__wbindgen_export_1), a2 = m;
      return 0 !== i.dotlottieplayerwasm_load_font(this.__wbg_ptr, n2, r2, s2, a2);
    }
    set_frame(t2) {
      return 0 !== i.dotlottieplayerwasm_set_frame(this.__wbg_ptr, t2);
    }
    set_speed(t2) {
      i.dotlottieplayerwasm_set_speed(this.__wbg_ptr, t2);
    }
    set_theme(t2) {
      let e2 = y(t2, i.__wbindgen_export_1, i.__wbindgen_export_2), n2 = m;
      return 0 !== i.dotlottieplayerwasm_set_theme(this.__wbg_ptr, e2, n2);
    }
    sm_status() {
      let t2, e2;
      try {
        let s2 = i.__wbindgen_add_to_stack_pointer(-16);
        i.dotlottieplayerwasm_sm_status(s2, this.__wbg_ptr);
        var n2 = C().getInt32(s2 + 0, true), r2 = C().getInt32(s2 + 4, true);
        return t2 = n2, e2 = r2, M(n2, r2);
      } finally {
        i.__wbindgen_add_to_stack_pointer(16), i.__wbindgen_export_3(t2, e2, 1);
      }
    }
  };
  async function R(t2, e2) {
    if ("function" == typeof Response && t2 instanceof Response) {
      if ("function" == typeof WebAssembly.instantiateStreaming) try {
        return await WebAssembly.instantiateStreaming(t2, e2);
      } catch (e3) {
        if ("application/wasm" != t2.headers.get("Content-Type")) console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", e3);
        else throw e3;
      }
      let n2 = await t2.arrayBuffer();
      return await WebAssembly.instantiate(n2, e2);
    }
    {
      let n2 = await WebAssembly.instantiate(t2, e2);
      return n2 instanceof WebAssembly.Instance ? { instance: n2, module: t2 } : n2;
    }
  }
  async function T(t2) {
    let e2;
    if (void 0 !== i) return i;
    if (void 0 !== t2 && (Object.getPrototypeOf(t2) === Object.prototype ? { module_or_path: t2 } = t2 : console.warn("using deprecated parameters for the initialization function; pass a single object instead")), void 0 === t2) throw Error("WASM module URL must be provided via DotLottieWasmLoader or setWasmUrl().");
    let n2 = ((e2 = {}).wbg = {}, e2.wbg.__wbg_buffer_609cc3eee51ed158 = function(t3) {
      return p(c[t3].buffer);
    }, e2.wbg.__wbg_call_7cccdd69e0791ae2 = function() {
      return g(function(t3, e3, n3) {
        return p(c[t3].call(c[e3], c[n3]));
      }, arguments);
    }, e2.wbg.__wbg_createObjectURL_6e98d2f9c7bd9764 = function() {
      return g(function(t3, e3) {
        let n3 = y(URL.createObjectURL(c[e3]), i.__wbindgen_export_1, i.__wbindgen_export_2), r3 = m;
        C().setInt32(t3 + 4, r3, true), C().setInt32(t3 + 0, n3, true);
      }, arguments);
    }, e2.wbg.__wbg_error_7534b8e9a36f1ab4 = function(t3, e3) {
      let n3, r3;
      try {
        n3 = t3, r3 = e3, console.error(M(t3, e3));
      } finally {
        i.__wbindgen_export_3(n3, r3, 1);
      }
    }, e2.wbg.__wbg_length_a446193dc22c12f8 = function(t3) {
      return c[t3].length;
    }, e2.wbg.__wbg_new_405e22f390576ce2 = function() {
      return p({});
    }, e2.wbg.__wbg_new_78feb108b6472713 = function() {
      return p([]);
    }, e2.wbg.__wbg_new_8a6f238a6ece86ea = function() {
      return p(Error());
    }, e2.wbg.__wbg_new_a12002a7f91c75be = function(t3) {
      return p(new Uint8Array(c[t3]));
    }, e2.wbg.__wbg_newwithbyteoffsetandlength_d97e637ebe145a9a = function(t3, e3, n3) {
      return p(new Uint8Array(c[t3], e3 >>> 0, n3 >>> 0));
    }, e2.wbg.__wbg_newwithlength_5a5efe313cfd59f1 = function(t3) {
      return p(new Float32Array(t3 >>> 0));
    }, e2.wbg.__wbg_newwithsrc_20307ca7e8762a81 = function() {
      return g(function(t3, e3) {
        return p(new Audio(M(t3, e3)));
      }, arguments);
    }, e2.wbg.__wbg_newwithu8arraysequenceandoptions_068570c487f69127 = function() {
      return g(function(t3, e3) {
        return p(new Blob(c[t3], c[e3]));
      }, arguments);
    }, e2.wbg.__wbg_pause_b74c96d69f769518 = function() {
      return g(function(t3) {
        c[t3].pause();
      }, arguments);
    }, e2.wbg.__wbg_play_f6ec5fc4e84b0d26 = function() {
      return g(function(t3) {
        return p(c[t3].play());
      }, arguments);
    }, e2.wbg.__wbg_push_737cfc8c1432c2c6 = function(t3, e3) {
      return c[t3].push(c[e3]);
    }, e2.wbg.__wbg_revokeObjectURL_27267efebeb457c7 = function() {
      return g(function(t3, e3) {
        URL.revokeObjectURL(M(t3, e3));
      }, arguments);
    }, e2.wbg.__wbg_set_65595bdd868b3009 = function(t3, e3, n3) {
      c[t3].set(c[e3], n3 >>> 0);
    }, e2.wbg.__wbg_set_bb8cecf6a62b9f46 = function() {
      return g(function(t3, e3, n3) {
        return Reflect.set(c[t3], c[e3], c[n3]);
      }, arguments);
    }, e2.wbg.__wbg_setcurrentTime_64727eddd3966512 = function(t3, e3) {
      c[t3].currentTime = e3;
    }, e2.wbg.__wbg_setindex_4e73afdcd9bb95cd = function(t3, e3, n3) {
      c[t3][e3 >>> 0] = n3;
    }, e2.wbg.__wbg_setmuted_e93fc48340c43e67 = function(t3, e3) {
      c[t3].muted = 0 !== e3;
    }, e2.wbg.__wbg_setplaybackRate_f5c3b8896f82425e = function(t3, e3) {
      c[t3].playbackRate = e3;
    }, e2.wbg.__wbg_settype_39ed370d3edd403c = function(t3, e3, n3) {
      c[t3].type = M(e3, n3);
    }, e2.wbg.__wbg_setvolume_3895e06a030ca4f7 = function(t3, e3) {
      c[t3].volume = e3;
    }, e2.wbg.__wbg_stack_0ed75d68575b0f3c = function(t3, e3) {
      let n3 = y(c[e3].stack, i.__wbindgen_export_1, i.__wbindgen_export_2), r3 = m;
      C().setInt32(t3 + 4, r3, true), C().setInt32(t3 + 0, n3, true);
    }, e2.wbg.__wbindgen_is_null = function(t3) {
      return null === c[t3];
    }, e2.wbg.__wbindgen_is_undefined = function(t3) {
      return void 0 === c[t3];
    }, e2.wbg.__wbindgen_memory = function() {
      return p(i.memory);
    }, e2.wbg.__wbindgen_number_new = function(t3) {
      return p(t3);
    }, e2.wbg.__wbindgen_object_drop_ref = function(t3) {
      S(t3);
    }, e2.wbg.__wbindgen_string_get = function(t3, e3) {
      let n3 = c[e3], r3 = "string" == typeof n3 ? n3 : void 0;
      var s3 = null == r3 ? 0 : y(r3, i.__wbindgen_export_1, i.__wbindgen_export_2), a2 = m;
      C().setInt32(t3 + 4, a2, true), C().setInt32(t3 + 0, s3, true);
    }, e2.wbg.__wbindgen_string_new = function(t3, e3) {
      return p(M(t3, e3));
    }, e2.wbg.__wbindgen_throw = function(t3, e3) {
      throw Error(M(t3, e3));
    }, e2);
    ("string" == typeof t2 || "function" == typeof Request && t2 instanceof Request || "function" == typeof URL && t2 instanceof URL) && (t2 = fetch(t2));
    let { instance: r2, module: s2 } = await R(await t2, n2);
    return i = r2.exports, T.__wbindgen_wasm_module = s2, L = null, x = null, w = null, i;
  }
  var D = class {
    constructor() {
      s(this, "_eventListeners", /* @__PURE__ */ new Map());
    }
    addEventListener(t2, e2) {
      let n2 = this._eventListeners.get(t2);
      n2 || (n2 = /* @__PURE__ */ new Set(), this._eventListeners.set(t2, n2)), n2.add(e2);
    }
    removeEventListener(t2, e2) {
      let n2 = this._eventListeners.get(t2);
      n2 && (e2 ? (n2.delete(e2), 0 === n2.size && this._eventListeners.delete(t2)) : this._eventListeners.delete(t2));
    }
    dispatch(t2) {
      this._eventListeners.get(t2.type)?.forEach((e2) => e2(t2));
    }
    removeAllEventListeners() {
      this._eventListeners.clear();
    }
  }, z = class t2 {
    static _initializeObserver() {
      t2._observer || (t2._observer = new IntersectionObserver((e2) => {
        e2.forEach((e3) => {
          let n2 = t2._observedCanvases.get(e3.target);
          n2 && (e3.isIntersecting ? n2.unfreeze() : n2.freeze());
        });
      }, { threshold: 0 }));
    }
    static observe(e2, n2) {
      t2._initializeObserver(), t2._observedCanvases.has(e2) || (t2._observedCanvases.set(e2, n2), t2._observer?.observe(e2));
    }
    static unobserve(e2) {
      t2._observer?.unobserve(e2), t2._observedCanvases.delete(e2), 0 === t2._observedCanvases.size && (t2._observer?.disconnect(), t2._observer = null);
    }
  };
  s(z, "_observer", null), s(z, "_observedCanvases", /* @__PURE__ */ new Map());
  var $ = class t2 {
    static _initializeObserver() {
      t2._observer || (t2._observer = new ResizeObserver((e2) => {
        e2.forEach((e3) => {
          let n2 = t2._observedCanvases.get(e3.target);
          if (!n2) return;
          let [i2, r2] = n2;
          clearTimeout(r2);
          let s2 = setTimeout(() => {
            i2.resize();
          }, 100);
          t2._observedCanvases.set(e3.target, [i2, s2]);
        });
      }));
    }
    static observe(e2, n2) {
      t2._initializeObserver(), t2._observedCanvases.has(e2) || (t2._observedCanvases.set(e2, [n2, 0]), t2._observer?.observe(e2));
    }
    static unobserve(e2) {
      let n2 = t2._observedCanvases.get(e2);
      if (n2) {
        let t3 = n2[1];
        t3 && clearTimeout(t3);
      }
      t2._observer?.unobserve(e2), t2._observedCanvases.delete(e2), !t2._observedCanvases.size && t2._observer && (t2._observer.disconnect(), t2._observer = null);
    }
  };
  function U(t2) {
    if (t2.byteLength < 4) return false;
    let e2 = new Uint8Array(t2.slice(0, l.byteLength));
    for (let t3 = 0; t3 < l.length; t3 += 1) if (l[t3] !== e2[t3]) return false;
    return true;
  }
  function B(t2) {
    return "string" == typeof t2 ? /^\s*\{/u.test(t2) && /\}\s*$/u.test(t2) : h.every((e2) => Object.hasOwn(t2, e2));
  }
  function N() {
    return 1 + ((d ? window.devicePixelRatio : 1) - 1) * 0.75;
  }
  function W(t2) {
    if ("function" == typeof t2.checkVisibility && !t2.checkVisibility()) return false;
    let e2 = t2.getBoundingClientRect(), n2 = window.innerHeight || document.documentElement.clientHeight, i2 = window.innerWidth || document.documentElement.clientWidth;
    return !(e2.bottom < 0 || e2.top > n2 || e2.right < 0 || e2.left > i2);
  }
  function H(t2) {
    let e2 = t2.target;
    if (e2 instanceof HTMLCanvasElement) {
      let n2 = e2.getBoundingClientRect();
      if (0 === n2.width || 0 === n2.height || 0 === e2.width || 0 === e2.height) return null;
      let i2 = e2.width / n2.width, r2 = e2.height / n2.height, s2 = (t2.clientX - n2.left) * i2, a2 = (t2.clientY - n2.top) * r2;
      return !Number.isFinite(s2) || !Number.isFinite(a2) || Number.isNaN(s2) || Number.isNaN(a2) ? null : { x: s2, y: a2 };
    }
    return null;
  }
  async function q(t2) {
    var e2;
    if (!/^https?:\/\//i.test(t2)) return t2;
    let n2 = await fetch(t2);
    if (!n2.ok) throw Error(`Failed to fetch image slot source from URL: ${t2}. ${n2.status}: ${n2.statusText}`);
    return e2 = await n2.blob(), new Promise((t3, n3) => {
      let i2 = new FileReader();
      i2.onerror = () => n3(i2.error ?? Error("Failed to read image slot source")), i2.onload = () => t3(i2.result), i2.readAsDataURL(e2);
    });
  }
  function V(t2) {
    let e2 = t2.replace("OpenUrl: ", ""), n2 = e2.indexOf(" | Target: "), i2, r2;
    -1 === n2 ? (i2 = e2, r2 = "_blank") : (i2 = e2.substring(0, n2), r2 = e2.substring(n2 + 11)), window.open(i2, r2);
  }
  s($, "_observer", null), s($, "_observedCanvases", /* @__PURE__ */ new Map());
  let G = null;
  function j() {
    return G ?? (G = /* @__PURE__ */ (function(t2, e2, n2) {
      let i2 = null, r2 = e2, s2 = n2;
      async function a2(e3) {
        await t2({ module_or_path: e3 });
      }
      async function o2(e3) {
        let n3 = await fetch(e3);
        if (!n3.ok) throw Error(`fetch ${e3} responded with ${n3.status} ${n3.statusText}`);
        await t2({ module_or_path: await n3.arrayBuffer() });
      }
      async function _2(t3, e3) {
        try {
          return await t3(e3), null;
        } catch (t4) {
          return t4;
        }
      }
      return { load() {
        if (!i2) {
          let t3 = r2, e3 = null;
          i2 = e3 = (async () => {
            let n3 = await _2(a2, t3);
            if (!n3) return;
            console.warn(`Primary WASM load failed from ${t3}: ${n3.message}`);
            let r3 = null;
            if (null !== s2) {
              if (console.warn(`Attempting to load WASM from backup URL: ${s2}`), !(r3 = await _2(a2, s2))) return;
              console.warn(`Backup WASM load failed from ${s2}: ${r3.message}`);
            }
            console.warn("Retrying WASM load with buffered instantiation");
            let d2 = await _2(o2, t3);
            if (d2 && (console.warn(`Buffered WASM load from ${t3} failed: ${d2.message}`), !(null !== s2 && !(d2 = await _2(o2, s2))))) throw console.error(`Primary WASM URL failed: ${n3.message}`), r3 && console.error(`Backup WASM URL failed: ${r3.message}`), console.error(`Buffered fallback failed: ${d2.message}`), i2 === e3 && (i2 = null), Error("WASM loading failed from all sources.");
          })();
        }
        return i2;
      }, setWasmUrl(t3) {
        if ("string" != typeof t3 || "" === t3.trim()) throw TypeError("setWasmUrl() expects a non-empty URL string");
        s2 = null, t3 !== r2 && (r2 = t3, i2 = null);
      } };
    })(T, "https://cdn.jsdelivr.net/npm/@lottiefiles/demo.user0@example.test/dist/dotlottie-player.wasm", "https://unpkg.com/@lottiefiles/demo.user0@example.test/dist/dotlottie-player.wasm")), G;
  }
  let J = (t2) => {
    switch (t2) {
      case "reverse":
        return P.Reverse;
      case "bounce":
        return P.Bounce;
      case "reverse-bounce":
        return P.ReverseBounce;
      default:
        return P.Forward;
    }
  }, K = (t2) => {
    switch (t2) {
      case P.Reverse:
        return "reverse";
      case P.Bounce:
        return "bounce";
      case P.ReverseBounce:
        return "reverse-bounce";
      default:
        return "forward";
    }
  }, X = (t2) => {
    switch (t2) {
      case "contain":
      default:
        return "contain";
      case "cover":
        return "cover";
      case "fill":
        return "fill";
      case "fit-height":
        return "fit-height";
      case "fit-width":
        return "fit-width";
      case "none":
        return "none";
    }
  };
  var Y = class {
    constructor(t2) {
      s(this, "_canvas", null), s(this, "_pendingLoad", null), s(this, "_srcFetchAbort", null), s(this, "_context", null), s(this, "_eventManager", void 0), s(this, "_animationFrameId", null), s(this, "_frameManager", void 0), s(this, "_boundAnimationLoop", void 0), s(this, "_dotLottieCore", null), s(this, "_stateMachineId", ""), s(this, "_themeId", ""), s(this, "_animationId", ""), s(this, "_stateMachineConfig", null), s(this, "_isStateMachineRunning", false), s(this, "_renderConfig", {}), s(this, "_isFrozen", false), s(this, "_backgroundColor", null), s(this, "_volume", 1), s(this, "_lastFrameTime", null), s(this, "_boundOnClick", null), s(this, "_boundOnPointerUp", null), s(this, "_boundOnPointerDown", null), s(this, "_boundOnPointerMove", null), s(this, "_boundOnPointerEnter", null), s(this, "_boundOnPointerLeave", null), s(this, "_bufferMismatchCount", 0), s(this, "_lastExpectedBufferSize", 0), s(this, "_cachedImageData", null), s(this, "_cachedImageDataBuffer", null), s(this, "_cachedImageDataByteOffset", 0), s(this, "_marker", ""), s(this, "_segment", null), this._canvas = t2.canvas ?? null, this._eventManager = new D(), this._frameManager = new _(), this._boundAnimationLoop = this._animationLoop.bind(this), this._renderConfig = { ...t2.renderConfig, devicePixelRatio: t2.renderConfig?.devicePixelRatio || N(), freezeOnOffscreen: t2.renderConfig?.freezeOnOffscreen ?? true }, void 0 !== t2.volume && this.setVolume(t2.volume);
      let e2 = null;
      t2.src && !t2.data && (this._srcFetchAbort = new AbortController(), (e2 = this._fetchData(t2.src, this._srcFetchAbort.signal)).catch(() => {
      })), this._initWasm().then(() => {
        this._dotLottieCore = this._createCore(), this._dotLottieCore.set_autoplay(t2.autoplay ?? false), this._dotLottieCore.set_loop(t2.loop ?? false), this._dotLottieCore.set_loop_count(t2.loopCount ?? 0), this._dotLottieCore.set_mode(J(t2.mode ?? "forward")), this._dotLottieCore.set_speed(t2.speed ?? 1), this._dotLottieCore.set_use_frame_interpolation(t2.useFrameInterpolation ?? true), t2.segment && 2 === t2.segment.length && (this._segment = [t2.segment[0], t2.segment[1]], this._dotLottieCore.set_segment(this._segment[0], this._segment[1])), this._marker = t2.marker ?? "", this._marker && this._dotLottieCore.set_marker(this._marker), this._dotLottieCore.set_layout(t2.layout?.fit ?? "contain", t2.layout?.align?.[0] ?? 0.5, t2.layout?.align?.[1] ?? 0.5), this._applyAssetResolver(t2.assetResolver ?? null), this._stateMachineId = t2.stateMachineId ?? "", this._themeId = t2.themeId ?? "", this._animationId = t2.animationId ?? "", this._stateMachineConfig = t2.stateMachineConfig ?? null, this._onCoreCreated(), this._eventManager.dispatch({ type: "ready" }), t2.data ? this._canvas ? this._loadFromData(t2.data) : this._pendingLoad = { data: t2.data } : t2.src && (this._canvas ? this._loadFromSrc(t2.src, e2) : this._pendingLoad = { src: t2.src, dataPromise: e2 }), t2.backgroundColor && this.setBackgroundColor(t2.backgroundColor);
      }).catch((t3) => {
        this._srcFetchAbort?.abort(), console.error("[dotlottie-web] Initialization failed:", t3), this._eventManager.dispatch({ type: "loadError", error: Error(`Failed to load wasm module: ${t3}`) });
      });
    }
    async _initWasm() {
      return j().load();
    }
    _createCore() {
      return new F();
    }
    _onCoreCreated() {
    }
    _setupTarget(t2, e2) {
      return !!this._dotLottieCore && this._dotLottieCore.setup_sw_target(t2, e2);
    }
    _drainPlayerEvents({ skipFrame: t2 = false } = {}) {
      if (this._dotLottieCore) for (; ; ) {
        let e2 = this._dotLottieCore.poll_event();
        if (null == e2) break;
        switch (e2.type) {
          case "Load":
            this._dotLottieCore.set_audio_volume(this._volume), setTimeout(() => this._eventManager.dispatch({ type: "load" }), 0);
            break;
          case "LoadError":
            setTimeout(() => this._eventManager.dispatch({ type: "loadError", error: Error("failed to load") }), 0);
            break;
          case "Play":
            queueMicrotask(() => this._eventManager.dispatch({ type: "play" }));
            break;
          case "Pause":
            queueMicrotask(() => this._eventManager.dispatch({ type: "pause" }));
            break;
          case "Stop":
            queueMicrotask(() => this._eventManager.dispatch({ type: "stop" }));
            break;
          case "Frame": {
            let n2 = e2.frameNo ?? 0;
            t2 || queueMicrotask(() => this._eventManager.dispatch({ type: "frame", currentFrame: n2 }));
            break;
          }
          case "Render": {
            let n2 = e2.frameNo ?? 0;
            t2 || queueMicrotask(() => this._eventManager.dispatch({ type: "render", currentFrame: n2 }));
            break;
          }
          case "Loop": {
            let t3 = e2.loopCount ?? 0;
            queueMicrotask(() => this._eventManager.dispatch({ type: "loop", loopCount: t3 }));
            break;
          }
          case "Complete":
            queueMicrotask(() => this._eventManager.dispatch({ type: "complete" }));
        }
      }
    }
    _discardPlayerEvents() {
      for (; this._dotLottieCore?.poll_event() != null; ) ;
    }
    _drainSmEvents() {
      if (this._dotLottieCore) {
        for (; ; ) {
          let t2 = this._dotLottieCore.sm_poll_event();
          if (null == t2) break;
          switch (t2.type) {
            case "Start":
              queueMicrotask(() => {
                this._isStateMachineRunning = true, this._eventManager.dispatch({ type: "stateMachineStart" }), this._startAnimationLoop();
              });
              break;
            case "Stop":
              queueMicrotask(() => {
                this._isStateMachineRunning = false, this._eventManager.dispatch({ type: "stateMachineStop" }), this._dotLottieCore?.status() !== O.Playing && this._stopAnimationLoop();
              });
              break;
            case "CustomEvent":
              this._eventManager.dispatch({ type: "stateMachineCustomEvent", eventName: t2.message ?? "" });
              break;
            case "BooleanInputChange":
              this._eventManager.dispatch({ type: "stateMachineBooleanInputValueChange", inputName: t2.name ?? "", newValue: t2.newValue, oldValue: t2.oldValue });
              break;
            case "NumericInputChange":
              this._eventManager.dispatch({ type: "stateMachineNumericInputValueChange", inputName: t2.name ?? "", newValue: t2.newValue, oldValue: t2.oldValue });
              break;
            case "StringInputChange":
              this._eventManager.dispatch({ type: "stateMachineStringInputValueChange", inputName: t2.name ?? "", newValue: t2.newValue, oldValue: t2.oldValue });
              break;
            case "InputFired":
              this._eventManager.dispatch({ type: "stateMachineInputFired", inputName: t2.name ?? "" });
              break;
            case "Transition":
              this._eventManager.dispatch({ type: "stateMachineTransition", fromState: t2.previousState ?? "", toState: t2.newState ?? "" });
              break;
            case "StateEntered":
              this._eventManager.dispatch({ type: "stateMachineStateEntered", state: t2.state ?? "" });
              break;
            case "StateExit":
              this._eventManager.dispatch({ type: "stateMachineStateExit", state: t2.state ?? "" });
              break;
            case "Error":
              this._eventManager.dispatch({ type: "stateMachineError", error: t2.message ?? "" });
          }
        }
        for (; ; ) {
          let t2 = this._dotLottieCore.sm_poll_internal_event();
          if (null == t2) break;
          if ("Message" === t2.type) {
            let e2 = t2.message ?? "";
            d && e2.startsWith("OpenUrl: ") ? V(e2) : this._eventManager.dispatch({ type: "stateMachineInternalMessage", message: e2 });
          }
        }
      }
    }
    _dispatchError(t2) {
      console.error(t2), this._eventManager.dispatch({ type: "loadError", error: Error(t2) });
    }
    async _fetchData(t2, e2 = null) {
      let n2 = await fetch(t2, { signal: e2 });
      if (!n2.ok) throw Error(`Failed to fetch animation data from URL: ${t2}. ${n2.status}: ${n2.statusText}`);
      let i2 = await n2.arrayBuffer();
      return U(i2) ? i2 : new TextDecoder().decode(i2);
    }
    _loadFromData(t2) {
      if (null === this._dotLottieCore) return;
      if (!this._canvas) return void console.warn("[dotlottie-web] Cannot load animation without canvas. Call setCanvas() first.");
      this._syncCanvasSize(), this._setupTarget(this._canvas.width, this._canvas.height);
      let e2 = false;
      if ("string" == typeof t2) {
        if (!(e2 = this._dotLottieCore.load_animation(t2)) && !B(t2)) {
          this._discardPlayerEvents(), this._dispatchError("Invalid Lottie JSON string: The provided string does not conform to the Lottie JSON format.");
          return;
        }
      } else if (t2 instanceof ArrayBuffer) {
        if (!U(t2)) return void this._dispatchError("Invalid dotLottie ArrayBuffer: The provided ArrayBuffer does not conform to the dotLottie format.");
        (e2 = this._dotLottieCore.load_dotlottie_data(new Uint8Array(t2))) && this._animationId && this._dotLottieCore.animation_id() !== this._animationId && (this._discardPlayerEvents(), e2 = this._dotLottieCore.load_animation_from_id(this._animationId));
      } else {
        if ("object" != typeof t2) return void this._dispatchError(`Unsupported data type for animation data. Expected:
          - string (Lottie JSON),
          - ArrayBuffer (dotLottie),
          - object (Lottie JSON).
          Received: ${typeof t2}`);
        if (!B(t2)) return void this._dispatchError("Invalid Lottie JSON object: The provided object does not conform to the Lottie JSON format.");
        e2 = this._dotLottieCore.load_animation(JSON.stringify(t2));
      }
      if (e2) {
        if (void 0 !== this._renderConfig.quality && this._dotLottieCore.set_quality(this._renderConfig.quality), this._themeId && this._dotLottieCore.set_theme(this._themeId), this._drainPlayerEvents({ skipFrame: !!this._marker || !!this._segment }), this._marker && this._dotLottieCore.set_marker(this._marker), this._segment) {
          this._dotLottieCore.set_segment(this._segment[0], this._segment[1]);
          let t3 = K(this._dotLottieCore.mode()), e3 = "reverse" === t3 || "reverse-bounce" === t3 ? this._segment[1] : this._segment[0];
          this._dotLottieCore.set_frame(e3);
        }
        setTimeout(() => {
          this._eventManager.dispatch({ type: "frame", currentFrame: this.currentFrame });
        }, 0), this._dotLottieCore.render(), this._drainPlayerEvents(), this._draw(), this._stateMachineId ? this.stateMachineLoad(this._stateMachineId) && this.stateMachineStart() && this._startAnimationLoop() : this._dotLottieCore.status() === O.Playing && this._startAnimationLoop(), d && this._canvas instanceof HTMLCanvasElement && (this._renderConfig.freezeOnOffscreen && (z.observe(this._canvas, this), W(this._canvas) || this.freeze()), this._renderConfig.autoResize && $.observe(this._canvas, this));
      } else this._drainPlayerEvents();
    }
    _loadFromSrc(t2, e2) {
      (e2 ?? this._fetchData(t2)).then((t3) => this._loadFromData(t3)).catch((e3) => this._dispatchError(`Failed to load animation data from URL: ${t2}. ${e3}`));
    }
    get buffer() {
      return this._dotLottieCore ? this._dotLottieCore.get_pixel_buffer() : null;
    }
    get activeAnimationId() {
      return this._dotLottieCore?.animation_id() ?? void 0;
    }
    get activeThemeId() {
      return this._dotLottieCore?.theme_id() ?? void 0;
    }
    get layout() {
      if (this._dotLottieCore) return { align: [this._dotLottieCore.layout_align_x(), this._dotLottieCore.layout_align_y()], fit: X(this._dotLottieCore.layout_fit()) };
    }
    get marker() {
      return this._dotLottieCore?.current_marker() ?? "";
    }
    get manifest() {
      try {
        let t2 = this._dotLottieCore?.manifest_string();
        if (null === this._dotLottieCore || !t2) return null;
        let e2 = JSON.parse(t2);
        return 0 === Object.keys(e2).length ? null : e2;
      } catch {
        return null;
      }
    }
    get renderConfig() {
      return this._renderConfig;
    }
    get segment() {
      if (this._dotLottieCore) return [this._dotLottieCore.segment_start(), this._dotLottieCore.segment_end()];
    }
    get loop() {
      return this._dotLottieCore?.loop_animation() ?? false;
    }
    get mode() {
      return this._dotLottieCore ? K(this._dotLottieCore.mode()) : "forward";
    }
    get isFrozen() {
      return this._isFrozen;
    }
    get isStateMachineRunning() {
      return this._isStateMachineRunning;
    }
    get backgroundColor() {
      return this._backgroundColor ?? "";
    }
    get autoplay() {
      return this._dotLottieCore?.autoplay() ?? false;
    }
    get useFrameInterpolation() {
      return this._dotLottieCore?.use_frame_interpolation() ?? false;
    }
    get speed() {
      return this._dotLottieCore?.speed() ?? 0;
    }
    get volume() {
      return this._volume;
    }
    get isReady() {
      return null !== this._dotLottieCore;
    }
    get isLoaded() {
      return (this._dotLottieCore?.status() ?? O.Idle) !== O.Idle;
    }
    get isPlaying() {
      return this._dotLottieCore?.status() === O.Playing;
    }
    get isPaused() {
      return this._dotLottieCore?.status() === O.Paused;
    }
    get isStopped() {
      return this._dotLottieCore?.status() === O.Stopped;
    }
    get currentFrame() {
      return this._dotLottieCore ? Math.round(100 * this._dotLottieCore.current_frame()) / 100 : 0;
    }
    get loopCount() {
      return this._dotLottieCore?.current_loop_count() ?? 0;
    }
    get totalFrames() {
      return this._dotLottieCore?.total_frames() ?? 0;
    }
    get duration() {
      return (this._dotLottieCore?.duration() ?? 0) / 1e3;
    }
    get canvas() {
      return this._canvas;
    }
    load(t2) {
      null !== this._dotLottieCore && (this._stopAnimationLoop(), this._cleanupCanvas(), this._isFrozen = false, this._dotLottieCore.set_autoplay(t2.autoplay ?? false), this._dotLottieCore.set_loop(t2.loop ?? false), this._dotLottieCore.set_loop_count(t2.loopCount ?? 0), this._dotLottieCore.set_mode(J(t2.mode ?? "forward")), this._dotLottieCore.set_speed(t2.speed ?? 1), this._dotLottieCore.set_use_frame_interpolation(t2.useFrameInterpolation ?? true), t2.segment && 2 === t2.segment.length ? (this._segment = [t2.segment[0], t2.segment[1]], this._dotLottieCore.set_segment(this._segment[0], this._segment[1])) : (this._segment = null, this._dotLottieCore.clear_segment()), this._marker = t2.marker ?? "", this._marker ? this._dotLottieCore.set_marker(this._marker) : this._dotLottieCore.clear_marker(), this._themeId = t2.themeId ?? "", this._animationId = t2.animationId ?? "", this._dotLottieCore.set_layout(t2.layout?.fit ?? "contain", t2.layout?.align?.[0] ?? 0.5, t2.layout?.align?.[1] ?? 0.5), this._applyAssetResolver(t2.assetResolver ?? null), t2.data ? this._canvas ? this._loadFromData(t2.data) : this._pendingLoad = { data: t2.data } : t2.src && (this._canvas ? this._loadFromSrc(t2.src) : this._pendingLoad = { src: t2.src }), t2.backgroundColor && this.setBackgroundColor(t2.backgroundColor));
    }
    _draw() {
      if (null === this._dotLottieCore || null === this._canvas || (!this._context && "getContext" in this._canvas && "function" == typeof this._canvas.getContext && (!d || "u" > typeof HTMLCanvasElement && this._canvas instanceof HTMLCanvasElement || "u" > typeof OffscreenCanvas && this._canvas instanceof OffscreenCanvas) && (this._context = this._canvas.getContext("2d")), !this._context)) return;
      let t2 = this._dotLottieCore.get_pixel_buffer(), e2 = this._canvas.width, n2 = this._canvas.height, i2 = e2 * n2 * 4;
      if (t2.byteLength !== i2) {
        this._lastExpectedBufferSize === i2 ? this._bufferMismatchCount += 1 : (this._bufferMismatchCount = 1, this._lastExpectedBufferSize = i2), 10 === this._bufferMismatchCount && console.warn(`[dotlottie-web] Persistent buffer size mismatch detected. Expected ${i2} bytes for canvas ${e2}x${n2}, but got ${t2.byteLength} bytes. This may indicate a WASM memory allocation issue or invalid canvas dimensions.`);
        return;
      }
      this._bufferMismatchCount = 0, this._lastExpectedBufferSize = i2;
      let r2 = this._cachedImageData;
      if (null === r2 || r2.width !== e2 || r2.height !== n2 || r2.data.byteLength !== i2 || this._cachedImageDataBuffer !== t2.buffer || this._cachedImageDataByteOffset !== t2.byteOffset) {
        if (typeof ImageData > "u") this._cachedImageData = this._context.createImageData(e2, n2);
        else {
          let i3 = new Uint8ClampedArray(t2.buffer, t2.byteOffset, t2.byteLength);
          this._cachedImageData = new ImageData(i3, e2, n2);
        }
        this._cachedImageDataBuffer = t2.buffer, this._cachedImageDataByteOffset = t2.byteOffset;
      }
      if (typeof ImageData > "u") {
        let e3 = new Uint8ClampedArray(t2.buffer, t2.byteOffset, t2.byteLength);
        this._cachedImageData.data.set(e3);
      }
      this._context.putImageData(this._cachedImageData, 0, 0);
    }
    _cleanupCanvas() {
      this._canvas && d && this._canvas instanceof HTMLCanvasElement && (z.unobserve(this._canvas), $.unobserve(this._canvas), this._cleanupStateMachineListeners());
    }
    _initializeCanvas() {
      this._setupRendererOnCanvas(), this._canvas && d && this._canvas instanceof HTMLCanvasElement && this.isLoaded && (this._renderConfig.freezeOnOffscreen && (z.observe(this._canvas, this), W(this._canvas) || this.freeze()), this._renderConfig.autoResize && $.observe(this._canvas, this), this._isStateMachineRunning && this._setupStateMachineListeners()), this._canvas && this._dotLottieCore && this.isLoaded && this._setupTarget(this._canvas.width, this._canvas.height) && (this._dotLottieCore.render(), this._draw());
    }
    _setupRendererOnCanvas() {
      this._context = null;
    }
    _stopAnimationLoop() {
      null !== this._animationFrameId && (this._frameManager.cancelAnimationFrame(this._animationFrameId), this._animationFrameId = null), this._lastFrameTime = null;
    }
    _startAnimationLoop() {
      null === this._animationFrameId && this._dotLottieCore && !this._isFrozen && (this._dotLottieCore.status() === O.Playing || this._isStateMachineRunning) && (this._animationFrameId = this._frameManager.requestAnimationFrame(this._boundAnimationLoop));
    }
    _animationLoop(t2) {
      if (null === this._dotLottieCore || this._dotLottieCore.status() !== O.Playing && !this._isStateMachineRunning) return void this._stopAnimationLoop();
      try {
        let e2 = null === this._lastFrameTime ? 0 : t2 - this._lastFrameTime;
        this._lastFrameTime = t2;
        let n2 = this._isStateMachineRunning ? this._dotLottieCore.sm_tick(e2) : this._dotLottieCore.tick(e2);
        this._isStateMachineRunning ? this._drainSmEvents() : this._drainPlayerEvents(), n2 && this._draw(), this._animationFrameId = this._frameManager.requestAnimationFrame(this._boundAnimationLoop);
      } catch (t3) {
        console.error("Error in animation frame:", t3), this._eventManager.dispatch({ type: "renderError", error: t3 }), t3 instanceof WebAssembly.RuntimeError && this.destroy();
      }
    }
    play() {
      if (null === this._dotLottieCore || !this.isLoaded) return;
      this._stopAnimationLoop();
      let t2 = this._dotLottieCore.play();
      this._drainPlayerEvents(), (t2 || this._dotLottieCore.status() === O.Playing) && (this._isFrozen = false, this._startAnimationLoop()), this._canvas && d && this._canvas instanceof HTMLCanvasElement && this._renderConfig.freezeOnOffscreen && !W(this._canvas) && this.freeze();
    }
    pause() {
      null !== this._dotLottieCore && (this._dotLottieCore.pause(), this._drainPlayerEvents(), this._stopAnimationLoop());
    }
    stop() {
      if (null === this._dotLottieCore) return;
      let t2 = this._dotLottieCore.stop();
      this._drainPlayerEvents(), this._stopAnimationLoop(), t2 && (this._eventManager.dispatch({ type: "frame", currentFrame: this.currentFrame }), this._dotLottieCore.render(), this._draw());
    }
    setFrame(t2) {
      if (null !== this._dotLottieCore && this._dotLottieCore.set_frame(t2)) {
        let t3 = this._dotLottieCore.render();
        this._drainPlayerEvents(), t3 && this._draw();
      }
    }
    setSpeed(t2) {
      null !== this._dotLottieCore && this._dotLottieCore.set_speed(t2);
    }
    setVolume(t2) {
      Number.isNaN(t2) || (this._volume = Math.min(Math.max(t2, 0), 1), this._dotLottieCore?.set_audio_volume(this._volume));
    }
    setBackgroundColor(t2) {
      if (null !== this._dotLottieCore) {
        if (d && this._canvas instanceof HTMLCanvasElement) this._canvas.style.backgroundColor = t2;
        else {
          let [e2, n2, i2, r2] = (function(t3) {
            if (!/^#([\da-f]{6}|[\da-f]{8})$/iu.test(t3)) return [0, 0, 0, 0];
            let e3 = t3.replace("#", "");
            return [parseInt((e3 = 6 === e3.length ? `${e3}ff` : e3).slice(0, 2), 16) / 255, parseInt(e3.slice(2, 4), 16) / 255, parseInt(e3.slice(4, 6), 16) / 255, parseInt(e3.slice(6, 8), 16) / 255];
          })(t2);
          this._dotLottieCore.set_background(e2, n2, i2, r2);
        }
        this._backgroundColor = t2;
      }
    }
    setLoop(t2) {
      null !== this._dotLottieCore && this._dotLottieCore.set_loop(t2);
    }
    setLoopCount(t2) {
      null !== this._dotLottieCore && this._dotLottieCore.set_loop_count(t2);
    }
    setUseFrameInterpolation(t2) {
      null !== this._dotLottieCore && this._dotLottieCore.set_use_frame_interpolation(t2);
    }
    _applyAssetResolver(t2) {
      if (null !== this._dotLottieCore) {
        if (null === t2) return void this._dotLottieCore.set_asset_resolver(null);
        this._dotLottieCore.set_asset_resolver((e2) => {
          try {
            return t2(e2) ?? null;
          } catch (t3) {
            return console.error(`[dotlottie-web] assetResolver threw for "${e2}":`, t3), null;
          }
        });
      }
    }
    addEventListener(t2, e2) {
      this._eventManager.addEventListener(t2, e2);
    }
    removeEventListener(t2, e2) {
      this._eventManager.removeEventListener(t2, e2);
    }
    destroy() {
      this._stopAnimationLoop(), this._isStateMachineRunning = false, this._cleanupCanvas(), this._srcFetchAbort?.abort(), this._srcFetchAbort = null, this._pendingLoad = null;
      let t2 = this._dotLottieCore;
      if (this._dotLottieCore = null, this._context = null, t2) try {
        t2.free();
      } catch (t3) {
        console.warn("[dotlottie-web] Error freeing wasm core during destroy:", t3);
      }
      this._eventManager.dispatch({ type: "destroy" }), this._eventManager.removeAllEventListeners(), this._cleanupStateMachineListeners();
    }
    freeze() {
      null !== this._animationFrameId && (this._stopAnimationLoop(), this._isFrozen = true, this._eventManager.dispatch({ type: "freeze" }));
    }
    unfreeze() {
      null === this._animationFrameId && (this._isFrozen = false, this._eventManager.dispatch({ type: "unfreeze" }), this._startAnimationLoop());
    }
    _syncCanvasSize() {
      if (!(d && this._canvas instanceof HTMLCanvasElement)) return;
      let t2 = this._renderConfig.devicePixelRatio || window.devicePixelRatio || 1, { height: e2, width: n2 } = this._canvas.getBoundingClientRect();
      0 !== e2 && 0 !== n2 && (this._canvas.width = n2 * t2, this._canvas.height = e2 * t2);
    }
    resize() {
      this._dotLottieCore && this.isLoaded && this._canvas && (this._syncCanvasSize(), this._setupTarget(this._canvas.width, this._canvas.height) && (this._dotLottieCore.render(), this._draw()));
    }
    setCanvas(t2) {
      if (!(!t2 || this._canvas === t2) && (this._canvas && this._cleanupCanvas(), this._canvas = t2, this._initializeCanvas(), this._pendingLoad)) {
        let t3 = this._pendingLoad;
        this._pendingLoad = null, t3.data ? this._loadFromData(t3.data) : t3.src && this._loadFromSrc(t3.src, t3.dataPromise);
      }
    }
    setTransform(t2) {
      if (!this._dotLottieCore) return false;
      let e2 = this._dotLottieCore.set_transform(new Float32Array(t2));
      return e2 && this._dotLottieCore.render() && this._draw(), e2;
    }
    getTransform() {
      if (this._dotLottieCore) return Array.from(this._dotLottieCore.get_transform());
    }
    setSegment(t2, e2) {
      null !== this._dotLottieCore && (this._segment = [t2, e2], this._dotLottieCore.set_segment(t2, e2));
    }
    resetSegment() {
      null !== this._dotLottieCore && (this._segment = null, this._dotLottieCore.clear_segment());
    }
    setMode(t2) {
      null !== this._dotLottieCore && this._dotLottieCore.set_mode(J(t2));
    }
    setRenderConfig(t2) {
      let { devicePixelRatio: e2, freezeOnOffscreen: n2, quality: i2, ...r2 } = t2;
      this._renderConfig = { ...this._renderConfig, ...r2, devicePixelRatio: e2 || N(), freezeOnOffscreen: n2 ?? true, ...void 0 !== i2 && { quality: i2 } }, void 0 !== i2 && this._dotLottieCore && this._dotLottieCore.set_quality(i2), d && this._canvas instanceof HTMLCanvasElement && (this._renderConfig.autoResize ? $.observe(this._canvas, this) : $.unobserve(this._canvas), this._renderConfig.freezeOnOffscreen ? (z.observe(this._canvas, this), W(this._canvas) || this.freeze()) : (z.unobserve(this._canvas), this._isFrozen && this.unfreeze()));
    }
    loadAnimation(t2) {
      null !== this._dotLottieCore && this._dotLottieCore.animation_id() !== t2 && this._canvas && (this._syncCanvasSize(), this._setupTarget(this._canvas.width, this._canvas.height), this._dotLottieCore.load_animation_from_id(t2) ? (void 0 !== this._renderConfig.quality && this._dotLottieCore.set_quality(this._renderConfig.quality), this._drainPlayerEvents(), this._dotLottieCore.render(), this._draw()) : this._dispatchError(`Failed to load animation with id: ${t2}`));
    }
    setMarker(t2) {
      null !== this._dotLottieCore && (this.markers().some((e2) => e2.name === t2) ? (this._marker = t2, this._dotLottieCore.set_marker(t2)) : (this._marker = "", this._segment = null, this._dotLottieCore.clear_marker(), this._dotLottieCore.clear_segment()));
    }
    markers() {
      let t2 = this._dotLottieCore?.markers();
      return t2 && Array.isArray(t2) ? t2 : [];
    }
    setTheme(t2) {
      if (null === this._dotLottieCore) return false;
      let e2 = this._dotLottieCore.set_theme(t2);
      return e2 && (this._dotLottieCore.render(), this._draw()), e2;
    }
    resetTheme() {
      if (null === this._dotLottieCore) return false;
      let t2 = this._dotLottieCore.reset_theme();
      return t2 && (this._dotLottieCore.render(), this._draw()), t2;
    }
    setThemeData(t2) {
      if (null === this._dotLottieCore) return false;
      let e2 = "string" == typeof t2 ? t2 : JSON.stringify(t2), n2 = this._dotLottieCore.set_theme_data(e2);
      return n2 && (this._dotLottieCore.render(), this._draw()), n2;
    }
    setSlots(t2) {
      null !== this._dotLottieCore && this._dotLottieCore.set_slots_str(JSON.stringify(t2)) && (this._dotLottieCore.render(), this._draw());
    }
    _isKeyframeArray(t2) {
      return Array.isArray(t2) && t2.length > 0 && "object" == typeof t2[0] && null !== t2[0] && "t" in t2[0] && "s" in t2[0];
    }
    getSlotIds() {
      if (!this._dotLottieCore) return [];
      let t2 = this._dotLottieCore.get_slot_ids();
      return Array.isArray(t2) ? t2 : [];
    }
    getSlotType(t2) {
      if (!this._dotLottieCore) return;
      let e2 = this._dotLottieCore.get_slot_type(t2);
      if (e2) return e2;
    }
    getSlot(t2) {
      if (!this._dotLottieCore) return;
      let e2 = this._dotLottieCore.get_slot_str(t2);
      if (e2) try {
        return JSON.parse(e2);
      } catch {
        return;
      }
    }
    getSlots() {
      if (!this._dotLottieCore) return {};
      try {
        return JSON.parse(this._dotLottieCore.get_slots_str());
      } catch {
        return {};
      }
    }
    setColorSlot(t2, e2) {
      if (null === this._dotLottieCore) return false;
      let n2 = JSON.stringify({ a: +!!this._isKeyframeArray(e2), k: e2 }), i2 = this._dotLottieCore.set_slot_str(t2, n2);
      return this._dotLottieCore.render(), this._draw(), i2;
    }
    setScalarSlot(t2, e2) {
      if (null === this._dotLottieCore) return false;
      let n2 = JSON.stringify({ a: +("number" != typeof e2), k: e2 }), i2 = this._dotLottieCore.set_slot_str(t2, n2);
      return this._dotLottieCore.render(), this._draw(), i2;
    }
    setVectorSlot(t2, e2) {
      if (null === this._dotLottieCore) return false;
      let n2 = JSON.stringify({ a: +!!this._isKeyframeArray(e2), k: e2 }), i2 = this._dotLottieCore.set_slot_str(t2, n2);
      return this._dotLottieCore.render(), this._draw(), i2;
    }
    setGradientSlot(t2, e2, n2) {
      if (null === this._dotLottieCore) return false;
      let i2 = JSON.stringify({ k: { a: +!!this._isKeyframeArray(e2), k: e2 }, p: n2 }), r2 = this._dotLottieCore.set_slot_str(t2, i2);
      return this._dotLottieCore.render(), this._draw(), r2;
    }
    setBezierPathSlot(t2, e2) {
      if (null === this._dotLottieCore) return false;
      let n2 = (t3) => {
        let e3 = t3.v.map(() => [0, 0]);
        return { i: t3.i ?? e3, o: t3.o ?? e3, v: t3.v, c: t3.c ?? false };
      }, i2 = JSON.stringify(Array.isArray(e2) ? { a: 1, k: e2.map((t3) => ({ ...t3, s: [n2(t3.s)] })) } : { a: 0, k: n2(e2) }), r2 = this._dotLottieCore.set_slot_str(t2, i2);
      return this._dotLottieCore.render(), this._draw(), r2;
    }
    setTextSlot(t2, e2) {
      if (null === this._dotLottieCore) return false;
      let n2 = this._dotLottieCore.get_slot_str(t2), i2 = e2;
      if (n2) {
        let t3 = JSON.parse(n2);
        if (t3 && "k" in t3 && Array.isArray(t3.k)) {
          let n3 = t3.k[0];
          "s" in n3 && "object" == typeof n3.s && (i2 = { ...n3.s, ...e2 });
        }
      }
      let r2 = JSON.stringify({ a: 0, k: [{ t: 0, s: i2 }] }), s2 = this._dotLottieCore.set_slot_str(t2, r2);
      return this._dotLottieCore.render(), this._draw(), s2;
    }
    async setImageSlot(t2, e2) {
      if (null === this._dotLottieCore) return false;
      let n2 = await q(e2);
      if (null === this._dotLottieCore) return false;
      let i2 = this._dotLottieCore.set_image_slot(t2, n2);
      return this._dotLottieCore.render(), this._draw(), i2;
    }
    resetSlot(t2) {
      if (null === this._dotLottieCore) return false;
      let e2 = this._dotLottieCore.reset_slot(t2);
      return this._dotLottieCore.render(), this._draw(), e2;
    }
    clearSlot(t2) {
      if (null === this._dotLottieCore) return false;
      let e2 = this._dotLottieCore.clear_slot(t2);
      return this._dotLottieCore.render(), this._draw(), e2;
    }
    resetSlots() {
      if (null === this._dotLottieCore) return false;
      let t2 = this._dotLottieCore.reset_slots();
      return this._dotLottieCore.render(), this._draw(), t2;
    }
    clearSlots() {
      if (null === this._dotLottieCore) return false;
      let t2 = this._dotLottieCore.clear_slots();
      return this._dotLottieCore.render(), this._draw(), t2;
    }
    setLayout(t2) {
      null !== this._dotLottieCore && this._dotLottieCore.set_layout(t2.fit ?? "contain", t2.align?.[0] ?? 0.5, t2.align?.[1] ?? 0.5);
    }
    setViewport(t2, e2, n2, i2) {
      return null !== this._dotLottieCore && this._dotLottieCore.set_viewport(t2, e2, n2, i2);
    }
    static setWasmUrl(t2) {
      j().setWasmUrl(t2);
    }
    static preload() {
      return j().load();
    }
    static async registerFont(t2, e2) {
      try {
        var n2;
        let r2, s2, a2, o2, _2;
        if (await j().load(), "string" == typeof e2) {
          let t3 = await fetch(e2);
          if (!t3.ok) return console.error(`Failed to fetch font from URL: ${e2}. Status: ${t3.status}`), false;
          r2 = new Uint8Array(await t3.arrayBuffer());
        } else r2 = e2 instanceof Uint8Array ? e2 : new Uint8Array(e2);
        let d2 = (n2 = r2, s2 = y(t2, i.__wbindgen_export_1, i.__wbindgen_export_2), a2 = m, o2 = E(n2, i.__wbindgen_export_1), _2 = m, 0 !== i.register_font(s2, a2, o2, _2));
        return d2 || console.error(`Failed to register font "${t2}". Font data may be invalid.`), d2;
      } catch (e3) {
        return console.error(`Error registering font "${t2}":`, e3), false;
      }
    }
    animationSize() {
      let t2 = this._dotLottieCore?.animation_size();
      return { width: t2?.[0] ?? 0, height: t2?.[1] ?? 0 };
    }
    stateMachineLoad(t2) {
      return !!this._dotLottieCore && this._dotLottieCore.state_machine_load_from_id(t2);
    }
    stateMachineLoadData(t2) {
      return !!this._dotLottieCore && this._dotLottieCore.state_machine_load(t2);
    }
    stateMachineSetConfig(t2) {
      this._stateMachineConfig = t2;
    }
    stateMachineStart() {
      if (null === this._dotLottieCore) return false;
      let t2 = this._dotLottieCore.sm_start(this._stateMachineConfig?.openUrlPolicy?.requireUserInteraction ?? true, this._stateMachineConfig?.openUrlPolicy?.whitelist ?? []);
      return this._drainSmEvents(), t2 && (this._isStateMachineRunning = true, this._setupStateMachineListeners(), this._startAnimationLoop()), t2;
    }
    stateMachineStop() {
      if (!this._dotLottieCore) return false;
      let t2 = this._dotLottieCore.sm_stop();
      return this._drainSmEvents(), t2 && (this._isStateMachineRunning = false, this._cleanupStateMachineListeners(), this._dotLottieCore.status() !== O.Playing && this._stopAnimationLoop()), t2;
    }
    stateMachineGetStatus() {
      return this._dotLottieCore?.sm_status() ?? "";
    }
    stateMachineGetCurrentState() {
      return this._dotLottieCore?.sm_current_state() ?? "";
    }
    stateMachineGetActiveId() {
      return this._dotLottieCore?.state_machine_id() ?? "";
    }
    stateMachineOverrideState(t2, e2 = false) {
      return this._dotLottieCore?.sm_override_current_state(t2, e2) ?? false;
    }
    stateMachineSetSeed(t2) {
      return this._dotLottieCore?.sm_set_seed(BigInt(Math.trunc(t2))) ?? false;
    }
    stateMachineGet(t2) {
      return this._dotLottieCore?.get_state_machine(t2) ?? "";
    }
    stateMachineGetListeners() {
      if (!this._dotLottieCore) return [];
      let t2 = this._dotLottieCore.sm_framework_setup();
      return Array.isArray(t2) ? t2 : [];
    }
    stateMachineSetBooleanInput(t2, e2) {
      return this._dotLottieCore?.sm_set_boolean_input(t2, e2) ?? false;
    }
    stateMachineSetNumericInput(t2, e2) {
      return this._dotLottieCore?.sm_set_numeric_input(t2, e2) ?? false;
    }
    stateMachineSetStringInput(t2, e2) {
      return this._dotLottieCore?.sm_set_string_input(t2, e2) ?? false;
    }
    stateMachineGetBooleanInput(t2) {
      return this._dotLottieCore?.sm_get_boolean_input(t2) ?? void 0;
    }
    stateMachineGetNumericInput(t2) {
      return this._dotLottieCore?.sm_get_numeric_input(t2) ?? void 0;
    }
    stateMachineGetStringInput(t2) {
      return this._dotLottieCore?.sm_get_string_input(t2) ?? void 0;
    }
    stateMachineGetInputs() {
      if (!this._dotLottieCore) return [];
      let t2 = this._dotLottieCore.sm_get_inputs();
      return Array.isArray(t2) ? t2 : [];
    }
    stateMachineResetInput(t2) {
      this._dotLottieCore?.sm_reset_input(t2);
    }
    stateMachineFireEvent(t2) {
      this._dotLottieCore?.sm_fire(t2);
    }
    stateMachinePostClickEvent(t2, e2) {
      this._dotLottieCore?.sm_post_click(t2, e2);
    }
    stateMachinePostPointerUpEvent(t2, e2) {
      this._dotLottieCore?.sm_post_pointer_up(t2, e2);
    }
    stateMachinePostPointerDownEvent(t2, e2) {
      this._dotLottieCore?.sm_post_pointer_down(t2, e2);
    }
    stateMachinePostPointerMoveEvent(t2, e2) {
      this._dotLottieCore?.sm_post_pointer_move(t2, e2);
    }
    stateMachinePostPointerEnterEvent(t2, e2) {
      this._dotLottieCore?.sm_post_pointer_enter(t2, e2);
    }
    stateMachinePostPointerExitEvent(t2, e2) {
      this._dotLottieCore?.sm_post_pointer_exit(t2, e2);
    }
    _onClick(t2) {
      let e2 = H(t2);
      e2 && this.stateMachinePostClickEvent(e2.x, e2.y);
    }
    _onPointerUp(t2) {
      let e2 = H(t2);
      e2 && this.stateMachinePostPointerUpEvent(e2.x, e2.y);
    }
    _onPointerDown(t2) {
      let e2 = H(t2);
      e2 && this.stateMachinePostPointerDownEvent(e2.x, e2.y);
    }
    _onPointerMove(t2) {
      let e2 = H(t2);
      e2 && this.stateMachinePostPointerMoveEvent(e2.x, e2.y);
    }
    _onPointerEnter(t2) {
      let e2 = H(t2);
      e2 && this.stateMachinePostPointerEnterEvent(e2.x, e2.y);
    }
    _onPointerLeave(t2) {
      let e2 = H(t2);
      e2 && this.stateMachinePostPointerExitEvent(e2.x, e2.y);
    }
    _setupStateMachineListeners() {
      if (d && this._canvas instanceof HTMLCanvasElement && null !== this._dotLottieCore && this.isLoaded) {
        let t2 = this.stateMachineGetListeners();
        this._cleanupStateMachineListeners(), t2.includes("Click") && (this._boundOnClick = this._onClick.bind(this), this._canvas.addEventListener("click", this._boundOnClick)), t2.includes("PointerUp") && (this._boundOnPointerUp = this._onPointerUp.bind(this), this._canvas.addEventListener("pointerup", this._boundOnPointerUp)), t2.includes("PointerDown") && (this._boundOnPointerDown = this._onPointerDown.bind(this), this._canvas.addEventListener("pointerdown", this._boundOnPointerDown)), t2.includes("PointerMove") && (this._boundOnPointerMove = this._onPointerMove.bind(this), this._canvas.addEventListener("pointermove", this._boundOnPointerMove)), t2.includes("PointerEnter") && (this._boundOnPointerEnter = this._onPointerEnter.bind(this), this._canvas.addEventListener("pointerenter", this._boundOnPointerEnter)), t2.includes("PointerExit") && (this._boundOnPointerLeave = this._onPointerLeave.bind(this), this._canvas.addEventListener("pointerleave", this._boundOnPointerLeave));
      }
    }
    _cleanupStateMachineListeners() {
      d && this._canvas instanceof HTMLCanvasElement && (this._boundOnClick && (this._canvas.removeEventListener("click", this._boundOnClick), this._boundOnClick = null), this._boundOnPointerUp && (this._canvas.removeEventListener("pointerup", this._boundOnPointerUp), this._boundOnPointerUp = null), this._boundOnPointerDown && (this._canvas.removeEventListener("pointerdown", this._boundOnPointerDown), this._boundOnPointerDown = null), this._boundOnPointerMove && (this._canvas.removeEventListener("pointermove", this._boundOnPointerMove), this._boundOnPointerMove = null), this._boundOnPointerEnter && (this._canvas.removeEventListener("pointerenter", this._boundOnPointerEnter), this._boundOnPointerEnter = null), this._boundOnPointerLeave && (this._canvas.removeEventListener("pointerleave", this._boundOnPointerLeave), this._boundOnPointerLeave = null));
    }
  }, Q = class {
    constructor() {
      if (typeof Worker > "u") throw Error("Worker is not supported in this environment.");
      let t2 = "u" > typeof globalThis && globalThis.__dotLottieWorkerUrl;
      if (t2) return new Worker(t2);
      let e2 = new Blob(['"use strict";(()=>{var vt=Object.defineProperty;var bt=(n,t,e)=>t in n?vt(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var l=(n,t,e)=>bt(n,typeof t!="symbol"?t+"":t,e);var Y=class{requestAnimationFrame(t){return requestAnimationFrame(t)}cancelAnimationFrame(t){cancelAnimationFrame(t)}},X=class{constructor(){l(this,"_lastHandleId",0);l(this,"_lastImmediate",null)}requestAnimationFrame(t){return this._lastHandleId>=Number.MAX_SAFE_INTEGER&&(this._lastHandleId=0),this._lastHandleId+=1,this._lastImmediate=setImmediate(()=>{t(performance.now())}),this._lastHandleId}cancelAnimationFrame(t){this._lastImmediate&&clearImmediate(this._lastImmediate)}},U=class{constructor(){l(this,"_strategy");this._strategy=typeof requestAnimationFrame=="function"?new Y:new X}requestAnimationFrame(t){return this._strategy.requestAnimationFrame(t)}cancelAnimationFrame(t){this._strategy.cancelAnimationFrame(t)}};var y=typeof window<"u"&&typeof window.document<"u";var N=new Uint8Array([80,75,3,4]),ot=["v","ip","op","layers","fr","w","h"],Z="0.83.2",Q="@lottiefiles/dotlottie-web",it=.75,at=4;var s,L=new Array(128).fill(void 0);L.push(void 0,null,!0,!1);function h(n){return L[n]}var $=L.length;function w(n){$===L.length&&L.push(L.length+1);let t=$;return $=L[t],L[t]=n,t}function S(n,t){try{return n.apply(this,t)}catch(e){s.__wbindgen_export_0(w(e))}}var c=0,B=null;function D(){return(B===null||B.byteLength===0)&&(B=new Uint8Array(s.memory.buffer)),B}var G=typeof TextEncoder<"u"?new TextEncoder("utf-8"):{encode:()=>{throw Error("TextEncoder not available")}},yt=typeof G.encodeInto=="function"?function(n,t){return G.encodeInto(n,t)}:function(n,t){let e=G.encode(n);return t.set(e),{read:n.length,written:e.length}};function p(n,t,e){if(e===void 0){let d=G.encode(n),v=t(d.length,1)>>>0;return D().subarray(v,v+d.length).set(d),c=d.length,v}let r=n.length,o=t(r,1)>>>0,i=D(),_=0;for(;_<r;_++){let d=n.charCodeAt(_);if(d>127)break;i[o+_]=d}if(_!==r){_!==0&&(n=n.slice(_)),o=e(o,r,r=_+n.length*3,1)>>>0;let d=D().subarray(o+_,o+r),v=yt(n,d);_+=v.written,o=e(o,r,_,1)>>>0}return c=_,o}var A=null;function u(){return(A===null||A.buffer.detached===!0||A.buffer.detached===void 0&&A.buffer!==s.memory.buffer)&&(A=new DataView(s.memory.buffer)),A}var ct=typeof TextDecoder<"u"?new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0}):{decode:()=>{throw Error("TextDecoder not available")}};typeof TextDecoder<"u"&&ct.decode();function m(n,t){return n=n>>>0,ct.decode(D().subarray(n,n+t))}function Et(n){n<132||(L[n]=$,$=n)}function M(n){let t=h(n);return Et(n),t}function H(n){return n==null}function q(n,t){let e=t(n.length*1,1)>>>0;return D().set(n,e/1),c=n.length,e}function dt(n,t){let e=p(n,s.__wbindgen_export_1,s.__wbindgen_export_2),r=c,o=q(t,s.__wbindgen_export_1),i=c;return s.register_font(e,r,o,i)!==0}var z=null;function Mt(){return(z===null||z.byteLength===0)&&(z=new Float32Array(s.memory.buffer)),z}function W(n,t){let e=t(n.length*4,4)>>>0;return Mt().set(n,e/4),c=n.length,e}function Ct(n,t){let e=t(n.length*4,4)>>>0,r=u();for(let o=0;o<n.length;o++)r.setUint32(e+4*o,w(n[o]),!0);return c=n.length,e}var x=Object.freeze({Forward:0,0:"Forward",Reverse:1,1:"Reverse",Bounce:2,2:"Bounce",ReverseBounce:3,3:"ReverseBounce"}),C=Object.freeze({Idle:0,0:"Idle",Playing:1,1:"Playing",Paused:2,2:"Paused",Stopped:3,3:"Stopped",Tweening:4,4:"Tweening"}),_t=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(n=>s.__wbg_dotlottieplayerwasm_free(n>>>0,1)),J=class{__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,_t.unregister(this),t}free(){let t=this.__destroy_into_raw();s.__wbg_dotlottieplayerwasm_free(t,0)}clear_slot(t){let e=p(t,s.__wbindgen_export_1,s.__wbindgen_export_2),r=c;return s.dotlottieplayerwasm_clear_slot(this.__wbg_ptr,e,r)!==0}layout_fit(){let t,e;try{let i=s.__wbindgen_add_to_stack_pointer(-16);s.dotlottieplayerwasm_layout_fit(i,this.__wbg_ptr);var r=u().getInt32(i+0,!0),o=u().getInt32(i+4,!0);return t=r,e=o,m(r,o)}finally{s.__wbindgen_add_to_stack_pointer(16),s.__wbindgen_export_3(t,e,1)}}loop_count(){return s.dotlottieplayerwasm_loop_count(this.__wbg_ptr)>>>0}poll_event(){let t=s.dotlottieplayerwasm_poll_event(this.__wbg_ptr);return M(t)}reset_slot(t){let e=p(t,s.__wbindgen_export_1,s.__wbindgen_export_2),r=c;return s.dotlottieplayerwasm_reset_slot(this.__wbg_ptr,e,r)!==0}set_layout(t,e,r){let o=p(t,s.__wbindgen_export_1,s.__wbindgen_export_2),i=c;return s.dotlottieplayerwasm_set_layout(this.__wbg_ptr,o,i,e,r)!==0}set_marker(t){let e=p(t,s.__wbindgen_export_1,s.__wbindgen_export_2),r=c;s.dotlottieplayerwasm_set_marker(this.__wbg_ptr,e,r)}clear_slots(){return s.dotlottieplayerwasm_clear_slots(this.__wbg_ptr)!==0}is_complete(){return s.dotlottieplayerwasm_is_complete(this.__wbg_ptr)!==0}reset_slots(){return s.dotlottieplayerwasm_reset_slots(this.__wbg_ptr)!==0}reset_theme(){return s.dotlottieplayerwasm_reset_theme(this.__wbg_ptr)!==0}segment_end(){return s.dotlottieplayerwasm_segment_end(this.__wbg_ptr)}set_quality(t){return s.dotlottieplayerwasm_set_quality(this.__wbg_ptr,t)!==0}set_segment(t,e){return s.dotlottieplayerwasm_set_segment(this.__wbg_ptr,t,e)!==0}sm_set_seed(t){return s.dotlottieplayerwasm_sm_set_seed(this.__wbg_ptr,t)!==0}static unload_font(t){let e=p(t,s.__wbindgen_export_1,s.__wbindgen_export_2),r=c;return s.dotlottieplayerwasm_unload_font(e,r)!==0}animation_id(){try{let r=s.__wbindgen_add_to_stack_pointer(-16);s.dotlottieplayerwasm_animation_id(r,this.__wbg_ptr);var t=u().getInt32(r+0,!0),e=u().getInt32(r+4,!0);let o;return t!==0&&(o=m(t,e).slice(),s.__wbindgen_export_3(t,e*1,1)),o}finally{s.__wbindgen_add_to_stack_pointer(16)}}audio_volume(){return s.dotlottieplayerwasm_audio_volume(this.__wbg_ptr)}background_a(){return s.dotlottieplayerwasm_background_a(this.__wbg_ptr)}background_b(){return s.dotlottieplayerwasm_background_b(this.__wbg_ptr)}background_g(){return s.dotlottieplayerwasm_background_g(this.__wbg_ptr)}background_r(){return s.dotlottieplayerwasm_background_r(this.__wbg_ptr)}clear_marker(){s.dotlottieplayerwasm_clear_marker(this.__wbg_ptr)}emit_on_loop(){s.dotlottieplayerwasm_emit_on_loop(this.__wbg_ptr)}get_slot_ids(){let t=s.dotlottieplayerwasm_get_slot_ids(this.__wbg_ptr);return M(t)}get_slot_str(t){try{let o=s.__wbindgen_add_to_stack_pointer(-16),i=p(t,s.__wbindgen_export_1,s.__wbindgen_export_2),_=c;s.dotlottieplayerwasm_get_slot_str(o,this.__wbg_ptr,i,_);var e=u().getInt32(o+0,!0),r=u().getInt32(o+4,!0);let d;return e!==0&&(d=m(e,r).slice(),s.__wbindgen_export_3(e,r*1,1)),d}finally{s.__wbindgen_add_to_stack_pointer(16)}}marker_names(){let t=s.dotlottieplayerwasm_marker_names(this.__wbg_ptr);return M(t)}set_autoplay(t){s.dotlottieplayerwasm_set_autoplay(this.__wbg_ptr,t)}set_slot_str(t,e){let r=p(t,s.__wbindgen_export_1,s.__wbindgen_export_2),o=c,i=p(e,s.__wbindgen_export_1,s.__wbindgen_export_2),_=c;return s.dotlottieplayerwasm_set_slot_str(this.__wbg_ptr,r,o,i,_)!==0}set_viewport(t,e,r,o){return s.dotlottieplayerwasm_set_viewport(this.__wbg_ptr,t,e,r,o)!==0}total_frames(){return s.dotlottieplayerwasm_total_frames(this.__wbg_ptr)}clear_segment(){return s.dotlottieplayerwasm_clear_segment(this.__wbg_ptr)!==0}current_frame(){return s.dotlottieplayerwasm_current_frame(this.__wbg_ptr)}get_slot_type(t){try{let o=s.__wbindgen_add_to_stack_pointer(-16),i=p(t,s.__wbindgen_export_1,s.__wbindgen_export_2),_=c;s.dotlottieplayerwasm_get_slot_type(o,this.__wbg_ptr,i,_);var e=u().getInt32(o+0,!0),r=u().getInt32(o+4,!0);let d;return e!==0&&(d=m(e,r).slice(),s.__wbindgen_export_3(e,r*1,1)),d}finally{s.__wbindgen_add_to_stack_pointer(16)}}get_slots_str(){let t,e;try{let i=s.__wbindgen_add_to_stack_pointer(-16);s.dotlottieplayerwasm_get_slots_str(i,this.__wbg_ptr);var r=u().getInt32(i+0,!0),o=u().getInt32(i+4,!0);return t=r,e=o,m(r,o)}finally{s.__wbindgen_add_to_stack_pointer(16),s.__wbindgen_export_3(t,e,1)}}get_transform(){let t=s.dotlottieplayerwasm_get_transform(this.__wbg_ptr);return M(t)}segment_start(){return s.dotlottieplayerwasm_segment_start(this.__wbg_ptr)}set_slots_str(t){let e=p(t,s.__wbindgen_export_1,s.__wbindgen_export_2),r=c;return s.dotlottieplayerwasm_set_slots_str(this.__wbg_ptr,e,r)!==0}set_text_slot(t,e){let r=p(t,s.__wbindgen_export_1,s.__wbindgen_export_2),o=c,i=p(e,s.__wbindgen_export_1,s.__wbindgen_export_2),_=c;return s.dotlottieplayerwasm_set_text_slot(this.__wbg_ptr,r,o,i,_)!==0}set_transform(t){let e=W(t,s.__wbindgen_export_1),r=c;return s.dotlottieplayerwasm_set_transform(this.__wbg_ptr,e,r)!==0}sm_get_inputs(){let t=s.dotlottieplayerwasm_sm_get_inputs(this.__wbg_ptr);return M(t)}sm_poll_event(){let t=s.dotlottieplayerwasm_sm_poll_event(this.__wbg_ptr);return M(t)}sm_post_click(t,e){s.dotlottieplayerwasm_sm_post_click(this.__wbg_ptr,t,e)}animation_size(){let t=s.dotlottieplayerwasm_animation_size(this.__wbg_ptr);return M(t)}current_marker(){try{let r=s.__wbindgen_add_to_stack_pointer(-16);s.dotlottieplayerwasm_current_marker(r,this.__wbg_ptr);var t=u().getInt32(r+0,!0),e=u().getInt32(r+4,!0);let o;return t!==0&&(o=m(t,e).slice(),s.__wbindgen_export_3(t,e*1,1)),o}finally{s.__wbindgen_add_to_stack_pointer(16)}}layout_align_x(){return s.dotlottieplayerwasm_layout_align_x(this.__wbg_ptr)}layout_align_y(){return s.dotlottieplayerwasm_layout_align_y(this.__wbg_ptr)}load_animation(t){let e=p(t,s.__wbindgen_export_1,s.__wbindgen_export_2),r=c;return s.dotlottieplayerwasm_load_animation(this.__wbg_ptr,e,r)!==0}loop_animation(){return s.dotlottieplayerwasm_loop_animation(this.__wbg_ptr)!==0}set_background(t,e,r,o){return s.dotlottieplayerwasm_set_background(this.__wbg_ptr,t,e,r,o)!==0}set_color_slot(t,e,r,o){let i=p(t,s.__wbindgen_export_1,s.__wbindgen_export_2),_=c;return s.dotlottieplayerwasm_set_color_slot(this.__wbg_ptr,i,_,e,r,o)!==0}set_image_slot(t,e){let r=p(t,s.__wbindgen_export_1,s.__wbindgen_export_2),o=c,i=p(e,s.__wbindgen_export_1,s.__wbindgen_export_2),_=c;return s.dotlottieplayerwasm_set_image_slot(this.__wbg_ptr,r,o,i,_)!==0}set_loop_count(t){s.dotlottieplayerwasm_set_loop_count(this.__wbg_ptr,t)}set_theme_data(t){let e=p(t,s.__wbindgen_export_1,s.__wbindgen_export_2),r=c;return s.dotlottieplayerwasm_set_theme_data(this.__wbg_ptr,e,r)!==0}sm_reset_input(t){let e=p(t,s.__wbindgen_export_1,s.__wbindgen_export_2),r=c;s.dotlottieplayerwasm_sm_reset_input(this.__wbg_ptr,e,r)}manifest_string(){let t,e;try{let i=s.__wbindgen_add_to_stack_pointer(-16);s.dotlottieplayerwasm_manifest_string(i,this.__wbg_ptr);var r=u().getInt32(i+0,!0),o=u().getInt32(i+4,!0);return t=r,e=o,m(r,o)}finally{s.__wbindgen_add_to_stack_pointer(16),s.__wbindgen_export_3(t,e,1)}}set_scalar_slot(t,e){let r=p(t,s.__wbindgen_export_1,s.__wbindgen_export_2),o=c;return s.dotlottieplayerwasm_set_scalar_slot(this.__wbg_ptr,r,o,e)!==0}set_vector_slot(t,e,r){let o=p(t,s.__wbindgen_export_1,s.__wbindgen_export_2),i=c;return s.dotlottieplayerwasm_set_vector_slot(this.__wbg_ptr,o,i,e,r)!==0}setup_sw_target(t,e){return s.dotlottieplayerwasm_setup_sw_target(this.__wbg_ptr,t,e)!==0}get_pixel_buffer(){let t=s.dotlottieplayerwasm_get_pixel_buffer(this.__wbg_ptr);return M(t)}set_audio_volume(t){s.dotlottieplayerwasm_set_audio_volume(this.__wbg_ptr,t)}sm_current_state(){let t,e;try{let i=s.__wbindgen_add_to_stack_pointer(-16);s.dotlottieplayerwasm_sm_current_state(i,this.__wbg_ptr);var r=u().getInt32(i+0,!0),o=u().getInt32(i+4,!0);return t=r,e=o,m(r,o)}finally{s.__wbindgen_add_to_stack_pointer(16),s.__wbindgen_export_3(t,e,1)}}state_machine_id(){try{let r=s.__wbindgen_add_to_stack_pointer(-16);s.dotlottieplayerwasm_state_machine_id(r,this.__wbg_ptr);var t=u().getInt32(r+0,!0),e=u().getInt32(r+4,!0);let o;return t!==0&&(o=m(t,e).slice(),s.__wbindgen_export_3(t,e*1,1)),o}finally{s.__wbindgen_add_to_stack_pointer(16)}}get_state_machine(t){try{let o=s.__wbindgen_add_to_stack_pointer(-16),i=p(t,s.__wbindgen_export_1,s.__wbindgen_export_2),_=c;s.dotlottieplayerwasm_get_state_machine(o,this.__wbg_ptr,i,_);var e=u().getInt32(o+0,!0),r=u().getInt32(o+4,!0);let d;return e!==0&&(d=m(e,r).slice(),s.__wbindgen_export_3(e,r*1,1)),d}finally{s.__wbindgen_add_to_stack_pointer(16)}}set_position_slot(t,e,r){let o=p(t,s.__wbindgen_export_1,s.__wbindgen_export_2),i=c;return s.dotlottieplayerwasm_set_position_slot(this.__wbg_ptr,o,i,e,r)!==0}current_loop_count(){return s.dotlottieplayerwasm_current_loop_count(this.__wbg_ptr)>>>0}set_asset_resolver(t){s.dotlottieplayerwasm_set_asset_resolver(this.__wbg_ptr,H(t)?0:w(t))}sm_framework_setup(){let t=s.dotlottieplayerwasm_sm_framework_setup(this.__wbg_ptr);return M(t)}sm_post_pointer_up(t,e){s.dotlottieplayerwasm_sm_post_pointer_up(this.__wbg_ptr,t,e)}state_machine_load(t){let e=p(t,s.__wbindgen_export_1,s.__wbindgen_export_2),r=c;return s.dotlottieplayerwasm_state_machine_load(this.__wbg_ptr,e,r)!==0}load_dotlottie_data(t){let e=q(t,s.__wbindgen_export_1),r=c;return s.dotlottieplayerwasm_load_dotlottie_data(this.__wbg_ptr,e,r)!==0}sm_get_string_input(t){try{let o=s.__wbindgen_add_to_stack_pointer(-16),i=p(t,s.__wbindgen_export_1,s.__wbindgen_export_2),_=c;s.dotlottieplayerwasm_sm_get_string_input(o,this.__wbg_ptr,i,_);var e=u().getInt32(o+0,!0),r=u().getInt32(o+4,!0);let d;return e!==0&&(d=m(e,r).slice(),s.__wbindgen_export_3(e,r*1,1)),d}finally{s.__wbindgen_add_to_stack_pointer(16)}}sm_set_string_input(t,e){let r=p(t,s.__wbindgen_export_1,s.__wbindgen_export_2),o=c,i=p(e,s.__wbindgen_export_1,s.__wbindgen_export_2),_=c;return s.dotlottieplayerwasm_sm_set_string_input(this.__wbg_ptr,r,o,i,_)!==0}set_bezier_path_slot(t,e,r,o,i){let _=p(t,s.__wbindgen_export_1,s.__wbindgen_export_2),d=c,v=W(e,s.__wbindgen_export_1),f=c;var E=H(o)?0:W(o,s.__wbindgen_export_1),I=c,P=H(i)?0:W(i,s.__wbindgen_export_1),T=c;return s.dotlottieplayerwasm_set_bezier_path_slot(this.__wbg_ptr,_,d,v,f,r,E,I,P,T)!==0}sm_get_boolean_input(t){let e=p(t,s.__wbindgen_export_1,s.__wbindgen_export_2),r=c,o=s.dotlottieplayerwasm_sm_get_boolean_input(this.__wbg_ptr,e,r);return o===16777215?void 0:o!==0}sm_get_numeric_input(t){let e=p(t,s.__wbindgen_export_1,s.__wbindgen_export_2),r=c,o=s.dotlottieplayerwasm_sm_get_numeric_input(this.__wbg_ptr,e,r);return o===4294967297?void 0:o}sm_post_pointer_down(t,e){s.dotlottieplayerwasm_sm_post_pointer_down(this.__wbg_ptr,t,e)}sm_post_pointer_exit(t,e){s.dotlottieplayerwasm_sm_post_pointer_exit(this.__wbg_ptr,t,e)}sm_post_pointer_move(t,e){s.dotlottieplayerwasm_sm_post_pointer_move(this.__wbg_ptr,t,e)}sm_set_boolean_input(t,e){let r=p(t,s.__wbindgen_export_1,s.__wbindgen_export_2),o=c;return s.dotlottieplayerwasm_sm_set_boolean_input(this.__wbg_ptr,r,o,e)!==0}sm_set_numeric_input(t,e){let r=p(t,s.__wbindgen_export_1,s.__wbindgen_export_2),o=c;return s.dotlottieplayerwasm_sm_set_numeric_input(this.__wbg_ptr,r,o,e)!==0}state_machine_unload(){s.dotlottieplayerwasm_state_machine_unload(this.__wbg_ptr)}sm_post_pointer_enter(t,e){s.dotlottieplayerwasm_sm_post_pointer_enter(this.__wbg_ptr,t,e)}load_animation_from_id(t){let e=p(t,s.__wbindgen_export_1,s.__wbindgen_export_2),r=c;return s.dotlottieplayerwasm_load_animation_from_id(this.__wbg_ptr,e,r)!==0}sm_poll_internal_event(){let t=s.dotlottieplayerwasm_sm_poll_internal_event(this.__wbg_ptr);return M(t)}use_frame_interpolation(){return s.dotlottieplayerwasm_use_frame_interpolation(this.__wbg_ptr)!==0}reset_current_loop_count(){s.dotlottieplayerwasm_reset_current_loop_count(this.__wbg_ptr)}sm_override_current_state(t,e){let r=p(t,s.__wbindgen_export_1,s.__wbindgen_export_2),o=c;return s.dotlottieplayerwasm_sm_override_current_state(this.__wbg_ptr,r,o,e)!==0}state_machine_load_from_id(t){let e=p(t,s.__wbindgen_export_1,s.__wbindgen_export_2),r=c;return s.dotlottieplayerwasm_state_machine_load_from_id(this.__wbg_ptr,e,r)!==0}set_use_frame_interpolation(t){s.dotlottieplayerwasm_set_use_frame_interpolation(this.__wbg_ptr,t)}constructor(){let t=s.dotlottieplayerwasm_new();return this.__wbg_ptr=t>>>0,_t.register(this,this.__wbg_ptr,this),this}mode(){return s.dotlottieplayerwasm_mode(this.__wbg_ptr)}play(){return s.dotlottieplayerwasm_play(this.__wbg_ptr)!==0}stop(){return s.dotlottieplayerwasm_stop(this.__wbg_ptr)!==0}tick(t){return s.dotlottieplayerwasm_tick(this.__wbg_ptr,t)!==0}pause(){return s.dotlottieplayerwasm_pause(this.__wbg_ptr)!==0}speed(){return s.dotlottieplayerwasm_speed(this.__wbg_ptr)}width(){return s.dotlottieplayerwasm_width(this.__wbg_ptr)>>>0}height(){return s.dotlottieplayerwasm_height(this.__wbg_ptr)>>>0}render(){return s.dotlottieplayerwasm_render(this.__wbg_ptr)!==0}status(){return s.dotlottieplayerwasm_status(this.__wbg_ptr)}markers(){let t=s.dotlottieplayerwasm_markers(this.__wbg_ptr);return M(t)}sm_fire(t){let e=p(t,s.__wbindgen_export_1,s.__wbindgen_export_2),r=c;return s.dotlottieplayerwasm_sm_fire(this.__wbg_ptr,e,r)!==0}sm_stop(){return s.dotlottieplayerwasm_sm_stop(this.__wbg_ptr)!==0}sm_tick(t){return s.dotlottieplayerwasm_sm_tick(this.__wbg_ptr,t)!==0}autoplay(){return s.dotlottieplayerwasm_autoplay(this.__wbg_ptr)!==0}duration(){return s.dotlottieplayerwasm_duration(this.__wbg_ptr)}set_loop(t){s.dotlottieplayerwasm_set_loop(this.__wbg_ptr,t)}set_mode(t){s.dotlottieplayerwasm_set_mode(this.__wbg_ptr,t)}sm_start(t,e){let r=Ct(e,s.__wbindgen_export_1),o=c;return s.dotlottieplayerwasm_sm_start(this.__wbg_ptr,t,r,o)!==0}theme_id(){try{let r=s.__wbindgen_add_to_stack_pointer(-16);s.dotlottieplayerwasm_theme_id(r,this.__wbg_ptr);var t=u().getInt32(r+0,!0),e=u().getInt32(r+4,!0);let o;return t!==0&&(o=m(t,e).slice(),s.__wbindgen_export_3(t,e*1,1)),o}finally{s.__wbindgen_add_to_stack_pointer(16)}}load_font(t,e){let r=p(t,s.__wbindgen_export_1,s.__wbindgen_export_2),o=c,i=q(e,s.__wbindgen_export_1),_=c;return s.dotlottieplayerwasm_load_font(this.__wbg_ptr,r,o,i,_)!==0}set_frame(t){return s.dotlottieplayerwasm_set_frame(this.__wbg_ptr,t)!==0}set_speed(t){s.dotlottieplayerwasm_set_speed(this.__wbg_ptr,t)}set_theme(t){let e=p(t,s.__wbindgen_export_1,s.__wbindgen_export_2),r=c;return s.dotlottieplayerwasm_set_theme(this.__wbg_ptr,e,r)!==0}sm_status(){let t,e;try{let i=s.__wbindgen_add_to_stack_pointer(-16);s.dotlottieplayerwasm_sm_status(i,this.__wbg_ptr);var r=u().getInt32(i+0,!0),o=u().getInt32(i+4,!0);return t=r,e=o,m(r,o)}finally{s.__wbindgen_add_to_stack_pointer(16),s.__wbindgen_export_3(t,e,1)}}};async function It(n,t){if(typeof Response=="function"&&n instanceof Response){if(typeof WebAssembly.instantiateStreaming=="function")try{return await WebAssembly.instantiateStreaming(n,t)}catch(r){if(n.headers.get("Content-Type")!="application/wasm")console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\\n",r);else throw r}let e=await n.arrayBuffer();return await WebAssembly.instantiate(e,t)}else{let e=await WebAssembly.instantiate(n,t);return e instanceof WebAssembly.Instance?{instance:e,module:n}:e}}function Lt(){let n={};return n.wbg={},n.wbg.__wbg_buffer_609cc3eee51ed158=function(t){let e=h(t).buffer;return w(e)},n.wbg.__wbg_call_7cccdd69e0791ae2=function(){return S(function(t,e,r){let o=h(t).call(h(e),h(r));return w(o)},arguments)},n.wbg.__wbg_createObjectURL_6e98d2f9c7bd9764=function(){return S(function(t,e){let r=URL.createObjectURL(h(e)),o=p(r,s.__wbindgen_export_1,s.__wbindgen_export_2),i=c;u().setInt32(t+4,i,!0),u().setInt32(t+0,o,!0)},arguments)},n.wbg.__wbg_error_7534b8e9a36f1ab4=function(t,e){let r,o;try{r=t,o=e,console.error(m(t,e))}finally{s.__wbindgen_export_3(r,o,1)}},n.wbg.__wbg_length_a446193dc22c12f8=function(t){return h(t).length},n.wbg.__wbg_new_405e22f390576ce2=function(){let t=new Object;return w(t)},n.wbg.__wbg_new_78feb108b6472713=function(){let t=new Array;return w(t)},n.wbg.__wbg_new_8a6f238a6ece86ea=function(){let t=new Error;return w(t)},n.wbg.__wbg_new_a12002a7f91c75be=function(t){let e=new Uint8Array(h(t));return w(e)},n.wbg.__wbg_newwithbyteoffsetandlength_d97e637ebe145a9a=function(t,e,r){let o=new Uint8Array(h(t),e>>>0,r>>>0);return w(o)},n.wbg.__wbg_newwithlength_5a5efe313cfd59f1=function(t){let e=new Float32Array(t>>>0);return w(e)},n.wbg.__wbg_newwithsrc_20307ca7e8762a81=function(){return S(function(t,e){let r=new Audio(m(t,e));return w(r)},arguments)},n.wbg.__wbg_newwithu8arraysequenceandoptions_068570c487f69127=function(){return S(function(t,e){let r=new Blob(h(t),h(e));return w(r)},arguments)},n.wbg.__wbg_pause_b74c96d69f769518=function(){return S(function(t){h(t).pause()},arguments)},n.wbg.__wbg_play_f6ec5fc4e84b0d26=function(){return S(function(t){let e=h(t).play();return w(e)},arguments)},n.wbg.__wbg_push_737cfc8c1432c2c6=function(t,e){return h(t).push(h(e))},n.wbg.__wbg_revokeObjectURL_27267efebeb457c7=function(){return S(function(t,e){URL.revokeObjectURL(m(t,e))},arguments)},n.wbg.__wbg_set_65595bdd868b3009=function(t,e,r){h(t).set(h(e),r>>>0)},n.wbg.__wbg_set_bb8cecf6a62b9f46=function(){return S(function(t,e,r){return Reflect.set(h(t),h(e),h(r))},arguments)},n.wbg.__wbg_setcurrentTime_64727eddd3966512=function(t,e){h(t).currentTime=e},n.wbg.__wbg_setindex_4e73afdcd9bb95cd=function(t,e,r){h(t)[e>>>0]=r},n.wbg.__wbg_setmuted_e93fc48340c43e67=function(t,e){h(t).muted=e!==0},n.wbg.__wbg_setplaybackRate_f5c3b8896f82425e=function(t,e){h(t).playbackRate=e},n.wbg.__wbg_settype_39ed370d3edd403c=function(t,e,r){h(t).type=m(e,r)},n.wbg.__wbg_setvolume_3895e06a030ca4f7=function(t,e){h(t).volume=e},n.wbg.__wbg_stack_0ed75d68575b0f3c=function(t,e){let r=h(e).stack,o=p(r,s.__wbindgen_export_1,s.__wbindgen_export_2),i=c;u().setInt32(t+4,i,!0),u().setInt32(t+0,o,!0)},n.wbg.__wbindgen_is_null=function(t){return h(t)===null},n.wbg.__wbindgen_is_undefined=function(t){return h(t)===void 0},n.wbg.__wbindgen_memory=function(){let t=s.memory;return w(t)},n.wbg.__wbindgen_number_new=function(t){return w(t)},n.wbg.__wbindgen_object_drop_ref=function(t){M(t)},n.wbg.__wbindgen_string_get=function(t,e){let r=h(e),o=typeof r=="string"?r:void 0;var i=H(o)?0:p(o,s.__wbindgen_export_1,s.__wbindgen_export_2),_=c;u().setInt32(t+4,_,!0),u().setInt32(t+0,i,!0)},n.wbg.__wbindgen_string_new=function(t,e){let r=m(t,e);return w(r)},n.wbg.__wbindgen_throw=function(t,e){throw new Error(m(t,e))},n}function St(n,t){return s=n.exports,lt.__wbindgen_wasm_module=t,A=null,z=null,B=null,s}async function lt(n){if(s!==void 0)return s;if(typeof n<"u"&&(Object.getPrototypeOf(n)===Object.prototype?{module_or_path:n}=n:console.warn("using deprecated parameters for the initialization function; pass a single object instead")),typeof n>"u")throw new Error("WASM module URL must be provided via DotLottieWasmLoader or setWasmUrl().");let t=Lt();(typeof n=="string"||typeof Request=="function"&&n instanceof Request||typeof URL=="function"&&n instanceof URL)&&(n=fetch(n));let{instance:e,module:r}=await It(await n,t);return St(e,r)}var pt=lt;var j=class{constructor(){l(this,"_eventListeners",new Map)}addEventListener(t,e){let r=this._eventListeners.get(t);r||(r=new Set,this._eventListeners.set(t,r)),r.add(e)}removeEventListener(t,e){let r=this._eventListeners.get(t);r&&(e?(r.delete(e),r.size===0&&this._eventListeners.delete(t)):this._eventListeners.delete(t))}dispatch(t){this._eventListeners.get(t.type)?.forEach(r=>r(t))}removeAllEventListeners(){this._eventListeners.clear()}};var b=class b{static _initializeObserver(){if(b._observer)return;let t=e=>{e.forEach(r=>{let o=b._observedCanvases.get(r.target);o&&(r.isIntersecting?o.unfreeze():o.freeze())})};b._observer=new IntersectionObserver(t,{threshold:0})}static observe(t,e){b._initializeObserver(),!b._observedCanvases.has(t)&&(b._observedCanvases.set(t,e),b._observer?.observe(t))}static unobserve(t){b._observer?.unobserve(t),b._observedCanvases.delete(t),b._observedCanvases.size===0&&(b._observer?.disconnect(),b._observer=null)}};l(b,"_observer",null),l(b,"_observedCanvases",new Map);var k=b;var g=class g{static _initializeObserver(){if(g._observer)return;let t=e=>{e.forEach(r=>{let o=g._observedCanvases.get(r.target);if(!o)return;let[i,_]=o;clearTimeout(_);let d=setTimeout(()=>{i.resize()},100);g._observedCanvases.set(r.target,[i,d])})};g._observer=new ResizeObserver(t)}static observe(t,e){g._initializeObserver(),!g._observedCanvases.has(t)&&(g._observedCanvases.set(t,[e,0]),g._observer?.observe(t))}static unobserve(t){let e=g._observedCanvases.get(t);if(e){let r=e[1];r&&clearTimeout(r)}g._observer?.unobserve(t),g._observedCanvases.delete(t),!g._observedCanvases.size&&g._observer&&(g._observer.disconnect(),g._observer=null)}};l(g,"_observer",null),l(g,"_observedCanvases",new Map);var R=g;function xt(n){return/^#([\\da-f]{6}|[\\da-f]{8})$/iu.test(n)}function ut(n){if(!xt(n))return[0,0,0,0];let t=n.replace("#","");t=t.length===6?`${t}ff`:t;let e=parseInt(t.slice(0,2),16)/255,r=parseInt(t.slice(2,4),16)/255,o=parseInt(t.slice(4,6),16)/255,i=parseInt(t.slice(6,8),16)/255;return[e,r,o,i]}function tt(n){if(n.byteLength<4)return!1;let t=new Uint8Array(n.slice(0,N.byteLength));for(let e=0;e<N.length;e+=1)if(N[e]!==t[e])return!1;return!0}function kt(n){return ot.every(t=>Object.hasOwn(n,t))}function et(n){return typeof n=="string"?/^\\s*\\{/u.test(n)&&/\\}\\s*$/u.test(n):kt(n)}function nt(){return 1+((y?window.devicePixelRatio:1)-1)*it}function V(n){if(typeof n.checkVisibility=="function"&&!n.checkVisibility())return!1;let t=n.getBoundingClientRect(),e=window.innerHeight||document.documentElement.clientHeight,r=window.innerWidth||document.documentElement.clientWidth;return!(t.bottom<0||t.top>e||t.right<0||t.left>r)}function F(n){let t=n.target;if(t instanceof HTMLCanvasElement){let e=t.getBoundingClientRect();if(e.width===0||e.height===0||t.width===0||t.height===0)return null;let r=t.width/e.width,o=t.height/e.height,i=(n.clientX-e.left)*r,_=(n.clientY-e.top)*o;return!Number.isFinite(i)||!Number.isFinite(_)||Number.isNaN(i)||Number.isNaN(_)?null:{x:i,y:_}}return null}function Rt(n){return new Promise((t,e)=>{let r=new FileReader;r.onerror=()=>e(r.error??new Error("Failed to read image slot source")),r.onload=()=>t(r.result),r.readAsDataURL(n)})}async function ht(n){if(!/^https?:\\/\\//i.test(n))return n;let t=await fetch(n);if(!t.ok)throw new Error(`Failed to fetch image slot source from URL: ${n}. ${t.status}: ${t.statusText}`);return Rt(await t.blob())}function mt(n){let t=n.replace("OpenUrl: ",""),e=t.indexOf(" | Target: "),r,o;e===-1?(r=t,o="_blank"):(r=t.substring(0,e),o=t.substring(e+11)),window.open(r,o)}function gt(n,t,e){let r=null,o=t,i=e;async function _(f){await n({module_or_path:f})}async function d(f){let E=await fetch(f);if(!E.ok)throw new Error(`fetch ${f} responded with ${E.status} ${E.statusText}`);let I=await E.arrayBuffer();await n({module_or_path:I})}async function v(f,E){try{return await f(E),null}catch(I){return I}}return{load(){if(!r){let f=o,E=null;E=(async()=>{let I=await v(_,f);if(!I)return;console.warn(`Primary WASM load failed from ${f}: ${I.message}`);let P=null;if(i!==null){if(console.warn(`Attempting to load WASM from backup URL: ${i}`),P=await v(_,i),!P)return;console.warn(`Backup WASM load failed from ${i}: ${P.message}`)}console.warn("Retrying WASM load with buffered instantiation");let T=await v(d,f);if(T&&(console.warn(`Buffered WASM load from ${f} failed: ${T.message}`),!(i!==null&&(T=await v(d,i),!T))))throw console.error(`Primary WASM URL failed: ${I.message}`),P&&console.error(`Backup WASM URL failed: ${P.message}`),console.error(`Buffered fallback failed: ${T.message}`),r===E&&(r=null),new Error("WASM loading failed from all sources.")})(),r=E}return r},setWasmUrl(f){if(typeof f!="string"||f.trim()==="")throw new TypeError("setWasmUrl() expects a non-empty URL string");i=null,f!==o&&(o=f,r=null)}}}var ft=null;function K(){return ft??(ft=gt(pt,`https://cdn.jsdelivr.net/npm/${Q}@${Z}/dist/dotlottie-player.wasm`,`https://unpkg.com/${Q}@${Z}/dist/dotlottie-player.wasm`)),ft}var rt=n=>{switch(n){case"reverse":return x.Reverse;case"bounce":return x.Bounce;case"reverse-bounce":return x.ReverseBounce;default:return x.Forward}},wt=n=>{switch(n){case x.Reverse:return"reverse";case x.Bounce:return"bounce";case x.ReverseBounce:return"reverse-bounce";default:return"forward"}},Pt=n=>{switch(n){case"contain":return"contain";case"cover":return"cover";case"fill":return"fill";case"fit-height":return"fit-height";case"fit-width":return"fit-width";case"none":return"none";default:return"contain"}},O=class{constructor(t){l(this,"_canvas",null);l(this,"_pendingLoad",null);l(this,"_srcFetchAbort",null);l(this,"_context",null);l(this,"_eventManager");l(this,"_animationFrameId",null);l(this,"_frameManager");l(this,"_boundAnimationLoop");l(this,"_dotLottieCore",null);l(this,"_stateMachineId","");l(this,"_themeId","");l(this,"_animationId","");l(this,"_stateMachineConfig",null);l(this,"_isStateMachineRunning",!1);l(this,"_renderConfig",{});l(this,"_isFrozen",!1);l(this,"_backgroundColor",null);l(this,"_volume",1);l(this,"_lastFrameTime",null);l(this,"_boundOnClick",null);l(this,"_boundOnPointerUp",null);l(this,"_boundOnPointerDown",null);l(this,"_boundOnPointerMove",null);l(this,"_boundOnPointerEnter",null);l(this,"_boundOnPointerLeave",null);l(this,"_bufferMismatchCount",0);l(this,"_lastExpectedBufferSize",0);l(this,"_cachedImageData",null);l(this,"_cachedImageDataBuffer",null);l(this,"_cachedImageDataByteOffset",0);l(this,"_marker","");l(this,"_segment",null);this._canvas=t.canvas??null,this._eventManager=new j,this._frameManager=new U,this._boundAnimationLoop=this._animationLoop.bind(this),this._renderConfig={...t.renderConfig,devicePixelRatio:t.renderConfig?.devicePixelRatio||nt(),freezeOnOffscreen:t.renderConfig?.freezeOnOffscreen??!0},t.volume!==void 0&&this.setVolume(t.volume);let e=null;t.src&&!t.data&&(this._srcFetchAbort=new AbortController,e=this._fetchData(t.src,this._srcFetchAbort.signal),e.catch(()=>{})),this._initWasm().then(()=>{this._dotLottieCore=this._createCore(),this._dotLottieCore.set_autoplay(t.autoplay??!1),this._dotLottieCore.set_loop(t.loop??!1),this._dotLottieCore.set_loop_count(t.loopCount??0),this._dotLottieCore.set_mode(rt(t.mode??"forward")),this._dotLottieCore.set_speed(t.speed??1),this._dotLottieCore.set_use_frame_interpolation(t.useFrameInterpolation??!0),t.segment&&t.segment.length===2&&(this._segment=[t.segment[0],t.segment[1]],this._dotLottieCore.set_segment(this._segment[0],this._segment[1])),this._marker=t.marker??"",this._marker&&this._dotLottieCore.set_marker(this._marker),this._dotLottieCore.set_layout(t.layout?.fit??"contain",t.layout?.align?.[0]??.5,t.layout?.align?.[1]??.5),this._applyAssetResolver(t.assetResolver??null),this._stateMachineId=t.stateMachineId??"",this._themeId=t.themeId??"",this._animationId=t.animationId??"",this._stateMachineConfig=t.stateMachineConfig??null,this._onCoreCreated(),this._eventManager.dispatch({type:"ready"}),t.data?this._canvas?this._loadFromData(t.data):this._pendingLoad={data:t.data}:t.src&&(this._canvas?this._loadFromSrc(t.src,e):this._pendingLoad={src:t.src,dataPromise:e}),t.backgroundColor&&this.setBackgroundColor(t.backgroundColor)}).catch(r=>{this._srcFetchAbort?.abort(),console.error("[dotlottie-web] Initialization failed:",r),this._eventManager.dispatch({type:"loadError",error:new Error(`Failed to load wasm module: ${r}`)})})}async _initWasm(){return K().load()}_createCore(){return new J}_onCoreCreated(){}_setupTarget(t,e){return this._dotLottieCore?this._dotLottieCore.setup_sw_target(t,e):!1}_drainPlayerEvents({skipFrame:t=!1}={}){if(this._dotLottieCore)for(;;){let e=this._dotLottieCore.poll_event();if(e==null)break;switch(e.type){case"Load":this._dotLottieCore.set_audio_volume(this._volume),setTimeout(()=>this._eventManager.dispatch({type:"load"}),0);break;case"LoadError":setTimeout(()=>this._eventManager.dispatch({type:"loadError",error:new Error("failed to load")}),0);break;case"Play":queueMicrotask(()=>this._eventManager.dispatch({type:"play"}));break;case"Pause":queueMicrotask(()=>this._eventManager.dispatch({type:"pause"}));break;case"Stop":queueMicrotask(()=>this._eventManager.dispatch({type:"stop"}));break;case"Frame":{let r=e.frameNo??0;t||queueMicrotask(()=>this._eventManager.dispatch({type:"frame",currentFrame:r}));break}case"Render":{let r=e.frameNo??0;t||queueMicrotask(()=>this._eventManager.dispatch({type:"render",currentFrame:r}));break}case"Loop":{let r=e.loopCount??0;queueMicrotask(()=>this._eventManager.dispatch({type:"loop",loopCount:r}));break}case"Complete":queueMicrotask(()=>this._eventManager.dispatch({type:"complete"}));break;default:break}}}_discardPlayerEvents(){for(;this._dotLottieCore?.poll_event()!=null;);}_drainSmEvents(){if(this._dotLottieCore){for(;;){let t=this._dotLottieCore.sm_poll_event();if(t==null)break;switch(t.type){case"Start":queueMicrotask(()=>{this._isStateMachineRunning=!0,this._eventManager.dispatch({type:"stateMachineStart"}),this._startAnimationLoop()});break;case"Stop":queueMicrotask(()=>{this._isStateMachineRunning=!1,this._eventManager.dispatch({type:"stateMachineStop"}),this._dotLottieCore?.status()!==C.Playing&&this._stopAnimationLoop()});break;case"CustomEvent":this._eventManager.dispatch({type:"stateMachineCustomEvent",eventName:t.message??""});break;case"BooleanInputChange":this._eventManager.dispatch({type:"stateMachineBooleanInputValueChange",inputName:t.name??"",newValue:t.newValue,oldValue:t.oldValue});break;case"NumericInputChange":this._eventManager.dispatch({type:"stateMachineNumericInputValueChange",inputName:t.name??"",newValue:t.newValue,oldValue:t.oldValue});break;case"StringInputChange":this._eventManager.dispatch({type:"stateMachineStringInputValueChange",inputName:t.name??"",newValue:t.newValue,oldValue:t.oldValue});break;case"InputFired":this._eventManager.dispatch({type:"stateMachineInputFired",inputName:t.name??""});break;case"Transition":this._eventManager.dispatch({type:"stateMachineTransition",fromState:t.previousState??"",toState:t.newState??""});break;case"StateEntered":this._eventManager.dispatch({type:"stateMachineStateEntered",state:t.state??""});break;case"StateExit":this._eventManager.dispatch({type:"stateMachineStateExit",state:t.state??""});break;case"Error":this._eventManager.dispatch({type:"stateMachineError",error:t.message??""});break;default:break}}for(;;){let t=this._dotLottieCore.sm_poll_internal_event();if(t==null)break;if(t.type==="Message"){let e=t.message??"";y&&e.startsWith("OpenUrl: ")?mt(e):this._eventManager.dispatch({type:"stateMachineInternalMessage",message:e})}}}}_dispatchError(t){console.error(t),this._eventManager.dispatch({type:"loadError",error:new Error(t)})}async _fetchData(t,e=null){let r=await fetch(t,{signal:e});if(!r.ok)throw new Error(`Failed to fetch animation data from URL: ${t}. ${r.status}: ${r.statusText}`);let o=await r.arrayBuffer();return tt(o)?o:new TextDecoder().decode(o)}_loadFromData(t){if(this._dotLottieCore===null)return;if(!this._canvas){console.warn("[dotlottie-web] Cannot load animation without canvas. Call setCanvas() first.");return}this._syncCanvasSize(),this._setupTarget(this._canvas.width,this._canvas.height);let e=!1;if(typeof t=="string"){if(e=this._dotLottieCore.load_animation(t),!e&&!et(t)){this._discardPlayerEvents(),this._dispatchError("Invalid Lottie JSON string: The provided string does not conform to the Lottie JSON format.");return}}else if(t instanceof ArrayBuffer){if(!tt(t)){this._dispatchError("Invalid dotLottie ArrayBuffer: The provided ArrayBuffer does not conform to the dotLottie format.");return}e=this._dotLottieCore.load_dotlottie_data(new Uint8Array(t)),e&&this._animationId&&this._dotLottieCore.animation_id()!==this._animationId&&(this._discardPlayerEvents(),e=this._dotLottieCore.load_animation_from_id(this._animationId))}else if(typeof t=="object"){if(!et(t)){this._dispatchError("Invalid Lottie JSON object: The provided object does not conform to the Lottie JSON format.");return}e=this._dotLottieCore.load_animation(JSON.stringify(t))}else{this._dispatchError(`Unsupported data type for animation data. Expected:\n          - string (Lottie JSON),\n          - ArrayBuffer (dotLottie),\n          - object (Lottie JSON).\n          Received: ${typeof t}`);return}if(e){if(this._renderConfig.quality!==void 0&&this._dotLottieCore.set_quality(this._renderConfig.quality),this._themeId&&this._dotLottieCore.set_theme(this._themeId),this._drainPlayerEvents({skipFrame:!!this._marker||!!this._segment}),this._marker&&this._dotLottieCore.set_marker(this._marker),this._segment){this._dotLottieCore.set_segment(this._segment[0],this._segment[1]);let r=wt(this._dotLottieCore.mode()),o=r==="reverse"||r==="reverse-bounce"?this._segment[1]:this._segment[0];this._dotLottieCore.set_frame(o)}setTimeout(()=>{this._eventManager.dispatch({type:"frame",currentFrame:this.currentFrame})},0),this._dotLottieCore.render(),this._drainPlayerEvents(),this._draw(),this._stateMachineId?this.stateMachineLoad(this._stateMachineId)&&this.stateMachineStart()&&this._startAnimationLoop():this._dotLottieCore.status()===C.Playing&&this._startAnimationLoop(),y&&this._canvas instanceof HTMLCanvasElement&&(this._renderConfig.freezeOnOffscreen&&(k.observe(this._canvas,this),V(this._canvas)||this.freeze()),this._renderConfig.autoResize&&R.observe(this._canvas,this))}else this._drainPlayerEvents()}_loadFromSrc(t,e){(e??this._fetchData(t)).then(r=>this._loadFromData(r)).catch(r=>this._dispatchError(`Failed to load animation data from URL: ${t}. ${r}`))}get buffer(){return this._dotLottieCore?this._dotLottieCore.get_pixel_buffer():null}get activeAnimationId(){return this._dotLottieCore?.animation_id()??void 0}get activeThemeId(){return this._dotLottieCore?.theme_id()??void 0}get layout(){if(this._dotLottieCore)return{align:[this._dotLottieCore.layout_align_x(),this._dotLottieCore.layout_align_y()],fit:Pt(this._dotLottieCore.layout_fit())}}get marker(){return this._dotLottieCore?.current_marker()??""}get manifest(){try{let t=this._dotLottieCore?.manifest_string();if(this._dotLottieCore===null||!t)return null;let e=JSON.parse(t);return Object.keys(e).length===0?null:e}catch{return null}}get renderConfig(){return this._renderConfig}get segment(){if(this._dotLottieCore)return[this._dotLottieCore.segment_start(),this._dotLottieCore.segment_end()]}get loop(){return this._dotLottieCore?.loop_animation()??!1}get mode(){return this._dotLottieCore?wt(this._dotLottieCore.mode()):"forward"}get isFrozen(){return this._isFrozen}get isStateMachineRunning(){return this._isStateMachineRunning}get backgroundColor(){return this._backgroundColor??""}get autoplay(){return this._dotLottieCore?.autoplay()??!1}get useFrameInterpolation(){return this._dotLottieCore?.use_frame_interpolation()??!1}get speed(){return this._dotLottieCore?.speed()??0}get volume(){return this._volume}get isReady(){return this._dotLottieCore!==null}get isLoaded(){return(this._dotLottieCore?.status()??C.Idle)!==C.Idle}get isPlaying(){return this._dotLottieCore?.status()===C.Playing}get isPaused(){return this._dotLottieCore?.status()===C.Paused}get isStopped(){return this._dotLottieCore?.status()===C.Stopped}get currentFrame(){return this._dotLottieCore?Math.round(this._dotLottieCore.current_frame()*100)/100:0}get loopCount(){return this._dotLottieCore?.current_loop_count()??0}get totalFrames(){return this._dotLottieCore?.total_frames()??0}get duration(){return(this._dotLottieCore?.duration()??0)/1e3}get canvas(){return this._canvas}load(t){this._dotLottieCore!==null&&(this._stopAnimationLoop(),this._cleanupCanvas(),this._isFrozen=!1,this._dotLottieCore.set_autoplay(t.autoplay??!1),this._dotLottieCore.set_loop(t.loop??!1),this._dotLottieCore.set_loop_count(t.loopCount??0),this._dotLottieCore.set_mode(rt(t.mode??"forward")),this._dotLottieCore.set_speed(t.speed??1),this._dotLottieCore.set_use_frame_interpolation(t.useFrameInterpolation??!0),t.segment&&t.segment.length===2?(this._segment=[t.segment[0],t.segment[1]],this._dotLottieCore.set_segment(this._segment[0],this._segment[1])):(this._segment=null,this._dotLottieCore.clear_segment()),this._marker=t.marker??"",this._marker?this._dotLottieCore.set_marker(this._marker):this._dotLottieCore.clear_marker(),this._themeId=t.themeId??"",this._animationId=t.animationId??"",this._dotLottieCore.set_layout(t.layout?.fit??"contain",t.layout?.align?.[0]??.5,t.layout?.align?.[1]??.5),this._applyAssetResolver(t.assetResolver??null),t.data?this._canvas?this._loadFromData(t.data):this._pendingLoad={data:t.data}:t.src&&(this._canvas?this._loadFromSrc(t.src):this._pendingLoad={src:t.src}),t.backgroundColor&&this.setBackgroundColor(t.backgroundColor))}_draw(){if(this._dotLottieCore===null||this._canvas===null||(!this._context&&"getContext"in this._canvas&&typeof this._canvas.getContext=="function"&&(!y||typeof HTMLCanvasElement<"u"&&this._canvas instanceof HTMLCanvasElement||typeof OffscreenCanvas<"u"&&this._canvas instanceof OffscreenCanvas)&&(this._context=this._canvas.getContext("2d")),!this._context))return;let t=this._dotLottieCore.get_pixel_buffer(),e=this._canvas.width,r=this._canvas.height,o=e*r*at;if(t.byteLength!==o){this._lastExpectedBufferSize===o?this._bufferMismatchCount+=1:(this._bufferMismatchCount=1,this._lastExpectedBufferSize=o),this._bufferMismatchCount===10&&console.warn(`[dotlottie-web] Persistent buffer size mismatch detected. Expected ${o} bytes for canvas ${e}x${r}, but got ${t.byteLength} bytes. This may indicate a WASM memory allocation issue or invalid canvas dimensions.`);return}this._bufferMismatchCount=0,this._lastExpectedBufferSize=o;let i=this._cachedImageData;if(!(i!==null&&i.width===e&&i.height===r&&i.data.byteLength===o&&this._cachedImageDataBuffer===t.buffer&&this._cachedImageDataByteOffset===t.byteOffset)){if(typeof ImageData>"u")this._cachedImageData=this._context.createImageData(e,r);else{let d=new Uint8ClampedArray(t.buffer,t.byteOffset,t.byteLength);this._cachedImageData=new ImageData(d,e,r)}this._cachedImageDataBuffer=t.buffer,this._cachedImageDataByteOffset=t.byteOffset}if(typeof ImageData>"u"){let d=new Uint8ClampedArray(t.buffer,t.byteOffset,t.byteLength);this._cachedImageData.data.set(d)}this._context.putImageData(this._cachedImageData,0,0)}_cleanupCanvas(){this._canvas&&y&&this._canvas instanceof HTMLCanvasElement&&(k.unobserve(this._canvas),R.unobserve(this._canvas),this._cleanupStateMachineListeners())}_initializeCanvas(){this._setupRendererOnCanvas(),this._canvas&&y&&this._canvas instanceof HTMLCanvasElement&&this.isLoaded&&(this._renderConfig.freezeOnOffscreen&&(k.observe(this._canvas,this),V(this._canvas)||this.freeze()),this._renderConfig.autoResize&&R.observe(this._canvas,this),this._isStateMachineRunning&&this._setupStateMachineListeners()),this._canvas&&this._dotLottieCore&&this.isLoaded&&this._setupTarget(this._canvas.width,this._canvas.height)&&(this._dotLottieCore.render(),this._draw())}_setupRendererOnCanvas(){this._context=null}_stopAnimationLoop(){this._animationFrameId!==null&&(this._frameManager.cancelAnimationFrame(this._animationFrameId),this._animationFrameId=null),this._lastFrameTime=null}_startAnimationLoop(){this._animationFrameId===null&&this._dotLottieCore&&!this._isFrozen&&(this._dotLottieCore.status()===C.Playing||this._isStateMachineRunning)&&(this._animationFrameId=this._frameManager.requestAnimationFrame(this._boundAnimationLoop))}_animationLoop(t){if(this._dotLottieCore===null){this._stopAnimationLoop();return}if(this._dotLottieCore.status()!==C.Playing&&!this._isStateMachineRunning){this._stopAnimationLoop();return}try{let e=this._lastFrameTime!==null?t-this._lastFrameTime:0;this._lastFrameTime=t;let r=this._isStateMachineRunning?this._dotLottieCore.sm_tick(e):this._dotLottieCore.tick(e);this._isStateMachineRunning?this._drainSmEvents():this._drainPlayerEvents(),r&&this._draw(),this._animationFrameId=this._frameManager.requestAnimationFrame(this._boundAnimationLoop)}catch(e){console.error("Error in animation frame:",e),this._eventManager.dispatch({type:"renderError",error:e}),e instanceof WebAssembly.RuntimeError&&this.destroy()}}play(){if(this._dotLottieCore===null||!this.isLoaded)return;this._stopAnimationLoop();let t=this._dotLottieCore.play();this._drainPlayerEvents(),(t||this._dotLottieCore.status()===C.Playing)&&(this._isFrozen=!1,this._startAnimationLoop()),this._canvas&&y&&this._canvas instanceof HTMLCanvasElement&&this._renderConfig.freezeOnOffscreen&&!V(this._canvas)&&this.freeze()}pause(){this._dotLottieCore!==null&&(this._dotLottieCore.pause(),this._drainPlayerEvents(),this._stopAnimationLoop())}stop(){if(this._dotLottieCore===null)return;let t=this._dotLottieCore.stop();this._drainPlayerEvents(),this._stopAnimationLoop(),t&&(this._eventManager.dispatch({type:"frame",currentFrame:this.currentFrame}),this._dotLottieCore.render(),this._draw())}setFrame(t){if(this._dotLottieCore===null)return;if(this._dotLottieCore.set_frame(t)){let r=this._dotLottieCore.render();this._drainPlayerEvents(),r&&this._draw()}}setSpeed(t){this._dotLottieCore!==null&&this._dotLottieCore.set_speed(t)}setVolume(t){Number.isNaN(t)||(this._volume=Math.min(Math.max(t,0),1),this._dotLottieCore?.set_audio_volume(this._volume))}setBackgroundColor(t){if(this._dotLottieCore!==null){if(y&&this._canvas instanceof HTMLCanvasElement)this._canvas.style.backgroundColor=t;else{let[e,r,o,i]=ut(t);this._dotLottieCore.set_background(e,r,o,i)}this._backgroundColor=t}}setLoop(t){this._dotLottieCore!==null&&this._dotLottieCore.set_loop(t)}setLoopCount(t){this._dotLottieCore!==null&&this._dotLottieCore.set_loop_count(t)}setUseFrameInterpolation(t){this._dotLottieCore!==null&&this._dotLottieCore.set_use_frame_interpolation(t)}_applyAssetResolver(t){if(this._dotLottieCore!==null){if(t===null){this._dotLottieCore.set_asset_resolver(null);return}this._dotLottieCore.set_asset_resolver(e=>{try{return t(e)??null}catch(r){return console.error(`[dotlottie-web] assetResolver threw for "${e}":`,r),null}})}}addEventListener(t,e){this._eventManager.addEventListener(t,e)}removeEventListener(t,e){this._eventManager.removeEventListener(t,e)}destroy(){this._stopAnimationLoop(),this._isStateMachineRunning=!1,this._cleanupCanvas(),this._srcFetchAbort?.abort(),this._srcFetchAbort=null,this._pendingLoad=null;let t=this._dotLottieCore;if(this._dotLottieCore=null,this._context=null,t)try{t.free()}catch(e){console.warn("[dotlottie-web] Error freeing wasm core during destroy:",e)}this._eventManager.dispatch({type:"destroy"}),this._eventManager.removeAllEventListeners(),this._cleanupStateMachineListeners()}freeze(){this._animationFrameId!==null&&(this._stopAnimationLoop(),this._isFrozen=!0,this._eventManager.dispatch({type:"freeze"}))}unfreeze(){this._animationFrameId===null&&(this._isFrozen=!1,this._eventManager.dispatch({type:"unfreeze"}),this._startAnimationLoop())}_syncCanvasSize(){if(!(y&&this._canvas instanceof HTMLCanvasElement))return;let t=this._renderConfig.devicePixelRatio||window.devicePixelRatio||1,{height:e,width:r}=this._canvas.getBoundingClientRect();e!==0&&r!==0&&(this._canvas.width=r*t,this._canvas.height=e*t)}resize(){if(!this._dotLottieCore||!this.isLoaded||!this._canvas)return;this._syncCanvasSize(),this._setupTarget(this._canvas.width,this._canvas.height)&&(this._dotLottieCore.render(),this._draw())}setCanvas(t){if(!(!t||this._canvas===t)&&(this._canvas&&this._cleanupCanvas(),this._canvas=t,this._initializeCanvas(),this._pendingLoad)){let e=this._pendingLoad;this._pendingLoad=null,e.data?this._loadFromData(e.data):e.src&&this._loadFromSrc(e.src,e.dataPromise)}}setTransform(t){if(!this._dotLottieCore)return!1;let e=this._dotLottieCore.set_transform(new Float32Array(t));return e&&this._dotLottieCore.render()&&this._draw(),e}getTransform(){if(!this._dotLottieCore)return;let t=this._dotLottieCore.get_transform();return Array.from(t)}setSegment(t,e){this._dotLottieCore!==null&&(this._segment=[t,e],this._dotLottieCore.set_segment(t,e))}resetSegment(){this._dotLottieCore!==null&&(this._segment=null,this._dotLottieCore.clear_segment())}setMode(t){this._dotLottieCore!==null&&this._dotLottieCore.set_mode(rt(t))}setRenderConfig(t){let{devicePixelRatio:e,freezeOnOffscreen:r,quality:o,...i}=t;this._renderConfig={...this._renderConfig,...i,devicePixelRatio:e||nt(),freezeOnOffscreen:r??!0,...o!==void 0&&{quality:o}},o!==void 0&&this._dotLottieCore&&this._dotLottieCore.set_quality(o),y&&this._canvas instanceof HTMLCanvasElement&&(this._renderConfig.autoResize?R.observe(this._canvas,this):R.unobserve(this._canvas),this._renderConfig.freezeOnOffscreen?(k.observe(this._canvas,this),V(this._canvas)||this.freeze()):(k.unobserve(this._canvas),this._isFrozen&&this.unfreeze()))}loadAnimation(t){if(this._dotLottieCore===null||this._dotLottieCore.animation_id()===t||!this._canvas)return;this._syncCanvasSize(),this._setupTarget(this._canvas.width,this._canvas.height),this._dotLottieCore.load_animation_from_id(t)?(this._renderConfig.quality!==void 0&&this._dotLottieCore.set_quality(this._renderConfig.quality),this._drainPlayerEvents(),this._dotLottieCore.render(),this._draw()):this._dispatchError(`Failed to load animation with id: ${t}`)}setMarker(t){if(this._dotLottieCore===null)return;this.markers().some(o=>o.name===t)?(this._marker=t,this._dotLottieCore.set_marker(t)):(this._marker="",this._segment=null,this._dotLottieCore.clear_marker(),this._dotLottieCore.clear_segment())}markers(){let t=this._dotLottieCore?.markers();return t&&Array.isArray(t)?t:[]}setTheme(t){if(this._dotLottieCore===null)return!1;let e=this._dotLottieCore.set_theme(t);return e&&(this._dotLottieCore.render(),this._draw()),e}resetTheme(){if(this._dotLottieCore===null)return!1;let t=this._dotLottieCore.reset_theme();return t&&(this._dotLottieCore.render(),this._draw()),t}setThemeData(t){if(this._dotLottieCore===null)return!1;let e=typeof t=="string"?t:JSON.stringify(t),r=this._dotLottieCore.set_theme_data(e);return r&&(this._dotLottieCore.render(),this._draw()),r}setSlots(t){this._dotLottieCore!==null&&this._dotLottieCore.set_slots_str(JSON.stringify(t))&&(this._dotLottieCore.render(),this._draw())}_isKeyframeArray(t){return Array.isArray(t)&&t.length>0&&typeof t[0]=="object"&&t[0]!==null&&"t"in t[0]&&"s"in t[0]}getSlotIds(){if(!this._dotLottieCore)return[];let t=this._dotLottieCore.get_slot_ids();return Array.isArray(t)?t:[]}getSlotType(t){if(!this._dotLottieCore)return;let e=this._dotLottieCore.get_slot_type(t);if(e)return e}getSlot(t){if(!this._dotLottieCore)return;let e=this._dotLottieCore.get_slot_str(t);if(e)try{return JSON.parse(e)}catch{return}}getSlots(){if(!this._dotLottieCore)return{};try{return JSON.parse(this._dotLottieCore.get_slots_str())}catch{return{}}}setColorSlot(t,e){if(this._dotLottieCore===null)return!1;let r=this._isKeyframeArray(e),o=JSON.stringify({a:r?1:0,k:e}),i=this._dotLottieCore.set_slot_str(t,o);return this._dotLottieCore.render(),this._draw(),i}setScalarSlot(t,e){if(this._dotLottieCore===null)return!1;let o=JSON.stringify({a:typeof e!="number"?1:0,k:e}),i=this._dotLottieCore.set_slot_str(t,o);return this._dotLottieCore.render(),this._draw(),i}setVectorSlot(t,e){if(this._dotLottieCore===null)return!1;let r=this._isKeyframeArray(e),o=JSON.stringify({a:r?1:0,k:e}),i=this._dotLottieCore.set_slot_str(t,o);return this._dotLottieCore.render(),this._draw(),i}setGradientSlot(t,e,r){if(this._dotLottieCore===null)return!1;let o=this._isKeyframeArray(e),i=JSON.stringify({k:{a:o?1:0,k:e},p:r}),_=this._dotLottieCore.set_slot_str(t,i);return this._dotLottieCore.render(),this._draw(),_}setBezierPathSlot(t,e){if(this._dotLottieCore===null)return!1;let r=_=>{let d=_.v.map(()=>[0,0]);return{i:_.i??d,o:_.o??d,v:_.v,c:_.c??!1}},o=Array.isArray(e)?JSON.stringify({a:1,k:e.map(_=>({..._,s:[r(_.s)]}))}):JSON.stringify({a:0,k:r(e)}),i=this._dotLottieCore.set_slot_str(t,o);return this._dotLottieCore.render(),this._draw(),i}setTextSlot(t,e){if(this._dotLottieCore===null)return!1;let r=this._dotLottieCore.get_slot_str(t),o=e;if(r){let d=JSON.parse(r);if(d&&"k"in d&&Array.isArray(d.k)){let v=d.k[0];"s"in v&&typeof v.s=="object"&&(o={...v.s,...e})}}let i=JSON.stringify({a:0,k:[{t:0,s:o}]}),_=this._dotLottieCore.set_slot_str(t,i);return this._dotLottieCore.render(),this._draw(),_}async setImageSlot(t,e){if(this._dotLottieCore===null)return!1;let r=await ht(e);if(this._dotLottieCore===null)return!1;let o=this._dotLottieCore.set_image_slot(t,r);return this._dotLottieCore.render(),this._draw(),o}resetSlot(t){if(this._dotLottieCore===null)return!1;let e=this._dotLottieCore.reset_slot(t);return this._dotLottieCore.render(),this._draw(),e}clearSlot(t){if(this._dotLottieCore===null)return!1;let e=this._dotLottieCore.clear_slot(t);return this._dotLottieCore.render(),this._draw(),e}resetSlots(){if(this._dotLottieCore===null)return!1;let t=this._dotLottieCore.reset_slots();return this._dotLottieCore.render(),this._draw(),t}clearSlots(){if(this._dotLottieCore===null)return!1;let t=this._dotLottieCore.clear_slots();return this._dotLottieCore.render(),this._draw(),t}setLayout(t){this._dotLottieCore!==null&&this._dotLottieCore.set_layout(t.fit??"contain",t.align?.[0]??.5,t.align?.[1]??.5)}setViewport(t,e,r,o){return this._dotLottieCore===null?!1:this._dotLottieCore.set_viewport(t,e,r,o)}static setWasmUrl(t){K().setWasmUrl(t)}static preload(){return K().load()}static async registerFont(t,e){try{await K().load();let r;if(typeof e=="string"){let i=await fetch(e);if(!i.ok)return console.error(`Failed to fetch font from URL: ${e}. Status: ${i.status}`),!1;r=new Uint8Array(await i.arrayBuffer())}else e instanceof Uint8Array?r=e:r=new Uint8Array(e);let o=dt(t,r);return o||console.error(`Failed to register font "${t}". Font data may be invalid.`),o}catch(r){return console.error(`Error registering font "${t}":`,r),!1}}animationSize(){let t=this._dotLottieCore?.animation_size();return{width:t?.[0]??0,height:t?.[1]??0}}stateMachineLoad(t){return this._dotLottieCore?this._dotLottieCore.state_machine_load_from_id(t):!1}stateMachineLoadData(t){return this._dotLottieCore?this._dotLottieCore.state_machine_load(t):!1}stateMachineSetConfig(t){this._stateMachineConfig=t}stateMachineStart(){if(this._dotLottieCore===null)return!1;let t=this._dotLottieCore.sm_start(this._stateMachineConfig?.openUrlPolicy?.requireUserInteraction??!0,this._stateMachineConfig?.openUrlPolicy?.whitelist??[]);return this._drainSmEvents(),t&&(this._isStateMachineRunning=!0,this._setupStateMachineListeners(),this._startAnimationLoop()),t}stateMachineStop(){if(!this._dotLottieCore)return!1;let t=this._dotLottieCore.sm_stop();return this._drainSmEvents(),t&&(this._isStateMachineRunning=!1,this._cleanupStateMachineListeners(),this._dotLottieCore.status()!==C.Playing&&this._stopAnimationLoop()),t}stateMachineGetStatus(){return this._dotLottieCore?.sm_status()??""}stateMachineGetCurrentState(){return this._dotLottieCore?.sm_current_state()??""}stateMachineGetActiveId(){return this._dotLottieCore?.state_machine_id()??""}stateMachineOverrideState(t,e=!1){return this._dotLottieCore?.sm_override_current_state(t,e)??!1}stateMachineSetSeed(t){return this._dotLottieCore?.sm_set_seed(BigInt(Math.trunc(t)))??!1}stateMachineGet(t){return this._dotLottieCore?.get_state_machine(t)??""}stateMachineGetListeners(){if(!this._dotLottieCore)return[];let t=this._dotLottieCore.sm_framework_setup();return Array.isArray(t)?t:[]}stateMachineSetBooleanInput(t,e){return this._dotLottieCore?.sm_set_boolean_input(t,e)??!1}stateMachineSetNumericInput(t,e){return this._dotLottieCore?.sm_set_numeric_input(t,e)??!1}stateMachineSetStringInput(t,e){return this._dotLottieCore?.sm_set_string_input(t,e)??!1}stateMachineGetBooleanInput(t){return this._dotLottieCore?.sm_get_boolean_input(t)??void 0}stateMachineGetNumericInput(t){return this._dotLottieCore?.sm_get_numeric_input(t)??void 0}stateMachineGetStringInput(t){return this._dotLottieCore?.sm_get_string_input(t)??void 0}stateMachineGetInputs(){if(!this._dotLottieCore)return[];let t=this._dotLottieCore.sm_get_inputs();return Array.isArray(t)?t:[]}stateMachineResetInput(t){this._dotLottieCore?.sm_reset_input(t)}stateMachineFireEvent(t){this._dotLottieCore?.sm_fire(t)}stateMachinePostClickEvent(t,e){this._dotLottieCore?.sm_post_click(t,e)}stateMachinePostPointerUpEvent(t,e){this._dotLottieCore?.sm_post_pointer_up(t,e)}stateMachinePostPointerDownEvent(t,e){this._dotLottieCore?.sm_post_pointer_down(t,e)}stateMachinePostPointerMoveEvent(t,e){this._dotLottieCore?.sm_post_pointer_move(t,e)}stateMachinePostPointerEnterEvent(t,e){this._dotLottieCore?.sm_post_pointer_enter(t,e)}stateMachinePostPointerExitEvent(t,e){this._dotLottieCore?.sm_post_pointer_exit(t,e)}_onClick(t){let e=F(t);e&&this.stateMachinePostClickEvent(e.x,e.y)}_onPointerUp(t){let e=F(t);e&&this.stateMachinePostPointerUpEvent(e.x,e.y)}_onPointerDown(t){let e=F(t);e&&this.stateMachinePostPointerDownEvent(e.x,e.y)}_onPointerMove(t){let e=F(t);e&&this.stateMachinePostPointerMoveEvent(e.x,e.y)}_onPointerEnter(t){let e=F(t);e&&this.stateMachinePostPointerEnterEvent(e.x,e.y)}_onPointerLeave(t){let e=F(t);e&&this.stateMachinePostPointerExitEvent(e.x,e.y)}_setupStateMachineListeners(){if(y&&this._canvas instanceof HTMLCanvasElement&&this._dotLottieCore!==null&&this.isLoaded){let t=this.stateMachineGetListeners();this._cleanupStateMachineListeners(),t.includes("Click")&&(this._boundOnClick=this._onClick.bind(this),this._canvas.addEventListener("click",this._boundOnClick)),t.includes("PointerUp")&&(this._boundOnPointerUp=this._onPointerUp.bind(this),this._canvas.addEventListener("pointerup",this._boundOnPointerUp)),t.includes("PointerDown")&&(this._boundOnPointerDown=this._onPointerDown.bind(this),this._canvas.addEventListener("pointerdown",this._boundOnPointerDown)),t.includes("PointerMove")&&(this._boundOnPointerMove=this._onPointerMove.bind(this),this._canvas.addEventListener("pointermove",this._boundOnPointerMove)),t.includes("PointerEnter")&&(this._boundOnPointerEnter=this._onPointerEnter.bind(this),this._canvas.addEventListener("pointerenter",this._boundOnPointerEnter)),t.includes("PointerExit")&&(this._boundOnPointerLeave=this._onPointerLeave.bind(this),this._canvas.addEventListener("pointerleave",this._boundOnPointerLeave))}}_cleanupStateMachineListeners(){y&&this._canvas instanceof HTMLCanvasElement&&(this._boundOnClick&&(this._canvas.removeEventListener("click",this._boundOnClick),this._boundOnClick=null),this._boundOnPointerUp&&(this._canvas.removeEventListener("pointerup",this._boundOnPointerUp),this._boundOnPointerUp=null),this._boundOnPointerDown&&(this._canvas.removeEventListener("pointerdown",this._boundOnPointerDown),this._boundOnPointerDown=null),this._boundOnPointerMove&&(this._canvas.removeEventListener("pointermove",this._boundOnPointerMove),this._boundOnPointerMove=null),this._boundOnPointerEnter&&(this._canvas.removeEventListener("pointerenter",this._boundOnPointerEnter),this._boundOnPointerEnter=null),this._boundOnPointerLeave&&(this._canvas.removeEventListener("pointerleave",this._boundOnPointerLeave),this._boundOnPointerLeave=null))}};var a=new Map,Tt={ready:n=>t=>{let e={id:"",method:"onReady",result:{instanceId:n,event:t}};self.postMessage(e)},complete:n=>t=>{let e={id:"",method:"onComplete",result:{instanceId:n,event:t}};self.postMessage(e)},load:n=>t=>{let r={id:"",method:"onLoad",result:{instanceId:n,event:t}};self.postMessage(r)},loadError:n=>t=>{let r={id:"",method:"onLoadError",result:{instanceId:n,event:t}};self.postMessage(r)},renderError:n=>t=>{let r={id:"",method:"onRenderError",result:{instanceId:n,event:t}};self.postMessage(r)},loop:n=>t=>{let r={id:"",method:"onLoop",result:{instanceId:n,event:t}};self.postMessage(r)},play:n=>t=>{let r={id:"",method:"onPlay",result:{instanceId:n,event:t}};self.postMessage(r)},pause:n=>t=>{let r={id:"",method:"onPause",result:{instanceId:n,event:t}};self.postMessage(r)},stop:n=>t=>{let r={id:"",method:"onStop",result:{instanceId:n,event:t}};self.postMessage(r)},frame:n=>t=>{let r={id:"",method:"onFrame",result:{instanceId:n,event:t}};self.postMessage(r)},render:n=>t=>{let r={id:"",method:"onRender",result:{instanceId:n,event:t}};self.postMessage(r)},freeze:n=>t=>{let r={id:"",method:"onFreeze",result:{instanceId:n,event:t}};self.postMessage(r)},unfreeze:n=>t=>{let r={id:"",method:"onUnfreeze",result:{instanceId:n,event:t}};self.postMessage(r)},destroy:n=>t=>{let r={id:"",method:"onDestroy",result:{instanceId:n,event:t}};self.postMessage(r)},stateMachineStart:n=>t=>{let r={id:"",method:"onStateMachineStart",result:{instanceId:n,event:t}};self.postMessage(r)},stateMachineStop:n=>t=>{let r={id:"",method:"onStateMachineStop",result:{instanceId:n,event:t}};self.postMessage(r)},stateMachineTransition:n=>t=>{let r={id:"",method:"onStateMachineTransition",result:{instanceId:n,event:t}};self.postMessage(r)},stateMachineStateEntered:n=>t=>{let r={id:"",method:"onStateMachineStateEntered",result:{instanceId:n,event:t}};self.postMessage(r)},stateMachineStateExit:n=>t=>{let r={id:"",method:"onStateMachineStateExit",result:{instanceId:n,event:t}};self.postMessage(r)},stateMachineCustomEvent:n=>t=>{let r={id:"",method:"onStateMachineCustomEvent",result:{instanceId:n,event:t}};self.postMessage(r)},stateMachineError:n=>t=>{let r={id:"",method:"onStateMachineError",result:{instanceId:n,event:t}};self.postMessage(r)},stateMachineBooleanInputValueChange:n=>t=>{let r={id:"",method:"onStateMachineBooleanInputValueChange",result:{instanceId:n,event:t}};self.postMessage(r)},stateMachineNumericInputValueChange:n=>t=>{let r={id:"",method:"onStateMachineNumericInputValueChange",result:{instanceId:n,event:t}};self.postMessage(r)},stateMachineStringInputValueChange:n=>t=>{let r={id:"",method:"onStateMachineStringInputValueChange",result:{instanceId:n,event:t}};self.postMessage(r)},stateMachineInputFired:n=>t=>{let r={id:"",method:"onStateMachineInputFired",result:{instanceId:n,event:t}};self.postMessage(r)},stateMachineInternalMessage:n=>t=>{let r={id:"",method:"onStateMachineInternalMessage",result:{instanceId:n,event:t}};self.postMessage(r)}},st={setTransform(n){let t=n.params.instanceId,e=a.get(t);if(!e)throw new Error(`Instance with id ${t} does not exist.`);return e.setTransform(n.params.transform)},getTransform(n){let t=n.params.instanceId,e=a.get(t);if(!e)throw new Error(`Instance with id ${t} does not exist.`);return e.getTransform()},getDotLottieInstanceState(n){let t=n.params.instanceId,e=a.get(t);if(!e)throw new Error(`Instance with id ${t} does not exist.`);return{state:{loopCount:e.loopCount,isLoaded:e.isLoaded,isPaused:e.isPaused,isPlaying:e.isPlaying,isStopped:e.isStopped,isFrozen:e.isFrozen,loop:e.loop,mode:e.mode,speed:e.speed,volume:e.volume,currentFrame:e.currentFrame,totalFrames:e.totalFrames,duration:e.duration,useFrameInterpolation:e.useFrameInterpolation,renderConfig:e.renderConfig,marker:e.marker,backgroundColor:e.backgroundColor,markers:e.markers(),activeAnimationId:e.activeAnimationId,activeThemeId:e.activeThemeId,autoplay:e.autoplay,segment:e.segment,layout:e.layout,isReady:e.isReady,manifest:e.manifest}}},setLayout(n){let t=n.params.instanceId,e=n.params.layout,r=a.get(t);if(!r)throw new Error(`Instance with id ${t} does not exist.`);r.setLayout(e)},stateMachineGetListeners(n){let t=n.params.instanceId,e=a.get(t);if(!e)throw new Error(`Instance with id ${t} does not exist.`);return e.stateMachineGetListeners()},stateMachineStart(n){let t=n.params.instanceId,e=a.get(t);if(!e)throw new Error(`Instance with id ${t} does not exist.`);return e.stateMachineStart()},stateMachineStop(n){let t=n.params.instanceId,e=a.get(t);if(!e)throw new Error(`Instance with id ${t} does not exist.`);return e.stateMachineStop()},stateMachineLoad(n){let t=n.params.instanceId,e=n.params.stateMachineId,r=a.get(t);if(!r)throw new Error(`Instance with id ${t} does not exist.`);return r.stateMachineLoad(e)},stateMachineLoadData(n){let t=n.params.instanceId,e=n.params.stateMachineData,r=a.get(t);if(!r)throw new Error(`Instance with id ${t} does not exist.`);return r.stateMachineLoadData(e)},stateMachinePostClickEvent(n){let t=n.params.instanceId,e=n.params.x,r=n.params.y,o=a.get(t);if(!o)throw new Error(`Instance with id ${t} does not exist.`);return o.stateMachinePostClickEvent(e,r)},stateMachinePostPointerUpEvent(n){let t=n.params.instanceId,e=n.params.x,r=n.params.y,o=a.get(t);if(!o)throw new Error(`Instance with id ${t} does not exist.`);return o.stateMachinePostPointerUpEvent(e,r)},stateMachinePostPointerDownEvent(n){let t=n.params.instanceId,e=n.params.x,r=n.params.y,o=a.get(t);if(!o)throw new Error(`Instance with id ${t} does not exist.`);return o.stateMachinePostPointerDownEvent(e,r)},stateMachinePostPointerMoveEvent(n){let t=n.params.instanceId,e=n.params.x,r=n.params.y,o=a.get(t);if(!o)throw new Error(`Instance with id ${t} does not exist.`);return o.stateMachinePostPointerMoveEvent(e,r)},stateMachinePostPointerEnterEvent(n){let t=n.params.instanceId,e=n.params.x,r=n.params.y,o=a.get(t);if(!o)throw new Error(`Instance with id ${t} does not exist.`);return o.stateMachinePostPointerEnterEvent(e,r)},stateMachinePostPointerExitEvent(n){let t=n.params.instanceId,e=n.params.x,r=n.params.y,o=a.get(t);if(!o)throw new Error(`Instance with id ${t} does not exist.`);return o.stateMachinePostPointerExitEvent(e,r)},stateMachineSetNumericInput:n=>{let t=n.params.instanceId,e=n.params.name,r=n.params.value,o=a.get(t);if(!o)throw new Error(`Instance with id ${t} does not exist.`);return o.stateMachineSetNumericInput(e,r)},stateMachineSetBooleanInput:n=>{let t=n.params.instanceId,e=n.params.name,r=n.params.value,o=a.get(t);if(!o)throw new Error(`Instance with id ${t} does not exist.`);return o.stateMachineSetBooleanInput(e,r)},stateMachineSetConfig:n=>{let t=n.params.instanceId,e=n.params.config,r=a.get(t);if(!r)throw new Error(`Instance with id ${t} does not exist.`);r.stateMachineSetConfig(e)},stateMachineSetStringInput:n=>{let t=n.params.instanceId,e=n.params.name,r=n.params.value,o=a.get(t);if(!o)throw new Error(`Instance with id ${t} does not exist.`);return o.stateMachineSetStringInput(e,r)},stateMachineGetNumericInput:n=>{let t=n.params.instanceId,e=n.params.name,r=a.get(t);if(!r)throw new Error(`Instance with id ${t} does not exist.`);return r.stateMachineGetNumericInput(e)},stateMachineGetBooleanInput:n=>{let t=n.params.instanceId,e=n.params.name,r=a.get(t);if(!r)throw new Error(`Instance with id ${t} does not exist.`);return r.stateMachineGetBooleanInput(e)},stateMachineGetStringInput:n=>{let t=n.params.instanceId,e=n.params.name,r=a.get(t);if(!r)throw new Error(`Instance with id ${t} does not exist.`);return r.stateMachineGetStringInput(e)},stateMachineGetInputs:n=>{let t=n.params.instanceId,e=a.get(t);if(!e)throw new Error(`Instance with id ${t} does not exist.`);return e.stateMachineGetInputs()},stateMachineFireEvent:n=>{let t=n.params.instanceId,e=n.params.name,r=a.get(t);if(!r)throw new Error(`Instance with id ${t} does not exist.`);return r.stateMachineFireEvent(e)},stateMachineGetStatus:n=>{let t=n.params.instanceId,e=a.get(t);if(!e)throw new Error(`Instance with id ${t} does not exist.`);return e.stateMachineGetStatus()},stateMachineGetCurrentState:n=>{let t=n.params.instanceId,e=a.get(t);if(!e)throw new Error(`Instance with id ${t} does not exist.`);return e.stateMachineGetCurrentState()},stateMachineGetActiveId:n=>{let t=n.params.instanceId,e=a.get(t);if(!e)throw new Error(`Instance with id ${t} does not exist.`);return e.stateMachineGetActiveId()},stateMachineOverrideState:n=>{let t=n.params.instanceId,e=n.params.state,r=n.params.immediate,o=a.get(t);if(!o)throw new Error(`Instance with id ${t} does not exist.`);return o.stateMachineOverrideState(e,r)},stateMachineResetInput:n=>{let t=n.params.instanceId,e=a.get(t);if(!e)throw new Error(`Instance with id ${t} does not exist.`);e.stateMachineResetInput(n.params.name)},stateMachineSetSeed:n=>{let t=n.params.instanceId,e=n.params.seed,r=a.get(t);if(!r)throw new Error(`Instance with id ${t} does not exist.`);return r.stateMachineSetSeed(e)},stateMachineGet:n=>{let t=n.params.instanceId,e=n.params.stateMachineId,r=a.get(t);if(!r)throw new Error(`Instance with id ${t} does not exist.`);return r.stateMachineGet(e)},create:n=>{let t=n.params.instanceId,e=n.params.config,r=n.params.width,o=n.params.height;if(a.has(t))throw new Error(`Instance with id ${t} already exists.`);let i=new O(e);return i.canvas&&(i.canvas.height=o,i.canvas.width=r),a.set(t,i),["complete","frame","load","loadError","renderError","loop","pause","play","stop","destroy","freeze","unfreeze","render","ready","stateMachineStart","stateMachineStop","stateMachineTransition","stateMachineStateEntered","stateMachineStateExit","stateMachineCustomEvent","stateMachineError","stateMachineBooleanInputValueChange","stateMachineNumericInputValueChange","stateMachineStringInputValueChange","stateMachineInputFired","stateMachineInternalMessage"].forEach(d=>{i.addEventListener(d,Tt[d](t))}),{instanceId:t}},destroy:n=>{let t=n.params.instanceId,e=a.get(t);e&&(e.destroy(),a.delete(t))},freeze:n=>{let t=n.params.instanceId,e=a.get(t);if(!e)throw new Error(`Instance with id ${t} does not exist.`);e.freeze()},load:n=>{let t=n.params.instanceId,e=n.params.config,r=a.get(t);if(!r)throw new Error(`Instance with id ${t} does not exist.`);r.load(e)},loadAnimation:n=>{let t=n.params.instanceId,e=n.params.animationId,r=a.get(t);if(!r)throw new Error(`Instance with id ${t} does not exist.`);r.loadAnimation(e)},setTheme:n=>{let t=n.params.instanceId,e=n.params.themeId,r=a.get(t);if(!r)throw new Error(`Instance with id ${t} does not exist.`);return r.setTheme(e)},setThemeData:n=>{let t=n.params.instanceId,e=n.params.themeData,r=a.get(t);if(!r)throw new Error(`Instance with id ${t} does not exist.`);return r.setThemeData(e)},pause:n=>{let t=n.params.instanceId,e=a.get(t);if(!e)throw new Error(`Instance with id ${t} does not exist.`);return e.pause()},play:n=>{let t=n.params.instanceId,e=a.get(t);if(!e)throw new Error(`Instance with id ${t} does not exist.`);return e.play()},registerFont:async n=>{let{fontName:t,fontSource:e}=n.params;return O.registerFont(t,e)},resize:n=>{let t=n.params.instanceId,e=n.params.width,r=n.params.height,o=a.get(t);if(!o)throw new Error(`Instance with id ${t} does not exist.`);o.canvas&&(o.canvas.height=r,o.canvas.width=e),o.resize()},setBackgroundColor:n=>{let t=n.params.instanceId,e=n.params.backgroundColor,r=a.get(t);if(!r)throw new Error(`Instance with id ${t} does not exist.`);r.setBackgroundColor(e)},setSlots:n=>{let t=n.params.instanceId,e=a.get(t);if(!e)throw new Error(`Instance with id ${t} does not exist.`);e.setSlots(n.params.slots)},getSlotIds:n=>{let t=n.params.instanceId,e=a.get(t);if(!e)throw new Error(`Instance with id ${t} does not exist.`);return e.getSlotIds()},getSlotType:n=>{let t=n.params.instanceId,e=a.get(t);if(!e)throw new Error(`Instance with id ${t} does not exist.`);return e.getSlotType(n.params.slotId)},getSlot:n=>{let t=n.params.instanceId,e=a.get(t);if(!e)throw new Error(`Instance with id ${t} does not exist.`);return e.getSlot(n.params.slotId)},getSlots:n=>{let t=n.params.instanceId,e=a.get(t);if(!e)throw new Error(`Instance with id ${t} does not exist.`);return e.getSlots()},setColorSlot:n=>{let t=n.params.instanceId,e=a.get(t);if(!e)throw new Error(`Instance with id ${t} does not exist.`);return e.setColorSlot(n.params.slotId,n.params.value)},setScalarSlot:n=>{let t=n.params.instanceId,e=a.get(t);if(!e)throw new Error(`Instance with id ${t} does not exist.`);return e.setScalarSlot(n.params.slotId,n.params.value)},setVectorSlot:n=>{let t=n.params.instanceId,e=a.get(t);if(!e)throw new Error(`Instance with id ${t} does not exist.`);return e.setVectorSlot(n.params.slotId,n.params.value)},setGradientSlot:n=>{let t=n.params.instanceId,e=a.get(t);if(!e)throw new Error(`Instance with id ${t} does not exist.`);return e.setGradientSlot(n.params.slotId,n.params.value,n.params.colorStopCount)},setBezierPathSlot:n=>{let t=n.params.instanceId,e=a.get(t);if(!e)throw new Error(`Instance with id ${t} does not exist.`);return e.setBezierPathSlot(n.params.slotId,n.params.value)},setTextSlot:n=>{let t=n.params.instanceId,e=a.get(t);if(!e)throw new Error(`Instance with id ${t} does not exist.`);return e.setTextSlot(n.params.slotId,n.params.value)},setImageSlot:n=>{let t=n.params.instanceId,e=a.get(t);if(!e)throw new Error(`Instance with id ${t} does not exist.`);return e.setImageSlot(n.params.slotId,n.params.src)},resetSlot:n=>{let t=n.params.instanceId,e=a.get(t);if(!e)throw new Error(`Instance with id ${t} does not exist.`);return e.resetSlot(n.params.slotId)},clearSlot:n=>{let t=n.params.instanceId,e=a.get(t);if(!e)throw new Error(`Instance with id ${t} does not exist.`);return e.clearSlot(n.params.slotId)},resetSlots:n=>{let t=n.params.instanceId,e=a.get(t);if(!e)throw new Error(`Instance with id ${t} does not exist.`);return e.resetSlots()},clearSlots:n=>{let t=n.params.instanceId,e=a.get(t);if(!e)throw new Error(`Instance with id ${t} does not exist.`);return e.clearSlots()},setFrame:n=>{let t=n.params.instanceId,e=n.params.frame,r=a.get(t);if(!r)throw new Error(`Instance with id ${t} does not exist.`);r.setFrame(e)},setMode:n=>{let t=n.params.instanceId,e=n.params.mode,r=a.get(t);if(!r)throw new Error(`Instance with id ${t} does not exist.`);r.setMode(e)},setRenderConfig:n=>{let t=n.params.instanceId,e=n.params.renderConfig,r=a.get(t);if(!r)throw new Error(`Instance with id ${t} does not exist.`);r.setRenderConfig(e)},setSegment:n=>{let t=n.params.instanceId,e=n.params.segment,r=a.get(t);if(!r)throw new Error(`Instance with id ${t} does not exist.`);r.setSegment(e[0],e[1])},resetSegment:n=>{let t=n.params.instanceId,e=a.get(t);if(!e)throw new Error(`Instance with id ${t} does not exist.`);e.resetSegment()},setSpeed:n=>{let t=n.params.instanceId,e=n.params.speed,r=a.get(t);if(!r)throw new Error(`Instance with id ${t} does not exist.`);r.setSpeed(e)},setVolume:n=>{let t=n.params.instanceId,e=n.params.volume,r=a.get(t);if(!r)throw new Error(`Instance with id ${t} does not exist.`);r.setVolume(e)},setUseFrameInterpolation:n=>{let t=n.params.instanceId,e=n.params.useFrameInterpolation,r=a.get(t);if(!r)throw new Error(`Instance with id ${t} does not exist.`);r.setUseFrameInterpolation(e)},setWasmUrl:n=>{O.setWasmUrl(n.params.url)},stop:n=>{let t=n.params.instanceId,e=a.get(t);if(!e)throw new Error(`Instance with id ${t} does not exist.`);e.stop()},unfreeze:n=>{let t=n.params.instanceId,e=a.get(t);if(!e)throw new Error(`Instance with id ${t} does not exist.`);e.unfreeze()},setViewport(n){let t=n.params.instanceId,e=n.params.x,r=n.params.y,o=n.params.width,i=n.params.height,_=a.get(t);if(!_)throw new Error(`Instance with id ${t} does not exist.`);return _.setViewport(e,r,o,i)},animationSize(n){let t=n.params.instanceId,e=a.get(t);if(!e)throw new Error(`Instance with id ${t} does not exist.`);let{height:r,width:o}=e.animationSize();return{height:r,width:o}},setMarker(n){let t=n.params.instanceId,e=n.params.marker,r=a.get(t);if(!r)throw new Error(`Instance with id ${t} does not exist.`);r.setMarker(e)},setLoop(n){let t=n.params.instanceId,e=n.params.loop,r=a.get(t);if(!r)throw new Error(`Instance with id ${t} does not exist.`);r.setLoop(e)},setLoopCount(n){let t=n.params.instanceId,e=n.params.loopCount,r=a.get(t);if(!r)throw new Error(`Instance with id ${t} does not exist.`);r.setLoopCount(e)}};function At(n){let t=n.method;if(Object.hasOwn(st,t)&&typeof st[t]=="function")return st[t](n);throw new Error(`Method ${String(t)} is not implemented in commands.`)}self.onmessage=async n=>{try{let t=await At(n.data),e={id:n.data.id,method:n.data.method,result:t};self.postMessage(e)}catch(t){let e={id:n.data.id,method:n.data.method,error:t.message};self.postMessage(e)}};var Ft="",ae=Ft;})();\n'], { type: "application/javascript" }), n2 = URL.createObjectURL(e2), i2 = new Worker(n2);
      return URL.revokeObjectURL(n2), i2;
    }
  }, Z = class {
    constructor() {
      s(this, "_workers", /* @__PURE__ */ new Map()), s(this, "_animationWorkerMap", /* @__PURE__ */ new Map()), s(this, "_eventHandlers", /* @__PURE__ */ new Map()), s(this, "_rpcHandlers", /* @__PURE__ */ new Map()), s(this, "_routeMessage", (t2) => {
        let e2 = t2.data;
        if (e2.id) {
          let n3 = this._rpcHandlers.get(e2.id);
          n3 && n3(t2);
          return;
        }
        let n2 = e2.result?.instanceId;
        if (n2) {
          let e3 = this._eventHandlers.get(n2);
          e3 && e3(t2);
        }
      });
    }
    getWorker(t2) {
      let e2 = this._workers.get(t2);
      return e2 || ((e2 = new Q()).addEventListener("message", this._routeMessage), this._workers.set(t2, e2)), e2;
    }
    assignAnimationToWorker(t2, e2) {
      this._animationWorkerMap.set(t2, e2);
    }
    unassignAnimationFromWorker(t2) {
      this._animationWorkerMap.delete(t2);
    }
    sendMessage(t2, e2, n2) {
      this.getWorker(t2).postMessage(e2, n2 || []);
    }
    broadcastMessage(t2, e2) {
      this._workers.forEach((n2) => {
        n2.postMessage(t2, e2 || []);
      });
    }
    terminateWorker(t2) {
      let e2 = this._workers.get(t2);
      e2 && (e2.removeEventListener("message", this._routeMessage), e2.terminate(), this._workers.delete(t2));
    }
    registerEventHandler(t2, e2) {
      this._eventHandlers.set(t2, e2);
    }
    unregisterEventHandler(t2) {
      this._eventHandlers.delete(t2);
    }
    registerRpcReplyHandler(t2, e2) {
      this._rpcHandlers.set(t2, e2);
    }
    unregisterRpcReplyHandler(t2) {
      this._rpcHandlers.delete(t2);
    }
  };
  function tt(t2, e2) {
    if ("u" > typeof HTMLCanvasElement && t2 instanceof HTMLCanvasElement) {
      let { height: n2, width: i2 } = t2.getBoundingClientRect();
      if (0 !== n2 && 0 !== i2) return { width: i2 * e2, height: n2 * e2 };
    }
    return { width: t2.width, height: t2.height };
  }
  function te() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
  }
  let tn = null;
  function ti() {
    return tn ?? (tn = new Z()), tn;
  }
  function tr(t2, e2) {
    return { id: `dotlottie-request-${te()}`, method: t2, params: e2 };
  }
  let ts = "", ta = /* @__PURE__ */ new Map(), to = false;
  function t_(t2) {
    if (typeof document > "u") return t2;
    try {
      return new URL(t2, document.baseURI).href;
    } catch {
      return t2;
    }
  }
  function td(t2) {
    let { assetResolver: e2, ...n2 } = t2;
    return void 0 === e2 || to || (to = true, console.warn("[dotlottie-web] `assetResolver` is not supported by DotLottieWorker and has been ignored: a resolver must run synchronously, which is not possible across the worker boundary. Use `DotLottie` instead if the animation references assets it does not embed.")), "string" == typeof n2.src ? { ...n2, src: t_(n2.src) } : n2;
  }
  var tl = class {
    constructor(t2) {
      if (s(this, "_eventManager", new D()), s(this, "_id", void 0), s(this, "_workerId", void 0), s(this, "_worker", void 0), s(this, "_canvas", void 0), s(this, "_dotLottieInstanceState", { loopCount: 0, markers: [], autoplay: false, backgroundColor: "", currentFrame: 0, duration: 0, loop: false, mode: "forward", segment: [0, 0], speed: 1, volume: 1, totalFrames: 0, isLoaded: false, isPlaying: false, isPaused: false, isStopped: true, isFrozen: false, useFrameInterpolation: false, renderConfig: { devicePixelRatio: N() }, activeAnimationId: "", activeThemeId: "", layout: void 0, marker: "", isReady: false, manifest: null }), s(this, "_created", false), s(this, "_retired", false), s(this, "_boundOnClick", null), s(this, "_boundOnPointerUp", null), s(this, "_boundOnPointerDown", null), s(this, "_boundOnPointerMove", null), s(this, "_boundOnPointerEnter", null), s(this, "_boundOnPointerLeave", null), s(this, "_pendingConfig", null), t2.canvas) {
        let e3 = "u" > typeof HTMLCanvasElement && t2.canvas instanceof HTMLCanvasElement, n2 = "u" > typeof OffscreenCanvas && t2.canvas instanceof OffscreenCanvas;
        if (!e3 && !n2) throw Error("Worker-based DotLottie requires HTMLCanvasElement or OffscreenCanvas");
      }
      this._canvas = t2.canvas ?? null, this._id = `dotlottie-${te()}`, this._workerId = t2.workerId || "defaultWorker", this._worker = ti().getWorker(this._workerId), ti().assignAnimationToWorker(this._id, this._workerId), ts && this._sendMessage("setWasmUrl", { url: ts });
      let e2 = { ...t2, renderConfig: { ...t2.renderConfig, devicePixelRatio: t2.renderConfig?.devicePixelRatio || N(), freezeOnOffscreen: t2.renderConfig?.freezeOnOffscreen ?? true } };
      this._pendingConfig = e2, this._canvas && (this._create(e2), this._pendingConfig = null), ti().registerEventHandler(this._id, this._handleWorkerEvent.bind(this));
    }
    async _handleWorkerEvent(t2) {
      let e2 = t2.data;
      if (!e2.id && ("onLoad" === e2.method && e2.result.instanceId === this._id && (await this._updateDotLottieInstanceState(), this._eventManager.dispatch(e2.result.event), d && this._canvas instanceof HTMLCanvasElement && (this._dotLottieInstanceState.renderConfig.freezeOnOffscreen && (z.observe(this._canvas, this), W(this._canvas) || await this.freeze()), this._dotLottieInstanceState.renderConfig.autoResize && $.observe(this._canvas, this))), "onComplete" === e2.method && e2.result.instanceId === this._id && (await this._updateDotLottieInstanceState(), this._eventManager.dispatch(e2.result.event)), "onDestroy" === e2.method && e2.result.instanceId === this._id && this._eventManager.dispatch(e2.result.event), "onUnfreeze" === e2.method && e2.result.instanceId === this._id && (await this._updateDotLottieInstanceState(), this._dotLottieInstanceState.isFrozen = false, this._eventManager.dispatch(e2.result.event)), "onFrame" === e2.method && e2.result.instanceId === this._id && (this._dotLottieInstanceState.currentFrame = e2.result.event.currentFrame, this._eventManager.dispatch(e2.result.event)), "onRender" === e2.method && e2.result.instanceId === this._id && this._eventManager.dispatch(e2.result.event), "onFreeze" === e2.method && e2.result.instanceId === this._id && (await this._updateDotLottieInstanceState(), this._eventManager.dispatch(e2.result.event)), "onPause" === e2.method && e2.result.instanceId === this._id && (await this._updateDotLottieInstanceState(), this._eventManager.dispatch(e2.result.event)), "onPlay" === e2.method && e2.result.instanceId === this._id && (await this._updateDotLottieInstanceState(), this._eventManager.dispatch(e2.result.event)), "onStop" === e2.method && e2.result.instanceId === this._id && (await this._updateDotLottieInstanceState(), this._eventManager.dispatch(e2.result.event)), "onLoadError" === e2.method && e2.result.instanceId === this._id && (await this._updateDotLottieInstanceState(), this._eventManager.dispatch(e2.result.event)), "onRenderError" === e2.method && e2.result.instanceId === this._id && this._eventManager.dispatch(e2.result.event), "onReady" === e2.method && e2.result.instanceId === this._id && (await this._updateDotLottieInstanceState(), this._eventManager.dispatch(e2.result.event)), "onLoop" === e2.method && e2.result.instanceId === this._id && (await this._updateDotLottieInstanceState(), this._eventManager.dispatch(e2.result.event)), "onStateMachineStart" === e2.method && e2.result.instanceId === this._id && (await this._updateDotLottieInstanceState(), this._setupStateMachineListeners(), this._eventManager.dispatch(e2.result.event)), "onStateMachineStop" === e2.method && e2.result.instanceId === this._id && (await this._updateDotLottieInstanceState(), this._cleanupStateMachineListeners(), this._eventManager.dispatch(e2.result.event)), "onStateMachineTransition" === e2.method && e2.result.instanceId === this._id && (await this._updateDotLottieInstanceState(), this._eventManager.dispatch(e2.result.event)), "onStateMachineStateEntered" === e2.method && e2.result.instanceId === this._id && (await this._updateDotLottieInstanceState(), this._eventManager.dispatch(e2.result.event)), "onStateMachineStateExit" === e2.method && e2.result.instanceId === this._id && (await this._updateDotLottieInstanceState(), this._eventManager.dispatch(e2.result.event)), "onStateMachineCustomEvent" === e2.method && e2.result.instanceId === this._id && (await this._updateDotLottieInstanceState(), this._eventManager.dispatch(e2.result.event)), "onStateMachineError" === e2.method && e2.result.instanceId === this._id && (await this._updateDotLottieInstanceState(), this._eventManager.dispatch(e2.result.event)), "onStateMachineBooleanInputValueChange" === e2.method && e2.result.instanceId === this._id && (await this._updateDotLottieInstanceState(), this._eventManager.dispatch(e2.result.event)), "onStateMachineNumericInputValueChange" === e2.method && e2.result.instanceId === this._id && (await this._updateDotLottieInstanceState(), this._eventManager.dispatch(e2.result.event)), "onStateMachineStringInputValueChange" === e2.method && e2.result.instanceId === this._id && (await this._updateDotLottieInstanceState(), this._eventManager.dispatch(e2.result.event)), "onStateMachineInputFired" === e2.method && e2.result.instanceId === this._id && (await this._updateDotLottieInstanceState(), this._eventManager.dispatch(e2.result.event)), "onStateMachineInternalMessage" === e2.method && e2.result.instanceId === this._id)) {
        await this._updateDotLottieInstanceState();
        let t3 = e2.result.event;
        t3.message.startsWith("OpenUrl: ") && V(t3.message);
      }
    }
    async _create(t2) {
      let e2;
      if (!this._canvas) return;
      if (this._canvas instanceof HTMLCanvasElement) {
        let n3 = ta.get(this._canvas);
        if (n3 && n3.workerId === this._workerId) return void await this._adopt(n3, t2);
        e2 = this._canvas.transferControlToOffscreen(), ta.set(this._canvas, { destroyTimer: null, facade: this, instanceId: this._id, workerId: this._workerId });
      } else e2 = this._canvas;
      let { instanceId: n2 } = await this._sendMessage("create", { instanceId: this._id, config: { ...td(t2), canvas: e2 }, ...tt(this._canvas, t2.renderConfig?.devicePixelRatio || N()) }, [e2]);
      if (n2 !== this._id) throw Error("Instance ID mismatch");
      this._retired || (this._created = true, await this._updateDotLottieInstanceState());
    }
    async _adopt(t2, e2) {
      null === t2.destroyTimer ? t2.facade._retire() : (clearTimeout(t2.destroyTimer), t2.destroyTimer = null), ti().unassignAnimationFromWorker(this._id), this._id = t2.instanceId, ti().assignAnimationToWorker(this._id, this._workerId), t2.facade = this, this._created = true;
      let { canvas: n2, ...i2 } = td(e2);
      await this._sendMessage("load", { config: i2, instanceId: this._id }), await this._updateDotLottieInstanceState();
    }
    _retire() {
      this._retired = true, this._created && (this._created = false, this._cleanupStateMachineListeners(), this._eventManager.dispatch({ type: "destroy" }), this._eventManager.removeAllEventListeners(), d && this._canvas instanceof HTMLCanvasElement && (z.unobserve(this._canvas), $.unobserve(this._canvas)));
    }
    get loopCount() {
      return this._dotLottieInstanceState.loopCount;
    }
    get isLoaded() {
      return this._dotLottieInstanceState.isLoaded;
    }
    get isPlaying() {
      return this._dotLottieInstanceState.isPlaying;
    }
    get isPaused() {
      return this._dotLottieInstanceState.isPaused;
    }
    get isStopped() {
      return this._dotLottieInstanceState.isStopped;
    }
    get currentFrame() {
      return this._dotLottieInstanceState.currentFrame;
    }
    get isFrozen() {
      return this._dotLottieInstanceState.isFrozen;
    }
    get totalFrames() {
      return this._dotLottieInstanceState.totalFrames;
    }
    get segment() {
      return this._dotLottieInstanceState.segment;
    }
    get speed() {
      return this._dotLottieInstanceState.speed;
    }
    get volume() {
      return this._dotLottieInstanceState.volume;
    }
    get duration() {
      return this._dotLottieInstanceState.duration;
    }
    get isReady() {
      return this._dotLottieInstanceState.isReady;
    }
    get mode() {
      return this._dotLottieInstanceState.mode;
    }
    get canvas() {
      return this._canvas;
    }
    async setCanvas(t2) {
      let e2 = "u" > typeof HTMLCanvasElement && t2 instanceof HTMLCanvasElement, n2 = "u" > typeof OffscreenCanvas && t2 instanceof OffscreenCanvas;
      if (!e2 && !n2) throw Error("Worker-based DotLottie requires HTMLCanvasElement or OffscreenCanvas");
      if (this._canvas !== t2) {
        if (this._created && null !== this._canvas) throw Error("Cannot change canvas after worker instance is already created with a different canvas.");
        this._canvas = t2, !this._created && this._pendingConfig && (await this._create(this._pendingConfig), this._pendingConfig = null);
      }
    }
    get autoplay() {
      return this._dotLottieInstanceState.autoplay;
    }
    get backgroundColor() {
      return this._dotLottieInstanceState.backgroundColor;
    }
    get loop() {
      return this._dotLottieInstanceState.loop;
    }
    get useFrameInterpolation() {
      return this._dotLottieInstanceState.useFrameInterpolation;
    }
    get renderConfig() {
      return this._dotLottieInstanceState.renderConfig;
    }
    get manifest() {
      return this._dotLottieInstanceState.manifest;
    }
    get activeAnimationId() {
      return this._dotLottieInstanceState.activeAnimationId;
    }
    get marker() {
      return this._dotLottieInstanceState.marker;
    }
    get activeThemeId() {
      return this._dotLottieInstanceState.activeThemeId;
    }
    get layout() {
      return this._dotLottieInstanceState.layout;
    }
    async play() {
      this._created && (await this._sendMessage("play", { instanceId: this._id }), await this._updateDotLottieInstanceState(), d && this._canvas instanceof HTMLCanvasElement && this._dotLottieInstanceState.renderConfig.freezeOnOffscreen && !W(this._canvas) && await this.freeze());
    }
    async pause() {
      this._created && (await this._sendMessage("pause", { instanceId: this._id }), await this._updateDotLottieInstanceState());
    }
    async stop() {
      this._created && (await this._sendMessage("stop", { instanceId: this._id }), await this._updateDotLottieInstanceState());
    }
    async setSpeed(t2) {
      this._created && (await this._sendMessage("setSpeed", { instanceId: this._id, speed: t2 }), await this._updateDotLottieInstanceState());
    }
    async setVolume(t2) {
      this._created && (await this._sendMessage("setVolume", { instanceId: this._id, volume: t2 }), await this._updateDotLottieInstanceState());
    }
    async setMode(t2) {
      this._created && (await this._sendMessage("setMode", { instanceId: this._id, mode: t2 }), await this._updateDotLottieInstanceState());
    }
    async setFrame(t2) {
      this._created && (await this._sendMessage("setFrame", { frame: t2, instanceId: this._id }), await this._updateDotLottieInstanceState());
    }
    async setSegment(t2, e2) {
      this._created && (await this._sendMessage("setSegment", { instanceId: this._id, segment: [t2, e2] }), await this._updateDotLottieInstanceState());
    }
    async resetSegment() {
      this._created && (await this._sendMessage("resetSegment", { instanceId: this._id }), await this._updateDotLottieInstanceState());
    }
    async setRenderConfig(t2) {
      if (!this._created) return;
      let { devicePixelRatio: e2, freezeOnOffscreen: n2, quality: i2, ...r2 } = t2;
      await this._sendMessage("setRenderConfig", { instanceId: this._id, renderConfig: { ...this._dotLottieInstanceState.renderConfig, ...r2, devicePixelRatio: e2 || N(), freezeOnOffscreen: n2 ?? true, ...void 0 !== i2 && { quality: i2 } } }), await this._updateDotLottieInstanceState(), d && this._canvas instanceof HTMLCanvasElement && (this._dotLottieInstanceState.renderConfig.autoResize ? $.observe(this._canvas, this) : $.unobserve(this._canvas), this._dotLottieInstanceState.renderConfig.freezeOnOffscreen ? (z.observe(this._canvas, this), W(this._canvas) || await this.freeze()) : (z.unobserve(this._canvas), this._dotLottieInstanceState.isFrozen && await this.unfreeze()));
    }
    async setUseFrameInterpolation(t2) {
      this._created && (await this._sendMessage("setUseFrameInterpolation", { instanceId: this._id, useFrameInterpolation: t2 }), await this._updateDotLottieInstanceState());
    }
    async setTheme(t2) {
      if (!this._created) return false;
      let e2 = await this._sendMessage("setTheme", { instanceId: this._id, themeId: t2 });
      return await this._updateDotLottieInstanceState(), e2;
    }
    async load(t2) {
      if (!this._created) {
        this._pendingConfig && (this._pendingConfig = { ...this._pendingConfig, ...t2 });
        return;
      }
      await this._sendMessage("load", { config: td(t2), instanceId: this._id }), await this._updateDotLottieInstanceState();
    }
    async setLoop(t2) {
      this._created && (await this._sendMessage("setLoop", { instanceId: this._id, loop: t2 }), await this._updateDotLottieInstanceState());
    }
    async setLoopCount(t2) {
      this._created && (await this._sendMessage("setLoopCount", { instanceId: this._id, loopCount: t2 }), await this._updateDotLottieInstanceState());
    }
    async resize() {
      if (!this._created || !this._canvas) return;
      let { height: t2, width: e2 } = tt(this._canvas, this._dotLottieInstanceState.renderConfig.devicePixelRatio || N());
      await this._sendMessage("resize", { height: t2, instanceId: this._id, width: e2 }), await this._updateDotLottieInstanceState();
    }
    async destroy() {
      if (!this._created) return;
      let t2 = this._canvas, e2 = t2 instanceof HTMLCanvasElement ? ta.get(t2) : void 0;
      this._retire(), e2 && e2.facade === this ? e2.destroyTimer = setTimeout(() => {
        ta.delete(t2), this._finalizeDestroy();
      }, 0) : await this._finalizeDestroy();
    }
    async _finalizeDestroy() {
      ti().unregisterEventHandler(this._id), ti().unassignAnimationFromWorker(this._id), await this._sendMessage("destroy", { instanceId: this._id });
    }
    async freeze() {
      this._created && (await this._sendMessage("freeze", { instanceId: this._id }), await this._updateDotLottieInstanceState());
    }
    async unfreeze() {
      this._created && (await this._sendMessage("unfreeze", { instanceId: this._id }), await this._updateDotLottieInstanceState());
    }
    async setBackgroundColor(t2) {
      this._created && (await this._sendMessage("setBackgroundColor", { instanceId: this._id, backgroundColor: t2 }), await this._updateDotLottieInstanceState());
    }
    async loadAnimation(t2) {
      this._created && (await this._sendMessage("loadAnimation", { animationId: t2, instanceId: this._id }), await this._updateDotLottieInstanceState());
    }
    async setLayout(t2) {
      this._created && (await this._sendMessage("setLayout", { instanceId: this._id, layout: t2 }), await this._updateDotLottieInstanceState());
    }
    async setSlots(t2) {
      this._created && await this._sendMessage("setSlots", { instanceId: this._id, slots: t2 });
    }
    async getSlotIds() {
      return this._created ? this._sendMessage("getSlotIds", { instanceId: this._id }) : [];
    }
    async getSlotType(t2) {
      if (this._created) return this._sendMessage("getSlotType", { instanceId: this._id, slotId: t2 });
    }
    async getSlot(t2) {
      if (this._created) return this._sendMessage("getSlot", { instanceId: this._id, slotId: t2 });
    }
    async getSlots() {
      return this._created ? this._sendMessage("getSlots", { instanceId: this._id }) : {};
    }
    async setColorSlot(t2, e2) {
      return !!this._created && this._sendMessage("setColorSlot", { instanceId: this._id, slotId: t2, value: e2 });
    }
    async setScalarSlot(t2, e2) {
      return !!this._created && this._sendMessage("setScalarSlot", { instanceId: this._id, slotId: t2, value: e2 });
    }
    async setVectorSlot(t2, e2) {
      return !!this._created && this._sendMessage("setVectorSlot", { instanceId: this._id, slotId: t2, value: e2 });
    }
    async setGradientSlot(t2, e2, n2) {
      return !!this._created && this._sendMessage("setGradientSlot", { instanceId: this._id, slotId: t2, value: e2, colorStopCount: n2 });
    }
    async setBezierPathSlot(t2, e2) {
      return !!this._created && this._sendMessage("setBezierPathSlot", { instanceId: this._id, slotId: t2, value: e2 });
    }
    async setTextSlot(t2, e2) {
      return !!this._created && this._sendMessage("setTextSlot", { instanceId: this._id, slotId: t2, value: e2 });
    }
    async setImageSlot(t2, e2) {
      if (!this._created) return false;
      let n2 = await q(e2);
      return this._sendMessage("setImageSlot", { instanceId: this._id, slotId: t2, src: n2 });
    }
    async resetSlot(t2) {
      return !!this._created && this._sendMessage("resetSlot", { instanceId: this._id, slotId: t2 });
    }
    async clearSlot(t2) {
      return !!this._created && this._sendMessage("clearSlot", { instanceId: this._id, slotId: t2 });
    }
    async resetSlots() {
      return !!this._created && this._sendMessage("resetSlots", { instanceId: this._id });
    }
    async clearSlots() {
      return !!this._created && this._sendMessage("clearSlots", { instanceId: this._id });
    }
    async _updateDotLottieInstanceState() {
      if (!this._created) return;
      let t2 = await this._sendMessage("getDotLottieInstanceState", { instanceId: this._id });
      this._dotLottieInstanceState = t2.state;
    }
    markers() {
      return this._dotLottieInstanceState.markers;
    }
    async setMarker(t2) {
      this._created && (await this._sendMessage("setMarker", { instanceId: this._id, marker: t2 }), await this._updateDotLottieInstanceState());
    }
    async setThemeData(t2) {
      if (!this._created) return false;
      let e2 = await this._sendMessage("setThemeData", { instanceId: this._id, themeData: t2 });
      return await this._updateDotLottieInstanceState(), e2;
    }
    async setViewport(t2, e2, n2, i2) {
      return !!this._created && this._sendMessage("setViewport", { x: t2, y: e2, width: n2, height: i2, instanceId: this._id });
    }
    async animationSize() {
      return this._created ? this._sendMessage("animationSize", { instanceId: this._id }) : { height: 0, width: 0 };
    }
    async setTransform(t2) {
      return !!this._created && this._sendMessage("setTransform", { instanceId: this._id, transform: t2 });
    }
    async getTransform() {
      if (this._created) return this._sendMessage("getTransform", { instanceId: this._id });
    }
    async _sendMessage(t2, e2, n2) {
      let i2 = tr(t2, e2);
      return new Promise((e3, r2) => {
        ti().registerRpcReplyHandler(i2.id, (n3) => {
          ti().unregisterRpcReplyHandler(i2.id);
          let s2 = n3.data;
          s2.error ? r2(Error(`Failed to execute method ${t2}: ${s2.error}`)) : e3(s2.result);
        }), this._worker.postMessage(i2, n2 || []);
      });
    }
    addEventListener(t2, e2) {
      this._eventManager.addEventListener(t2, e2);
    }
    removeEventListener(t2, e2) {
      this._eventManager.removeEventListener(t2, e2);
    }
    static setWasmUrl(t2) {
      if ("string" != typeof t2 || "" === t2.trim()) throw TypeError("setWasmUrl() expects a non-empty URL string");
      ts = t_(t2), ti().broadcastMessage(tr("setWasmUrl", { url: ts }));
    }
    static setWorkerUrl(t2) {
      if ("string" != typeof t2 || "" === t2.trim()) throw TypeError("setWorkerUrl() expects a non-empty URL string");
      globalThis.__dotLottieWorkerUrl = t2;
    }
    static async registerFont(t2, e2) {
      try {
        return ti().broadcastMessage(tr("registerFont", { fontName: t2, fontSource: e2 })), true;
      } catch (e3) {
        return console.error(`Error broadcasting registerFont for "${t2}":`, e3), false;
      }
    }
    async stateMachineLoad(t2) {
      if (!this._created) return false;
      let e2 = await this._sendMessage("stateMachineLoad", { instanceId: this._id, stateMachineId: t2 });
      return await this._updateDotLottieInstanceState(), e2;
    }
    async stateMachineLoadData(t2) {
      if (!this._created) return false;
      let e2 = await this._sendMessage("stateMachineLoadData", { instanceId: this._id, stateMachineData: t2 });
      return await this._updateDotLottieInstanceState(), e2;
    }
    async stateMachineStart() {
      if (!this._created) return false;
      let t2 = await this._sendMessage("stateMachineStart", { instanceId: this._id });
      return t2 && (this._setupStateMachineListeners(), await this._updateDotLottieInstanceState()), t2;
    }
    async stateMachineStop() {
      return !!this._created && (this._cleanupStateMachineListeners(), this._sendMessage("stateMachineStop", { instanceId: this._id }));
    }
    async stateMachineSetNumericInput(t2, e2) {
      return !!this._created && this._sendMessage("stateMachineSetNumericInput", { instanceId: this._id, name: t2, value: e2 });
    }
    async stateMachineSetBooleanInput(t2, e2) {
      return !!this._created && this._sendMessage("stateMachineSetBooleanInput", { instanceId: this._id, name: t2, value: e2 });
    }
    async stateMachineSetConfig(t2) {
      this._created && this._sendMessage("stateMachineSetConfig", { instanceId: this._id, config: t2 });
    }
    async stateMachineSetStringInput(t2, e2) {
      return !!this._created && this._sendMessage("stateMachineSetStringInput", { instanceId: this._id, name: t2, value: e2 });
    }
    async stateMachineGetNumericInput(t2) {
      if (this._created) return this._sendMessage("stateMachineGetNumericInput", { instanceId: this._id, name: t2 });
    }
    async stateMachineGetBooleanInput(t2) {
      if (this._created) return this._sendMessage("stateMachineGetBooleanInput", { instanceId: this._id, name: t2 });
    }
    async stateMachineGetStringInput(t2) {
      if (this._created) return this._sendMessage("stateMachineGetStringInput", { instanceId: this._id, name: t2 });
    }
    async stateMachineGetInputs() {
      if (this._created) return this._sendMessage("stateMachineGetInputs", { instanceId: this._id });
    }
    async stateMachineFireEvent(t2) {
      this._created && this._sendMessage("stateMachineFireEvent", { instanceId: this._id, name: t2 });
    }
    async stateMachineGetStatus() {
      return this._created ? this._sendMessage("stateMachineGetStatus", { instanceId: this._id }) : "";
    }
    async stateMachineGetCurrentState() {
      return this._created ? this._sendMessage("stateMachineGetCurrentState", { instanceId: this._id }) : "";
    }
    async stateMachineGetActiveId() {
      return this._created ? this._sendMessage("stateMachineGetActiveId", { instanceId: this._id }) : "";
    }
    async stateMachineOverrideState(t2, e2 = false) {
      return !!this._created && this._sendMessage("stateMachineOverrideState", { instanceId: this._id, state: t2, immediate: e2 });
    }
    async stateMachineResetInput(t2) {
      this._created && await this._sendMessage("stateMachineResetInput", { instanceId: this._id, name: t2 });
    }
    async stateMachineSetSeed(t2) {
      return !!this._created && this._sendMessage("stateMachineSetSeed", { instanceId: this._id, seed: t2 });
    }
    async stateMachineGet(t2) {
      return this._created ? this._sendMessage("stateMachineGet", { instanceId: this._id, stateMachineId: t2 }) : "";
    }
    async stateMachineGetListeners() {
      return this._created ? this._sendMessage("stateMachineGetListeners", { instanceId: this._id }) : [];
    }
    async stateMachinePostClickEvent(t2, e2) {
      if (this._created) return this._sendMessage("stateMachinePostClickEvent", { instanceId: this._id, x: t2, y: e2 });
    }
    async stateMachinePostPointerUpEvent(t2, e2) {
      if (this._created) return this._sendMessage("stateMachinePostPointerUpEvent", { instanceId: this._id, x: t2, y: e2 });
    }
    async stateMachinePostPointerDownEvent(t2, e2) {
      if (this._created) return this._sendMessage("stateMachinePostPointerDownEvent", { instanceId: this._id, x: t2, y: e2 });
    }
    async stateMachinePostPointerMoveEvent(t2, e2) {
      if (this._created) return this._sendMessage("stateMachinePostPointerMoveEvent", { instanceId: this._id, x: t2, y: e2 });
    }
    async stateMachinePostPointerEnterEvent(t2, e2) {
      if (this._created) return this._sendMessage("stateMachinePostPointerEnterEvent", { instanceId: this._id, x: t2, y: e2 });
    }
    async stateMachinePostPointerExitEvent(t2, e2) {
      if (this._created) return this._sendMessage("stateMachinePostPointerExitEvent", { instanceId: this._id, x: t2, y: e2 });
    }
    _onClick(t2) {
      let e2 = H(t2);
      e2 && this._sendMessage("stateMachinePostClickEvent", { instanceId: this._id, x: e2.x, y: e2.y });
    }
    _onPointerUp(t2) {
      let e2 = H(t2);
      e2 && this._sendMessage("stateMachinePostPointerUpEvent", { instanceId: this._id, x: e2.x, y: e2.y });
    }
    _onPointerDown(t2) {
      let e2 = H(t2);
      e2 && this._sendMessage("stateMachinePostPointerDownEvent", { instanceId: this._id, x: e2.x, y: e2.y });
    }
    _onPointerMove(t2) {
      let e2 = H(t2);
      e2 && this._sendMessage("stateMachinePostPointerMoveEvent", { instanceId: this._id, x: e2.x, y: e2.y });
    }
    _onPointerEnter(t2) {
      let e2 = H(t2);
      e2 && this._sendMessage("stateMachinePostPointerEnterEvent", { instanceId: this._id, x: e2.x, y: e2.y });
    }
    _onPointerLeave(t2) {
      let e2 = H(t2);
      e2 && this._sendMessage("stateMachinePostPointerExitEvent", { instanceId: this._id, x: e2.x, y: e2.y });
    }
    async _setupStateMachineListeners() {
      if (d && this._canvas instanceof HTMLCanvasElement && this.isLoaded) {
        let t2 = await this._sendMessage("stateMachineGetListeners", { instanceId: this._id });
        0 !== t2.length && (this._cleanupStateMachineListeners(), t2.includes("Click") && (this._boundOnClick = this._onClick.bind(this), this._canvas.addEventListener("click", this._boundOnClick)), t2.includes("PointerUp") && (this._boundOnPointerUp = this._onPointerUp.bind(this), this._canvas.addEventListener("pointerup", this._boundOnPointerUp)), t2.includes("PointerDown") && (this._boundOnPointerDown = this._onPointerDown.bind(this), this._canvas.addEventListener("pointerdown", this._boundOnPointerDown)), t2.includes("PointerMove") && (this._boundOnPointerMove = this._onPointerMove.bind(this), this._canvas.addEventListener("pointermove", this._boundOnPointerMove)), t2.includes("PointerEnter") && (this._boundOnPointerEnter = this._onPointerEnter.bind(this), this._canvas.addEventListener("pointerenter", this._boundOnPointerEnter)), t2.includes("PointerExit") && (this._boundOnPointerLeave = this._onPointerLeave.bind(this), this._canvas.addEventListener("pointerleave", this._boundOnPointerLeave)));
      }
    }
    _cleanupStateMachineListeners() {
      d && this._canvas instanceof HTMLCanvasElement && (this._boundOnClick && (this._canvas.removeEventListener("click", this._boundOnClick), this._boundOnClick = null), this._boundOnPointerUp && (this._canvas.removeEventListener("pointerup", this._boundOnPointerUp), this._boundOnPointerUp = null), this._boundOnPointerDown && (this._canvas.removeEventListener("pointerdown", this._boundOnPointerDown), this._boundOnPointerDown = null), this._boundOnPointerMove && (this._canvas.removeEventListener("pointermove", this._boundOnPointerMove), this._boundOnPointerMove = null), this._boundOnPointerEnter && (this._canvas.removeEventListener("pointerenter", this._boundOnPointerEnter), this._boundOnPointerEnter = null), this._boundOnPointerLeave && (this._canvas.removeEventListener("pointerleave", this._boundOnPointerLeave), this._boundOnPointerLeave = null));
    }
  };
} }]);
