"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([[85657], { 39231: (t, e, r) => {
  var n = r(91027), i = r(39039), s = r(22632), l = r(78240), o = r(12039), c = r(98015), h = r(3159), a = r(70755), d = r(35172), u = r(7832), g = r(45575), f = r(60122), p = r(84474), w = r(56091), m = r(30294), _ = r(13995), k = r(12324), y = r(88409);
  function b(t10) {
    var e10 = /* @__PURE__ */ Object.create(null);
    return t10 && Object.keys(t10).forEach(function(r2) {
      if ("default" !== r2) {
        var n2 = Object.getOwnPropertyDescriptor(t10, r2);
        Object.defineProperty(e10, r2, n2.get ? n2 : { enumerable: true, get: function() {
          return t10[r2];
        } });
      }
    }), e10.default = t10, Object.freeze(e10);
  }
  var S = b(i), C = b(s), D = b(l), E = b(o), U = b(c), A = b(h), I = b(a), V = b(d), v = b(u), x = b(g), O = b(f), T = b(p), M = b(w), L = b(m), R = b(_), N = b(k), B = b(y);
  n.ObservableV2;
  class J {
    constructor(t10, e10) {
      this.clock = t10, this.len = e10;
    }
  }
  class P {
    constructor() {
      this.clients = /* @__PURE__ */ new Map();
    }
  }
  let j = (t10, e10, r2) => e10.clients.forEach((e11, n2) => {
    let i2 = t10.doc.store.clients.get(n2);
    for (let n3 = 0; n3 < e11.length; n3++) {
      let s2 = e11[n3];
      t0(t10, i2, s2.clock, s2.len, r2);
    }
  }), F = (t10, e10) => {
    let r2 = 0, n2 = t10.length - 1;
    for (; r2 <= n2; ) {
      let i2 = C.floor((r2 + n2) / 2), s2 = t10[i2], l2 = s2.clock;
      if (l2 <= e10) {
        if (e10 < l2 + s2.len) return i2;
        r2 = i2 + 1;
      } else n2 = i2 - 1;
    }
    return null;
  }, W = (t10, e10) => {
    let r2 = t10.clients.get(e10.client);
    return void 0 !== r2 && null !== F(r2, e10.clock);
  }, z = (t10) => {
    t10.clients.forEach((t11) => {
      let e10, r2;
      for (t11.sort((t12, e11) => t12.clock - e11.clock), e10 = 1, r2 = 1; e10 < t11.length; e10++) {
        let n2 = t11[r2 - 1], i2 = t11[e10];
        n2.clock + n2.len >= i2.clock ? n2.len = C.max(n2.len, i2.clock + i2.len - n2.clock) : (r2 < e10 && (t11[r2] = i2), r2++);
      }
      t11.length = r2;
    });
  }, H = (t10) => {
    let e10 = new P();
    for (let r2 = 0; r2 < t10.length; r2++) t10[r2].clients.forEach((n2, i2) => {
      if (!e10.clients.has(i2)) {
        let s2 = n2.slice();
        for (let e11 = r2 + 1; e11 < t10.length; e11++) S.appendTo(s2, t10[e11].clients.get(i2) || []);
        e10.clients.set(i2, s2);
      }
    });
    return z(e10), e10;
  }, $ = (t10, e10, r2, n2) => {
    D.setIfUndefined(t10.clients, e10, () => []).push(new J(r2, n2));
  }, K = () => new P(), Y = (t10) => {
    let e10 = K();
    return t10.clients.forEach((t11, r2) => {
      let n2 = [];
      for (let e11 = 0; e11 < t11.length; e11++) {
        let r3 = t11[e11];
        if (r3.deleted) {
          let i2 = r3.id.clock, s2 = r3.length;
          if (e11 + 1 < t11.length) for (let r4 = t11[e11 + 1]; e11 + 1 < t11.length && r4.deleted; r4 = t11[++e11 + 1]) s2 += r4.length;
          n2.push(new J(i2, s2));
        }
      }
      n2.length > 0 && e10.clients.set(r2, n2);
    }), e10;
  }, Q = (t10, e10) => {
    E.writeVarUint(t10.restEncoder, e10.clients.size), S.from(e10.clients.entries()).sort((t11, e11) => e11[0] - t11[0]).forEach(([e11, r2]) => {
      t10.resetDsCurVal(), E.writeVarUint(t10.restEncoder, e11);
      let n2 = r2.length;
      E.writeVarUint(t10.restEncoder, n2);
      for (let e12 = 0; e12 < n2; e12++) {
        let n3 = r2[e12];
        t10.writeDsClock(n3.clock), t10.writeDsLen(n3.len);
      }
    });
  }, q = (t10) => {
    let e10 = new P(), r2 = U.readVarUint(t10.restDecoder);
    for (let n2 = 0; n2 < r2; n2++) {
      t10.resetDsCurVal();
      let r3 = U.readVarUint(t10.restDecoder), n3 = U.readVarUint(t10.restDecoder);
      if (n3 > 0) {
        let i2 = D.setIfUndefined(e10.clients, r3, () => []);
        for (let e11 = 0; e11 < n3; e11++) i2.push(new J(t10.readDsClock(), t10.readDsLen()));
      }
    }
    return e10;
  }, X = (t10, e10, r2) => {
    let n2 = new P(), i2 = U.readVarUint(t10.restDecoder);
    for (let s2 = 0; s2 < i2; s2++) {
      t10.resetDsCurVal();
      let i3 = U.readVarUint(t10.restDecoder), s3 = U.readVarUint(t10.restDecoder), l2 = r2.clients.get(i3) || [], o2 = t$(r2, i3);
      for (let r3 = 0; r3 < s3; r3++) {
        let r4 = t10.readDsClock(), s4 = r4 + t10.readDsLen();
        if (r4 < o2) {
          o2 < s4 && $(n2, i3, o2, s4 - o2);
          let t11 = tY(l2, r4), c2 = l2[t11];
          for (!c2.deleted && c2.id.clock < r4 && (l2.splice(t11 + 1, 0, rV(e10, c2, r4 - c2.id.clock)), t11++); t11 < l2.length; ) if ((c2 = l2[t11++]).id.clock < s4) c2.deleted || (s4 < c2.id.clock + c2.length && l2.splice(t11, 0, rV(e10, c2, s4 - c2.id.clock)), c2.delete(e10));
          else break;
        } else $(n2, i3, r4, s4 - r4);
      }
    }
    if (n2.clients.size > 0) {
      let t11 = new tc();
      return E.writeVarUint(t11.restEncoder, 0), Q(t11, n2), t11.toUint8Array();
    }
    return null;
  }, G = (t10, e10) => {
    if (t10.clients.size !== e10.clients.size) return false;
    for (let [r2, n2] of t10.clients.entries()) {
      let t11 = e10.clients.get(r2);
      if (void 0 === t11 || n2.length !== t11.length) return false;
      for (let e11 = 0; e11 < n2.length; e11++) {
        let r3 = n2[e11], i2 = t11[e11];
        if (r3.clock !== i2.clock || r3.len !== i2.len) return false;
      }
    }
    return true;
  }, Z = A.uint32;
  class tt extends n.ObservableV2 {
    constructor({ guid: t10 = A.uuidv4(), collectionid: e10 = null, gc: r2 = true, gcFilter: n2 = () => true, meta: i2 = null, autoLoad: s2 = false, shouldLoad: l2 = true } = {}) {
      super(), this.gc = r2, this.gcFilter = n2, this.clientID = Z(), this.guid = t10, this.collectionid = e10, this.share = /* @__PURE__ */ new Map(), this.store = new tz(), this._transaction = null, this._transactionCleanups = [], this.subdocs = /* @__PURE__ */ new Set(), this._item = null, this.shouldLoad = l2, this.autoLoad = s2, this.meta = i2, this.isLoaded = false, this.isSynced = false, this.whenLoaded = I.create((t11) => {
        this.on("load", () => {
          this.isLoaded = true, t11(this);
        });
      });
      let o2 = () => I.create((t11) => {
        let e11 = (r3) => {
          (void 0 === r3 || true === r3) && (this.off("sync", e11), t11());
        };
        this.on("sync", e11);
      });
      this.on("sync", (t11) => {
        false === t11 && this.isSynced && (this.whenSynced = o2()), this.isSynced = void 0 === t11 || true === t11, this.isSynced && !this.isLoaded && this.emit("load", [this]);
      }), this.whenSynced = o2();
    }
    load() {
      let t10 = this._item;
      null === t10 || this.shouldLoad || t4(t10.parent.doc, (t11) => {
        t11.subdocsLoaded.add(this);
      }, null, true), this.shouldLoad = true;
    }
    getSubdocs() {
      return this.subdocs;
    }
    getSubdocGuids() {
      return new Set(S.from(this.subdocs).map((t10) => t10.guid));
    }
    transact(t10, e10 = null) {
      return t4(this, t10, e10);
    }
    get(t10, e10 = eE) {
      let r2 = D.setIfUndefined(this.share, t10, () => {
        let t11 = new e10();
        return t11._integrate(this, null), t11;
      }), n2 = r2.constructor;
      if (e10 !== eE && n2 !== e10) if (n2 === eE) {
        let n3 = new e10();
        n3._map = r2._map, r2._map.forEach((t11) => {
          for (; null !== t11; t11 = t11.left) t11.parent = n3;
        }), n3._start = r2._start;
        for (let t11 = n3._start; null !== t11; t11 = t11.right) t11.parent = n3;
        return n3._length = r2._length, this.share.set(t10, n3), n3._integrate(this, null), n3;
      } else throw Error(`Type with the name ${t10} has already been defined with a different constructor`);
      return r2;
    }
    getArray(t10 = "") {
      return this.get(t10, eH);
    }
    getText(t10 = "") {
      return this.get(t10, rt);
    }
    getMap(t10 = "") {
      return this.get(t10, eK);
    }
    getXmlElement(t10 = "") {
      return this.get(t10, rn);
    }
    getXmlFragment(t10 = "") {
      return this.get(t10, rr);
    }
    toJSON() {
      let t10 = {};
      return this.share.forEach((e10, r2) => {
        t10[r2] = e10.toJSON();
      }), t10;
    }
    destroy() {
      S.from(this.subdocs).forEach((t11) => t11.destroy());
      let t10 = this._item;
      if (null !== t10) {
        this._item = null;
        let e10 = t10.content;
        e10.doc = new tt({ guid: this.guid, ...e10.opts, shouldLoad: false }), e10.doc._item = t10, t4(t10.parent.doc, (r2) => {
          let n2 = e10.doc;
          t10.deleted || r2.subdocsAdded.add(n2), r2.subdocsRemoved.add(this);
        }, null, true);
      }
      this.emit("destroyed", [true]), this.emit("destroy", [this]), super.destroy();
    }
  }
  class te {
    constructor(t10) {
      this.restDecoder = t10;
    }
    resetDsCurVal() {
    }
    readDsClock() {
      return U.readVarUint(this.restDecoder);
    }
    readDsLen() {
      return U.readVarUint(this.restDecoder);
    }
  }
  class tr extends te {
    readLeftID() {
      return tv(U.readVarUint(this.restDecoder), U.readVarUint(this.restDecoder));
    }
    readRightID() {
      return tv(U.readVarUint(this.restDecoder), U.readVarUint(this.restDecoder));
    }
    readClient() {
      return U.readVarUint(this.restDecoder);
    }
    readInfo() {
      return U.readUint8(this.restDecoder);
    }
    readString() {
      return U.readVarString(this.restDecoder);
    }
    readParentInfo() {
      return 1 === U.readVarUint(this.restDecoder);
    }
    readTypeRef() {
      return U.readVarUint(this.restDecoder);
    }
    readLen() {
      return U.readVarUint(this.restDecoder);
    }
    readAny() {
      return U.readAny(this.restDecoder);
    }
    readBuf() {
      return V.copyUint8Array(U.readVarUint8Array(this.restDecoder));
    }
    readJSON() {
      return JSON.parse(U.readVarString(this.restDecoder));
    }
    readKey() {
      return U.readVarString(this.restDecoder);
    }
  }
  class tn {
    constructor(t10) {
      this.dsCurrVal = 0, this.restDecoder = t10;
    }
    resetDsCurVal() {
      this.dsCurrVal = 0;
    }
    readDsClock() {
      return this.dsCurrVal += U.readVarUint(this.restDecoder), this.dsCurrVal;
    }
    readDsLen() {
      let t10 = U.readVarUint(this.restDecoder) + 1;
      return this.dsCurrVal += t10, t10;
    }
  }
  class ti extends tn {
    constructor(t10) {
      super(t10), this.keys = [], U.readVarUint(t10), this.keyClockDecoder = new U.IntDiffOptRleDecoder(U.readVarUint8Array(t10)), this.clientDecoder = new U.UintOptRleDecoder(U.readVarUint8Array(t10)), this.leftClockDecoder = new U.IntDiffOptRleDecoder(U.readVarUint8Array(t10)), this.rightClockDecoder = new U.IntDiffOptRleDecoder(U.readVarUint8Array(t10)), this.infoDecoder = new U.RleDecoder(U.readVarUint8Array(t10), U.readUint8), this.stringDecoder = new U.StringDecoder(U.readVarUint8Array(t10)), this.parentInfoDecoder = new U.RleDecoder(U.readVarUint8Array(t10), U.readUint8), this.typeRefDecoder = new U.UintOptRleDecoder(U.readVarUint8Array(t10)), this.lenDecoder = new U.UintOptRleDecoder(U.readVarUint8Array(t10));
    }
    readLeftID() {
      return new tI(this.clientDecoder.read(), this.leftClockDecoder.read());
    }
    readRightID() {
      return new tI(this.clientDecoder.read(), this.rightClockDecoder.read());
    }
    readClient() {
      return this.clientDecoder.read();
    }
    readInfo() {
      return this.infoDecoder.read();
    }
    readString() {
      return this.stringDecoder.read();
    }
    readParentInfo() {
      return 1 === this.parentInfoDecoder.read();
    }
    readTypeRef() {
      return this.typeRefDecoder.read();
    }
    readLen() {
      return this.lenDecoder.read();
    }
    readAny() {
      return U.readAny(this.restDecoder);
    }
    readBuf() {
      return U.readVarUint8Array(this.restDecoder);
    }
    readJSON() {
      return U.readAny(this.restDecoder);
    }
    readKey() {
      let t10 = this.keyClockDecoder.read();
      if (t10 < this.keys.length) return this.keys[t10];
      {
        let t11 = this.stringDecoder.read();
        return this.keys.push(t11), t11;
      }
    }
  }
  class ts {
    constructor() {
      this.restEncoder = E.createEncoder();
    }
    toUint8Array() {
      return E.toUint8Array(this.restEncoder);
    }
    resetDsCurVal() {
    }
    writeDsClock(t10) {
      E.writeVarUint(this.restEncoder, t10);
    }
    writeDsLen(t10) {
      E.writeVarUint(this.restEncoder, t10);
    }
  }
  class tl extends ts {
    writeLeftID(t10) {
      E.writeVarUint(this.restEncoder, t10.client), E.writeVarUint(this.restEncoder, t10.clock);
    }
    writeRightID(t10) {
      E.writeVarUint(this.restEncoder, t10.client), E.writeVarUint(this.restEncoder, t10.clock);
    }
    writeClient(t10) {
      E.writeVarUint(this.restEncoder, t10);
    }
    writeInfo(t10) {
      E.writeUint8(this.restEncoder, t10);
    }
    writeString(t10) {
      E.writeVarString(this.restEncoder, t10);
    }
    writeParentInfo(t10) {
      E.writeVarUint(this.restEncoder, +!!t10);
    }
    writeTypeRef(t10) {
      E.writeVarUint(this.restEncoder, t10);
    }
    writeLen(t10) {
      E.writeVarUint(this.restEncoder, t10);
    }
    writeAny(t10) {
      E.writeAny(this.restEncoder, t10);
    }
    writeBuf(t10) {
      E.writeVarUint8Array(this.restEncoder, t10);
    }
    writeJSON(t10) {
      E.writeVarString(this.restEncoder, JSON.stringify(t10));
    }
    writeKey(t10) {
      E.writeVarString(this.restEncoder, t10);
    }
  }
  class to {
    constructor() {
      this.restEncoder = E.createEncoder(), this.dsCurrVal = 0;
    }
    toUint8Array() {
      return E.toUint8Array(this.restEncoder);
    }
    resetDsCurVal() {
      this.dsCurrVal = 0;
    }
    writeDsClock(t10) {
      let e10 = t10 - this.dsCurrVal;
      this.dsCurrVal = t10, E.writeVarUint(this.restEncoder, e10);
    }
    writeDsLen(t10) {
      0 === t10 && v.unexpectedCase(), E.writeVarUint(this.restEncoder, t10 - 1), this.dsCurrVal += t10;
    }
  }
  class tc extends to {
    constructor() {
      super(), this.keyMap = /* @__PURE__ */ new Map(), this.keyClock = 0, this.keyClockEncoder = new E.IntDiffOptRleEncoder(), this.clientEncoder = new E.UintOptRleEncoder(), this.leftClockEncoder = new E.IntDiffOptRleEncoder(), this.rightClockEncoder = new E.IntDiffOptRleEncoder(), this.infoEncoder = new E.RleEncoder(E.writeUint8), this.stringEncoder = new E.StringEncoder(), this.parentInfoEncoder = new E.RleEncoder(E.writeUint8), this.typeRefEncoder = new E.UintOptRleEncoder(), this.lenEncoder = new E.UintOptRleEncoder();
    }
    toUint8Array() {
      let t10 = E.createEncoder();
      return E.writeVarUint(t10, 0), E.writeVarUint8Array(t10, this.keyClockEncoder.toUint8Array()), E.writeVarUint8Array(t10, this.clientEncoder.toUint8Array()), E.writeVarUint8Array(t10, this.leftClockEncoder.toUint8Array()), E.writeVarUint8Array(t10, this.rightClockEncoder.toUint8Array()), E.writeVarUint8Array(t10, E.toUint8Array(this.infoEncoder)), E.writeVarUint8Array(t10, this.stringEncoder.toUint8Array()), E.writeVarUint8Array(t10, E.toUint8Array(this.parentInfoEncoder)), E.writeVarUint8Array(t10, this.typeRefEncoder.toUint8Array()), E.writeVarUint8Array(t10, this.lenEncoder.toUint8Array()), E.writeUint8Array(t10, E.toUint8Array(this.restEncoder)), E.toUint8Array(t10);
    }
    writeLeftID(t10) {
      this.clientEncoder.write(t10.client), this.leftClockEncoder.write(t10.clock);
    }
    writeRightID(t10) {
      this.clientEncoder.write(t10.client), this.rightClockEncoder.write(t10.clock);
    }
    writeClient(t10) {
      this.clientEncoder.write(t10);
    }
    writeInfo(t10) {
      this.infoEncoder.write(t10);
    }
    writeString(t10) {
      this.stringEncoder.write(t10);
    }
    writeParentInfo(t10) {
      this.parentInfoEncoder.write(+!!t10);
    }
    writeTypeRef(t10) {
      this.typeRefEncoder.write(t10);
    }
    writeLen(t10) {
      this.lenEncoder.write(t10);
    }
    writeAny(t10) {
      E.writeAny(this.restEncoder, t10);
    }
    writeBuf(t10) {
      E.writeVarUint8Array(this.restEncoder, t10);
    }
    writeJSON(t10) {
      E.writeAny(this.restEncoder, t10);
    }
    writeKey(t10) {
      let e10 = this.keyMap.get(t10);
      void 0 === e10 ? (this.keyClockEncoder.write(this.keyClock++), this.stringEncoder.write(t10)) : this.keyClockEncoder.write(e10);
    }
  }
  let th = (t10, e10, r2, n2) => {
    n2 = C.max(n2, e10[0].id.clock);
    let i2 = tY(e10, n2);
    E.writeVarUint(t10.restEncoder, e10.length - i2), t10.writeClient(r2), E.writeVarUint(t10.restEncoder, n2);
    let s2 = e10[i2];
    s2.write(t10, n2 - s2.id.clock);
    for (let r3 = i2 + 1; r3 < e10.length; r3++) e10[r3].write(t10, 0);
  }, ta = (t10, e10, r2) => {
    let n2 = /* @__PURE__ */ new Map();
    r2.forEach((t11, r3) => {
      t$(e10, r3) > t11 && n2.set(r3, t11);
    }), tH(e10).forEach((t11, e11) => {
      r2.has(e11) || n2.set(e11, 0);
    }), E.writeVarUint(t10.restEncoder, n2.size), S.from(n2.entries()).sort((t11, e11) => e11[0] - t11[0]).forEach(([r3, n3]) => {
      th(t10, e10.clients.get(r3), r3, n3);
    });
  }, td = (t10, e10) => {
    let r2 = D.create(), n2 = U.readVarUint(t10.restDecoder);
    for (let i2 = 0; i2 < n2; i2++) {
      let n3 = U.readVarUint(t10.restDecoder), i3 = Array(n3), s2 = t10.readClient(), l2 = U.readVarUint(t10.restDecoder);
      r2.set(s2, { i: 0, refs: i3 });
      for (let r3 = 0; r3 < n3; r3++) {
        let n4 = t10.readInfo();
        switch (x.BITS5 & n4) {
          case 0: {
            let e11 = t10.readLen();
            i3[r3] = new rc(tv(s2, l2), e11), l2 += e11;
            break;
          }
          case 10: {
            let e11 = U.readVarUint(t10.restDecoder);
            i3[r3] = new rL(tv(s2, l2), e11), l2 += e11;
            break;
          }
          default: {
            let o2 = (n4 & (x.BIT7 | x.BIT8)) == 0, c2 = new rO(tv(s2, l2), null, (n4 & x.BIT8) === x.BIT8 ? t10.readLeftID() : null, null, (n4 & x.BIT7) === x.BIT7 ? t10.readRightID() : null, o2 ? t10.readParentInfo() ? e10.get(t10.readString()) : t10.readLeftID() : null, o2 && (n4 & x.BIT6) === x.BIT6 ? t10.readString() : null, rT(t10, n4));
            i3[r3] = c2, l2 += c2.length;
          }
        }
      }
    }
    return r2;
  }, tu = (t10, e10, r2) => {
    let n2 = [], i2 = S.from(r2.keys()).sort((t11, e11) => t11 - e11);
    if (0 === i2.length) return null;
    let s2 = () => {
      if (0 === i2.length) return null;
      let t11 = r2.get(i2[i2.length - 1]);
      for (; t11.refs.length === t11.i; ) {
        if (i2.pop(), !(i2.length > 0)) return null;
        t11 = r2.get(i2[i2.length - 1]);
      }
      return t11;
    }, l2 = s2();
    if (null === l2) return null;
    let o2 = new tz(), c2 = /* @__PURE__ */ new Map(), h2 = (t11, e11) => {
      let r3 = c2.get(t11);
      (null == r3 || r3 > e11) && c2.set(t11, e11);
    }, a2 = l2.refs[l2.i++], d2 = /* @__PURE__ */ new Map(), u2 = () => {
      for (let t11 of n2) {
        let e11 = t11.id.client, n3 = r2.get(e11);
        n3 ? (n3.i--, o2.clients.set(e11, n3.refs.slice(n3.i)), r2.delete(e11), n3.i = 0, n3.refs = []) : o2.clients.set(e11, [t11]), i2 = i2.filter((t12) => t12 !== e11);
      }
      n2.length = 0;
    };
    for (; ; ) {
      if (a2.constructor !== rL) {
        let i3 = D.setIfUndefined(d2, a2.id.client, () => t$(e10, a2.id.client)) - a2.id.clock;
        if (i3 < 0) n2.push(a2), h2(a2.id.client, a2.id.clock - 1), u2();
        else {
          let s3 = a2.getMissing(t10, e10);
          if (null !== s3) {
            n2.push(a2);
            let t11 = r2.get(s3) || { refs: [], i: 0 };
            if (t11.refs.length === t11.i) h2(s3, t$(e10, s3)), u2();
            else {
              a2 = t11.refs[t11.i++];
              continue;
            }
          } else (0 === i3 || i3 < a2.length) && (a2.integrate(t10, i3), d2.set(a2.id.client, a2.id.clock + a2.length));
        }
      }
      if (n2.length > 0) a2 = n2.pop();
      else if (null !== l2 && l2.i < l2.refs.length) a2 = l2.refs[l2.i++];
      else {
        if (null === (l2 = s2())) break;
        a2 = l2.refs[l2.i++];
      }
    }
    if (o2.clients.size > 0) {
      let t11 = new tc();
      return ta(t11, o2, /* @__PURE__ */ new Map()), E.writeVarUint(t11.restEncoder, 0), { missing: c2, update: t11.toUint8Array() };
    }
    return null;
  }, tg = (t10, e10) => ta(t10, e10.doc.store, e10.beforeState), tf = (t10, e10, r2, n2 = new ti(t10)) => t4(e10, (t11) => {
    t11.local = false;
    let e11 = false, r3 = t11.doc, i2 = r3.store, s2 = tu(t11, i2, td(n2, r3)), l2 = i2.pendingStructs;
    if (l2) {
      for (let [t12, r4] of l2.missing) if (r4 < t$(i2, t12)) {
        e11 = true;
        break;
      }
      if (s2) {
        for (let [t12, e12] of s2.missing) {
          let r4 = l2.missing.get(t12);
          (null == r4 || r4 > e12) && l2.missing.set(t12, e12);
        }
        l2.update = eo([l2.update, s2.update]);
      }
    } else i2.pendingStructs = s2;
    let o2 = X(n2, t11, i2);
    if (i2.pendingDs) {
      let e12 = new ti(U.createDecoder(i2.pendingDs));
      U.readVarUint(e12.restDecoder);
      let r4 = X(e12, t11, i2);
      o2 && r4 ? i2.pendingDs = eo([o2, r4]) : i2.pendingDs = o2 || r4;
    } else i2.pendingDs = o2;
    if (e11) {
      let e12 = i2.pendingStructs.update;
      i2.pendingStructs = null, tp(t11.doc, e12);
    }
  }, r2, false), tp = (t10, e10, r2, n2 = ti) => {
    let i2 = U.createDecoder(e10);
    tf(i2, t10, r2, new n2(i2));
  }, tw = (t10, e10, r2 = /* @__PURE__ */ new Map()) => {
    ta(t10, e10.store, r2), Q(t10, Y(e10.store));
  }, tm = (t10, e10 = new Uint8Array([0]), r2 = new tc()) => {
    tw(r2, t10, tk(e10));
    let n2 = [r2.toUint8Array()];
    if (t10.store.pendingDs && n2.push(t10.store.pendingDs), t10.store.pendingStructs && n2.push(ec(t10.store.pendingStructs.update, e10)), n2.length > 1) {
      if (r2.constructor === tl) return es(n2.map((t11, e11) => 0 === e11 ? t11 : eg(t11)));
      else if (r2.constructor === tc) return eo(n2);
    }
    return n2[0];
  }, t_ = (t10) => {
    let e10 = /* @__PURE__ */ new Map(), r2 = U.readVarUint(t10.restDecoder);
    for (let n2 = 0; n2 < r2; n2++) {
      let r3 = U.readVarUint(t10.restDecoder), n3 = U.readVarUint(t10.restDecoder);
      e10.set(r3, n3);
    }
    return e10;
  }, tk = (t10) => t_(new te(U.createDecoder(t10))), ty = (t10, e10) => (E.writeVarUint(t10.restEncoder, e10.size), S.from(e10.entries()).sort((t11, e11) => e11[0] - t11[0]).forEach(([e11, r2]) => {
    E.writeVarUint(t10.restEncoder, e11), E.writeVarUint(t10.restEncoder, r2);
  }), t10), tb = (t10, e10) => ty(t10, tH(e10.store)), tS = (t10, e10 = new to()) => (t10 instanceof Map ? ty(e10, t10) : tb(e10, t10), e10.toUint8Array());
  class tC {
    constructor() {
      this.l = [];
    }
  }
  let tD = () => new tC(), tE = (t10, e10) => t10.l.push(e10), tU = (t10, e10) => {
    let r2 = t10.l, n2 = r2.length;
    t10.l = r2.filter((t11) => e10 !== t11), n2 === t10.l.length && console.error("[yjs] Tried to remove event handler that doesn't exist.");
  }, tA = (t10, e10, r2) => O.callAll(t10.l, [e10, r2]);
  class tI {
    constructor(t10, e10) {
      this.client = t10, this.clock = e10;
    }
  }
  let tV = (t10, e10) => t10 === e10 || null !== t10 && null !== e10 && t10.client === e10.client && t10.clock === e10.clock, tv = (t10, e10) => new tI(t10, e10), tx = (t10, e10) => {
    E.writeVarUint(t10, e10.client), E.writeVarUint(t10, e10.clock);
  }, tO = (t10) => tv(U.readVarUint(t10), U.readVarUint(t10)), tT = (t10) => {
    for (let [e10, r2] of t10.doc.share.entries()) if (r2 === t10) return e10;
    throw v.unexpectedCase();
  }, tM = (t10, e10) => {
    for (; null !== e10; ) {
      if (e10.parent === t10) return true;
      e10 = e10.parent._item;
    }
    return false;
  };
  class tL {
    constructor(t10, e10 = t10.getMap("users")) {
      let r2 = /* @__PURE__ */ new Map();
      this.yusers = e10, this.doc = t10, this.clients = /* @__PURE__ */ new Map(), this.dss = r2;
      let n2 = (t11, e11) => {
        let r3 = t11.get("ds"), n3 = t11.get("ids"), i2 = (t12) => this.clients.set(t12, e11);
        r3.observe((t12) => {
          t12.changes.added.forEach((t13) => {
            t13.content.getContent().forEach((t14) => {
              t14 instanceof Uint8Array && this.dss.set(e11, H([this.dss.get(e11) || K(), q(new te(U.createDecoder(t14)))]));
            });
          });
        }), this.dss.set(e11, H(r3.map((t12) => q(new te(U.createDecoder(t12)))))), n3.observe((t12) => t12.changes.added.forEach((t13) => t13.content.getContent().forEach(i2))), n3.forEach(i2);
      };
      e10.observe((t11) => {
        t11.keysChanged.forEach((t12) => n2(e10.get(t12), t12));
      }), e10.forEach(n2);
    }
    setUserMapping(t10, e10, r2, { filter: n2 = () => true } = {}) {
      let i2 = this.yusers, s2 = i2.get(r2);
      s2 || ((s2 = new eK()).set("ids", new eH()), s2.set("ds", new eH()), i2.set(r2, s2)), s2.get("ids").push([e10]), i2.observe((t11) => {
        setTimeout(() => {
          let t12 = i2.get(r2);
          if (t12 !== s2) {
            s2 = t12, this.clients.forEach((t13, e12) => {
              r2 === t13 && s2.get("ids").push([e12]);
            });
            let e11 = new ts(), n3 = this.dss.get(r2);
            n3 && (Q(e11, n3), s2.get("ds").push([e11.toUint8Array()]));
          }
        }, 0);
      }), t10.on("afterTransaction", (t11) => {
        setTimeout(() => {
          let e11 = s2.get("ds"), r3 = t11.deleteSet;
          if (t11.local && r3.clients.size > 0 && n2(t11, r3)) {
            let t12 = new ts();
            Q(t12, r3), e11.push([t12.toUint8Array()]);
          }
        });
      });
    }
    getUserByClientId(t10) {
      return this.clients.get(t10) || null;
    }
    getUserByDeletedId(t10) {
      for (let [e10, r2] of this.dss.entries()) if (W(r2, t10)) return e10;
      return null;
    }
  }
  class tR {
    constructor(t10, e10, r2, n2 = 0) {
      this.type = t10, this.tname = e10, this.item = r2, this.assoc = n2;
    }
  }
  class tN {
    constructor(t10, e10, r2 = 0) {
      this.type = t10, this.index = e10, this.assoc = r2;
    }
  }
  let tB = (t10, e10, r2 = 0) => new tN(t10, e10, r2), tJ = (t10, e10, r2) => {
    let n2 = null, i2 = null;
    return null === t10._item ? i2 = tT(t10) : n2 = tv(t10._item.id.client, t10._item.id.clock), new tR(n2, i2, e10, r2);
  };
  class tP {
    constructor(t10, e10) {
      this.ds = t10, this.sv = e10;
    }
  }
  let tj = (t10, e10) => new tP(t10, e10), tF = (tj(K(), /* @__PURE__ */ new Map()), (t10, e10) => void 0 === e10 ? !t10.deleted : e10.sv.has(t10.id.client) && (e10.sv.get(t10.id.client) || 0) > t10.id.clock && !W(e10.ds, t10.id)), tW = (t10, e10) => {
    let r2 = D.setIfUndefined(t10.meta, tW, T.create), n2 = t10.doc.store;
    r2.has(e10) || (e10.sv.forEach((e11, r3) => {
      e11 < t$(n2, r3) && tX(t10, tv(r3, e11));
    }), j(t10, e10.ds, (t11) => {
    }), r2.add(e10));
  };
  class tz {
    constructor() {
      this.clients = /* @__PURE__ */ new Map(), this.pendingStructs = null, this.pendingDs = null;
    }
  }
  let tH = (t10) => {
    let e10 = /* @__PURE__ */ new Map();
    return t10.clients.forEach((t11, r2) => {
      let n2 = t11[t11.length - 1];
      e10.set(r2, n2.id.clock + n2.length);
    }), e10;
  }, t$ = (t10, e10) => {
    let r2 = t10.clients.get(e10);
    if (void 0 === r2) return 0;
    let n2 = r2[r2.length - 1];
    return n2.id.clock + n2.length;
  }, tK = (t10, e10) => {
    let r2 = t10.clients.get(e10.id.client);
    if (void 0 === r2) r2 = [], t10.clients.set(e10.id.client, r2);
    else {
      let t11 = r2[r2.length - 1];
      if (t11.id.clock + t11.length !== e10.id.clock) throw v.unexpectedCase();
    }
    r2.push(e10);
  }, tY = (t10, e10) => {
    let r2 = 0, n2 = t10.length - 1, i2 = t10[n2], s2 = i2.id.clock;
    if (s2 === e10) return n2;
    let l2 = C.floor(e10 / (s2 + i2.length - 1) * n2);
    for (; r2 <= n2; ) {
      if ((s2 = (i2 = t10[l2]).id.clock) <= e10) {
        if (e10 < s2 + i2.length) return l2;
        r2 = l2 + 1;
      } else n2 = l2 - 1;
      l2 = C.floor((r2 + n2) / 2);
    }
    throw v.unexpectedCase();
  }, tQ = (t10, e10) => {
    let r2 = t10.clients.get(e10.client);
    return r2[tY(r2, e10.clock)];
  }, tq = (t10, e10, r2) => {
    let n2 = tY(e10, r2), i2 = e10[n2];
    return i2.id.clock < r2 && i2 instanceof rO ? (e10.splice(n2 + 1, 0, rV(t10, i2, r2 - i2.id.clock)), n2 + 1) : n2;
  }, tX = (t10, e10) => {
    let r2 = t10.doc.store.clients.get(e10.client);
    return r2[tq(t10, r2, e10.clock)];
  }, tG = (t10, e10, r2) => {
    let n2 = e10.clients.get(r2.client), i2 = tY(n2, r2.clock), s2 = n2[i2];
    return r2.clock !== s2.id.clock + s2.length - 1 && s2.constructor !== rc && n2.splice(i2 + 1, 0, rV(t10, s2, r2.clock - s2.id.clock + 1)), s2;
  }, tZ = (t10, e10, r2) => {
    let n2 = t10.clients.get(e10.id.client);
    n2[tY(n2, e10.id.clock)] = r2;
  }, t0 = (t10, e10, r2, n2, i2) => {
    let s2;
    if (0 === n2) return;
    let l2 = r2 + n2, o2 = tq(t10, e10, r2);
    do
      l2 < (s2 = e10[o2++]).id.clock + s2.length && tq(t10, e10, l2), i2(s2);
    while (o2 < e10.length && e10[o2].id.clock < l2);
  };
  class t1 {
    constructor(t10, e10, r2) {
      this.doc = t10, this.deleteSet = new P(), this.beforeState = tH(t10.store), this.afterState = /* @__PURE__ */ new Map(), this.changed = /* @__PURE__ */ new Map(), this.changedParentTypes = /* @__PURE__ */ new Map(), this._mergeStructs = [], this.origin = e10, this.meta = /* @__PURE__ */ new Map(), this.local = r2, this.subdocsAdded = /* @__PURE__ */ new Set(), this.subdocsRemoved = /* @__PURE__ */ new Set(), this.subdocsLoaded = /* @__PURE__ */ new Set(), this._needFormattingCleanup = false;
    }
  }
  let t8 = (t10, e10) => (0 !== e10.deleteSet.clients.size || !!D.any(e10.afterState, (t11, r2) => e10.beforeState.get(r2) !== t11)) && (z(e10.deleteSet), tg(t10, e10), Q(t10, e10.deleteSet), true), t2 = (t10, e10, r2) => {
    let n2 = e10._item;
    (null === n2 || n2.id.clock < (t10.beforeState.get(n2.id.client) || 0) && !n2.deleted) && D.setIfUndefined(t10.changed, e10, T.create).add(r2);
  }, t5 = (t10, e10) => {
    let r2 = t10[e10], n2 = t10[e10 - 1], i2 = e10;
    for (; i2 > 0; r2 = n2, n2 = t10[--i2 - 1]) {
      if (n2.deleted === r2.deleted && n2.constructor === r2.constructor && n2.mergeWith(r2)) {
        r2 instanceof rO && null !== r2.parentSub && r2.parent._map.get(r2.parentSub) === r2 && r2.parent._map.set(r2.parentSub, n2);
        continue;
      }
      break;
    }
    let s2 = e10 - i2;
    return s2 && t10.splice(e10 + 1 - s2, s2), s2;
  }, t3 = (t10, e10, r2) => {
    for (let [n2, i2] of t10.clients.entries()) {
      let t11 = e10.clients.get(n2);
      for (let n3 = i2.length - 1; n3 >= 0; n3--) {
        let s2 = i2[n3], l2 = s2.clock + s2.len;
        for (let n4 = tY(t11, s2.clock), i3 = t11[n4]; n4 < t11.length && i3.id.clock < l2; i3 = t11[++n4]) {
          let i4 = t11[n4];
          if (s2.clock + s2.len <= i4.id.clock) break;
          i4 instanceof rO && i4.deleted && !i4.keep && r2(i4) && i4.gc(e10, false);
        }
      }
    }
  }, t7 = (t10, e10) => {
    t10.clients.forEach((t11, r2) => {
      let n2 = e10.clients.get(r2);
      for (let e11 = t11.length - 1; e11 >= 0; e11--) {
        let r3 = t11[e11], i2 = C.min(n2.length - 1, 1 + tY(n2, r3.clock + r3.len - 1));
        for (let t12 = i2, e12 = n2[t12]; t12 > 0 && e12.id.clock >= r3.clock; e12 = n2[t12]) t12 -= 1 + t5(n2, t12);
      }
    });
  }, t9 = (t10, e10) => {
    if (e10 < t10.length) {
      let r2 = t10[e10], n2 = r2.doc, i2 = n2.store, s2 = r2.deleteSet, l2 = r2._mergeStructs;
      try {
        z(s2), r2.afterState = tH(r2.doc.store), n2.emit("beforeObserverCalls", [r2, n2]);
        let t11 = [];
        r2.changed.forEach((e11, n3) => t11.push(() => {
          null !== n3._item && n3._item.deleted || n3._callObserver(r2, e11);
        })), t11.push(() => {
          r2.changedParentTypes.forEach((t12, e11) => {
            e11._dEH.l.length > 0 && (null === e11._item || !e11._item.deleted) && ((t12 = t12.filter((t13) => null === t13.target._item || !t13.target._item.deleted)).forEach((t13) => {
              t13.currentTarget = e11, t13._path = null;
            }), t12.sort((t13, e12) => t13.path.length - e12.path.length), tA(e11._dEH, t12, r2));
          });
        }), t11.push(() => n2.emit("afterTransaction", [r2, n2])), f.callAll(t11, []), r2._needFormattingCleanup && e9(r2);
      } finally {
        n2.gc && t3(s2, i2, n2.gcFilter), t7(s2, i2), r2.afterState.forEach((t11, e11) => {
          let n3 = r2.beforeState.get(e11) || 0;
          if (n3 !== t11) {
            let t12 = i2.clients.get(e11), r3 = C.max(tY(t12, n3), 1);
            for (let e12 = t12.length - 1; e12 >= r3; ) e12 -= 1 + t5(t12, e12);
          }
        });
        for (let t11 = l2.length - 1; t11 >= 0; t11--) {
          let { client: e11, clock: r3 } = l2[t11].id, n3 = i2.clients.get(e11), s3 = tY(n3, r3);
          !(s3 + 1 < n3.length && t5(n3, s3 + 1) > 1) && s3 > 0 && t5(n3, s3);
        }
        if (r2.local || r2.afterState.get(n2.clientID) === r2.beforeState.get(n2.clientID) || (M.print(M.ORANGE, M.BOLD, "[yjs] ", M.UNBOLD, M.RED, "Changed the client-id because another client seems to be using it."), n2.clientID = Z()), n2.emit("afterTransactionCleanup", [r2, n2]), n2._observers.has("update")) {
          let t11 = new tl();
          t8(t11, r2) && n2.emit("update", [t11.toUint8Array(), r2.origin, n2, r2]);
        }
        if (n2._observers.has("updateV2")) {
          let t11 = new tc();
          t8(t11, r2) && n2.emit("updateV2", [t11.toUint8Array(), r2.origin, n2, r2]);
        }
        let { subdocsAdded: o2, subdocsLoaded: c2, subdocsRemoved: h2 } = r2;
        (o2.size > 0 || h2.size > 0 || c2.size > 0) && (o2.forEach((t11) => {
          t11.clientID = n2.clientID, null == t11.collectionid && (t11.collectionid = n2.collectionid), n2.subdocs.add(t11);
        }), h2.forEach((t11) => n2.subdocs.delete(t11)), n2.emit("subdocs", [{ loaded: c2, added: o2, removed: h2 }, n2, r2]), h2.forEach((t11) => t11.destroy())), t10.length <= e10 + 1 ? (n2._transactionCleanups = [], n2.emit("afterAllTransactions", [n2, t10])) : t9(t10, e10 + 1);
      }
    }
  }, t4 = (t10, e10, r2 = null, n2 = true) => {
    let i2 = t10._transactionCleanups, s2 = false, l2 = null;
    null === t10._transaction && (s2 = true, t10._transaction = new t1(t10, r2, n2), i2.push(t10._transaction), 1 === i2.length && t10.emit("beforeAllTransactions", [t10]), t10.emit("beforeTransaction", [t10._transaction, t10]));
    try {
      l2 = e10(t10._transaction);
    } finally {
      if (s2) {
        let e11 = t10._transaction === i2[0];
        t10._transaction = null, e11 && t9(i2, 0);
      }
    }
    return l2;
  };
  class t6 {
    constructor(t10, e10) {
      this.insertions = e10, this.deletions = t10, this.meta = /* @__PURE__ */ new Map();
    }
  }
  let et = (t10, e10, r2) => {
    j(t10, r2.deletions, (t11) => {
      t11 instanceof rO && e10.scope.some((e11) => tM(e11, t11)) && rI(t11, false);
    });
  }, ee = (t10, e10, r2) => {
    let n2 = null, i2 = t10.doc, s2 = t10.scope;
    t4(i2, (r3) => {
      for (; e10.length > 0 && null === t10.currStackItem; ) {
        let n3 = i2.store, l3 = e10.pop(), o2 = /* @__PURE__ */ new Set(), c2 = [], h2 = false;
        j(r3, l3.insertions, (t11) => {
          if (t11 instanceof rO) {
            if (null !== t11.redone) {
              let { item: e11, diff: i3 } = rA(n3, t11.id);
              i3 > 0 && (e11 = tX(r3, tv(e11.id.client, e11.id.clock + i3))), t11 = e11;
            }
            !t11.deleted && s2.some((e11) => tM(e11, t11)) && c2.push(t11);
          }
        }), j(r3, l3.deletions, (t11) => {
          t11 instanceof rO && s2.some((e11) => tM(e11, t11)) && !W(l3.insertions, t11.id) && o2.add(t11);
        }), o2.forEach((e11) => {
          h2 = null !== rx(r3, e11, o2, l3.insertions, t10.ignoreRemoteMapChanges, t10) || h2;
        });
        for (let e11 = c2.length - 1; e11 >= 0; e11--) {
          let n4 = c2[e11];
          t10.deleteFilter(n4) && (n4.delete(r3), h2 = true);
        }
        t10.currStackItem = h2 ? l3 : null;
      }
      r3.changed.forEach((t11, e11) => {
        t11.has(null) && e11._searchMarker && (e11._searchMarker.length = 0);
      }), n2 = r3;
    }, t10);
    let l2 = t10.currStackItem;
    if (null != l2) {
      let e11 = n2.changedParentTypes;
      t10.emit("stack-item-popped", [{ stackItem: l2, type: r2, changedParentTypes: e11, origin: t10 }, t10]), t10.currStackItem = null;
    }
    return l2;
  };
  class er extends n.ObservableV2 {
    constructor(t10, { captureTimeout: e10 = 500, captureTransaction: r2 = (t11) => true, deleteFilter: n2 = () => true, trackedOrigins: i2 = /* @__PURE__ */ new Set([null]), ignoreRemoteMapChanges: s2 = false, doc: l2 = S.isArray(t10) ? t10[0].doc : t10.doc } = {}) {
      super(), this.scope = [], this.doc = l2, this.addToScope(t10), this.deleteFilter = n2, i2.add(this), this.trackedOrigins = i2, this.captureTransaction = r2, this.undoStack = [], this.redoStack = [], this.undoing = false, this.redoing = false, this.currStackItem = null, this.lastChange = 0, this.ignoreRemoteMapChanges = s2, this.captureTimeout = e10, this.afterTransactionHandler = (t11) => {
        if (!this.captureTransaction(t11) || !this.scope.some((e12) => t11.changedParentTypes.has(e12)) || !this.trackedOrigins.has(t11.origin) && (!t11.origin || !this.trackedOrigins.has(t11.origin.constructor))) return;
        let e11 = this.undoing, r3 = this.redoing, n3 = e11 ? this.redoStack : this.undoStack;
        e11 ? this.stopCapturing() : r3 || this.clear(false, true);
        let i3 = new P();
        t11.afterState.forEach((e12, r4) => {
          let n4 = t11.beforeState.get(r4) || 0, s4 = e12 - n4;
          s4 > 0 && $(i3, r4, n4, s4);
        });
        let s3 = L.getUnixTime(), l3 = false;
        if (this.lastChange > 0 && s3 - this.lastChange < this.captureTimeout && n3.length > 0 && !e11 && !r3) {
          let e12 = n3[n3.length - 1];
          e12.deletions = H([e12.deletions, t11.deleteSet]), e12.insertions = H([e12.insertions, i3]);
        } else n3.push(new t6(t11.deleteSet, i3)), l3 = true;
        e11 || r3 || (this.lastChange = s3), j(t11, t11.deleteSet, (t12) => {
          t12 instanceof rO && this.scope.some((e12) => tM(e12, t12)) && rI(t12, true);
        });
        let o2 = [{ stackItem: n3[n3.length - 1], origin: t11.origin, type: e11 ? "redo" : "undo", changedParentTypes: t11.changedParentTypes }, this];
        l3 ? this.emit("stack-item-added", o2) : this.emit("stack-item-updated", o2);
      }, this.doc.on("afterTransaction", this.afterTransactionHandler), this.doc.on("destroy", () => {
        this.destroy();
      });
    }
    addToScope(t10) {
      (t10 = S.isArray(t10) ? t10 : [t10]).forEach((t11) => {
        this.scope.every((e10) => e10 !== t11) && (t11.doc !== this.doc && M.warn("[yjs#509] Not same Y.Doc"), this.scope.push(t11));
      });
    }
    addTrackedOrigin(t10) {
      this.trackedOrigins.add(t10);
    }
    removeTrackedOrigin(t10) {
      this.trackedOrigins.delete(t10);
    }
    clear(t10 = true, e10 = true) {
      (t10 && this.canUndo() || e10 && this.canRedo()) && this.doc.transact((r2) => {
        t10 && (this.undoStack.forEach((t11) => et(r2, this, t11)), this.undoStack = []), e10 && (this.redoStack.forEach((t11) => et(r2, this, t11)), this.redoStack = []), this.emit("stack-cleared", [{ undoStackCleared: t10, redoStackCleared: e10 }]);
      });
    }
    stopCapturing() {
      this.lastChange = 0;
    }
    undo() {
      let t10;
      this.undoing = true;
      try {
        t10 = ee(this, this.undoStack, "undo");
      } finally {
        this.undoing = false;
      }
      return t10;
    }
    redo() {
      let t10;
      this.redoing = true;
      try {
        t10 = ee(this, this.redoStack, "redo");
      } finally {
        this.redoing = false;
      }
      return t10;
    }
    canUndo() {
      return this.undoStack.length > 0;
    }
    canRedo() {
      return this.redoStack.length > 0;
    }
    destroy() {
      this.trackedOrigins.delete(this), this.doc.off("afterTransaction", this.afterTransactionHandler), super.destroy();
    }
  }
  class en {
    constructor(t10, e10) {
      this.gen = (function* (t11) {
        let e11 = U.readVarUint(t11.restDecoder);
        for (let r2 = 0; r2 < e11; r2++) {
          let e12 = U.readVarUint(t11.restDecoder), r3 = t11.readClient(), n2 = U.readVarUint(t11.restDecoder);
          for (let i2 = 0; i2 < e12; i2++) {
            let e13 = t11.readInfo();
            if (10 === e13) {
              let e14 = U.readVarUint(t11.restDecoder);
              yield new rL(tv(r3, n2), e14), n2 += e14;
            } else if ((x.BITS5 & e13) != 0) {
              let i3 = (e13 & (x.BIT7 | x.BIT8)) == 0, s2 = new rO(tv(r3, n2), null, (e13 & x.BIT8) === x.BIT8 ? t11.readLeftID() : null, null, (e13 & x.BIT7) === x.BIT7 ? t11.readRightID() : null, i3 ? t11.readParentInfo() ? t11.readString() : t11.readLeftID() : null, i3 && (e13 & x.BIT6) === x.BIT6 ? t11.readString() : null, rT(t11, e13));
              yield s2, n2 += s2.length;
            } else {
              let e14 = t11.readLen();
              yield new rc(tv(r3, n2), e14), n2 += e14;
            }
          }
        }
      })(t10), this.curr = null, this.done = false, this.filterSkips = e10, this.next();
    }
    next() {
      do
        this.curr = this.gen.next().value || null;
      while (this.filterSkips && null !== this.curr && this.curr.constructor === rL);
      return this.curr;
    }
  }
  class ei {
    constructor(t10) {
      this.currClient = 0, this.startClock = 0, this.written = 0, this.encoder = t10, this.clientStructs = [];
    }
  }
  let es = (t10) => eo(t10, tr, tl), el = (t10, e10) => {
    if (t10.constructor === rc) {
      let { client: r2, clock: n2 } = t10.id;
      return new rc(tv(r2, n2 + e10), t10.length - e10);
    }
    if (t10.constructor === rL) {
      let { client: r2, clock: n2 } = t10.id;
      return new rL(tv(r2, n2 + e10), t10.length - e10);
    }
    {
      let { client: r2, clock: n2 } = t10.id;
      return new rO(tv(r2, n2 + e10), null, tv(r2, n2 + e10 - 1), null, t10.rightOrigin, t10.parent, t10.parentSub, t10.content.splice(e10));
    }
  }, eo = (t10, e10 = ti, r2 = tc) => {
    if (1 === t10.length) return t10[0];
    let n2 = t10.map((t11) => new e10(U.createDecoder(t11))), i2 = n2.map((t11) => new en(t11, true)), s2 = null, l2 = new r2(), o2 = new ei(l2);
    for (; (i2 = i2.filter((t11) => null !== t11.curr)).sort((t11, e11) => {
      if (t11.curr.id.client !== e11.curr.id.client) return e11.curr.id.client - t11.curr.id.client;
      {
        let r3 = t11.curr.id.clock - e11.curr.id.clock;
        return 0 === r3 ? t11.curr.constructor === e11.curr.constructor ? 0 : t11.curr.constructor === rL ? 1 : -1 : r3;
      }
    }), 0 !== i2.length; ) {
      let t11 = i2[0], e11 = t11.curr.id.client;
      if (null !== s2) {
        let r3 = t11.curr, n3 = false;
        for (; null !== r3 && r3.id.clock + r3.length <= s2.struct.id.clock + s2.struct.length && r3.id.client >= s2.struct.id.client; ) r3 = t11.next(), n3 = true;
        if (null === r3 || r3.id.client !== e11 || n3 && r3.id.clock > s2.struct.id.clock + s2.struct.length) continue;
        if (e11 !== s2.struct.id.client) ea(o2, s2.struct, s2.offset), s2 = { struct: r3, offset: 0 }, t11.next();
        else if (s2.struct.id.clock + s2.struct.length < r3.id.clock) if (s2.struct.constructor === rL) s2.struct.length = r3.id.clock + r3.length - s2.struct.id.clock;
        else {
          ea(o2, s2.struct, s2.offset);
          let t12 = r3.id.clock - s2.struct.id.clock - s2.struct.length;
          s2 = { struct: new rL(tv(e11, s2.struct.id.clock + s2.struct.length), t12), offset: 0 };
        }
        else {
          let e12 = s2.struct.id.clock + s2.struct.length - r3.id.clock;
          e12 > 0 && (s2.struct.constructor === rL ? s2.struct.length -= e12 : r3 = el(r3, e12)), s2.struct.mergeWith(r3) || (ea(o2, s2.struct, s2.offset), s2 = { struct: r3, offset: 0 }, t11.next());
        }
      } else s2 = { struct: t11.curr, offset: 0 }, t11.next();
      for (let r3 = t11.curr; null !== r3 && r3.id.client === e11 && r3.id.clock === s2.struct.id.clock + s2.struct.length && r3.constructor !== rL; r3 = t11.next()) ea(o2, s2.struct, s2.offset), s2 = { struct: r3, offset: 0 };
    }
    return null !== s2 && (ea(o2, s2.struct, s2.offset), s2 = null), ed(o2), Q(l2, H(n2.map((t11) => q(t11)))), l2.toUint8Array();
  }, ec = (t10, e10, r2 = ti, n2 = tc) => {
    let i2 = tk(e10), s2 = new n2(), l2 = new ei(s2), o2 = new r2(U.createDecoder(t10)), c2 = new en(o2, false);
    for (; c2.curr; ) {
      let t11 = c2.curr, e11 = t11.id.client, r3 = i2.get(e11) || 0;
      if (c2.curr.constructor === rL) {
        c2.next();
        continue;
      }
      if (t11.id.clock + t11.length > r3) for (ea(l2, t11, C.max(r3 - t11.id.clock, 0)), c2.next(); c2.curr && c2.curr.id.client === e11; ) ea(l2, c2.curr, 0), c2.next();
      else for (; c2.curr && c2.curr.id.client === e11 && c2.curr.id.clock + c2.curr.length <= r3; ) c2.next();
    }
    return ed(l2), Q(s2, q(o2)), s2.toUint8Array();
  }, eh = (t10) => {
    t10.written > 0 && (t10.clientStructs.push({ written: t10.written, restEncoder: E.toUint8Array(t10.encoder.restEncoder) }), t10.encoder.restEncoder = E.createEncoder(), t10.written = 0);
  }, ea = (t10, e10, r2) => {
    t10.written > 0 && t10.currClient !== e10.id.client && eh(t10), 0 === t10.written && (t10.currClient = e10.id.client, t10.encoder.writeClient(e10.id.client), E.writeVarUint(t10.encoder.restEncoder, e10.id.clock + r2)), e10.write(t10.encoder, r2), t10.written++;
  }, ed = (t10) => {
    eh(t10);
    let e10 = t10.encoder.restEncoder;
    E.writeVarUint(e10, t10.clientStructs.length);
    for (let r2 = 0; r2 < t10.clientStructs.length; r2++) {
      let n2 = t10.clientStructs[r2];
      E.writeVarUint(e10, n2.written), E.writeUint8Array(e10, n2.restEncoder);
    }
  }, eu = (t10, e10, r2, n2) => {
    let i2 = new r2(U.createDecoder(t10)), s2 = new en(i2, false), l2 = new n2(), o2 = new ei(l2);
    for (let t11 = s2.curr; null !== t11; t11 = s2.next()) ea(o2, e10(t11), 0);
    return ed(o2), Q(l2, q(i2)), l2.toUint8Array();
  }, eg = (t10) => eu(t10, O.id, ti, tl), ef = "You must not compute changes after the event-handler fired.";
  class ep {
    constructor(t10, e10) {
      this.target = t10, this.currentTarget = t10, this.transaction = e10, this._changes = null, this._keys = null, this._delta = null, this._path = null;
    }
    get path() {
      return this._path || (this._path = ew(this.currentTarget, this.target));
    }
    deletes(t10) {
      return W(this.transaction.deleteSet, t10.id);
    }
    get keys() {
      if (null === this._keys) {
        if (0 === this.transaction.doc._transactionCleanups.length) throw v.create(ef);
        let t10 = /* @__PURE__ */ new Map(), e10 = this.target;
        this.transaction.changed.get(e10).forEach((r2) => {
          if (null !== r2) {
            let n2, i2, s2 = e10._map.get(r2);
            if (this.adds(s2)) {
              let t11 = s2.left;
              for (; null !== t11 && this.adds(t11); ) t11 = t11.left;
              if (this.deletes(s2)) if (!(null !== t11 && this.deletes(t11))) return;
              else n2 = "delete", i2 = S.last(t11.content.getContent());
              else null !== t11 && this.deletes(t11) ? (n2 = "update", i2 = S.last(t11.content.getContent())) : (n2 = "add", i2 = void 0);
            } else {
              if (!this.deletes(s2)) return;
              n2 = "delete", i2 = S.last(s2.content.getContent());
            }
            t10.set(r2, { action: n2, oldValue: i2 });
          }
        }), this._keys = t10;
      }
      return this._keys;
    }
    get delta() {
      return this.changes.delta;
    }
    adds(t10) {
      return t10.id.clock >= (this.transaction.beforeState.get(t10.id.client) || 0);
    }
    get changes() {
      let t10 = this._changes;
      if (null === t10) {
        if (0 === this.transaction.doc._transactionCleanups.length) throw v.create(ef);
        let e10 = this.target, r2 = T.create(), n2 = T.create(), i2 = [];
        if (t10 = { added: r2, deleted: n2, delta: i2, keys: this.keys }, this.transaction.changed.get(e10).has(null)) {
          let t11 = null, s2 = () => {
            t11 && i2.push(t11);
          };
          for (let i3 = e10._start; null !== i3; i3 = i3.right) i3.deleted ? this.deletes(i3) && !this.adds(i3) && ((null === t11 || void 0 === t11.delete) && (s2(), t11 = { delete: 0 }), t11.delete += i3.length, n2.add(i3)) : this.adds(i3) ? ((null === t11 || void 0 === t11.insert) && (s2(), t11 = { insert: [] }), t11.insert = t11.insert.concat(i3.content.getContent()), r2.add(i3)) : ((null === t11 || void 0 === t11.retain) && (s2(), t11 = { retain: 0 }), t11.retain += i3.length);
          null !== t11 && void 0 === t11.retain && s2();
        }
        this._changes = t10;
      }
      return t10;
    }
  }
  let ew = (t10, e10) => {
    let r2 = [];
    for (; null !== e10._item && e10 !== t10; ) {
      if (null !== e10._item.parentSub) r2.unshift(e10._item.parentSub);
      else {
        let t11 = 0, n2 = e10._item.parent._start;
        for (; n2 !== e10._item && null !== n2; ) !n2.deleted && n2.countable && (t11 += n2.length), n2 = n2.right;
        r2.unshift(t11);
      }
      e10 = e10._item.parent;
    }
    return r2;
  }, em = 0;
  class e_ {
    constructor(t10, e10) {
      t10.marker = true, this.p = t10, this.index = e10, this.timestamp = em++;
    }
  }
  let ek = (t10) => {
    t10.timestamp = em++;
  }, ey = (t10, e10, r2) => {
    t10.p.marker = false, t10.p = e10, e10.marker = true, t10.index = r2, t10.timestamp = em++;
  }, eb = (t10, e10, r2) => {
    if (t10.length >= 80) {
      let n2 = t10.reduce((t11, e11) => t11.timestamp < e11.timestamp ? t11 : e11);
      return ey(n2, e10, r2), n2;
    }
    {
      let n2 = new e_(e10, r2);
      return t10.push(n2), n2;
    }
  }, eS = (t10, e10) => {
    if (null === t10._start || 0 === e10 || null === t10._searchMarker) return null;
    let r2 = 0 === t10._searchMarker.length ? null : t10._searchMarker.reduce((t11, r3) => C.abs(e10 - t11.index) < C.abs(e10 - r3.index) ? t11 : r3), n2 = t10._start, i2 = 0;
    for (null !== r2 && (n2 = r2.p, i2 = r2.index, ek(r2)); null !== n2.right && i2 < e10; ) {
      if (!n2.deleted && n2.countable) {
        if (e10 < i2 + n2.length) break;
        i2 += n2.length;
      }
      n2 = n2.right;
    }
    for (; null !== n2.left && i2 > e10; ) !(n2 = n2.left).deleted && n2.countable && (i2 -= n2.length);
    for (; null !== n2.left && n2.left.id.client === n2.id.client && n2.left.id.clock + n2.left.length === n2.id.clock; ) !(n2 = n2.left).deleted && n2.countable && (i2 -= n2.length);
    return null !== r2 && C.abs(r2.index - i2) < n2.parent.length / 80 ? (ey(r2, n2, i2), r2) : eb(t10._searchMarker, n2, i2);
  }, eC = (t10, e10, r2) => {
    for (let n2 = t10.length - 1; n2 >= 0; n2--) {
      let i2 = t10[n2];
      if (r2 > 0) {
        let e11 = i2.p;
        for (e11.marker = false; e11 && (e11.deleted || !e11.countable); ) (e11 = e11.left) && !e11.deleted && e11.countable && (i2.index -= e11.length);
        if (null === e11 || true === e11.marker) {
          t10.splice(n2, 1);
          continue;
        }
        i2.p = e11, e11.marker = true;
      }
      (e10 < i2.index || r2 > 0 && e10 === i2.index) && (i2.index = C.max(e10, i2.index + r2));
    }
  }, eD = (t10, e10, r2) => {
    let n2 = t10, i2 = e10.changedParentTypes;
    for (; D.setIfUndefined(i2, t10, () => []).push(r2), null !== t10._item; ) t10 = t10._item.parent;
    tA(n2._eH, r2, e10);
  };
  class eE {
    constructor() {
      this._item = null, this._map = /* @__PURE__ */ new Map(), this._start = null, this.doc = null, this._length = 0, this._eH = tD(), this._dEH = tD(), this._searchMarker = null;
    }
    get parent() {
      return this._item ? this._item.parent : null;
    }
    _integrate(t10, e10) {
      this.doc = t10, this._item = e10;
    }
    _copy() {
      throw v.methodUnimplemented();
    }
    clone() {
      throw v.methodUnimplemented();
    }
    _write(t10) {
    }
    get _first() {
      let t10 = this._start;
      for (; null !== t10 && t10.deleted; ) t10 = t10.right;
      return t10;
    }
    _callObserver(t10, e10) {
      !t10.local && this._searchMarker && (this._searchMarker.length = 0);
    }
    observe(t10) {
      tE(this._eH, t10);
    }
    observeDeep(t10) {
      tE(this._dEH, t10);
    }
    unobserve(t10) {
      tU(this._eH, t10);
    }
    unobserveDeep(t10) {
      tU(this._dEH, t10);
    }
    toJSON() {
    }
  }
  let eU = (t10, e10, r2) => {
    e10 < 0 && (e10 = t10._length + e10), r2 < 0 && (r2 = t10._length + r2);
    let n2 = r2 - e10, i2 = [], s2 = t10._start;
    for (; null !== s2 && n2 > 0; ) {
      if (s2.countable && !s2.deleted) {
        let t11 = s2.content.getContent();
        if (t11.length <= e10) e10 -= t11.length;
        else {
          for (let r3 = e10; r3 < t11.length && n2 > 0; r3++) i2.push(t11[r3]), n2--;
          e10 = 0;
        }
      }
      s2 = s2.right;
    }
    return i2;
  }, eA = (t10) => {
    let e10 = [], r2 = t10._start;
    for (; null !== r2; ) {
      if (r2.countable && !r2.deleted) {
        let t11 = r2.content.getContent();
        for (let r3 = 0; r3 < t11.length; r3++) e10.push(t11[r3]);
      }
      r2 = r2.right;
    }
    return e10;
  }, eI = (t10, e10) => {
    let r2 = 0, n2 = t10._start;
    for (; null !== n2; ) {
      if (n2.countable && !n2.deleted) {
        let i2 = n2.content.getContent();
        for (let n3 = 0; n3 < i2.length; n3++) e10(i2[n3], r2++, t10);
      }
      n2 = n2.right;
    }
  }, eV = (t10, e10) => {
    let r2 = [];
    return eI(t10, (n2, i2) => {
      r2.push(e10(n2, i2, t10));
    }), r2;
  }, ev = (t10) => {
    let e10 = t10._start, r2 = null, n2 = 0;
    return { [Symbol.iterator]() {
      return this;
    }, next: () => {
      if (null === r2) {
        for (; null !== e10 && e10.deleted; ) e10 = e10.right;
        if (null === e10) return { done: true, value: void 0 };
        r2 = e10.content.getContent(), n2 = 0, e10 = e10.right;
      }
      let t11 = r2[n2++];
      return r2.length <= n2 && (r2 = null), { done: false, value: t11 };
    } };
  }, ex = (t10, e10) => {
    let r2 = eS(t10, e10), n2 = t10._start;
    for (null !== r2 && (n2 = r2.p, e10 -= r2.index); null !== n2; n2 = n2.right) if (!n2.deleted && n2.countable) {
      if (e10 < n2.length) return n2.content.getContent()[e10];
      e10 -= n2.length;
    }
  }, eO = (t10, e10, r2, n2) => {
    let i2 = r2, s2 = t10.doc, l2 = s2.clientID, o2 = s2.store, c2 = null === r2 ? e10._start : r2.right, h2 = [], a2 = () => {
      h2.length > 0 && ((i2 = new rO(tv(l2, t$(o2, l2)), i2, i2 && i2.lastId, c2, c2 && c2.id, e10, null, new rw(h2))).integrate(t10, 0), h2 = []);
    };
    n2.forEach((r3) => {
      if (null === r3) h2.push(r3);
      else switch (r3.constructor) {
        case Number:
        case Object:
        case Boolean:
        case Array:
        case String:
          h2.push(r3);
          break;
        default:
          switch (a2(), r3.constructor) {
            case Uint8Array:
            case ArrayBuffer:
              (i2 = new rO(tv(l2, t$(o2, l2)), i2, i2 && i2.lastId, c2, c2 && c2.id, e10, null, new rh(new Uint8Array(r3)))).integrate(t10, 0);
              break;
            case tt:
              (i2 = new rO(tv(l2, t$(o2, l2)), i2, i2 && i2.lastId, c2, c2 && c2.id, e10, null, new ru(r3))).integrate(t10, 0);
              break;
            default:
              if (r3 instanceof eE) (i2 = new rO(tv(l2, t$(o2, l2)), i2, i2 && i2.lastId, c2, c2 && c2.id, e10, null, new rU(r3))).integrate(t10, 0);
              else throw Error("Unexpected content type in insert operation");
          }
      }
    }), a2();
  }, eT = () => v.create("Length exceeded!"), eM = (t10, e10, r2, n2) => {
    if (r2 > e10._length) throw eT();
    if (0 === r2) return e10._searchMarker && eC(e10._searchMarker, r2, n2.length), eO(t10, e10, null, n2);
    let i2 = r2, s2 = eS(e10, r2), l2 = e10._start;
    for (null !== s2 && (l2 = s2.p, 0 == (r2 -= s2.index) && (r2 += (l2 = l2.prev) && l2.countable && !l2.deleted ? l2.length : 0)); null !== l2; l2 = l2.right) if (!l2.deleted && l2.countable) {
      if (r2 <= l2.length) {
        r2 < l2.length && tX(t10, tv(l2.id.client, l2.id.clock + r2));
        break;
      }
      r2 -= l2.length;
    }
    return e10._searchMarker && eC(e10._searchMarker, i2, n2.length), eO(t10, e10, l2, n2);
  }, eL = (t10, e10, r2) => {
    let n2 = (e10._searchMarker || []).reduce((t11, e11) => e11.index > t11.index ? e11 : t11, { index: 0, p: e10._start }).p;
    if (n2) for (; n2.right; ) n2 = n2.right;
    return eO(t10, e10, n2, r2);
  }, eR = (t10, e10, r2, n2) => {
    if (0 === n2) return;
    let i2 = r2, s2 = n2, l2 = eS(e10, r2), o2 = e10._start;
    for (null !== l2 && (o2 = l2.p, r2 -= l2.index); null !== o2 && r2 > 0; o2 = o2.right) !o2.deleted && o2.countable && (r2 < o2.length && tX(t10, tv(o2.id.client, o2.id.clock + r2)), r2 -= o2.length);
    for (; n2 > 0 && null !== o2; ) o2.deleted || (n2 < o2.length && tX(t10, tv(o2.id.client, o2.id.clock + n2)), o2.delete(t10), n2 -= o2.length), o2 = o2.right;
    if (n2 > 0) throw eT();
    e10._searchMarker && eC(e10._searchMarker, i2, -s2 + n2);
  }, eN = (t10, e10, r2) => {
    let n2 = e10._map.get(r2);
    void 0 !== n2 && n2.delete(t10);
  }, eB = (t10, e10, r2, n2) => {
    let i2, s2 = e10._map.get(r2) || null, l2 = t10.doc, o2 = l2.clientID;
    if (null == n2) i2 = new rw([n2]);
    else switch (n2.constructor) {
      case Number:
      case Object:
      case Boolean:
      case Array:
      case String:
        i2 = new rw([n2]);
        break;
      case Uint8Array:
        i2 = new rh(n2);
        break;
      case tt:
        i2 = new ru(n2);
        break;
      default:
        if (n2 instanceof eE) i2 = new rU(n2);
        else throw Error("Unexpected content type");
    }
    new rO(tv(o2, t$(l2.store, o2)), s2, s2 && s2.lastId, null, null, e10, r2, i2).integrate(t10, 0);
  }, eJ = (t10, e10) => {
    let r2 = t10._map.get(e10);
    return void 0 === r2 || r2.deleted ? void 0 : r2.content.getContent()[r2.length - 1];
  }, eP = (t10) => {
    let e10 = {};
    return t10._map.forEach((t11, r2) => {
      t11.deleted || (e10[r2] = t11.content.getContent()[t11.length - 1]);
    }), e10;
  }, ej = (t10, e10) => {
    let r2 = t10._map.get(e10);
    return void 0 !== r2 && !r2.deleted;
  }, eF = (t10, e10) => {
    let r2 = {};
    return t10._map.forEach((t11, n2) => {
      let i2 = t11;
      for (; null !== i2 && (!e10.sv.has(i2.id.client) || i2.id.clock >= (e10.sv.get(i2.id.client) || 0)); ) i2 = i2.left;
      null !== i2 && tF(i2, e10) && (r2[n2] = i2.content.getContent()[i2.length - 1]);
    }), r2;
  }, eW = (t10) => N.iteratorFilter(t10.entries(), (t11) => !t11[1].deleted);
  class ez extends ep {
  }
  class eH extends eE {
    constructor() {
      super(), this._prelimContent = [], this._searchMarker = [];
    }
    static from(t10) {
      let e10 = new eH();
      return e10.push(t10), e10;
    }
    _integrate(t10, e10) {
      super._integrate(t10, e10), this.insert(0, this._prelimContent), this._prelimContent = null;
    }
    _copy() {
      return new eH();
    }
    clone() {
      let t10 = new eH();
      return t10.insert(0, this.toArray().map((t11) => t11 instanceof eE ? t11.clone() : t11)), t10;
    }
    get length() {
      return null === this._prelimContent ? this._length : this._prelimContent.length;
    }
    _callObserver(t10, e10) {
      super._callObserver(t10, e10), eD(this, t10, new ez(this, t10));
    }
    insert(t10, e10) {
      null !== this.doc ? t4(this.doc, (r2) => {
        eM(r2, this, t10, e10);
      }) : this._prelimContent.splice(t10, 0, ...e10);
    }
    push(t10) {
      null !== this.doc ? t4(this.doc, (e10) => {
        eL(e10, this, t10);
      }) : this._prelimContent.push(...t10);
    }
    unshift(t10) {
      this.insert(0, t10);
    }
    delete(t10, e10 = 1) {
      null !== this.doc ? t4(this.doc, (r2) => {
        eR(r2, this, t10, e10);
      }) : this._prelimContent.splice(t10, e10);
    }
    get(t10) {
      return ex(this, t10);
    }
    toArray() {
      return eA(this);
    }
    slice(t10 = 0, e10 = this.length) {
      return eU(this, t10, e10);
    }
    toJSON() {
      return this.map((t10) => t10 instanceof eE ? t10.toJSON() : t10);
    }
    map(t10) {
      return eV(this, t10);
    }
    forEach(t10) {
      eI(this, t10);
    }
    [Symbol.iterator]() {
      return ev(this);
    }
    _write(t10) {
      t10.writeTypeRef(rk);
    }
  }
  class e$ extends ep {
    constructor(t10, e10, r2) {
      super(t10, e10), this.keysChanged = r2;
    }
  }
  class eK extends eE {
    constructor(t10) {
      super(), this._prelimContent = null, void 0 === t10 ? this._prelimContent = /* @__PURE__ */ new Map() : this._prelimContent = new Map(t10);
    }
    _integrate(t10, e10) {
      super._integrate(t10, e10), this._prelimContent.forEach((t11, e11) => {
        this.set(e11, t11);
      }), this._prelimContent = null;
    }
    _copy() {
      return new eK();
    }
    clone() {
      let t10 = new eK();
      return this.forEach((e10, r2) => {
        t10.set(r2, e10 instanceof eE ? e10.clone() : e10);
      }), t10;
    }
    _callObserver(t10, e10) {
      eD(this, t10, new e$(this, t10, e10));
    }
    toJSON() {
      let t10 = {};
      return this._map.forEach((e10, r2) => {
        if (!e10.deleted) {
          let n2 = e10.content.getContent()[e10.length - 1];
          t10[r2] = n2 instanceof eE ? n2.toJSON() : n2;
        }
      }), t10;
    }
    get size() {
      return [...eW(this._map)].length;
    }
    keys() {
      return N.iteratorMap(eW(this._map), (t10) => t10[0]);
    }
    values() {
      return N.iteratorMap(eW(this._map), (t10) => t10[1].content.getContent()[t10[1].length - 1]);
    }
    entries() {
      return N.iteratorMap(eW(this._map), (t10) => [t10[0], t10[1].content.getContent()[t10[1].length - 1]]);
    }
    forEach(t10) {
      this._map.forEach((e10, r2) => {
        e10.deleted || t10(e10.content.getContent()[e10.length - 1], r2, this);
      });
    }
    [Symbol.iterator]() {
      return this.entries();
    }
    delete(t10) {
      null !== this.doc ? t4(this.doc, (e10) => {
        eN(e10, this, t10);
      }) : this._prelimContent.delete(t10);
    }
    set(t10, e10) {
      return null !== this.doc ? t4(this.doc, (r2) => {
        eB(r2, this, t10, e10);
      }) : this._prelimContent.set(t10, e10), e10;
    }
    get(t10) {
      return eJ(this, t10);
    }
    has(t10) {
      return ej(this, t10);
    }
    clear() {
      null !== this.doc ? t4(this.doc, (t10) => {
        this.forEach(function(e10, r2, n2) {
          eN(t10, n2, r2);
        });
      }) : this._prelimContent.clear();
    }
    _write(t10) {
      t10.writeTypeRef(ry);
    }
  }
  let eY = (t10, e10) => t10 === e10 || "object" == typeof t10 && "object" == typeof e10 && t10 && e10 && B.equalFlat(t10, e10);
  class eQ {
    constructor(t10, e10, r2, n2) {
      this.left = t10, this.right = e10, this.index = r2, this.currentAttributes = n2;
    }
    forward() {
      null === this.right && v.unexpectedCase(), this.right.content.constructor === rf ? this.right.deleted || eZ(this.currentAttributes, this.right.content) : this.right.deleted || (this.index += this.right.length), this.left = this.right, this.right = this.right.right;
    }
  }
  let eq = (t10, e10, r2) => {
    for (; null !== e10.right && r2 > 0; ) e10.right.content.constructor === rf ? e10.right.deleted || eZ(e10.currentAttributes, e10.right.content) : e10.right.deleted || (r2 < e10.right.length && tX(t10, tv(e10.right.id.client, e10.right.id.clock + r2)), e10.index += e10.right.length, r2 -= e10.right.length), e10.left = e10.right, e10.right = e10.right.right;
    return e10;
  }, eX = (t10, e10, r2, n2) => {
    let i2 = /* @__PURE__ */ new Map(), s2 = n2 ? eS(e10, r2) : null;
    return s2 ? eq(t10, new eQ(s2.p.left, s2.p, s2.index, i2), r2 - s2.index) : eq(t10, new eQ(null, e10._start, 0, i2), r2);
  }, eG = (t10, e10, r2, n2) => {
    for (; null !== r2.right && (true === r2.right.deleted || r2.right.content.constructor === rf && eY(n2.get(r2.right.content.key), r2.right.content.value)); ) r2.right.deleted || n2.delete(r2.right.content.key), r2.forward();
    let i2 = t10.doc, s2 = i2.clientID;
    n2.forEach((n3, l2) => {
      let o2 = r2.left, c2 = r2.right, h2 = new rO(tv(s2, t$(i2.store, s2)), o2, o2 && o2.lastId, c2, c2 && c2.id, e10, null, new rf(l2, n3));
      h2.integrate(t10, 0), r2.right = h2, r2.forward();
    });
  }, eZ = (t10, e10) => {
    let { key: r2, value: n2 } = e10;
    null === n2 ? t10.delete(r2) : t10.set(r2, n2);
  }, e0 = (t10, e10) => {
    for (; null !== t10.right && (t10.right.deleted || t10.right.content.constructor === rf && eY(e10[t10.right.content.key] ?? null, t10.right.content.value)); ) {
      ;
      t10.forward();
    }
  }, e1 = (t10, e10, r2, n2) => {
    let i2 = t10.doc, s2 = i2.clientID, l2 = /* @__PURE__ */ new Map();
    for (let o2 in n2) {
      let c2 = n2[o2], h2 = r2.currentAttributes.get(o2) ?? null;
      if (!eY(h2, c2)) {
        l2.set(o2, h2);
        let { left: n3, right: a2 } = r2;
        r2.right = new rO(tv(s2, t$(i2.store, s2)), n3, n3 && n3.lastId, a2, a2 && a2.id, e10, null, new rf(o2, c2)), r2.right.integrate(t10, 0), r2.forward();
      }
    }
    return l2;
  }, e8 = (t10, e10, r2, n2, i2) => {
    r2.currentAttributes.forEach((t11, e11) => {
      void 0 === i2[e11] && (i2[e11] = null);
    });
    let s2 = t10.doc, l2 = s2.clientID;
    e0(r2, i2);
    let o2 = e1(t10, e10, r2, i2), c2 = n2.constructor === String ? new rm(n2) : n2 instanceof eE ? new rU(n2) : new rg(n2), { left: h2, right: a2, index: d2 } = r2;
    e10._searchMarker && eC(e10._searchMarker, r2.index, c2.getLength()), (a2 = new rO(tv(l2, t$(s2.store, l2)), h2, h2 && h2.lastId, a2, a2 && a2.id, e10, null, c2)).integrate(t10, 0), r2.right = a2, r2.index = d2, r2.forward(), eG(t10, e10, r2, o2);
  }, e2 = (t10, e10, r2, n2, i2) => {
    let s2 = t10.doc, l2 = s2.clientID;
    e0(r2, i2);
    let o2 = e1(t10, e10, r2, i2);
    for (; null !== r2.right && (n2 > 0 || o2.size > 0 && (r2.right.deleted || r2.right.content.constructor === rf)); ) {
      if (!r2.right.deleted) if (r2.right.content.constructor === rf) {
        let { key: e11, value: s3 } = r2.right.content, l3 = i2[e11];
        if (void 0 !== l3) {
          if (eY(l3, s3)) o2.delete(e11);
          else {
            if (0 === n2) break;
            o2.set(e11, s3);
          }
          r2.right.delete(t10);
        } else r2.currentAttributes.set(e11, s3);
      } else n2 < r2.right.length && tX(t10, tv(r2.right.id.client, r2.right.id.clock + n2)), n2 -= r2.right.length;
      r2.forward();
    }
    if (n2 > 0) {
      let i3 = "";
      for (; n2 > 0; n2--) i3 += "\n";
      r2.right = new rO(tv(l2, t$(s2.store, l2)), r2.left, r2.left && r2.left.lastId, r2.right, r2.right && r2.right.id, e10, null, new rm(i3)), r2.right.integrate(t10, 0), r2.forward();
    }
    eG(t10, e10, r2, o2);
  }, e5 = (t10, e10, r2, n2, i2) => {
    let s2 = e10, l2 = D.create();
    for (; s2 && (!s2.countable || s2.deleted); ) {
      if (!s2.deleted && s2.content.constructor === rf) {
        let t11 = s2.content;
        l2.set(t11.key, t11);
      }
      s2 = s2.right;
    }
    let o2 = 0, c2 = false;
    for (; e10 !== s2; ) {
      if (r2 === e10 && (c2 = true), !e10.deleted) {
        let r3 = e10.content;
        if (r3.constructor === rf) {
          let { key: s3, value: h2 } = r3, a2 = n2.get(s3) ?? null;
          (l2.get(s3) !== r3 || a2 === h2) && (e10.delete(t10), o2++, c2 || (i2.get(s3) ?? null) !== h2 || a2 === h2 || (null === a2 ? i2.delete(s3) : i2.set(s3, a2))), c2 || e10.deleted || eZ(i2, r3);
        }
      }
      e10 = e10.right;
    }
    return o2;
  }, e3 = (t10, e10) => {
    for (; e10 && e10.right && (e10.right.deleted || !e10.right.countable); ) e10 = e10.right;
    let r2 = /* @__PURE__ */ new Set();
    for (; e10 && (e10.deleted || !e10.countable); ) {
      if (!e10.deleted && e10.content.constructor === rf) {
        let n2 = e10.content.key;
        r2.has(n2) ? e10.delete(t10) : r2.add(n2);
      }
      e10 = e10.left;
    }
  }, e7 = (t10) => {
    let e10 = 0;
    return t4(t10.doc, (r2) => {
      let n2 = t10._start, i2 = t10._start, s2 = D.create(), l2 = D.copy(s2);
      for (; i2; ) false === i2.deleted && (i2.content.constructor === rf ? eZ(l2, i2.content) : (e10 += e5(r2, n2, i2, s2, l2), s2 = D.copy(l2), n2 = i2)), i2 = i2.right;
    }), e10;
  }, e9 = (t10) => {
    let e10 = /* @__PURE__ */ new Set(), r2 = t10.doc;
    for (let [n2, i2] of t10.afterState.entries()) {
      let s2 = t10.beforeState.get(n2) || 0;
      i2 !== s2 && t0(t10, r2.store.clients.get(n2), s2, i2, (t11) => {
        t11.deleted || t11.content.constructor !== rf || t11.constructor === rc || e10.add(t11.parent);
      });
    }
    t4(r2, (r3) => {
      for (let n2 of (j(t10, t10.deleteSet, (t11) => {
        if (t11 instanceof rc || !t11.parent._hasFormatting || e10.has(t11.parent)) return;
        let n3 = t11.parent;
        t11.content.constructor === rf ? e10.add(n3) : e3(r3, t11);
      }), e10)) e7(n2);
    });
  }, e4 = (t10, e10, r2) => {
    let n2 = r2, i2 = D.copy(e10.currentAttributes), s2 = e10.right;
    for (; r2 > 0 && null !== e10.right; ) {
      if (false === e10.right.deleted) switch (e10.right.content.constructor) {
        case rU:
        case rg:
        case rm:
          r2 < e10.right.length && tX(t10, tv(e10.right.id.client, e10.right.id.clock + r2)), r2 -= e10.right.length, e10.right.delete(t10);
      }
      e10.forward();
    }
    s2 && e5(t10, s2, e10.right, i2, e10.currentAttributes);
    let l2 = (e10.left || e10.right).parent;
    return l2._searchMarker && eC(l2._searchMarker, e10.index, -n2 + r2), e10;
  };
  class e6 extends ep {
    constructor(t10, e10, r2) {
      super(t10, e10), this.childListChanged = false, this.keysChanged = /* @__PURE__ */ new Set(), r2.forEach((t11) => {
        null === t11 ? this.childListChanged = true : this.keysChanged.add(t11);
      });
    }
    get changes() {
      if (null === this._changes) {
        let t10 = { keys: this.keys, delta: this.delta, added: /* @__PURE__ */ new Set(), deleted: /* @__PURE__ */ new Set() };
        this._changes = t10;
      }
      return this._changes;
    }
    get delta() {
      if (null === this._delta) {
        let t10 = this.target.doc, e10 = [];
        t4(t10, (t11) => {
          let r2 = /* @__PURE__ */ new Map(), n2 = /* @__PURE__ */ new Map(), i2 = this.target._start, s2 = null, l2 = {}, o2 = "", c2 = 0, h2 = 0, a2 = () => {
            if (null !== s2) {
              let t12 = null;
              switch (s2) {
                case "delete":
                  h2 > 0 && (t12 = { delete: h2 }), h2 = 0;
                  break;
                case "insert":
                  ("object" == typeof o2 || o2.length > 0) && (t12 = { insert: o2 }, r2.size > 0 && (t12.attributes = {}, r2.forEach((e11, r3) => {
                    null !== e11 && (t12.attributes[r3] = e11);
                  }))), o2 = "";
                  break;
                case "retain":
                  c2 > 0 && (t12 = { retain: c2 }, B.isEmpty(l2) || (t12.attributes = B.assign({}, l2))), c2 = 0;
              }
              t12 && e10.push(t12), s2 = null;
            }
          };
          for (; null !== i2; ) {
            switch (i2.content.constructor) {
              case rU:
              case rg:
                this.adds(i2) ? this.deletes(i2) || (a2(), s2 = "insert", o2 = i2.content.getContent()[0], a2()) : this.deletes(i2) ? ("delete" !== s2 && (a2(), s2 = "delete"), h2 += 1) : i2.deleted || ("retain" !== s2 && (a2(), s2 = "retain"), c2 += 1);
                break;
              case rm:
                this.adds(i2) ? this.deletes(i2) || ("insert" !== s2 && (a2(), s2 = "insert"), o2 += i2.content.str) : this.deletes(i2) ? ("delete" !== s2 && (a2(), s2 = "delete"), h2 += i2.length) : i2.deleted || ("retain" !== s2 && (a2(), s2 = "retain"), c2 += i2.length);
                break;
              case rf: {
                let { key: e11, value: o3 } = i2.content;
                if (this.adds(i2)) this.deletes(i2) || (eY(r2.get(e11) ?? null, o3) ? null !== o3 && i2.delete(t11) : ("retain" === s2 && a2(), eY(o3, n2.get(e11) ?? null) ? delete l2[e11] : l2[e11] = o3));
                else if (this.deletes(i2)) {
                  n2.set(e11, o3);
                  let t12 = r2.get(e11) ?? null;
                  eY(t12, o3) || ("retain" === s2 && a2(), l2[e11] = t12);
                } else if (!i2.deleted) {
                  n2.set(e11, o3);
                  let r3 = l2[e11];
                  void 0 !== r3 && (eY(r3, o3) ? null !== r3 && i2.delete(t11) : ("retain" === s2 && a2(), null === o3 ? delete l2[e11] : l2[e11] = o3));
                }
                i2.deleted || ("insert" === s2 && a2(), eZ(r2, i2.content));
              }
            }
            i2 = i2.right;
          }
          for (a2(); e10.length > 0; ) {
            let t12 = e10[e10.length - 1];
            if (void 0 !== t12.retain && void 0 === t12.attributes) e10.pop();
            else break;
          }
        }), this._delta = e10;
      }
      return this._delta;
    }
  }
  class rt extends eE {
    constructor(t10) {
      super(), this._pending = void 0 !== t10 ? [() => this.insert(0, t10)] : [], this._searchMarker = [], this._hasFormatting = false;
    }
    get length() {
      return this._length;
    }
    _integrate(t10, e10) {
      super._integrate(t10, e10);
      try {
        this._pending.forEach((t11) => t11());
      } catch (t11) {
        console.error(t11);
      }
      this._pending = null;
    }
    _copy() {
      return new rt();
    }
    clone() {
      let t10 = new rt();
      return t10.applyDelta(this.toDelta()), t10;
    }
    _callObserver(t10, e10) {
      super._callObserver(t10, e10);
      let r2 = new e6(this, t10, e10);
      eD(this, t10, r2), !t10.local && this._hasFormatting && (t10._needFormattingCleanup = true);
    }
    toString() {
      let t10 = "", e10 = this._start;
      for (; null !== e10; ) !e10.deleted && e10.countable && e10.content.constructor === rm && (t10 += e10.content.str), e10 = e10.right;
      return t10;
    }
    toJSON() {
      return this.toString();
    }
    applyDelta(t10, { sanitize: e10 = true } = {}) {
      null !== this.doc ? t4(this.doc, (r2) => {
        let n2 = new eQ(null, this._start, 0, /* @__PURE__ */ new Map());
        for (let i2 = 0; i2 < t10.length; i2++) {
          let s2 = t10[i2];
          if (void 0 !== s2.insert) {
            let l2 = e10 || "string" != typeof s2.insert || i2 !== t10.length - 1 || null !== n2.right || "\n" !== s2.insert.slice(-1) ? s2.insert : s2.insert.slice(0, -1);
            ("string" != typeof l2 || l2.length > 0) && e8(r2, this, n2, l2, s2.attributes || {});
          } else void 0 !== s2.retain ? e2(r2, this, n2, s2.retain, s2.attributes || {}) : void 0 !== s2.delete && e4(r2, n2, s2.delete);
        }
      }) : this._pending.push(() => this.applyDelta(t10));
    }
    toDelta(t10, e10, r2) {
      let n2 = [], i2 = /* @__PURE__ */ new Map(), s2 = this.doc, l2 = "", o2 = this._start;
      function c2() {
        if (l2.length > 0) {
          let t11 = {}, e11 = false;
          i2.forEach((r4, n3) => {
            e11 = true, t11[n3] = r4;
          });
          let r3 = { insert: l2 };
          e11 && (r3.attributes = t11), n2.push(r3), l2 = "";
        }
      }
      let h2 = () => {
        for (; null !== o2; ) {
          if (tF(o2, t10) || void 0 !== e10 && tF(o2, e10)) switch (o2.content.constructor) {
            case rm: {
              let n3 = i2.get("ychange");
              void 0 === t10 || tF(o2, t10) ? void 0 === e10 || tF(o2, e10) ? void 0 !== n3 && (c2(), i2.delete("ychange")) : (void 0 === n3 || n3.user !== o2.id.client || "added" !== n3.type) && (c2(), i2.set("ychange", r2 ? r2("added", o2.id) : { type: "added" })) : (void 0 === n3 || n3.user !== o2.id.client || "removed" !== n3.type) && (c2(), i2.set("ychange", r2 ? r2("removed", o2.id) : { type: "removed" })), l2 += o2.content.str;
              break;
            }
            case rU:
            case rg: {
              c2();
              let t11 = { insert: o2.content.getContent()[0] };
              if (i2.size > 0) {
                let e11 = {};
                t11.attributes = e11, i2.forEach((t12, r3) => {
                  e11[r3] = t12;
                });
              }
              n2.push(t11);
              break;
            }
            case rf:
              tF(o2, t10) && (c2(), eZ(i2, o2.content));
          }
          o2 = o2.right;
        }
        c2();
      };
      return t10 || e10 ? t4(s2, (r3) => {
        t10 && tW(r3, t10), e10 && tW(r3, e10), h2();
      }, "cleanup") : h2(), n2;
    }
    insert(t10, e10, r2) {
      if (e10.length <= 0) return;
      let n2 = this.doc;
      null !== n2 ? t4(n2, (n3) => {
        let i2 = eX(n3, this, t10, !r2);
        r2 || (r2 = {}, i2.currentAttributes.forEach((t11, e11) => {
          r2[e11] = t11;
        })), e8(n3, this, i2, e10, r2);
      }) : this._pending.push(() => this.insert(t10, e10, r2));
    }
    insertEmbed(t10, e10, r2) {
      let n2 = this.doc;
      null !== n2 ? t4(n2, (n3) => {
        let i2 = eX(n3, this, t10, !r2);
        e8(n3, this, i2, e10, r2 || {});
      }) : this._pending.push(() => this.insertEmbed(t10, e10, r2 || {}));
    }
    delete(t10, e10) {
      if (0 === e10) return;
      let r2 = this.doc;
      null !== r2 ? t4(r2, (r3) => {
        e4(r3, eX(r3, this, t10, true), e10);
      }) : this._pending.push(() => this.delete(t10, e10));
    }
    format(t10, e10, r2) {
      if (0 === e10) return;
      let n2 = this.doc;
      null !== n2 ? t4(n2, (n3) => {
        let i2 = eX(n3, this, t10, false);
        null !== i2.right && e2(n3, this, i2, e10, r2);
      }) : this._pending.push(() => this.format(t10, e10, r2));
    }
    removeAttribute(t10) {
      null !== this.doc ? t4(this.doc, (e10) => {
        eN(e10, this, t10);
      }) : this._pending.push(() => this.removeAttribute(t10));
    }
    setAttribute(t10, e10) {
      null !== this.doc ? t4(this.doc, (r2) => {
        eB(r2, this, t10, e10);
      }) : this._pending.push(() => this.setAttribute(t10, e10));
    }
    getAttribute(t10) {
      return eJ(this, t10);
    }
    getAttributes() {
      return eP(this);
    }
    _write(t10) {
      t10.writeTypeRef(rb);
    }
  }
  class re {
    constructor(t10, e10 = () => true) {
      this._filter = e10, this._root = t10, this._currentNode = t10._start, this._firstCall = true;
    }
    [Symbol.iterator]() {
      return this;
    }
    next() {
      let t10 = this._currentNode, e10 = t10 && t10.content && t10.content.type;
      if (null !== t10 && (!this._firstCall || t10.deleted || !this._filter(e10))) do
        if (e10 = t10.content.type, t10.deleted || e10.constructor !== rn && e10.constructor !== rr || null === e10._start) for (; null !== t10; ) if (null !== t10.right) {
          t10 = t10.right;
          break;
        } else t10 = t10.parent === this._root ? null : t10.parent._item;
        else t10 = e10._start;
      while (null !== t10 && (t10.deleted || !this._filter(t10.content.type)));
      return (this._firstCall = false, null === t10) ? { value: void 0, done: true } : (this._currentNode = t10, { value: t10.content.type, done: false });
    }
  }
  class rr extends eE {
    constructor() {
      super(), this._prelimContent = [];
    }
    get firstChild() {
      let t10 = this._first;
      return t10 ? t10.content.getContent()[0] : null;
    }
    _integrate(t10, e10) {
      super._integrate(t10, e10), this.insert(0, this._prelimContent), this._prelimContent = null;
    }
    _copy() {
      return new rr();
    }
    clone() {
      let t10 = new rr();
      return t10.insert(0, this.toArray().map((t11) => t11 instanceof eE ? t11.clone() : t11)), t10;
    }
    get length() {
      return null === this._prelimContent ? this._length : this._prelimContent.length;
    }
    createTreeWalker(t10) {
      return new re(this, t10);
    }
    querySelector(t10) {
      t10 = t10.toUpperCase();
      let e10 = new re(this, (e11) => e11.nodeName && e11.nodeName.toUpperCase() === t10).next();
      return e10.done ? null : e10.value;
    }
    querySelectorAll(t10) {
      return t10 = t10.toUpperCase(), S.from(new re(this, (e10) => e10.nodeName && e10.nodeName.toUpperCase() === t10));
    }
    _callObserver(t10, e10) {
      eD(this, t10, new ri(this, e10, t10));
    }
    toString() {
      return eV(this, (t10) => t10.toString()).join("");
    }
    toJSON() {
      return this.toString();
    }
    toDOM(t10 = document, e10 = {}, r2) {
      let n2 = t10.createDocumentFragment();
      return void 0 !== r2 && r2._createAssociation(n2, this), eI(this, (i2) => {
        n2.insertBefore(i2.toDOM(t10, e10, r2), null);
      }), n2;
    }
    insert(t10, e10) {
      null !== this.doc ? t4(this.doc, (r2) => {
        eM(r2, this, t10, e10);
      }) : this._prelimContent.splice(t10, 0, ...e10);
    }
    insertAfter(t10, e10) {
      if (null !== this.doc) t4(this.doc, (r2) => {
        eO(r2, this, t10 && t10 instanceof eE ? t10._item : t10, e10);
      });
      else {
        let r2 = this._prelimContent, n2 = null === t10 ? 0 : r2.findIndex((e11) => e11 === t10) + 1;
        if (0 === n2 && null !== t10) throw v.create("Reference item not found");
        r2.splice(n2, 0, ...e10);
      }
    }
    delete(t10, e10 = 1) {
      null !== this.doc ? t4(this.doc, (r2) => {
        eR(r2, this, t10, e10);
      }) : this._prelimContent.splice(t10, e10);
    }
    toArray() {
      return eA(this);
    }
    push(t10) {
      this.insert(this.length, t10);
    }
    unshift(t10) {
      this.insert(0, t10);
    }
    get(t10) {
      return ex(this, t10);
    }
    slice(t10 = 0, e10 = this.length) {
      return eU(this, t10, e10);
    }
    forEach(t10) {
      eI(this, t10);
    }
    _write(t10) {
      t10.writeTypeRef(rC);
    }
  }
  class rn extends rr {
    constructor(t10 = "UNDEFINED") {
      super(), this.nodeName = t10, this._prelimAttrs = /* @__PURE__ */ new Map();
    }
    get nextSibling() {
      let t10 = this._item ? this._item.next : null;
      return t10 ? t10.content.type : null;
    }
    get prevSibling() {
      let t10 = this._item ? this._item.prev : null;
      return t10 ? t10.content.type : null;
    }
    _integrate(t10, e10) {
      super._integrate(t10, e10), this._prelimAttrs.forEach((t11, e11) => {
        this.setAttribute(e11, t11);
      }), this._prelimAttrs = null;
    }
    _copy() {
      return new rn(this.nodeName);
    }
    clone() {
      let t10 = new rn(this.nodeName), e10 = this.getAttributes();
      return B.forEach(e10, (e11, r2) => {
        "string" == typeof e11 && t10.setAttribute(r2, e11);
      }), t10.insert(0, this.toArray().map((t11) => t11 instanceof eE ? t11.clone() : t11)), t10;
    }
    toString() {
      let t10 = this.getAttributes(), e10 = [], r2 = [];
      for (let e11 in t10) r2.push(e11);
      r2.sort();
      let n2 = r2.length;
      for (let i3 = 0; i3 < n2; i3++) {
        let n3 = r2[i3];
        e10.push(n3 + '="' + t10[n3] + '"');
      }
      let i2 = this.nodeName.toLocaleLowerCase(), s2 = e10.length > 0 ? " " + e10.join(" ") : "";
      return `<${i2}${s2}>${super.toString()}</${i2}>`;
    }
    removeAttribute(t10) {
      null !== this.doc ? t4(this.doc, (e10) => {
        eN(e10, this, t10);
      }) : this._prelimAttrs.delete(t10);
    }
    setAttribute(t10, e10) {
      null !== this.doc ? t4(this.doc, (r2) => {
        eB(r2, this, t10, e10);
      }) : this._prelimAttrs.set(t10, e10);
    }
    getAttribute(t10) {
      return eJ(this, t10);
    }
    hasAttribute(t10) {
      return ej(this, t10);
    }
    getAttributes(t10) {
      return t10 ? eF(this, t10) : eP(this);
    }
    toDOM(t10 = document, e10 = {}, r2) {
      let n2 = t10.createElement(this.nodeName), i2 = this.getAttributes();
      for (let t11 in i2) {
        let e11 = i2[t11];
        "string" == typeof e11 && n2.setAttribute(t11, e11);
      }
      return eI(this, (i3) => {
        n2.appendChild(i3.toDOM(t10, e10, r2));
      }), void 0 !== r2 && r2._createAssociation(n2, this), n2;
    }
    _write(t10) {
      t10.writeTypeRef(rS), t10.writeKey(this.nodeName);
    }
  }
  class ri extends ep {
    constructor(t10, e10, r2) {
      super(t10, r2), this.childListChanged = false, this.attributesChanged = /* @__PURE__ */ new Set(), e10.forEach((t11) => {
        null === t11 ? this.childListChanged = true : this.attributesChanged.add(t11);
      });
    }
  }
  class rs extends eK {
    constructor(t10) {
      super(), this.hookName = t10;
    }
    _copy() {
      return new rs(this.hookName);
    }
    clone() {
      let t10 = new rs(this.hookName);
      return this.forEach((e10, r2) => {
        t10.set(r2, e10);
      }), t10;
    }
    toDOM(t10 = document, e10 = {}, r2) {
      let n2, i2 = e10[this.hookName];
      return (n2 = void 0 !== i2 ? i2.createDom(this) : document.createElement(this.hookName)).setAttribute("data-yjs-hook", this.hookName), void 0 !== r2 && r2._createAssociation(n2, this), n2;
    }
    _write(t10) {
      t10.writeTypeRef(rD), t10.writeKey(this.hookName);
    }
  }
  class rl extends rt {
    get nextSibling() {
      let t10 = this._item ? this._item.next : null;
      return t10 ? t10.content.type : null;
    }
    get prevSibling() {
      let t10 = this._item ? this._item.prev : null;
      return t10 ? t10.content.type : null;
    }
    _copy() {
      return new rl();
    }
    clone() {
      let t10 = new rl();
      return t10.applyDelta(this.toDelta()), t10;
    }
    toDOM(t10 = document, e10, r2) {
      let n2 = t10.createTextNode(this.toString());
      return void 0 !== r2 && r2._createAssociation(n2, this), n2;
    }
    toString() {
      return this.toDelta().map((t10) => {
        let e10 = [];
        for (let r3 in t10.attributes) {
          let n2 = [];
          for (let e11 in t10.attributes[r3]) n2.push({ key: e11, value: t10.attributes[r3][e11] });
          n2.sort((t11, e11) => t11.key < e11.key ? -1 : 1), e10.push({ nodeName: r3, attrs: n2 });
        }
        e10.sort((t11, e11) => t11.nodeName < e11.nodeName ? -1 : 1);
        let r2 = "";
        for (let t11 = 0; t11 < e10.length; t11++) {
          let n2 = e10[t11];
          r2 += `<${n2.nodeName}`;
          for (let t12 = 0; t12 < n2.attrs.length; t12++) {
            let e11 = n2.attrs[t12];
            r2 += ` ${e11.key}="${e11.value}"`;
          }
          r2 += ">";
        }
        r2 += t10.insert;
        for (let t11 = e10.length - 1; t11 >= 0; t11--) r2 += `</${e10[t11].nodeName}>`;
        return r2;
      }).join("");
    }
    toJSON() {
      return this.toString();
    }
    _write(t10) {
      t10.writeTypeRef(rE);
    }
  }
  class ro {
    constructor(t10, e10) {
      this.id = t10, this.length = e10;
    }
    get deleted() {
      throw v.methodUnimplemented();
    }
    mergeWith(t10) {
      return false;
    }
    write(t10, e10, r2) {
      throw v.methodUnimplemented();
    }
    integrate(t10, e10) {
      throw v.methodUnimplemented();
    }
  }
  class rc extends ro {
    get deleted() {
      return true;
    }
    delete() {
    }
    mergeWith(t10) {
      return this.constructor === t10.constructor && (this.length += t10.length, true);
    }
    integrate(t10, e10) {
      e10 > 0 && (this.id.clock += e10, this.length -= e10), tK(t10.doc.store, this);
    }
    write(t10, e10) {
      t10.writeInfo(0), t10.writeLen(this.length - e10);
    }
    getMissing(t10, e10) {
      return null;
    }
  }
  class rh {
    constructor(t10) {
      this.content = t10;
    }
    getLength() {
      return 1;
    }
    getContent() {
      return [this.content];
    }
    isCountable() {
      return true;
    }
    copy() {
      return new rh(this.content);
    }
    splice(t10) {
      throw v.methodUnimplemented();
    }
    mergeWith(t10) {
      return false;
    }
    integrate(t10, e10) {
    }
    delete(t10) {
    }
    gc(t10) {
    }
    write(t10, e10) {
      t10.writeBuf(this.content);
    }
    getRef() {
      return 3;
    }
  }
  class ra {
    constructor(t10) {
      this.len = t10;
    }
    getLength() {
      return this.len;
    }
    getContent() {
      return [];
    }
    isCountable() {
      return false;
    }
    copy() {
      return new ra(this.len);
    }
    splice(t10) {
      let e10 = new ra(this.len - t10);
      return this.len = t10, e10;
    }
    mergeWith(t10) {
      return this.len += t10.len, true;
    }
    integrate(t10, e10) {
      $(t10.deleteSet, e10.id.client, e10.id.clock, this.len), e10.markDeleted();
    }
    delete(t10) {
    }
    gc(t10) {
    }
    write(t10, e10) {
      t10.writeLen(this.len - e10);
    }
    getRef() {
      return 1;
    }
  }
  let rd = (t10, e10) => new tt({ guid: t10, ...e10, shouldLoad: e10.shouldLoad || e10.autoLoad || false });
  class ru {
    constructor(t10) {
      t10._item && console.error("This document was already integrated as a sub-document. You should create a second instance instead with the same guid."), this.doc = t10;
      let e10 = {};
      this.opts = e10, t10.gc || (e10.gc = false), t10.autoLoad && (e10.autoLoad = true), null !== t10.meta && (e10.meta = t10.meta);
    }
    getLength() {
      return 1;
    }
    getContent() {
      return [this.doc];
    }
    isCountable() {
      return true;
    }
    copy() {
      return new ru(rd(this.doc.guid, this.opts));
    }
    splice(t10) {
      throw v.methodUnimplemented();
    }
    mergeWith(t10) {
      return false;
    }
    integrate(t10, e10) {
      this.doc._item = e10, t10.subdocsAdded.add(this.doc), this.doc.shouldLoad && t10.subdocsLoaded.add(this.doc);
    }
    delete(t10) {
      t10.subdocsAdded.has(this.doc) ? t10.subdocsAdded.delete(this.doc) : t10.subdocsRemoved.add(this.doc);
    }
    gc(t10) {
    }
    write(t10, e10) {
      t10.writeString(this.doc.guid), t10.writeAny(this.opts);
    }
    getRef() {
      return 9;
    }
  }
  class rg {
    constructor(t10) {
      this.embed = t10;
    }
    getLength() {
      return 1;
    }
    getContent() {
      return [this.embed];
    }
    isCountable() {
      return true;
    }
    copy() {
      return new rg(this.embed);
    }
    splice(t10) {
      throw v.methodUnimplemented();
    }
    mergeWith(t10) {
      return false;
    }
    integrate(t10, e10) {
    }
    delete(t10) {
    }
    gc(t10) {
    }
    write(t10, e10) {
      t10.writeJSON(this.embed);
    }
    getRef() {
      return 5;
    }
  }
  class rf {
    constructor(t10, e10) {
      this.key = t10, this.value = e10;
    }
    getLength() {
      return 1;
    }
    getContent() {
      return [];
    }
    isCountable() {
      return false;
    }
    copy() {
      return new rf(this.key, this.value);
    }
    splice(t10) {
      throw v.methodUnimplemented();
    }
    mergeWith(t10) {
      return false;
    }
    integrate(t10, e10) {
      let r2 = e10.parent;
      r2._searchMarker = null, r2._hasFormatting = true;
    }
    delete(t10) {
    }
    gc(t10) {
    }
    write(t10, e10) {
      t10.writeKey(this.key), t10.writeJSON(this.value);
    }
    getRef() {
      return 6;
    }
  }
  class rp {
    constructor(t10) {
      this.arr = t10;
    }
    getLength() {
      return this.arr.length;
    }
    getContent() {
      return this.arr;
    }
    isCountable() {
      return true;
    }
    copy() {
      return new rp(this.arr);
    }
    splice(t10) {
      let e10 = new rp(this.arr.slice(t10));
      return this.arr = this.arr.slice(0, t10), e10;
    }
    mergeWith(t10) {
      return this.arr = this.arr.concat(t10.arr), true;
    }
    integrate(t10, e10) {
    }
    delete(t10) {
    }
    gc(t10) {
    }
    write(t10, e10) {
      let r2 = this.arr.length;
      t10.writeLen(r2 - e10);
      for (let n2 = e10; n2 < r2; n2++) {
        let e11 = this.arr[n2];
        t10.writeString(void 0 === e11 ? "undefined" : JSON.stringify(e11));
      }
    }
    getRef() {
      return 2;
    }
  }
  class rw {
    constructor(t10) {
      this.arr = t10;
    }
    getLength() {
      return this.arr.length;
    }
    getContent() {
      return this.arr;
    }
    isCountable() {
      return true;
    }
    copy() {
      return new rw(this.arr);
    }
    splice(t10) {
      let e10 = new rw(this.arr.slice(t10));
      return this.arr = this.arr.slice(0, t10), e10;
    }
    mergeWith(t10) {
      return this.arr = this.arr.concat(t10.arr), true;
    }
    integrate(t10, e10) {
    }
    delete(t10) {
    }
    gc(t10) {
    }
    write(t10, e10) {
      let r2 = this.arr.length;
      t10.writeLen(r2 - e10);
      for (let n2 = e10; n2 < r2; n2++) {
        let e11 = this.arr[n2];
        t10.writeAny(e11);
      }
    }
    getRef() {
      return 8;
    }
  }
  class rm {
    constructor(t10) {
      this.str = t10;
    }
    getLength() {
      return this.str.length;
    }
    getContent() {
      return this.str.split("");
    }
    isCountable() {
      return true;
    }
    copy() {
      return new rm(this.str);
    }
    splice(t10) {
      let e10 = new rm(this.str.slice(t10));
      this.str = this.str.slice(0, t10);
      let r2 = this.str.charCodeAt(t10 - 1);
      return r2 >= 55296 && r2 <= 56319 && (this.str = this.str.slice(0, t10 - 1) + "\uFFFD", e10.str = "\uFFFD" + e10.str.slice(1)), e10;
    }
    mergeWith(t10) {
      return this.str += t10.str, true;
    }
    integrate(t10, e10) {
    }
    delete(t10) {
    }
    gc(t10) {
    }
    write(t10, e10) {
      t10.writeString(0 === e10 ? this.str : this.str.slice(e10));
    }
    getRef() {
      return 4;
    }
  }
  let r_ = [(t10) => new eH(), (t10) => new eK(), (t10) => new rt(), (t10) => new rn(t10.readKey()), (t10) => new rr(), (t10) => new rs(t10.readKey()), (t10) => new rl()], rk = 0, ry = 1, rb = 2, rS = 3, rC = 4, rD = 5, rE = 6;
  class rU {
    constructor(t10) {
      this.type = t10;
    }
    getLength() {
      return 1;
    }
    getContent() {
      return [this.type];
    }
    isCountable() {
      return true;
    }
    copy() {
      return new rU(this.type._copy());
    }
    splice(t10) {
      throw v.methodUnimplemented();
    }
    mergeWith(t10) {
      return false;
    }
    integrate(t10, e10) {
      this.type._integrate(t10.doc, e10);
    }
    delete(t10) {
      let e10 = this.type._start;
      for (; null !== e10; ) e10.deleted ? e10.id.clock < (t10.beforeState.get(e10.id.client) || 0) && t10._mergeStructs.push(e10) : e10.delete(t10), e10 = e10.right;
      this.type._map.forEach((e11) => {
        e11.deleted ? e11.id.clock < (t10.beforeState.get(e11.id.client) || 0) && t10._mergeStructs.push(e11) : e11.delete(t10);
      }), t10.changed.delete(this.type);
    }
    gc(t10) {
      let e10 = this.type._start;
      for (; null !== e10; ) e10.gc(t10, true), e10 = e10.right;
      this.type._start = null, this.type._map.forEach((e11) => {
        for (; null !== e11; ) e11.gc(t10, true), e11 = e11.left;
      }), this.type._map = /* @__PURE__ */ new Map();
    }
    write(t10, e10) {
      this.type._write(t10);
    }
    getRef() {
      return 7;
    }
  }
  let rA = (t10, e10) => {
    let r2, n2 = e10, i2 = 0;
    do
      i2 > 0 && (n2 = tv(n2.client, n2.clock + i2)), r2 = tQ(t10, n2), i2 = n2.clock - r2.id.clock, n2 = r2.redone;
    while (null !== n2 && r2 instanceof rO);
    return { item: r2, diff: i2 };
  }, rI = (t10, e10) => {
    for (; null !== t10 && t10.keep !== e10; ) t10.keep = e10, t10 = t10.parent._item;
  }, rV = (t10, e10, r2) => {
    let { client: n2, clock: i2 } = e10.id, s2 = new rO(tv(n2, i2 + r2), e10, tv(n2, i2 + r2 - 1), e10.right, e10.rightOrigin, e10.parent, e10.parentSub, e10.content.splice(r2));
    return e10.deleted && s2.markDeleted(), e10.keep && (s2.keep = true), null !== e10.redone && (s2.redone = tv(e10.redone.client, e10.redone.clock + r2)), e10.right = s2, null !== s2.right && (s2.right.left = s2), t10._mergeStructs.push(s2), null !== s2.parentSub && null === s2.right && s2.parent._map.set(s2.parentSub, s2), e10.length = r2, s2;
  }, rv = (t10, e10) => S.some(t10, (t11) => W(t11.deletions, e10)), rx = (t10, e10, r2, n2, i2, s2) => {
    let l2, o2 = t10.doc, c2 = o2.store, h2 = o2.clientID, a2 = e10.redone;
    if (null !== a2) return tX(t10, a2);
    let d2 = e10.parent._item, u2 = null;
    if (null !== d2 && true === d2.deleted) {
      if (null === d2.redone && (!r2.has(d2) || null === rx(t10, d2, r2, n2, i2, s2))) return null;
      for (; null !== d2.redone; ) d2 = tX(t10, d2.redone);
    }
    let g2 = null === d2 ? e10.parent : d2.content.type;
    if (null === e10.parentSub) {
      for (u2 = e10.left, l2 = e10; null !== u2; ) {
        let e11 = u2;
        for (; null !== e11 && e11.parent._item !== d2; ) e11 = null === e11.redone ? null : tX(t10, e11.redone);
        if (null !== e11 && e11.parent._item === d2) {
          u2 = e11;
          break;
        }
        u2 = u2.left;
      }
      for (; null !== l2; ) {
        let e11 = l2;
        for (; null !== e11 && e11.parent._item !== d2; ) e11 = null === e11.redone ? null : tX(t10, e11.redone);
        if (null !== e11 && e11.parent._item === d2) {
          l2 = e11;
          break;
        }
        l2 = l2.right;
      }
    } else if (l2 = null, e10.right && !i2) {
      for (u2 = e10; null !== u2 && null !== u2.right && (u2.right.redone || W(n2, u2.right.id) || rv(s2.undoStack, u2.right.id) || rv(s2.redoStack, u2.right.id)); ) for (u2 = u2.right; u2.redone; ) u2 = tX(t10, u2.redone);
      if (u2 && null !== u2.right) return null;
    } else u2 = g2._map.get(e10.parentSub) || null;
    let f2 = t$(c2, h2), p2 = tv(h2, f2), w2 = new rO(p2, u2, u2 && u2.lastId, l2, l2 && l2.id, g2, e10.parentSub, e10.content.copy());
    return e10.redone = p2, rI(w2, true), w2.integrate(t10, 0), w2;
  };
  class rO extends ro {
    constructor(t10, e10, r2, n2, i2, s2, l2, o2) {
      super(t10, o2.getLength()), this.origin = r2, this.left = e10, this.right = n2, this.rightOrigin = i2, this.parent = s2, this.parentSub = l2, this.redone = null, this.content = o2, this.info = this.content.isCountable() ? x.BIT2 : 0;
    }
    set marker(t10) {
      (this.info & x.BIT4) > 0 !== t10 && (this.info ^= x.BIT4);
    }
    get marker() {
      return (this.info & x.BIT4) > 0;
    }
    get keep() {
      return (this.info & x.BIT1) > 0;
    }
    set keep(t10) {
      this.keep !== t10 && (this.info ^= x.BIT1);
    }
    get countable() {
      return (this.info & x.BIT2) > 0;
    }
    get deleted() {
      return (this.info & x.BIT3) > 0;
    }
    set deleted(t10) {
      this.deleted !== t10 && (this.info ^= x.BIT3);
    }
    markDeleted() {
      this.info |= x.BIT3;
    }
    getMissing(t10, e10) {
      if (this.origin && this.origin.client !== this.id.client && this.origin.clock >= t$(e10, this.origin.client)) return this.origin.client;
      if (this.rightOrigin && this.rightOrigin.client !== this.id.client && this.rightOrigin.clock >= t$(e10, this.rightOrigin.client)) return this.rightOrigin.client;
      if (this.parent && this.parent.constructor === tI && this.id.client !== this.parent.client && this.parent.clock >= t$(e10, this.parent.client)) return this.parent.client;
      if (this.origin && (this.left = tG(t10, e10, this.origin), this.origin = this.left.lastId), this.rightOrigin && (this.right = tX(t10, this.rightOrigin), this.rightOrigin = this.right.id), this.left && this.left.constructor === rc || this.right && this.right.constructor === rc) this.parent = null;
      else if (this.parent) {
        if (this.parent.constructor === tI) {
          let t11 = tQ(e10, this.parent);
          t11.constructor === rc ? this.parent = null : this.parent = t11.content.type;
        }
      } else this.left && this.left.constructor === rO && (this.parent = this.left.parent, this.parentSub = this.left.parentSub), this.right && this.right.constructor === rO && (this.parent = this.right.parent, this.parentSub = this.right.parentSub);
      return null;
    }
    integrate(t10, e10) {
      if (e10 > 0 && (this.id.clock += e10, this.left = tG(t10, t10.doc.store, tv(this.id.client, this.id.clock - 1)), this.origin = this.left.lastId, this.content = this.content.splice(e10), this.length -= e10), this.parent) {
        if (!this.left && (!this.right || null !== this.right.left) || this.left && this.left.right !== this.right) {
          let e11, r2 = this.left;
          if (null !== r2) e11 = r2.right;
          else if (null !== this.parentSub) for (e11 = this.parent._map.get(this.parentSub) || null; null !== e11 && null !== e11.left; ) e11 = e11.left;
          else e11 = this.parent._start;
          let n2 = /* @__PURE__ */ new Set(), i2 = /* @__PURE__ */ new Set();
          for (; null !== e11 && e11 !== this.right; ) {
            if (i2.add(e11), n2.add(e11), tV(this.origin, e11.origin)) {
              if (e11.id.client < this.id.client) r2 = e11, n2.clear();
              else if (tV(this.rightOrigin, e11.rightOrigin)) break;
            } else if (null !== e11.origin && i2.has(tQ(t10.doc.store, e11.origin))) n2.has(tQ(t10.doc.store, e11.origin)) || (r2 = e11, n2.clear());
            else break;
            e11 = e11.right;
          }
          this.left = r2;
        }
        if (null !== this.left) {
          let t11 = this.left.right;
          this.right = t11, this.left.right = this;
        } else {
          let t11;
          if (null !== this.parentSub) for (t11 = this.parent._map.get(this.parentSub) || null; null !== t11 && null !== t11.left; ) t11 = t11.left;
          else t11 = this.parent._start, this.parent._start = this;
          this.right = t11;
        }
        null !== this.right ? this.right.left = this : null !== this.parentSub && (this.parent._map.set(this.parentSub, this), null !== this.left && this.left.delete(t10)), null === this.parentSub && this.countable && !this.deleted && (this.parent._length += this.length), tK(t10.doc.store, this), this.content.integrate(t10, this), t2(t10, this.parent, this.parentSub), (null !== this.parent._item && this.parent._item.deleted || null !== this.parentSub && null !== this.right) && this.delete(t10);
      } else new rc(this.id, this.length).integrate(t10, 0);
    }
    get next() {
      let t10 = this.right;
      for (; null !== t10 && t10.deleted; ) t10 = t10.right;
      return t10;
    }
    get prev() {
      let t10 = this.left;
      for (; null !== t10 && t10.deleted; ) t10 = t10.left;
      return t10;
    }
    get lastId() {
      return 1 === this.length ? this.id : tv(this.id.client, this.id.clock + this.length - 1);
    }
    mergeWith(t10) {
      if (this.constructor === t10.constructor && tV(t10.origin, this.lastId) && this.right === t10 && tV(this.rightOrigin, t10.rightOrigin) && this.id.client === t10.id.client && this.id.clock + this.length === t10.id.clock && this.deleted === t10.deleted && null === this.redone && null === t10.redone && this.content.constructor === t10.content.constructor && this.content.mergeWith(t10.content)) {
        let e10 = this.parent._searchMarker;
        return e10 && e10.forEach((e11) => {
          e11.p === t10 && (e11.p = this, !this.deleted && this.countable && (e11.index -= this.length));
        }), t10.keep && (this.keep = true), this.right = t10.right, null !== this.right && (this.right.left = this), this.length += t10.length, true;
      }
      return false;
    }
    delete(t10) {
      if (!this.deleted) {
        let e10 = this.parent;
        this.countable && null === this.parentSub && (e10._length -= this.length), this.markDeleted(), $(t10.deleteSet, this.id.client, this.id.clock, this.length), t2(t10, e10, this.parentSub), this.content.delete(t10);
      }
    }
    gc(t10, e10) {
      if (!this.deleted) throw v.unexpectedCase();
      this.content.gc(t10), e10 ? tZ(t10, this, new rc(this.id, this.length)) : this.content = new ra(this.length);
    }
    write(t10, e10) {
      let r2 = e10 > 0 ? tv(this.id.client, this.id.clock + e10 - 1) : this.origin, n2 = this.rightOrigin, i2 = this.parentSub, s2 = this.content.getRef() & x.BITS5 | (null === r2 ? 0 : x.BIT8) | (null === n2 ? 0 : x.BIT7) | (null === i2 ? 0 : x.BIT6);
      if (t10.writeInfo(s2), null !== r2 && t10.writeLeftID(r2), null !== n2 && t10.writeRightID(n2), null === r2 && null === n2) {
        let e11 = this.parent;
        if (void 0 !== e11._item) {
          let r3 = e11._item;
          if (null === r3) {
            let r4 = tT(e11);
            t10.writeParentInfo(true), t10.writeString(r4);
          } else t10.writeParentInfo(false), t10.writeLeftID(r3.id);
        } else e11.constructor === String ? (t10.writeParentInfo(true), t10.writeString(e11)) : e11.constructor === tI ? (t10.writeParentInfo(false), t10.writeLeftID(e11)) : v.unexpectedCase();
        null !== i2 && t10.writeString(i2);
      }
      this.content.write(t10, e10);
    }
  }
  let rT = (t10, e10) => rM[e10 & x.BITS5](t10), rM = [() => {
    v.unexpectedCase();
  }, (t10) => new ra(t10.readLen()), (t10) => {
    let e10 = t10.readLen(), r2 = [];
    for (let n2 = 0; n2 < e10; n2++) {
      let e11 = t10.readString();
      "undefined" === e11 ? r2.push(void 0) : r2.push(JSON.parse(e11));
    }
    return new rp(r2);
  }, (t10) => new rh(t10.readBuf()), (t10) => new rm(t10.readString()), (t10) => new rg(t10.readJSON()), (t10) => new rf(t10.readKey(), t10.readJSON()), (t10) => new rU(r_[t10.readTypeRef()](t10)), (t10) => {
    let e10 = t10.readLen(), r2 = [];
    for (let n2 = 0; n2 < e10; n2++) r2.push(t10.readAny());
    return new rw(r2);
  }, (t10) => new ru(rd(t10.readString(), t10.readAny())), () => {
    v.unexpectedCase();
  }];
  class rL extends ro {
    get deleted() {
      return true;
    }
    delete() {
    }
    mergeWith(t10) {
      return this.constructor === t10.constructor && (this.length += t10.length, true);
    }
    integrate(t10, e10) {
      v.unexpectedCase();
    }
    write(t10, e10) {
      t10.writeInfo(10), E.writeVarUint(t10.restEncoder, this.length - e10);
    }
    getMissing(t10, e10) {
      return null;
    }
  }
  let rR = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : void 0 !== r.g ? r.g : {}, rN = "__ $YJS$ __";
  true === rR[rN] && console.error("Yjs was already imported. This breaks constructor checks and will lead to issues! - https://github.com/yjs/yjs/issues/438"), rR[rN] = true, e.O3 = eH, e.v1 = rf, e.DU = rm, e.cM = rU, e.JA = tt, e.q7 = rO, e.T5 = eK, e.i1 = tL, e.QQ = tR, e.Fm = tP, e.EY = rt, e.ad = er, e.WF = rn, e.Sr = rr, e.BK = rs, e.ZQ = rl, e.QE = (t10, e10, r2) => tp(t10, e10, r2, tr), e.Qs = tp, e.uG = (t10, e10) => t10 === e10 || null !== t10 && null !== e10 && t10.tname === e10.tname && tV(t10.item, e10.item) && tV(t10.type, e10.type) && t10.assoc === e10.assoc, e.ME = (t10) => eu(t10, O.id, tr, tc), e.IT = (t10, e10, r2 = true) => {
    let n2 = e10.store, i2 = t10.item, s2 = t10.type, l2 = t10.tname, o2 = t10.assoc, c2 = null, h2 = 0;
    if (null !== i2) {
      if (t$(n2, i2.client) <= i2.clock) return null;
      let t11 = r2 ? rA(n2, i2) : { item: tQ(n2, i2), diff: 0 }, e11 = t11.item;
      if (!(e11 instanceof rO)) return null;
      if (null === (c2 = e11.parent)._item || !c2._item.deleted) {
        h2 = e11.deleted || !e11.countable ? 0 : t11.diff + (o2 >= 0 ? 0 : 1);
        let r3 = e11.left;
        for (; null !== r3; ) !r3.deleted && r3.countable && (h2 += r3.length), r3 = r3.left;
      }
    } else {
      if (null !== l2) c2 = e10.get(l2);
      else if (null !== s2) {
        if (t$(n2, s2.client) <= s2.clock) return null;
        let { item: t11 } = r2 ? rA(n2, s2) : { item: tQ(n2, s2) };
        if (!(t11 instanceof rO) || !(t11.content instanceof rU)) return null;
        c2 = t11.content.type;
      } else throw v.unexpectedCase();
      h2 = o2 >= 0 ? c2._length : 0;
    }
    return tB(c2, h2, t10.assoc);
  }, e.cU = K, e.eg = tv, e.sH = (t10) => new tR(null == t10.type ? null : tv(t10.type.client, t10.type.clock), t10.tname ?? null, null == t10.item ? null : tv(t10.item.client, t10.item.clock), null == t10.assoc ? 0 : t10.assoc), e.SF = (t10, e10, r2 = 0) => {
    let n2 = t10._start;
    if (r2 < 0) {
      if (0 === e10) return tJ(t10, null, r2);
      e10--;
    }
    for (; null !== n2; ) {
      if (!n2.deleted && n2.countable) {
        if (n2.length > e10) return tJ(t10, tv(n2.id.client, n2.id.clock + e10), r2);
        e10 -= n2.length;
      }
      if (null === n2.right && r2 < 0) return tJ(t10, n2.lastId, r2);
      n2 = n2.right;
    }
    return tJ(t10, null, r2);
  }, e.$p = tj, e.PR = (t10, e10) => tm(t10, e10, new tl()), e.FX = (t10) => tS(t10, new ts()), e.A$ = tY, e.xC = tT, e.X = W, e.Mp = tM, e.O_ = j, e.P9 = (t10) => tj(Y(t10.store), tH(t10.store)), e.hL = t4, e.br = (t10, e10) => {
    let r2 = [], n2 = t10._start;
    for (; null !== n2; ) {
      if (n2.countable && tF(n2, e10)) {
        let t11 = n2.content.getContent();
        for (let e11 = 0; e11 < t11.length; e11++) r2.push(t11[e11]);
      }
      n2 = n2.right;
    }
    return r2;
  };
} }]);
