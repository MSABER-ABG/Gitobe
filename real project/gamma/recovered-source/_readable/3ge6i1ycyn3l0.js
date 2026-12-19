;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "ca33e8f0-d2cc-2c53-e6fd-e436aacff283");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 551165, 936830, 328285, 939255, 878430, 505517, (e) => {
  "use strict";
  var t, i = ((t = {}).loading = "loading", t.fetchMore = "fetchMore", t.ready = "ready", t.error = "error", t);
  function n(e10) {
    return ["loading", "fetchMore"].includes(e10);
  }
  e.s(["L", 0, i, "D", 0, n], 936830);
  var r = /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/;
  function s(e10, { baseDelayMs: t2, maxDelayMs: i2, minDelayMs: n2 = 250 }) {
    let r2 = Math.min(i2, t2 * 2 ** Math.max(0, e10 - 1));
    return r2 <= n2 ? n2 : n2 + Math.floor(Math.random() * (r2 - n2));
  }
  class a {
    constructor(e10) {
      this.listeners = /* @__PURE__ */ new Set(), this._subscriptions = [], this.lastSeenDepValues = [], this.getDepVals = () => {
        let e11 = this.options.deps.length, t2 = Array(e11), i2 = Array(e11);
        for (let n2 = 0; n2 < e11; n2++) {
          let e12 = this.options.deps[n2];
          t2[n2] = e12.prevState, i2[n2] = e12.state;
        }
        return this.lastSeenDepValues = i2, { prevDepVals: t2, currDepVals: i2, prevVal: this.prevState ?? void 0 };
      }, this.recompute = () => {
        var e11, t2;
        this.prevState = this.state;
        let i2 = this.getDepVals();
        this.state = this.options.fn(i2), null == (t2 = (e11 = this.options).onUpdate) || t2.call(e11);
      }, this.checkIfRecalculationNeededDeeply = () => {
        for (let e12 of this.options.deps) e12 instanceof a && e12.checkIfRecalculationNeededDeeply();
        let e11 = false, t2 = this.lastSeenDepValues, { currDepVals: i2 } = this.getDepVals();
        for (let n2 = 0; n2 < i2.length; n2++) if (i2[n2] !== t2[n2]) {
          e11 = true;
          break;
        }
        e11 && this.recompute();
      }, this.mount = () => (this.registerOnGraph(), this.checkIfRecalculationNeededDeeply(), () => {
        for (let e11 of (this.unregisterFromGraph(), this._subscriptions)) e11();
      }), this.subscribe = (e11) => {
        var t2, i2;
        this.listeners.add(e11);
        let n2 = null == (i2 = (t2 = this.options).onSubscribe) ? void 0 : i2.call(t2, e11, this);
        return () => {
          this.listeners.delete(e11), null == n2 || n2();
        };
      }, this.options = e10, this.state = e10.fn({ prevDepVals: void 0, prevVal: void 0, currDepVals: this.getDepVals().currDepVals });
    }
    registerOnGraph(e10 = this.options.deps) {
      for (let t2 of e10) if (t2 instanceof a) t2.registerOnGraph(), this.registerOnGraph(t2.options.deps);
      else if (t2 instanceof f) {
        let e11 = o.get(t2);
        e11 || (e11 = /* @__PURE__ */ new Set(), o.set(t2, e11)), e11.add(this);
        let i2 = l.get(this);
        i2 || (i2 = /* @__PURE__ */ new Set(), l.set(this, i2)), i2.add(t2);
      }
    }
    unregisterFromGraph(e10 = this.options.deps) {
      for (let t2 of e10) if (t2 instanceof a) this.unregisterFromGraph(t2.options.deps);
      else if (t2 instanceof f) {
        let e11 = o.get(t2);
        e11 && e11.delete(this);
        let i2 = l.get(this);
        i2 && i2.delete(t2);
      }
    }
  }
  let o = /* @__PURE__ */ new WeakMap(), l = /* @__PURE__ */ new WeakMap(), c = { current: [] }, h = false, d = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Map();
  class f {
    constructor(e10, t2) {
      this.listeners = /* @__PURE__ */ new Set(), this.subscribe = (e11) => {
        var t3, i2;
        this.listeners.add(e11);
        let n2 = null == (i2 = null == (t3 = this.options) ? void 0 : t3.onSubscribe) ? void 0 : i2.call(t3, e11, this);
        return () => {
          this.listeners.delete(e11), null == n2 || n2();
        };
      }, this.prevState = e10, this.state = e10, this.options = t2;
    }
    setState(e10) {
      var t2, i2, n2;
      (this.prevState = this.state, null == (t2 = this.options) ? void 0 : t2.updateFn) ? this.state = this.options.updateFn(this.prevState)(e10) : "function" == typeof e10 ? this.state = e10(this.prevState) : this.state = e10, null == (n2 = null == (i2 = this.options) ? void 0 : i2.onUpdate) || n2.call(i2), (function(e11) {
        if (d.add(e11), !h) try {
          for (h = true; d.size > 0; ) {
            let e12 = Array.from(d);
            for (let t3 of (d.clear(), e12)) {
              let e13 = u.get(t3) ?? t3.prevState;
              t3.prevState = e13, (function(e14) {
                let t4 = { prevVal: e14.prevState, currentVal: e14.state };
                for (let i3 of e14.listeners) i3(t4);
              })(t3);
            }
            for (let t3 of e12) {
              let e13 = o.get(t3);
              e13 && (c.current.push(t3), (function e14(t4) {
                for (let i3 of Array.from(t4).sort((e15, t5) => e15 instanceof a && e15.options.deps.includes(t5) ? 1 : t5 instanceof a && t5.options.deps.includes(e15) ? -1 : 0)) {
                  if (c.current.includes(i3)) continue;
                  c.current.push(i3), i3.recompute();
                  let t5 = l.get(i3);
                  if (t5) for (let i4 of t5) {
                    let t6 = o.get(i4);
                    t6 && e14(t6);
                  }
                }
              })(e13));
            }
            for (let t3 of e12) {
              let e13 = o.get(t3);
              if (e13) for (let t4 of e13) !(function(e14) {
                let t5 = { prevVal: e14.prevState, currentVal: e14.state };
                for (let i3 of e14.listeners) i3(t5);
              })(t4);
            }
          }
        } finally {
          h = false, c.current = [], u.clear();
        }
      })(this);
    }
  }
  var p = "new-message", g = [p], m = class {
    socket;
    channels;
    params;
    inbox;
    constructor(e10) {
      this.socket = e10, this.channels = {}, this.params = {}, this.inbox = new f({});
    }
    join(e10) {
      let t2 = e10.socketChannelTopic, i2 = e10.referenceId, n2 = e10.defaultOptions;
      this.socket.isConnected() || this.socket.connect(), this.params[t2] || (this.params[t2] = {});
      let r2 = this.params[t2][i2], s2 = !r2 || JSON.stringify(r2) !== JSON.stringify(n2);
      if (s2 && (this.params[t2] = { ...this.params[t2], [i2]: n2 }), !this.channels[t2] || s2) {
        let e11 = this.socket.channel(t2, this.params[t2]);
        for (let t3 of g) e11.on(t3, (e12) => this.setInbox(e12));
        this.channels[t2] = e11;
      }
      let a2 = this.channels[t2];
      return ["closed", "errored"].includes(a2.state) && a2.join(), this.inbox.subscribe(() => {
        let t3 = this.inbox.state[i2];
        t3 && e10.handleSocketEvent(t3);
      });
    }
    leave(e10) {
      e10.unsubscribeFromSocketEvents?.();
      let t2 = e10.socketChannelTopic, i2 = e10.referenceId, n2 = { ...this.params }, r2 = n2[t2] || {};
      r2[i2] && delete r2[i2];
      let s2 = { ...this.channels }, a2 = s2[t2];
      if (a2 && 0 === Object.keys(r2).length) {
        for (let e11 of g) a2.off(e11);
        a2.leave(), delete s2[t2];
      }
      this.params = n2, this.channels = s2;
    }
    setInbox(e10) {
      let { attn: t2, ...i2 } = e10;
      this.inbox.setState(() => t2.reduce((e11, t3) => ({ ...e11, [t3]: i2 }), {}));
    }
  };
  function y(e10) {
    let { inserted_at_date_range: t2, ...i2 } = e10;
    if (!t2) return i2;
    let n2 = {}, r2 = t2.inclusive ?? false;
    return t2.start && (n2[r2 ? "inserted_at.gte" : "inserted_at.gt"] = t2.start), t2.end && (n2[r2 ? "inserted_at.lte" : "inserted_at.lt"] = t2.end), { ...i2, ...n2 };
  }
  function b(e10) {
    return "object" == typeof e10?.trigger_data ? JSON.stringify(e10.trigger_data) : "string" == typeof e10?.trigger_data ? e10.trigger_data : void 0;
  }
  var v = { shouldSetPage: true, shouldAppend: false }, x = { items: [], metadata: { total_count: 0, unread_count: 0, unseen_count: 0 }, pageInfo: { before: null, after: null, page_size: 50 }, loading: false, networkStatus: i.ready, setResult: () => {
  }, setMetadata: () => {
  }, setNetworkStatus: () => {
  }, resetStore: () => {
  }, setItemAttrs: () => {
  } }, k = class {
    store;
    constructor(e10) {
      this.store = e10;
    }
    getState() {
      return this.store.state;
    }
    setState(e10) {
      this.store.setState("function" == typeof e10 ? e10 : () => e10);
    }
    getInitialState() {
      return x;
    }
    subscribe(e10) {
      return this.store.subscribe((t2) => e10(t2.currentVal));
    }
  }, w = e.i(653032), j = { archived: "exclude", mode: "compact" }, S = class {
    knock;
    feedId;
    defaultOptions;
    referenceId;
    unsubscribeFromSocketEvents = void 0;
    socketManager;
    userFeedId;
    broadcaster;
    broadcastChannel;
    hasSubscribedToRealTimeUpdates = false;
    store;
    constructor(e10, t2, n2, s2) {
      let a2;
      this.knock = e10, this.feedId = t2, t2 && r.test(t2) || this.knock.log("[Feed] Invalid or missing feedId provided to the Feed constructor. The feed should be a UUID of an in-app feed channel (`in_app_feed`) found in the Knock dashboard. Please provide a valid feedId to the Feed constructor.", true), this.feedId = t2, this.userFeedId = this.buildUserFeedId(), this.referenceId = "client_" + ((e11 = 21) => {
        let t3 = "", i2 = 0 | e11;
        for (; i2-- > 0; ) t3 += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict"[64 * Math.random() | 0];
        return t3;
      })(), this.socketManager = s2, this.store = new k(((a2 = new f(x)).setState((e11) => ({ ...e11, networkStatus: i.ready, loading: false, setNetworkStatus: (e12) => a2.setState((t3) => ({ ...t3, networkStatus: e12, loading: e12 === i.loading })), setResult: ({ entries: e12, meta: t3, page_info: n3 }, r2 = v) => a2.setState((s3) => {
        let a3, o2 = r2.shouldAppend ? (a3 = {}, s3.items.concat(e12).reduce((e13, t4) => a3[t4.id] ? e13 : (a3[t4.id] = true, [...e13, t4]), [])).sort((e13, t4) => new Date(t4.inserted_at).getTime() - new Date(e13.inserted_at).getTime()) : e12;
        return { ...s3, items: o2, metadata: t3, pageInfo: r2.shouldSetPage ? n3 : s3.pageInfo, loading: false, networkStatus: i.ready };
      }), setMetadata: (e12) => a2.setState((t3) => ({ ...t3, metadata: e12 })), resetStore: (e12 = x.metadata) => a2.setState(() => ({ ...x, setResult: a2.state.setResult, setMetadata: a2.state.setMetadata, setNetworkStatus: a2.state.setNetworkStatus, resetStore: a2.state.resetStore, setItemAttrs: a2.state.setItemAttrs, metadata: e12 })), setItemAttrs: (e12, t3) => {
        let i2 = e12.reduce((e13, i3) => ({ ...e13, [i3]: t3 }), {});
        return a2.setState((e13) => {
          let t4 = e13.items.map((e14) => i2[e14.id] ? { ...e14, ...i2[e14.id] } : e14);
          return { ...e13, items: t4 };
        });
      } })), a2)), this.broadcaster = new w.default({ wildcard: true, delimiter: "." }), this.defaultOptions = { ...j, ...y(n2) }, this.knock.log(`[Feed] Initialized a feed on channel ${t2}`), this.initializeRealtimeConnection(), this.setupBroadcastChannel();
    }
    reinitialize(e10) {
      this.socketManager = e10, this.userFeedId = this.buildUserFeedId(), this.initializeRealtimeConnection(), this.setupBroadcastChannel();
    }
    teardown() {
      this.knock.log("[Feed] Tearing down feed instance"), this.socketManager?.leave(this), this.broadcastChannel && this.broadcastChannel.close();
    }
    dispose() {
      this.knock.log("[Feed] Disposing of feed instance"), this.teardown(), this.broadcaster.removeAllListeners(), this.knock.feeds.removeInstance(this);
    }
    listenForUpdates() {
      (this.knock.log("[Feed] Connecting to real-time service"), this.hasSubscribedToRealTimeUpdates = true, this.knock.isAuthenticated()) ? this.unsubscribeFromSocketEvents = this.socketManager?.join(this) : this.knock.log("[Feed] User is not authenticated, skipping listening for updates");
    }
    on(e10, t2) {
      this.broadcaster.on(e10, t2);
    }
    off(e10, t2) {
      this.broadcaster.off(e10, t2);
    }
    getState() {
      return this.store.getState();
    }
    canMutate(e10) {
      return !!this.knock.isAuthenticated() || (this.knock.log(`[Feed] User is not authenticated, skipping ${e10}`), false);
    }
    async markAsSeen(e10) {
      if (!this.canMutate("markAsSeen")) return;
      let t2 = (/* @__PURE__ */ new Date()).toISOString();
      return this.optimisticallyPerformStatusUpdate(e10, "seen", { seen_at: t2 }, "unseen_count"), this.makeStatusUpdate(e10, "seen");
    }
    async markAllAsSeen() {
      if (!this.canMutate("markAllAsSeen")) return;
      let { metadata: e10, items: t2, ...i2 } = this.store.getState();
      if ("unseen" === this.defaultOptions.status) i2.resetStore({ ...e10, total_count: 0, unseen_count: 0 });
      else {
        i2.setMetadata({ ...e10, unseen_count: 0 });
        let n3 = { seen_at: (/* @__PURE__ */ new Date()).toISOString() }, r2 = t2.map((e11) => e11.id);
        i2.setItemAttrs(r2, n3);
      }
      let n2 = await this.makeBulkStatusUpdate("seen");
      return this.emitEvent("all_seen", t2), n2;
    }
    async markAsUnseen(e10) {
      if (this.canMutate("markAsUnseen")) return this.optimisticallyPerformStatusUpdate(e10, "unseen", { seen_at: null }, "unseen_count"), this.makeStatusUpdate(e10, "unseen");
    }
    async markAsRead(e10) {
      if (!this.canMutate("markAsRead")) return;
      let t2 = (/* @__PURE__ */ new Date()).toISOString();
      return this.optimisticallyPerformStatusUpdate(e10, "read", { read_at: t2 }, "unread_count"), this.makeStatusUpdate(e10, "read");
    }
    async markAllAsRead() {
      if (!this.canMutate("markAllAsRead")) return;
      let { metadata: e10, items: t2, ...i2 } = this.store.getState();
      if ("unread" === this.defaultOptions.status) i2.resetStore({ ...e10, total_count: 0, unread_count: 0 });
      else {
        i2.setMetadata({ ...e10, unread_count: 0 });
        let n3 = { read_at: (/* @__PURE__ */ new Date()).toISOString() }, r2 = t2.map((e11) => e11.id);
        i2.setItemAttrs(r2, n3);
      }
      let n2 = await this.makeBulkStatusUpdate("read");
      return this.emitEvent("all_read", t2), n2;
    }
    async markAsUnread(e10) {
      if (this.canMutate("markAsUnread")) return this.optimisticallyPerformStatusUpdate(e10, "unread", { read_at: null }, "unread_count"), this.makeStatusUpdate(e10, "unread");
    }
    async markAsInteracted(e10, t2) {
      if (!this.canMutate("markAsInteracted")) return;
      let i2 = (/* @__PURE__ */ new Date()).toISOString();
      return this.optimisticallyPerformStatusUpdate(e10, "interacted", { read_at: i2, interacted_at: i2 }, "unread_count"), this.makeStatusUpdate(e10, "interacted", t2);
    }
    async markAsArchived(e10) {
      if (!this.canMutate("markAsArchived")) return;
      let t2 = this.store.getState(), i2 = "exclude" === this.defaultOptions.archived, n2 = Array.isArray(e10) ? e10 : [e10], r2 = n2.map((e11) => e11.id);
      if (i2) {
        let e11 = n2.filter((e12) => !e12.seen_at).length, i3 = n2.filter((e12) => !e12.read_at).length, s2 = { ...t2.metadata, total_count: Math.max(0, t2.metadata.total_count - n2.length), unseen_count: Math.max(0, t2.metadata.unseen_count - e11), unread_count: Math.max(0, t2.metadata.unread_count - i3) }, a2 = t2.items.filter((e12) => !r2.includes(e12.id));
        t2.setResult({ entries: a2, meta: s2, page_info: t2.pageInfo });
      } else t2.setItemAttrs(r2, { archived_at: (/* @__PURE__ */ new Date()).toISOString() });
      return this.makeStatusUpdate(e10, "archived");
    }
    async markAllAsArchived() {
      if (!this.canMutate("markAllAsArchived")) return;
      let { items: e10, ...t2 } = this.store.getState();
      if ("exclude" === this.defaultOptions.archived) t2.resetStore();
      else {
        let i3 = e10.map((e11) => e11.id);
        t2.setItemAttrs(i3, { archived_at: (/* @__PURE__ */ new Date()).toISOString() });
      }
      let i2 = await this.makeBulkStatusUpdate("archive");
      return this.emitEvent("all_archived", e10), i2;
    }
    async markAllReadAsArchived() {
      if (!this.canMutate("markAllReadAsArchived")) return;
      let { items: e10, ...t2 } = this.store.getState(), i2 = e10.filter((e11) => null === e11.read_at).map((e11) => e11.id);
      if (t2.setItemAttrs(i2, { archived_at: (/* @__PURE__ */ new Date()).toISOString() }), "exclude" === this.defaultOptions.archived) {
        let n2 = e10.filter((e11) => !i2.includes(e11.id)), r2 = { ...t2.metadata, total_count: n2.length, unread_count: 0 };
        t2.setResult({ entries: n2, meta: r2, page_info: t2.pageInfo });
      }
      return await this.makeBulkStatusUpdate("archive");
    }
    async markAsUnarchived(e10) {
      if (!this.canMutate("markAsUnarchived")) return;
      let t2 = this.store.getState(), i2 = Array.isArray(e10) ? e10 : [e10], n2 = i2.map((e11) => e11.id);
      if ("only" === this.defaultOptions.archived) {
        let e11 = i2.filter((e12) => !e12.seen_at).length, r2 = i2.filter((e12) => !e12.read_at).length, s2 = { ...t2.metadata, total_count: Math.max(0, t2.metadata.total_count - i2.length), unseen_count: Math.max(0, t2.metadata.unseen_count - e11), unread_count: Math.max(0, t2.metadata.unread_count - r2) }, a2 = t2.items.filter((e12) => !n2.includes(e12.id));
        t2.setResult({ entries: a2, meta: s2, page_info: t2.pageInfo });
      } else this.optimisticallyPerformStatusUpdate(e10, "unarchived", { archived_at: null });
      return this.makeStatusUpdate(e10, "unarchived");
    }
    async fetch(e10 = {}) {
      let { networkStatus: t2, ...r2 } = this.store.getState();
      if (!this.knock.isAuthenticated()) return void this.knock.log("[Feed] User is not authenticated, skipping fetch");
      if (n(t2)) return void this.knock.log("[Feed] Request is in flight, skipping fetch");
      r2.setNetworkStatus(e10.__loadingType ?? i.loading);
      let s2 = b({ ...this.defaultOptions, ...e10 }), a2 = { ...this.defaultOptions, ...y(e10), trigger_data: s2, __loadingType: void 0, __fetchSource: void 0, __experimentalCrossBrowserUpdates: void 0 }, o2 = await this.knock.client().makeRequest({ method: "GET", url: `/v1/users/${this.knock.userId}/feeds/${this.feedId}`, params: a2 });
      if ("error" === o2.statusCode || !o2.body) return r2.setNetworkStatus(i.error), { status: o2.statusCode, data: o2.error || o2.body };
      let l2 = { entries: o2.body.entries, meta: o2.body.meta, page_info: o2.body.page_info };
      e10.before ? r2.setResult(l2, { shouldSetPage: false, shouldAppend: true }) : e10.after ? r2.setResult(l2, { shouldSetPage: true, shouldAppend: true }) : r2.setResult(l2), this.broadcast("messages.new", l2);
      let c2 = "socket" === e10.__fetchSource ? "items.received.realtime" : "items.received.page", h2 = { items: l2.entries, metadata: l2.meta, event: c2 };
      return this.broadcast(h2.event, h2), { data: l2, status: o2.statusCode };
    }
    async fetchNextPage(e10 = {}) {
      if (!this.canMutate("fetchNextPage")) return;
      let { pageInfo: t2 } = this.store.getState();
      t2.after && this.fetch({ ...e10, after: t2.after, __loadingType: i.fetchMore });
    }
    get socketChannelTopic() {
      return `feeds:${this.userFeedId}`;
    }
    broadcast(e10, t2) {
      this.broadcaster.emit(e10, t2);
    }
    async onNewMessageReceived({ data: e10 }) {
      this.knock.log("[Feed] Received new real-time message");
      let { items: t2, ...i2 } = this.store.getState(), n2 = t2[0], r2 = e10[this.referenceId]?.metadata;
      r2 && i2.setMetadata(r2), this.fetch({ before: n2?.__cursor, __fetchSource: "socket" });
    }
    buildUserFeedId() {
      return `${this.feedId}:${this.knock.userId}`;
    }
    optimisticallyPerformStatusUpdate(e10, t2, i2, n2) {
      let r2 = this.store.getState(), s2 = Array.isArray(e10) ? e10 : [e10], a2 = s2.map((e11) => e11.id);
      if (n2) {
        let { metadata: e11 } = r2, i3 = s2.filter((e12) => {
          switch (t2) {
            case "seen":
              return null === e12.seen_at;
            case "unseen":
              return null !== e12.seen_at;
            case "read":
            case "interacted":
              return null === e12.read_at;
            case "unread":
              return null !== e12.read_at;
            default:
              return true;
          }
        }), a3 = t2.startsWith("un") ? i3.length : -i3.length;
        r2.setMetadata({ ...e11, [n2]: Math.max(0, e11[n2] + a3) });
      }
      r2.setItemAttrs(a2, i2);
    }
    async makeStatusUpdate(e10, t2, i2) {
      let n2 = Array.isArray(e10) ? e10 : [e10], r2 = n2.map((e11) => e11.id), s2 = await this.knock.messages.batchUpdateStatuses(r2, t2, { metadata: i2 });
      return this.emitEvent(t2, n2), s2;
    }
    async makeBulkStatusUpdate(e10) {
      let t2 = { user_ids: [this.knock.userId], engagement_status: "all" === this.defaultOptions.status ? void 0 : this.defaultOptions.status, archived: this.defaultOptions.archived, has_tenant: this.defaultOptions.has_tenant, tenants: this.defaultOptions.tenant ? [this.defaultOptions.tenant] : void 0, trigger_data: b(this.defaultOptions) };
      return await this.knock.messages.bulkUpdateAllStatusesInChannel({ channelId: this.feedId, status: e10, options: t2 });
    }
    setupBroadcastChannel() {
      this.broadcastChannel = "u" > typeof self && "BroadcastChannel" in self ? new BroadcastChannel(`knock:feed:${this.userFeedId}`) : null, this.broadcastChannel && true === this.defaultOptions.__experimentalCrossBrowserUpdates && (this.broadcastChannel.onmessage = (e10) => {
        switch (e10.data.type) {
          case "items:archived":
          case "items:unarchived":
          case "items:seen":
          case "items:unseen":
          case "items:read":
          case "items:unread":
          case "items:all_read":
          case "items:all_seen":
          case "items:all_archived":
            return this.fetch();
          default:
            return null;
        }
      });
    }
    broadcastOverChannel(e10, t2) {
      if (this.broadcastChannel) try {
        let i2 = JSON.parse(JSON.stringify(t2));
        this.broadcastChannel.postMessage({ type: e10, payload: i2 });
      } catch (t3) {
        console.warn(`Could not broadcast ${e10}, got error: ${t3}`);
      }
    }
    initializeRealtimeConnection() {
      this.socketManager && this.hasSubscribedToRealTimeUpdates && this.knock.isAuthenticated() && (this.unsubscribeFromSocketEvents = this.socketManager?.join(this));
    }
    async handleSocketEvent(e10) {
      e10.event === p ? this.onNewMessageReceived(e10) : e10.event;
    }
    emitEvent(e10, t2) {
      this.broadcaster.emit(`items.${e10}`, { items: t2 }), this.broadcaster.emit(`items:${e10}`, { items: t2 }), this.broadcastOverChannel(`items:${e10}`, { items: t2 });
    }
  }, C = class {
    instance;
    feedInstances = [];
    socketManager;
    constructor(e10) {
      this.instance = e10;
    }
    initialize(e10, t2 = {}) {
      this.initSocketManager();
      let i2 = new S(this.instance, e10, t2, this.socketManager);
      return this.feedInstances.push(i2), i2;
    }
    removeInstance(e10) {
      this.feedInstances = this.feedInstances.filter((t2) => t2 !== e10);
    }
    hasInstances() {
      return this.feedInstances.length > 0;
    }
    teardownInstances() {
      for (let e10 of this.feedInstances) e10.teardown();
    }
    reinitializeInstances() {
      for (let e10 of this.feedInstances) this.socketManager?.leave(e10);
      for (let e10 of (this.socketManager = void 0, this.initSocketManager(), this.feedInstances)) e10.reinitialize(this.socketManager);
    }
    initSocketManager() {
      let e10 = this.instance.client().socket;
      e10 && !this.socketManager && (this.socketManager = new m(e10));
    }
  }, _ = "$tenants";
  e.s(["f", 0, _], 328285);
  var T = (e10) => `status=${e10.status}, resolved=${e10.resolved}`, O = (e10) => `loc=${e10.location}`, I = (e10 = {}) => [e10.key && `key=${e10.key}`, e10.type && `type=${e10.type}`].filter((e11) => e11).join(", "), E = (e10) => e10.reduce((e11, t2) => ({ ...e11, [t2.key]: t2 }), {}), A = "default", R = "$default", D = (e10 = []) => {
    let t2 = /* @__PURE__ */ new Date();
    return { __typename: "GuideGroup", key: R, display_sequence: [...e10].sort((e11, t3) => new Date(e11.inserted_at).getTime() - new Date(t3.inserted_at).getTime()).map((e11) => e11.key), display_interval: null, inserted_at: t2.toISOString(), updated_at: t2.toISOString() };
  }, P = (e10) => e10.find((e11) => "default" === e11.key || e11.key === R), L = (e10) => {
    if (e10.debug?.ignoreDisplayInterval) return false;
    let t2 = P(e10.guideGroups), i2 = e10.guideGroupDisplayLogs[A];
    return !!t2 && !!t2.display_interval && !!i2 && N(i2, t2.display_interval);
  }, N = (e10, t2) => {
    let i2 = new Date(e10);
    if (isNaN(i2.getTime())) return false;
    let n2 = i2.getTime() + 1e3 * t2;
    return (/* @__PURE__ */ new Date()).getTime() <= n2;
  }, M = (e10) => {
    try {
      return new URL(e10);
    } catch {
      return;
    }
  }, G = (e10, t2) => "pathname" === t2.variable && ("equal_to" === t2.operator ? (t2.argument.startsWith("/") ? t2.argument : `/${t2.argument}`) === e10.pathname : "contains" === t2.operator && e10.pathname.includes(t2.argument)), $ = (e10, t2) => {
    let i2 = !!t2.every((e11) => "block" === e11.directive) || void 0;
    return t2.reduce((t3, i3) => {
      if (false === t3) return false;
      switch (i3.directive) {
        case "allow":
          return !!(true === t3 || G(e10, i3)) || void 0;
        case "block":
          return !G(e10, i3) && t3;
      }
    }, i2);
  }, z = (e10, t2) => {
    let i2 = !!t2.every((e11) => "block" === e11.directive) || void 0;
    return t2.reduce((t3, i3) => {
      if (false === t3) return false;
      switch (i3.directive) {
        case "allow":
          return !!(true === t3 || i3.pattern.test(e10)) || void 0;
        case "block":
          return !i3.pattern.test(e10) && t3;
      }
    }, i2);
  }, U = () => {
    let e10 = { isVisible: false };
    if (typeof window > "u" || !window.location) return e10;
    let t2 = new URLSearchParams(window.location.search), i2 = t2.get("knock_guide_toolbar"), n2 = t2.get("focused_guide_key");
    if (null === i2) return e10;
    let r2 = { isVisible: "true" === i2 };
    return n2 && (r2.focusedGuideKeys = { [n2]: true }), r2;
  };
  e.s(["s", 0, A, "w", 0, E, "o", 0, L, "Q", 0, P, "t", 0, I, "p", 0, T, "B", 0, O, "J", 0, U, "k", 0, D, "H", 0, M, "N", 0, z, "i", 0, $], 939255);
  var F = class extends Map {
    metadata;
    constructor() {
      super();
    }
  }, X = class {
    type = 3;
    name = "";
    prefix = "";
    value = "";
    suffix = "";
    modifier = 3;
    constructor(e10, t2, i2, n2, r2, s2) {
      this.type = e10, this.name = t2, this.prefix = i2, this.value = n2, this.suffix = r2, this.modifier = s2;
    }
    hasCustomName() {
      return "" !== this.name && "number" != typeof this.name;
    }
  }, W = /[$_\p{ID_Start}]/u, H = /[$_\u200C\u200D\p{ID_Continue}]/u;
  function B(e10, t2 = false) {
    let i2 = [], n2 = 0;
    for (; n2 < e10.length; ) {
      let s2 = e10[n2], a2 = function(r3) {
        if (!t2) throw TypeError(r3);
        i2.push({ type: "INVALID_CHAR", index: n2, value: e10[n2++] });
      };
      if ("*" === s2) {
        i2.push({ type: "ASTERISK", index: n2, value: e10[n2++] });
        continue;
      }
      if ("+" === s2 || "?" === s2) {
        i2.push({ type: "OTHER_MODIFIER", index: n2, value: e10[n2++] });
        continue;
      }
      if ("\\" === s2) {
        i2.push({ type: "ESCAPED_CHAR", index: n2++, value: e10[n2++] });
        continue;
      }
      if ("{" === s2) {
        i2.push({ type: "OPEN", index: n2, value: e10[n2++] });
        continue;
      }
      if ("}" === s2) {
        i2.push({ type: "CLOSE", index: n2, value: e10[n2++] });
        continue;
      }
      if (":" === s2) {
        let t3 = "", r3 = n2 + 1;
        for (; r3 < e10.length; ) {
          let i3 = e10.substr(r3, 1);
          if (r3 === n2 + 1 && W.test(i3) || r3 !== n2 + 1 && H.test(i3)) {
            t3 += e10[r3++];
            continue;
          }
          break;
        }
        if (!t3) {
          a2(`Missing parameter name at ${n2}`);
          continue;
        }
        i2.push({ type: "NAME", index: n2, value: t3 }), n2 = r3;
        continue;
      }
      if ("(" === s2) {
        let t3 = 1, s3 = "", o2 = n2 + 1, l2 = false;
        if ("?" === e10[o2]) {
          a2(`Pattern cannot start with "?" at ${o2}`);
          continue;
        }
        for (; o2 < e10.length; ) {
          var r2;
          if (r2 = e10[o2], !/^[\x00-\x7F]*$/.test(r2)) {
            a2(`Invalid character '${e10[o2]}' at ${o2}.`), l2 = true;
            break;
          }
          if ("\\" === e10[o2]) {
            s3 += e10[o2++] + e10[o2++];
            continue;
          }
          if (")" === e10[o2]) {
            if (0 == --t3) {
              o2++;
              break;
            }
          } else if ("(" === e10[o2] && (t3++, "?" !== e10[o2 + 1])) {
            a2(`Capturing groups are not allowed at ${o2}`), l2 = true;
            break;
          }
          s3 += e10[o2++];
        }
        if (l2) continue;
        if (t3) {
          a2(`Unbalanced pattern at ${n2}`);
          continue;
        }
        if (!s3) {
          a2(`Missing pattern at ${n2}`);
          continue;
        }
        i2.push({ type: "REGEX", index: n2, value: s3 }), n2 = o2;
        continue;
      }
      i2.push({ type: "CHAR", index: n2, value: e10[n2++] });
    }
    return i2.push({ type: "END", index: n2, value: "" }), i2;
  }
  function q(e10, t2 = {}) {
    let i2 = B(e10);
    t2.delimiter ??= "/#?", t2.prefixes ??= "./";
    let n2 = `[^${K(t2.delimiter)}]+?`, r2 = [], s2 = 0, a2 = 0, o2 = /* @__PURE__ */ new Set(), l2 = (e11) => {
      if (a2 < i2.length && i2[a2].type === e11) return i2[a2++].value;
    }, c2 = () => l2("OTHER_MODIFIER") ?? l2("ASTERISK"), h2 = (e11) => {
      let t3 = l2(e11);
      if (void 0 !== t3) return t3;
      let { type: n3, index: r3 } = i2[a2];
      throw TypeError(`Unexpected ${n3} at ${r3}, expected ${e11}`);
    }, d2 = () => {
      let e11 = "", t3;
      for (; t3 = l2("CHAR") ?? l2("ESCAPED_CHAR"); ) e11 += t3;
      return e11;
    }, u2 = t2.encodePart || ((e11) => e11), f2 = "", p2 = (e11) => {
      f2 += e11;
    }, g2 = () => {
      f2.length && (r2.push(new X(3, "", "", u2(f2), "", 3)), f2 = "");
    }, m2 = (e11, t3, i3, a3, l3) => {
      let c3, h3, d3 = 3;
      switch (l3) {
        case "?":
          d3 = 1;
          break;
        case "*":
          d3 = 0;
          break;
        case "+":
          d3 = 2;
      }
      if (!t3 && !i3 && 3 === d3) return void p2(e11);
      if (g2(), !t3 && !i3) {
        if (!e11) return;
        r2.push(new X(3, "", "", u2(e11), "", d3));
        return;
      }
      let f3 = 2;
      if ((c3 = i3 ? "*" === i3 ? ".*" : i3 : n2) === n2 ? (f3 = 1, c3 = "") : ".*" === c3 && (f3 = 0, c3 = ""), t3 ? h3 = t3 : i3 && (h3 = s2++), o2.has(h3)) throw TypeError(`Duplicate name '${h3}'.`);
      o2.add(h3), r2.push(new X(f3, h3, u2(e11), c3, u2(a3), d3));
    };
    for (; a2 < i2.length; ) {
      let e11 = l2("CHAR"), i3 = l2("NAME"), n3 = l2("REGEX");
      if (i3 || n3 || (n3 = l2("ASTERISK")), i3 || n3) {
        let r4 = e11 ?? "";
        -1 === t2.prefixes.indexOf(r4) && (p2(r4), r4 = ""), g2(), m2(r4, i3, n3, "", c2());
        continue;
      }
      let r3 = e11 ?? l2("ESCAPED_CHAR");
      if (r3) {
        p2(r3);
        continue;
      }
      if (l2("OPEN")) {
        let e12 = d2(), t3 = l2("NAME"), i4 = l2("REGEX");
        t3 || i4 || (i4 = l2("ASTERISK"));
        let n4 = d2();
        h2("CLOSE"), m2(e12, t3, i4, n4, c2());
        continue;
      }
      g2(), h2("END");
    }
    return r2;
  }
  function K(e10) {
    return e10.replace(/([.+*?^${}()[\]|/\\])/g, "\\$1");
  }
  function V(e10) {
    return e10 && e10.ignoreCase ? "ui" : "u";
  }
  function J(e10) {
    switch (e10) {
      case 0:
        return "*";
      case 1:
        return "?";
      case 2:
        return "+";
      case 3:
        return "";
    }
  }
  function Y(e10, t2, i2 = {}) {
    i2.delimiter ??= "/#?", i2.prefixes ??= "./", i2.sensitive ??= false, i2.strict ??= false, i2.end ??= true, i2.start ??= true, i2.endsWith = "";
    let n2 = i2.start ? "^" : "";
    for (let r3 of e10) {
      if (3 === r3.type) {
        3 === r3.modifier ? n2 += K(r3.value) : n2 += `(?:${K(r3.value)})${J(r3.modifier)}`;
        continue;
      }
      t2 && t2.push(r3.name);
      let e11 = `[^${K(i2.delimiter)}]+?`, s3 = r3.value;
      if (1 === r3.type ? s3 = e11 : 0 === r3.type && (s3 = ".*"), !r3.prefix.length && !r3.suffix.length) {
        3 === r3.modifier || 1 === r3.modifier ? n2 += `(${s3})${J(r3.modifier)}` : n2 += `((?:${s3})${J(r3.modifier)})`;
        continue;
      }
      if (3 === r3.modifier || 1 === r3.modifier) {
        n2 += `(?:${K(r3.prefix)}(${s3})${K(r3.suffix)})`, n2 += J(r3.modifier);
        continue;
      }
      n2 += `(?:${K(r3.prefix)}`, n2 += `((?:${s3})(?:`, n2 += K(r3.suffix), n2 += K(r3.prefix), n2 += `(?:${s3}))*)${K(r3.suffix)})`, 0 === r3.modifier && (n2 += "?");
    }
    let r2 = `[${K(i2.endsWith)}]|$`, s2 = `[${K(i2.delimiter)}]`;
    if (i2.end) return i2.strict || (n2 += `${s2}?`), i2.endsWith.length ? n2 += `(?=${r2})` : n2 += "$", new RegExp(n2, V(i2));
    i2.strict || (n2 += `(?:${s2}(?=${r2}))?`);
    let a2 = false;
    if (e10.length) {
      let t3 = e10[e10.length - 1];
      3 === t3.type && 3 === t3.modifier && (a2 = i2.delimiter.indexOf(t3) > -1);
    }
    return a2 || (n2 += `(?=${s2}|${r2})`), new RegExp(n2, V(i2));
  }
  var Q = { delimiter: "", prefixes: "", sensitive: true, strict: true }, Z = { delimiter: ".", prefixes: "", sensitive: true, strict: true }, ee = { delimiter: "/", prefixes: "/", sensitive: true, strict: true };
  function et(e10, t2) {
    return e10.startsWith(t2) ? e10.substring(t2.length, e10.length) : e10;
  }
  function ei(e10) {
    return !!e10 && !(e10.length < 2) && ("[" === e10[0] || ("\\" === e10[0] || "{" === e10[0]) && "[" === e10[1]);
  }
  var en = ["ftp", "file", "http", "https", "ws", "wss"];
  function er(e10) {
    if (!e10) return true;
    for (let t2 of en) if (e10.test(t2)) return true;
    return false;
  }
  function es(e10) {
    switch (e10) {
      case "ws":
      case "http":
        return "80";
      case "wws":
      case "https":
        return "443";
      case "ftp":
        return "21";
      default:
        return "";
    }
  }
  function ea(e10) {
    if ("" === e10) return e10;
    if (/^[-+.A-Za-z0-9]*$/.test(e10)) return e10.toLowerCase();
    throw TypeError(`Invalid protocol '${e10}'.`);
  }
  function eo(e10) {
    if ("" === e10) return e10;
    let t2 = new URL("https://example.com");
    return t2.username = e10, t2.username;
  }
  function el(e10) {
    if ("" === e10) return e10;
    let t2 = new URL("https://example.com");
    return t2.password = e10, t2.password;
  }
  function ec(e10) {
    if ("" === e10) return e10;
    if (/[\t\n\r #%/:<>?@[\]^\\|]/g.test(e10)) throw TypeError(`Invalid hostname '${e10}'`);
    let t2 = new URL("https://example.com");
    return t2.hostname = e10, t2.hostname;
  }
  function eh(e10) {
    if ("" === e10) return e10;
    if (/[^0-9a-fA-F[\]:]/g.test(e10)) throw TypeError(`Invalid IPv6 hostname '${e10}'`);
    return e10.toLowerCase();
  }
  function ed(e10) {
    if ("" === e10 || /^[0-9]*$/.test(e10) && 65535 >= parseInt(e10)) return e10;
    throw TypeError(`Invalid port '${e10}'.`);
  }
  function eu(e10) {
    if ("" === e10) return e10;
    let t2 = new URL("https://example.com");
    return t2.pathname = "/" !== e10[0] ? "/-" + e10 : e10, "/" !== e10[0] ? t2.pathname.substring(2, t2.pathname.length) : t2.pathname;
  }
  function ef(e10) {
    return "" === e10 ? e10 : new URL(`data:${e10}`).pathname;
  }
  function ep(e10) {
    if ("" === e10) return e10;
    let t2 = new URL("https://example.com");
    return t2.search = e10, t2.search.substring(1, t2.search.length);
  }
  function eg(e10) {
    if ("" === e10) return e10;
    let t2 = new URL("https://example.com");
    return t2.hash = e10, t2.hash.substring(1, t2.hash.length);
  }
  var em = class {
    #e;
    #t = [];
    #i = {};
    #n = 0;
    #r = 1;
    #s = 0;
    #a = 0;
    #o = 0;
    #l = 0;
    #c = false;
    constructor(e10) {
      this.#e = e10;
    }
    get result() {
      return this.#i;
    }
    parse() {
      for (this.#t = B(this.#e, true); this.#n < this.#t.length; this.#n += this.#r) {
        if (this.#r = 1, "END" === this.#t[this.#n].type) {
          if (0 === this.#a) {
            this.#h(), this.#d() ? this.#u(9, 1) : this.#f() ? this.#u(8, 1) : this.#u(7, 0);
            continue;
          }
          if (2 === this.#a) {
            this.#p(5);
            continue;
          }
          this.#u(10, 0);
          break;
        }
        if (this.#o > 0) if (!this.#g()) continue;
        else this.#o -= 1;
        if (this.#m()) {
          this.#o += 1;
          continue;
        }
        switch (this.#a) {
          case 0:
            this.#y() && this.#p(1);
            break;
          case 1:
            if (this.#y()) {
              this.#b();
              let e10 = 7, t2 = 1;
              this.#v() ? (e10 = 2, t2 = 3) : this.#c && (e10 = 2), this.#u(e10, t2);
            }
            break;
          case 2:
            this.#x() ? this.#p(3) : (this.#k() || this.#f() || this.#d()) && this.#p(5);
            break;
          case 3:
            this.#w() ? this.#u(4, 1) : this.#x() && this.#u(5, 1);
            break;
          case 4:
            this.#x() && this.#u(5, 1);
            break;
          case 5:
            this.#j() ? this.#l += 1 : this.#S() && (this.#l -= 1), this.#C() && !this.#l ? this.#u(6, 1) : this.#k() ? this.#u(7, 0) : this.#f() ? this.#u(8, 1) : this.#d() && this.#u(9, 1);
            break;
          case 6:
            this.#k() ? this.#u(7, 0) : this.#f() ? this.#u(8, 1) : this.#d() && this.#u(9, 1);
            break;
          case 7:
            this.#f() ? this.#u(8, 1) : this.#d() && this.#u(9, 1);
            break;
          case 8:
            this.#d() && this.#u(9, 1);
        }
      }
      void 0 !== this.#i.hostname && void 0 === this.#i.port && (this.#i.port = "");
    }
    #u(e10, t2) {
      switch (this.#a) {
        case 0:
        case 2:
          break;
        case 1:
          this.#i.protocol = this.#_();
          break;
        case 3:
          this.#i.username = this.#_();
          break;
        case 4:
          this.#i.password = this.#_();
          break;
        case 5:
          this.#i.hostname = this.#_();
          break;
        case 6:
          this.#i.port = this.#_();
          break;
        case 7:
          this.#i.pathname = this.#_();
          break;
        case 8:
          this.#i.search = this.#_();
          break;
        case 9:
          this.#i.hash = this.#_();
      }
      0 !== this.#a && 10 !== e10 && ([1, 2, 3, 4].includes(this.#a) && [6, 7, 8, 9].includes(e10) && (this.#i.hostname ??= ""), [1, 2, 3, 4, 5, 6].includes(this.#a) && [8, 9].includes(e10) && (this.#i.pathname ??= this.#c ? "/" : ""), [1, 2, 3, 4, 5, 6, 7].includes(this.#a) && 9 === e10 && (this.#i.search ??= "")), this.#T(e10, t2);
    }
    #T(e10, t2) {
      this.#a = e10, this.#s = this.#n + t2, this.#n += t2, this.#r = 0;
    }
    #h() {
      this.#n = this.#s, this.#r = 0;
    }
    #p(e10) {
      this.#h(), this.#a = e10;
    }
    #O(e10) {
      return e10 < 0 && (e10 = this.#t.length - e10), e10 < this.#t.length ? this.#t[e10] : this.#t[this.#t.length - 1];
    }
    #I(e10, t2) {
      let i2 = this.#O(e10);
      return i2.value === t2 && ("CHAR" === i2.type || "ESCAPED_CHAR" === i2.type || "INVALID_CHAR" === i2.type);
    }
    #y() {
      return this.#I(this.#n, ":");
    }
    #v() {
      return this.#I(this.#n + 1, "/") && this.#I(this.#n + 2, "/");
    }
    #x() {
      return this.#I(this.#n, "@");
    }
    #w() {
      return this.#I(this.#n, ":");
    }
    #C() {
      return this.#I(this.#n, ":");
    }
    #k() {
      return this.#I(this.#n, "/");
    }
    #f() {
      if (this.#I(this.#n, "?")) return true;
      if ("?" !== this.#t[this.#n].value) return false;
      let e10 = this.#O(this.#n - 1);
      return "NAME" !== e10.type && "REGEX" !== e10.type && "CLOSE" !== e10.type && "ASTERISK" !== e10.type;
    }
    #d() {
      return this.#I(this.#n, "#");
    }
    #m() {
      return "OPEN" == this.#t[this.#n].type;
    }
    #g() {
      return "CLOSE" == this.#t[this.#n].type;
    }
    #j() {
      return this.#I(this.#n, "[");
    }
    #S() {
      return this.#I(this.#n, "]");
    }
    #_() {
      let e10 = this.#t[this.#n], t2 = this.#O(this.#s).index;
      return this.#e.substring(t2, e10.index);
    }
    #b() {
      var e10, t2;
      let i2 = {};
      Object.assign(i2, Q), i2.encodePart = ea;
      let n2 = (e10 = this.#_(), t2 = void 0, Y(q(e10, i2), t2, i2));
      this.#c = er(n2);
    }
  }, ey = ["protocol", "username", "password", "hostname", "port", "pathname", "search", "hash"];
  function eb(e10, t2) {
    if ("string" != typeof e10) throw TypeError("parameter 1 is not of type 'string'.");
    let i2 = new URL(e10, t2);
    return { protocol: i2.protocol.substring(0, i2.protocol.length - 1), username: i2.username, password: i2.password, hostname: i2.hostname, port: i2.port, pathname: i2.pathname, search: "" !== i2.search ? i2.search.substring(1, i2.search.length) : void 0, hash: "" !== i2.hash ? i2.hash.substring(1, i2.hash.length) : void 0 };
  }
  function ev(e10, t2) {
    return t2 ? ek(e10) : e10;
  }
  function ex(e10, t2, i2) {
    var n2, r2, s2, a2, o2, l2;
    let c2;
    if ("string" == typeof t2.baseURL) try {
      c2 = new URL(t2.baseURL), void 0 === t2.protocol && (e10.protocol = ev(c2.protocol.substring(0, c2.protocol.length - 1), i2)), i2 || void 0 !== t2.protocol || void 0 !== t2.hostname || void 0 !== t2.port || void 0 !== t2.username || (e10.username = ev(c2.username, i2)), i2 || void 0 !== t2.protocol || void 0 !== t2.hostname || void 0 !== t2.port || void 0 !== t2.username || void 0 !== t2.password || (e10.password = ev(c2.password, i2)), void 0 === t2.protocol && void 0 === t2.hostname && (e10.hostname = ev(c2.hostname, i2)), void 0 === t2.protocol && void 0 === t2.hostname && void 0 === t2.port && (e10.port = ev(c2.port, i2)), void 0 === t2.protocol && void 0 === t2.hostname && void 0 === t2.port && void 0 === t2.pathname && (e10.pathname = ev(c2.pathname, i2)), void 0 === t2.protocol && void 0 === t2.hostname && void 0 === t2.port && void 0 === t2.pathname && void 0 === t2.search && (e10.search = ev(c2.search.substring(1, c2.search.length), i2)), void 0 === t2.protocol && void 0 === t2.hostname && void 0 === t2.port && void 0 === t2.pathname && void 0 === t2.search && void 0 === t2.hash && (e10.hash = ev(c2.hash.substring(1, c2.hash.length), i2));
    } catch {
      throw TypeError(`invalid baseURL '${t2.baseURL}'.`);
    }
    if ("string" == typeof t2.protocol && (n2 = t2.protocol, n2 = (r2 = n2).endsWith(":") ? r2.substr(0, r2.length - 1) : r2, e10.protocol = i2 || "" === n2 ? n2 : ea(n2)), "string" == typeof t2.username && (e10.username = (function(e11, t3) {
      if (t3 || "" === e11) return e11;
      let i3 = new URL("https://example.com");
      return i3.username = e11, i3.username;
    })(t2.username, i2)), "string" == typeof t2.password && (e10.password = (function(e11, t3) {
      if (t3 || "" === e11) return e11;
      let i3 = new URL("https://example.com");
      return i3.password = e11, i3.password;
    })(t2.password, i2)), "string" == typeof t2.hostname && (s2 = t2.hostname, e10.hostname = i2 || "" === s2 ? s2 : ei(s2) ? eh(s2) : ec(s2)), "string" == typeof t2.port && (a2 = t2.port, o2 = e10.protocol, es(o2) === a2 && (a2 = ""), e10.port = i2 || "" === a2 ? a2 : ed(a2)), "string" == typeof t2.pathname) {
      if (e10.pathname = t2.pathname, c2 && (l2 = e10.pathname, !l2.length || "/" !== l2[0] && (!i2 || l2.length < 2 || "\\" != l2[0] && "{" != l2[0] || "/" != l2[1]))) {
        let t3 = c2.pathname.lastIndexOf("/");
        t3 >= 0 && (e10.pathname = ev(c2.pathname.substring(0, t3 + 1), i2) + e10.pathname);
      }
      e10.pathname = (function(e11, t3, i3) {
        if (i3 || "" === e11) return e11;
        if (t3 && !en.includes(t3)) return new URL(`${t3}:${e11}`).pathname;
        let n3 = "/" == e11[0];
        return e11 = new URL(n3 ? e11 : "/-" + e11, "https://example.com").pathname, n3 || (e11 = e11.substring(2, e11.length)), e11;
      })(e10.pathname, e10.protocol, i2);
    }
    return "string" == typeof t2.search && (e10.search = (function(e11, t3) {
      if (e11 = et(e11, "?"), t3 || "" === e11) return e11;
      let i3 = new URL("https://example.com");
      return i3.search = e11, i3.search ? i3.search.substring(1, i3.search.length) : "";
    })(t2.search, i2)), "string" == typeof t2.hash && (e10.hash = (function(e11, t3) {
      if (e11 = et(e11, "#"), t3 || "" === e11) return e11;
      let i3 = new URL("https://example.com");
      return i3.hash = e11, i3.hash ? i3.hash.substring(1, i3.hash.length) : "";
    })(t2.hash, i2)), e10;
  }
  function ek(e10) {
    return e10.replace(/([+*?:{}()\\])/g, "\\$1");
  }
  var ew = class {
    #e;
    #t = {};
    #i = {};
    #n = {};
    #r = {};
    #s = false;
    constructor(e10 = {}, t2, i2) {
      try {
        let n2, r2;
        if ("string" == typeof t2 ? n2 = t2 : i2 = t2, "string" == typeof e10) {
          let t3 = new em(e10);
          if (t3.parse(), e10 = t3.result, void 0 === n2 && "string" != typeof e10.protocol) throw TypeError("A base URL must be provided for a relative constructor string.");
          e10.baseURL = n2;
        } else {
          if (!e10 || "object" != typeof e10) throw TypeError("parameter 1 is not of type 'string' and cannot convert to dictionary.");
          if (n2) throw TypeError("parameter 1 is not of type 'string'.");
        }
        typeof i2 > "u" && (i2 = { ignoreCase: false });
        let s2 = { ignoreCase: true === i2.ignoreCase };
        for (r2 of (this.#e = ex({ pathname: "*", protocol: "*", username: "*", password: "*", hostname: "*", port: "*", search: "*", hash: "*" }, e10, true), es(this.#e.protocol) === this.#e.port && (this.#e.port = ""), ey)) {
          if (!(r2 in this.#e)) continue;
          let e11 = {}, t3 = this.#e[r2];
          switch (this.#i[r2] = [], r2) {
            case "protocol":
              Object.assign(e11, Q), e11.encodePart = ea;
              break;
            case "username":
              Object.assign(e11, Q), e11.encodePart = eo;
              break;
            case "password":
              Object.assign(e11, Q), e11.encodePart = el;
              break;
            case "hostname":
              Object.assign(e11, Z), ei(t3) ? e11.encodePart = eh : e11.encodePart = ec;
              break;
            case "port":
              Object.assign(e11, Q), e11.encodePart = ed;
              break;
            case "pathname":
              er(this.#t.protocol) ? (Object.assign(e11, ee, s2), e11.encodePart = eu) : (Object.assign(e11, Q, s2), e11.encodePart = ef);
              break;
            case "search":
              Object.assign(e11, Q, s2), e11.encodePart = ep;
              break;
            case "hash":
              Object.assign(e11, Q, s2), e11.encodePart = eg;
          }
          try {
            this.#r[r2] = q(t3, e11), this.#t[r2] = Y(this.#r[r2], this.#i[r2], e11), this.#n[r2] = (function(e12, t4) {
              t4.delimiter ??= "/#?", t4.prefixes ??= "./", t4.sensitive ??= false, t4.strict ??= false, t4.end ??= true, t4.start ??= true, t4.endsWith = "";
              let i3 = `[^${t4.delimiter.replace(/([.+*?^${}()[\]|/\\])/g, "\\$1")}]+?`, n3 = /[$_\u200C\u200D\p{ID_Continue}]/u, r3 = "";
              for (let s3 = 0; s3 < e12.length; ++s3) {
                let a2 = e12[s3];
                if (3 === a2.type) {
                  if (3 === a2.modifier) {
                    r3 += ek(a2.value);
                    continue;
                  }
                  r3 += `{${ek(a2.value)}}${J(a2.modifier)}`;
                  continue;
                }
                let o2 = a2.hasCustomName(), l2 = !!a2.suffix.length || !!a2.prefix.length && (1 !== a2.prefix.length || !t4.prefixes.includes(a2.prefix)), c2 = s3 > 0 ? e12[s3 - 1] : null, h2 = s3 < e12.length - 1 ? e12[s3 + 1] : null;
                if (!l2 && o2 && 1 === a2.type && 3 === a2.modifier && h2 && !h2.prefix.length && !h2.suffix.length) if (3 === h2.type) {
                  let e13 = h2.value.length > 0 ? h2.value[0] : "";
                  l2 = n3.test(e13);
                } else l2 = !h2.hasCustomName();
                if (!l2 && !a2.prefix.length && c2 && 3 === c2.type) {
                  let e13 = c2.value[c2.value.length - 1];
                  l2 = t4.prefixes.includes(e13);
                }
                l2 && (r3 += "{"), r3 += ek(a2.prefix), o2 && (r3 += `:${a2.name}`), 2 === a2.type ? r3 += `(${a2.value})` : 1 === a2.type ? o2 || (r3 += `(${i3})`) : 0 === a2.type && (o2 || c2 && 3 !== c2.type && 3 === c2.modifier && !l2 && "" === a2.prefix ? r3 += "(.*)" : r3 += "*"), 1 === a2.type && o2 && a2.suffix.length && n3.test(a2.suffix[0]) && (r3 += "\\"), r3 += ek(a2.suffix), l2 && (r3 += "}"), 3 !== a2.modifier && (r3 += J(a2.modifier));
              }
              return r3;
            })(this.#r[r2], e11), this.#s = this.#s || this.#r[r2].some((e12) => 2 === e12.type);
          } catch {
            throw TypeError(`invalid ${r2} pattern '${this.#e[r2]}'.`);
          }
        }
      } catch (e11) {
        throw TypeError(`Failed to construct 'URLPattern': ${e11.message}`);
      }
    }
    test(e10 = {}, t2) {
      let i2, n2 = { pathname: "", protocol: "", username: "", password: "", hostname: "", port: "", search: "", hash: "" };
      if ("string" != typeof e10 && t2) throw TypeError("parameter 1 is not of type 'string'.");
      if (typeof e10 > "u") return false;
      try {
        n2 = "object" == typeof e10 ? ex(n2, e10, false) : ex(n2, eb(e10, t2), false);
      } catch {
        return false;
      }
      for (i2 of ey) if (!this.#t[i2].exec(n2[i2])) return false;
      return true;
    }
    exec(e10 = {}, t2) {
      let i2, n2 = { pathname: "", protocol: "", username: "", password: "", hostname: "", port: "", search: "", hash: "" };
      if ("string" != typeof e10 && t2) throw TypeError("parameter 1 is not of type 'string'.");
      if (typeof e10 > "u") return;
      try {
        n2 = "object" == typeof e10 ? ex(n2, e10, false) : ex(n2, eb(e10, t2), false);
      } catch {
        return null;
      }
      let r2 = {};
      for (i2 of (t2 ? r2.inputs = [e10, t2] : r2.inputs = [e10], ey)) {
        let e11 = this.#t[i2].exec(n2[i2]);
        if (!e11) return null;
        let t3 = {};
        for (let [n3, r3] of this.#i[i2].entries()) if ("string" == typeof r3 || "number" == typeof r3) {
          let i3 = e11[n3 + 1];
          t3[r3] = i3;
        }
        r2[i2] = { input: n2[i2] ?? "", groups: t3 };
      }
      return r2;
    }
    static compareComponent(e10, t2, i2) {
      let n2 = (e11, t3) => {
        for (let i3 of ["type", "modifier", "prefix", "value", "suffix"]) {
          if (e11[i3] < t3[i3]) return -1;
          if (e11[i3] !== t3[i3]) return 1;
        }
        return 0;
      }, r2 = new X(3, "", "", "", "", 3), s2 = new X(0, "", "", "", "", 3), a2 = (e11, t3) => {
        let i3 = 0;
        for (; i3 < Math.min(e11.length, t3.length); ++i3) {
          let r3 = n2(e11[i3], t3[i3]);
          if (r3) return r3;
        }
        return e11.length === t3.length ? 0 : n2(e11[i3] ?? r2, t3[i3] ?? r2);
      };
      return t2.#n[e10] || i2.#n[e10] ? t2.#n[e10] && !i2.#n[e10] ? a2(t2.#r[e10], [s2]) : !t2.#n[e10] && i2.#n[e10] ? a2([s2], i2.#r[e10]) : a2(t2.#r[e10], i2.#r[e10]) : 0;
    }
    get protocol() {
      return this.#n.protocol;
    }
    get username() {
      return this.#n.username;
    }
    get password() {
      return this.#n.password;
    }
    get hostname() {
      return this.#n.hostname;
    }
    get port() {
      return this.#n.port;
    }
    get pathname() {
      return this.#n.pathname;
    }
    get search() {
      return this.#n.search;
    }
    get hash() {
      return this.#n.hash;
    }
    get hasRegExpGroups() {
      return this.#s;
    }
  };
  globalThis.URLPattern || (globalThis.URLPattern = ew);
  var ej = () => {
    if ("u" > typeof window) return window;
  }, eS = (e10) => `/v1/users/${e10}/guides`, eC = (e10, t2, i2) => {
    let n2 = new F(), r2 = P(e10.guideGroups);
    if (!r2) return n2;
    let s2 = r2.display_sequence, a2 = e10.location;
    for (let [i3, r3] of s2.entries()) {
      let s3 = e10.previewGuides[r3] || e10.guides[r3];
      s3 && e_(s3, t2, { location: a2, ineligibleGuides: e10.ineligibleGuides, debug: e10.debug }) && n2.set(i3, s3);
    }
    return n2.metadata = { guideGroup: r2, filters: t2, ...i2 }, n2;
  }, e_ = (e10, t2, { location: i2, ineligibleGuides: n2 = {}, debug: r2 = {} }) => (!t2.type || t2.type === e10.type) && (!t2.key || t2.key === e10.key) && (r2.focusedGuideKeys && Object.keys(r2.focusedGuideKeys).length > 0 ? !!r2.focusedGuideKeys[e10.key] : r2.forcedGuideKey ? r2.forcedGuideKey === e10.key : !(n2[e10.key] || !e10.active || e10.steps.every((e11) => !!e11.message.archived_at)) && eT(e10, i2)), eT = (e10, t2) => {
    let i2 = t2 ? M(t2) : void 0, n2 = e10.activation_url_rules || [], r2 = e10.activation_url_patterns || [];
    if (i2 && n2.length > 0) {
      if (!$(i2, n2)) return false;
    } else if (i2 && r2.length > 0 && !z(i2, r2)) return false;
    return true;
  }, eO = class {
    knock;
    channelId;
    targetParams;
    options;
    store;
    socket;
    socketChannel;
    socketChannelTopic;
    socketEventTypes = ["guide.added", "guide.updated", "guide.removed", "guide_group.added", "guide_group.updated"];
    subscribeRetryCount = 0;
    stage;
    counterIntervalId;
    constructor(e10, t2, i2 = {}, n2 = {}) {
      this.knock = e10, this.channelId = t2, this.targetParams = i2, this.options = n2;
      let { trackLocationFromWindow: r2 = true, throttleCheckInterval: s2 = 3e4 } = n2, a2 = ej(), o2 = r2 ? a2?.location?.href : void 0;
      this.store = new f({ guideGroups: [], guideGroupDisplayLogs: {}, guides: {}, ineligibleGuides: {}, previewGuides: {}, queries: {}, location: o2, counter: 0 });
      let { socket: l2 } = this.knock.client();
      this.socket = l2, this.socketChannelTopic = `guides:${t2}`, r2 && this.listenForLocationChangesFromWindow(), s2 && this.startCounterInterval(s2), this.knock.log("[Guide] Initialized a guide client");
    }
    incrementCounter() {
      this.knock.log("[Guide] Incrementing the counter"), this.store.setState((e10) => ({ ...e10, counter: e10.counter + 1 }));
    }
    startCounterInterval(e10) {
      this.counterIntervalId = setInterval(() => {
        this.knock.log("[Guide] Counter interval tick"), this.stage && "closed" !== this.stage.status || this.incrementCounter();
      }, e10);
    }
    clearCounterInterval() {
      this.counterIntervalId &&= void clearInterval(this.counterIntervalId);
    }
    cleanup() {
      this.unsubscribe(), this.removeLocationChangeEventListeners(), this.clearGroupStage(), this.clearCounterInterval();
    }
    async fetch(e10) {
      let t2;
      if (this.knock.log("[Guide] .fetch"), !this.knock.isAuthenticated()) return this.knock.log("[Guide] User is not authenticated, skipping fetch"), { status: "error", error: Error("Not authenticated. Please call `authenticate` first.") };
      let i2 = this.buildQueryParams(e10?.filters), n2 = this.formatQueryKey(i2), r2 = this.store.state.queries[n2];
      if (r2 && !e10?.force) return r2;
      this.store.setState((e11) => ({ ...e11, queries: { ...e11.queries, [n2]: { status: "loading" } } }));
      try {
        this.knock.log("[Guide] Fetching all eligible guides");
        let e11 = await this.knock.user.getGuides(this.channelId, i2);
        t2 = { status: "ok" };
        let { entries: r3, guide_groups: s2, guide_group_display_logs: a2, ineligible_guides: o2 } = e11;
        this.stage && this.clearGroupStage(), this.knock.log("[Guide] Loading fetched guides"), this.store.setState((e12) => ({ ...e12, guideGroups: s2?.length > 0 ? s2 : [D(r3)], guideGroupDisplayLogs: a2 || {}, guides: E(r3.map((e13) => this.localCopy(e13))), ineligibleGuides: E(o2 || []), queries: { ...e12.queries, [n2]: t2 } }));
      } catch (e11) {
        t2 = { status: "error", error: e11 }, this.store.setState((e12) => ({ ...e12, queries: { ...e12.queries, [n2]: t2 } }));
      }
      return t2;
    }
    subscribe() {
      if (!this.knock.isAuthenticated()) return void this.knock.log("[Guide] User is not authenticated, skipping subscribe");
      if (this.socket = this.knock.client().socket, !this.socket) return;
      this.knock.log("[Guide] Subscribing to real time updates"), this.socket.isConnected() || this.socket.connect(), this.socketChannel && this.unsubscribe();
      let e10 = this.store.state.debug, t2 = { ...this.targetParams, user_id: this.knock.userId, force_all_guides: !!(e10?.forcedGuideKey || e10?.debugging) || void 0, preview_session_id: e10?.previewSessionId || void 0 }, i2 = this.socket.channel(this.socketChannelTopic, t2);
      for (let e11 of this.socketEventTypes) i2.on(e11, (e12) => this.handleSocketEvent(e12));
      ["closed", "errored"].includes(i2.state) && (this.subscribeRetryCount = 0, i2.join().receive("ok", () => {
        this.knock.log("[Guide] Successfully joined channel");
      }).receive("error", (e11) => {
        this.knock.log(`[Guide] Failed to join channel: ${JSON.stringify(e11)}`), this.handleChannelJoinError();
      }).receive("timeout", () => {
        this.knock.log("[Guide] Channel join timed out"), this.handleChannelJoinError();
      })), this.socketChannel = i2;
    }
    handleChannelJoinError() {
      if (this.subscribeRetryCount >= 3) {
        this.knock.log(`[Guide] Channel join max retry limit reached: ${this.subscribeRetryCount}`), this.unsubscribe();
        return;
      }
      this.subscribeRetryCount++;
    }
    unsubscribe() {
      if (this.socketChannel) {
        for (let e10 of (this.knock.log("[Guide] Unsubscribing from real time updates"), this.socketEventTypes)) this.socketChannel.off(e10);
        this.socketChannel.leave(), this.socketChannel = void 0;
      }
    }
    handleSocketEvent(e10) {
      let { event: t2, data: i2 } = e10;
      switch (t2) {
        case "guide.added":
          return this.addOrReplaceGuide(e10);
        case "guide.updated":
          return i2.eligible ? this.addOrReplaceGuide(e10) : this.removeGuide(e10);
        case "guide.removed":
          return this.removeGuide(e10);
        case "guide_group.added":
        case "guide_group.updated":
          return this.addOrReplaceGuideGroup(e10);
        default:
          return;
      }
    }
    setLocation(e10, t2 = {}) {
      this.knock.log(`[Guide] .setLocation (loc=${e10})`), this.clearGroupStage(), this.knock.log("[Guide] Updating the tracked location"), this.store.setState((i2) => {
        let n2 = t2?.debug?.previewSessionId ? i2.previewGuides : {};
        return { ...i2, ...t2, previewGuides: n2, location: e10 };
      });
    }
    setDebug(e10) {
      if (this.knock.log("[Guide] .setDebug()"), !this.knock.isAuthenticated()) return void this.knock.log("[Guide] Not authenticated, cannot start debugging");
      let t2 = !this.store.state.debug?.debugging;
      this.clearGroupStage(), this.store.setState((t3) => ({ ...t3, debug: { skipEngagementTracking: true, ignoreDisplayInterval: true, focusedGuideKeys: {}, ...e10, debugging: true } })), t2 && (this.knock.log("[Guide] Start debugging, refetching guides and resubscribing to the websocket channel"), this.fetch({ force: true }), this.subscribe());
    }
    unsetDebug(e10) {
      this.knock.log("[Guide] .unsetDebug()");
      let t2 = this.store.state.debug?.debugging;
      (this.clearGroupStage(), this.store.setState((e11) => ({ ...e11, debug: void 0 })), this.knock.isAuthenticated()) ? t2 && (this.knock.log("[Guide] Stop debugging, refetching guides and resubscribing to the websocket channel"), this.fetch({ force: true }), e10?.listenForUpdates ? this.subscribe() : this.unsubscribe()) : this.knock.log("[Guide] Not authenticated, will not refetch");
    }
    selectGuides(e10, t2 = {}, i2 = {}) {
      this.knock.log(`[Guide] .selectGuides (filters: ${I(t2)}; state: ${O(e10)})`);
      let n2 = this.selectGuide(e10, t2, { ...i2, recordSelectQuery: false }), { recordSelectQuery: r2 = !!e10.debug?.debugging } = i2, s2 = eC(e10, t2, { limit: "all", opts: { ...i2, recordSelectQuery: r2 } });
      if (this.maybeRecordSelectResult(s2), !n2 && !i2.includeThrottled) return [];
      let a2 = [...s2.values()];
      if (!i2.includeThrottled && L(e10)) {
        let e11 = a2.filter((e12) => e12.bypass_global_group_limit), t3 = a2.length - e11.length;
        return this.knock.log(`[Guide] Throttling ${t3} guides from selection, and returning ${e11.length} guides`), e11;
      }
      return this.knock.log(`[Guide] Returning ${a2.length} guides from selection`), a2;
    }
    selectGuide(e10, t2 = {}, i2 = {}) {
      if (this.knock.log(`[Guide] .selectGuide (filters: ${I(t2)}; state: ${O(e10)})`), 0 === Object.keys(e10.guides).length && 0 === Object.keys(e10.previewGuides).length) return void this.knock.log("[Guide] Exiting selection (no guides)");
      this.stage ||= this.openGroupStage();
      let { recordSelectQuery: n2 = !!e10.debug?.debugging } = i2, r2 = eC(e10, t2, { limit: "one", opts: { ...i2, recordSelectQuery: n2 } });
      if (this.maybeRecordSelectResult(r2), 0 === r2.size) return void this.knock.log("[Guide] Selection found zero result");
      let [s2, a2] = [...r2][0];
      if (this.knock.log(`[Guide] Selection found: \`${a2.key}\` (total: ${r2.size})`), a2.bypass_global_group_limit) return this.knock.log(`[Guide] Returning the unthrottled guide: ${a2.key}`), a2;
      let o2 = e10.debug?.focusedGuideKeys?.[a2.key], l2 = !i2.includeThrottled && L(e10);
      switch (this.stage.status) {
        case "open":
          this.knock.log(`[Guide] Adding to the group stage: ${a2.key}`), this.stage.ordered[s2] = a2.key;
          return;
        case "patch": {
          if (this.knock.log(`[Guide] Patching the group stage: ${a2.key}`), this.stage.ordered[s2] = a2.key, o2) return this.knock.log(`[Guide] Focused to return \`${a2.key}\` (stage: ${T(this.stage)})`), a2;
          if (l2) return void this.knock.log(`[Guide] Throttling the selected guide: ${a2.key}`);
          let e11 = this.stage.resolved === a2.key ? a2 : void 0;
          return this.knock.log(`[Guide] Returning \`${e11?.key}\` (stage: ${T(this.stage)})`), e11;
        }
        case "closed": {
          if (o2) return this.knock.log(`[Guide] Focused to return \`${a2.key}\` (stage: ${T(this.stage)})`), a2;
          if (l2) return void this.knock.log(`[Guide] Throttling the selected guide: ${a2.key}`);
          let e11 = this.stage.resolved === a2.key ? a2 : void 0;
          return this.knock.log(`[Guide] Returning \`${e11?.key}\` (stage: ${T(this.stage)})`), e11;
        }
      }
    }
    maybeRecordSelectResult(e10) {
      if (!e10.metadata) return;
      let { opts: t2, filters: i2, limit: n2 } = e10.metadata;
      if (!t2.recordSelectQuery || !i2.key && !i2.type || !this.stage || "closed" === this.stage.status) return;
      let r2 = this.stage.results.byKey || {};
      i2.key && (r2[i2.key] = { ...r2[i2.key] || {}, [n2]: e10 });
      let s2 = this.stage.results.byType || {};
      i2.type && (s2[i2.type] = { ...s2[i2.type] || {}, [n2]: e10 }), this.stage = { ...this.stage, results: { byKey: r2, byType: s2 } };
    }
    getStage() {
      return this.stage;
    }
    openGroupStage() {
      this.knock.log("[Guide] Opening a new group stage");
      let { orderResolutionDuration: e10 = 50 } = this.options, t2 = setTimeout(() => {
        this.closePendingGroupStage(), this.incrementCounter();
      }, e10);
      return this.stage = { status: "open", ordered: [], results: {}, timeoutId: t2 }, this.stage;
    }
    closePendingGroupStage() {
      if (this.knock.log("[Guide] .closePendingGroupStage"), !this.stage || "closed" === this.stage.status) return;
      this.ensureClearTimeout();
      let e10 = this.stage.ordered.find((e11) => void 0 !== e11);
      return this.knock.log(`[Guide] Closing the current group stage: resolved=${e10}`), this.stage = { ...this.stage, status: "closed", resolved: e10, timeoutId: null }, this.stage;
    }
    patchClosedGroupStage() {
      if (this.knock.log("[Guide] .patchClosedGroupStage"), this.stage?.status !== "closed") return;
      let { orderResolutionDuration: e10 = 0 } = this.options, t2 = setTimeout(() => {
        this.closePendingGroupStage(), this.incrementCounter();
      }, e10);
      return this.ensureClearTimeout(), this.knock.log("[Guide] Patching the current group stage"), this.stage = { ...this.stage, status: "patch", ordered: [], timeoutId: t2 }, this.stage;
    }
    clearGroupStage() {
      this.knock.log("[Guide] .clearGroupStage"), this.stage &&= (this.knock.log("[Guide] Clearing the current group stage"), void this.ensureClearTimeout());
    }
    ensureClearTimeout() {
      this.stage?.timeoutId && clearTimeout(this.stage.timeoutId);
    }
    _selectGuide(e10, t2 = {}, i2 = {}) {
      return this.openGroupStage(), this.selectGuide(e10, t2, i2), this.closePendingGroupStage(), this.selectGuide(e10, t2, i2);
    }
    _selectGuides(e10, t2 = {}, i2 = {}) {
      return this.openGroupStage(), this.selectGuides(e10, t2, i2), this.closePendingGroupStage(), this.selectGuides(e10, t2, i2);
    }
    async markAsSeen(e10, t2) {
      if (!this.knock.isAuthenticated()) return void this.knock.log("[Guide] User is not authenticated, skipping markAsSeen");
      if (t2.message.seen_at) return;
      this.knock.log(`[Guide] Marking as seen (Guide key: ${e10.key}, Step ref:${t2.ref})`);
      let i2 = this.setStepMessageAttrs(e10.key, t2.ref, { seen_at: (/* @__PURE__ */ new Date()).toISOString() });
      if (!i2) return;
      if (this.shouldSkipEngagementApi()) return this.knock.log("[Guide] Skipping engagement API call for markAsSeen (debug mode)"), i2;
      let n2 = { ...this.buildEngagementEventBaseParams(e10, i2), content: i2.content, data: this.targetParams.data };
      return this.knock.user.markGuideStepAs("seen", n2).catch((e11) => {
        let t3 = e11 instanceof Error ? e11.message : String(e11);
        this.knock.log(`[Guide] Failed to mark guide step as seen: ${t3}`, true);
      }), i2;
    }
    async markAsInteracted(e10, t2, i2) {
      if (!this.knock.isAuthenticated()) return void this.knock.log("[Guide] User is not authenticated, skipping markAsInteracted");
      this.knock.log(`[Guide] Marking as interacted (Guide key: ${e10.key}; Step ref:${t2.ref})`);
      let n2 = (/* @__PURE__ */ new Date()).toISOString(), r2 = this.setStepMessageAttrs(e10.key, t2.ref, { read_at: n2, interacted_at: n2 });
      if (!r2) return;
      if (this.shouldSkipEngagementApi()) return this.knock.log("[Guide] Skipping engagement API call for markAsInteracted (debug mode)"), r2;
      let s2 = { ...this.buildEngagementEventBaseParams(e10, r2), metadata: i2 };
      return this.knock.user.markGuideStepAs("interacted", s2).catch((e11) => {
        let t3 = e11 instanceof Error ? e11.message : String(e11);
        this.knock.log(`[Guide] Failed to mark guide step as interacted: ${t3}`, true);
      }), r2;
    }
    async markAsArchived(e10, t2) {
      if (!this.knock.isAuthenticated()) return void this.knock.log("[Guide] User is not authenticated, skipping markAsArchived");
      if (t2.message.archived_at) return;
      this.knock.log(`[Guide] Marking as archived (Guide key: ${e10.key}, Step ref:${t2.ref})`);
      let i2 = this.setStepMessageAttrs(e10.key, t2.ref, { archived_at: (/* @__PURE__ */ new Date()).toISOString() });
      if (!i2) return;
      if (this.shouldSkipEngagementApi()) return this.knock.log("[Guide] Skipping engagement API call for markAsArchived (debug mode)"), i2;
      let n2 = this.buildEngagementEventBaseParams(e10, i2);
      return this.knock.user.markGuideStepAs("archived", { ...n2, unthrottled: e10.bypass_global_group_limit }).catch((e11) => {
        let t3 = e11 instanceof Error ? e11.message : String(e11);
        this.knock.log(`[Guide] Failed to mark guide step as archived: ${t3}`, true);
      }), i2;
    }
    async resetEngagement(e10) {
      let t2 = this.store.state.guides[e10.key];
      t2 && t2.hasEngagement() && (this.knock.log(`[Guide] Resetting engagement (Guide key: ${e10.key})`), "ok" === (await this.knock.user.resetGuideEngagement({ guide_key: e10.key, tenant: this.targetParams.tenant })).status && await this.fetch({ force: true }));
    }
    shouldSkipEngagementApi() {
      return !!this.store.state.debug?.skipEngagementTracking;
    }
    localCopy(e10) {
      let t2 = this, i2 = { ...e10, getStep() {
        return t2.store.state.debug?.forcedGuideKey === this.key || t2.store.state.debug?.focusedGuideKeys?.[this.key] ? this.steps[0] : this.steps.find((e11) => !e11.message.archived_at);
      }, hasEngagement() {
        return this.steps.some((e11) => e11.message.seen_at || e11.message.read_at || e11.message.interacted_at || e11.message.archived_at || e11.message.link_clicked_at);
      } };
      return i2.getStep = i2.getStep.bind(i2), i2.hasEngagement = i2.hasEngagement.bind(i2), i2.steps = e10.steps.map(({ message: e11, ...n2 }) => {
        let r2 = { ...n2, message: { ...e11 }, markAsSeen() {
          return t2.markAsSeen(i2, this);
        }, markAsInteracted({ metadata: e12 } = {}) {
          return t2.markAsInteracted(i2, this, e12);
        }, markAsArchived() {
          return t2.markAsArchived(i2, this);
        } };
        return r2.markAsSeen = r2.markAsSeen.bind(r2), r2.markAsInteracted = r2.markAsInteracted.bind(r2), r2.markAsArchived = r2.markAsArchived.bind(r2), r2;
      }), i2.activation_url_patterns = e10.activation_url_patterns.map((e11) => ({ ...e11, pattern: new ew({ pathname: e11.pathname ?? void 0, search: e11.search ?? void 0 }) })), i2;
    }
    buildQueryParams(e10 = {}) {
      let t2 = { ...this.targetParams, ...e10 }, i2 = this.store.state.debug;
      (i2?.forcedGuideKey || i2?.debugging) && (t2.force_all_guides = true);
      let n2 = Object.fromEntries(Object.entries(t2).filter(([e11, t3]) => null != t3));
      return n2.data ? { ...n2, data: JSON.stringify(n2.data) } : n2;
    }
    formatQueryKey(e10) {
      let t2 = Object.keys(e10).sort().map((t3) => `${encodeURIComponent(t3)}=${encodeURIComponent(e10[t3])}`).join("&"), i2 = eS(this.knock.userId);
      return t2 ? `${i2}?${t2}` : i2;
    }
    setStepMessageAttrs(e10, t2, i2) {
      let n2;
      return i2.archived_at && this.clearGroupStage(), this.store.setState((r2) => {
        let s2 = r2.guides[e10];
        if (!s2) return r2;
        let a2 = s2.steps.map((e11) => (e11.ref === t2 && (e11.message = { ...e11.message, ...i2 }, n2 = e11), e11));
        s2 = n2 ? { ...s2, steps: a2 } : s2;
        let o2 = { ...r2.guides, [s2.key]: s2 }, l2 = i2.archived_at && !s2.bypass_global_group_limit ? { ...r2.guideGroupDisplayLogs, [A]: i2.archived_at } : r2.guideGroupDisplayLogs;
        return { ...r2, guides: o2, guideGroupDisplayLogs: l2 };
      }), n2;
    }
    buildEngagementEventBaseParams(e10, t2) {
      return { channel_id: e10.channel_id, guide_key: e10.key, guide_id: e10.id, guide_step_ref: t2.ref, tenant: this.targetParams.tenant };
    }
    addOrReplaceGuide({ data: e10 }) {
      this.patchClosedGroupStage();
      let t2 = this.localCopy(e10.guide);
      this.store.setState((e11) => {
        let i2 = { ...e11.guides, [t2.key]: t2 };
        return { ...e11, guides: i2 };
      });
    }
    removeGuide({ data: e10 }) {
      this.patchClosedGroupStage(), this.store.setState((t2) => {
        let { [e10.guide.key]: i2, ...n2 } = t2.guides;
        return { ...t2, guides: n2 };
      });
    }
    addOrReplaceGuideGroup({ data: e10 }) {
      this.patchClosedGroupStage(), this.store.setState((t2) => {
        let i2 = [e10.guide_group], n2 = e10.guide_group.display_sequence_unthrottled || [], r2 = e10.guide_group.display_sequence_throttled || [], s2 = t2.guides;
        return s2 = n2.reduce((e11, t3) => {
          if (!e11[t3]) return e11;
          let i3 = { ...e11[t3], bypass_global_group_limit: true };
          return { ...e11, [t3]: i3 };
        }, s2), s2 = r2.reduce((e11, t3) => {
          if (!e11[t3]) return e11;
          let i3 = { ...e11[t3], bypass_global_group_limit: false };
          return { ...e11, [t3]: i3 };
        }, s2), { ...t2, guides: s2, guideGroups: i2 };
      });
    }
    handleLocationChange = () => {
      this.knock.log("[Guide] .handleLocationChange");
      let e10 = ej();
      if (!e10?.location) return;
      let t2 = e10.location.href;
      this.store.state.location !== t2 && (this.knock.log(`[Guide] Detected a location change: ${t2}`), this.setLocation(t2));
    };
    listenForLocationChangesFromWindow() {
      let e10 = ej();
      e10?.history && e10?.addEventListener ? (e10.addEventListener("popstate", this.handleLocationChange), e10.addEventListener("hashchange", this.handleLocationChange), ((e11, t2) => {
        if (!e11.__knockGuidePatch) {
          let t3 = /* @__PURE__ */ new Set(), i2 = e11.pushState, n2 = e11.replaceState, r2 = (e12) => new Proxy(e12, { apply: (e13, i3, n3) => {
            let r3 = Reflect.apply(e13, i3, n3);
            return setTimeout(() => {
              for (let e14 of t3) e14();
            }, 0), r3;
          } });
          e11.pushState = r2(i2), e11.replaceState = r2(n2), e11.__knockGuidePatch = { listeners: t3, originalPushState: i2, originalReplaceState: n2 };
        }
        e11.__knockGuidePatch.listeners.add(t2);
      })(e10.history, this.handleLocationChange)) : this.knock.log("[Guide] Unable to access the `window.history` object to detect location changes");
    }
    removeLocationChangeEventListeners() {
      var e10, t2;
      let i2, n2 = ej();
      n2?.history && n2?.removeEventListener && (n2.removeEventListener("popstate", this.handleLocationChange), n2.removeEventListener("hashchange", this.handleLocationChange), e10 = n2.history, t2 = this.handleLocationChange, (i2 = e10.__knockGuidePatch) && (i2.listeners.delete(t2), 0 === i2.listeners.size && (e10.pushState = i2.originalPushState, e10.replaceState = i2.originalReplaceState, delete e10.__knockGuidePatch)));
    }
    static getToolbarRunConfigFromUrl() {
      return U();
    }
  };
  e.s(["D", 0, eO, "y", 0, eT, "R", 0, eS], 878430);
  var eI = "default", eE = class {
    instance;
    constructor(e10) {
      this.instance = e10;
    }
    async get() {
      this.instance.failIfNotAuthenticated();
      let e10 = await this.instance.client().makeRequest({ method: "GET", url: `/v1/users/${this.instance.userId}` });
      return this.handleResponse(e10);
    }
    async identify(e10 = {}) {
      this.instance.failIfNotAuthenticated();
      let t2 = await this.instance.client().makeRequest({ method: "PUT", url: `/v1/users/${this.instance.userId}`, data: e10 });
      return this.handleResponse(t2);
    }
    async getAllPreferences() {
      this.instance.failIfNotAuthenticated();
      let e10 = await this.instance.client().makeRequest({ method: "GET", url: `/v1/users/${this.instance.userId}/preferences` });
      return this.handleResponse(e10);
    }
    async getPreferences(e10 = {}) {
      this.instance.failIfNotAuthenticated();
      let t2 = e10.preferenceSet || eI, i2 = await this.instance.client().makeRequest({ method: "GET", url: `/v1/users/${this.instance.userId}/preferences/${t2}`, params: { tenant: e10.tenant } });
      return this.handleResponse(i2);
    }
    async setPreferences(e10, t2 = {}) {
      this.instance.failIfNotAuthenticated();
      let i2 = t2.preferenceSet || eI, n2 = await this.instance.client().makeRequest({ method: "PUT", url: `/v1/users/${this.instance.userId}/preferences/${i2}`, data: e10 });
      return this.handleResponse(n2);
    }
    async getChannelData(e10) {
      this.instance.failIfNotAuthenticated();
      let t2 = await this.instance.client().makeRequest({ method: "GET", url: `/v1/users/${this.instance.userId}/channel_data/${e10.channelId}` });
      return this.handleResponse(t2);
    }
    async setChannelData({ channelId: e10, channelData: t2 }) {
      this.instance.failIfNotAuthenticated();
      let i2 = await this.instance.client().makeRequest({ method: "PUT", url: `/v1/users/${this.instance.userId}/channel_data/${e10}`, data: { data: t2 } });
      return this.handleResponse(i2);
    }
    async getGuides(e10, t2) {
      let i2 = await this.instance.client().makeRequest({ method: "GET", url: `${eS(this.instance.userId)}/${e10}`, params: t2 });
      return this.handleResponse(i2);
    }
    async markGuideStepAs(e10, t2) {
      let i2 = await this.instance.client().makeRequest({ method: "PUT", url: `${eS(this.instance.userId)}/messages/${e10}`, data: t2 });
      return this.handleResponse(i2);
    }
    async resetGuideEngagement(e10) {
      let t2 = await this.instance.client().makeRequest({ method: "PUT", url: `${eS(this.instance.userId)}/engagements/reset`, data: e10 });
      return this.handleResponse(t2);
    }
    handleResponse(e10) {
      if ("error" === e10.statusCode) throw Error(e10.error || e10.body);
      return e10.body;
    }
  }, eA = class {
    socket;
    disconnectDelayMs;
    disconnectTimer = null;
    shouldReconnectOnVisible = false;
    socketWasActive = false;
    constructor(e10, t2 = 3e4) {
      this.socket = e10, this.disconnectDelayMs = t2, this.socket.onOpen(this.markActive), this.socket.onClose(this.markActive), "u" > typeof document && document.addEventListener("visibilitychange", this.onVisibilityChange);
    }
    markActive = () => {
      this.socketWasActive = true;
    };
    onVisibilityChange = () => {
      document.hidden ? this.scheduleDisconnect() : this.reconnect();
    };
    scheduleDisconnect() {
      this.clearTimer(), this.disconnectTimer = setTimeout(() => {
        this.disconnectTimer = null, this.socketWasActive && (this.shouldReconnectOnVisible = true, this.socket.disconnect());
      }, this.disconnectDelayMs);
    }
    reconnect() {
      this.clearTimer(), this.shouldReconnectOnVisible && (this.shouldReconnectOnVisible = false, this.socket.connect());
    }
    clearTimer() {
      this.disconnectTimer &&= (clearTimeout(this.disconnectTimer), null);
    }
    teardown() {
      this.clearTimer(), "u" > typeof document && document.removeEventListener("visibilitychange", this.onVisibilityChange);
    }
  }, eR = (e10) => "function" == typeof e10 ? e10 : function() {
    return e10;
  }, eD = "u" > typeof window ? window : null, eP = ("u" > typeof self ? self : null) || eD || globalThis, eL = "closed", eN = "errored", eM = "joined", eG = "joining", e$ = "leaving", ez = "phx_close", eU = "phx_error", eF = "phx_reply", eX = "phx_leave", eW = "websocket", eH = "base64url.bearer.phx.", eB = class {
    constructor(e10, t2, i2, n2) {
      this.channel = e10, this.event = t2, this.payload = i2 || function() {
        return {};
      }, this.receivedResp = null, this.timeout = n2, this.timeoutTimer = null, this.recHooks = [], this.sent = false;
    }
    resend(e10) {
      this.timeout = e10, this.reset(), this.send();
    }
    send() {
      this.hasReceived("timeout") || (this.startTimeout(), this.sent = true, this.channel.socket.push({ topic: this.channel.topic, event: this.event, payload: this.payload(), ref: this.ref, join_ref: this.channel.joinRef() }));
    }
    receive(e10, t2) {
      return this.hasReceived(e10) && t2(this.receivedResp.response), this.recHooks.push({ status: e10, callback: t2 }), this;
    }
    reset() {
      this.cancelRefEvent(), this.ref = null, this.refEvent = null, this.receivedResp = null, this.sent = false;
    }
    matchReceive({ status: e10, response: t2, _ref: i2 }) {
      this.recHooks.filter((t3) => t3.status === e10).forEach((e11) => e11.callback(t2));
    }
    cancelRefEvent() {
      this.refEvent && this.channel.off(this.refEvent);
    }
    cancelTimeout() {
      clearTimeout(this.timeoutTimer), this.timeoutTimer = null;
    }
    startTimeout() {
      this.timeoutTimer && this.cancelTimeout(), this.ref = this.channel.socket.makeRef(), this.refEvent = this.channel.replyEventName(this.ref), this.channel.on(this.refEvent, (e10) => {
        this.cancelRefEvent(), this.cancelTimeout(), this.receivedResp = e10, this.matchReceive(e10);
      }), this.timeoutTimer = setTimeout(() => {
        this.trigger("timeout", {});
      }, this.timeout);
    }
    hasReceived(e10) {
      return this.receivedResp && this.receivedResp.status === e10;
    }
    trigger(e10, t2) {
      this.channel.trigger(this.refEvent, { status: e10, response: t2 });
    }
  }, eq = class {
    constructor(e10, t2) {
      this.callback = e10, this.timerCalc = t2, this.timer = null, this.tries = 0;
    }
    reset() {
      this.tries = 0, clearTimeout(this.timer);
    }
    scheduleTimeout() {
      clearTimeout(this.timer), this.timer = setTimeout(() => {
        this.tries = this.tries + 1, this.callback();
      }, this.timerCalc(this.tries + 1));
    }
  }, eK = class {
    constructor(e10, t2, i2) {
      this.state = eL, this.topic = e10, this.params = eR(t2 || {}), this.socket = i2, this.bindings = [], this.bindingRef = 0, this.timeout = this.socket.timeout, this.joinedOnce = false, this.joinPush = new eB(this, "phx_join", this.params, this.timeout), this.pushBuffer = [], this.stateChangeRefs = [], this.rejoinTimer = new eq(() => {
        this.socket.isConnected() && this.rejoin();
      }, this.socket.rejoinAfterMs), this.stateChangeRefs.push(this.socket.onError(() => this.rejoinTimer.reset())), this.stateChangeRefs.push(this.socket.onOpen(() => {
        this.rejoinTimer.reset(), this.isErrored() && this.rejoin();
      })), this.joinPush.receive("ok", () => {
        this.state = eM, this.rejoinTimer.reset(), this.pushBuffer.forEach((e11) => e11.send()), this.pushBuffer = [];
      }), this.joinPush.receive("error", () => {
        this.state = eN, this.socket.isConnected() && this.rejoinTimer.scheduleTimeout();
      }), this.onClose(() => {
        this.rejoinTimer.reset(), this.socket.hasLogger() && this.socket.log("channel", `close ${this.topic} ${this.joinRef()}`), this.state = eL, this.socket.remove(this);
      }), this.onError((e11) => {
        this.socket.hasLogger() && this.socket.log("channel", `error ${this.topic}`, e11), this.isJoining() && this.joinPush.reset(), this.state = eN, this.socket.isConnected() && this.rejoinTimer.scheduleTimeout();
      }), this.joinPush.receive("timeout", () => {
        this.socket.hasLogger() && this.socket.log("channel", `timeout ${this.topic} (${this.joinRef()})`, this.joinPush.timeout), new eB(this, eX, eR({}), this.timeout).send(), this.state = eN, this.joinPush.reset(), this.socket.isConnected() && this.rejoinTimer.scheduleTimeout();
      }), this.on(eF, (e11, t3) => {
        this.trigger(this.replyEventName(t3), e11);
      });
    }
    join(e10 = this.timeout) {
      if (!this.joinedOnce) return this.timeout = e10, this.joinedOnce = true, this.rejoin(), this.joinPush;
      throw Error("tried to join multiple times. 'join' can only be called a single time per channel instance");
    }
    onClose(e10) {
      this.on(ez, e10);
    }
    onError(e10) {
      return this.on(eU, (t2) => e10(t2));
    }
    on(e10, t2) {
      let i2 = this.bindingRef++;
      return this.bindings.push({ event: e10, ref: i2, callback: t2 }), i2;
    }
    off(e10, t2) {
      this.bindings = this.bindings.filter((i2) => i2.event !== e10 || void 0 !== t2 && t2 !== i2.ref);
    }
    canPush() {
      return this.socket.isConnected() && this.isJoined();
    }
    push(e10, t2, i2 = this.timeout) {
      if (t2 = t2 || {}, !this.joinedOnce) throw Error(`tried to push '${e10}' to '${this.topic}' before joining. Use channel.join() before pushing events`);
      let n2 = new eB(this, e10, function() {
        return t2;
      }, i2);
      return this.canPush() ? n2.send() : (n2.startTimeout(), this.pushBuffer.push(n2)), n2;
    }
    leave(e10 = this.timeout) {
      this.rejoinTimer.reset(), this.joinPush.cancelTimeout(), this.state = e$;
      let t2 = () => {
        this.socket.hasLogger() && this.socket.log("channel", `leave ${this.topic}`), this.trigger(ez, "leave");
      }, i2 = new eB(this, eX, eR({}), e10);
      return i2.receive("ok", () => t2()).receive("timeout", () => t2()), i2.send(), this.canPush() || i2.trigger("ok", {}), i2;
    }
    onMessage(e10, t2, i2) {
      return t2;
    }
    isMember(e10, t2, i2, n2) {
      return this.topic === e10 && (!n2 || n2 === this.joinRef() || (this.socket.hasLogger() && this.socket.log("channel", "dropping outdated message", { topic: e10, event: t2, payload: i2, joinRef: n2 }), false));
    }
    joinRef() {
      return this.joinPush.ref;
    }
    rejoin(e10 = this.timeout) {
      this.isLeaving() || (this.socket.leaveOpenTopic(this.topic), this.state = eG, this.joinPush.resend(e10));
    }
    trigger(e10, t2, i2, n2) {
      let r2 = this.onMessage(e10, t2, i2, n2);
      if (t2 && !r2) throw Error("channel onMessage callbacks must return the payload, modified or unmodified");
      let s2 = this.bindings.filter((t3) => t3.event === e10);
      for (let e11 = 0; e11 < s2.length; e11++) s2[e11].callback(r2, i2, n2 || this.joinRef());
    }
    replyEventName(e10) {
      return `chan_reply_${e10}`;
    }
    isClosed() {
      return this.state === eL;
    }
    isErrored() {
      return this.state === eN;
    }
    isJoined() {
      return this.state === eM;
    }
    isJoining() {
      return this.state === eG;
    }
    isLeaving() {
      return this.state === e$;
    }
  }, eV = class {
    static request(e10, t2, i2, n2, r2, s2, a2) {
      if (eP.XDomainRequest) {
        let i3 = new eP.XDomainRequest();
        return this.xdomainRequest(i3, e10, t2, n2, r2, s2, a2);
      }
      if (eP.XMLHttpRequest) {
        let o2 = new eP.XMLHttpRequest();
        return this.xhrRequest(o2, e10, t2, i2, n2, r2, s2, a2);
      }
      if (eP.fetch && eP.AbortController) return this.fetchRequest(e10, t2, i2, n2, r2, s2, a2);
      throw Error("No suitable XMLHttpRequest implementation found");
    }
    static fetchRequest(e10, t2, i2, n2, r2, s2, a2) {
      let o2 = { method: e10, headers: i2, body: n2 }, l2 = null;
      return r2 && (l2 = new AbortController(), setTimeout(() => l2.abort(), r2), o2.signal = l2.signal), eP.fetch(t2, o2).then((e11) => e11.text()).then((e11) => this.parseJSON(e11)).then((e11) => a2 && a2(e11)).catch((e11) => {
        "AbortError" === e11.name && s2 ? s2() : a2 && a2(null);
      }), l2;
    }
    static xdomainRequest(e10, t2, i2, n2, r2, s2, a2) {
      return e10.timeout = r2, e10.open(t2, i2), e10.onload = () => {
        let t3 = this.parseJSON(e10.responseText);
        a2 && a2(t3);
      }, s2 && (e10.ontimeout = s2), e10.onprogress = () => {
      }, e10.send(n2), e10;
    }
    static xhrRequest(e10, t2, i2, n2, r2, s2, a2, o2) {
      for (let [r3, a3] of (e10.open(t2, i2, true), e10.timeout = s2, Object.entries(n2))) e10.setRequestHeader(r3, a3);
      return e10.onerror = () => o2 && o2(null), e10.onreadystatechange = () => {
        4 === e10.readyState && o2 && o2(this.parseJSON(e10.responseText));
      }, a2 && (e10.ontimeout = a2), e10.send(r2), e10;
    }
    static parseJSON(e10) {
      if (!e10 || "" === e10) return null;
      try {
        return JSON.parse(e10);
      } catch {
        return console && console.log("failed to parse JSON response", e10), null;
      }
    }
    static serialize(e10, t2) {
      let i2 = [];
      for (var n2 in e10) {
        if (!Object.prototype.hasOwnProperty.call(e10, n2)) continue;
        let r2 = t2 ? `${t2}[${n2}]` : n2, s2 = e10[n2];
        "object" == typeof s2 ? i2.push(this.serialize(s2, r2)) : i2.push(encodeURIComponent(r2) + "=" + encodeURIComponent(s2));
      }
      return i2.join("&");
    }
    static appendParams(e10, t2) {
      if (0 === Object.keys(t2).length) return e10;
      let i2 = e10.match(/\?/) ? "&" : "?";
      return `${e10}${i2}${this.serialize(t2)}`;
    }
  }, eJ = class {
    constructor(e10, t2) {
      t2 && 2 === t2.length && t2[1].startsWith(eH) && (this.authToken = atob(t2[1].slice(eH.length))), this.endPoint = null, this.token = null, this.skipHeartbeat = true, this.reqs = /* @__PURE__ */ new Set(), this.awaitingBatchAck = false, this.currentBatch = null, this.currentBatchTimer = null, this.batchBuffer = [], this.onopen = function() {
      }, this.onerror = function() {
      }, this.onmessage = function() {
      }, this.onclose = function() {
      }, this.pollEndpoint = this.normalizeEndpoint(e10), this.readyState = 0, setTimeout(() => this.poll(), 0);
    }
    normalizeEndpoint(e10) {
      return e10.replace("ws://", "http://").replace("wss://", "https://").replace(RegExp("(.*)/" + eW), "$1/longpoll");
    }
    endpointURL() {
      return eV.appendParams(this.pollEndpoint, { token: this.token });
    }
    closeAndRetry(e10, t2, i2) {
      this.close(e10, t2, i2), this.readyState = 0;
    }
    ontimeout() {
      this.onerror("timeout"), this.closeAndRetry(1005, "timeout", false);
    }
    isActive() {
      return 1 === this.readyState || 0 === this.readyState;
    }
    poll() {
      let e10 = { Accept: "application/json" };
      this.authToken && (e10["X-Phoenix-AuthToken"] = this.authToken), this.ajax("GET", e10, null, () => this.ontimeout(), (e11) => {
        if (e11) {
          var { status: t2, token: i2, messages: n2 } = e11;
          if (410 === t2 && null !== this.token) {
            this.onerror(410), this.closeAndRetry(3410, "session_gone", false);
            return;
          }
          this.token = i2;
        } else t2 = 0;
        switch (t2) {
          case 200:
            n2.forEach((e12) => {
              setTimeout(() => this.onmessage({ data: e12 }), 0);
            }), this.poll();
            break;
          case 204:
            this.poll();
            break;
          case 410:
            this.readyState = 1, this.onopen({}), this.poll();
            break;
          case 403:
            this.onerror(403), this.close(1008, "forbidden", false);
            break;
          case 0:
          case 500:
            this.onerror(500), this.closeAndRetry(1011, "internal server error", 500);
            break;
          default:
            throw Error(`unhandled poll status ${t2}`);
        }
      });
    }
    send(e10) {
      "string" != typeof e10 && (e10 = ((e11) => {
        let t2 = "", i2 = new Uint8Array(e11), n2 = i2.byteLength;
        for (let e12 = 0; e12 < n2; e12++) t2 += String.fromCharCode(i2[e12]);
        return btoa(t2);
      })(e10)), this.currentBatch ? this.currentBatch.push(e10) : this.awaitingBatchAck ? this.batchBuffer.push(e10) : (this.currentBatch = [e10], this.currentBatchTimer = setTimeout(() => {
        this.batchSend(this.currentBatch), this.currentBatch = null;
      }, 0));
    }
    batchSend(e10, t2 = 0) {
      this.awaitingBatchAck = true;
      let i2 = t2 + 100, n2 = e10.slice(t2, i2);
      this.ajax("POST", { "Content-Type": "application/x-ndjson" }, n2.join("\n"), () => this.onerror("timeout"), (t3) => {
        t3 && 200 === t3.status ? i2 < e10.length ? this.batchSend(e10, i2) : this.batchBuffer.length > 0 ? (this.batchSend(this.batchBuffer), this.batchBuffer = []) : this.awaitingBatchAck = false : (this.awaitingBatchAck = false, this.onerror(t3 && t3.status), this.closeAndRetry(1011, "internal server error", false));
      });
    }
    close(e10, t2, i2) {
      for (let e11 of this.reqs) e11.abort();
      this.readyState = 3;
      let n2 = Object.assign({ code: 1e3, reason: void 0, wasClean: true }, { code: e10, reason: t2, wasClean: i2 });
      this.batchBuffer = [], clearTimeout(this.currentBatchTimer), this.currentBatchTimer = null, "u" > typeof CloseEvent ? this.onclose(new CloseEvent("close", n2)) : this.onclose(n2);
    }
    ajax(e10, t2, i2, n2, r2) {
      let s2, a2 = () => {
        this.reqs.delete(s2), n2();
      };
      s2 = eV.request(e10, this.endpointURL(), t2, i2, this.timeout, a2, (e11) => {
        this.reqs.delete(s2), this.isActive() && r2(e11);
      }), this.reqs.add(s2);
    }
  }, eY = { HEADER_LENGTH: 1, META_LENGTH: 4, KINDS: { push: 0, reply: 1, broadcast: 2 }, encode(e10, t2) {
    return e10.payload.constructor === ArrayBuffer ? t2(this.binaryEncode(e10)) : t2(JSON.stringify([e10.join_ref, e10.ref, e10.topic, e10.event, e10.payload]));
  }, decode(e10, t2) {
    if (e10.constructor === ArrayBuffer) return t2(this.binaryDecode(e10));
    {
      let [i2, n2, r2, s2, a2] = JSON.parse(e10);
      return t2({ join_ref: i2, ref: n2, topic: r2, event: s2, payload: a2 });
    }
  }, binaryEncode(e10) {
    let { join_ref: t2, ref: i2, event: n2, topic: r2, payload: s2 } = e10, a2 = new TextEncoder(), o2 = a2.encode(t2), l2 = a2.encode(i2), c2 = a2.encode(r2), h2 = a2.encode(n2);
    this.assertFieldSize(o2.byteLength, "join_ref"), this.assertFieldSize(l2.byteLength, "ref"), this.assertFieldSize(c2.byteLength, "topic"), this.assertFieldSize(h2.byteLength, "event");
    let d2 = this.META_LENGTH + o2.byteLength + l2.byteLength + c2.byteLength + h2.byteLength, u2 = new ArrayBuffer(this.HEADER_LENGTH + d2), f2 = new Uint8Array(u2), p2 = new DataView(u2), g2 = 0;
    p2.setUint8(g2++, this.KINDS.push), p2.setUint8(g2++, o2.byteLength), p2.setUint8(g2++, l2.byteLength), p2.setUint8(g2++, c2.byteLength), p2.setUint8(g2++, h2.byteLength), f2.set(o2, g2), g2 += o2.byteLength, f2.set(l2, g2), g2 += l2.byteLength, f2.set(c2, g2), g2 += c2.byteLength, f2.set(h2, g2), g2 += h2.byteLength;
    var m2 = new Uint8Array(u2.byteLength + s2.byteLength);
    return m2.set(f2, 0), m2.set(new Uint8Array(s2), u2.byteLength), m2.buffer;
  }, assertFieldSize(e10, t2) {
    if (e10 > 255) throw Error(`unable to convert ${t2} to binary: must be less than or equal to 255 bytes, but is ${e10} bytes`);
  }, binaryDecode(e10) {
    let t2 = new DataView(e10), i2 = t2.getUint8(0), n2 = new TextDecoder();
    switch (i2) {
      case this.KINDS.push:
        return this.decodePush(e10, t2, n2);
      case this.KINDS.reply:
        return this.decodeReply(e10, t2, n2);
      case this.KINDS.broadcast:
        return this.decodeBroadcast(e10, t2, n2);
    }
  }, decodePush(e10, t2, i2) {
    let n2 = t2.getUint8(1), r2 = t2.getUint8(2), s2 = t2.getUint8(3), a2 = this.HEADER_LENGTH + this.META_LENGTH - 1, o2 = i2.decode(e10.slice(a2, a2 + n2));
    a2 += n2;
    let l2 = i2.decode(e10.slice(a2, a2 + r2));
    a2 += r2;
    let c2 = i2.decode(e10.slice(a2, a2 + s2));
    return a2 += s2, { join_ref: o2, ref: null, topic: l2, event: c2, payload: e10.slice(a2, e10.byteLength) };
  }, decodeReply(e10, t2, i2) {
    let n2 = t2.getUint8(1), r2 = t2.getUint8(2), s2 = t2.getUint8(3), a2 = t2.getUint8(4), o2 = this.HEADER_LENGTH + this.META_LENGTH, l2 = i2.decode(e10.slice(o2, o2 + n2));
    o2 += n2;
    let c2 = i2.decode(e10.slice(o2, o2 + r2));
    o2 += r2;
    let h2 = i2.decode(e10.slice(o2, o2 + s2));
    o2 += s2;
    let d2 = i2.decode(e10.slice(o2, o2 + a2));
    return o2 += a2, { join_ref: l2, ref: c2, topic: h2, event: eF, payload: { status: d2, response: e10.slice(o2, e10.byteLength) } };
  }, decodeBroadcast(e10, t2, i2) {
    let n2 = t2.getUint8(1), r2 = t2.getUint8(2), s2 = this.HEADER_LENGTH + 2, a2 = i2.decode(e10.slice(s2, s2 + n2));
    s2 += n2;
    let o2 = i2.decode(e10.slice(s2, s2 + r2));
    return s2 += r2, { join_ref: null, ref: null, topic: a2, event: o2, payload: e10.slice(s2, e10.byteLength) };
  } }, eQ = class {
    constructor(e10, t2 = {}) {
      this.stateChangeCallbacks = { open: [], close: [], error: [], message: [] }, this.channels = [], this.sendBuffer = [], this.ref = 0, this.fallbackRef = null, this.timeout = t2.timeout || 1e4, this.transport = t2.transport || eP.WebSocket || eJ, this.primaryPassedHealthCheck = false, this.longPollFallbackMs = t2.longPollFallbackMs, this.fallbackTimer = null, this.sessionStore = t2.sessionStorage || eP && eP.sessionStorage, this.establishedConnections = 0, this.defaultEncoder = eY.encode.bind(eY), this.defaultDecoder = eY.decode.bind(eY), this.closeWasClean = true, this.disconnecting = false, this.binaryType = t2.binaryType || "arraybuffer", this.connectClock = 1, this.pageHidden = false, this.transport !== eJ ? (this.encode = t2.encode || this.defaultEncoder, this.decode = t2.decode || this.defaultDecoder) : (this.encode = this.defaultEncoder, this.decode = this.defaultDecoder);
      let i2 = null;
      eD && eD.addEventListener && (eD.addEventListener("pagehide", (e11) => {
        this.conn && (this.disconnect(), i2 = this.connectClock);
      }), eD.addEventListener("pageshow", (e11) => {
        i2 === this.connectClock && (i2 = null, this.connect());
      }), eD.addEventListener("visibilitychange", () => {
        "hidden" === document.visibilityState ? this.pageHidden = true : (this.pageHidden = false, this.isConnected() || this.closeWasClean || this.teardown(() => this.connect()));
      })), this.heartbeatIntervalMs = t2.heartbeatIntervalMs || 3e4, this.rejoinAfterMs = (e11) => t2.rejoinAfterMs ? t2.rejoinAfterMs(e11) : [1e3, 2e3, 5e3][e11 - 1] || 1e4, this.reconnectAfterMs = (e11) => t2.reconnectAfterMs ? t2.reconnectAfterMs(e11) : [10, 50, 100, 150, 200, 250, 500, 1e3, 2e3][e11 - 1] || 5e3, this.logger = t2.logger || null, !this.logger && t2.debug && (this.logger = (e11, t3, i3) => {
        console.log(`${e11}: ${t3}`, i3);
      }), this.longpollerTimeout = t2.longpollerTimeout || 2e4, this.params = eR(t2.params || {}), this.endPoint = `${e10}/${eW}`, this.vsn = t2.vsn || "2.0.0", this.heartbeatTimeoutTimer = null, this.heartbeatTimer = null, this.pendingHeartbeatRef = null, this.reconnectTimer = new eq(() => {
        if (this.pageHidden) {
          this.log("Not reconnecting as page is hidden!"), this.teardown();
          return;
        }
        this.teardown(() => this.connect());
      }, this.reconnectAfterMs), this.authToken = t2.authToken && eR(t2.authToken);
    }
    getLongPollTransport() {
      return eJ;
    }
    replaceTransport(e10) {
      this.connectClock++, this.closeWasClean = true, clearTimeout(this.fallbackTimer), this.reconnectTimer.reset(), this.conn && (this.conn.close(), this.conn = null), this.transport = e10;
    }
    protocol() {
      return location.protocol.match(/^https/) ? "wss" : "ws";
    }
    endPointURL() {
      let e10 = eV.appendParams(eV.appendParams(this.endPoint, this.params()), { vsn: this.vsn });
      return "/" !== e10.charAt(0) ? e10 : "/" === e10.charAt(1) ? `${this.protocol()}:${e10}` : `${this.protocol()}://${location.host}${e10}`;
    }
    disconnect(e10, t2, i2) {
      this.connectClock++, this.disconnecting = true, this.closeWasClean = true, clearTimeout(this.fallbackTimer), this.reconnectTimer.reset(), this.teardown(() => {
        this.disconnecting = false, e10 && e10();
      }, t2, i2);
    }
    connect(e10) {
      e10 && (console && console.log("passing params to connect is deprecated. Instead pass :params to the Socket constructor"), this.params = eR(e10)), (!this.conn || this.disconnecting) && (this.longPollFallbackMs && this.transport !== eJ ? this.connectWithFallback(eJ, this.longPollFallbackMs) : this.transportConnect());
    }
    log(e10, t2, i2) {
      this.logger && this.logger(e10, t2, i2);
    }
    hasLogger() {
      return null !== this.logger;
    }
    onOpen(e10) {
      let t2 = this.makeRef();
      return this.stateChangeCallbacks.open.push([t2, e10]), t2;
    }
    onClose(e10) {
      let t2 = this.makeRef();
      return this.stateChangeCallbacks.close.push([t2, e10]), t2;
    }
    onError(e10) {
      let t2 = this.makeRef();
      return this.stateChangeCallbacks.error.push([t2, e10]), t2;
    }
    onMessage(e10) {
      let t2 = this.makeRef();
      return this.stateChangeCallbacks.message.push([t2, e10]), t2;
    }
    ping(e10) {
      if (!this.isConnected()) return false;
      let t2 = this.makeRef(), i2 = Date.now();
      this.push({ topic: "phoenix", event: "heartbeat", payload: {}, ref: t2 });
      let n2 = this.onMessage((r2) => {
        r2.ref === t2 && (this.off([n2]), e10(Date.now() - i2));
      });
      return true;
    }
    transportName(e10) {
      return e10 === eJ ? "LongPoll" : e10.name;
    }
    transportConnect() {
      let e10;
      this.connectClock++, this.closeWasClean = false, this.authToken && (e10 = ["phoenix", `${eH}${btoa(this.authToken()).replace(/=/g, "")}`]), this.conn = new this.transport(this.endPointURL(), e10), this.conn.binaryType = this.binaryType, this.conn.timeout = this.longpollerTimeout, this.conn.onopen = () => this.onConnOpen(), this.conn.onerror = (e11) => this.onConnError(e11), this.conn.onmessage = (e11) => this.onConnMessage(e11), this.conn.onclose = (e11) => this.onConnClose(e11);
    }
    getSession(e10) {
      return this.sessionStore && this.sessionStore.getItem(e10);
    }
    storeSession(e10, t2) {
      this.sessionStore && this.sessionStore.setItem(e10, t2);
    }
    connectWithFallback(e10, t2 = 2500) {
      let i2, n2;
      clearTimeout(this.fallbackTimer);
      let r2 = false, s2 = true, a2 = this.transportName(e10), o2 = (t3) => {
        this.log("transport", `falling back to ${a2}...`, t3), this.off([i2, n2]), s2 = false, this.replaceTransport(e10), this.transportConnect();
      };
      if (this.getSession(`phx:fallback:${a2}`)) return o2("memorized");
      this.fallbackTimer = setTimeout(o2, t2), n2 = this.onError((e11) => {
        this.log("transport", "error", e11), s2 && !r2 && (clearTimeout(this.fallbackTimer), o2(e11));
      }), this.fallbackRef && this.off([this.fallbackRef]), this.fallbackRef = this.onOpen(() => {
        if (r2 = true, !s2) {
          let t3 = this.transportName(e10);
          return this.primaryPassedHealthCheck || this.storeSession(`phx:fallback:${t3}`, "true"), this.log("transport", `established ${t3} fallback`);
        }
        clearTimeout(this.fallbackTimer), this.fallbackTimer = setTimeout(o2, t2), this.ping((e11) => {
          this.log("transport", "connected to primary after", e11), this.primaryPassedHealthCheck = true, clearTimeout(this.fallbackTimer);
        });
      }), this.transportConnect();
    }
    clearHeartbeats() {
      clearTimeout(this.heartbeatTimer), clearTimeout(this.heartbeatTimeoutTimer);
    }
    onConnOpen() {
      this.hasLogger() && this.log("transport", `${this.transportName(this.transport)} connected to ${this.endPointURL()}`), this.closeWasClean = false, this.disconnecting = false, this.establishedConnections++, this.flushSendBuffer(), this.reconnectTimer.reset(), this.resetHeartbeat(), this.stateChangeCallbacks.open.forEach(([, e10]) => e10());
    }
    heartbeatTimeout() {
      this.pendingHeartbeatRef && (this.pendingHeartbeatRef = null, this.hasLogger() && this.log("transport", "heartbeat timeout. Attempting to re-establish connection"), this.triggerChanError(), this.closeWasClean = false, this.teardown(() => this.reconnectTimer.scheduleTimeout(), 1e3, "heartbeat timeout"));
    }
    resetHeartbeat() {
      this.conn && this.conn.skipHeartbeat || (this.pendingHeartbeatRef = null, this.clearHeartbeats(), this.heartbeatTimer = setTimeout(() => this.sendHeartbeat(), this.heartbeatIntervalMs));
    }
    teardown(e10, t2, i2) {
      if (!this.conn) return e10 && e10();
      let n2 = this.conn;
      this.waitForBufferDone(n2, () => {
        t2 ? n2.close(t2, i2 || "") : n2.close(), this.waitForSocketClosed(n2, () => {
          this.conn === n2 && (this.conn.onopen = function() {
          }, this.conn.onerror = function() {
          }, this.conn.onmessage = function() {
          }, this.conn.onclose = function() {
          }, this.conn = null), e10 && e10();
        });
      });
    }
    waitForBufferDone(e10, t2, i2 = 1) {
      5 !== i2 && e10.bufferedAmount ? setTimeout(() => {
        this.waitForBufferDone(e10, t2, i2 + 1);
      }, 150 * i2) : t2();
    }
    waitForSocketClosed(e10, t2, i2 = 1) {
      5 === i2 || 3 === e10.readyState ? t2() : setTimeout(() => {
        this.waitForSocketClosed(e10, t2, i2 + 1);
      }, 150 * i2);
    }
    onConnClose(e10) {
      this.conn && (this.conn.onclose = () => {
      });
      let t2 = e10 && e10.code;
      this.hasLogger() && this.log("transport", "close", e10), this.triggerChanError(), this.clearHeartbeats(), this.closeWasClean || 1e3 === t2 || this.reconnectTimer.scheduleTimeout(), this.stateChangeCallbacks.close.forEach(([, t3]) => t3(e10));
    }
    onConnError(e10) {
      this.hasLogger() && this.log("transport", "error", e10);
      let t2 = this.transport, i2 = this.establishedConnections;
      this.stateChangeCallbacks.error.forEach(([, n2]) => {
        n2(e10, t2, i2);
      }), (t2 === this.transport || i2 > 0) && this.triggerChanError();
    }
    triggerChanError() {
      this.channels.forEach((e10) => {
        e10.isErrored() || e10.isLeaving() || e10.isClosed() || e10.trigger(eU);
      });
    }
    connectionState() {
      switch (this.conn && this.conn.readyState) {
        case 0:
          return "connecting";
        case 1:
          return "open";
        case 2:
          return "closing";
        default:
          return "closed";
      }
    }
    isConnected() {
      return "open" === this.connectionState();
    }
    remove(e10) {
      this.off(e10.stateChangeRefs), this.channels = this.channels.filter((t2) => t2 !== e10);
    }
    off(e10) {
      for (let t2 in this.stateChangeCallbacks) this.stateChangeCallbacks[t2] = this.stateChangeCallbacks[t2].filter(([t3]) => -1 === e10.indexOf(t3));
    }
    channel(e10, t2 = {}) {
      let i2 = new eK(e10, t2, this);
      return this.channels.push(i2), i2;
    }
    push(e10) {
      if (this.hasLogger()) {
        let { topic: t2, event: i2, payload: n2, ref: r2, join_ref: s2 } = e10;
        this.log("push", `${t2} ${i2} (${s2}, ${r2})`, n2);
      }
      this.isConnected() ? this.encode(e10, (e11) => this.conn.send(e11)) : this.sendBuffer.push(() => this.encode(e10, (e11) => this.conn.send(e11)));
    }
    makeRef() {
      let e10 = this.ref + 1;
      return e10 === this.ref ? this.ref = 0 : this.ref = e10, this.ref.toString();
    }
    sendHeartbeat() {
      (!this.pendingHeartbeatRef || this.isConnected()) && (this.pendingHeartbeatRef = this.makeRef(), this.push({ topic: "phoenix", event: "heartbeat", payload: {}, ref: this.pendingHeartbeatRef }), this.heartbeatTimeoutTimer = setTimeout(() => this.heartbeatTimeout(), this.heartbeatIntervalMs));
    }
    flushSendBuffer() {
      this.isConnected() && this.sendBuffer.length > 0 && (this.sendBuffer.forEach((e10) => e10()), this.sendBuffer = []);
    }
    onConnMessage(e10) {
      this.decode(e10.data, (e11) => {
        let { topic: t2, event: i2, payload: n2, ref: r2, join_ref: s2 } = e11;
        r2 && r2 === this.pendingHeartbeatRef && (this.clearHeartbeats(), this.pendingHeartbeatRef = null, this.heartbeatTimer = setTimeout(() => this.sendHeartbeat(), this.heartbeatIntervalMs)), this.hasLogger() && this.log("receive", `${n2.status || ""} ${t2} ${i2} ${r2 && "(" + r2 + ")" || ""}`, n2);
        for (let e12 = 0; e12 < this.channels.length; e12++) {
          let a2 = this.channels[e12];
          a2.isMember(t2, i2, n2, s2) && a2.trigger(i2, n2, r2, s2);
        }
        for (let t3 = 0; t3 < this.stateChangeCallbacks.message.length; t3++) {
          let [, i3] = this.stateChangeCallbacks.message[t3];
          i3(e11);
        }
      });
    }
    leaveOpenTopic(e10) {
      let t2 = this.channels.find((t3) => t3.topic === e10 && (t3.isJoined() || t3.isJoining()));
      t2 && (this.hasLogger() && this.log("transport", `leaving duplicate topic "${e10}"`), t2.leave());
    }
  }, eZ = class extends Error {
    response;
    constructor(e10, t2) {
      super(`Request failed with status code ${e10.status}`), this.name = "ApiRequestError", this.response = { status: e10.status, data: t2 };
    }
  }, e0 = class {
    host;
    apiKey;
    userToken;
    branch;
    fetchClient;
    defaultHeaders;
    socket;
    pageVisibility;
    unstableConnectionCount = 0;
    socketOpenedAt = null;
    awaitingReconnect = false;
    constructor(e10) {
      this.host = e10.host, this.apiKey = e10.apiKey, this.userToken = e10.userToken || null, this.branch = e10.branch || null, this.fetchClient = this.getFetchClient(), this.defaultHeaders = this.compactHeaders({ Accept: "application/json", "Content-Type": "application/json", Authorization: `Bearer ${this.apiKey}`, "X-Knock-User-Token": this.userToken, "X-Knock-Client": this.getKnockClientHeader(), "X-Knock-Branch": this.branch }), "u" > typeof window && (this.socket = new eQ(`${this.host.replace("http", "ws")}/ws/v1`, { params: { user_token: this.userToken, api_key: this.apiKey, branch_slug: this.branch }, reconnectAfterMs: (e11) => s(Math.max(e11, this.unstableConnectionCount), { baseDelayMs: 1e3, maxDelayMs: 6e5 }), rejoinAfterMs: (e11) => s(e11, { baseDelayMs: 1e3, maxDelayMs: 6e4 }) }), this.trackConnectionStability(this.socket), "function" == typeof window.addEventListener && window.addEventListener("online", this.handleOnline), false !== e10.disconnectOnPageHidden && (this.pageVisibility = new eA(this.socket)));
    }
    trackConnectionStability(e10) {
      e10.onOpen(() => {
        this.awaitingReconnect = false, this.socketOpenedAt = Date.now();
      }), e10.onClose((e11) => {
        let t2 = this.socketOpenedAt;
        this.socketOpenedAt = null, this.awaitingReconnect = !e11?.wasClean, null !== t2 && Date.now() - t2 >= 3e4 ? this.unstableConnectionCount = 0 : e11?.wasClean || (this.unstableConnectionCount = Math.min(this.unstableConnectionCount + 1, 15));
      });
    }
    handleOnline = () => {
      let e10 = this.socket;
      e10 && (!this.awaitingReconnect || e10.isConnected() || "u" > typeof document && document.hidden || e10.disconnect(() => e10.connect()));
    };
    async makeRequest(e10) {
      try {
        let t2 = await this.requestWithRetries(e10), i2 = await this.parseResponseBody(t2);
        return { statusCode: t2.ok ? "ok" : "error", body: i2, error: t2.ok ? void 0 : new eZ(t2, i2), status: t2.status };
      } catch (t2) {
        console.error(t2);
        let e11 = t2?.response;
        return { statusCode: "error", status: e11?.status ?? 500, body: e11?.data, error: t2 };
      }
    }
    async requestWithRetries(e10) {
      let t2;
      for (let i2 = 0; i2 <= 3; i2++) {
        let n2 = 0;
        try {
          let i3 = await this.fetchClient(this.buildUrl(e10.url, e10.params), this.buildRequestInit(e10));
          if (!(!i3.ok && this.canRetryRequest({ response: i3 }))) return i3;
          n2 = this.getRetryAfterMs(i3), t2 = new eZ(i3, await this.parseResponseBody(i3));
        } catch (e11) {
          if (t2 = e11, !this.canRetryRequest(e11)) throw e11;
        }
        i2 < 3 && await this.delay(this.getRetryDelay(i2 + 1, n2));
      }
      throw t2;
    }
    buildRequestInit(e10) {
      return { method: e10.method, headers: { ...this.defaultHeaders, ...this.compactHeaders(e10.headers) }, body: void 0 === e10.data ? void 0 : JSON.stringify(e10.data), signal: e10.signal };
    }
    buildUrl(e10 = "", t2) {
      let i2 = new URL(e10, this.host);
      return t2 && (t2 instanceof URLSearchParams ? t2.forEach((e11, t3) => {
        i2.searchParams.append(t3, e11);
      }) : "object" == typeof t2 && Object.entries(t2).forEach(([e11, t3]) => {
        this.appendSearchParam(i2.searchParams, e11, t3);
      })), i2.toString();
    }
    appendSearchParam(e10, t2, i2) {
      if (null != i2) {
        if (Array.isArray(i2)) return void i2.forEach((i3) => {
          this.appendSearchParam(e10, `${t2}[]`, i3);
        });
        if (i2 instanceof Date) return void e10.append(t2, i2.toISOString());
        if ("object" == typeof i2) return void Object.entries(i2).forEach(([i3, n2]) => {
          this.appendSearchParam(e10, `${t2}[${i3}]`, n2);
        });
        e10.append(t2, String(i2));
      }
    }
    async parseResponseBody(e10) {
      if (204 === e10.status) return;
      let t2 = await e10.text();
      if (t2) try {
        return JSON.parse(t2);
      } catch {
        return t2;
      }
    }
    delay(e10) {
      return new Promise((t2) => setTimeout(t2, e10));
    }
    getRetryDelay(e10, t2 = 0) {
      let i2 = Math.max(Math.min(100 * 2 ** e10, 3e4), t2);
      return i2 + 0.2 * i2 * Math.random();
    }
    getRetryAfterMs(e10) {
      let t2 = e10.headers.get("retry-after");
      if (!t2) return 0;
      let i2 = Number(t2);
      if (!Number.isNaN(i2)) return Math.max(0, 1e3 * i2);
      let n2 = new Date(t2).valueOf();
      return Number.isNaN(n2) ? 0 : Math.max(0, n2 - Date.now());
    }
    getFetchClient() {
      return "function" == typeof globalThis.fetch ? globalThis.fetch.bind(globalThis) : () => Promise.reject(Error("Fetch is not available in this environment. Please provide a native fetch implementation."));
    }
    teardown() {
      this.pageVisibility?.teardown(), "u" > typeof window && "function" == typeof window.removeEventListener && window.removeEventListener("online", this.handleOnline), this.socket?.disconnect();
    }
    canRetryRequest(e10) {
      if (this.isFetchNetworkError(e10)) return true;
      let t2 = e10?.response;
      return !!t2 && (t2.status >= 500 && t2.status <= 599 || 429 === t2.status);
    }
    isFetchNetworkError(e10) {
      return e10 instanceof TypeError || "u" > typeof DOMException && e10 instanceof DOMException && "NetworkError" === e10.name;
    }
    compactHeaders(e10) {
      let t2 = {};
      return e10 && (e10 instanceof Headers ? e10.forEach((e11, i2) => {
        t2[i2] = e11;
      }) : Array.isArray(e10) ? e10.forEach(([e11, i2]) => {
        t2[e11] = i2;
      }) : Object.entries(e10).forEach(([e11, i2]) => {
        null != i2 && (t2[e11] = String(i2));
      })), t2;
    }
    getKnockClientHeader() {
      return "Knock/ClientJS 0.22.2";
    }
  }, e1 = class {
    knock;
    constructor(e10) {
      this.knock = e10;
    }
    async get(e10) {
      let t2 = await this.knock.client().makeRequest({ method: "GET", url: `/v1/messages/${e10}` });
      return this.handleResponse(t2);
    }
    async updateStatus(e10, t2, i2) {
      let n2 = "interacted" === t2 && i2 ? { metadata: i2.metadata } : void 0, r2 = await this.knock.client().makeRequest({ method: "PUT", url: `/v1/messages/${e10}/${t2}`, data: n2 });
      return this.handleResponse(r2);
    }
    async removeStatus(e10, t2) {
      let i2 = await this.knock.client().makeRequest({ method: "DELETE", url: `/v1/messages/${e10}/${t2}` });
      return this.handleResponse(i2);
    }
    async batchUpdateStatuses(e10, t2, i2) {
      if (!this.knock.isAuthenticated()) return this.knock.log("[Messages] User is not authenticated, skipping batchUpdateStatuses"), [];
      let n2 = "interacted" === t2 && i2 ? { metadata: i2.metadata } : {}, r2 = await this.knock.client().makeRequest({ method: "POST", url: `/v1/messages/batch/${t2}`, data: { message_ids: e10, ...n2 } });
      return this.handleResponse(r2);
    }
    async bulkUpdateAllStatusesInChannel({ channelId: e10, status: t2, options: i2 }) {
      let n2 = await this.knock.client().makeRequest({ method: "POST", url: `/v1/channels/${e10}/messages/bulk/${t2}`, data: i2 });
      return this.handleResponse(n2);
    }
    handleResponse(e10) {
      if ("error" === e10.statusCode) {
        if (e10.error?.response?.status < 500) return e10.error || e10.body;
        throw Error(e10.error || e10.body);
      }
      return e10.body;
    }
  }, e2 = class {
    instance;
    constructor(e10) {
      this.instance = e10;
    }
    async authCheck({ tenant: e10, knockChannelId: t2 }) {
      if (!this.instance.isAuthenticated()) return this.instance.log("[MsTeams] User is not authenticated, skipping authCheck"), { connection: { ok: false } };
      let i2 = await this.instance.client().makeRequest({ method: "GET", url: `/v1/providers/ms-teams/${t2}/auth_check`, params: { ms_teams_tenant_object: { object_id: e10, collection: _ }, channel_id: t2 } });
      return this.handleResponse(i2);
    }
    async getTeams(e10) {
      if (!this.instance.isAuthenticated()) return this.instance.log("[MsTeams] User is not authenticated, skipping getTeams"), { ms_teams_teams: [], skip_token: null };
      let { knockChannelId: t2, tenant: i2 } = e10, n2 = e10.queryOptions || {}, r2 = await this.instance.client().makeRequest({ method: "GET", url: `/v1/providers/ms-teams/${t2}/teams`, params: { ms_teams_tenant_object: { object_id: i2, collection: _ }, query_options: { $filter: n2.$filter, $select: n2.$select, $top: n2.$top, $skiptoken: n2.$skiptoken } } });
      return this.handleResponse(r2);
    }
    async getChannels(e10) {
      if (!this.instance.isAuthenticated()) return this.instance.log("[MsTeams] User is not authenticated, skipping getChannels"), { ms_teams_channels: [] };
      let { knockChannelId: t2, teamId: i2, tenant: n2 } = e10, r2 = e10.queryOptions || {}, s2 = await this.instance.client().makeRequest({ method: "GET", url: `/v1/providers/ms-teams/${t2}/channels`, params: { ms_teams_tenant_object: { object_id: n2, collection: _ }, team_id: i2, query_options: { $filter: r2.$filter, $select: r2.$select } } });
      return this.handleResponse(s2);
    }
    async revokeAccessToken({ tenant: e10, knockChannelId: t2 }) {
      let i2 = await this.instance.client().makeRequest({ method: "PUT", url: `/v1/providers/ms-teams/${t2}/revoke_access`, params: { ms_teams_tenant_object: { object_id: e10, collection: _ }, channel_id: t2 } });
      return this.handleResponse(i2);
    }
    handleResponse(e10) {
      if ("error" === e10.statusCode) {
        if (e10.error?.response?.status < 500) return e10.error || e10.body;
        throw Error(e10.error || e10.body);
      }
      return e10.body;
    }
  }, e5 = class {
    instance;
    constructor(e10) {
      this.instance = e10;
    }
    async getChannelData({ collection: e10, objectId: t2, channelId: i2 }) {
      let n2 = await this.instance.client().makeRequest({ method: "GET", url: `/v1/objects/${e10}/${t2}/channel_data/${i2}` });
      return this.handleResponse(n2);
    }
    async setChannelData({ objectId: e10, collection: t2, channelId: i2, data: n2 }) {
      let r2 = await this.instance.client().makeRequest({ method: "PUT", url: `v1/objects/${t2}/${e10}/channel_data/${i2}`, data: { data: n2 } });
      return this.handleResponse(r2);
    }
    handleResponse(e10) {
      if ("error" === e10.statusCode) throw Error(e10.error || e10.body);
      return e10.body;
    }
  }, e3 = "default";
  function e4(e10) {
    return "object" == typeof e10 ? e10 : { subscribed: e10 };
  }
  var e8 = class {
    instance;
    constructor(e10) {
      this.instance = e10;
    }
    async getAll() {
      this.instance.failIfNotAuthenticated();
      let e10 = await this.instance.client().makeRequest({ method: "GET", url: `/v1/users/${this.instance.userId}/preferences` });
      return this.handleResponse(e10);
    }
    async get(e10 = {}) {
      this.instance.failIfNotAuthenticated();
      let t2 = e10.preferenceSet || e3, i2 = await this.instance.client().makeRequest({ method: "GET", url: `/v1/users/${this.instance.userId}/preferences/${t2}` });
      return this.handleResponse(i2);
    }
    async set(e10, t2 = {}) {
      this.instance.failIfNotAuthenticated();
      let i2 = t2.preferenceSet || e3, n2 = await this.instance.client().makeRequest({ method: "PUT", url: `/v1/users/${this.instance.userId}/preferences/${i2}`, data: e10 });
      return this.handleResponse(n2);
    }
    async setChannelTypes(e10, t2 = {}) {
      this.instance.failIfNotAuthenticated();
      let i2 = t2.preferenceSet || e3, n2 = await this.instance.client().makeRequest({ method: "PUT", url: `/v1/users/${this.instance.userId}/preferences/${i2}/channel_types`, data: e10 });
      return this.handleResponse(n2);
    }
    async setChannelType(e10, t2, i2 = {}) {
      this.instance.failIfNotAuthenticated();
      let n2 = i2.preferenceSet || e3, r2 = await this.instance.client().makeRequest({ method: "PUT", url: `/v1/users/${this.instance.userId}/preferences/${n2}/channel_types/${e10}`, data: { subscribed: t2 } });
      return this.handleResponse(r2);
    }
    async setWorkflows(e10, t2 = {}) {
      this.instance.failIfNotAuthenticated();
      let i2 = t2.preferenceSet || e3, n2 = await this.instance.client().makeRequest({ method: "PUT", url: `/v1/users/${this.instance.userId}/preferences/${i2}/workflows`, data: e10 });
      return this.handleResponse(n2);
    }
    async setWorkflow(e10, t2, i2 = {}) {
      this.instance.failIfNotAuthenticated();
      let n2 = i2.preferenceSet || e3, r2 = e4(t2), s2 = await this.instance.client().makeRequest({ method: "PUT", url: `/v1/users/${this.instance.userId}/preferences/${n2}/workflows/${e10}`, data: r2 });
      return this.handleResponse(s2);
    }
    async setCategories(e10, t2 = {}) {
      this.instance.failIfNotAuthenticated();
      let i2 = t2.preferenceSet || e3, n2 = await this.instance.client().makeRequest({ method: "PUT", url: `/v1/users/${this.instance.userId}/preferences/${i2}/categories`, data: e10 });
      return this.handleResponse(n2);
    }
    async setCategory(e10, t2, i2 = {}) {
      this.instance.failIfNotAuthenticated();
      let n2 = i2.preferenceSet || e3, r2 = e4(t2), s2 = await this.instance.client().makeRequest({ method: "PUT", url: `/v1/users/${this.instance.userId}/preferences/${n2}/categories/${e10}`, data: r2 });
      return this.handleResponse(s2);
    }
    handleResponse(e10) {
      if ("error" === e10.statusCode) throw Error(e10.error || e10.body);
      return e10.body;
    }
  }, e7 = class {
    instance;
    constructor(e10) {
      this.instance = e10;
    }
    async authCheck({ tenant: e10, knockChannelId: t2 }) {
      if (!this.instance.isAuthenticated()) return this.instance.log("[Slack] User is not authenticated, skipping authCheck"), { connection: { ok: false } };
      let i2 = await this.instance.client().makeRequest({ method: "GET", url: `/v1/providers/slack/${t2}/auth_check`, params: { access_token_object: { object_id: e10, collection: _ }, channel_id: t2 } });
      return this.handleResponse(i2);
    }
    async getChannels(e10) {
      if (!this.instance.isAuthenticated()) return this.instance.log("[Slack] User is not authenticated, skipping getChannels"), { slack_channels: [], next_cursor: null };
      let { knockChannelId: t2, tenant: i2 } = e10, n2 = e10.queryOptions || {}, r2 = await this.instance.client().makeRequest({ method: "GET", url: `/v1/providers/slack/${t2}/channels`, params: { access_token_object: { object_id: i2, collection: _ }, channel_id: t2, query_options: { cursor: n2.cursor, limit: n2.limit, exclude_archived: n2.excludeArchived, team_id: n2.teamId, types: n2.types } } });
      return this.handleResponse(r2);
    }
    async revokeAccessToken({ tenant: e10, knockChannelId: t2 }) {
      let i2 = await this.instance.client().makeRequest({ method: "PUT", url: `/v1/providers/slack/${t2}/revoke_access`, params: { access_token_object: { object_id: e10, collection: _ }, channel_id: t2 } });
      return this.handleResponse(i2);
    }
    handleResponse(e10) {
      if ("error" === e10.statusCode) {
        if (e10.error?.response?.status < 500) return e10.error || e10.body;
        throw Error(e10.error || e10.body);
      }
      return e10.body;
    }
  }, e6 = class extends Error {
  };
  e6.prototype.name = "InvalidTokenError";
  var e9 = (e10) => {
    if ("string" != typeof e10) throw new e6("Invalid token specified: must be a string");
    let t2 = e10.split(".")[1];
    if ("string" != typeof t2) throw new e6("Invalid token specified: missing part #2");
    let i2 = ((e11) => {
      try {
        let t3 = e11.replace(/-/g, "+").replace(/_/g, "/"), i3 = t3.length % 4;
        if (1 === i3) throw Error("base64 string is not of the correct length");
        let n2 = t3 + "=".repeat((4 - i3) % 4);
        try {
          return decodeURIComponent(atob(n2).replace(/(.)/g, (e12) => "%" + e12.charCodeAt(0).toString(16).toUpperCase().padStart(2, "0")));
        } catch {
          return atob(n2);
        }
      } catch (e12) {
        throw new e6(`Invalid token specified: invalid base64 for part #2 (${e12 instanceof Error ? e12.message : String(e12)})`);
      }
    })(t2);
    try {
      return JSON.parse(i2);
    } catch (e11) {
      throw new e6(`Invalid token specified: invalid json for part #2 (${e11 instanceof Error ? e11.message : String(e11)})`);
    }
  }, te = class {
    apiKey;
    host;
    apiClient = null;
    userId;
    userToken;
    logLevel;
    branch;
    disconnectOnPageHidden;
    tokenExpirationTimer = null;
    feeds = new C(this);
    objects = new e5(this);
    preferences = new e8(this);
    slack = new e7(this);
    msTeams = new e2(this);
    user = new eE(this);
    messages = new e1(this);
    authStore = new f({ status: "unauthenticated", userId: void 0, userToken: void 0 });
    constructor(e10, t2 = {}) {
      if (this.apiKey = e10, this.host = t2.host || "https://api.knock.app", this.logLevel = t2.logLevel, this.branch = t2.branch || void 0, this.disconnectOnPageHidden = t2.disconnectOnPageHidden, this.log("Initialized Knock instance"), this.apiKey && this.apiKey.startsWith("sk_")) throw Error("[Knock] You are using your secret API key on the client. Please use the public key.");
    }
    client() {
      return this.apiClient ||= this.createApiClient(), this.apiClient;
    }
    authenticate(e10, t2, i2) {
      let n2 = false, r2 = this.apiClient, s2 = this.getUserId(e10), a2 = i2?.identificationStrategy || "inline";
      if ((this.userId !== s2 || this.userToken !== t2) && (r2 || this.feeds.hasInstances()) && (this.log("userId or userToken changed; reinitializing connections"), this.feeds.teardownInstances(), this.teardown(), n2 = true), this.userId = s2, this.userToken = t2, this.log(`Authenticated with userId ${s2}`), this.userToken && i2?.onUserTokenExpiring instanceof Function && this.maybeScheduleUserTokenExpiration(i2.onUserTokenExpiring, i2.timeBeforeExpirationInMs), n2 && (this.apiClient = this.createApiClient(), this.feeds.reinitializeInstances(), this.log("Reinitialized real-time connections")), this.syncAuthState(), "skip" === a2) return void this.log("Skipping inline user identification");
      if ("inline" === a2 && "object" == typeof e10 && e10?.id) {
        this.log(`Identifying user ${e10.id} inline`);
        let { id: t3, ...i3 } = e10;
        this.user.identify(i3).catch((t4) => {
          let i4 = t4 instanceof Error ? t4.message : "Unknown error";
          this.log(`Error identifying user ${e10.id} inline:
${i4}`);
        });
      }
    }
    failIfNotAuthenticated() {
      if (!this.isAuthenticated()) throw Error("Not authenticated. Please call `authenticate` first.");
    }
    isAuthenticated(e10 = false) {
      return e10 ? !!(this.userId && this.userToken) : !!this.userId;
    }
    get authStatus() {
      return this.authStore.state.status;
    }
    logout() {
      this.log("Logging out and tearing down connections"), this.feeds.teardownInstances(), this.teardown(), this.userId = void 0, this.userToken = void 0, this.apiClient = null, this.syncAuthState();
    }
    teardown() {
      this.tokenExpirationTimer &&= (clearTimeout(this.tokenExpirationTimer), null), this.apiClient?.teardown();
    }
    syncAuthState() {
      let e10 = this.isAuthenticated() ? "authenticated" : "unauthenticated";
      this.authStore.setState((t2) => t2.status === e10 && t2.userId === this.userId && t2.userToken === this.userToken ? t2 : { status: e10, userId: this.userId, userToken: this.userToken });
    }
    log(e10, t2 = false) {
      ("debug" === this.logLevel || t2) && console.log(`[Knock] ${e10}`);
    }
    createApiClient() {
      return new e0({ apiKey: this.apiKey, host: this.host, userToken: this.userToken, branch: this.branch, disconnectOnPageHidden: this.disconnectOnPageHidden });
    }
    async maybeScheduleUserTokenExpiration(e10, t2 = 3e4) {
      if (!this.userToken) return;
      let i2 = e9(this.userToken), n2 = (i2.exp ?? 0) * 1e3, r2 = Date.now();
      if (!n2 || n2 <= r2) return;
      this.tokenExpirationTimer &&= (clearTimeout(this.tokenExpirationTimer), null);
      let s2 = setTimeout(async () => {
        let r3 = await e10(this.userToken, i2);
        if (this.tokenExpirationTimer === s2 && "string" == typeof r3) {
          if (!this.refreshMakesProgress(r3, n2, t2)) return void this.log("Refreshed user token expires too soon to schedule another refresh; not re-authenticating", true);
          this.authenticate(this.userId, r3, { onUserTokenExpiring: e10, timeBeforeExpirationInMs: t2 });
        }
      }, Math.max(n2 - t2 - r2, 1e3));
      this.tokenExpirationTimer = s2;
    }
    refreshMakesProgress(e10, t2, i2) {
      let n2;
      try {
        n2 = (e9(e10).exp ?? 0) * 1e3;
      } catch {
        return true;
      }
      return !n2 || !(n2 <= t2) && n2 - i2 - Date.now() > 0;
    }
    getUserId(e10) {
      return "string" != typeof e10 && e10 ? e10?.id ? e10.id : void 0 : e10;
    }
  };
  e.s(["f", 0, te], 551165);
  var tt = e.i(367792);
  async function ti() {
    let e10 = await fetch(`${tt.S.API_HOST}/knock/token`, { credentials: "include" });
    if (!e10.ok) throw Error(`Failed to fetch Knock user token: ${e10.status}`);
    return (await e10.json()).token;
  }
  e.s(["f", 0, ti], 505517);
}, 77884, 755981, 507613, (e) => {
  "use strict";
  e.s(["f", 0, function(e2, t2, i2, n2) {
    let r = i2 ? i2.call(n2, e2, t2) : void 0;
    if (void 0 !== r) return !!r;
    if (e2 === t2) return true;
    if ("object" != typeof e2 || !e2 || "object" != typeof t2 || !t2) return false;
    let s = Object.keys(e2), a = Object.keys(t2);
    if (s.length !== a.length) return false;
    let o = Object.prototype.hasOwnProperty.bind(t2);
    for (let a2 = 0; a2 < s.length; a2++) {
      let l = s[a2];
      if (!o(l)) return false;
      let c = e2[l], h = t2[l];
      if (false === (r = i2 ? i2.call(n2, c, h, l) : void 0) || void 0 === r && c !== h) return false;
    }
    return true;
  }], 77884), e.s(["f", 0, function(e2) {
    return null !== e2 && "object" == typeof e2 && Object.prototype.hasOwnProperty.call(e2, "current");
  }], 755981);
  var t = e.i(72021), i = e.i(191788);
  function n(e2, t2) {
    "function" == typeof e2 ? e2(t2) : e2.current = t2;
  }
  e.s(["f", 0, function(e2) {
    let r = {};
    return Object.keys(e2).forEach((s) => {
      let a = e2[s];
      if (s.endsWith("Ref")) r[s] = e2[s];
      else {
        let e3 = (e4 = null, r2 = null) => {
          var s2, o;
          let l;
          return (0, i.isValidElement)(e4) ? (!(function(e5) {
            if ("string" == typeof e5.type) return;
            let t2 = e5.type.displayName || e5.type.name || "the component";
            throw Error(`Only native element nodes can now be passed to React DnD connectors.You can either wrap ${t2} into a <div>, or turn it into a drag source or a drop target itself.`);
          })(e4), s2 = e4, o = r2 ? (e5) => a(e5, r2) : a, l = s2.ref, ((0, t.f)("string" != typeof l, "Cannot connect React DnD to an element with an existing string ref. Please convert it to use a callback ref instead, or wrap it into a <span> or <div>. Read more: https://reactjs.org/docs/refs-and-the-dom.html#callback-refs"), l) ? (0, i.cloneElement)(s2, { ref: (e5) => {
            n(l, e5), n(o, e5);
          } }) : (0, i.cloneElement)(s2, { ref: o })) : (a(e4, r2), e4);
        };
        r[s] = () => e3;
      }
    }), r;
  }], 507613);
}, 653032, (e, t, i) => {
  var n = e.i(350461);
  !(function() {
    var i2 = Object.hasOwnProperty, r = Array.isArray ? Array.isArray : function(e2) {
      return "[object Array]" === Object.prototype.toString.call(e2);
    }, s = "object" == typeof n.default && "function" == typeof n.default.nextTick, a = "function" == typeof Symbol, o = "object" == typeof Reflect, l = "function" == typeof setImmediate ? setImmediate : setTimeout, c = a ? o && "function" == typeof Reflect.ownKeys ? Reflect.ownKeys : function(e2) {
      var t2 = Object.getOwnPropertyNames(e2);
      return t2.push.apply(t2, Object.getOwnPropertySymbols(e2)), t2;
    } : Object.keys;
    function h() {
      this._events = {}, this._conf && d.call(this, this._conf);
    }
    function d(e2) {
      e2 && (this._conf = e2, e2.delimiter && (this.delimiter = e2.delimiter), void 0 !== e2.maxListeners && (this._maxListeners = e2.maxListeners), e2.wildcard && (this.wildcard = e2.wildcard), e2.newListener && (this._newListener = e2.newListener), e2.removeListener && (this._removeListener = e2.removeListener), e2.verboseMemoryLeak && (this.verboseMemoryLeak = e2.verboseMemoryLeak), e2.ignoreErrors && (this.ignoreErrors = e2.ignoreErrors), this.wildcard && (this.listenerTree = {}));
    }
    function u(e2, t2) {
      var i3 = "(node) warning: possible EventEmitter memory leak detected. " + e2 + " listeners added. Use emitter.setMaxListeners() to increase limit.";
      if (this.verboseMemoryLeak && (i3 += " Event name: " + t2 + "."), void 0 !== n.default && n.default.emitWarning) {
        var r2 = Error(i3);
        r2.name = "MaxListenersExceededWarning", r2.emitter = this, r2.count = e2, n.default.emitWarning(r2);
      } else console.error(i3), console.trace && console.trace();
    }
    var f = function(e2, t2, i3) {
      var n2 = arguments.length;
      switch (n2) {
        case 0:
          return [];
        case 1:
          return [e2];
        case 2:
          return [e2, t2];
        case 3:
          return [e2, t2, i3];
        default:
          for (var r2 = Array(n2); n2--; ) r2[n2] = arguments[n2];
          return r2;
      }
    };
    function p(e2, t2) {
      for (var i3 = {}, n2 = e2.length, r2 = t2 ? t2.length : 0, s2 = 0; s2 < n2; s2++) i3[e2[s2]] = s2 < r2 ? t2[s2] : void 0;
      return i3;
    }
    function g(e2, t2, i3) {
      if (this._emitter = e2, this._target = t2, this._listeners = {}, this._listenersCount = 0, (i3.on || i3.off) && (n2 = i3.on, r2 = i3.off), t2.addEventListener ? (n2 = t2.addEventListener, r2 = t2.removeEventListener) : t2.addListener ? (n2 = t2.addListener, r2 = t2.removeListener) : t2.on && (n2 = t2.on, r2 = t2.off), !n2 && !r2) throw Error("target does not implement any known event API");
      if ("function" != typeof n2) throw TypeError("on method must be a function");
      if ("function" != typeof r2) throw TypeError("off method must be a function");
      this._on = n2, this._off = r2;
      var n2, r2, s2 = e2._observers;
      s2 ? s2.push(this) : e2._observers = [this];
    }
    function m(e2, t2, n2, r2) {
      var s2, a2, o2, l2 = Object.assign({}, t2);
      if (!e2) return l2;
      if ("object" != typeof e2) throw TypeError("options must be an object");
      var c2 = Object.keys(e2), h2 = c2.length;
      function d2(e3) {
        throw Error('Invalid "' + s2 + '" option value' + (e3 ? ". Reason: " + e3 : ""));
      }
      for (var u2 = 0; u2 < h2; u2++) {
        if (s2 = c2[u2], !r2 && !i2.call(t2, s2)) throw Error('Unknown "' + s2 + '" option');
        void 0 !== (a2 = e2[s2]) && (o2 = n2[s2], l2[s2] = o2 ? o2(a2, d2) : a2);
      }
      return l2;
    }
    function y(e2, t2) {
      return "function" == typeof e2 && e2.hasOwnProperty("prototype") || t2("value must be a constructor"), e2;
    }
    function b(e2) {
      var t2 = "value must be type of " + e2.join("|"), i3 = e2.length, n2 = e2[0], r2 = e2[1];
      return 1 === i3 ? function(e3, i4) {
        if (typeof e3 === n2) return e3;
        i4(t2);
      } : 2 === i3 ? function(e3, i4) {
        var s2 = typeof e3;
        if (s2 === n2 || s2 === r2) return e3;
        i4(t2);
      } : function(n3, r3) {
        for (var s2 = typeof n3, a2 = i3; a2-- > 0; ) if (s2 === e2[a2]) return n3;
        r3(t2);
      };
    }
    Object.assign(g.prototype, { subscribe: function(e2, t2, i3) {
      var n2 = this, r2 = this._target, s2 = this._emitter, a2 = this._listeners, o2 = function() {
        var n3 = f.apply(null, arguments), a3 = { data: n3, name: t2, original: e2 };
        if (i3) {
          false !== i3.call(r2, a3) && s2.emit.apply(s2, [a3.name].concat(n3));
          return;
        }
        s2.emit.apply(s2, [t2].concat(n3));
      };
      if (a2[e2]) throw Error("Event '" + e2 + "' is already listening");
      this._listenersCount++, s2._newListener && s2._removeListener && !n2._onNewListener ? (this._onNewListener = function(i4) {
        i4 === t2 && null === a2[e2] && (a2[e2] = o2, n2._on.call(r2, e2, o2));
      }, s2.on("newListener", this._onNewListener), this._onRemoveListener = function(i4) {
        i4 === t2 && !s2.hasListeners(i4) && a2[e2] && (a2[e2] = null, n2._off.call(r2, e2, o2));
      }, a2[e2] = null, s2.on("removeListener", this._onRemoveListener)) : (a2[e2] = o2, n2._on.call(r2, e2, o2));
    }, unsubscribe: function(e2) {
      var t2, i3, n2, r2 = this, s2 = this._listeners, a2 = this._emitter, o2 = this._off, l2 = this._target;
      if (e2 && "string" != typeof e2) throw TypeError("event must be a string");
      function h2() {
        r2._onNewListener && (a2.off("newListener", r2._onNewListener), a2.off("removeListener", r2._onRemoveListener), r2._onNewListener = null, r2._onRemoveListener = null);
        var e3 = w.call(a2, r2);
        a2._observers.splice(e3, 1);
      }
      if (e2) {
        if (!(t2 = s2[e2])) return;
        o2.call(l2, e2, t2), delete s2[e2], --this._listenersCount || h2();
      } else {
        for (n2 = (i3 = c(s2)).length; n2-- > 0; ) e2 = i3[n2], o2.call(l2, e2, s2[e2]);
        this._listeners = {}, this._listenersCount = 0, h2();
      }
    } });
    var v = b(["function"]), x = b(["object", "function"]);
    function k(e2, t2, i3) {
      var n2, r2, s2, a2 = 0, o2 = new e2(function(l2, c2, h2) {
        function d2() {
          r2 && (r2 = null), a2 && (clearTimeout(a2), a2 = 0);
        }
        n2 = !(i3 = m(i3, { timeout: 0, overload: false }, { timeout: function(e3, t3) {
          return ("number" != typeof (e3 *= 1) || e3 < 0 || !Number.isFinite(e3)) && t3("timeout must be a positive number"), e3;
        } })).overload && "function" == typeof e2.prototype.cancel && "function" == typeof h2;
        var u2 = function(e3) {
          d2(), l2(e3);
        }, f2 = function(e3) {
          d2(), c2(e3);
        };
        n2 ? t2(u2, f2, h2) : (r2 = [function(e3) {
          f2(e3 || Error("canceled"));
        }], t2(u2, f2, function(e3) {
          if (s2) throw Error("Unable to subscribe on cancel event asynchronously");
          if ("function" != typeof e3) throw TypeError("onCancel callback must be a function");
          r2.push(e3);
        }), s2 = true), i3.timeout > 0 && (a2 = setTimeout(function() {
          var e3 = Error("timeout");
          e3.code = "ETIMEDOUT", a2 = 0, o2.cancel(e3), c2(e3);
        }, i3.timeout));
      });
      return n2 || (o2.cancel = function(e3) {
        if (r2) {
          for (var t3 = r2.length, i4 = 1; i4 < t3; i4++) r2[i4](e3);
          r2[0](e3), r2 = null;
        }
      }), o2;
    }
    function w(e2) {
      var t2 = this._observers;
      if (!t2) return -1;
      for (var i3 = t2.length, n2 = 0; n2 < i3; n2++) if (t2[n2]._target === e2) return n2;
      return -1;
    }
    function j(e2, t2, i3, n2, r2) {
      if (!i3) return null;
      if (0 === n2) {
        var s2 = typeof t2;
        if ("string" === s2) {
          var a2, o2, l2 = 0, h2 = 0, d2 = this.delimiter, u2 = d2.length;
          if (-1 !== (o2 = t2.indexOf(d2))) {
            a2 = [, , , , ,];
            do
              a2[l2++] = t2.slice(h2, o2), h2 = o2 + u2;
            while (-1 !== (o2 = t2.indexOf(d2, h2)));
            a2[l2++] = t2.slice(h2), t2 = a2, r2 = l2;
          } else t2 = [t2], r2 = 1;
        } else "object" === s2 ? r2 = t2.length : (t2 = [t2], r2 = 1);
      }
      var f2, p2, g2, m2, y2, b2, v2, x2 = null, k2 = t2[n2], w2 = t2[n2 + 1];
      if (n2 === r2) i3._listeners && ("function" == typeof i3._listeners ? e2 && e2.push(i3._listeners) : e2 && e2.push.apply(e2, i3._listeners), x2 = [i3]);
      else if ("*" === k2) {
        for (o2 = (b2 = c(i3)).length; o2-- > 0; ) "_listeners" !== (f2 = b2[o2]) && (v2 = j(e2, t2, i3[f2], n2 + 1, r2)) && (x2 ? x2.push.apply(x2, v2) : x2 = v2);
        return x2;
      } else if ("**" === k2) {
        for ((y2 = n2 + 1 === r2 || n2 + 2 === r2 && "*" === w2) && i3._listeners && (x2 = j(e2, t2, i3, r2, r2)), o2 = (b2 = c(i3)).length; o2-- > 0; ) "_listeners" !== (f2 = b2[o2]) && ("*" === f2 || "**" === f2 ? (i3[f2]._listeners && !y2 && (v2 = j(e2, t2, i3[f2], r2, r2)) && (x2 ? x2.push.apply(x2, v2) : x2 = v2), v2 = j(e2, t2, i3[f2], n2, r2)) : v2 = f2 === w2 ? j(e2, t2, i3[f2], n2 + 2, r2) : j(e2, t2, i3[f2], n2, r2), v2 && (x2 ? x2.push.apply(x2, v2) : x2 = v2));
        return x2;
      } else i3[k2] && (x2 = j(e2, t2, i3[k2], n2 + 1, r2));
      if ((p2 = i3["*"]) && j(e2, t2, p2, n2 + 1, r2), g2 = i3["**"]) if (n2 < r2) for (g2._listeners && j(e2, t2, g2, r2, r2), o2 = (b2 = c(g2)).length; o2-- > 0; ) "_listeners" !== (f2 = b2[o2]) && (f2 === w2 ? j(e2, t2, g2[f2], n2 + 2, r2) : f2 === k2 ? j(e2, t2, g2[f2], n2 + 1, r2) : ((m2 = {})[f2] = g2[f2], j(e2, t2, { "**": m2 }, n2 + 1, r2)));
      else g2._listeners ? j(e2, t2, g2, r2, r2) : g2["*"] && g2["*"]._listeners && j(e2, t2, g2["*"], r2, r2);
      return x2;
    }
    function S(e2, t2, i3) {
      var n2, r2, s2 = 0, a2 = 0, o2 = this.delimiter, l2 = o2.length;
      if ("string" == typeof e2) if (-1 !== (n2 = e2.indexOf(o2))) {
        r2 = [, , , , ,];
        do
          r2[s2++] = e2.slice(a2, n2), a2 = n2 + l2;
        while (-1 !== (n2 = e2.indexOf(o2, a2)));
        r2[s2++] = e2.slice(a2);
      } else r2 = [e2], s2 = 1;
      else r2 = e2, s2 = e2.length;
      if (s2 > 1) {
        for (n2 = 0; n2 + 1 < s2; n2++) if ("**" === r2[n2] && "**" === r2[n2 + 1]) return;
      }
      var c2, h2 = this.listenerTree;
      for (n2 = 0; n2 < s2; n2++) if (h2 = h2[c2 = r2[n2]] || (h2[c2] = {}), n2 === s2 - 1) {
        h2._listeners ? ("function" == typeof h2._listeners && (h2._listeners = [h2._listeners]), i3 ? h2._listeners.unshift(t2) : h2._listeners.push(t2), !h2._listeners.warned && this._maxListeners > 0 && h2._listeners.length > this._maxListeners && (h2._listeners.warned = true, u.call(this, h2._listeners.length, c2))) : h2._listeners = t2;
        break;
      }
      return true;
    }
    function C(e2, t2, i3, n2) {
      for (var r2, s2, a2, o2, l2 = c(e2), h2 = l2.length, d2 = e2._listeners; h2-- > 0; ) r2 = e2[s2 = l2[h2]], a2 = "_listeners" === s2 ? i3 : i3 ? i3.concat(s2) : [s2], o2 = n2 || "symbol" == typeof s2, d2 && t2.push(o2 ? a2 : a2.join(this.delimiter)), "object" == typeof r2 && C.call(this, r2, t2, a2, o2);
      return t2;
    }
    function _(e2) {
      for (var t2, i3, n2, r2 = c(e2), s2 = r2.length; s2-- > 0; ) (t2 = e2[i3 = r2[s2]]) && (n2 = true, "_listeners" === i3 || _(t2) || delete e2[i3]);
      return n2;
    }
    function T(e2, t2, i3) {
      this.emitter = e2, this.event = t2, this.listener = i3;
    }
    function O(e2, t2, i3) {
      if (true === i3) a2 = true;
      else if (false === i3) r2 = true;
      else {
        if (!i3 || "object" != typeof i3) throw TypeError("options should be an object or true");
        var r2 = i3.async, a2 = i3.promisify, o2 = i3.nextTick, c2 = i3.objectify;
      }
      if (r2 || o2 || a2) {
        var h2 = t2, d2 = t2._origin || t2;
        if (o2 && !s) throw Error("process.nextTick is not supported");
        void 0 === a2 && (a2 = "AsyncFunction" === t2.constructor.name), (t2 = function() {
          var e3 = arguments, t3 = this, i4 = this.event;
          return a2 ? o2 ? Promise.resolve() : new Promise(function(e4) {
            l(e4);
          }).then(function() {
            return t3.event = i4, h2.apply(t3, e3);
          }) : (o2 ? n.default.nextTick : l)(function() {
            t3.event = i4, h2.apply(t3, e3);
          });
        })._async = true, t2._origin = d2;
      }
      return [t2, c2 ? new T(this, e2, t2) : this];
    }
    function I(e2) {
      this._events = {}, this._newListener = false, this._removeListener = false, this.verboseMemoryLeak = false, d.call(this, e2);
    }
    T.prototype.off = function() {
      return this.emitter.off(this.event, this.listener), this;
    }, I.EventEmitter2 = I, I.prototype.listenTo = function(e2, t2, i3) {
      if ("object" != typeof e2) throw TypeError("target musts be an object");
      var n2 = this;
      return i3 = m(i3, { on: void 0, off: void 0, reducers: void 0 }, { on: v, off: v, reducers: x }), (function(t3) {
        if ("object" != typeof t3) throw TypeError("events must be an object");
        var r2, s2, a2 = i3.reducers, o2 = w.call(n2, e2);
        r2 = -1 === o2 ? new g(n2, e2, i3) : n2._observers[o2];
        for (var l2 = c(t3), h2 = l2.length, d2 = "function" == typeof a2, u2 = 0; u2 < h2; u2++) s2 = l2[u2], r2.subscribe(s2, t3[s2] || s2, d2 ? a2 : a2 && a2[s2]);
      })(r(t2) ? p(t2) : "string" == typeof t2 ? p(t2.split(/\s+/)) : t2), this;
    }, I.prototype.stopListeningTo = function(e2, t2) {
      var i3, n2 = this._observers;
      if (!n2) return false;
      var r2 = n2.length, s2 = false;
      if (e2 && "object" != typeof e2) throw TypeError("target should be an object");
      for (; r2-- > 0; ) i3 = n2[r2], e2 && i3._target !== e2 || (i3.unsubscribe(t2), s2 = true);
      return s2;
    }, I.prototype.delimiter = ".", I.prototype.setMaxListeners = function(e2) {
      void 0 !== e2 && (this._maxListeners = e2, this._conf || (this._conf = {}), this._conf.maxListeners = e2);
    }, I.prototype.getMaxListeners = function() {
      return this._maxListeners;
    }, I.prototype.event = "", I.prototype.once = function(e2, t2, i3) {
      return this._once(e2, t2, false, i3);
    }, I.prototype.prependOnceListener = function(e2, t2, i3) {
      return this._once(e2, t2, true, i3);
    }, I.prototype._once = function(e2, t2, i3, n2) {
      return this._many(e2, 1, t2, i3, n2);
    }, I.prototype.many = function(e2, t2, i3, n2) {
      return this._many(e2, t2, i3, false, n2);
    }, I.prototype.prependMany = function(e2, t2, i3, n2) {
      return this._many(e2, t2, i3, true, n2);
    }, I.prototype._many = function(e2, t2, i3, n2, r2) {
      var s2 = this;
      if ("function" != typeof i3) throw Error("many only accepts instances of Function");
      function a2() {
        return 0 == --t2 && s2.off(e2, a2), i3.apply(this, arguments);
      }
      return a2._origin = i3, this._on(e2, a2, n2, r2);
    }, I.prototype.emit = function() {
      if (!this._events && !this._all) return false;
      this._events || h.call(this);
      var e2, t2, i3, n2, r2, s2, o2, l2 = arguments[0], c2 = this.wildcard;
      if ("newListener" === l2 && !this._newListener && !this._events.newListener) return false;
      if (c2 && (o2 = l2, "newListener" !== l2 && "removeListener" !== l2 && "object" == typeof l2)) {
        if (t2 = l2.length, a) {
          for (i3 = 0; i3 < t2; i3++) if ("symbol" == typeof l2[i3]) {
            r2 = true;
            break;
          }
        }
        r2 || (l2 = l2.join(this.delimiter));
      }
      var d2 = arguments.length;
      if (this._all && this._all.length) for (i3 = 0, t2 = (s2 = this._all.slice()).length; i3 < t2; i3++) switch (this.event = l2, d2) {
        case 1:
          s2[i3].call(this, l2);
          break;
        case 2:
          s2[i3].call(this, l2, arguments[1]);
          break;
        case 3:
          s2[i3].call(this, l2, arguments[1], arguments[2]);
          break;
        default:
          s2[i3].apply(this, arguments);
      }
      if (c2) s2 = [], j.call(this, s2, o2, this.listenerTree, 0, t2);
      else {
        if ("function" == typeof (s2 = this._events[l2])) {
          switch (this.event = l2, d2) {
            case 1:
              s2.call(this);
              break;
            case 2:
              s2.call(this, arguments[1]);
              break;
            case 3:
              s2.call(this, arguments[1], arguments[2]);
              break;
            default:
              for (e2 = Array(d2 - 1), n2 = 1; n2 < d2; n2++) e2[n2 - 1] = arguments[n2];
              s2.apply(this, e2);
          }
          return true;
        }
        s2 && (s2 = s2.slice());
      }
      if (s2 && s2.length) {
        if (d2 > 3) for (e2 = Array(d2 - 1), n2 = 1; n2 < d2; n2++) e2[n2 - 1] = arguments[n2];
        for (i3 = 0, t2 = s2.length; i3 < t2; i3++) switch (this.event = l2, d2) {
          case 1:
            s2[i3].call(this);
            break;
          case 2:
            s2[i3].call(this, arguments[1]);
            break;
          case 3:
            s2[i3].call(this, arguments[1], arguments[2]);
            break;
          default:
            s2[i3].apply(this, e2);
        }
        return true;
      }
      if (!this.ignoreErrors && !this._all && "error" === l2) if (arguments[1] instanceof Error) throw arguments[1];
      else throw Error("Uncaught, unspecified 'error' event.");
      return !!this._all;
    }, I.prototype.emitAsync = function() {
      if (!this._events && !this._all) return false;
      this._events || h.call(this);
      var e2, t2, i3, n2, r2, s2, o2, l2 = arguments[0], c2 = this.wildcard;
      if ("newListener" === l2 && !this._newListener && !this._events.newListener) return Promise.resolve([false]);
      if (c2 && (s2 = l2, "newListener" !== l2 && "removeListener" !== l2 && "object" == typeof l2)) {
        if (t2 = l2.length, a) {
          for (i3 = 0; i3 < t2; i3++) if ("symbol" == typeof l2[i3]) {
            o2 = true;
            break;
          }
        }
        o2 || (l2 = l2.join(this.delimiter));
      }
      var d2 = [], u2 = arguments.length;
      if (this._all) for (i3 = 0, t2 = this._all.length; i3 < t2; i3++) switch (this.event = l2, u2) {
        case 1:
          d2.push(this._all[i3].call(this, l2));
          break;
        case 2:
          d2.push(this._all[i3].call(this, l2, arguments[1]));
          break;
        case 3:
          d2.push(this._all[i3].call(this, l2, arguments[1], arguments[2]));
          break;
        default:
          d2.push(this._all[i3].apply(this, arguments));
      }
      if (c2 ? (r2 = [], j.call(this, r2, s2, this.listenerTree, 0)) : r2 = this._events[l2], "function" == typeof r2) switch (this.event = l2, u2) {
        case 1:
          d2.push(r2.call(this));
          break;
        case 2:
          d2.push(r2.call(this, arguments[1]));
          break;
        case 3:
          d2.push(r2.call(this, arguments[1], arguments[2]));
          break;
        default:
          for (e2 = Array(u2 - 1), n2 = 1; n2 < u2; n2++) e2[n2 - 1] = arguments[n2];
          d2.push(r2.apply(this, e2));
      }
      else if (r2 && r2.length) {
        if (r2 = r2.slice(), u2 > 3) for (e2 = Array(u2 - 1), n2 = 1; n2 < u2; n2++) e2[n2 - 1] = arguments[n2];
        for (i3 = 0, t2 = r2.length; i3 < t2; i3++) switch (this.event = l2, u2) {
          case 1:
            d2.push(r2[i3].call(this));
            break;
          case 2:
            d2.push(r2[i3].call(this, arguments[1]));
            break;
          case 3:
            d2.push(r2[i3].call(this, arguments[1], arguments[2]));
            break;
          default:
            d2.push(r2[i3].apply(this, e2));
        }
      } else if (!this.ignoreErrors && !this._all && "error" === l2) if (arguments[1] instanceof Error) return Promise.reject(arguments[1]);
      else return Promise.reject("Uncaught, unspecified 'error' event.");
      return Promise.all(d2);
    }, I.prototype.on = function(e2, t2, i3) {
      return this._on(e2, t2, false, i3);
    }, I.prototype.prependListener = function(e2, t2, i3) {
      return this._on(e2, t2, true, i3);
    }, I.prototype.onAny = function(e2) {
      return this._onAny(e2, false);
    }, I.prototype.prependAny = function(e2) {
      return this._onAny(e2, true);
    }, I.prototype.addListener = I.prototype.on, I.prototype._onAny = function(e2, t2) {
      if ("function" != typeof e2) throw Error("onAny only accepts instances of Function");
      return this._all || (this._all = []), t2 ? this._all.unshift(e2) : this._all.push(e2), this;
    }, I.prototype._on = function(e2, t2, i3, n2) {
      if ("function" == typeof e2) return this._onAny(e2, t2), this;
      if ("function" != typeof t2) throw Error("on only accepts instances of Function");
      this._events || h.call(this);
      var r2, s2 = this;
      return (void 0 !== n2 && (t2 = (r2 = O.call(this, e2, t2, n2))[0], s2 = r2[1]), this._newListener && this.emit("newListener", e2, t2), this.wildcard) ? S.call(this, e2, t2, i3) : this._events[e2] ? ("function" == typeof this._events[e2] && (this._events[e2] = [this._events[e2]]), i3 ? this._events[e2].unshift(t2) : this._events[e2].push(t2), !this._events[e2].warned && this._maxListeners > 0 && this._events[e2].length > this._maxListeners && (this._events[e2].warned = true, u.call(this, this._events[e2].length, e2))) : this._events[e2] = t2, s2;
    }, I.prototype.off = function(e2, t2) {
      if ("function" != typeof t2) throw Error("removeListener only takes instances of Function");
      var i3, n2 = [];
      if (this.wildcard) {
        var s2 = "string" == typeof e2 ? e2.split(this.delimiter) : e2.slice();
        if (!(n2 = j.call(this, null, s2, this.listenerTree, 0))) return this;
      } else {
        if (!this._events[e2]) return this;
        i3 = this._events[e2], n2.push({ _listeners: i3 });
      }
      for (var a2 = 0; a2 < n2.length; a2++) {
        var o2 = n2[a2];
        if (r(i3 = o2._listeners)) {
          for (var l2 = -1, c2 = 0, h2 = i3.length; c2 < h2; c2++) if (i3[c2] === t2 || i3[c2].listener && i3[c2].listener === t2 || i3[c2]._origin && i3[c2]._origin === t2) {
            l2 = c2;
            break;
          }
          if (l2 < 0) continue;
          return this.wildcard ? o2._listeners.splice(l2, 1) : this._events[e2].splice(l2, 1), 0 === i3.length && (this.wildcard ? delete o2._listeners : delete this._events[e2]), this._removeListener && this.emit("removeListener", e2, t2), this;
        }
        (i3 === t2 || i3.listener && i3.listener === t2 || i3._origin && i3._origin === t2) && (this.wildcard ? delete o2._listeners : delete this._events[e2], this._removeListener && this.emit("removeListener", e2, t2));
      }
      return this.listenerTree && _(this.listenerTree), this;
    }, I.prototype.offAny = function(e2) {
      var t2, i3 = 0, n2 = 0;
      if (e2 && this._all && this._all.length > 0) {
        for (i3 = 0, n2 = (t2 = this._all).length; i3 < n2; i3++) if (e2 === t2[i3]) {
          t2.splice(i3, 1), this._removeListener && this.emit("removeListenerAny", e2);
          break;
        }
      } else {
        if (t2 = this._all, this._removeListener) for (i3 = 0, n2 = t2.length; i3 < n2; i3++) this.emit("removeListenerAny", t2[i3]);
        this._all = [];
      }
      return this;
    }, I.prototype.removeListener = I.prototype.off, I.prototype.removeAllListeners = function(e2) {
      if (void 0 === e2) return this._events && h.call(this), this;
      if (this.wildcard) {
        var t2, i3 = j.call(this, null, e2, this.listenerTree, 0);
        if (!i3) return this;
        for (t2 = 0; t2 < i3.length; t2++) i3[t2]._listeners = null;
        this.listenerTree && _(this.listenerTree);
      } else this._events && (this._events[e2] = null);
      return this;
    }, I.prototype.listeners = function(e2) {
      var t2, i3, n2, r2, s2, a2 = this._events;
      if (void 0 === e2) {
        if (this.wildcard) throw Error("event name required for wildcard emitter");
        if (!a2) return [];
        for (r2 = (t2 = c(a2)).length, n2 = []; r2-- > 0; ) "function" == typeof (i3 = a2[t2[r2]]) ? n2.push(i3) : n2.push.apply(n2, i3);
        return n2;
      }
      if (this.wildcard) {
        if (!(s2 = this.listenerTree)) return [];
        var o2 = [], l2 = "string" == typeof e2 ? e2.split(this.delimiter) : e2.slice();
        return j.call(this, o2, l2, s2, 0), o2;
      }
      return a2 && (i3 = a2[e2]) ? "function" == typeof i3 ? [i3] : i3 : [];
    }, I.prototype.eventNames = function(e2) {
      var t2 = this._events;
      return this.wildcard ? C.call(this, this.listenerTree, [], null, e2) : t2 ? c(t2) : [];
    }, I.prototype.listenerCount = function(e2) {
      return this.listeners(e2).length;
    }, I.prototype.hasListeners = function(e2) {
      if (this.wildcard) {
        var t2 = [], i3 = "string" == typeof e2 ? e2.split(this.delimiter) : e2.slice();
        return j.call(this, t2, i3, this.listenerTree, 0), t2.length > 0;
      }
      var n2 = this._events, r2 = this._all;
      return !!(r2 && r2.length || n2 && (void 0 === e2 ? c(n2).length : n2[e2]));
    }, I.prototype.listenersAny = function() {
      return this._all ? this._all : [];
    }, I.prototype.waitFor = function(e2, t2) {
      var i3 = this, n2 = typeof t2;
      return "number" === n2 ? t2 = { timeout: t2 } : "function" === n2 && (t2 = { filter: t2 }), k((t2 = m(t2, { timeout: 0, filter: void 0, handleError: false, Promise, overload: false }, { filter: v, Promise: y })).Promise, function(n3, r2, s2) {
        function a2() {
          var s3 = t2.filter;
          if (!s3 || s3.apply(i3, arguments)) if (i3.off(e2, a2), t2.handleError) {
            var o2 = arguments[0];
            o2 ? r2(o2) : n3(f.apply(null, arguments).slice(1));
          } else n3(f.apply(null, arguments));
        }
        s2(function() {
          i3.off(e2, a2);
        }), i3._on(e2, a2, false);
      }, { timeout: t2.timeout, overload: t2.overload });
    };
    var E = I.prototype;
    if (Object.defineProperties(I, { defaultMaxListeners: { get: function() {
      return E._maxListeners;
    }, set: function(e2) {
      if ("number" != typeof e2 || e2 < 0 || Number.isNaN(e2)) throw TypeError("n must be a non-negative number");
      E._maxListeners = e2;
    }, enumerable: true }, once: { value: function(e2, t2, i3) {
      return k((i3 = m(i3, { Promise, timeout: 0, overload: false }, { Promise: y })).Promise, function(i4, n2, r2) {
        if ("function" == typeof e2.addEventListener) {
          s2 = function() {
            i4(f.apply(null, arguments));
          }, r2(function() {
            e2.removeEventListener(t2, s2);
          }), e2.addEventListener(t2, s2, { once: true });
          return;
        }
        var s2, a2, o2 = function() {
          a2 && e2.removeListener("error", a2), i4(f.apply(null, arguments));
        };
        "error" !== t2 && (a2 = function(i5) {
          e2.removeListener(t2, o2), n2(i5);
        }, e2.once("error", a2)), r2(function() {
          a2 && e2.removeListener("error", a2), e2.removeListener(t2, o2);
        }), e2.once(t2, o2);
      }, { timeout: i3.timeout, overload: i3.overload });
    }, writable: true, configurable: true } }), Object.defineProperties(E, { _maxListeners: { value: 10, writable: true, configurable: true }, _observers: { value: null, writable: true, configurable: true } }), "function" == typeof define && define.amd) e.r, void 0 !== I && e.v(I);
    else t.exports = I;
  })();
}, 995526, (e, t, i) => {
  "use strict";
  t.exports = function e2(t2, i2) {
    if (t2 === i2) return true;
    if (t2 && i2 && "object" == typeof t2 && "object" == typeof i2) {
      if (t2.constructor !== i2.constructor) return false;
      if (Array.isArray(t2)) {
        if ((n = t2.length) != i2.length) return false;
        for (r = n; 0 != r--; ) if (!e2(t2[r], i2[r])) return false;
        return true;
      }
      if (t2.constructor === RegExp) return t2.source === i2.source && t2.flags === i2.flags;
      if (t2.valueOf !== Object.prototype.valueOf) return t2.valueOf() === i2.valueOf();
      if (t2.toString !== Object.prototype.toString) return t2.toString() === i2.toString();
      if ((n = (s = Object.keys(t2)).length) !== Object.keys(i2).length) return false;
      for (r = n; 0 != r--; ) if (!Object.prototype.hasOwnProperty.call(i2, s[r])) return false;
      for (r = n; 0 != r--; ) {
        var n, r, s, a = s[r];
        if (!e2(t2[a], i2[a])) return false;
      }
      return true;
    }
    return t2 != t2 && i2 != i2;
  };
}, 131418, (e, t, i) => {
  var n = e.r(305792), r = e.r(379858), s = e.r(622335);
  t.exports = function(e2) {
    return function(t2, i2, a) {
      var o = Object(t2);
      if (!r(t2)) {
        var l = n(i2, 3);
        t2 = s(t2), i2 = function(e3) {
          return l(o[e3], e3, o);
        };
      }
      var c = e2(t2, i2, a);
      return c > -1 ? o[l ? t2[c] : c] : void 0;
    };
  };
}, 162046, (e, t, i) => {
  t.exports = e.r(131418)(e.r(70940));
}, 114902, 72021, 87911, 476058, (e) => {
  "use strict";
  var t, i, n = e.i(391398), r = e.i(350461);
  function s(e2) {
    return "Minified Redux error #" + e2 + "; visit https://redux.js.org/Errors?code=" + e2 + " for the full message or use the non-minified dev environment for full errors. ";
  }
  e.i(987250);
  var a = "function" == typeof Symbol && Symbol.observable || "@@observable", o = function() {
    return Math.random().toString(36).substring(7).split("").join(".");
  }, l = { INIT: "@@redux/INIT" + o(), REPLACE: "@@redux/REPLACE" + o(), PROBE_UNKNOWN_ACTION: function() {
    return "@@redux/PROBE_UNKNOWN_ACTION" + o();
  } };
  function c(e2, t2, ...i2) {
    if (void 0 !== r.default && void 0 === t2) throw Error("invariant requires an error message argument");
    if (!e2) {
      let e3;
      if (void 0 === t2) e3 = Error("Minified exception occurred; use the non-minified dev environment for the full error message and additional helpful warnings.");
      else {
        let n2 = 0;
        (e3 = Error(t2.replace(/%s/g, function() {
          return i2[n2++];
        }))).name = "Invariant Violation";
      }
      throw e3.framesToPop = 1, e3;
    }
  }
  function h(e2) {
    return "object" == typeof e2;
  }
  e.s(["f", 0, c], 72021);
  let d = "dnd-core/INIT_COORDS", u = "dnd-core/BEGIN_DRAG", f = "dnd-core/PUBLISH_DRAG_SOURCE", p = "dnd-core/HOVER", g = "dnd-core/DROP", m = "dnd-core/END_DRAG";
  function y(e2, t2) {
    return { type: d, payload: { sourceClientOffset: t2 || null, clientOffset: e2 || null } };
  }
  let b = { type: d, payload: { clientOffset: null, sourceClientOffset: null } };
  function v(e2, t2) {
    return null === t2 ? null === e2 : Array.isArray(e2) ? e2.some((e3) => e3 === t2) : e2 === t2;
  }
  class x {
    receiveBackend(e2) {
      this.backend = e2;
    }
    getMonitor() {
      return this.monitor;
    }
    getBackend() {
      return this.backend;
    }
    getRegistry() {
      return this.monitor.registry;
    }
    getActions() {
      var e2, t2, i2, n2, r2;
      let s2 = this, { dispatch: a2 } = this.store, o2 = { beginDrag: (e2 = this, function(t3 = [], i3 = { publishSource: true }) {
        var n3, r3, s3;
        let { publishSource: a3 = true, clientOffset: o3, getSourceClientOffset: l2 } = i3, d2 = e2.getMonitor(), f2 = e2.getRegistry();
        e2.dispatch(y(o3)), n3 = t3, r3 = d2, s3 = f2, c(!r3.isDragging(), "Cannot call beginDrag while dragging."), n3.forEach(function(e3) {
          c(s3.getSource(e3), "Expected sourceIds to be registered.");
        });
        let p2 = (function(e3, t4) {
          let i4 = null;
          for (let n4 = e3.length - 1; n4 >= 0; n4--) if (t4.canDragSource(e3[n4])) {
            i4 = e3[n4];
            break;
          }
          return i4;
        })(t3, d2);
        if (null == p2) return void e2.dispatch(b);
        let g2 = null;
        if (o3) {
          if (!l2) throw Error("getSourceClientOffset must be defined");
          c("function" == typeof l2, "When clientOffset is provided, getSourceClientOffset must be a function."), g2 = l2(p2);
        }
        e2.dispatch(y(o3, g2));
        let m2 = f2.getSource(p2).beginDrag(d2, p2);
        if (null != m2) return c(h(m2), "Item must be an object."), f2.pinSource(p2), { type: u, payload: { itemType: f2.getSourceType(p2), item: m2, sourceId: p2, clientOffset: o3 || null, sourceClientOffset: g2 || null, isSourcePublic: !!a3 } };
      }), publishDragSource: (t2 = this, function() {
        if (t2.getMonitor().isDragging()) return { type: f };
      }), hover: (i2 = this, function(e3, { clientOffset: t3 } = {}) {
        var n3, r3, s3;
        c(Array.isArray(e3), "Expected targetIds to be an array.");
        let a3 = e3.slice(0), o3 = i2.getMonitor(), l2 = i2.getRegistry();
        return (function(e4, t4, i3) {
          for (let n4 = e4.length - 1; n4 >= 0; n4--) {
            let r4 = e4[n4];
            v(t4.getTargetType(r4), i3) || e4.splice(n4, 1);
          }
        })(a3, l2, o3.getItemType()), (function(e4, t4, i3) {
          c(t4.isDragging(), "Cannot call hover while not dragging."), c(!t4.didDrop(), "Cannot call hover after drop.");
          for (let t5 = 0; t5 < e4.length; t5++) {
            let n4 = e4[t5];
            c(e4.lastIndexOf(n4) === t5, "Expected targetIds to be unique in the passed array."), c(i3.getTarget(n4), "Expected targetIds to be registered.");
          }
        })(a3, o3, l2), n3 = a3, r3 = o3, s3 = l2, n3.forEach(function(e4) {
          s3.getTarget(e4).hover(r3, e4);
        }), { type: p, payload: { targetIds: a3, clientOffset: t3 || null } };
      }), drop: (n2 = this, function(e3 = {}) {
        var t3, i3;
        let r3, s3 = n2.getMonitor(), a3 = n2.getRegistry();
        c((t3 = s3).isDragging(), "Cannot call drop while not dragging."), c(!t3.didDrop(), "Cannot call drop twice during one drag operation."), ((r3 = (i3 = s3).getTargetIds().filter(i3.canDropOnTarget, i3)).reverse(), r3).forEach((t4, i4) => {
          var r4, o3, l2, d2, u2;
          let f2, p2, m2 = { type: g, payload: { dropResult: (function(e4) {
            for (var t5 = 1; t5 < arguments.length; t5++) {
              var i5 = null != arguments[t5] ? arguments[t5] : {}, n3 = Object.keys(i5);
              "function" == typeof Object.getOwnPropertySymbols && (n3 = n3.concat(Object.getOwnPropertySymbols(i5).filter(function(e5) {
                return Object.getOwnPropertyDescriptor(i5, e5).enumerable;
              }))), n3.forEach(function(t6) {
                var n4;
                n4 = i5[t6], t6 in e4 ? Object.defineProperty(e4, t6, { value: n4, enumerable: true, configurable: true, writable: true }) : e4[t6] = n4;
              });
            }
            return e4;
          })({}, e3, (r4 = t4, o3 = i4, l2 = a3, d2 = s3, c(void 0 === (u2 = p2 = (f2 = l2.getTarget(r4)) ? f2.drop(d2, r4) : void 0) || h(u2), "Drop result must either be an object or undefined."), void 0 === p2 && (p2 = 0 === o3 ? {} : d2.getDropResult()), p2)) } };
          n2.dispatch(m2);
        });
      }), endDrag: (r2 = this, function() {
        let e3 = r2.getMonitor(), t3 = r2.getRegistry();
        c(e3.isDragging(), "Cannot call endDrag while not dragging.");
        let i3 = e3.getSourceId();
        return null != i3 && (t3.getSource(i3, true).endDrag(e3, i3), t3.unpinSource()), { type: m };
      }) };
      return Object.keys(o2).reduce((e3, t3) => {
        let i3 = o2[t3];
        return e3[t3] = (...e4) => {
          let t4 = i3.apply(s2, e4);
          void 0 !== t4 && a2(t4);
        }, e3;
      }, {});
    }
    dispatch(e2) {
      this.store.dispatch(e2);
    }
    constructor(e2, t2) {
      this.isSetUp = false, this.handleRefCountChange = () => {
        let e3 = this.store.getState().refCount > 0;
        this.backend && (e3 && !this.isSetUp ? (this.backend.setup(), this.isSetUp = true) : !e3 && this.isSetUp && (this.backend.teardown(), this.isSetUp = false));
      }, this.store = e2, this.monitor = t2, e2.subscribe(this.handleRefCountChange);
    }
  }
  function k(e2, t2) {
    return { x: e2.x - t2.x, y: e2.y - t2.y };
  }
  let w = [], j = [];
  w.__IS_NONE__ = true, j.__IS_ALL__ = true;
  class S {
    subscribeToStateChange(e2, t2 = {}) {
      let { handlerIds: i2 } = t2;
      c("function" == typeof e2, "listener must be a function."), c(void 0 === i2 || Array.isArray(i2), "handlerIds, when specified, must be an array of strings.");
      let n2 = this.store.getState().stateId, r2 = () => {
        let t3 = this.store.getState(), r3 = t3.stateId;
        try {
          r3 === n2 || r3 === n2 + 1 && !(function(e3, t4) {
            return e3 !== w && (e3 === j || void 0 === t4 || t4.filter((t5) => e3.indexOf(t5) > -1).length > 0);
          })(t3.dirtyHandlerIds, i2) || e2();
        } finally {
          n2 = r3;
        }
      };
      return this.store.subscribe(r2);
    }
    subscribeToOffsetChange(e2) {
      c("function" == typeof e2, "listener must be a function.");
      let t2 = this.store.getState().dragOffset, i2 = () => {
        let i3 = this.store.getState().dragOffset;
        i3 !== t2 && (t2 = i3, e2());
      };
      return this.store.subscribe(i2);
    }
    canDragSource(e2) {
      if (!e2) return false;
      let t2 = this.registry.getSource(e2);
      return c(t2, `Expected to find a valid source. sourceId=${e2}`), !this.isDragging() && t2.canDrag(this, e2);
    }
    canDropOnTarget(e2) {
      if (!e2) return false;
      let t2 = this.registry.getTarget(e2);
      return c(t2, `Expected to find a valid target. targetId=${e2}`), !(!this.isDragging() || this.didDrop()) && v(this.registry.getTargetType(e2), this.getItemType()) && t2.canDrop(this, e2);
    }
    isDragging() {
      return !!this.getItemType();
    }
    isDraggingSource(e2) {
      if (!e2) return false;
      let t2 = this.registry.getSource(e2, true);
      return c(t2, `Expected to find a valid source. sourceId=${e2}`), !!this.isDragging() && !!this.isSourcePublic() && this.registry.getSourceType(e2) === this.getItemType() && t2.isDragging(this, e2);
    }
    isOverTarget(e2, t2 = { shallow: false }) {
      if (!e2) return false;
      let { shallow: i2 } = t2;
      if (!this.isDragging()) return false;
      let n2 = this.registry.getTargetType(e2), r2 = this.getItemType();
      if (r2 && !v(n2, r2)) return false;
      let s2 = this.getTargetIds();
      if (!s2.length) return false;
      let a2 = s2.indexOf(e2);
      return i2 ? a2 === s2.length - 1 : a2 > -1;
    }
    getItemType() {
      return this.store.getState().dragOperation.itemType;
    }
    getItem() {
      return this.store.getState().dragOperation.item;
    }
    getSourceId() {
      return this.store.getState().dragOperation.sourceId;
    }
    getTargetIds() {
      return this.store.getState().dragOperation.targetIds;
    }
    getDropResult() {
      return this.store.getState().dragOperation.dropResult;
    }
    didDrop() {
      return this.store.getState().dragOperation.didDrop;
    }
    isSourcePublic() {
      return !!this.store.getState().dragOperation.isSourcePublic;
    }
    getInitialClientOffset() {
      return this.store.getState().dragOffset.initialClientOffset;
    }
    getInitialSourceClientOffset() {
      return this.store.getState().dragOffset.initialSourceClientOffset;
    }
    getClientOffset() {
      return this.store.getState().dragOffset.clientOffset;
    }
    getSourceClientOffset() {
      return (function(e2) {
        let { clientOffset: t2, initialClientOffset: i2, initialSourceClientOffset: n2 } = e2;
        return t2 && i2 && n2 ? k({ x: t2.x + n2.x, y: t2.y + n2.y }, i2) : null;
      })(this.store.getState().dragOffset);
    }
    getDifferenceFromInitialOffset() {
      return (function(e2) {
        let { clientOffset: t2, initialClientOffset: i2 } = e2;
        return t2 && i2 ? k(t2, i2) : null;
      })(this.store.getState().dragOffset);
    }
    constructor(e2, t2) {
      this.store = e2, this.registry = t2;
    }
  }
  let C = e.g, _ = C.MutationObserver || C.WebKitMutationObserver;
  function T(e2) {
    return function() {
      let t2 = setTimeout(n2, 0), i2 = setInterval(n2, 50);
      function n2() {
        clearTimeout(t2), clearInterval(i2), e2();
      }
    };
  }
  let O = "function" == typeof _ ? function(e2) {
    let t2 = 1, i2 = new _(e2), n2 = document.createTextNode("");
    return i2.observe(n2, { characterData: true }), function() {
      n2.data = t2 = -t2;
    };
  } : T;
  class I {
    call() {
      try {
        this.task && this.task();
      } catch (e2) {
        this.onError(e2);
      } finally {
        this.task = null, this.release(this);
      }
    }
    constructor(e2, t2) {
      this.onError = e2, this.release = t2, this.task = null;
    }
  }
  let E = new class {
    enqueueTask(e2) {
      let { queue: t2, requestFlush: i2 } = this;
      t2.length || (i2(), this.flushing = true), t2[t2.length] = e2;
    }
    constructor() {
      this.queue = [], this.pendingErrors = [], this.flushing = false, this.index = 0, this.capacity = 1024, this.flush = () => {
        let { queue: e2 } = this;
        for (; this.index < e2.length; ) {
          let t2 = this.index;
          if (this.index++, e2[t2].call(), this.index > this.capacity) {
            for (let t3 = 0, i2 = e2.length - this.index; t3 < i2; t3++) e2[t3] = e2[t3 + this.index];
            e2.length -= this.index, this.index = 0;
          }
        }
        e2.length = 0, this.index = 0, this.flushing = false;
      }, this.registerPendingError = (e2) => {
        this.pendingErrors.push(e2), this.requestErrorThrow();
      }, this.requestFlush = O(this.flush), this.requestErrorThrow = T(() => {
        if (this.pendingErrors.length) throw this.pendingErrors.shift();
      });
    }
  }(), A = new class {
    create(e2) {
      let t2 = this.freeTasks, i2 = t2.length ? t2.pop() : new I(this.onError, (e3) => t2[t2.length] = e3);
      return i2.task = e2, i2;
    }
    constructor(e2) {
      this.onError = e2, this.freeTasks = [];
    }
  }(E.registerPendingError), R = "dnd-core/ADD_SOURCE", D = "dnd-core/ADD_TARGET", P = "dnd-core/REMOVE_SOURCE", L = "dnd-core/REMOVE_TARGET";
  function N(e2, t2) {
    t2 && Array.isArray(e2) ? e2.forEach((e3) => N(e3, false)) : c("string" == typeof e2 || "symbol" == typeof e2, t2 ? "Type can only be a string, a symbol, or an array of either." : "Type can only be a string or a symbol.");
  }
  (t = i || (i = {})).SOURCE = "SOURCE", t.TARGET = "TARGET";
  let M = 0;
  function G(e2) {
    switch (e2[0]) {
      case "S":
        return i.SOURCE;
      case "T":
        return i.TARGET;
      default:
        throw Error(`Cannot parse handler ID: ${e2}`);
    }
  }
  function $(e2, t2) {
    let i2 = e2.entries(), n2 = false;
    do {
      let { done: e3, value: [, r2] } = i2.next();
      if (r2 === t2) return true;
      n2 = !!e3;
    } while (!n2);
    return false;
  }
  class z {
    addSource(e2, t2) {
      N(e2), c("function" == typeof t2.canDrag, "Expected canDrag to be a function."), c("function" == typeof t2.beginDrag, "Expected beginDrag to be a function."), c("function" == typeof t2.endDrag, "Expected endDrag to be a function.");
      let n2 = this.addHandler(i.SOURCE, e2, t2);
      return this.store.dispatch({ type: R, payload: { sourceId: n2 } }), n2;
    }
    addTarget(e2, t2) {
      N(e2, true), c("function" == typeof t2.canDrop, "Expected canDrop to be a function."), c("function" == typeof t2.hover, "Expected hover to be a function."), c("function" == typeof t2.drop, "Expected beginDrag to be a function.");
      let n2 = this.addHandler(i.TARGET, e2, t2);
      return this.store.dispatch({ type: D, payload: { targetId: n2 } }), n2;
    }
    containsHandler(e2) {
      return $(this.dragSources, e2) || $(this.dropTargets, e2);
    }
    getSource(e2, t2 = false) {
      return c(this.isSourceId(e2), "Expected a valid source ID."), t2 && e2 === this.pinnedSourceId ? this.pinnedSource : this.dragSources.get(e2);
    }
    getTarget(e2) {
      return c(this.isTargetId(e2), "Expected a valid target ID."), this.dropTargets.get(e2);
    }
    getSourceType(e2) {
      return c(this.isSourceId(e2), "Expected a valid source ID."), this.types.get(e2);
    }
    getTargetType(e2) {
      return c(this.isTargetId(e2), "Expected a valid target ID."), this.types.get(e2);
    }
    isSourceId(e2) {
      return G(e2) === i.SOURCE;
    }
    isTargetId(e2) {
      return G(e2) === i.TARGET;
    }
    removeSource(e2) {
      var t2;
      c(this.getSource(e2), "Expected an existing source."), this.store.dispatch({ type: P, payload: { sourceId: e2 } }), t2 = () => {
        this.dragSources.delete(e2), this.types.delete(e2);
      }, E.enqueueTask(A.create(t2));
    }
    removeTarget(e2) {
      c(this.getTarget(e2), "Expected an existing target."), this.store.dispatch({ type: L, payload: { targetId: e2 } }), this.dropTargets.delete(e2), this.types.delete(e2);
    }
    pinSource(e2) {
      let t2 = this.getSource(e2);
      c(t2, "Expected an existing source."), this.pinnedSourceId = e2, this.pinnedSource = t2;
    }
    unpinSource() {
      c(this.pinnedSource, "No source is pinned at the time."), this.pinnedSourceId = null, this.pinnedSource = null;
    }
    addHandler(e2, t2, n2) {
      let r2 = (function(e3) {
        let t3 = (M++).toString();
        switch (e3) {
          case i.SOURCE:
            return `S${t3}`;
          case i.TARGET:
            return `T${t3}`;
          default:
            throw Error(`Unknown Handler Role: ${e3}`);
        }
      })(e2);
      return this.types.set(r2, t2), e2 === i.SOURCE ? this.dragSources.set(r2, n2) : e2 === i.TARGET && this.dropTargets.set(r2, n2), r2;
    }
    constructor(e2) {
      this.types = /* @__PURE__ */ new Map(), this.dragSources = /* @__PURE__ */ new Map(), this.dropTargets = /* @__PURE__ */ new Map(), this.pinnedSourceId = null, this.pinnedSource = null, this.store = e2;
    }
  }
  let U = { initialSourceClientOffset: null, initialClientOffset: null, clientOffset: null };
  function F(e2) {
    for (var t2 = 1; t2 < arguments.length; t2++) {
      var i2 = null != arguments[t2] ? arguments[t2] : {}, n2 = Object.keys(i2);
      "function" == typeof Object.getOwnPropertySymbols && (n2 = n2.concat(Object.getOwnPropertySymbols(i2).filter(function(e3) {
        return Object.getOwnPropertyDescriptor(i2, e3).enumerable;
      }))), n2.forEach(function(t3) {
        var n3;
        n3 = i2[t3], t3 in e2 ? Object.defineProperty(e2, t3, { value: n3, enumerable: true, configurable: true, writable: true }) : e2[t3] = n3;
      });
    }
    return e2;
  }
  let X = { itemType: null, item: null, sourceId: null, targetIds: [], dropResult: null, didDrop: false, isSourcePublic: null };
  function W(e2 = {}, t2) {
    var i2;
    return { dirtyHandlerIds: (function(e3 = w, t3) {
      let i3, n2, r2;
      switch (t3.type) {
        case p:
          break;
        case R:
        case D:
        case L:
        case P:
          return w;
        default:
          return j;
      }
      let { targetIds: s2 = [], prevTargetIds: a2 = [] } = t3.payload, o2 = (i3 = /* @__PURE__ */ new Map(), n2 = (e4) => {
        i3.set(e4, i3.has(e4) ? i3.get(e4) + 1 : 1);
      }, s2.forEach(n2), a2.forEach(n2), r2 = [], i3.forEach((e4, t4) => {
        1 === e4 && r2.push(t4);
      }), r2);
      if (!(o2.length > 0 || !(function(e4, t4, i4 = (e5, t5) => e5 === t5) {
        if (e4.length !== t4.length) return false;
        for (let n3 = 0; n3 < e4.length; ++n3) if (!i4(e4[n3], t4[n3])) return false;
        return true;
      })(s2, a2))) return w;
      let l2 = a2[a2.length - 1], c2 = s2[s2.length - 1];
      return l2 !== c2 && (l2 && o2.push(l2), c2 && o2.push(c2)), o2;
    })(e2.dirtyHandlerIds, { type: t2.type, payload: (function(e3) {
      for (var t3 = 1; t3 < arguments.length; t3++) {
        var i3 = null != arguments[t3] ? arguments[t3] : {}, n2 = Object.keys(i3);
        "function" == typeof Object.getOwnPropertySymbols && (n2 = n2.concat(Object.getOwnPropertySymbols(i3).filter(function(e4) {
          return Object.getOwnPropertyDescriptor(i3, e4).enumerable;
        }))), n2.forEach(function(t4) {
          var n3;
          n3 = i3[t4], t4 in e3 ? Object.defineProperty(e3, t4, { value: n3, enumerable: true, configurable: true, writable: true }) : e3[t4] = n3;
        });
      }
      return e3;
    })({}, t2.payload, { prevTargetIds: (i2 = [], "dragOperation.targetIds".split(".").reduce((e3, t3) => e3 && e3[t3] ? e3[t3] : i2 || null, e2)) }) }), dragOffset: (function(e3 = U, t3) {
      let { payload: i3 } = t3;
      switch (t3.type) {
        case d:
        case u:
          return { initialSourceClientOffset: i3.sourceClientOffset, initialClientOffset: i3.clientOffset, clientOffset: i3.clientOffset };
        case p:
          var n2, r2;
          if (n2 = e3.clientOffset, r2 = i3.clientOffset, !n2 && !r2 || n2 && r2 && n2.x === r2.x && n2.y === r2.y) return e3;
          return (function(e4) {
            for (var t4 = 1; t4 < arguments.length; t4++) {
              var i4 = null != arguments[t4] ? arguments[t4] : {}, n3 = Object.keys(i4);
              "function" == typeof Object.getOwnPropertySymbols && (n3 = n3.concat(Object.getOwnPropertySymbols(i4).filter(function(e5) {
                return Object.getOwnPropertyDescriptor(i4, e5).enumerable;
              }))), n3.forEach(function(t5) {
                var n4;
                n4 = i4[t5], t5 in e4 ? Object.defineProperty(e4, t5, { value: n4, enumerable: true, configurable: true, writable: true }) : e4[t5] = n4;
              });
            }
            return e4;
          })({}, e3, { clientOffset: i3.clientOffset });
        case m:
        case g:
          return U;
        default:
          return e3;
      }
    })(e2.dragOffset, t2), refCount: (function(e3 = 0, t3) {
      switch (t3.type) {
        case R:
        case D:
          return e3 + 1;
        case P:
        case L:
          return e3 - 1;
        default:
          return e3;
      }
    })(e2.refCount, t2), dragOperation: (function(e3 = X, t3) {
      let { payload: i3 } = t3;
      switch (t3.type) {
        case u:
          return F({}, e3, { itemType: i3.itemType, item: i3.item, sourceId: i3.sourceId, isSourcePublic: i3.isSourcePublic, dropResult: null, didDrop: false });
        case f:
          return F({}, e3, { isSourcePublic: true });
        case p:
          return F({}, e3, { targetIds: i3.targetIds });
        case L:
          var n2, r2;
          if (-1 === e3.targetIds.indexOf(i3.targetId)) return e3;
          return F({}, e3, { targetIds: (n2 = e3.targetIds, r2 = i3.targetId, n2.filter((e4) => e4 !== r2)) });
        case g:
          return F({}, e3, { dropResult: i3.dropResult, didDrop: true, targetIds: [] });
        case m:
          return F({}, e3, { itemType: null, item: null, sourceId: null, dropResult: null, didDrop: false, isSourcePublic: null, targetIds: [] });
        default:
          return e3;
      }
    })(e2.dragOperation, t2), stateId: (function(e3 = 0) {
      return e3 + 1;
    })(e2.stateId) };
  }
  var H = e.i(191788);
  let B = (0, H.createContext)({ dragDropManager: void 0 });
  e.s(["f", 0, B], 87911);
  let q = 0, K = /* @__PURE__ */ Symbol.for("__REACT_DND_CONTEXT_INSTANCE__");
  var V = (0, H.memo)(function(t2) {
    var i2, { children: r2 } = t2;
    let [o2, c2] = "manager" in (i2 = (function(e2, t3) {
      if (null == e2) return {};
      var i3, n2, r3 = (function(e3, t4) {
        if (null == e3) return {};
        var i4, n3, r4 = {}, s3 = Object.keys(e3);
        for (n3 = 0; n3 < s3.length; n3++) i4 = s3[n3], t4.indexOf(i4) >= 0 || (r4[i4] = e3[i4]);
        return r4;
      })(e2, t3);
      if (Object.getOwnPropertySymbols) {
        var s2 = Object.getOwnPropertySymbols(e2);
        for (n2 = 0; n2 < s2.length; n2++) i3 = s2[n2], !(t3.indexOf(i3) >= 0) && Object.prototype.propertyIsEnumerable.call(e2, i3) && (r3[i3] = e2[i3]);
      }
      return r3;
    })(t2, ["children"])) ? [{ dragDropManager: i2.manager }, false] : [(function(t3, i3 = (function() {
      return e.g;
    })(), n2, r3) {
      return i3[K] || (i3[K] = { dragDropManager: (function(e2, t4, i4 = {}, n3 = false) {
        var r4;
        let o3, c3 = (r4 = n3, o3 = "u" > typeof window && window.__REDUX_DEVTOOLS_EXTENSION__, (function e3(t5, i5, n4) {
          if ("function" == typeof i5 && "function" == typeof n4 || "function" == typeof n4 && "function" == typeof arguments[3]) throw Error(s(0));
          if ("function" == typeof i5 && void 0 === n4 && (n4 = i5, i5 = void 0), void 0 !== n4) {
            if ("function" != typeof n4) throw Error(s(1));
            return n4(e3)(t5, i5);
          }
          if ("function" != typeof t5) throw Error(s(2));
          var r5, o4 = t5, c4 = i5, h3 = [], d3 = h3, u3 = false;
          function f2() {
            d3 === h3 && (d3 = h3.slice());
          }
          function p2() {
            if (u3) throw Error(s(3));
            return c4;
          }
          function g2(e4) {
            if ("function" != typeof e4) throw Error(s(4));
            if (u3) throw Error(s(5));
            var t6 = true;
            return f2(), d3.push(e4), function() {
              if (t6) {
                if (u3) throw Error(s(6));
                t6 = false, f2();
                var i6 = d3.indexOf(e4);
                d3.splice(i6, 1), h3 = null;
              }
            };
          }
          function m2(e4) {
            if (!(function(e5) {
              if ("object" != typeof e5 || null === e5) return false;
              for (var t7 = e5; null !== Object.getPrototypeOf(t7); ) t7 = Object.getPrototypeOf(t7);
              return Object.getPrototypeOf(e5) === t7;
            })(e4)) throw Error(s(7));
            if (void 0 === e4.type) throw Error(s(8));
            if (u3) throw Error(s(9));
            try {
              u3 = true, c4 = o4(c4, e4);
            } finally {
              u3 = false;
            }
            for (var t6 = h3 = d3, i6 = 0; i6 < t6.length; i6++) (0, t6[i6])();
            return e4;
          }
          return m2({ type: l.INIT }), (r5 = { dispatch: m2, subscribe: g2, getState: p2, replaceReducer: function(e4) {
            if ("function" != typeof e4) throw Error(s(10));
            o4 = e4, m2({ type: l.REPLACE });
          } })[a] = function() {
            var e4;
            return (e4 = { subscribe: function(e5) {
              if ("object" != typeof e5 || null === e5) throw Error(s(11));
              function t6() {
                e5.next && e5.next(p2());
              }
              return t6(), { unsubscribe: g2(t6) };
            } })[a] = function() {
              return this;
            }, e4;
          }, r5;
        })(W, r4 && o3 && o3({ name: "dnd-core", instanceId: "dnd-core" }))), h2 = new S(c3, new z(c3)), d2 = new x(c3, h2), u2 = e2(d2, t4, i4);
        return d2.receiveBackend(u2), d2;
      })(t3, i3, n2, r3) }), i3[K];
    })(i2.backend, i2.context, i2.options, i2.debugMode), !i2.context];
    return (0, H.useEffect)(() => {
      if (c2) {
        let t3 = e.g;
        return ++q, () => {
          0 == --q && (t3[K] = null);
        };
      }
    }, []), (0, n.jsx)(B.Provider, { value: o2, children: r2 });
  });
  function J(e2) {
    let t2 = null;
    return () => (null == t2 && (t2 = e2()), t2);
  }
  e.s(["f", 0, V], 114902);
  class Y {
    enter(e2) {
      var t2, i2;
      let n2, r2, s2, a2 = this.entered.length, o2 = (t3) => this.isNodeInDocument(t3) && (!t3.contains || t3.contains(e2));
      return this.entered = (t2 = this.entered.filter(o2), i2 = [e2], n2 = /* @__PURE__ */ new Set(), r2 = (e3) => n2.add(e3), t2.forEach(r2), i2.forEach(r2), s2 = [], n2.forEach((e3) => s2.push(e3)), s2), 0 === a2 && this.entered.length > 0;
    }
    leave(e2) {
      var t2;
      let i2 = this.entered.length;
      return this.entered = (t2 = this.entered.filter(this.isNodeInDocument), t2.filter((t3) => t3 !== e2)), i2 > 0 && 0 === this.entered.length;
    }
    reset() {
      this.entered = [];
    }
    constructor(e2) {
      this.entered = [], this.isNodeInDocument = e2;
    }
  }
  class Q {
    initializeExposedProperties() {
      Object.keys(this.config.exposeProperties).forEach((e2) => {
        Object.defineProperty(this.item, e2, { configurable: true, enumerable: true, get: () => (console.warn(`Browser doesn't allow reading "${e2}" until the drop event.`), null) });
      });
    }
    loadDataTransfer(e2) {
      if (e2) {
        let t2 = {};
        Object.keys(this.config.exposeProperties).forEach((i2) => {
          let n2 = this.config.exposeProperties[i2];
          null != n2 && (t2[i2] = { value: n2(e2, this.config.matchesTypes), configurable: true, enumerable: true });
        }), Object.defineProperties(this.item, t2);
      }
    }
    canDrag() {
      return true;
    }
    beginDrag() {
      return this.item;
    }
    isDragging(e2, t2) {
      return t2 === e2.getSourceId();
    }
    endDrag() {
    }
    constructor(e2) {
      this.config = e2, this.item = {}, this.initializeExposedProperties();
    }
  }
  let Z = "__NATIVE_FILE__", ee = "__NATIVE_URL__", et = "__NATIVE_TEXT__", ei = "__NATIVE_HTML__";
  function en(e2, t2, i2) {
    let n2 = t2.reduce((t3, i3) => t3 || e2.getData(i3), "");
    return null != n2 ? n2 : i2;
  }
  e.s(["FILE", 0, Z, "HTML", 0, ei, "TEXT", 0, et, "URL", 0, ee], 218271);
  let er = { [Z]: { exposeProperties: { files: (e2) => Array.prototype.slice.call(e2.files), items: (e2) => e2.items, dataTransfer: (e2) => e2 }, matchesTypes: ["Files"] }, [ei]: { exposeProperties: { html: (e2, t2) => en(e2, t2, ""), dataTransfer: (e2) => e2 }, matchesTypes: ["Html", "text/html"] }, [ee]: { exposeProperties: { urls: (e2, t2) => en(e2, t2, "").split("\n"), dataTransfer: (e2) => e2 }, matchesTypes: ["Url", "text/uri-list"] }, [et]: { exposeProperties: { text: (e2, t2) => en(e2, t2, ""), dataTransfer: (e2) => e2 }, matchesTypes: ["Text", "text/plain"] } };
  function es(e2) {
    if (!e2) return null;
    let t2 = Array.prototype.slice.call(e2.types || []);
    return Object.keys(er).filter((e3) => {
      let i2 = er[e3];
      return !!(null == i2 ? void 0 : i2.matchesTypes) && i2.matchesTypes.some((e4) => t2.indexOf(e4) > -1);
    })[0] || null;
  }
  var ea = e.i(218271);
  let eo = J(() => /firefox/i.test(navigator.userAgent)), el = J(() => !!window.safari);
  class ec {
    interpolate(e2) {
      let t2, { xs: i2, ys: n2, c1s: r2, c2s: s2, c3s: a2 } = this, o2 = i2.length - 1;
      if (e2 === i2[o2]) return n2[o2];
      let l2 = 0, c2 = a2.length - 1;
      for (; l2 <= c2; ) {
        let r3 = i2[t2 = Math.floor(0.5 * (l2 + c2))];
        if (r3 < e2) l2 = t2 + 1;
        else {
          if (!(r3 > e2)) return n2[t2];
          c2 = t2 - 1;
        }
      }
      let h2 = e2 - i2[o2 = Math.max(0, c2)], d2 = h2 * h2;
      return n2[o2] + r2[o2] * h2 + s2[o2] * d2 + a2[o2] * h2 * d2;
    }
    constructor(e2, t2) {
      let i2, n2, r2, { length: s2 } = e2, a2 = [];
      for (let e3 = 0; e3 < s2; e3++) a2.push(e3);
      a2.sort((t3, i3) => e2[t3] < e2[i3] ? -1 : 1);
      let o2 = [], l2 = [], c2 = [];
      for (let r3 = 0; r3 < s2 - 1; r3++) i2 = e2[r3 + 1] - e2[r3], n2 = t2[r3 + 1] - t2[r3], l2.push(i2), o2.push(n2), c2.push(n2 / i2);
      let h2 = [c2[0]];
      for (let e3 = 0; e3 < l2.length - 1; e3++) {
        let t3 = c2[e3], n3 = c2[e3 + 1];
        if (t3 * n3 <= 0) h2.push(0);
        else {
          i2 = l2[e3];
          let r3 = l2[e3 + 1], s3 = i2 + r3;
          h2.push(3 * s3 / ((s3 + r3) / t3 + (s3 + i2) / n3));
        }
      }
      h2.push(c2[c2.length - 1]);
      let d2 = [], u2 = [];
      for (let e3 = 0; e3 < h2.length - 1; e3++) {
        r2 = c2[e3];
        let t3 = h2[e3], i3 = 1 / l2[e3], n3 = t3 + h2[e3 + 1] - r2 - r2;
        d2.push((r2 - t3 - n3) * i3), u2.push(n3 * i3 * i3);
      }
      this.xs = e2, this.ys = t2, this.c1s = h2, this.c2s = d2, this.c3s = u2;
    }
  }
  function eh(e2) {
    let t2 = 1 === e2.nodeType ? e2 : e2.parentElement;
    if (!t2) return null;
    let { top: i2, left: n2 } = t2.getBoundingClientRect();
    return { x: n2, y: i2 };
  }
  function ed(e2) {
    return { x: e2.clientX, y: e2.clientY };
  }
  class eu {
    get window() {
      return this.globalContext ? this.globalContext : "u" > typeof window ? window : void 0;
    }
    get document() {
      var e2;
      return (null == (e2 = this.globalContext) ? void 0 : e2.document) ? this.globalContext.document : this.window ? this.window.document : void 0;
    }
    get rootElement() {
      var e2;
      return (null == (e2 = this.optionsArgs) ? void 0 : e2.rootElement) || this.window;
    }
    constructor(e2, t2) {
      this.ownerDocument = null, this.globalContext = e2, this.optionsArgs = t2;
    }
  }
  function ef(e2) {
    for (var t2 = 1; t2 < arguments.length; t2++) {
      var i2 = null != arguments[t2] ? arguments[t2] : {}, n2 = Object.keys(i2);
      "function" == typeof Object.getOwnPropertySymbols && (n2 = n2.concat(Object.getOwnPropertySymbols(i2).filter(function(e3) {
        return Object.getOwnPropertyDescriptor(i2, e3).enumerable;
      }))), n2.forEach(function(t3) {
        var n3;
        n3 = i2[t3], t3 in e2 ? Object.defineProperty(e2, t3, { value: n3, enumerable: true, configurable: true, writable: true }) : e2[t3] = n3;
      });
    }
    return e2;
  }
  class ep {
    profile() {
      var e2, t2;
      return { sourcePreviewNodes: this.sourcePreviewNodes.size, sourcePreviewNodeOptions: this.sourcePreviewNodeOptions.size, sourceNodeOptions: this.sourceNodeOptions.size, sourceNodes: this.sourceNodes.size, dragStartSourceIds: (null == (e2 = this.dragStartSourceIds) ? void 0 : e2.length) || 0, dropTargetIds: this.dropTargetIds.length, dragEnterTargetIds: this.dragEnterTargetIds.length, dragOverTargetIds: (null == (t2 = this.dragOverTargetIds) ? void 0 : t2.length) || 0 };
    }
    get window() {
      return this.options.window;
    }
    get document() {
      return this.options.document;
    }
    get rootElement() {
      return this.options.rootElement;
    }
    setup() {
      let e2 = this.rootElement;
      if (void 0 !== e2) {
        if (e2.__isReactDndBackendSetUp) throw Error("Cannot have two HTML5 backends at the same time.");
        e2.__isReactDndBackendSetUp = true, this.addEventListeners(e2);
      }
    }
    teardown() {
      let e2 = this.rootElement;
      if (void 0 !== e2 && (e2.__isReactDndBackendSetUp = false, this.removeEventListeners(this.rootElement), this.clearCurrentDragSourceNode(), this.asyncEndDragFrameId)) {
        var t2;
        null == (t2 = this.window) || t2.cancelAnimationFrame(this.asyncEndDragFrameId);
      }
    }
    connectDragPreview(e2, t2, i2) {
      return this.sourcePreviewNodeOptions.set(e2, i2), this.sourcePreviewNodes.set(e2, t2), () => {
        this.sourcePreviewNodes.delete(e2), this.sourcePreviewNodeOptions.delete(e2);
      };
    }
    connectDragSource(e2, t2, i2) {
      this.sourceNodes.set(e2, t2), this.sourceNodeOptions.set(e2, i2);
      let n2 = (t3) => this.handleDragStart(t3, e2), r2 = (e3) => this.handleSelectStart(e3);
      return t2.setAttribute("draggable", "true"), t2.addEventListener("dragstart", n2), t2.addEventListener("selectstart", r2), () => {
        this.sourceNodes.delete(e2), this.sourceNodeOptions.delete(e2), t2.removeEventListener("dragstart", n2), t2.removeEventListener("selectstart", r2), t2.setAttribute("draggable", "false");
      };
    }
    connectDropTarget(e2, t2) {
      let i2 = (t3) => this.handleDragEnter(t3, e2), n2 = (t3) => this.handleDragOver(t3, e2), r2 = (t3) => this.handleDrop(t3, e2);
      return t2.addEventListener("dragenter", i2), t2.addEventListener("dragover", n2), t2.addEventListener("drop", r2), () => {
        t2.removeEventListener("dragenter", i2), t2.removeEventListener("dragover", n2), t2.removeEventListener("drop", r2);
      };
    }
    addEventListeners(e2) {
      e2.addEventListener && (e2.addEventListener("dragstart", this.handleTopDragStart), e2.addEventListener("dragstart", this.handleTopDragStartCapture, true), e2.addEventListener("dragend", this.handleTopDragEndCapture, true), e2.addEventListener("dragenter", this.handleTopDragEnter), e2.addEventListener("dragenter", this.handleTopDragEnterCapture, true), e2.addEventListener("dragleave", this.handleTopDragLeaveCapture, true), e2.addEventListener("dragover", this.handleTopDragOver), e2.addEventListener("dragover", this.handleTopDragOverCapture, true), e2.addEventListener("drop", this.handleTopDrop), e2.addEventListener("drop", this.handleTopDropCapture, true));
    }
    removeEventListeners(e2) {
      e2.removeEventListener && (e2.removeEventListener("dragstart", this.handleTopDragStart), e2.removeEventListener("dragstart", this.handleTopDragStartCapture, true), e2.removeEventListener("dragend", this.handleTopDragEndCapture, true), e2.removeEventListener("dragenter", this.handleTopDragEnter), e2.removeEventListener("dragenter", this.handleTopDragEnterCapture, true), e2.removeEventListener("dragleave", this.handleTopDragLeaveCapture, true), e2.removeEventListener("dragover", this.handleTopDragOver), e2.removeEventListener("dragover", this.handleTopDragOverCapture, true), e2.removeEventListener("drop", this.handleTopDrop), e2.removeEventListener("drop", this.handleTopDropCapture, true));
    }
    getCurrentSourceNodeOptions() {
      let e2 = this.monitor.getSourceId(), t2 = this.sourceNodeOptions.get(e2);
      return ef({ dropEffect: this.altKeyPressed ? "copy" : "move" }, t2 || {});
    }
    getCurrentDropEffect() {
      return this.isDraggingNativeItem() ? "copy" : this.getCurrentSourceNodeOptions().dropEffect;
    }
    getCurrentSourcePreviewNodeOptions() {
      let e2 = this.monitor.getSourceId();
      return ef({ anchorX: 0.5, anchorY: 0.5, captureDraggingState: false }, this.sourcePreviewNodeOptions.get(e2) || {});
    }
    isDraggingNativeItem() {
      let e2 = this.monitor.getItemType();
      return Object.keys(ea).some((t2) => ea[t2] === e2);
    }
    beginDragNativeItem(e2, t2) {
      this.clearCurrentDragSourceNode(), this.currentNativeSource = (function(e3, t3) {
        let i2 = er[e3];
        if (!i2) throw Error(`native type ${e3} has no configuration`);
        let n2 = new Q(i2);
        return n2.loadDataTransfer(t3), n2;
      })(e2, t2), this.currentNativeHandle = this.registry.addSource(e2, this.currentNativeSource), this.actions.beginDrag([this.currentNativeHandle]);
    }
    setCurrentDragSourceNode(e2) {
      this.clearCurrentDragSourceNode(), this.currentDragSourceNode = e2, this.mouseMoveTimeoutTimer = setTimeout(() => {
        var e3;
        return null == (e3 = this.rootElement) ? void 0 : e3.addEventListener("mousemove", this.endDragIfSourceWasRemovedFromDOM, true);
      }, 1e3);
    }
    clearCurrentDragSourceNode() {
      if (this.currentDragSourceNode) {
        if (this.currentDragSourceNode = null, this.rootElement) {
          var e2;
          null == (e2 = this.window) || e2.clearTimeout(this.mouseMoveTimeoutTimer || void 0), this.rootElement.removeEventListener("mousemove", this.endDragIfSourceWasRemovedFromDOM, true);
        }
        return this.mouseMoveTimeoutTimer = null, true;
      }
      return false;
    }
    handleDragStart(e2, t2) {
      e2.defaultPrevented || (this.dragStartSourceIds || (this.dragStartSourceIds = []), this.dragStartSourceIds.unshift(t2));
    }
    handleDragEnter(e2, t2) {
      this.dragEnterTargetIds.unshift(t2);
    }
    handleDragOver(e2, t2) {
      null === this.dragOverTargetIds && (this.dragOverTargetIds = []), this.dragOverTargetIds.unshift(t2);
    }
    handleDrop(e2, t2) {
      this.dropTargetIds.unshift(t2);
    }
    constructor(e2, t2, i2) {
      this.sourcePreviewNodes = /* @__PURE__ */ new Map(), this.sourcePreviewNodeOptions = /* @__PURE__ */ new Map(), this.sourceNodes = /* @__PURE__ */ new Map(), this.sourceNodeOptions = /* @__PURE__ */ new Map(), this.dragStartSourceIds = null, this.dropTargetIds = [], this.dragEnterTargetIds = [], this.currentNativeSource = null, this.currentNativeHandle = null, this.currentDragSourceNode = null, this.altKeyPressed = false, this.mouseMoveTimeoutTimer = null, this.asyncEndDragFrameId = null, this.dragOverTargetIds = null, this.lastClientOffset = null, this.hoverRafId = null, this.getSourceClientOffset = (e3) => {
        let t3 = this.sourceNodes.get(e3);
        return t3 && eh(t3) || null;
      }, this.endDragNativeItem = () => {
        this.isDraggingNativeItem() && (this.actions.endDrag(), this.currentNativeHandle && this.registry.removeSource(this.currentNativeHandle), this.currentNativeHandle = null, this.currentNativeSource = null);
      }, this.isNodeInDocument = (e3) => !!(e3 && this.document && this.document.body && this.document.body.contains(e3)), this.endDragIfSourceWasRemovedFromDOM = () => {
        let e3 = this.currentDragSourceNode;
        null == e3 || this.isNodeInDocument(e3) || (this.clearCurrentDragSourceNode() && this.monitor.isDragging() && this.actions.endDrag(), this.cancelHover());
      }, this.scheduleHover = (e3) => {
        null === this.hoverRafId && "u" > typeof requestAnimationFrame && (this.hoverRafId = requestAnimationFrame(() => {
          this.monitor.isDragging() && this.actions.hover(e3 || [], { clientOffset: this.lastClientOffset }), this.hoverRafId = null;
        }));
      }, this.cancelHover = () => {
        null !== this.hoverRafId && "u" > typeof cancelAnimationFrame && (cancelAnimationFrame(this.hoverRafId), this.hoverRafId = null);
      }, this.handleTopDragStartCapture = () => {
        this.clearCurrentDragSourceNode(), this.dragStartSourceIds = [];
      }, this.handleTopDragStart = (e3) => {
        if (e3.defaultPrevented) return;
        let { dragStartSourceIds: t3 } = this;
        this.dragStartSourceIds = null;
        let i3 = ed(e3);
        this.monitor.isDragging() && (this.actions.endDrag(), this.cancelHover()), this.actions.beginDrag(t3 || [], { publishSource: false, getSourceClientOffset: this.getSourceClientOffset, clientOffset: i3 });
        let { dataTransfer: n2 } = e3, r2 = es(n2);
        if (this.monitor.isDragging()) {
          if (n2 && "function" == typeof n2.setDragImage) {
            let e4 = this.monitor.getSourceId(), t5 = this.sourceNodes.get(e4), r3 = this.sourcePreviewNodes.get(e4) || t5;
            if (r3) {
              let { anchorX: e5, anchorY: s2, offsetX: a2, offsetY: o2 } = this.getCurrentSourcePreviewNodeOptions(), l2 = (function(e6, t6, i4, n3, r4) {
                var s3;
                let a3, o3, l3, c2 = "IMG" === t6.nodeName && (eo() || !(null == (s3 = document.documentElement) ? void 0 : s3.contains(t6))), h2 = eh(c2 ? e6 : t6), d2 = { x: i4.x - h2.x, y: i4.y - h2.y }, { offsetWidth: u2, offsetHeight: f2 } = e6, { anchorX: p2, anchorY: g2 } = n3, { dragPreviewWidth: m2, dragPreviewHeight: y2 } = (a3 = c2 ? t6.width : u2, o3 = c2 ? t6.height : f2, el() && c2 && (o3 /= window.devicePixelRatio, a3 /= window.devicePixelRatio), { dragPreviewWidth: a3, dragPreviewHeight: o3 }), { offsetX: b2, offsetY: v2 } = r4;
                return { x: 0 === b2 || b2 ? b2 : new ec([0, 0.5, 1], [d2.x, d2.x / u2 * m2, d2.x + m2 - u2]).interpolate(p2), y: 0 === v2 || v2 ? v2 : (l3 = new ec([0, 0.5, 1], [d2.y, d2.y / f2 * y2, d2.y + y2 - f2]).interpolate(g2), el() && c2 && (l3 += (window.devicePixelRatio - 1) * y2), l3) };
              })(t5, r3, i3, { anchorX: e5, anchorY: s2 }, { offsetX: a2, offsetY: o2 });
              n2.setDragImage(r3, l2.x, l2.y);
            }
          }
          try {
            null == n2 || n2.setData("application/json", {});
          } catch (e4) {
          }
          this.setCurrentDragSourceNode(e3.target);
          let { captureDraggingState: t4 } = this.getCurrentSourcePreviewNodeOptions();
          t4 ? this.actions.publishDragSource() : setTimeout(() => this.actions.publishDragSource(), 0);
        } else if (r2) this.beginDragNativeItem(r2);
        else {
          if (n2 && !n2.types && (e3.target && !e3.target.hasAttribute || !e3.target.hasAttribute("draggable"))) return;
          e3.preventDefault();
        }
      }, this.handleTopDragEndCapture = () => {
        this.clearCurrentDragSourceNode() && this.monitor.isDragging() && this.actions.endDrag(), this.cancelHover();
      }, this.handleTopDragEnterCapture = (e3) => {
        if (this.dragEnterTargetIds = [], this.isDraggingNativeItem()) {
          var t3;
          null == (t3 = this.currentNativeSource) || t3.loadDataTransfer(e3.dataTransfer);
        }
        if (!this.enterLeaveCounter.enter(e3.target) || this.monitor.isDragging()) return;
        let { dataTransfer: i3 } = e3, n2 = es(i3);
        n2 && this.beginDragNativeItem(n2, i3);
      }, this.handleTopDragEnter = (e3) => {
        let { dragEnterTargetIds: t3 } = this;
        this.dragEnterTargetIds = [], !this.monitor.isDragging() || (this.altKeyPressed = e3.altKey, t3.length > 0 && this.actions.hover(t3, { clientOffset: ed(e3) }), t3.some((e4) => this.monitor.canDropOnTarget(e4)) && (e3.preventDefault(), e3.dataTransfer && (e3.dataTransfer.dropEffect = this.getCurrentDropEffect())));
      }, this.handleTopDragOverCapture = (e3) => {
        if (this.dragOverTargetIds = [], this.isDraggingNativeItem()) {
          var t3;
          null == (t3 = this.currentNativeSource) || t3.loadDataTransfer(e3.dataTransfer);
        }
      }, this.handleTopDragOver = (e3) => {
        let { dragOverTargetIds: t3 } = this;
        if (this.dragOverTargetIds = [], !this.monitor.isDragging()) {
          e3.preventDefault(), e3.dataTransfer && (e3.dataTransfer.dropEffect = "none");
          return;
        }
        this.altKeyPressed = e3.altKey, this.lastClientOffset = ed(e3), this.scheduleHover(t3), (t3 || []).some((e4) => this.monitor.canDropOnTarget(e4)) ? (e3.preventDefault(), e3.dataTransfer && (e3.dataTransfer.dropEffect = this.getCurrentDropEffect())) : this.isDraggingNativeItem() ? e3.preventDefault() : (e3.preventDefault(), e3.dataTransfer && (e3.dataTransfer.dropEffect = "none"));
      }, this.handleTopDragLeaveCapture = (e3) => {
        this.isDraggingNativeItem() && e3.preventDefault(), this.enterLeaveCounter.leave(e3.target) && (this.isDraggingNativeItem() && setTimeout(() => this.endDragNativeItem(), 0), this.cancelHover());
      }, this.handleTopDropCapture = (e3) => {
        if (this.dropTargetIds = [], this.isDraggingNativeItem()) {
          var t3;
          e3.preventDefault(), null == (t3 = this.currentNativeSource) || t3.loadDataTransfer(e3.dataTransfer);
        } else es(e3.dataTransfer) && e3.preventDefault();
        this.enterLeaveCounter.reset();
      }, this.handleTopDrop = (e3) => {
        let { dropTargetIds: t3 } = this;
        this.dropTargetIds = [], this.actions.hover(t3, { clientOffset: ed(e3) }), this.actions.drop({ dropEffect: this.getCurrentDropEffect() }), this.isDraggingNativeItem() ? this.endDragNativeItem() : this.monitor.isDragging() && this.actions.endDrag(), this.cancelHover();
      }, this.handleSelectStart = (e3) => {
        let t3 = e3.target;
        "function" != typeof t3.dragDrop || "INPUT" === t3.tagName || "SELECT" === t3.tagName || "TEXTAREA" === t3.tagName || t3.isContentEditable || (e3.preventDefault(), t3.dragDrop());
      }, this.options = new eu(t2, i2), this.actions = e2.getActions(), this.monitor = e2.getMonitor(), this.registry = e2.getRegistry(), this.enterLeaveCounter = new Y(this.isNodeInDocument);
    }
  }
  e.s(["f", 0, function(e2, t2, i2) {
    return new ep(e2, t2, i2);
  }], 476058);
}, 878737, 204883, 130736, (e) => {
  "use strict";
  var t = e.i(995526), i = e.i(191788);
  let n = "u" > typeof window ? i.useLayoutEffect : i.useEffect;
  e.s(["f", 0, n], 204883), e.s(["f", 0, function(e2, r, s) {
    return (function(e3, r2, s2) {
      let [a, o] = (function(e4, r3, s3) {
        let [a2, o2] = (0, i.useState)(() => r3(e4)), l = (0, i.useCallback)(() => {
          let i2 = r3(e4);
          !(0, t.default)(a2, i2) && (o2(i2), s3 && s3());
        }, [a2, e4, s3]);
        return n(l), [a2, l];
      })(e3, r2, s2);
      return n(function() {
        let t2 = e3.getHandlerId();
        if (null != t2) return e3.subscribeToStateChange(o, { handlerIds: [t2] });
      }, [e3, o]), a;
    })(r, e2 || (() => ({})), () => s.reconnect());
  }], 878737), e.s(["f", 0, function(e2, t2) {
    let n2 = [...t2 || []];
    return null == t2 && "function" != typeof e2 && n2.push(e2), (0, i.useMemo)(() => "function" == typeof e2 ? e2() : e2, n2);
  }], 130736);
}, 459940, (e) => {
  "use strict";
  var t = e.i(191788);
  e.s(["F", 0, function(e2) {
    return (0, t.useMemo)(() => e2.hooks.dragPreview(), [e2]);
  }, "x", 0, function(e2) {
    return (0, t.useMemo)(() => e2.hooks.dragSource(), [e2]);
  }]);
}, 153401, (e) => {
  "use strict";
  var t = e.i(72021), i = e.i(878737), n = e.i(130736), r = e.i(459940), s = e.i(378966), a = e.i(411209), o = e.i(504269), l = e.i(420256), c = e.i(204883), h = e.i(191788);
  class d {
    beginDrag() {
      let e2 = this.spec, t2 = this.monitor, i2 = null;
      return null != (i2 = "object" == typeof e2.item ? e2.item : "function" == typeof e2.item ? e2.item(t2) : {}) ? i2 : null;
    }
    canDrag() {
      let e2 = this.spec, t2 = this.monitor;
      return "boolean" == typeof e2.canDrag ? e2.canDrag : "function" != typeof e2.canDrag || e2.canDrag(t2);
    }
    isDragging(e2, t2) {
      let i2 = this.spec, n2 = this.monitor, { isDragging: r2 } = i2;
      return r2 ? r2(n2) : t2 === e2.getSourceId();
    }
    endDrag() {
      let e2 = this.spec, t2 = this.monitor, i2 = this.connector, { end: n2 } = e2;
      n2 && n2(t2.getItem(), t2), i2.reconnect();
    }
    constructor(e2, t2, i2) {
      this.spec = e2, this.monitor = t2, this.connector = i2;
    }
  }
  e.s(["f", 0, function(e2, u) {
    let f, p, g, m, y = (0, n.f)(e2, u);
    (0, t.f)(!y.begin, "useDrag::spec.begin was deprecated in v14. Replace spec.begin() with spec.item(). (see more here - https://react-dnd.github.io/react-dnd/docs/api/use-drag)");
    let b = (0, a.f)(), v = (0, s.f)(y.options, y.previewOptions);
    return f = (0, l.f)(), p = (0, h.useMemo)(() => new d(y, b, v), [b, v]), (0, h.useEffect)(() => {
      p.spec = y;
    }, [y]), g = p, m = (0, h.useMemo)(() => {
      let e3 = y.type;
      return (0, t.f)(null != e3, "spec.type must be defined"), e3;
    }, [y]), (0, c.f)(function() {
      if (null != m) {
        let [e3, t2] = (0, o.l)(m, g, f);
        return b.receiveHandlerId(e3), v.receiveHandlerId(e3), t2;
      }
    }, [f, b, v, g, m]), [(0, i.f)(y.collect, b, v), (0, r.x)(v), (0, r.F)(v)];
  }], 153401);
}, 378966, 411209, (e) => {
  "use strict";
  var t = e.i(191788), i = e.i(534158), n = e.i(420256), r = e.i(204883);
  e.s(["f", 0, function(e2, s2) {
    let a2 = (0, n.f)(), o2 = (0, t.useMemo)(() => new i.f(a2.getBackend()), [a2]);
    return (0, r.f)(() => (o2.dragSourceOptions = e2 || null, o2.reconnect(), () => o2.disconnectDragSource()), [o2, e2]), (0, r.f)(() => (o2.dragPreviewOptions = s2 || null, o2.reconnect(), () => o2.disconnectDragPreview()), [o2, s2]), o2;
  }], 378966);
  var s = e.i(72021);
  let a = false, o = false;
  class l {
    receiveHandlerId(e2) {
      this.sourceId = e2;
    }
    getHandlerId() {
      return this.sourceId;
    }
    canDrag() {
      (0, s.f)(!a, "You may not call monitor.canDrag() inside your canDrag() implementation. Read more: http://react-dnd.github.io/react-dnd/docs/api/drag-source-monitor");
      try {
        return a = true, this.internalMonitor.canDragSource(this.sourceId);
      } finally {
        a = false;
      }
    }
    isDragging() {
      if (!this.sourceId) return false;
      (0, s.f)(!o, "You may not call monitor.isDragging() inside your isDragging() implementation. Read more: http://react-dnd.github.io/react-dnd/docs/api/drag-source-monitor");
      try {
        return o = true, this.internalMonitor.isDraggingSource(this.sourceId);
      } finally {
        o = false;
      }
    }
    subscribeToStateChange(e2, t2) {
      return this.internalMonitor.subscribeToStateChange(e2, t2);
    }
    isDraggingSource(e2) {
      return this.internalMonitor.isDraggingSource(e2);
    }
    isOverTarget(e2, t2) {
      return this.internalMonitor.isOverTarget(e2, t2);
    }
    getTargetIds() {
      return this.internalMonitor.getTargetIds();
    }
    isSourcePublic() {
      return this.internalMonitor.isSourcePublic();
    }
    getSourceId() {
      return this.internalMonitor.getSourceId();
    }
    subscribeToOffsetChange(e2) {
      return this.internalMonitor.subscribeToOffsetChange(e2);
    }
    canDragSource(e2) {
      return this.internalMonitor.canDragSource(e2);
    }
    canDropOnTarget(e2) {
      return this.internalMonitor.canDropOnTarget(e2);
    }
    getItemType() {
      return this.internalMonitor.getItemType();
    }
    getItem() {
      return this.internalMonitor.getItem();
    }
    getDropResult() {
      return this.internalMonitor.getDropResult();
    }
    didDrop() {
      return this.internalMonitor.didDrop();
    }
    getInitialClientOffset() {
      return this.internalMonitor.getInitialClientOffset();
    }
    getInitialSourceClientOffset() {
      return this.internalMonitor.getInitialSourceClientOffset();
    }
    getSourceClientOffset() {
      return this.internalMonitor.getSourceClientOffset();
    }
    getClientOffset() {
      return this.internalMonitor.getClientOffset();
    }
    getDifferenceFromInitialOffset() {
      return this.internalMonitor.getDifferenceFromInitialOffset();
    }
    constructor(e2) {
      this.sourceId = null, this.internalMonitor = e2.getMonitor();
    }
  }
  e.s(["f", 0, function() {
    let e2 = (0, n.f)();
    return (0, t.useMemo)(() => new l(e2), [e2]);
  }], 411209);
}, 420256, (e) => {
  "use strict";
  var t = e.i(72021), i = e.i(191788), n = e.i(87911);
  e.s(["f", 0, function() {
    let { dragDropManager: e2 } = (0, i.useContext)(n.f);
    return (0, t.f)(null != e2, "Expected drag drop context"), e2;
  }]);
}, 948047, (e) => {
  "use strict";
  var t = e.i(191788);
  e.s(["f", 0, function(e2) {
    return (0, t.useMemo)(() => e2.hooks.dropTarget(), [e2]);
  }]);
}, 745217, (e) => {
  "use strict";
  var t = e.i(878737), i = e.i(130736), n = e.i(948047), r = e.i(185506), s = e.i(127582), a = e.i(504269), o = e.i(420256), l = e.i(204883), c = e.i(72021), h = e.i(191788);
  class d {
    canDrop() {
      let e2 = this.spec, t2 = this.monitor;
      return !e2.canDrop || e2.canDrop(t2.getItem(), t2);
    }
    hover() {
      let e2 = this.spec, t2 = this.monitor;
      e2.hover && e2.hover(t2.getItem(), t2);
    }
    drop() {
      let e2 = this.spec, t2 = this.monitor;
      if (e2.drop) return e2.drop(t2.getItem(), t2);
    }
    constructor(e2, t2) {
      this.spec = e2, this.monitor = t2;
    }
  }
  e.s(["f", 0, function(e2, u) {
    let f, p, g, m, y = (0, i.f)(e2, u), b = (0, s.f)(), v = (0, r.f)(y.options);
    return f = (0, o.f)(), p = (0, h.useMemo)(() => new d(y, b), [b]), (0, h.useEffect)(() => {
      p.spec = y;
    }, [y]), g = p, m = (function(e3) {
      let { accept: t2 } = e3;
      return (0, h.useMemo)(() => ((0, c.f)(null != e3.accept, "accept must be defined"), Array.isArray(t2) ? t2 : [t2]), [t2]);
    })(y), (0, l.f)(function() {
      let [e3, t2] = (0, a.T)(m, g, f);
      return b.receiveHandlerId(e3), v.receiveHandlerId(e3), t2;
    }, [f, b, g, v, m.map((e3) => e3.toString()).join("|")]), [(0, t.f)(y.collect, b, v), (0, n.f)(v)];
  }], 745217);
}, 185506, 127582, (e) => {
  "use strict";
  var t = e.i(191788), i = e.i(936793), n = e.i(420256), r = e.i(204883);
  e.s(["f", 0, function(e2) {
    let s2 = (0, n.f)(), a2 = (0, t.useMemo)(() => new i.f(s2.getBackend()), [s2]);
    return (0, r.f)(() => (a2.dropTargetOptions = e2 || null, a2.reconnect(), () => a2.disconnectDropTarget()), [e2]), a2;
  }], 185506);
  var s = e.i(72021);
  let a = false;
  class o {
    receiveHandlerId(e2) {
      this.targetId = e2;
    }
    getHandlerId() {
      return this.targetId;
    }
    subscribeToStateChange(e2, t2) {
      return this.internalMonitor.subscribeToStateChange(e2, t2);
    }
    canDrop() {
      if (!this.targetId) return false;
      (0, s.f)(!a, "You may not call monitor.canDrop() inside your canDrop() implementation. Read more: http://react-dnd.github.io/react-dnd/docs/api/drop-target-monitor");
      try {
        return a = true, this.internalMonitor.canDropOnTarget(this.targetId);
      } finally {
        a = false;
      }
    }
    isOver(e2) {
      return !!this.targetId && this.internalMonitor.isOverTarget(this.targetId, e2);
    }
    getItemType() {
      return this.internalMonitor.getItemType();
    }
    getItem() {
      return this.internalMonitor.getItem();
    }
    getDropResult() {
      return this.internalMonitor.getDropResult();
    }
    didDrop() {
      return this.internalMonitor.didDrop();
    }
    getInitialClientOffset() {
      return this.internalMonitor.getInitialClientOffset();
    }
    getInitialSourceClientOffset() {
      return this.internalMonitor.getInitialSourceClientOffset();
    }
    getSourceClientOffset() {
      return this.internalMonitor.getSourceClientOffset();
    }
    getClientOffset() {
      return this.internalMonitor.getClientOffset();
    }
    getDifferenceFromInitialOffset() {
      return this.internalMonitor.getDifferenceFromInitialOffset();
    }
    constructor(e2) {
      this.targetId = null, this.internalMonitor = e2.getMonitor();
    }
  }
  e.s(["f", 0, function() {
    let e2 = (0, n.f)();
    return (0, t.useMemo)(() => new o(e2), [e2]);
  }], 127582);
}, 534158, (e) => {
  "use strict";
  var t = e.i(77884), i = e.i(755981), n = e.i(507613);
  e.s(["f", 0, class {
    receiveHandlerId(e2) {
      this.handlerId !== e2 && (this.handlerId = e2, this.reconnect());
    }
    get connectTarget() {
      return this.dragSource;
    }
    get dragSourceOptions() {
      return this.dragSourceOptionsInternal;
    }
    set dragSourceOptions(e2) {
      this.dragSourceOptionsInternal = e2;
    }
    get dragPreviewOptions() {
      return this.dragPreviewOptionsInternal;
    }
    set dragPreviewOptions(e2) {
      this.dragPreviewOptionsInternal = e2;
    }
    reconnect() {
      let e2 = this.reconnectDragSource();
      this.reconnectDragPreview(e2);
    }
    reconnectDragSource() {
      let e2 = this.dragSource, t2 = this.didHandlerIdChange() || this.didConnectedDragSourceChange() || this.didDragSourceOptionsChange();
      return t2 && this.disconnectDragSource(), this.handlerId && (e2 ? t2 && (this.lastConnectedHandlerId = this.handlerId, this.lastConnectedDragSource = e2, this.lastConnectedDragSourceOptions = this.dragSourceOptions, this.dragSourceUnsubscribe = this.backend.connectDragSource(this.handlerId, e2, this.dragSourceOptions)) : this.lastConnectedDragSource = e2), t2;
    }
    reconnectDragPreview(e2 = false) {
      let t2 = this.dragPreview, i2 = e2 || this.didHandlerIdChange() || this.didConnectedDragPreviewChange() || this.didDragPreviewOptionsChange();
      if (i2 && this.disconnectDragPreview(), this.handlerId) {
        if (!t2) {
          this.lastConnectedDragPreview = t2;
          return;
        }
        i2 && (this.lastConnectedHandlerId = this.handlerId, this.lastConnectedDragPreview = t2, this.lastConnectedDragPreviewOptions = this.dragPreviewOptions, this.dragPreviewUnsubscribe = this.backend.connectDragPreview(this.handlerId, t2, this.dragPreviewOptions));
      }
    }
    didHandlerIdChange() {
      return this.lastConnectedHandlerId !== this.handlerId;
    }
    didConnectedDragSourceChange() {
      return this.lastConnectedDragSource !== this.dragSource;
    }
    didConnectedDragPreviewChange() {
      return this.lastConnectedDragPreview !== this.dragPreview;
    }
    didDragSourceOptionsChange() {
      return !(0, t.f)(this.lastConnectedDragSourceOptions, this.dragSourceOptions);
    }
    didDragPreviewOptionsChange() {
      return !(0, t.f)(this.lastConnectedDragPreviewOptions, this.dragPreviewOptions);
    }
    disconnectDragSource() {
      this.dragSourceUnsubscribe && (this.dragSourceUnsubscribe(), this.dragSourceUnsubscribe = void 0);
    }
    disconnectDragPreview() {
      this.dragPreviewUnsubscribe && (this.dragPreviewUnsubscribe(), this.dragPreviewUnsubscribe = void 0, this.dragPreviewNode = null, this.dragPreviewRef = null);
    }
    get dragSource() {
      return this.dragSourceNode || this.dragSourceRef && this.dragSourceRef.current;
    }
    get dragPreview() {
      return this.dragPreviewNode || this.dragPreviewRef && this.dragPreviewRef.current;
    }
    clearDragSource() {
      this.dragSourceNode = null, this.dragSourceRef = null;
    }
    clearDragPreview() {
      this.dragPreviewNode = null, this.dragPreviewRef = null;
    }
    constructor(e2) {
      this.hooks = (0, n.f)({ dragSource: (e3, t2) => {
        this.clearDragSource(), this.dragSourceOptions = t2 || null, (0, i.f)(e3) ? this.dragSourceRef = e3 : this.dragSourceNode = e3, this.reconnectDragSource();
      }, dragPreview: (e3, t2) => {
        this.clearDragPreview(), this.dragPreviewOptions = t2 || null, (0, i.f)(e3) ? this.dragPreviewRef = e3 : this.dragPreviewNode = e3, this.reconnectDragPreview();
      } }), this.handlerId = null, this.dragSourceRef = null, this.dragSourceOptionsInternal = null, this.dragPreviewRef = null, this.dragPreviewOptionsInternal = null, this.lastConnectedHandlerId = null, this.lastConnectedDragSource = null, this.lastConnectedDragSourceOptions = null, this.lastConnectedDragPreview = null, this.lastConnectedDragPreviewOptions = null, this.backend = e2;
    }
  }]);
}, 936793, (e) => {
  "use strict";
  var t = e.i(77884), i = e.i(755981), n = e.i(507613);
  e.s(["f", 0, class {
    get connectTarget() {
      return this.dropTarget;
    }
    reconnect() {
      let e2 = this.didHandlerIdChange() || this.didDropTargetChange() || this.didOptionsChange();
      e2 && this.disconnectDropTarget();
      let t2 = this.dropTarget;
      if (this.handlerId) {
        if (!t2) {
          this.lastConnectedDropTarget = t2;
          return;
        }
        e2 && (this.lastConnectedHandlerId = this.handlerId, this.lastConnectedDropTarget = t2, this.lastConnectedDropTargetOptions = this.dropTargetOptions, this.unsubscribeDropTarget = this.backend.connectDropTarget(this.handlerId, t2, this.dropTargetOptions));
      }
    }
    receiveHandlerId(e2) {
      e2 !== this.handlerId && (this.handlerId = e2, this.reconnect());
    }
    get dropTargetOptions() {
      return this.dropTargetOptionsInternal;
    }
    set dropTargetOptions(e2) {
      this.dropTargetOptionsInternal = e2;
    }
    didHandlerIdChange() {
      return this.lastConnectedHandlerId !== this.handlerId;
    }
    didDropTargetChange() {
      return this.lastConnectedDropTarget !== this.dropTarget;
    }
    didOptionsChange() {
      return !(0, t.f)(this.lastConnectedDropTargetOptions, this.dropTargetOptions);
    }
    disconnectDropTarget() {
      this.unsubscribeDropTarget && (this.unsubscribeDropTarget(), this.unsubscribeDropTarget = void 0);
    }
    get dropTarget() {
      return this.dropTargetNode || this.dropTargetRef && this.dropTargetRef.current;
    }
    clearDropTarget() {
      this.dropTargetRef = null, this.dropTargetNode = null;
    }
    constructor(e2) {
      this.hooks = (0, n.f)({ dropTarget: (e3, t2) => {
        this.clearDropTarget(), this.dropTargetOptions = t2, (0, i.f)(e3) ? this.dropTargetRef = e3 : this.dropTargetNode = e3, this.reconnect();
      } }), this.handlerId = null, this.dropTargetRef = null, this.dropTargetOptionsInternal = null, this.lastConnectedHandlerId = null, this.lastConnectedDropTarget = null, this.lastConnectedDropTargetOptions = null, this.backend = e2;
    }
  }]);
}, 504269, (e) => {
  "use strict";
  e.s(["l", 0, function(e2, t, i) {
    let n = i.getRegistry(), r = n.addSource(e2, t);
    return [r, () => n.removeSource(r)];
  }, "T", 0, function(e2, t, i) {
    let n = i.getRegistry(), r = n.addTarget(e2, t);
    return [r, () => n.removeTarget(r)];
  }]);
}, 886724, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(969641), n = e.i(865639), r = e.i(965837), s = e.i(774314), a = e.i(847092), o = e.i(358280), l = e.i(191788);
  e.s(["f", 0, ({ value: e2, buttonLabel: c = (0, t.jsx)(o.O, { id: "he3ygx" }), copiedLabel: h = (0, t.jsx)(o.O, { id: "6V3Ea3" }), onCopyClick: d }) => {
    let { hasCopied: u, onCopy: f } = (0, a.f)(e2), p = (0, l.useRef)(null), g = (0, l.useCallback)(() => {
      f(), d?.();
    }, [f, d]), m = (0, l.useCallback)(() => {
      p.current?.select();
    }, []);
    return (0, t.jsxs)(r.H, { children: [(0, t.jsx)(n.f, { ref: p, w: "100%", h: "3rem", type: "text", value: e2, onClick: m, fontFamily: "mono" }), (0, t.jsx)(s.w, { zIndex: 1, w: "unset", children: (0, t.jsx)(i.f, { onClick: g, height: "2rem", size: "sm", px: 3, mt: "0.5rem", marginInline: "0.5rem", children: u ? h : c }) })] });
  }]);
}, 591338, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(344233), n = e.i(406112), r = e.i(575084), s = e.i(541075);
  e.i(828525);
  var a = e.i(896620), o = e.i(180493), l = e.i(267153);
  e.s(["f", 0, ({ source: e2, docId: c, editor: h, tooltipPlacement: d = "left" }) => {
    let u = (0, l.f)({ allowPartnerWorkspaces: true }), { isOpen: f, onOpen: p, onClose: g } = (0, n.f)();
    return u ? (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(a.f, { label: "[EMPLOYEE ONLY] Feedback and bugs", placement: d, children: (0, t.jsx)(i.f, { isRound: true, size: "md", color: "orange.600", "aria-label": "Report a bug or share feedback", icon: (0, t.jsx)(s.f, { icon: r.iZ }), onClick: p }) }), (0, t.jsx)(o.AgentFeedbackModal, { isOpen: f, onClose: g, source: e2, docId: c, editor: h })] }) : null;
  }]);
}, 711786, (e) => {
  "use strict";
  let t = async (e2) => {
    try {
      let t2 = await e2.json();
      return "string" == typeof t2.message ? t2.message : void 0;
    } catch {
      return;
    }
  };
  e.s(["v", 0, ".gamma", "N", 0, (e2, t2) => e2.can("view", { ...t2, accessLinks: [] }), "Z", 0, t, "e", 0, (e2, t2) => {
    if (!e2) return t2;
    let i = /filename\*=UTF-8''([^;]+)/i.exec(e2);
    if (i) try {
      return decodeURIComponent(i[1].trim());
    } catch {
    }
    let n = /filename="([^"]*)"/i.exec(e2);
    return n?.[1] || t2;
  }, "s", 0, (e2, t2) => `${e2}/files/${t2}/download`, "k", 0, (e2, t2) => `${e2}/files/upload/${t2}`]);
}, 784964, (e) => {
  "use strict";
  var t = e.i(620020), i = e.i(408122), n = e.i(275885), r = e.i(191788), s = e.i(367792), a = e.i(711786);
  e.s(["f", 0, () => {
    let e2 = (0, t.f)();
    return (0, r.useCallback)(async (t2) => {
      try {
        let e3 = await fetch((0, a.s)(s.S.API_HOST || "", t2.id), { credentials: "include" });
        if (!e3.ok) throw Error(await (0, a.Z)(e3) ?? `${e3.status} ${e3.statusText}`);
        let i2 = (0, a.e)(e3.headers.get("Content-Disposition"), `${t2.title || "Untitled"}${a.v}`), n2 = window.URL.createObjectURL(await e3.blob()), r2 = document.createElement("a");
        r2.href = n2, r2.download = i2, r2.style.display = "none", document.body.appendChild(r2), r2.click(), r2.remove(), window.URL.revokeObjectURL(n2);
      } catch (t3) {
        n.y(t3, { tags: { feature: "gamma_file_download" } }), e2({ position: "top", status: "error", description: i.X._({ id: "NHJg6F" }) });
      }
    }, [e2]);
  }]);
}, 61791, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(428683), n = e.i(969641), r = e.i(555145), s = e.i(918228), a = e.i(887527), o = e.i(892194), l = e.i(358280), c = e.i(191788), h = e.i(367792), d = e.i(72382);
  e.i(185340);
  var u = e.i(976154), f = e.i(103104), p = e.i(25747), g = e.i(839395), m = e.i(718899), y = e.i(933278);
  e.s(["f", 0, ({ resourceType: e2, resourceId: b, title: v, footer: x }) => {
    let { user: k, userStatus: w } = (0, p.G)(), { requestedPermission: j, requestAccess: S, isRequesting: C } = (0, y.E)({ resourceType: e2, resourceId: b, userId: k?.id, source: "folder" === e2 ? "folderView" : "unauthorizedPanel" }), [_, T] = (0, c.useState)(u.LF.View), [O, I] = (0, c.useState)(false), E = k?.displayName, A = k?.email, R = { px: 5, py: 4, bg: (0, o.W)("sky.50", "whiteAlpha.100"), borderRadius: "xl" }, D = { _hover: { bg: (0, o.W)("sky.100", "whiteAlpha.200"), borderColor: (0, o.W)("sky.300", "whiteAlpha.400") }, _active: { bg: (0, o.W)("sky.200", "whiteAlpha.300") } };
    if ("loggedIn" !== w) return (0, t.jsx)(d.f, { size: "md", title: v, children: (0, t.jsx)(t.Fragment, { children: x }) });
    let P = !!j && !O, L = j ? m.b[j].title() : null;
    return (0, t.jsx)(d.f, { size: "md", title: P ? (0, t.jsx)(l.O, { id: "1RVBJe" }) : v, children: (0, t.jsxs)(s.f, { spacing: 4, align: "center", w: "full", children: [P ? (0, t.jsxs)(s.f, { spacing: 3, align: "center", w: "xl", maxW: "full", children: [(0, t.jsx)(i.f, { w: "full", textAlign: "center", ...R, children: (0, t.jsx)(a.f, { children: "folder" === e2 ? (0, t.jsx)(l.O, { id: "pl6Xfh", values: { pendingLevel: L } }) : (0, t.jsx)(l.O, { id: "RnfIlx", values: { pendingLevel: L, GAMMA_ARTIFACT_PROPER_NOUN: f.rS } }) }) }), (0, t.jsx)(n.f, { variant: "ghost", size: "sm", onClick: () => I(true), "data-testid": "request-access-again-button", children: (0, t.jsx)(l.O, { id: "5kYkqJ" }) })] }) : (0, t.jsx)(i.f, { w: "lg", maxW: "full", ...R, "data-testid": "request-access-form", children: (0, t.jsxs)(r.f, { spacing: 3, flexWrap: "wrap", children: [(0, t.jsxs)(r.f, { spacing: 3, flexGrow: 9999, children: [(0, t.jsx)(a.f, { fontWeight: "medium", whiteSpace: "nowrap", children: (0, t.jsx)(l.O, { id: "pmcQd8" }) }), (0, t.jsx)(m.y, { variant: "plain", buttonProps: D, options: (0, y.S)(m._.NoAccess), descriptions: "folder" === e2 ? m.G : m.b, selected: _, isDisabled: C, onClick: (e3) => T(e3) })] }), (0, t.jsx)(n.f, { variant: "solid", flexGrow: 1, isLoading: C, onClick: async () => {
      await S(_) && I(false);
    }, "data-testid": "request-access-button", children: (0, t.jsx)(l.O, { id: "WdCAhr" }) })] }) }), E && A && (0, t.jsx)(a.f, { fontSize: "sm", color: "gray.500", textAlign: "center", children: (0, t.jsx)(l.O, { id: "GShqoU", values: { userName: E, userEmail: A }, components: { 0: (0, t.jsx)(i.f, { as: "button", color: "blue.500", fontWeight: "medium", onClick: () => {
      (0, g.F)(), window.location.href = `${h.S.API_HOST}/logout`;
    }, "data-testid": "request-access-switch-account" }) } }) }), x] }) });
  }]);
}, 378876, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(533879), n = e.i(969641), r = e.i(555145), s = e.i(826480), a = e.i(285042), o = e.i(775493), l = e.i(704077), c = e.i(112010), h = e.i(588183), d = e.i(75495), u = e.i(575329), f = e.i(751827), p = e.i(918228), g = e.i(887527), m = e.i(620020), y = e.i(524473), b = e.i(541075), v = e.i(358280), x = e.i(408122), k = e.i(203828), w = e.i(191788), j = e.i(604486), S = e.i(957481), C = e.i(727961), _ = e.i(976154), T = e.i(849187), O = e.i(180939), I = e.i(976403), E = e.i(420761), A = e.i(994633), R = e.i(25747), D = e.i(259632), P = e.i(511860);
  let L = ({ children: e2 }) => (0, t.jsxs)(r.f, { as: "span", spacing: 2, children: [(0, t.jsx)(g.f, { as: "span", children: e2 }), (0, t.jsx)(D.f, { tooltip: x.X._({ id: "K1vYjz" }) })] }), N = ({ template: e2, canManage: n2, onArchived: r2 }) => {
    let s2 = (0, T.S)("contentCenter"), a2 = (0, A.X)(), o2 = (0, O.T)(), { user: l2, currentWorkspace: c2 } = (0, R.G)(), h2 = (0, m.f)(), [d2, u2] = (0, w.useState)(false), [f2, p2] = (0, w.useState)(false), [g2] = (0, C.tF)(), y2 = c2?.id, b2 = !!(e2 && s2 && a2 && o2 && !n2 && !e2.archived && y2 && e2.workspaceId === y2), x2 = async () => {
      if (!e2 || !y2) return;
      let n3 = e2.id;
      try {
        let e3 = await g2({ variables: { workspaceId: y2, fileIds: [n3], entryPoint: _.$l.TemplateMenu }, update: (e4, { data: t2 }) => {
          t2?.workspaceAdminArchiveTemplates.includes(n3) && (e4.modify({ id: e4.identify({ __typename: "File", id: n3 }), fields: { archived: () => true } }), (0, E.e)(e4, n3, false), (0, j.o)(e4, [n3], { matches: j.I.active }));
        } });
        u2(false);
        let i2 = e3.data?.workspaceAdminArchiveTemplates.includes(n3) ?? false;
        h2({ title: i2 ? (0, t.jsx)(v.O, { id: "qWkqZ1" }) : (0, t.jsx)(v.O, { id: "4cf9Xk" }), status: i2 ? "success" : "info", duration: 3e3, isClosable: true, position: "top" }), i2 && r2?.();
      } catch (e3) {
        if ((e3 instanceof i.o ? (0, S.P)(e3) : []).includes("reauthentication_required")) {
          u2(false), p2(true);
          return;
        }
        h2({ title: (0, t.jsx)(v.O, { id: "g-UmS0" }), status: "error", duration: 5e3, isClosable: true, position: "top" });
      }
    };
    return { canAdminArchive: b2, openAdminArchive: () => u2(true), modals: (0, t.jsxs)(t.Fragment, { children: [d2 && e2 && (0, t.jsx)(M, { title: e2.title, onClose: () => u2(false), onConfirm: x2 }), f2 && y2 && (0, t.jsx)(P.f, { isOpen: true, onClose: () => p2(false), userEmail: l2?.email || "", workspaceId: y2 })] }) };
  }, M = ({ title: e2, onClose: i2, onConfirm: s2 }) => {
    let [a2, m2] = (0, w.useState)(false), y2 = e2 || x.X._({ id: "Xm-eHu" });
    return (0, t.jsxs)(o.n, { isOpen: true, onClose: i2, isCentered: true, children: [(0, t.jsx)(f.f, {}), (0, t.jsxs)(h.f, { maxW: "30rem", children: [(0, t.jsx)(u.f, { children: (0, t.jsx)(v.O, { id: "_AcfDo", values: { displayTitle: y2 } }) }), (0, t.jsx)(c.f, {}), (0, t.jsx)(l.f, { children: (0, t.jsxs)(p.f, { spacing: "3", fontSize: "sm", children: [(0, t.jsx)(g.f, { children: (0, t.jsx)(v.O, { id: "vLe1_a" }) }), (0, t.jsx)(g.f, { children: (0, t.jsx)(v.O, { id: "WPe2j5" }) })] }) }), (0, t.jsx)(d.f, { children: (0, t.jsxs)(r.f, { spacing: "2", children: [(0, t.jsx)(n.f, { variant: "ghost", onClick: i2, children: (0, t.jsx)(v.O, { id: "dEgA5A" }) }), (0, t.jsx)(n.f, { variant: "solid", isLoading: a2, onClick: async () => {
      m2(true);
      try {
        await s2();
      } finally {
        m2(false);
      }
    }, children: (0, t.jsx)(v.O, { id: "olAKCu" }) })] }) })] })] });
  };
  e.s(["T", 0, L, "c", 0, ({ file: e2, canManage: i2 }) => {
    let n2 = (0, k.useRouter)(), { canAdminArchive: r2, openAdminArchive: o2, modals: l2 } = N({ template: e2, canManage: i2, onArchived: () => void n2.push(I.e) });
    return r2 ? (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(s.f, {}), (0, t.jsx)(a.f, { color: "red.500", icon: (0, t.jsx)(b.f, { icon: y._q, fixedWidth: true }), onClick: o2, children: (0, t.jsx)(L, { children: (0, t.jsx)(v.O, { id: "BgVrTo" }) }) }), l2] }) : null;
  }, "q", 0, N]);
}, 420761, (e) => {
  "use strict";
  var t = e.i(604486);
  let i = (e2) => (t2, i2) => "files" === i2 && true === t2.isTemplate && true === t2.archived === e2, n = (e2, n2, r) => (0, t.p)(e2, { matches: i(r), endingWithFileId: n2 });
  e.s(["e", 0, n, "p", 0, (e2, r, s) => {
    n(e2, r, !s), (0, t.o)(e2, [r], { matches: s ? t.I.active : t.I.trashed }), (0, t.p)(e2, { matches: i(s) });
  }]);
}, 932178, 909975, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(775493), n = e.i(112010), r = e.i(588183), s = e.i(751827), a = e.i(892194);
  e.i(828525);
  var o = e.i(876533), l = e.i(191788);
  e.i(500711);
  var c = e.i(500190), h = e.i(47735);
  e.i(832019);
  var d = e.i(736386), u = e.i(418755), f = e.i(39015), p = e.i(283591), g = e.i(733502), m = e.i(295651), y = e.i(995324), b = e.i(576897), v = e.i(29871), x = e.i(428683), k = e.i(969641), w = e.i(335799), j = e.i(613616), S = e.i(818315), C = e.i(864860), _ = e.i(918228), T = e.i(524473), O = e.i(541075), I = e.i(896620), E = e.i(358280);
  e.i(615835);
  var A = e.i(25747), R = e.i(116734), D = e.i(555145), P = e.i(887527), L = e.i(188407);
  let N = ({ children: e10 }) => {
    let i6 = (0, L.Z)({ base: "var(--chakra-sizes-sm)", lg: "var(--chakra-sizes-xl)", xl: "var(--chakra-sizes-2xl)", "2xl": "var(--chakra-sizes-3xl)" }) || "var(--chakra-sizes-md)";
    return (0, t.jsx)(j.f, { "data-config-pane": true, direction: "column", height: "100%", w: i6, children: e10 });
  }, M = ({ children: e10 }) => (0, t.jsx)(P.f, { textAlign: "center", w: "100%", fontSize: "lg", fontWeight: "semibold", children: e10 }), G = ({ children: e10, onClick: i6, leftIcon: n2 }) => {
    let r2 = (0, a.W)("gray.800", "gray.200");
    return (0, t.jsx)(k.f, { position: "absolute", left: "2", top: "2.5", color: r2, variant: "ghost", onClick: i6, leftIcon: (0, t.jsx)(O.f, { icon: n2 }), children: e10 });
  }, $ = ({ children: e10 }) => (0, t.jsx)(x.f, { children: (0, t.jsx)(D.f, { p: "4", minH: "14", w: "100%", alignItems: "center", justifyContent: "center", children: e10 }) }), z = ({ children: e10, stackProps: i6 }) => {
    let n2 = (0, a.W)("gray.200", "gray.600");
    return (0, t.jsx)(x.f, { p: "4", borderTop: "1px solid", borderColor: n2, children: (0, t.jsx)(D.f, { justifyContent: "space-between", position: "relative", ...i6, children: e10 }) });
  }, U = ({ children: e10 }) => (0, t.jsx)(x.f, { flex: "1", p: 4, w: "100%", overflowY: "auto", children: (0, t.jsx)(R.f, { maxW: "container.md", mx: "auto", children: e10 }) }), F = ({ children: e10 }) => (0, t.jsx)(j.f, { direction: "column", height: "100%", flex: 1, minW: 0, pos: "relative", children: e10 });
  var X = e.i(147349), W = e.i(641295), H = e.i(707065), B = e.i(662072), q = e.i(904109), K = e.i(408122), V = e.i(103104), J = e.i(254140), Y = e.i(843835);
  let Q = (e10) => ({ type: "text", text: e10 }), Z = (e10, t10 = {}) => ({ type: "paragraph", attrs: t10, content: [Q(e10)] }), ee = (e10, t10, i6) => ({ type: "heading", attrs: { level: e10, ...i6 ? { role: i6 } : {} }, content: [Q(t10)] }), et = (e10, t10) => ({ type: "title", attrs: { level: "lg" === e10 ? 2 : 1 }, content: [Q(t10)] }), ei = (e10, t10 = {}, i6) => ({ type: "gridItem", attrs: { options: { cellStyle: "none", ...t10 }, ...i6 ? { backgroundColor: i6 } : {} }, content: e10 }), en = (e10, t10 = {}) => ({ type: "grid", attrs: { options: t10 }, content: e10 }), er = () => ({ type: "divider", attrs: { width: "full" } }), es = () => ({ type: "spacer", attrs: { mode: "fill" } }), ea = (e10, t10 = "solid") => ({ type: "label", attrs: { variant: t10 }, content: [Q(e10)] }), eo = (e10, t10 = "solid") => ({ type: "button", attrs: { href: "https://gamma.app", variant: t10 }, content: [Q(e10)] }), el = (e10) => ({ type: "buttonGroup", content: e10 }), ec = (e10, t10, { hideMargins: i6 = false, verticalAlign: n2 = "start" } = {}) => ({ type: "card", attrs: { id: e10, previewContent: null, background: { type: "none" }, container: {}, cardSize: "default", layout: "blank", layoutTemplateColumns: null, verticalAlign: n2, cardMarginSettings: i6 ? { isHidden: true } : {} }, content: [en([ei(t10)], { spacing: "none" })] }), eh = (e10 = false) => e10 ? { type: "doc", content: [{ type: "document", attrs: { docId: "canvas-theme-tester", background: { type: "none" }, docFlags: { canvasCards: true }, format: "deck", customCode: {}, settings: { cardDimensions: "16x9", scaleContentToFit: false, cardMarginSettings: { topLeft: { type: "themeLogo" }, bottomLeft: { type: "text", content: K.X._({ id: "V6e25h" }) }, bottomRight: { type: "cardNumbers" }, hideFromFirst: true } } }, content: [ec("canvas-theme-intro", [Z(K.X._({ id: "V6e25h" }), { role: "eyebrow" }), et("lg", K.X._({ id: "yii89Y" })), ee(3, K.X._({ id: "hK30um" }), "subheading"), Z(K.X._({ id: "OXI2Og" })), es(), { type: "labelGroup", attrs: { size: "md" }, content: [ea(K.X._({ id: "ilFknH" })), ea(K.X._({ id: "ghBdea" }), "outline")] }, el([eo(K.X._({ id: "YXiA6e" })), eo(K.X._({ id: "UextXv" }), "outline")])], { hideMargins: true, verticalAlign: "center" }), ec("canvas-theme-typography", [Z(K.X._({ id: "nWRfmt" }), { role: "eyebrow" }), ee(1, K.X._({ id: "pHLT4t" })), ee(3, K.X._({ id: "6psKuJ", values: { GAMMA_PROPER_NOUN: V.Wk } }), "subheading"), er(), en([ei([et("md", K.X._({ id: "ouXWwe" })), ee(1, K.X._({ id: "x1by2t" })), ee(2, K.X._({ id: "XC_PWg" })), ee(3, K.X._({ id: "BGymsR" })), ee(4, K.X._({ id: "ZZg0Am" }))], { horizontalColumnSpan: 34 }), ei([Z(K.X._({ id: "RdjK4_" }), { fontSize: "lg" }), Z(K.X._({ id: "JD3aPe" })), Z(K.X._({ id: "PooPle" }), { fontSize: "sm" }), Z(K.X._({ id: "L8BpcQ" }), { role: "caption" })], { horizontalColumnSpan: 26 })], { spacing: "large" })]), ec("canvas-theme-color", [Z(K.X._({ id: "jZlrte" }), { role: "eyebrow" }), ee(1, K.X._({ id: "uPH9dA" })), ee(3, K.X._({ id: "zDsIUz" }), "subheading"), es(), en([ei([ee(3, K.X._({ id: "8mm21j" })), Z(K.X._({ id: "Af-kvq" })), Z(K.X._({ id: "Eax_et" }), { role: "caption" })], { horizontalColumnSpan: 20 }, "accent"), ei([ee(3, K.X._({ id: "OeW-DS" })), Z(K.X._({ id: "51Zdg9" })), Z(K.X._({ id: "KQ_3EJ" }), { role: "caption" })], { horizontalColumnSpan: 20 }, "palette-2"), ei([ee(3, K.X._({ id: "OeW-DS" })), Z(K.X._({ id: "oj5WqN" })), Z(K.X._({ id: "nfAGBK" }), { role: "caption" })], { horizontalColumnSpan: 20 }, "palette-3")], { spacing: "small" })]), ec("canvas-theme-blocks", [Z(K.X._({ id: "uW37WI" }), { role: "eyebrow" }), ee(1, K.X._({ id: "mmUjdn" })), ee(3, K.X._({ id: "5TQ2NY" }), "subheading"), es(), en([ei([Z(K.X._({ id: "fce_Ug" }), { role: "caption" }), ee(3, K.X._({ id: "sP4w_f" })), Z(K.X._({ id: "vLf3c5" }))], { horizontalColumnSpan: 20, cellStyle: "solid" }), ei([Z(K.X._({ id: "jOAXQa" }), { role: "caption" }), ee(3, K.X._({ id: "XuhrNB" })), Z(K.X._({ id: "elnZw_" }))], { horizontalColumnSpan: 20, cellStyle: "subtle" }), ei([Z(K.X._({ id: "FbUuYl" }), { role: "caption" }), ee(3, K.X._({ id: "oUSzb3" })), Z(K.X._({ id: "18G7Y_" }))], { horizontalColumnSpan: 20, cellStyle: "outline" })], { spacing: "medium" }), er(), Z(K.X._({ id: "rQXU3B" }), { role: "caption" })]), ec("canvas-theme-layouts", [Z(K.X._({ id: "uNnHCK" }), { role: "eyebrow" }), ee(1, K.X._({ id: "mBH8ob" })), ee(3, K.X._({ id: "G_QtbN" }), "subheading"), es(), en([ei([ee(3, K.X._({ id: "tM5XKB" })), Z(K.X._({ id: "-Rnnm9" }))], { horizontalColumnSpan: 20 }), ei([ee(3, K.X._({ id: "-GinS3" })), Z(K.X._({ id: "1V1sGj" }))], { horizontalColumnSpan: 20 }), ei([ee(3, K.X._({ id: "HNVQg1" })), Z(K.X._({ id: "MmPREb" }))], { horizontalColumnSpan: 20 })], { spacing: "medium", marker: { type: "number", placement: { position: "above", align: "start" }, rule: true }, markerNumbering: { format: "decimal-leading-zero" } })]), ec("canvas-theme-components", [Z(K.X._({ id: "isfyv-" }), { role: "eyebrow" }), ee(1, K.X._({ id: "MQoUP-" })), ee(3, K.X._({ id: "R7kJec" }), "subheading"), en([ei([{ type: "blockquote", content: [Z(K.X._({ id: "5wwuMV" }), { fontSize: "lg" })] }, Z(K.X._({ id: "Oitin2" }), { role: "caption" })], { horizontalColumnSpan: 30 }), ei([{ type: "calloutBox", attrs: { variant: "info" }, content: [Z(K.X._({ id: "AYctb8" }))] }, el([eo(K.X._({ id: "YXiA6e" })), eo(K.X._({ id: "UextXv" }), "outline")])], { horizontalColumnSpan: 30 })], { spacing: "large" })]), ec("canvas-theme-card-design", [Z(K.X._({ id: "FrvXiw" }), { role: "eyebrow" }), ee(1, K.X._({ id: "0MoDWA" })), ee(3, K.X._({ id: "GFvyY1" }), "subheading"), es(), en([ei([Z(K.X._({ id: "qssK_n" }), { role: "caption" }), ee(3, K.X._({ id: "zYGAMY" })), Z(K.X._({ id: "OZMs0u" }))], { horizontalColumnSpan: 20, cellStyle: "outline" }), ei([Z(K.X._({ id: "ZeDBlG" }), { role: "caption" }), ee(3, K.X._({ id: "jA1BO6" })), Z(K.X._({ id: "Y0PhxM" }))], { horizontalColumnSpan: 20, cellStyle: "outline" }), ei([Z(K.X._({ id: "X5-LKY" }), { role: "caption" }), ee(3, K.X._({ id: "LMa4Y8" })), Z(K.X._({ id: "rcz8Yp" }))], { horizontalColumnSpan: 20, cellStyle: "outline" })], { spacing: "medium" }), Z(K.X._({ id: "vpbLMX" }), { role: "caption" })]), ec("canvas-theme-charts", [Z(K.X._({ id: "A4tHrb" }), { role: "eyebrow" }), ee(1, K.X._({ id: "_kdnAI" })), ee(3, K.X._({ id: "8v7dXh" }), "subheading"), en([ei([{ type: "graphyChart", attrs: { id: "canvas-theme-bar-chart", chartType: "bar", chartData: (0, J.V)("bar"), dimensions: { ratio: 0.6 } } }], { horizontalColumnSpan: 36 }), ei([{ type: "graphyChart", attrs: { id: "canvas-theme-pie-chart", chartType: "pie", chartData: (0, J.V)("pie"), dimensions: { ratio: 0.6 } } }], { horizontalColumnSpan: 24, cellStyle: "subtle" })], { spacing: "large" })])] }] } : { type: "doc", content: [{ type: "document", attrs: { docId: "jovrtc2d4gmq3z3", background: { type: "none" }, docFlags: { cardLayoutsEnabled: true }, format: null, customCode: {}, settings: {} }, content: [{ type: "card", attrs: { id: "41gyf1paszqblkd", previewContent: null, background: { type: "none" }, container: {}, cardSize: "default", layout: "right", layoutTemplateColumns: "75% 25%" }, content: [{ type: "cardAccentLayoutItem", attrs: { itemId: "accent", background: { type: "none" } } }, { type: "cardLayoutItem", attrs: { itemId: "body", background: {} }, content: [{ type: "paragraph", attrs: { horizontalAlign: null, fontSize: "sm" }, content: [{ type: "text", marks: [{ type: "bold" }], text: K.X._({ id: "uzTaYi" }) }, { type: "text", text: " " }, { type: "emoji", attrs: { id: "wave", native: "\u{1F44B}" } }] }, { type: "heading", attrs: { horizontalAlign: null, level: 1 }, content: [{ type: "text", text: K.X._({ id: "U4UA65" }) }] }, { type: "paragraph", attrs: { horizontalAlign: null, fontSize: null }, content: [{ type: "text", text: K.X._({ id: "Hprk2P" }) }, { type: "text", marks: [{ type: "link", attrs: { href: "http://gamma.app", source: "embed.custom", thumbnail: { src: "https://cdn.gamma.app/zc87vhr30n8uf3n/e057b87f00794790af3243d7b76ae9b3/original/og-image-d666e6.jpg", height: 1200, width: 2400 }, embed: null, meta: { description: "A new medium for presenting ideas, powered by AI. Create beautiful, engaging content with none of the formatting and design work.", title: "Gamma App", medium: "link", canonical: "https://gamma.app/", site: "MeetGamma", icon: Y.f.src } } }], text: K.X._({ id: "eJOZN1" }) }, { type: "text", text: " " }, { type: "text", text: K.X._({ id: "ahtLMF" }) }] }, { type: "smartLayout", attrs: { variantKey: "textBoxes", options: { cellSize: 10 } }, content: [{ type: "smartLayoutCell", attrs: { options: {}, width: null, image: null, label: null }, content: [{ type: "paragraph", attrs: { horizontalAlign: null, fontSize: "default" }, content: [{ type: "text", text: K.X._({ id: "lFVlOE" }) }] }] }, { type: "smartLayoutCell", attrs: { options: {}, width: null, image: null, label: null }, content: [{ type: "paragraph", attrs: { horizontalAlign: null, fontSize: "default" }, content: [{ type: "text", text: K.X._({ id: "8jp643" }) }] }] }] }, { type: "paragraph", attrs: { horizontalAlign: null, fontSize: null }, content: [{ type: "text", text: K.X._({ id: "qniSyC" }) }] }, { type: "buttonGroup", attrs: { horizontalAlign: null }, content: [{ type: "button", attrs: { href: "http://gamma.app", variant: "solid" }, content: [{ type: "text", text: K.X._({ id: "YXiA6e" }) }] }, { type: "button", attrs: { href: "http://gamma.app", variant: "outline" }, content: [{ type: "text", text: K.X._({ id: "UextXv" }) }] }] }, { type: "paragraph", attrs: { horizontalAlign: null, fontSize: null }, content: [{ type: "text", text: K.X._({ id: "nLnWxg" }) }, { type: "text", text: "  " }, { type: "emoji", attrs: { id: "arrow_right", native: "\u27A1\uFE0F" } }] }, { type: "paragraph", attrs: { horizontalAlign: null, fontSize: null }, content: [{ type: "text", text: K.X._({ id: "G9x5Sc" }) }] }] }] }, { type: "card", attrs: { id: "brpozwh76abqixf", previewContent: null, background: { type: "none" }, container: {}, cardSize: "default", layout: "blank", layoutTemplateColumns: null }, content: [{ type: "cardLayoutItem", attrs: { itemId: "body", background: {} }, content: [{ type: "heading", attrs: { horizontalAlign: null, level: 1 }, content: [{ type: "text", text: K.X._({ id: "uNnHCK" }) }] }, { type: "heading", attrs: { horizontalAlign: null, level: 3 }, content: [{ type: "text", text: "Timeline" }] }, { type: "smartLayout", attrs: { variantKey: "timeline", options: { numbered: true, hasLine: false, twoSided: false, orientation: "horizontal" } }, content: [{ type: "smartLayoutCell", attrs: { options: {}, width: null, image: null, label: null }, content: [{ type: "heading", attrs: { horizontalAlign: null, level: 4 }, content: [{ type: "text", text: K.X._({ id: "TzCWMY" }) }] }, { type: "paragraph", attrs: { horizontalAlign: null, fontSize: null }, content: [{ type: "text", text: K.X._({ id: "DsYRIO" }) }] }] }, { type: "smartLayoutCell", attrs: { options: {}, width: null, image: null, label: null }, content: [{ type: "heading", attrs: { horizontalAlign: null, level: 4 }, content: [{ type: "text", text: K.X._({ id: "p3y7xB" }) }] }, { type: "paragraph", attrs: { horizontalAlign: null, fontSize: null }, content: [{ type: "text", text: K.X._({ id: "ilZo-p" }) }] }] }, { type: "smartLayoutCell", attrs: { options: {}, width: null, image: null, label: null }, content: [{ type: "heading", attrs: { horizontalAlign: null, level: 4 }, content: [{ type: "text", text: K.X._({ id: "7zSo6p" }) }] }, { type: "paragraph", attrs: { horizontalAlign: null, fontSize: null }, content: [{ type: "text", text: K.X._({ id: "UcaKjJ" }) }] }] }] }, { type: "heading", attrs: { horizontalAlign: null, level: 3 }, content: [{ type: "text", text: K.X._({ id: "MYceoI" }) }] }, { type: "smartLayout", attrs: { variantKey: "pyramid", options: {} }, content: [{ type: "smartLayoutCell", attrs: { options: {}, width: null, image: null, label: null }, content: [{ type: "heading", attrs: { horizontalAlign: null, level: 4 }, content: [{ type: "text", text: K.X._({ id: "-B2Q5h" }) }] }, { type: "paragraph", attrs: { horizontalAlign: null, fontSize: null }, content: [{ type: "text", text: K.X._({ id: "bGk1xI" }) }] }] }, { type: "smartLayoutCell", attrs: { options: {}, width: null, image: null, label: null }, content: [{ type: "heading", attrs: { horizontalAlign: null, level: 4 }, content: [{ type: "text", text: K.X._({ id: "p3y7xB" }) }] }, { type: "paragraph", attrs: { horizontalAlign: null, fontSize: null }, content: [{ type: "text", text: K.X._({ id: "wBEZhG" }) }] }] }, { type: "smartLayoutCell", attrs: { options: {}, width: null, image: null, label: null }, content: [{ type: "heading", attrs: { horizontalAlign: null, level: 4 }, content: [{ type: "text", text: K.X._({ id: "7zSo6p" }) }] }, { type: "paragraph", attrs: { horizontalAlign: null, fontSize: null }, content: [{ type: "text", text: K.X._({ id: "mpH_rI" }) }] }] }] }] }] }, { type: "card", attrs: { id: "s8wvu2iezepqvuj", previewContent: null, background: { type: "none" }, container: {}, cardSize: "default", layout: "blank", layoutTemplateColumns: null }, content: [{ type: "cardLayoutItem", attrs: { itemId: "body", background: {} }, content: [{ type: "heading", attrs: { horizontalAlign: null, level: 1 }, content: [{ type: "text", text: K.X._({ id: "I0oBSl" }) }] }, { type: "paragraph", attrs: { horizontalAlign: null, fontSize: null }, content: [{ type: "text", text: K.X._({ id: "cC-1Pp", values: { GAMMA_PROPER_NOUN: V.Wk } }) }] }, { type: "paragraph", attrs: { horizontalAlign: null, fontSize: null }, content: [{ type: "text", text: K.X._({ id: "ArVxtO" }) }] }, { type: "gridLayout", attrs: { colWidths: [50, 50] }, content: [{ type: "gridCell", attrs: { verticalAlign: null }, content: [{ type: "title", attrs: { horizontalAlign: null, level: 1 }, content: [{ type: "text", text: K.X._({ id: "Sox496" }) }] }, { type: "heading", attrs: { horizontalAlign: null, level: 1 }, content: [{ type: "text", text: K.X._({ id: "lXKZGw" }) }] }, { type: "heading", attrs: { horizontalAlign: null, level: 2 }, content: [{ type: "text", text: K.X._({ id: "El7NbA" }) }] }, { type: "heading", attrs: { horizontalAlign: null, level: 3 }, content: [{ type: "text", text: K.X._({ id: "SFN6dN" }) }] }, { type: "heading", attrs: { horizontalAlign: null, level: 4 }, content: [{ type: "text", text: K.X._({ id: "nJeKmw" }) }] }] }, { type: "gridCell", attrs: { verticalAlign: null }, content: [{ type: "paragraph", attrs: { horizontalAlign: null, fontSize: "lg" } }, { type: "paragraph", attrs: { horizontalAlign: null, fontSize: "lg" }, content: [{ type: "hardBreak" }, { type: "text", text: K.X._({ id: "T94gJS" }) }] }, { type: "paragraph", attrs: { horizontalAlign: null, fontSize: null }, content: [{ type: "text", text: K.X._({ id: "PdYu4g" }) }] }, { type: "paragraph", attrs: { horizontalAlign: null, fontSize: "sm" }, content: [{ type: "text", text: K.X._({ id: "qsP5f_" }) }] }] }] }] }] }, { type: "card", attrs: { id: "fmbv2h7t7ezp73a", previewContent: null, background: { type: "none" }, container: {}, cardSize: "default", layout: "blank", layoutTemplateColumns: "75% 25%" }, content: [{ type: "cardAccentLayoutItem", attrs: { itemId: "accent", background: { type: "none" } } }, { type: "cardLayoutItem", attrs: { itemId: "body", background: {} }, content: [{ type: "heading", attrs: { horizontalAlign: null, level: 1 }, content: [{ type: "text", text: K.X._({ id: "Udsgl4" }) }] }, { type: "bullet", attrs: { indent: 0, fontSize: null }, content: [{ type: "text", text: K.X._({ id: "-BCNmx" }) }] }, { type: "bullet", attrs: { indent: 0, fontSize: null }, content: [{ type: "text", text: K.X._({ id: "udkB2n" }) }, { type: "text", marks: [{ type: "link", attrs: { href: "http://gamma.app", source: "embed.custom", thumbnail: { src: "https://cdn-staging.gamma.app/QWjS6fBfpt/40812795ce424e80bff41b2315a3948c/original/og-image-d666e6.jpg", height: 1200, width: 2400 }, embed: null, meta: { description: "A new medium for presenting ideas, powered by AI. Create beautiful, engaging content with none of the formatting and design work.", title: "Gamma App", medium: "link", xframe: "sameorigin", csp: "frame-ancestors 'self'", canonical: "https://gamma.app/", site: "MeetGamma", icon: Y.f.src } } }], text: K.X._({ id: "ICguSA" }) }, { type: "text", text: " and " }, { type: "text", marks: [{ type: "footnoteLabel", attrs: { noteId: "3lzJQ" } }], text: K.X._({ id: "7IKfOv" }) }, { type: "footnote", attrs: { noteId: "3lzJQ" }, content: [{ type: "paragraph", attrs: { horizontalAlign: null, fontSize: null }, content: [{ type: "text", text: K.X._({ id: "ivBU65" }) }] }] }, { type: "text", text: "." }] }, { type: "calloutBox", attrs: { variant: "note", icon: true, color: null }, content: [{ type: "paragraph", attrs: { horizontalAlign: null, fontSize: null }, content: [{ type: "text", marks: [{ type: "bold" }], text: K.X._({ id: "AW-oRQ" }) }] }, { type: "paragraph", attrs: { horizontalAlign: null, fontSize: null }, content: [{ type: "text", text: K.X._({ id: "gl2tWP" }) }] }] }, { type: "gridLayout", attrs: { colWidths: [38, 62] }, content: [{ type: "gridCell", attrs: { verticalAlign: null }, content: [{ type: "buttonGroup", attrs: { horizontalAlign: null }, content: [{ type: "button", attrs: { href: "http://google.com", variant: "solid" }, content: [{ type: "text", text: K.X._({ id: "YXiA6e" }) }] }] }, { type: "buttonGroup", attrs: { horizontalAlign: null }, content: [{ type: "button", attrs: { href: "", variant: "outline" }, content: [{ type: "text", text: K.X._({ id: "UextXv" }) }] }] }] }, { type: "gridCell", attrs: { verticalAlign: null }, content: [{ type: "blockquote", content: [{ type: "paragraph", attrs: { horizontalAlign: null, fontSize: null }, content: [{ type: "text", text: K.X._({ id: "Iy-4dB" }) }, { type: "hardBreak" }, { type: "hardBreak" }, { type: "text", text: "\u2014 " }, { type: "text", text: K.X._({ id: "VbeIOx" }) }] }] }] }] }] }] }, { type: "card", attrs: { id: "8b1velkt2tgifw0", previewContent: null, background: { type: "none" }, container: {}, cardSize: "default", layout: "blank", layoutTemplateColumns: "75% 25%" }, content: [{ type: "cardAccentLayoutItem", attrs: { itemId: "accent", background: { type: "none" } } }, { type: "cardLayoutItem", attrs: { itemId: "body", background: {} }, content: [{ type: "heading", attrs: { horizontalAlign: null, level: 1 }, content: [{ type: "text", text: K.X._({ id: "NEXUdn" }) }] }, { type: "paragraph", attrs: { horizontalAlign: null, fontSize: null }, content: [{ type: "text", text: K.X._({ id: "EL-efQ" }) }] }, { type: "image", attrs: { id: "Fsocf", horizontalAlign: null, src: "https://cdn-staging.gamma.app/QWjS6fBfpt/83d1fea614654077b5ca14a2682f450c/original/Accent-colors.png", tempUrl: null, uploadStatus: 0, meta: { width: 569, height: 407, date_file_modified: "2023/07/31 20:07:14 GMT", aspect_ratio: 1.398, has_clipping_path: false, frame_count: 1, colorspace: "sRGB", has_transparency: true, average_color: "#edeaed" }, providerMeta: null, name: "Accent colors.png", query: null, source: "image.custom", showPlaceholder: false, resize: { clipType: null, clipPath: null, clipAspectRatio: null, width: null } } }] }] }, { type: "card", attrs: { id: "l4wmu565qtvdeme", previewContent: null, background: { type: "none" }, container: {}, cardSize: "default", layout: "blank", layoutTemplateColumns: null, layoutTemplateRows: null, verticalAlign: null, generatorInput: null, fontScale: null, cardMarginSettings: {}, hidden: false }, content: [{ type: "cardLayoutItem", attrs: { itemId: "body" }, content: [{ type: "heading", attrs: { horizontalAlign: null, placeholder: null, level: 1 }, content: [{ type: "text", text: K.X._({ id: "iG7KNr" }) }] }, { type: "gridLayout", attrs: { colWidths: [50, 50], backgroundColor: null }, content: [{ type: "gridCell", attrs: { verticalAlign: null, backgroundColor: null }, content: [{ type: "heading", attrs: { horizontalAlign: null, placeholder: null, level: 3 }, content: [{ type: "text", text: K.X._({ id: "vIzwp3" }) }] }, { type: "paragraph", attrs: { horizontalAlign: null, placeholder: null, fontSize: null }, content: [{ type: "text", text: K.X._({ id: "3TGRdn" }) }] }, { type: "image", attrs: { id: "bcN-m", horizontalAlign: null, savedMediaId: null, src: "https://cdn-staging.gamma.app/QWjS6fBfpt/92036f364b874043abc90fc9f42ff49b/original/Group-6.png", tempUrl: null, uploadStatus: 0, meta: null, providerMeta: null, aiParams: null, loadImageParams: null, loadImageStatus: null, loadImageId: null, name: "Doc mode.png", query: null, source: "image.custom", showPlaceholder: false, resize: { clipType: null, clipPath: null, clipAspectRatio: null, width: null }, clickBehavior: null, href: null } }] }, { type: "gridCell", attrs: { verticalAlign: null, backgroundColor: null }, content: [{ type: "heading", attrs: { horizontalAlign: null, placeholder: null, level: 3 }, content: [{ type: "text", text: K.X._({ id: "gyjtZO" }) }] }, { type: "paragraph", attrs: { horizontalAlign: null, placeholder: null, fontSize: null }, content: [{ type: "text", text: K.X._({ id: "ldBgHz" }) }] }, { type: "image", attrs: { id: "fmi3K", horizontalAlign: null, savedMediaId: null, src: "https://cdn.gamma.app/b6t51alpw7h8hjo/2f82ba8a43cd433b8f8c8ff91eaff4b6/original/image.png", tempUrl: null, uploadStatus: 0, meta: { width: 2910, height: 1850, date_file_modified: "2025/08/19 19:00:16 GMT", aspect_ratio: 1.573, has_clipping_path: false, frame_count: 1, colorspace: "sRGB", has_transparency: false, average_color: "#f1f4fc", version_id: "itp5WwWUjnjsBhegOoIeh9xMkoZ0kqbH" }, providerMeta: null, aiParams: null, loadImageParams: null, loadImageStatus: null, loadImageId: null, name: "image.png", query: null, source: "image.custom", showPlaceholder: false, resize: { clipType: null, clipPath: null, clipAspectRatio: null, width: 748.4205405405404, isAuto: true }, clickBehavior: null, href: null } }] }] }] }] }, { type: "card", attrs: { id: "iq6zoihwsu1qjyr", previewContent: null, background: { type: "none" }, container: {}, cardSize: "default", layout: "left", layoutTemplateColumns: null }, content: [{ type: "cardAccentLayoutItem", attrs: { itemId: "accent", background: { type: "none" } } }, { type: "cardLayoutItem", attrs: { itemId: "body", background: {} }, content: [{ type: "heading", attrs: { horizontalAlign: null, level: 1 }, content: [{ type: "text", text: K.X._({ id: "cyhpmD" }) }] }, { type: "paragraph", attrs: { horizontalAlign: null, fontSize: null }, content: [{ type: "text", text: K.X._({ id: "Af8Ft5", values: { GAMMA_PROPER_NOUN: V.Wk } }) }, { type: "text", text: " " }, { type: "emoji", attrs: { id: "purple_heart", native: "\u{1F49C}" } }] }] }] }] }] };
  e.s(["T", 0, { themePreview: "41gyf1paszqblkd", primaryAccentColor: "fmbv2h7t7ezp73a", secondaryAccentColors: "8b1velkt2tgifw0" }, "R", 0, (e10) => {
    let t10 = eh(), i6 = t10.content?.[0];
    if (!i6?.content) throw Error("Theme tester document has no cards");
    let n2 = i6.content;
    return e10.map((e11) => ({ ...t10, content: [{ ...i6, content: n2.filter((t11) => t11.attrs?.id === e11) }] }));
  }, "f", 0, eh], 909975);
  var ed = e.i(350040), eu = e.i(49350), ef = e.i(397068);
  let ep = "theme-editor-root", eg = (0, l.memo)(({ theme: e10, setEditor: i6, initialContent: n2 }) => {
    let r2 = (0, q.f)(), s2 = (0, l.useMemo)(() => eh(r2), [r2]), o2 = (0, a.W)("gray.50", "elevation.1"), c2 = (0, W.f)(B.p), h2 = (0, W.f)(eu.K), d2 = e10?.config?.background, u2 = d2 && (0, ef.r)(d2), f2 = e10 ? (0, eu.l)({ theme: e10, mode: u2 ? "dark" : "light", targetArea: h2 }) : null, [p2, g2] = (0, l.useState)(false);
    return ((0, l.useEffect)(() => {
      if (p2) return;
      let e11 = setTimeout(() => {
        g2(true);
      }, 500);
      return () => clearTimeout(e11);
    }, [p2]), p2 && e10) ? (0, t.jsxs)(j.f, { className: ep, css: { "--editor-width": "100%", ...f2 ? { "--doc-padding-left": `${f2.width + f2.paddingX / 2}px` } : {}, "--editor-font-size": c2, "*": { transitionProperty: "color, background-color, border-color, fill, stroke", transitionDuration: "50ms", transitionTimingFunction: "ease-out" } }, overflowY: "scroll", children: [(0, t.jsx)(H.B, { styles: { "#doc-main": { display: "none" } } }), (0, t.jsx)(j.f, { w: "100%", "data-testid": "custom-theme-preview-editor", className: "disable-card-size-animations", pointerEvents: "none", children: (0, t.jsx)(ed.f, { onCreate: (e11) => {
      i6?.(e11.editor);
    }, initialContent: n2 ?? s2, theme: e10, scrollingParentSelector: `.${ep}`, isInsideDrawer: true, animationsEnabled: false }) })] }) : (0, t.jsx)(j.f, { direction: "column", height: "100%", flex: 1, minW: 0, w: "100%", align: "center", justify: "center", bg: o2, children: (0, t.jsx)(X.f, { size: "sm" }) });
  });
  eg.displayName = "PreviewPaneEditor";
  var em = e.i(903314);
  let ey = ({ children: e10 }) => {
    let i6 = (0, a.W)("gray.200", "gray.600");
    return (0, t.jsx)(D.f, { flex: 1, spacing: 0, h: "100%", divider: (0, t.jsx)(em.f, { borderColor: i6 }), children: e10 });
  };
  var eb = e.i(150813);
  let ev = (e10) => {
    let t10 = (0, u.t)();
    (0, l.useEffect)(() => (t10((0, m.Eu)({ flow: e10 })), () => {
      t10((0, m.Eu)({ flow: null }));
    }), [t10, e10]);
  };
  var ex = e.i(80192), ek = e.i(349904), ew = e.i(402818), ej = e.i(620020), eS = e.i(762368), eC = e.i(367792), e_ = e.i(643721), eT = e.i(55726), eO = e.i(55895), eI = e.i(825595);
  e.i(734710);
  var eE = e.i(78387), eA = e.i(468738), eR = e.i(508792), eD = e.i(728173), eP = e.i(195305), eL = e.i(974994);
  e.i(185340);
  var eN = e.i(727961);
  let eM = () => {
    let e10 = (0, u.t)(), i6 = (0, eA.T)(), n2 = (0, ej.f)(), { fontsMap: r2 } = (0, p.l)({ fetchAllGoogleFonts: true }), s2 = (() => {
      let [e11] = (0, eN.Mo)();
      return (0, l.useCallback)(async ({ fileUrl: t10, interactionId: i9 }) => {
        if (!t10) throw Error("fileUrl is required");
        let n3 = await e11({ variables: { input: { workspaceId: (0, eP.x)(), fileUrl: t10, interactionId: i9 } }, context: (0, eL.f)() });
        if (!n3.data?.generateImportPptTheme) throw Error("Failed to generate theme");
        return n3.data?.generateImportPptTheme;
      }, [e11]);
    })(), o2 = (0, u.Q)(), c2 = (0, a.W)("white", "elevation.2"), h2 = (0, a.W)("gray.600", "gray.400"), d2 = (0, l.useRef)(null), f2 = (0, l.useRef)(0), g2 = (0, l.useCallback)((t10) => {
      f2.current = performance.now(), e10((0, v.h)({ fileId: t10 })), d2.current = t10;
    }, [e10]), m2 = (0, l.useCallback)(async (a2) => {
      let l2 = (0, v.c)(o2.getState());
      if (d2.current !== l2 || !l2) return;
      let c3 = o2.getState();
      e10((0, v.p)({ inputFile: a2 }));
      try {
        let t10 = await s2({ fileUrl: a2.fileUrl, interactionId: (0, v.b)(c3) });
        t10 && (e10((0, v.u)({ themeSuggestions: t10.theme, thumbnails: t10.thumbnails, fontsMap: r2 })), i6?.track(eE.o.THEME_IMPORTED, { source: "PptxUpload", latency: performance.now() - f2.current, filename: a2.filename }));
      } catch (i9) {
        e10((0, v.a)()), console.error(i9), n2({ title: (0, t.jsx)(E.O, { id: "jK6rIX" }), description: i9.message, status: "error", duration: null, isClosable: true, position: "top" });
      }
    }, [i6, e10, r2, s2, n2, o2]), y2 = (0, l.useCallback)((t10) => {
      e10((0, v.a)()), i6?.track(eE.o.THEME_IMPORT_FAILED, { source: "PptxUpload", latency: performance.now() - f2.current, message: t10.message });
    }, [i6, e10]);
    (0, l.useCallback)(() => {
      e10((0, v.a)());
    }, [e10]);
    let { uppyInstance: b2 } = e$({ onStarted: g2, onComplete: m2, onError: y2 });
    return (0, t.jsx)(eS.u, { clientId: eC.S.GOOGLE_DRIVE_IMPORT_CLIENT_ID, children: (0, t.jsxs)(_.f, { children: [(0, t.jsx)(eD.f, { uppyInstance: b2 }), (0, t.jsxs)(x.f, { position: "relative", py: "3", children: [(0, t.jsx)(ew.f, {}), (0, t.jsx)(ek.m, { bg: c2, px: "4", children: (0, t.jsx)(P.f, { color: h2, children: (0, t.jsx)(E.O, { id: "BzEFor" }) }) })] }), (0, t.jsx)(eG, { uppyInstance: b2 })] }) });
  }, eG = ({ uppyInstance: e10 }) => {
    let [i6, n2] = (0, l.useState)(false), r2 = (0, a.W)("gray.700", "gray.300"), { initiateGoogleImport: s2 } = ((e11) => {
      let t10 = (0, l.useCallback)(async (t11, i10) => {
        if (i10.mimeType !== e_.f.GOOGLE_SLIDES) return;
        e11.onImportStarted?.(i10.id);
        let n3 = await (0, eO.f)({ token: t11, fileId: i10.id, mimeType: e_.f.PPTX, filename: `${i10.name}.pptx` });
        e11.onImportComplete(n3);
      }, [e11]), { initiateGoogleImport: i9 } = (0, eT.z)({ onSelect: t10, pickers: { docs: false, slides: true } });
      return { initiateGoogleImport: i9 };
    })({ onImportStarted: (0, l.useCallback)(() => {
      n2(true);
    }, []), onImportComplete: (0, l.useCallback)(async (t10) => {
      try {
        e10.addFile({ name: t10.name, type: t10.type, data: t10 }), await e10.upload();
      } catch (e11) {
      } finally {
        n2(false);
      }
    }, [e10]) });
    return (0, t.jsx)(k.f, { variant: "plain", color: r2, onClick: s2, isLoading: i6, leftIcon: (0, t.jsx)(S.f, { src: eI.f.src, boxSize: 4, alt: "Google Drive" }), children: (0, t.jsx)(E.O, { id: "5nN3Wd" }) });
  }, e$ = (e10) => {
    let i6 = (0, ej.f)();
    return { uppyInstance: (0, l.useMemo)(() => (0, eR.f)().maxNumberOfFiles(1).maxFileSize(209715200).orgId((0, eP.x)()).templateId(eC.S.TRANSLOADIT_FILE_UPLOAD_WITH_EXPIRE_TEMPLATE_ID).allowedFileTypes([e_.f.PPTX]).onRestrictionFailed((e11, n2) => {
      i6({ title: (0, t.jsx)(E.O, { id: "SlfejT" }), description: e11.size > 209715200 ? (0, t.jsx)(E.O, { id: "cHJvHu", values: { 0: e11?.name } }) : (0, t.jsx)(E.O, { id: "gTfoAE", values: { 0: e11?.name } }), status: "error", duration: 5e3, isClosable: true, position: "top" });
    }).onError((t10) => {
      e10.onError?.(t10);
    }).onFileAdded((t10) => {
      e10.onStarted?.(t10.id);
    }).onTransloaditComplete((t10) => {
      let i9 = t10.results[":original"];
      if (!i9) return void e10.onError?.(Error("No results for original file"));
      let n2 = { fileUrl: i9[0].url, filename: i9[0].original_name };
      e10.onComplete(n2);
    }).build(), [e10, i6]) };
  }, ez = (0, l.memo)(() => {
    let e10 = (0, a.W)("gray.600", "gray.400");
    return (0, t.jsx)(R.f, { p: 6, children: (0, t.jsxs)(_.f, { spacing: 4, children: [(0, t.jsx)(P.f, { children: (0, t.jsx)(E.O, { id: "aVYU1Z", values: { GAMMA_PROPER_NOUN: V.Wk } }) }), (0, t.jsx)(P.f, { fontSize: "sm", color: e10, children: (0, t.jsx)(E.O, { id: "fLNR-e" }) }), (0, t.jsx)(eM, {})] }) });
  });
  ez.displayName = "InitialStep";
  var eU = e.i(40317), eF = e.i(53158), eX = e.i(996651), eW = e.i(843946), eH = e.i(865639), eB = e.i(382167), eq = e.i(791908), eK = e.i(918298), eV = e.i(686240), eJ = e.i(841711), eY = e.i(309002), eQ = e.i(996206), eZ = e.i(997533), e0 = e.i(55158), e1 = e.i(865786), e2 = e.i(878726), e5 = e.i(260241), e3 = e.i(480801), e4 = e.i(595995), e8 = e.i(504205);
  e.i(988162);
  var e7 = e.i(71259);
  let e6 = ({ logo: e10, onClick: i6, isSelected: n2 }) => {
    let r2 = (0, a.W)("gray.50", "elevation.1");
    return (0, t.jsx)(x.f, { as: k.f, size: "lg", borderRadius: "md", bg: r2, onClick: i6, cursor: n2 ? "default" : "pointer", border: "3px solid", borderColor: n2 ? "blue.200" : "transparent", "aria-pressed": n2, "aria-label": `Select logo ${e10.url}`, _hover: { bg: r2, border: "3px solid", borderColor: "blue.200" }, _active: { bg: r2 }, children: (0, t.jsx)(S.f, { src: e10.url, maxHeight: "36px", draggable: false, width: "auto" }) }, e10.url);
  }, e9 = ({ value: e10, onLogoUploadStart: i6, onLogoUploadSuccess: n2, onLogoUploadFail: r2, onRemoveLogo: s2 }) => (0, t.jsx)(x.f, { maxW: "min(100%, 300px)", children: (0, t.jsx)(e8.f, { value: e10, onLogoUploadStart: i6, updateValue: (e11) => {
    e11 ? n2(e11) : s2();
  }, onLogoUploadFail: r2 }) }), te = () => {
    let e10 = (0, u.t)(), i6 = (0, u.g)(v.O), n2 = (0, u.g)(v.T), r2 = (0, a.W)("gray.600", "gray.400"), [s2, o2] = (0, l.useState)(null), [c2, h2] = (0, l.useState)(0), d2 = (0, l.useCallback)((t10) => {
      (h2(t10), e10((0, v.j)()), 0 === t10 && i6.length > 0 && i6[0]) ? e10((0, v.v)({ logo: i6[0] })) : 1 === t10 && s2 && e10((0, v.Q)({ logoImage: s2 }));
    }, [e10, i6, s2]), f2 = (0, l.useCallback)((t10) => {
      e10((0, v.v)({ logo: t10 }));
    }, [e10]), p2 = (0, l.useCallback)(() => {
      e10((0, v.r)());
    }, [e10]), g2 = (0, l.useCallback)((t10) => {
      let i9 = (0, e7.B)({ result: t10, isError: false });
      o2(i9), e10((0, v.Q)({ logoImage: i9 }));
    }, [e10]), m2 = (0, l.useCallback)(() => {
      o2(null), e10((0, v.E)());
    }, [e10]), y2 = (0, l.useCallback)(() => {
      o2(null), e10((0, v.j)());
    }, [e10]);
    return (0, t.jsx)(t.Fragment, { children: i6.length > 0 ? (0, t.jsxs)(e4.i, { variant: "soft-rounded", size: "sm", index: c2, onChange: d2, children: [(0, t.jsxs)(e2.f, { children: [(0, t.jsxs)(e1.f, { display: "inline-flex", alignItems: "center", gap: 2, children: [(0, t.jsx)(O.f, { icon: T.xq, fixedWidth: true, size: "sm" }), (0, t.jsx)(E.O, { id: "d1IH2J" })] }), (0, t.jsxs)(e1.f, { display: "inline-flex", alignItems: "center", gap: 2, children: [(0, t.jsx)(O.f, { icon: T.Iw, fixedWidth: true, size: "sm" }), (0, t.jsx)(E.O, { id: "QfiWpJ" })] })] }), (0, t.jsxs)(e3.f, { children: [(0, t.jsx)(e5.f, { px: 0, children: (0, t.jsxs)(_.f, { spacing: 4, children: [(0, t.jsx)(P.f, { fontSize: "sm", color: r2, children: (0, t.jsx)(E.O, { id: "eKlZQl" }) }), (0, t.jsx)(D.f, { alignItems: "start", spacing: 2, justifyContent: "start", role: "group", flexWrap: "wrap", "aria-label": K.X._({ id: "v7Cbj-" }), children: i6.map((e11) => (0, t.jsx)(e6, { logo: e11, onClick: () => f2(e11), isSelected: n2 === e11.url }, e11.url)) })] }) }), (0, t.jsx)(e5.f, { px: 0, children: (0, t.jsxs)(_.f, { spacing: 4, children: [(0, t.jsx)(P.f, { fontSize: "sm", color: r2, children: (0, t.jsx)(E.O, { id: "bTMv1V" }) }), (0, t.jsx)(e9, { value: s2?.src || null, onLogoUploadStart: p2, onLogoUploadSuccess: g2, onLogoUploadFail: m2, onRemoveLogo: y2 })] }) })] })] }) : (0, t.jsx)(e9, { value: n2, onLogoUploadStart: p2, onLogoUploadSuccess: g2, onLogoUploadFail: m2, onRemoveLogo: y2 }) });
  };
  var tt = e.i(83002);
  let ti = () => {
    let e10 = (0, eA.T)(), i6 = (0, u.g)(v.b), n2 = (0, l.useCallback)((t10) => {
      e10?.track(eE.o.THEME_RATED, { rating: t10, method: "import", interactionId: i6 });
    }, [e10, i6]), r2 = (0, l.useCallback)((t10, n3, r3) => {
      e10?.track(eE.o.THEME_FEEDBACK, { feedback: n3, tags: r3, rating: t10, method: "import", interactionId: i6 });
    }, [e10, i6]);
    return (0, t.jsx)(tt.q, { feedbackTags: tn, trackRating: n2, trackFeedback: r2 });
  }, tn = [{ key: "wrong-colors", label: (0, t.jsx)(E.O, { id: "VqNHwM" }) }, { key: "wrong-fonts", label: (0, t.jsx)(E.O, { id: "zwod6v" }) }, { key: "missing-logo", label: (0, t.jsx)(E.O, { id: "HRiDli" }) }, { key: "not-enough-options", label: (0, t.jsx)(E.O, { id: "XsRFrT" }) }, { key: "other", label: (0, t.jsx)(E.O, { id: "_IX_7x" }) }], tr = ({ children: e10 }) => {
    let i6 = (0, a.W)("gray.600", "gray.400");
    return (0, t.jsx)(P.f, { fontSize: "md", fontWeight: "semibold", color: i6, children: e10 });
  }, ts = "200px", ta = ({ color: e10, isSelected: i6, onClick: n2 }) => {
    let r2 = (0, a.W)("gray.50", "elevation.3"), s2 = (0, a.W)("white", "elevation.2");
    return (0, t.jsx)(I.f, { label: (0, t.jsxs)(_.f, { spacing: "0", children: [(0, t.jsx)(P.f, { textAlign: "center", fontSize: "xs", color: "gray.200", children: (0, t.jsx)(E.O, { id: "nyQWMb" }) }), (0, t.jsx)(P.f, { textAlign: "center", children: e10.color?.toUpperCase() })] }), placement: "top", children: (0, t.jsx)(eF.f, { transitionProperty: "background", transitionDuration: "normal", size: "9", cursor: "pointer", _hover: { bg: i6 ? "trueblue.200" : r2 }, bg: i6 ? "trueblue.200" : s2, onClick: n2, children: (0, t.jsx)(eF.f, { size: "7", bg: e10.color, border: "1px solid", borderColor: i6 ? "transparent" : "gray.300" }) }) });
  }, to = () => {
    let e10 = (0, a.W)("gray.500", "gray.400"), i6 = (0, a.W)("gray.600", "gray.400"), { workspaceFonts: n2, globalFonts: r2, defaultFonts: s2, fontsMap: o2 } = (0, p.l)({ fetchAllGoogleFonts: true }), c2 = (0, l.useMemo)(() => ({ globalFonts: r2, workspaceFonts: n2, defaultFonts: s2 }), [r2, n2, s2]), h2 = (0, u.g)(v.G), d2 = (0, u.t)(), f2 = (0, l.useCallback)((e11) => {
      d2((0, v.y)({ name: e11.target.value }));
    }, [d2]), g2 = (0, l.useCallback)((e11) => {
      d2((0, v.C)({ color: e11 }));
    }, [d2]), m2 = (0, l.useCallback)((e11) => {
      d2((0, v.$)({ color: e11 }));
    }, [d2]), y2 = (0, e0.f)(h2), k2 = (0, u.g)(v.J), w2 = (0, u.g)(v.n), S2 = (0, eY.f)(h2), T2 = (0, u.g)(v.S), O2 = (0, eZ.f)(h2), I2 = (0, u.g)(v.g), A2 = (0, eQ.f)(h2), L2 = (0, eJ.u)(h2), N2 = (0, u.g)(v.l), { suggestedBodyFont: M2, suggestedHeadingFont: G2 } = (0, u.g)(v.K), $2 = o2[h2.bodyFont || B.w.bodyFont] || o2[B.w.bodyFont], z2 = o2[h2.headingFont || B.w.headingFont] || o2[B.w.headingFont], U2 = (0, l.useCallback)((e11) => {
      d2((0, v.w)({ color: e11 }));
    }, [d2]), F2 = (0, l.useCallback)(() => {
      let e11 = (0, b.W)();
      window.open(e11, "_blank");
    }, []), X2 = (0, l.useCallback)((e11) => {
      d2((0, v.M)({ font: e11, fontsMap: o2 }));
    }, [d2, o2]), W2 = (0, l.useCallback)((e11) => {
      d2((0, v.U)({ weight: e11 }));
    }, [d2]), H2 = (0, l.useCallback)((e11) => {
      d2((0, v.t)({ font: e11, fontsMap: o2 }));
    }, [d2, o2]), q2 = (0, l.useCallback)((e11) => {
      d2((0, v.B)({ weight: e11 }));
    }, [d2]), K2 = (0, l.useCallback)((e11) => {
      d2((0, v.s)({ color: e11 }));
    }, [d2]), V2 = (0, l.useCallback)((e11) => {
      d2((0, v.N)({ color: e11 }));
    }, [d2]);
    return (0, t.jsxs)(R.f, { children: [(0, t.jsx)(_.f, { p: 6, spacing: "5", pt: "0", w: "100%", children: (0, t.jsx)(eU.f, { colorScheme: "gray", children: (0, t.jsx)(P.f, { children: (0, t.jsx)(E.O, { id: "ISK5qv", components: { 0: (0, t.jsx)("span", { role: "img", "aria-label": "thumbs up" }) } }) }) }) }), (0, t.jsxs)(_.f, { spacing: 8, children: [(0, t.jsxs)(eX.K, { children: [(0, t.jsx)(eW.f, { children: (0, t.jsx)(tr, { children: (0, t.jsx)(E.O, { id: "HZ7fEu" }) }) }), (0, t.jsx)(eH.f, { type: "text", value: h2.name, onChange: f2 })] }), (0, t.jsxs)(_.f, { spacing: 2, children: [(0, t.jsxs)(x.f, { display: "flex", children: [(0, t.jsx)(tr, { children: (0, t.jsx)(E.O, { id: "1HfW_F" }) }), (0, t.jsx)(P.f, { fontSize: "sm", color: e10, ms: "auto", children: (0, t.jsx)(E.O, { id: "Wuphnf" }) })] }), (0, t.jsxs)(eX.K, { children: [(0, t.jsx)(eW.f, { children: (0, t.jsx)(E.O, { id: "Udsgl4" }) }), (0, t.jsxs)(j.f, { direction: "row", justify: "space-between", w: "100%", children: [(0, t.jsx)(x.f, { w: ts, children: (0, t.jsx)(eV.O, { theme: h2, color: y2, updateColor: U2, palette: "none" }) }), (0, t.jsx)(_.f, { direction: "row", spacing: 0, ms: 2, children: k2.map((e11, i9) => (0, t.jsx)(ta, { color: e11, isSelected: (0, eJ.P)(y2, e11), onClick: () => {
      U2(e11);
    } }, e11.color + i9)) })] })] }), (0, t.jsxs)(eX.K, { children: [(0, t.jsx)(eW.f, { children: (0, t.jsx)(E.O, { id: "MLZyiY" }) }), (0, t.jsxs)(j.f, { direction: "row", justify: "space-between", w: "100%", children: [(0, t.jsx)(x.f, { width: ts, children: (0, t.jsx)(eV.O, { color: A2, theme: h2, updateColor: g2, palette: "none" }) }), (0, t.jsx)(_.f, { direction: "row", spacing: 0, ms: 2, children: w2.map((e11, i9) => (0, t.jsx)(ta, { color: e11, isSelected: (0, eJ.P)(A2, e11), onClick: () => {
      g2(e11);
    } }, e11.color + i9)) })] })] }), (0, t.jsxs)(eX.K, { children: [(0, t.jsx)(eW.f, { children: (0, t.jsx)(E.O, { id: "ErggF8" }) }), (0, t.jsxs)(j.f, { direction: "row", justify: "space-between", w: "100%", children: [(0, t.jsx)(x.f, { width: ts, children: (0, t.jsx)(eV.Q, { color: L2, theme: h2, updateColor: m2, palette: "none" }) }), (0, t.jsx)(_.f, { direction: "row", spacing: 0, ms: 2, children: N2.map((e11, i9) => (0, t.jsx)(ta, { color: e11, isSelected: (0, eJ.P)(L2, e11), onClick: () => {
      m2(e11);
    } }, e11.color + i9)) })] })] })] }), (0, t.jsxs)(_.f, { spacing: 2, children: [(0, t.jsx)(tr, { children: (0, t.jsx)(E.O, { id: "7OvVwW" }) }), G2 && G2.suggested === h2.headingFont && G2.suggested !== G2.original && (0, t.jsxs)(P.f, { fontSize: "xs", color: i6, children: [(0, t.jsx)("span", { role: "img", "aria-label": "warning", children: "\u26A0\uFE0F" }), " ", "We substituted ", G2.suggested, " for", " ", G2.original, ". You can", " ", (0, t.jsx)(eB.f, { href: (0, b.W)(), isExternal: true, children: "upload" }), " ", G2.original, " later."] }), (0, t.jsx)(eq.l, { fonts: c2, value: h2.headingFont, updateValue: X2, onFontUploadClick: F2, weight: "bold", defaultFont: B.w.headingFont, "data-testid": "theme-importer-heading-font-picker", my: 0 }), (0, t.jsx)(eK.f, { font: z2, value: h2.headingFontWeight, defaultWeight: 700, updateValue: W2, my: 0 }), (0, t.jsxs)(D.f, { children: [(0, t.jsx)(x.f, { width: ts, children: (0, t.jsx)(eV.O, { color: O2, theme: h2, updateColor: V2, palette: "accent" }) }), (0, t.jsx)(C.f, {}), (0, t.jsx)(_.f, { direction: "row", spacing: 0, ms: 2, children: I2.map((e11, i9) => (0, t.jsx)(ta, { color: e11, isSelected: (0, eJ.P)(O2, e11), onClick: () => {
      V2(e11);
    } }, e11.color + i9)) })] })] }), (0, t.jsxs)(_.f, { spacing: 2, children: [(0, t.jsx)(tr, { children: (0, t.jsx)(E.O, { id: "B4QCf7" }) }), M2 && M2.suggested === h2.bodyFont && M2.suggested !== M2.original && (0, t.jsxs)(P.f, { fontSize: "xs", color: i6, children: [(0, t.jsx)("span", { role: "img", "aria-label": "warning", children: "\u26A0\uFE0F" }), " ", "We substituted ", M2.suggested, " for", " ", M2.original, ". You can", " ", (0, t.jsx)(eB.f, { href: (0, b.W)(), isExternal: true, children: "upload" }), " ", M2.original, " later."] }), (0, t.jsx)(eq.l, { fonts: c2, value: h2.bodyFont, updateValue: H2, onFontUploadClick: F2, weight: "bold", defaultFont: B.w.bodyFont, "data-testid": "theme-importer-body-font-picker", my: 0 }), (0, t.jsx)(eK.f, { font: $2, value: h2.bodyFontWeight, defaultWeight: 400, updateValue: q2, my: 0 }), (0, t.jsxs)(D.f, { children: [(0, t.jsx)(x.f, { width: ts, children: (0, t.jsx)(eV.Q, { color: S2, theme: h2, updateColor: K2, palette: "accent" }) }), (0, t.jsx)(C.f, {}), (0, t.jsx)(_.f, { direction: "row", spacing: 0, ms: 2, children: T2.map((e11, i9) => (0, t.jsx)(ta, { color: e11, isSelected: (0, eJ.P)(S2, e11), onClick: () => {
      K2(e11);
    } }, e11.color + i9)) })] })] }), (0, t.jsxs)(_.f, { spacing: 2, children: [(0, t.jsx)(tr, { children: (0, t.jsx)(E.O, { id: "iG7KNr" }) }), (0, t.jsx)(te, {})] }), (0, t.jsx)(ti, {})] })] });
  };
  var tl = e.i(988082), tc = e.i(470645), th = e.i(233924), td = e.i(877763);
  let [tu, tf] = (0, th.f)({ name: "StepContext" }), [tp, tg] = (0, td.s)("Stepper");
  var tm = e.i(216912), ty = e.i(358003);
  let tb = (0, tm.f)(function(e10, i6) {
    let { orientation: n2, status: r2, showLastSeparator: s2 } = tf(), a2 = tg();
    return (0, t.jsx)(ty.f.div, { ref: i6, "data-status": r2, "data-orientation": n2, "data-stretch": (0, tl.b)(s2), __css: a2.step, ...e10, className: (0, tc.f)("chakra-step", e10.className) });
  });
  function tv(e10) {
    return (0, t.jsx)("svg", { stroke: "currentColor", fill: "currentColor", strokeWidth: "0", viewBox: "0 0 20 20", "aria-hidden": "true", height: "1em", width: "1em", ...e10, children: (0, t.jsx)("path", { fillRule: "evenodd", d: "M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z", clipRule: "evenodd" }) });
  }
  var tx = e.i(427001);
  function tk(e10) {
    let { status: i6 } = tf(), n2 = tg();
    return (0, t.jsx)(tx.f, { as: "complete" === i6 ? tv : void 0, __css: n2.icon, ...e10, className: (0, tc.f)("chakra-step__icon", e10.className) });
  }
  let tw = (0, tm.f)(function(e10, i6) {
    let { children: n2, ...r2 } = e10, { status: s2, index: a2 } = tf(), o2 = tg();
    return (0, t.jsx)(ty.f.div, { ref: i6, "data-status": s2, __css: o2.number, ...r2, className: (0, tc.f)("chakra-step__number", e10.className), children: n2 || a2 + 1 });
  });
  var tj = e.i(859621);
  function tS(e10) {
    let { complete: i6, incomplete: n2, active: r2 } = e10, s2 = tf(), a2 = null;
    switch (s2.status) {
      case "complete":
        a2 = (0, tj.f)(i6, s2);
        break;
      case "incomplete":
        a2 = (0, tj.f)(n2, s2);
        break;
      case "active":
        a2 = (0, tj.f)(r2, s2);
    }
    return a2 ? (0, t.jsx)(t.Fragment, { children: a2 }) : null;
  }
  let tC = (0, tm.f)(function(e10, i6) {
    let { status: n2 } = tf(), r2 = tg();
    return (0, t.jsx)(ty.f.div, { ref: i6, "data-status": n2, ...e10, __css: r2.indicator, className: (0, tc.f)("chakra-step__indicator", e10.className) });
  }), t_ = (0, tm.f)(function(e10, i6) {
    let { orientation: n2, status: r2, isLast: s2, showLastSeparator: a2 } = tf(), o2 = tg();
    return s2 && !a2 ? null : (0, t.jsx)(ty.f.div, { ref: i6, role: "separator", "data-orientation": n2, "data-status": r2, __css: o2.separator, ...e10, className: (0, tc.f)("chakra-step__separator", e10.className) });
  }), tT = (0, tm.f)(function(e10, i6) {
    let { status: n2 } = tf(), r2 = tg();
    return (0, t.jsx)(ty.f.h3, { ref: i6, "data-status": n2, ...e10, __css: r2.title, className: (0, tc.f)("chakra-step__title", e10.className) });
  });
  var tO = e.i(66657), tI = e.i(244180);
  let tE = (0, tm.f)(function(e10, i6) {
    let n2 = (0, tI.T)("Stepper", e10), { children: r2, index: s2, orientation: a2 = "horizontal", showLastSeparator: o2 = false, ...c2 } = (0, tO.f)(e10), h2 = l.Children.toArray(r2), d2 = h2.length;
    return (0, t.jsx)(ty.f.div, { ref: i6, "aria-label": "Progress", "data-orientation": a2, ...c2, __css: n2.stepper, className: (0, tc.f)("chakra-stepper", e10.className), children: (0, t.jsx)(tp, { value: n2, children: h2.map((e11, i9) => (0, t.jsx)(tu, { value: { index: i9, status: i9 < s2 ? "complete" : i9 > s2 ? "incomplete" : "active", orientation: a2, showLastSeparator: o2, count: d2, isFirst: 0 === i9, isLast: i9 === d2 - 1 }, children: e11 }, i9)) }) });
  }), tA = () => {
    let e10 = (0, u.g)(v.e), i6 = [{ title: (0, t.jsx)(E.O, { id: "bGa3Fk" }), duration: 1e3 }, { title: (0, t.jsx)(E.O, { id: "a-mYi4" }), duration: 1e3 }, { title: (0, t.jsx)(E.O, { id: "FNvg3l" }), duration: 1e3 }, { title: (0, t.jsx)(E.O, { id: "DaFziV" }), duration: null }], [n2, r2] = (0, l.useState)(0);
    (0, l.useEffect)(() => {
      "parsing" === e10 && n2 < i6.length - 1 && setTimeout(() => {
        r2(n2 + 1);
      }, 5e3);
    }, [n2, i6.length, e10]);
    let s2 = (0, u.t)(), a2 = (0, ej.f)(), o2 = (0, l.useCallback)(() => {
      s2((0, v.a)()), a2({ title: (0, t.jsx)(E.O, { id: "GfnBRU" }), status: "info", isClosable: true, position: "top" });
    }, [s2, a2]);
    return (0, t.jsxs)(_.f, { p: 6, spacing: "8", pt: "0", children: [(0, t.jsx)(eU.f, { colorScheme: "gray", children: (0, t.jsx)(P.f, { children: (0, t.jsx)(E.O, { id: "olO1VR" }) }) }), (0, t.jsx)(tE, { index: n2, orientation: "vertical", height: "400px", gap: "0", children: i6.map((e11, i9) => (0, t.jsxs)(tb, { children: [(0, t.jsxs)(D.f, { alignItems: "top", children: [(0, t.jsx)(tC, { children: (0, t.jsx)(tS, { complete: (0, t.jsx)(tk, {}), incomplete: (0, t.jsx)(tw, {}), active: (0, t.jsx)(tw, {}) }) }), (0, t.jsx)(tT, { style: { paddingTop: 4 }, children: (0, t.jsxs)(D.f, { children: [(0, t.jsx)(P.f, { maxW: "100%", children: e11.title }), " ", n2 === i9 && (0, t.jsx)(X.f, { size: "sm", color: "trueblue.400" })] }) })] }), (0, t.jsx)(t_, {})] }, i9)) }), (0, t.jsx)(k.f, { onClick: o2, variant: "hazardous", children: (0, t.jsx)(E.O, { id: "dEgA5A" }) })] });
  }, tR = (0, l.memo)(({ onTabChange: e10, currentTab: i6 }) => {
    let n2 = (0, a.W)("white", "elevation.3"), r2 = (0, a.W)("gray.600", "gray.400"), s2 = (0, a.W)("md", "dark-lg");
    return (0, t.jsxs)(w.f, { p: 2, position: "absolute", top: "3", insetInlineStart: "50%", transform: "translateX(-50%)", zIndex: "sticky", bg: n2, size: "sm", variant: "ghost", borderRadius: "md", boxShadow: s2, children: [(0, t.jsx)(k.f, { borderRadius: "md", bg: "thumbnails" === i6 ? "trueblue.50" : "transparent", color: "thumbnails" === i6 ? "trueblue.500" : r2, onClick: () => {
      e10("thumbnails");
    }, children: (0, t.jsx)(E.O, { id: "l3s5ri" }) }), (0, t.jsx)(k.f, { borderRadius: "md", bg: "editor" === i6 ? "trueblue.50" : "transparent", color: "editor" === i6 ? "trueblue.500" : r2, onClick: () => {
      e10("editor");
    }, children: (0, t.jsx)(E.O, { id: "FEr96N" }) })] });
  });
  tR.displayName = "PreviewTabSwitcher";
  let tD = () => {
    let { currentWorkspace: e10 } = (0, A.G)(), i6 = e10?.id, n2 = (0, u.t)(), { createTheme: r2, isThemeSaving: s2 } = (0, eb.f)({ flow: "import" });
    ev("import");
    let a2 = (0, u.g)(v.G), o2 = (0, u.g)(v.q), c2 = (0, u.g)(v.R), h2 = (0, u.g)(v.Y), d2 = (0, u.g)((0, v.L)(i6)), [f2, p2] = (0, l.useState)("thumbnails");
    (0, l.useEffect)(() => {
      "reviewStep" === h2 && p2("editor");
    }, [h2]), (0, l.useEffect)(() => () => {
      n2((0, v.a)());
    }, [n2]);
    let m2 = !d2.name, y2 = (0, l.useCallback)(async () => {
      r2(d2);
    }, [r2, d2]), b2 = (0, l.useCallback)(async () => {
      let e11 = await r2(d2);
      e11 && (0, ex.z)({ theme: e11 });
    }, [r2, d2]), R2 = (0, l.useCallback)(() => {
      p2("thumbnails"), n2((0, v.a)());
    }, [n2]);
    return (0, t.jsxs)(ey, { children: [(0, t.jsx)(N, { children: (0, t.jsxs)(t.Fragment, { children: [(0, t.jsxs)($, { children: ["initialStep" === h2 && (0, t.jsx)(G, { leftIcon: T.eI, onClick: () => {
      g.f.emit("setThemeConfigurationView", { view: "splash" });
    }, children: (0, t.jsx)(E.O, { id: "ydzS9x" }) }), (0, t.jsx)(M, { children: (0, t.jsx)(E.O, { id: "l3s5ri" }) })] }), (0, t.jsxs)(U, { children: ["initialStep" === h2 && (0, t.jsx)(ez, {}), "uploadStep" === h2 && (0, t.jsx)(tA, {}), "reviewStep" === h2 && (0, t.jsx)(to, {})] }), "reviewStep" === h2 && (0, t.jsx)(z, { children: (0, t.jsxs)(j.f, { w: "100%", children: [(0, t.jsx)(k.f, { variant: "plain", onClick: R2, leftIcon: (0, t.jsx)(O.f, { icon: T.ir }), children: (0, t.jsx)(E.O, { id: "i88wdJ" }) }), (0, t.jsx)(C.f, {}), (0, t.jsxs)(w.f, { children: [(0, t.jsx)(I.f, { label: (0, t.jsx)(E.O, { id: "INxusr" }), isDisabled: !m2, shouldWrapChildren: true, children: (0, t.jsx)(k.f, { isLoading: s2, variant: "plain", onClick: b2, isDisabled: m2 || c2, children: (0, t.jsx)(E.O, { id: "ZSZK3s" }) }) }), (0, t.jsx)(I.f, { label: (0, t.jsx)(E.O, { id: "INxusr" }), isDisabled: !m2, shouldWrapChildren: true, children: (0, t.jsx)(k.f, { isLoading: s2, variant: "solid", onClick: y2, rightIcon: (0, t.jsx)(O.f, { icon: T.Ld }), isDisabled: m2 || c2, children: (0, t.jsx)(E.O, { id: "ul-W4g" }) }) })] })] }) })] }) }), (0, t.jsxs)(F, { children: ["reviewStep" === h2 && (0, t.jsx)(tR, { onTabChange: p2, currentTab: f2 }), "initialStep" === h2 ? (0, t.jsx)(j.f, { h: "100%", w: "100%" }) : "thumbnails" === f2 && o2.length > 0 ? (0, t.jsx)(_.f, { w: "100%", overflow: "auto", h: "100%", align: "center", children: o2.map((e11) => (0, t.jsx)(x.f, { children: (0, t.jsx)(S.f, { src: e11.url }) }, e11.index)) }) : "editor" === f2 ? (0, t.jsx)(eg, { theme: a2 }) : null] })] });
  };
  var tP = e.i(676828);
  let tL = { colors: { name: (0, t.jsx)(E.O, { id: "1HfW_F" }), description: (0, t.jsx)(E.O, { id: "lsknHp" }), icon: T.Js }, fonts: { name: (0, t.jsx)(E.O, { id: "I0oBSl" }), description: (0, t.jsx)(E.O, { id: "0kBA53" }), icon: T.Qu }, design: { name: (0, t.jsx)(E.O, { id: "f8fH8W" }), description: (0, t.jsx)(E.O, { id: "7dxcBr" }), icon: T.$D }, logo: { name: (0, t.jsx)(E.O, { id: "iG7KNr" }), description: (0, t.jsx)(E.O, { id: "pSG-r5" }), icon: T.t$ }, themeName: { name: (0, t.jsx)(E.O, { id: "HZ7fEu" }), description: (0, t.jsx)(E.O, { id: "JMXrv3" }), icon: T.JT } }, tN = { base: "repeat(1, 1fr)", md: "repeat(2, 1fr)", lg: "repeat(2, 1fr)", xl: "repeat(3, 1fr)" };
  var tM = e.i(860686), tG = e.i(156518), t$ = e.i(550530), tz = e.i(162046), tU = e.i(501027);
  e.i(477893);
  var tF = e.i(249920), tX = e.i(448906), tW = e.i(344510), tH = e.i(338538);
  e.i(871968);
  var tB = e.i(253759), tq = e.i(747820), tK = e.i(807384), tV = e.i(148908), tJ = e.i(437994), tY = e.i(304521), tQ = e.i(899990), tZ = e.i(610038);
  let t0 = ({ theme: e10, onSelect: i6, onShuffle: n2, isSelected: r2 = false }) => {
    let s2 = (0, tX.f)((0, eJ.u)(e10)), a2 = (0, tX.f)((0, eQ.f)(e10)), o2 = (0, tZ.f)((0, eZ.f)(e10)), c2 = (0, eY.f)(e10).color, h2 = (0, tZ.f)((0, tQ.f)(e10)), d2 = (0, eJ.E)(e10, false, true), u2 = (0, l.useMemo)(() => (0, tV.default)((0, tJ.default)(d2, eJ.p), (e11) => -(0, tY.default)((0, tX.f)(e11)).getLuminance()), [d2]);
    return (0, t.jsxs)(j.f, { position: "relative", align: "center", justify: "center", role: "group", children: [(0, t.jsx)(k.f, { variant: "ghost", h: "auto", p: 2, flex: 1, w: "100%", textAlign: "start", whiteSpace: "wrap", fontWeight: "500", onClick: i6, borderWidth: "2px", borderRadius: "md", borderColor: r2 ? "blue.300" : "transparent", bg: r2 ? "blue.50" : void 0, children: (0, t.jsx)(j.f, { bg: s2, borderRadius: "md", boxShadow: "md", overflow: "hidden", flex: 1, direction: "column", borderWidth: "1px", position: "relative", children: (0, t.jsxs)(j.f, { p: 4, flex: 1, children: [(0, t.jsx)(j.f, { p: 4, bg: a2, borderRadius: "md", boxShadow: "sm", flex: 1, children: (0, t.jsxs)(_.f, { flex: 1, spacing: 1, children: [(0, t.jsx)(D.f, { opacity: 0.8, children: (0, t.jsx)(j.f, { w: "70%", h: 1.5, css: o2, borderRadius: "sm" }) }), (0, t.jsx)(j.f, { h: 1, opacity: 0.6, bg: c2, borderRadius: "sm" }), (0, t.jsx)(j.f, { h: 1, opacity: 0.6, bg: c2, borderRadius: "sm" }), (0, t.jsx)(j.f, { h: 2.5, opacity: 0.9, borderRadius: "full", w: "40px", align: "center", justify: "center", css: h2, mt: 1 })] }) }), (0, t.jsx)(D.f, { spacing: 0, flex: 1, w: "100%", position: "absolute", bottom: "-2", left: "0", opacity: 0, transitionProperty: "opacity, bottom", transitionDuration: "normal", _groupHover: { opacity: 1, bottom: 0 }, children: u2.map((e11, i9) => (0, t.jsx)(j.f, { css: (0, tZ.f)(e11), flex: 1, h: 2 }, i9)) })] }) }) }), r2 && (0, t.jsx)(k.f, { size: "xs", variant: "solid", position: "absolute", bottom: "5", right: "5", leftIcon: (0, t.jsx)(O.f, { icon: T.tK }), opacity: 0, _groupHover: { opacity: 1 }, onClick: n2, children: (0, t.jsx)(E.O, { id: "gH5Gbn" }) })] });
  }, t1 = () => {
    let e10 = (0, u.g)(m.Gk), i6 = (0, u.t)(), [n2, r2] = (0, l.useState)("all"), { data: s2 } = (0, eN.MZ)({ variables: { workspaceId: null, archived: false }, fetchPolicy: "cache-first", nextFetchPolicy: "cache-only" }), a2 = s2?.themes, [o2, c2] = (0, l.useState)(e10 && (0, tz.default)(a2, (t10) => t2(e10, t10))?.id || null), h2 = (0, l.useMemo)(() => Object.entries({ all: { label: (0, t.jsx)(E.O, { id: "Zvbsrl" }) }, light: { label: (0, t.jsx)(E.O, { id: "4kr8nm" }) }, dark: { label: (0, t.jsx)(E.O, { id: "P9X6Mu" }) }, red: { label: (0, t.jsx)(E.O, { id: "Ppz2lw" }), colors: ["red.400", "#DC143C", "#B22222", "#8B0000"] }, orange: { label: (0, t.jsx)(E.O, { id: "Td1Axu" }), colors: ["orange.400", "#FF8C00", "#FF7F50", "#FF6347"] }, yellow: { label: (0, t.jsx)(E.O, { id: "UHB0wN" }), colors: ["yellow.400", "#FFD700", "#FFA500", "#FF8C00"] }, green: { label: (0, t.jsx)(E.O, { id: "fyzS0F" }), colors: ["green.400", "#32CD32", "#00FF00", "#ADFF2F"] }, blue: { label: (0, t.jsx)(E.O, { id: "m1hucM" }), colors: ["blue.400", "#1E90FF", "#00BFFF", "#ADD8E6"] }, purple: { label: (0, t.jsx)(E.O, { id: "AI9Iqf" }), colors: ["purple.400", "#8A2BE2", "#9370DB", "#BA55D3"] }, pink: { label: (0, t.jsx)(E.O, { id: "aj7xux" }), colors: ["pink.400", "#FFB6C1", "#FF69B4", "#FF1493"] }, neutral: { label: (0, t.jsx)(E.O, { id: "z9uvvN" }), colors: ["#D2BEA1", "#808080", "#C0C0C0", "#D3D3D3"] }, gray: { label: (0, t.jsx)(E.O, { id: "HA64AU" }), colors: ["gray.400", "#A9A9A9", "#C0C0C0", "#D3D3D3"] }, professional: { label: (0, t.jsx)(E.O, { id: "wXRbPe" }) }, colorful: { label: (0, t.jsx)(E.O, { id: "Drp0HH" }) }, futuristic: { label: (0, t.jsx)(E.O, { id: "Uk8MFz" }) }, modern: { label: (0, t.jsx)(E.O, { id: "kJB3k_" }) } }), []), d2 = (0, l.useMemo)(() => a2?.filter((e11) => {
      if (e11.config.disableReadabilityAdjustment) return false;
      if ("all" === n2) return true;
      let { keywords: t10 } = e11.config;
      return !!t10 && (t10.color.includes(n2) || t10.tone.includes(n2));
    }) || [], [n2, a2]), f2 = (0, l.useCallback)((e11) => {
      c2(e11.id);
      let t10 = (0, eJ.s)((0, eJ.u)(e11)) || { type: tH.v.NONE }, n3 = (0, tF.f)(e11), r3 = { ...e11.config.canvasPalette ? { canvasPalette: e11.config.canvasPalette } : { primaryColor: (0, e0.f)(e11), secondaryColors: (0, tW.f)(e11) }, cardColor: (0, eQ.f)(e11), surfaceColor: e11.config.surfaceColor, mutedColor: e11.config.mutedColor, neutralBorderColor: e11.config.neutralBorderColor, headingColor: (0, eZ.f)(e11), bodyColor: (0, eY.f)(e11), accentBackgrounds: e11.config.accentBackgrounds, stylePrompt: e11.config.stylePrompt, background: t10, shapeColorScheme: "custom" === n3.shapeColorScheme ? "accent" : n3.shapeColorScheme };
      i6((0, m.pl)({ config: r3 }));
    }, [i6]), p2 = (0, l.useCallback)((e11) => {
      i6((0, m.pl)({ config: t5(e11) }));
    }, [i6]);
    if (!e10) throw Error("Theme is undefined");
    return (0, t.jsxs)(_.f, { spacing: 6, children: [(0, t.jsx)(t$.b, { children: h2.map(([e11, { label: i9, colors: s3 }]) => (0, t.jsx)(tG.E, { onClick: () => {
      r2(e11);
    }, colorScheme: n2 === e11 ? "trueblue" : "gray", cursor: "pointer", children: (0, t.jsxs)(D.f, { spacing: 2, children: [s3 ? (0, t.jsx)(j.f, { boxSize: 3, bg: s3[0], borderRadius: "sm" }) : null, (0, t.jsx)(P.f, { children: i9 })] }) }, e11)) }), (0, t.jsx)(_.f, { children: (0, t.jsx)(tM.f, { templateColumns: tN, gap: 3, children: d2.map((e11) => (0, t.jsx)(t0, { theme: e11, onSelect: () => {
      f2(e11);
    }, onShuffle: () => p2(e11), isSelected: o2 === e11.id }, e11.id)) }) })] });
  }, t2 = (e10, t10) => JSON.stringify((0, eJ.E)(e10)) === JSON.stringify((0, eJ.E)(t10)), t5 = (e10) => {
    let t10 = (0, eJ.E)(e10), i6 = (0, eQ.f)(e10), n2 = t10.map(tX.f).filter((e11) => {
      let t11 = (0, tB.f)(e11);
      return t11 > 0.8 || t11 < 0.2;
    }).map(tX.f), r2 = (0, tU.default)(n2) || (0, tX.f)(i6), s2 = (0, tq.f)(r2), a2 = (0, tB.f)(r2), o2 = { type: "solid", color: r2 }, l2 = t10.filter((e11) => (0, eJ.p)(e11) !== (0, eJ.p)(o2)), c2 = (0, tU.default)(l2), h2 = [c2, { type: "solid", color: s2 ? eJ.h : eJ.t }], d2 = (0, tU.default)(h2), u2 = { type: "solid", color: s2 ? eJ.r : eJ.q }, f2 = [(0, tX.f)(c2), (0, tK.f)(r2, a2 > 0.1 ? -12 : 12)], p2 = (0, tU.default)(f2);
    return { headingColor: d2, bodyColor: u2, cardColor: o2, primaryColor: c2, background: (0, eJ.s)({ type: "solid", color: p2 }), shapeColorScheme: (0, tU.default)(["default", "accent"]) };
  }, t3 = ({ defaultTab: e10, customTab: i6 }) => (0, t.jsxs)(e4.i, { isFitted: true, isLazy: true, variant: "soft-rounded", size: "sm", children: [(0, t.jsxs)(e2.f, { children: [(0, t.jsx)(e1.f, { children: (0, t.jsxs)(D.f, { children: [(0, t.jsx)(O.f, { icon: T.wt }), (0, t.jsx)(P.f, { children: (0, t.jsx)(E.O, { id: "M0Q-0g" }) })] }) }), (0, t.jsx)(e1.f, { children: (0, t.jsxs)(D.f, { children: [(0, t.jsx)(O.f, { icon: T.Vq }), (0, t.jsx)(P.f, { children: (0, t.jsx)(E.O, { id: "srRMnJ" }) })] }) })] }), (0, t.jsxs)(e3.f, { children: [(0, t.jsx)(e5.f, { px: 0, children: e10 }), (0, t.jsx)(e5.f, { px: 0, children: i6 })] })] });
  var t4 = e.i(15086);
  let t8 = (0, l.memo)(() => (0, t.jsx)(_.f, { spacing: 6, children: (0, t.jsx)(t3, { defaultTab: (0, t.jsx)(t1, {}), customTab: (0, t.jsx)(t4.f, {}) }) }));
  t8.displayName = "ColorStep";
  var t7 = e.i(429623), t7 = t7, t6 = e.i(481669), t6 = t6, t9 = e.i(97660);
  let ie = { ...t6.N, cardBorderColor: void 0 }, it = ({ isSelected: e10 = false, onClick: i6, theme: n2, pack: r2 }) => {
    let { title: s2, description: o2, knobs: c2 } = r2, h2 = (0, a.W)("white", "elevation.2"), d2 = (0, tX.f)((0, eJ.u)(n2)) || h2, u2 = (0, a.W)("gray.800", "gray.200"), f2 = (0, a.W)("gray.500", "gray.400"), p2 = (0, l.useMemo)(() => {
      let e11 = { ...ie, ...c2(n2) };
      return (0, t9.m)({ cardColor: (0, eQ.f)(n2), config: e11, theme: { ...n2, config: { ...n2.config, ...e11 } } });
    }, [n2, c2]);
    return (0, t.jsx)(k.f, { variant: "ghost", onClick: i6, bg: e10 ? "blue.50" : h2, borderColor: e10 ? "blue.400" : "transparent", borderWidth: "2px", borderRadius: "md", minH: "auto", h: "auto", minW: "auto", w: "100%", p: 2, flex: 1, color: u2, textAlign: "start", whiteSpace: "normal", alignItems: "flex-start", css: p2, children: (0, t.jsxs)(_.f, { flex: 1, spacing: 4, children: [(0, t.jsx)(j.f, { h: 24, bg: d2, borderRadius: "md", borderWidth: "1px", shadow: "inner", align: "center", justify: "center", p: 5, children: (0, t.jsx)(j.f, { w: "100%", h: "100%", sx: { boxShadow: "var(--card-shadow)", backdropFilter: "var(--card-backdrop-filter)", backgroundColor: "var(--card-background-color)", borderRadius: "var(--card-border-radius)" } }) }), (0, t.jsxs)(_.f, { spacing: 1, children: [(0, t.jsx)(P.f, { fontSize: "md", children: s2 }), (0, t.jsx)(P.f, { fontWeight: "500", color: f2, fontSize: "xs", children: o2 })] })] }) });
  };
  var ii = e.i(456470);
  let ir = (0, l.memo)(() => {
    let e10 = (0, u.g)(m.Gk), i6 = (0, u.t)(), [n2, r2] = (0, l.useState)(null), s2 = (0, l.useCallback)((t10) => {
      if (!e10) throw Error("theme is undefined");
      r2(t10.id);
      let n3 = t10.knobs(e10);
      i6((0, m.pl)({ config: { ...ie, ...n3 } }));
    }, [i6, e10]);
    if (!e10) throw Error("Theme is undefined");
    let a2 = [{ id: "default", title: (0, t.jsx)(E.O, { id: "TJBHlP" }), description: (0, t.jsx)(E.O, { id: "1GpX8B" }), knobs: () => ({}) }, { id: "flat", title: (0, t.jsx)(E.O, { id: "F7cy8b" }), description: (0, t.jsx)(E.O, { id: "SkGUtG" }), knobs: () => ({ roundness: "sm", buttonRoundness: "sm", cardBorder: "none", cardShadow: "none", shapeFill: "solid", shapeBorder: "none", shapeShadow: "none" }) }, { id: "outline", title: (0, t.jsx)(E.O, { id: "dD7NPy" }), description: (0, t.jsx)(E.O, { id: "GYrLbt" }), knobs: (e11) => ({ shapeFill: "none", shapeBorder: "md", cardBorder: "md", roundness: "sm", buttonRoundness: "sm", cardBorderColor: (0, t7.x)((0, e0.f)(e11)) }) }, { id: "sharp", title: (0, t.jsx)(E.O, { id: "MnUrtL" }), description: (0, t.jsx)(E.O, { id: "Zcn2iz" }), knobs: () => ({ shapeFill: "solid", shapeBorder: "sm", cardBorder: "sm", cardShadow: "none", roundness: "sm", buttonRoundness: "sm", accentCut: "diagonal" }) }, { id: "comic", title: (0, t.jsx)(E.O, { id: "83V_SJ" }), description: (0, t.jsx)(E.O, { id: "TIGOt6" }), knobs: (e11) => ({ roundness: "sm", buttonRoundness: "sm", cardBorder: "md", cardShadow: "hard", shapeFill: "solid", shapeBorder: "md", shapeShadow: "none", cardBorderColor: (0, t7.x)((0, e0.f)(e11)) }) }, { id: "glass", title: (0, t.jsx)(E.O, { id: "f0936e" }), description: (0, t.jsx)(E.O, { id: "yeVgz2" }), knobs: () => ({ cardTransparency: "frosted", cardBorder: "none", cardShadow: "default", roundness: "sm", shapeFill: "solid", shapeShadow: "none", shapeBorder: "sm" }) }, { id: "rounded", title: (0, t.jsx)(E.O, { id: "ieQgZ8" }), description: (0, t.jsx)(E.O, { id: "ulXymN" }), knobs: () => ({ roundness: "xl", buttonRoundness: "xl", shapeFill: "none", shapeBorder: "lg", cardBorder: "lg", cardShadow: "none", accentCut: "round" }) }, { id: "soft", title: (0, t.jsx)(E.O, { id: "DT6auk" }), description: (0, t.jsx)(E.O, { id: "UtUWAG" }), knobs: () => ({ cardTransparency: "frosted", cardShadow: "default", roundness: "lg", cardBorder: "none", shapeShadow: "soft", shapeBorder: "none", shapeFill: "none", buttonRoundness: "xl", accentCut: "fade" }) }, { id: "capsule", title: (0, t.jsx)(E.O, { id: "Q4Of8O" }), description: (0, t.jsx)(E.O, { id: "vc8Frf" }), knobs: (e11) => ({ roundness: "xl", buttonRoundness: "xl", cardBorder: "md", cardShadow: "hard", shapeFill: "solid", shapeBorder: "sm", shapeShadow: "hard", cardBorderColor: (0, t7.x)((0, e0.f)(e11)), accentCut: "wiggle" }) }];
    return (0, t.jsx)(_.f, { spacing: 6, children: (0, t.jsx)(t3, { defaultTab: (0, t.jsx)(_.f, { children: (0, t.jsx)(tM.f, { templateColumns: tN, gap: 3, children: a2.map((i9) => (0, t.jsx)(it, { theme: e10, pack: i9, isSelected: n2 === i9.id, onClick: () => s2(i9) }, i9.id)) }) }), customTab: (0, t.jsx)(ii.f, {}) }) });
  });
  ir.displayName = "DesignStep";
  var is = e.i(96095), ia = e.i(271047), io = t7;
  let il = ({ isSelected: e10 = false, onClick: i6, heading: n2, headingWeight: r2, body: s2, bodyWeight: o2, theme: l2 }) => {
    let c2 = (0, tX.f)((0, eQ.f)(l2)), h2 = (0, io.P)((0, eZ.f)(l2)), d2 = (0, io.P)((0, eY.f)(l2)), u2 = (0, a.W)("gray.800", "gray.200"), f2 = (0, a.W)("white", "elevation.2");
    return (0, t.jsx)(k.f, { variant: "ghost", onClick: i6, minH: "auto", h: "auto", minW: "auto", w: "100%", p: 2, flex: 1, color: u2, textAlign: "start", whiteSpace: "normal", bg: e10 ? "blue.50" : f2, borderColor: e10 ? "blue.400" : "transparent", borderWidth: "2px", borderRadius: "md", alignItems: "flex-start", children: (0, t.jsxs)(_.f, { flex: 1, bg: c2, borderRadius: "md", spacing: 1, p: 3, py: 4, shadow: "sm", borderWidth: "1px", children: [(0, t.jsx)(P.f, { fontSize: "xl", fontWeight: r2, fontFamily: n2.id, css: h2, noOfLines: 1, children: n2.name }), (0, t.jsx)(P.f, { fontWeight: o2, fontFamily: s2.id, css: d2, fontSize: "md", children: s2.name })] }) });
  };
  var ic = e.i(426039);
  let ih = [{ heading: { font: "Inter", weight: 700, keywords: ["sans-serif", "bold"] }, body: { font: "Inter", weight: 400, keywords: ["sans-serif", "normal"] } }, { heading: { font: "DM Sans", weight: 600, keywords: ["semi-bold", "sans-serif"] }, body: { font: "DM Sans", weight: 400, keywords: ["normal", "sans-serif"] } }, { heading: { font: "Overpass", weight: 700, keywords: ["sans-serif", "bold"] }, body: { font: "Overpass", weight: 400, keywords: ["sans-serif", "normal"] } }, { heading: { font: "Barlow", weight: 600, keywords: ["narrow", "semi-bold", "sans-serif"] }, body: { font: "Barlow", weight: 400, keywords: ["sans-serif", "normal", "narrow"] } }, { heading: { font: "Nunito", weight: 600, keywords: ["semi-bold", "fun", "sans-serif", "rounded"] }, body: { font: "PT Sans", weight: 400, keywords: ["normal", "sans-serif"] } }, { heading: { font: "Lora", weight: 400, keywords: ["normal", "serif"] }, body: { font: "Source Sans 3", weight: 400, keywords: ["sans-serif", "normal"] } }, { heading: { font: "Instrument Sans", weight: 600, keywords: ["semi-bold", "sans-serif"] }, body: { font: "Instrument Sans", weight: 400, keywords: ["normal", "sans-serif"] } }, { heading: { font: "Roboto Slab", weight: 400, keywords: ["serif", "slab-serif", "normal"] }, body: { font: "Roboto", weight: 400, keywords: ["sans-serif", "normal"] } }, { heading: { font: "Barlow", weight: 700, keywords: ["narrow", "bold", "sans-serif"] }, body: { font: "Montserrat", weight: 400, keywords: ["sans-serif", "normal"] } }, { heading: { font: "Libre Baskerville", weight: 400, keywords: ["serif", "normal"] }, body: { font: "DM Sans", weight: 400, keywords: ["sans-serif", "normal"] } }, { heading: { font: "Montserrat", weight: 400, keywords: ["normal", "sans-serif"] }, body: { font: "Heebo", weight: 300, keywords: ["light", "sans-serif"] } }, { heading: { font: "Prompt", weight: 500, keywords: ["sans-serif", "bold"] }, body: { font: "Mukta", weight: 300, keywords: ["sans-serif", "light"] } }, { heading: { font: "Inconsolata", weight: 700, keywords: ["monospace", "serif", "bold"] }, body: { font: "Fira Sans", weight: 400, keywords: ["sans-serif", "normal"] } }, { heading: { font: "Fraunces", weight: 500, keywords: ["serif", "fun", "bold"] }, body: { font: "Epilogue", weight: 400, keywords: ["sans-serif", "normal"] } }, { heading: { font: "Gelasio", weight: 400, keywords: ["serif", "normal"] }, body: { font: "Lato", weight: 400, keywords: ["sans-serif", "normal"] } }, { heading: { font: "Raleway", weight: 400, keywords: ["sans-serif", "thin", "normal"] }, body: { font: "Roboto", weight: 400, keywords: ["sans-serif", "normal"] } }, { heading: { font: "Kanit", weight: 300, keywords: ["sans-serif", "thin", "normal"] }, body: { font: "Martel Sans", weight: 400, keywords: ["sans-serif", "normal"] } }, { heading: { font: "Corben", weight: 400, keywords: ["normal", "serif", "wide", "fun"] }, body: { font: "Nobile", weight: 400, keywords: ["sans-serif", "normal", "narrow"] } }, { heading: { font: "Crimson Pro", weight: 700, keywords: ["serif", "bold"] }, body: { font: "Open Sans", weight: 400, keywords: ["sans-serif", "normal"] } }, { heading: { font: "Poppins", weight: 300, keywords: ["sans-serif", "thin", "normal"] }, body: { font: "Roboto", weight: 300, keywords: ["thin", "sans-serif", "normal"] } }, { heading: { font: "Red Hat Text", weight: 400, keywords: ["normal", "sans-serif"] }, body: { font: "Roboto", weight: 300, keywords: ["thin", "sans-serif"] } }, { heading: { font: "Gelasio", weight: 400, keywords: ["serif", "normal"] }, body: { font: "Gelasio", weight: 400, keywords: ["normal", "serif"] } }, { heading: { font: "Bitter", weight: 500, keywords: ["slab-serif", "serif", "normal"] }, body: { font: "Open Sans", weight: 400, keywords: ["sans-serif", "normal"] } }, { heading: { font: "Syne", weight: 700, keywords: ["wide", "sans-serif", "fun", "bold"] }, body: { font: "Arimo", weight: 400, keywords: ["normal", "sans-serif"] } }, { heading: { font: "Roboto", weight: 500, keywords: ["sans-serif", "narrow", "semi-bold"] }, body: { font: "Roboto", weight: 400, keywords: ["sans-serif", "normal"] } }, { heading: { font: "Playfair Display", weight: 700, keywords: ["serif", "bold"] }, body: { font: "Open Sans", weight: 400, keywords: ["sans-serif", "normal"] } }, { heading: { font: "Quattrocento", weight: 400, keywords: ["thin", "serif", "normal"] }, body: { font: "Quattrocento", weight: 400, keywords: ["serif", "normal"] } }, { heading: { font: "Montserrat", weight: 700, keywords: ["wide", "bold", "sans-serif"] }, body: { font: "Source Sans 3", weight: 400, keywords: ["sans-serif", "normal"] } }, { heading: { font: "Kanit", weight: 400, keywords: ["sans-serif", "semi-bold", "normal"] }, body: { font: "Martel Sans", weight: 300, keywords: ["sans-serif", "normal"] } }, { heading: { font: "Lato", weight: 700, keywords: ["sans-serif", "semi-bold", "normal"] }, body: { font: "Lato", weight: 400, keywords: ["sans-serif", "normal"] } }, { heading: { font: "Fira Mono", weight: 500, keywords: ["narrow", "monospace", "semi-bold", "normal"] }, body: { font: "Fira Sans", weight: 400, keywords: ["sans-serif", "narrow", "normal"] } }, { heading: { font: "Alexandria", weight: 400, keywords: ["wide", "sans-serif", "normal"] }, body: { font: "Nobile", weight: 400, keywords: ["sans-serif", "normal"] } }, { heading: { font: "Dela Gothic One", weight: 400, keywords: ["wide", "bold", "extrabold", "sans-serif", "fun"] }, body: { font: "DM Sans", weight: 400, keywords: ["sans-serif", "wide", "normal"] } }, { heading: { font: "Unbounded", weight: 400, keywords: ["normal", "wide", "sans-serif", "fun"] }, body: { font: "Cabin", weight: 400, keywords: ["wide", "sans-serif"] } }, { heading: { font: "Tomorrow", weight: 600, keywords: ["fun", "bold", "sans-serif"] }, body: { font: "Tomorrow", weight: 400, keywords: ["fun", "normal", "sans-serif"] } }, { heading: { font: "Roboto Mono", weight: 500, keywords: ["monospace", "sans-serif", "semi-bold"] }, body: { font: "Roboto", weight: 400, keywords: ["sans-serif", "normal"] } }, { heading: { font: "Syne", weight: 700, keywords: ["fun", "semi-bold", "bold", "wide", "fun"] }, body: { font: "Overpass", weight: 300, keywords: ["normal", "thin", "sans-serif"] } }, { heading: { font: "Syne", weight: 800, keywords: ["fun", "wide", "extrabold", "bold", "sans-serif"] }, body: { font: "Syne", weight: 400, keywords: ["sans-serif", "normal", "wide"] } }, { heading: { font: "Spline Sans", weight: 700, keywords: ["narrow", "sans-serif", "semi-bold"] }, body: { font: "Barlow", weight: 400, keywords: ["narrow", "sans-serif", "normal"] } }, { heading: { font: "Anton", weight: 400, keywords: ["narrow", "sans-serif", "bold", "fun"] }, body: { font: "Fira Sans", weight: 400, keywords: ["narrow", "sans-serif", "normal"] } }, { heading: { font: "Unbounded", weight: 700, keywords: ["fun", "bold", "extrabold", "wide", "sans-serif"] }, body: { font: "Open Sans", weight: 400, keywords: ["sans-serif", "normal"] } }, { heading: { font: "Sora", weight: 500, keywords: ["serif", "semi-bold"] }, body: { font: "Noto Sans", weight: 400, keywords: ["sans-serif", "normal"] } }, { heading: { font: "Libre Baskerville", weight: 400, keywords: ["serif", "thin", "normal"] }, body: { font: "Open Sans", weight: 400, keywords: ["sans-serif", "normal"] } }, { heading: { font: "MuseoModerno", weight: 500, keywords: ["fun", "sans-serif", "semi-bold", "bold"] }, body: { font: "Source Sans 3", weight: 400, keywords: ["normal", "sans-serif"] } }, { heading: { font: "Merriweather", weight: 700, keywords: ["bold", "serif"] }, body: { font: "Open Sans", weight: 400, keywords: ["sans-serif", "normal"] } }, { heading: { font: "Alexandria", weight: 600, keywords: ["bold", "wide", "sans-serif"] }, body: { font: "Sora", weight: 300, keywords: ["sans-serif", "normal"] } }, { heading: { font: "Patrick Hand", weight: 400, keywords: ["fun", "handwriting", "normal"] }, body: { font: "Patrick Hand", weight: 400, keywords: ["fun", "handwriting", "normal"] } }, { heading: { font: "Prata", weight: 400, keywords: ["serif", "normal"] }, body: { font: "Raleway", weight: 400, keywords: ["sans-serif", "normal", "fun"] } }], id = (0, l.memo)(() => {
    let { globalFonts: e10 } = (0, p.l)({ fetchAllGoogleFonts: true });
    return e10.length ? (0, t.jsx)(t3, { defaultTab: (0, t.jsx)(ip, {}), customTab: (0, t.jsx)(ic.f, {}) }) : (0, t.jsx)(iu, {});
  });
  id.displayName = "FontsStep";
  let iu = (0, l.memo)(() => (0, t.jsxs)(_.f, { spacing: 4, children: [(0, t.jsxs)(D.f, { children: [(0, t.jsx)(is.f, { height: 7, flex: 1 }), (0, t.jsx)(is.f, { height: 7, flex: 1 })] }), (0, t.jsxs)(D.f, { children: [(0, t.jsx)(is.f, { height: 6, w: 12 }), (0, t.jsx)(is.f, { height: 6, w: 12 }), (0, t.jsx)(is.f, { height: 6, w: 12 })] }), (0, t.jsx)(tM.f, { mt: 2, templateColumns: tN, gap: 3, children: Array.from({ length: 4 }).map((e10, i6) => (0, t.jsx)(j.f, { px: 2, children: (0, t.jsx)(is.f, { mt: 3, flex: 1, height: 20 }) }, i6)) })] }));
  iu.displayName = "FontsConfigSkeleton";
  let ip = (0, l.memo)(() => {
    let { themeFontsMap: e10, fontsMap: i6 } = (0, p.l)({ fetchAllGoogleFonts: true }), n2 = (0, u.t)(), r2 = (0, u.g)(m.Gk), [s2, a2] = (0, l.useState)("all"), o2 = (0, l.useMemo)(() => ih.filter((e11) => "all" === s2 || null === s2 || e11.heading.keywords.includes(s2)), [s2]), c2 = (0, l.useMemo)(() => o2.flatMap((t10) => [e10[t10.heading.font], e10[t10.body.font]]).filter(Boolean), [o2, e10]), h2 = (0, l.useCallback)((e11) => {
      n2((0, m.yx)({ fontPair: e11, fontsMap: i6 }));
    }, [n2, i6]), d2 = (0, l.useMemo)(() => [{ key: "all", label: (0, t.jsx)(E.O, { id: "N40H-G" }) }, { key: "sans-serif", label: (0, t.jsx)(E.O, { id: "cW-T4V" }) }, { key: "serif", label: (0, t.jsx)(E.O, { id: "e5bnvv" }) }, { key: "monospace", label: (0, t.jsx)(E.O, { id: "qJC2VT" }) }, { key: "fun", label: (0, t.jsx)(E.O, { id: "rmN315" }) }, { key: "bold", label: (0, t.jsx)(E.O, { id: "KmydK6" }) }, { key: "thin", label: (0, t.jsx)(E.O, { id: "RGjFMI" }) }, { key: "wide", label: (0, t.jsx)(E.O, { id: "I5S9ZE" }) }], []);
    if (!r2) throw Error("Theme is undefined");
    return (0, t.jsxs)(_.f, { spacing: 6, children: [(0, t.jsx)(t$.b, { children: d2.map(({ key: e11, label: i9 }) => (0, t.jsx)(tG.E, { onClick: () => {
      a2(e11);
    }, colorScheme: s2 === e11 ? "trueblue" : "gray", cursor: "pointer", children: (0, t.jsx)(P.f, { children: i9 }) }, e11)) }), (0, t.jsx)(tM.f, { templateColumns: tN, gap: 3, children: o2.map((i9, n3) => {
      let s3 = r2.headingFont === i9.heading.font && r2.headingFontWeight === i9.heading.weight && r2.bodyFont === i9.body.font && r2.bodyFontWeight === i9.body.weight, a3 = e10[i9.heading.font], o3 = e10[i9.body.font];
      return a3 && o3 ? (0, t.jsx)(il, { isSelected: s3, onClick: () => h2(i9), heading: a3, headingWeight: i9.heading.weight, body: o3, bodyWeight: i9.body.weight, theme: r2 }, n3) : null;
    }) }), (0, t.jsx)(ia.A, { fonts: c2 })] });
  });
  ip.displayName = "FontsBuilderPicker";
  var ig = e.i(551047);
  let im = (0, l.memo)(() => (0, t.jsx)(_.f, { spacing: 6, alignItems: "center", children: (0, t.jsx)(x.f, { mx: "auto", children: (0, t.jsx)(ig.f, {}) }) }));
  im.displayName = "LogoStep";
  var iy = e.i(501013), ib = e.i(22064), iv = e.i(276137), ix = e.i(630619);
  let ik = { position: "absolute", width: "104%", height: "104%", top: "-2%", left: "-2%", backgroundRepeat: "no-repeat", backgroundPosition: "center", backgroundColor: "transparent", backgroundSize: "cover", transition: "all 0.1s ease-out" }, iw = ({ children: e10 }) => {
    let i6 = (0, l.useRef)(null), n2 = (0, l.useRef)(null), r2 = (0, l.useRef)(null), s2 = (0, a.W)("white", "elevation.2");
    return (0, l.useEffect)(() => {
      let e11 = i6.current, t10 = n2.current, s3 = r2.current;
      if (!e11 || !t10 || !s3) return;
      let a2 = Array.from(s3.children), o2 = a2.length, l2 = (i9) => {
        let n3 = i9.pageX, r3 = i9.pageY, s4 = e11.getBoundingClientRect(), l3 = e11.clientWidth || e11.offsetWidth || e11.scrollWidth, c3 = e11.clientHeight || e11.offsetHeight || e11.scrollHeight, h3 = 0.52 - (n3 - s4.left) / l3, d2 = 0.52 - (r3 - s4.top) / c3, u2 = r3 - s4.top - c3 / 2, f2 = n3 - s4.left - l3 / 2, p2 = `rotateX(${(u2 - d2) * 0.1}deg) rotateY(${(h3 - f2) * 0.07}deg)`, g2 = 180 * Math.atan2(u2, f2) / Math.PI - 90;
        g2 < 0 && (g2 += 360), e11.className.includes("over") && (p2 += " scale3d(1.07,1.07,1.07)"), e11.style.transform = p2, t10.style.background = `linear-gradient(${g2}deg, rgba(255,255,255,${(r3 - s4.top) / c3 * 0.4}) 0%,rgba(255,255,255,0) 80%)`, t10.style.transform = `translateX(${h3 * o2 - 0.1}px) translateY(${d2 * o2 - 0.1}px)`, a2.forEach((e12, t11) => {
          let i10 = o2 - t11;
          e12.style.transform = `translateX(${-(h3 * i10 * 15)}px) translateY(${-(d2 * i10 * 15)}px)`;
        });
      }, c2 = () => {
        e11.className += " over";
      }, h2 = () => {
        e11.className = e11.className.replace(" over", ""), e11.style.transform = "", t10.style.cssText = "", a2.forEach((e12) => e12.style.transform = "");
      };
      return e11.addEventListener("mousemove", l2), e11.addEventListener("mouseenter", c2), e11.addEventListener("mouseleave", h2), () => {
        e11.removeEventListener("mousemove", l2), e11.removeEventListener("mouseenter", c2), e11.removeEventListener("mouseleave", h2);
      };
    }), (0, t.jsx)(ix.f, { children: ({ width: a2, height: o2 }) => (0, t.jsxs)(j.f, { ref: i6, style: { perspective: "1600px", height: o2, width: a2, margin: "0 auto" }, borderRadius: "md", transitionProperty: "all", transitionDuration: "normal", transitionTimingFunction: "ease-out", sx: { "&:hover .threeDImage-shadow": { shadow: "0 45px 100px rgba(14, 21, 47, 0.4), 0 16px 40px rgba(14, 21, 47, 0.4)" } }, children: [(0, t.jsx)(j.f, { ref: r2, bg: s2, sx: { position: "relative", width: "100%", height: "100%", borderRadius: "5px", overflow: "hidden", transformStyle: "preserve-3d" }, children: Array.isArray(e10) ? e10.map((e11, i9) => (0, t.jsx)(x.f, { sx: ik, "data-layer": i9, pointerEvents: "none", children: e11 }, i9)) : (0, t.jsx)(x.f, { sx: ik, "data-layer": 0, pointerEvents: "none", children: e10 }) }), (0, t.jsx)(x.f, { sx: { position: "absolute", top: 0, left: 0, right: 0, bottom: 0, borderRadius: "5px", background: "linear-gradient(135deg, rgba(255, 255, 255, 0.25) 0%, rgba(255, 255, 255, 0) 60%)", pointerEvents: "none" }, ref: n2 }), (0, t.jsx)(x.f, { sx: { position: "absolute", top: "5%", left: "5%", width: "90%", height: "90%", transition: "all 0.2s ease-out", boxShadow: "0 8px 30px rgba(14, 21, 47, 0.6)", zIndex: -1 }, className: "threeDImage-shadow" })] }) });
  };
  var ij = e.i(731890);
  let iS = ({ title: e10, description: i6, children: n2 }) => {
    let r2 = (0, a.W)("gray.600", "gray.400");
    return (0, t.jsxs)(_.f, { w: "100%", alignItems: "flex-start", children: [(0, t.jsxs)(_.f, { spacing: 1, w: "100%", children: [(0, t.jsx)(P.f, { fontSize: "lg", fontWeight: "semibold", children: e10 }), (0, t.jsx)(P.f, { fontSize: "xs", color: r2, children: i6 })] }), n2] });
  }, iC = (0, l.memo)(() => {
    let { user: e10 } = (0, A.G)(), i6 = (0, u.g)(m.Gk) || ij.f, n2 = (0, tX.f)((0, eJ.u)(i6)), r2 = (0, u.g)(m.$K), s2 = (0, u.t)(), o2 = (0, l.useRef)(null), c2 = (0, a.W)("white", "elevation.2"), h2 = (0, a.W)("gray.800", "gray.200"), d2 = (0, l.useCallback)((e11) => {
      s2((0, m.o8)({ name: e11.target.value }));
    }, [s2]);
    (0, l.useEffect)(() => {
      o2.current && (o2.current.focus(), o2.current.select());
    }, []);
    let [f2, p2] = (0, l.useState)(false), { reward: g2 } = (0, iy.f)("rewardId", "confetti", { lifetime: 200, angle: 90, decay: 0.91, spread: 90, startVelocity: 45, elementCount: 50, elementSize: 10, colors: (0, eJ.E)(i6).map(tX.f) });
    (0, l.useEffect)(() => {
      let e11 = setTimeout(() => {
        p2(true);
      }, 400), t10 = setTimeout(() => {
        g2();
      }, 550);
      return () => {
        clearTimeout(t10), clearTimeout(e11);
      };
    }, []);
    let y2 = "260px";
    return (0, t.jsxs)(_.f, { spacing: 10, alignItems: "center", children: [(0, t.jsxs)(j.f, { pos: "relative", flex: 1, direction: "column", w: "100%", children: [(0, t.jsx)(j.f, { h: y2, align: "center", justify: "center", pos: "absolute", zIndex: 0, w: "100%", children: (0, t.jsx)(j.f, { w: 2, h: 2, id: "rewardId" }) }), (0, t.jsx)(x.f, { w: y2, h: y2, mx: "auto", bg: n2, borderRadius: "md", borderWidth: "1px", opacity: +!!f2, transform: `scale(${f2 ? 1 : 0.9})`, transitionProperty: "common", transitionDuration: "slow", transitionTimingFunction: "cubic-bezier(0.68,-0.55,0.27,1.55)", children: (0, t.jsx)(iw, { children: (0, t.jsxs)(x.f, { bg: n2, w: "100%", pos: "relative", p: 12, pb: 24, h: "100%", children: [(0, t.jsx)(iv.f, { theme: i6, transform: "scale(1.2)", position: "relative", bottom: "7", insetStart: "-3.5", w: "200px", boxShadow: "none" }), (0, t.jsxs)(_.f, { pos: "absolute", bottom: 0, insetStart: 5, bg: c2, w: "108%", mx: "-8%", p: "8%", borderTopWidth: "1px", color: h2, children: [(0, t.jsx)(P.f, { noOfLines: 1, children: r2 || (0, t.jsx)(E.O, { id: "rzKWuu" }) }), (0, t.jsx)(ib.f, { createdByYou: true, createdByName: e10?.displayName, createdByProfileImageUrl: e10?.profileImageUrl, timestampDescription: "Just now" })] })] }) }) })] }), (0, t.jsx)(x.f, { maxW: "100%", mx: "0 auto", w: "500px", children: (0, t.jsx)(iS, { title: (0, t.jsx)(E.O, { id: "HZ7fEu" }), children: (0, t.jsx)(eH.f, { mx: "auto", size: "lg", ref: o2, value: r2, onChange: d2, placeholder: K.X._({ id: "HZ7fEu" }) }) }) }), (0, t.jsx)(x.f, { maxW: "100%", mx: "0 auto", w: "500px", children: (0, t.jsx)(i_, {}) })] });
  });
  iC.displayName = "ThemeNameStep";
  let i_ = () => {
    let e10 = (0, eA.T)(), i6 = (0, l.useCallback)((t10) => {
      e10?.track(eE.o.THEME_RATED, { rating: t10, method: "builder" });
    }, [e10]), n2 = (0, l.useCallback)((t10, i9, n3) => {
      e10?.track(eE.o.THEME_FEEDBACK, { feedback: i9, tags: n3, rating: t10, method: "builder" });
    }, [e10]);
    return (0, t.jsx)(tt.q, { feedbackTags: iT, trackRating: i6, trackFeedback: n2 });
  }, iT = [{ key: "wrong-colors", label: (0, t.jsx)(E.O, { id: "6dn0qr" }) }, { key: "wrong-fonts", label: (0, t.jsx)(E.O, { id: "fe43sX" }) }, { key: "wrong-design", label: (0, t.jsx)(E.O, { id: "z3jUzS" }) }, { key: "missing-logo", label: (0, t.jsx)(E.O, { id: "4Z_w7-" }) }, { key: "other", label: (0, t.jsx)(E.O, { id: "aQyGJc" }) }], iO = { colors: t8, fonts: id, design: ir, logo: im, themeName: iC }, iI = ({ onContinueClick: e10 }) => (0, t.jsxs)(_.f, { spacing: "6", children: [(0, t.jsx)(S.f, { src: "https://cdn.gamma.app/zc87vhr30n8uf3n/39bd9e9e4ae347a39de0f1d27da20a52/original/Frame-1-32.png" }), (0, t.jsx)(P.f, { fontSize: "lg", children: (0, t.jsx)(E.O, { id: "oXq4Vi" }) }), (0, t.jsx)(w.f, { justifyContent: "center", children: (0, t.jsx)(k.f, { minW: "250px", variant: "solid", onClick: e10, rightIcon: (0, t.jsx)(O.f, { icon: T.t6 }), children: (0, t.jsx)(E.O, { id: "EsKTam" }) }) })] }), iE = ({ step: e10, setStep: i6 }) => {
    let n2 = (0, ej.f)(), r2 = (0, a.W)("gray.600", "gray.400");
    if ("intro" === e10) return (0, t.jsx)(iI, { onContinueClick: () => {
      i6("colors"), n2({ title: (0, t.jsx)(E.O, { id: "okvzsv" }), position: "top", status: "success", duration: 2e3, isClosable: true });
    } });
    let s2 = tL[e10], o2 = iO[e10];
    return (0, t.jsxs)(_.f, { spacing: 5, sx: { label: { fontSize: "sm" } }, children: [(0, t.jsx)(P.f, { textAlign: "center", size: "md", color: r2, children: s2.description }), (0, t.jsx)(x.f, { children: (0, t.jsx)(o2, {}) })] });
  };
  var iA = e.i(623184), iR = e.i(344233);
  let iD = ({ step: e10, setStep: i6 }) => {
    let n2 = Object.keys(tL).indexOf(e10), r2 = (0, a.W)("white", "elevation.2"), s2 = (0, a.W)("gray.600", "gray.400");
    return (0, t.jsx)(tE, { index: n2, w: "260px", minW: "0", gap: "0", size: "md", children: Object.entries(tL).map(([e11, { name: n3, icon: a2 }], o2) => (0, t.jsx)(I.f, { label: n3, children: (0, t.jsxs)(tb, { gap: "0", children: [(0, t.jsx)(tC, { as: k.f, variant: "ghost", shadow: "none", size: "sm", onClick: () => i6(e11), cursor: "pointer", borderWidth: "0px", bg: r2, sx: { "[data-status=incomplete] &": { color: s2 } }, children: (0, t.jsx)(tS, { complete: (0, t.jsx)(O.f, { icon: a2 }), incomplete: (0, t.jsx)(O.f, { icon: a2 }), active: (0, t.jsx)(O.f, { icon: a2 }) }) }), (0, t.jsx)(t_, { mx: "0 !important" })] }, o2) }, o2)) });
  }, iP = ({ step: e10, setStep: i6, onFinishClick: n2, errorMessage: r2, isThemeSaving: s2 }) => {
    let a2 = (0, l.useCallback)(() => {
      let t10 = Object.keys(tL).indexOf(e10) - 1;
      i6(Object.keys(tL)[t10]);
    }, [e10, i6]), o2 = (0, l.useCallback)(() => {
      let t10 = Object.keys(tL).indexOf(e10) + 1;
      i6(Object.keys(tL)[t10]);
    }, [e10, i6]), c2 = "colors" === e10, h2 = "themeName" === e10, d2 = "colors" !== e10, u2 = { base: void 0, lg: "130px" };
    return (0, t.jsxs)(_.f, { direction: "row", justifyContent: c2 ? "flex-end" : "space-between", alignItems: "center", position: "relative", w: "100%", children: [(0, t.jsx)(iA.A, { in: d2, children: (0, t.jsx)(iR.f, { variant: "outline", "aria-label": K.X._({ id: "CKyk7Q" }), icon: (0, t.jsx)(O.f, { icon: T.GZ }), onClick: a2, pointerEvents: d2 ? "auto" : "none" }) }), (0, t.jsx)(C.f, {}), (0, t.jsx)(iD, { step: e10, setStep: i6 }), (0, t.jsx)(C.f, {}), h2 ? (0, t.jsx)(I.f, { isDisabled: !r2, label: r2, shouldWrapChildren: true, children: (0, t.jsx)(k.f, { onClick: n2, variant: "solid", isLoading: s2, isDisabled: !!r2, rightIcon: (0, t.jsx)(O.f, { icon: T.Ld }), minW: u2, children: (0, t.jsx)(E.O, { id: "JmZ_-d" }) }) }) : (0, t.jsx)(k.f, { onClick: o2, variant: "solid", rightIcon: (0, t.jsx)(O.f, { icon: T.z1 }), minW: u2, children: (0, t.jsx)(E.O, { id: "xGVfLh" }) })] });
  }, iL = (0, l.memo)(({ onTabChange: e10, currentTab: i6 }) => (0, t.jsxs)(w.f, { p: 2, position: "absolute", top: "3", left: "50%", transform: "translateX(-50%)", zIndex: "sticky", bg: "white", color: "gray.800", size: "sm", variant: "ghost", borderRadius: "md", shadow: "md", children: [(0, t.jsx)(k.f, { borderRadius: "md", bg: "testerDoc" === i6 ? "trueblue.50" : "transparent", color: "testerDoc" === i6 ? "trueblue.500" : "gray.600", onClick: () => {
    e10("testerDoc");
  }, "data-testid": "preview-tab-tester-doc", children: (0, t.jsx)(E.O, { id: "ypSaiK" }) }), (0, t.jsx)(k.f, { borderRadius: "md", bg: "currentDoc" === i6 ? "trueblue.50" : "transparent", color: "currentDoc" === i6 ? "trueblue.500" : "gray.600", onClick: () => {
    e10("currentDoc");
  }, "data-testid": "preview-tab-current-doc", children: (0, t.jsx)(E.O, { id: "VJUm9p" }) })] }));
  iL.displayName = "PreviewTabSwitcher";
  let iN = () => {
    let e10 = (0, u.g)(m.Gk), i6 = (0, u.g)(m.Nf), n2 = (0, q.f)(), r2 = (0, l.useRef)(void 0), [s2, a2] = (0, l.useState)(i6 ? "currentDoc" : "testerDoc"), o2 = (0, l.useCallback)((e11) => {
      a2(e11), "currentDoc" === e11 ? i6 && r2.current?.commands.setContent(i6) : r2.current?.commands.setContent(eh(n2));
    }, [i6, n2]), c2 = (0, l.useCallback)((e11) => {
      r2.current = e11;
    }, []);
    return e10 ? (0, t.jsxs)(t.Fragment, { children: [i6 && (0, t.jsx)(iL, { onTabChange: o2, currentTab: s2 }), (0, t.jsx)(eg, { theme: e10, setEditor: c2, initialContent: "currentDoc" === s2 ? i6 : void 0 })] }) : (0, t.jsx)(t.Fragment, {});
  }, iM = ({ onComplete: e10, onExitClick: i6 }) => {
    let [n2, r2] = (0, l.useState)("colors"), s2 = (0, u.g)(m.$K), a2 = (0, u.g)(m.fB);
    ev("builder");
    let { persistTheme: o2, isThemeSaving: c2 } = (0, eb.f)({ onComplete: e10, flow: "builder" }), h2 = (0, l.useMemo)(() => s2 ? a2 ? (0, t.jsx)(E.O, { id: "0y5u1g" }) : void 0 : (0, t.jsx)(E.O, { id: "OL7UgX" }), [s2, a2]), d2 = (0, l.useCallback)(() => {
      s2 && o2();
    }, [s2, o2]), f2 = tL[n2];
    return (0, t.jsxs)(ey, { children: [(0, t.jsx)(N, { children: (0, t.jsxs)(t.Fragment, { children: [(0, t.jsxs)($, { children: [(0, t.jsx)(M, { children: "intro" === n2 ? (0, t.jsx)(E.O, { id: "pxh-PI" }) : (0, t.jsxs)(D.f, { justifyContent: "center", color: "blue.950", children: [(0, t.jsx)(O.f, { icon: f2.icon }), (0, t.jsx)(tP.f, { size: "md", fontWeight: "600", children: f2.name })] }) }), "colors" === n2 && (0, t.jsx)(G, { onClick: () => {
      i6 && i6();
    }, leftIcon: T.eI, children: (0, t.jsx)(E.O, { id: "ydzS9x" }) })] }), (0, t.jsx)(U, { children: (0, t.jsx)(iE, { step: n2, setStep: r2 }) }), "intro" !== n2 && (0, t.jsx)(z, { children: (0, t.jsx)(iP, { step: n2, setStep: r2, errorMessage: h2, isThemeSaving: c2, onFinishClick: d2 }) })] }) }), (0, t.jsx)(F, { children: (0, t.jsx)(iN, {}) })] });
  };
  var iG = e.i(575084), i$ = e.i(376610), iz = e.i(856901);
  e.i(144786);
  var iU = e.i(849187);
  let iF = () => {
    let e10, i6 = (0, iU.S)("themeImportAi"), n2 = (0, iU.S)("gammaStandardThemeAdmin"), { isGammaOrgUser: r2 } = (0, A.G)(), s2 = (e10 = { build: { label: (0, t.jsx)(E.O, { id: "abydST" }), description: (0, t.jsx)(E.O, { id: "n1Ux1f" }), imageComponent: (0, t.jsx)(j.f, { h: "100%", bg: "purple.200", w: "100%", align: "center", justify: "center", color: "purple.600", transitionProperty: "filter", transitionDuration: "normal", _groupHover: { filter: "brightness(1.1)" }, children: (0, t.jsx)(O.f, { icon: iG.mw, size: "5x" }) }) }, import: { label: (0, t.jsx)(E.O, { id: "F6aY4g" }), description: (0, t.jsx)(E.O, { id: "Fhvfkb" }), imageComponent: (0, t.jsx)(j.f, { h: "100%", bg: i6 ? "teal.200" : "gray.200", w: "100%", align: "center", justify: "center", color: i6 ? "teal.600" : "gray.600", transitionProperty: "filter", transitionDuration: "normal", _groupHover: { filter: "brightness(1.1)" }, children: (0, t.jsx)(O.f, { icon: iG.$Q, size: "5x" }) }), isComingSoon: !i6, isBeta: true } }, r2 && n2 && (e10.json = { label: (0, t.jsx)(E.O, { id: "ghoIjl" }), description: (0, t.jsx)(E.O, { id: "b1SCcc" }), imageComponent: (0, t.jsx)(j.f, { h: "100%", bg: "yellow.100", w: "100%", align: "center", justify: "center", color: "yellow.600", transitionProperty: "filter", transitionDuration: "normal", _groupHover: { filter: "brightness(1.1)" }, children: (0, t.jsx)(O.f, { icon: iG.Zh, size: "5x" }) }), isForGammaOnly: true }), e10), o2 = (0, a.W)("titanium.50", "elevation.1"), l2 = (0, a.W)("gray.600", "gray.400"), c2 = (0, a.W)("gray.900", "gray.100");
    return (0, t.jsx)(x.f, { pt: "5vh", minH: "100vh", bg: o2, children: (0, t.jsx)(R.f, { maxW: "3xl", children: (0, t.jsxs)(_.f, { spacing: "8", children: [(0, t.jsx)(tP.f, { as: "h1", fontWeight: "600", size: "2xl", textAlign: "center", letterSpacing: "tight", children: (0, t.jsx)(E.O, { id: "FiwgR9" }) }), (0, t.jsx)(_.f, { direction: "row", justify: "center", align: "center", alignItems: "stretch", spacing: "4", children: Object.entries(s2).map(([e11, i9]) => (0, t.jsxs)(x.f, { position: "relative", children: [i9.isForGammaOnly && (0, t.jsx)(I.f, { label: "Employee only", placement: "top", children: (0, t.jsx)(x.f, { position: "absolute", top: "2", insetEnd: "2", zIndex: "1", boxSize: "5", color: "yellow.600", children: (0, t.jsx)(iz.f, {}) }) }), (0, t.jsx)(i$.f, { "data-testid": `splash-go-to-${e11}`, label: i9.label, description: i9.description, imageUrl: i9.thumbnail, imageComponent: i9.imageComponent, isBeta: i9.isBeta, onClick: () => {
      g.f.emit("setThemeConfigurationView", { view: e11 });
    }, ctaIcon: (0, t.jsx)(O.f, { icon: T.t6 }), ctaLabel: (0, t.jsx)(E.O, { id: "xGVfLh" }) })] }, e11)) }), (0, t.jsx)(P.f, { textAlign: "center", color: l2, children: (0, t.jsx)(E.O, { id: "ekvthG", components: { 0: (0, t.jsx)(k.f, { "data-testid": "splash-go-to-editor", fontWeight: "600", variant: "link", color: c2, textDecoration: "underline", onClick: () => {
      g.f.emit("setThemeConfigurationView", { view: "editor" });
    } }) } }) })] }) }) });
  };
  var iX = e.i(203828), iW = e.i(740396), iH = e.i(531768), iB = e.i(131320), iq = e.i(65589), iK = e.i(953611), iV = e.i(579650), iJ = e.i(169802), iY = e.i(194700), iQ = e.i(82050), iZ = e.i(549158), i0 = e.i(176130);
  let i1 = ({ value: e10, onSave: i6 }) => {
    let n2 = (0, a.W)("gray.700", "gray.300"), r2 = (0, a.W)("gray.50", "elevation.1"), s2 = (0, a.W)("gray.200", "elevation.4");
    return (0, t.jsxs)(eX.K, { isInvalid: 0 === e10.length, children: [(0, t.jsx)(iB.f, { defaultValue: e10, placeholder: (0, y.p)(), onSubmit: i6, submitOnBlur: true, color: n2, isPreviewFocusable: true, fontSize: "xl", fontWeight: "500", children: (0, t.jsxs)(D.f, { spacing: "2", minHeight: 10, minW: "10", children: [(0, t.jsx)(iK.f, { px: "1", bg: r2, w: "100%", "data-testid": "custom-theme-name-preview", _hover: { bg: s2 } }), (0, t.jsx)(iq.f, { px: "1", "data-testid": "custom-theme-name-input" }), (0, t.jsx)(i2, {})] }) }), (0, t.jsx)(iV.f, { fontWeight: "500", pb: 2, children: (0, t.jsx)(E.O, { id: "iwj88Q" }) })] });
  }, i2 = () => {
    let { isEditing: e10, getSubmitButtonProps: i6, getCancelButtonProps: n2, getEditButtonProps: r2 } = (function() {
      let { isEditing: e11, getEditButtonProps: t10, getCancelButtonProps: i9, getSubmitButtonProps: n3 } = (0, iY.v)();
      return { isEditing: e11, getEditButtonProps: t10, getCancelButtonProps: i9, getSubmitButtonProps: n3 };
    })();
    return e10 ? (0, t.jsxs)(w.f, { justifyContent: "center", size: "sm", spacing: 0, children: [(0, t.jsx)(I.f, { label: (0, t.jsx)(E.O, { id: "dEgA5A" }), placement: "top", children: (0, t.jsx)(iR.f, { size: "md", colorScheme: "red", variant: "ghost", "aria-label": K.X._({ id: "dEgA5A" }), icon: (0, t.jsx)(O.f, { icon: iG.j7 }), ...n2() }) }), (0, t.jsx)(I.f, { label: (0, t.jsx)(E.O, { id: "fNzdjk" }), placement: "top", children: (0, t.jsx)(iR.f, { size: "md", colorScheme: "green", variant: "ghost", "aria-label": K.X._({ id: "fNzdjk" }), icon: (0, t.jsx)(O.f, { icon: iG.Le }), ...i6(), "data-testid": "save-theme-name-button" }) })] }) : (0, t.jsx)(j.f, { justifyContent: "center", children: (0, t.jsx)(I.f, { label: (0, t.jsx)(E.O, { id: "-MxT3Q" }), placement: "top", children: (0, t.jsx)(x.f, { children: (0, t.jsx)(iR.f, { size: "md", variant: "ghost", colorScheme: "alpha", "aria-label": K.X._({ id: "-MxT3Q" }), icon: (0, t.jsx)(O.f, { icon: iG.cl }), ...r2(), ref: null }) }) }) });
  }, i5 = ({ readOnly: e10 }) => {
    let i6 = (0, u.g)(m.TT), [n2, r2] = (0, l.useState)(), s2 = (0, u.t)(), o2 = (0, u.g)(m.$K), c2 = (0, a.W)("gray.600", "gray.400"), h2 = (0, u.g)(iQ.Q), d2 = (0, u.g)(iQ.o), { data: f2, loading: p2 } = (0, eN.jY)({ variables: { id: i6 }, skip: !i6 || "new" === i6 || (0, iZ.l)(i6) }), g2 = (0, i0.J)(h2?.title);
    (0, l.useEffect)(() => {
      !p2 && f2 && f2.theme && r2(f2.theme);
    }, [p2, f2, r2]);
    let b2 = (0, l.useCallback)((e11) => {
      let t10 = e11 || (0, y.p)();
      s2((0, m.o8)({ name: t10 }));
    }, [s2]), v2 = n2?.createdBy?.displayName;
    return (0, t.jsxs)(_.f, { spacing: 2, children: [e10 ? (0, t.jsx)(D.f, { spacing: "2", align: "center", children: (0, t.jsx)(P.f, { fontSize: "xl", fontWeight: "500", px: "1", children: o2 || (0, y.p)() }) }) : (0, t.jsx)(i1, { value: o2 || (0, y.p)(), onSave: b2 }), p2 ? (0, t.jsx)(iJ.f, { noOfLines: 1, fontSize: "sm", maxW: "300px" }) : (0, t.jsxs)(P.f, { color: c2, fontSize: "sm", fontWeight: "normal", letterSpacing: "normal", children: [v2 && (0, t.jsx)(E.O, { id: "qYLNKP", values: { creatorName: v2 } }), " ", n2?.docCount && n2?.docCount === 1 && n2?.id === d2?.theme.id ? (0, t.jsx)(E.O, { id: "On-kRG", values: { docTitle: g2, GAMMA_ARTIFACT_PROPER_NOUN: V.rS }, components: { 0: (0, t.jsx)("strong", {}) } }) : (0, t.jsx)(t.Fragment, { children: (0, t.jsx)(E.O, { id: "eVRfvp", values: { 0: n2?.docCount || 0, GAMMA_ARTIFACT_PROPER_NOUN: V.rS, GAMMA_ARTIFACT_PROPER_NOUN_PLURAL: V.H0 }, components: { 0: (0, t.jsx)("strong", {}), 1: (0, t.jsx)("strong", {}) } }) })] }), e10 && (0, t.jsxs)(eU.f, { status: "info", children: [(0, t.jsx)(iH.f, {}), (0, t.jsx)(E.O, { id: "Gr5e0J" })] })] });
  }, i3 = ({ initialTab: e10, readOnly: i6 }) => {
    let n2 = (0, a.W)("gray.200", "gray.600");
    return (0, t.jsx)(j.f, { direction: "row", h: "100%", maxH: "100%", overflow: "auto", w: "100%", sx: { label: { fontSize: "sm" } }, children: (0, t.jsx)(j.f, { direction: "column", w: "100%", borderInlineStart: "1px solid", borderColor: n2, position: "relative", children: (0, t.jsxs)(j.f, { flex: "1", position: "relative", h: "100%", flexDirection: "column", children: [(0, t.jsx)(j.f, { p: { base: 3, md: 5 }, alignItems: "stretch", flexDirection: "column", children: (0, t.jsx)(i5, { readOnly: i6 }) }), (0, t.jsx)(ew.f, {}), (0, t.jsx)(j.f, { w: "100%", overflowY: "hidden", h: "100%", children: (0, t.jsx)(iW.a, { initialTab: e10, readOnly: i6 }) })] }) }) });
  }, i4 = ({ onClose: e10, onSave: i6, isThemeSaving: n2 }) => {
    let r2 = (0, u.g)(m.fB);
    return (0, t.jsx)(z, { children: (0, t.jsx)(j.f, { justifyContent: "flex-end", w: "100%", "data-theme-editor-footer": true, children: (0, t.jsxs)(w.f, { children: [(0, t.jsx)(k.f, { variant: "plain", onClick: e10, children: (0, t.jsx)(E.O, { id: "dEgA5A" }) }), (0, t.jsx)(I.f, { isDisabled: !r2, label: (0, t.jsx)(E.O, { id: "yz1qqg" }), children: (0, t.jsx)(x.f, { display: "inline-flex", children: (0, t.jsx)(k.f, { variant: "solid", isLoading: n2, isDisabled: r2, onClick: i6, "data-testid": "custom-theme-save", children: (0, t.jsx)(E.O, { id: "EsJdRp" }) }) }) })] }) }) });
  };
  (0, l.memo)(({ onTabChange: e10, currentTab: i6 }) => (0, t.jsxs)(w.f, { p: 2, position: "absolute", top: "3", insetInlineStart: "50%", transform: "translateX(-50%)", zIndex: "sticky", bg: "white", color: "gray.800", size: "sm", variant: "ghost", borderRadius: "md", boxShadow: "md", children: [(0, t.jsx)(k.f, { borderRadius: "md", bg: "testerDoc" === i6 ? "trueblue.50" : "transparent", color: "testerDoc" === i6 ? "trueblue.500" : "gray.600", onClick: () => {
    e10("testerDoc");
  }, "data-testid": "preview-tab-tester-doc", children: (0, t.jsx)(E.O, { id: "ypSaiK" }) }), (0, t.jsx)(k.f, { borderRadius: "md", bg: "currentDoc" === i6 ? "trueblue.50" : "transparent", color: "currentDoc" === i6 ? "trueblue.500" : "gray.600", onClick: () => {
    e10("currentDoc");
  }, "data-testid": "preview-tab-current-doc", children: (0, t.jsx)(E.O, { id: "VJUm9p" }) })] })).displayName = "PreviewTabSwitcher";
  let i8 = ({ onClose: e10, onComplete: i6, initialTab: n2, readOnly: r2 }) => {
    let s2 = (0, u.g)(m.Gk);
    ev("editor");
    let a2 = (0, iX.useRouter)(), o2 = a2?.query?.editOriginal === "true", { persistTheme: c2, isThemeSaving: h2 } = (0, eb.f)({ onComplete: i6, flow: "editor", editOriginal: o2 }), d2 = (0, l.useCallback)(() => {
      c2();
    }, [c2]);
    return s2 ? (0, t.jsxs)(ey, { children: [(0, t.jsx)(N, { children: (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(i3, { initialTab: n2, readOnly: r2 }), !r2 && (0, t.jsx)(i4, { onClose: e10, onSave: d2, isThemeSaving: h2 })] }) }), (0, t.jsx)(F, { children: (0, t.jsx)(iN, {}) })] }) : (0, t.jsx)(t.Fragment, {});
  }, i7 = (0, l.memo)(({ view: e10, onMaybeClose: i6, onClose: s2, onThemeCreated: o2, readOnly: l2 }) => {
    let c2 = (0, a.W)("gray.50", "elevation.3"), h2 = (0, a.W)("gray.800", "gray.100");
    return (0, t.jsxs)(r.f, { h: "calc(100% - 24px)", minH: "calc(100% - 24px)", flex: 1, overflow: "hidden", mt: "24px", color: h2, children: [(0, t.jsx)(n.f, { top: "3", insetEnd: "3", position: "absolute", zIndex: "100", bg: c2 }), "splash" === e10 && (0, t.jsx)(iF, {}), "import" === e10 && (0, t.jsx)(tD, {}), "build" === e10 && (0, t.jsx)(iM, { onComplete: o2, onExitClick: () => i6({ exitType: "themeBuilderExit" }) }), "editor" === e10 && (0, t.jsx)(i8, { onClose: s2, onComplete: o2, readOnly: l2 }), "json" === e10 && (0, t.jsx)(i8, { onClose: s2, onComplete: o2, initialTab: "json", readOnly: l2 })] });
  });
  i7.displayName = "ThemeConfigurationModalContent", e.s(["f", 0, ({ onThemeCreated: e10, getCollaborativeEditorInstance: n2 }) => {
    let r2 = (0, u.t)(), { isOpen: a2, onOpen: x2, onClose: k2 } = (0, h.f)({ id: "unsaved-changes" }), { isUpsellModalOpen: w2 } = (0, d.l)(), j2 = (0, l.useRef)(null);
    (0, p.l)();
    let S2 = (0, p.j)(), [C2, _2] = (0, l.useState)(false), [T2, O2] = (0, l.useState)("splash"), [I2, E2] = (0, l.useState)(false), A2 = (0, l.useCallback)(() => {
      O2("splash"), E2(false), r2((0, m.Uk)()), _2(false), k2();
    }, [r2, k2]), R2 = (0, l.useCallback)(() => {
      k2(), "themeBuilderExit" === j2.current ? (r2((0, m.Uk)()), g.f.emit("setThemeConfigurationView", { view: "splash" })) : A2();
    }, [A2, k2, r2]), D2 = (0, l.useCallback)(({ exitType: e11 }) => {
      j2.current = e11;
      let t10 = (0, u.R)().getState();
      I2 || "splash" === T2 ? A2() : "import" === T2 ? (0, v.I)(t10) ? x2() : A2() : (0, m.io)(t10) ? x2() : A2();
    }, [A2, x2, I2, T2]), P2 = (0, l.useCallback)((e11) => {
      if (_2(true), E2(!!e11.readOnly), r2((0, m.e9)()), e11.baseTheme) {
        let t10 = e11.baseTheme;
        e11.isNewFork && (t10 = { ...e11.baseTheme, id: "new", name: (0, y.p)() }), r2((0, m.xa)({ baseTheme: t10 })), r2((0, m.Hc)({ originalTheme: t10 }));
      }
      e11.sourceThemeInfo && r2((0, m.Cj)({ sourceThemeInfo: e11.sourceThemeInfo })), n2?.() && r2((0, m.YL)({ json: n2()?.getJSON() })), O2(e11.view || "splash");
    }, [r2, n2]);
    return ((0, l.useEffect)(() => {
      let e11 = g.f.on("openThemeConfiguration", (e12) => {
        P2(e12);
      }), t10 = g.f.on("closeThemeConfiguration", () => {
        _2(false), r2((0, m.Uk)());
      }), i6 = g.f.on("setThemeConfigurationView", ({ view: e12 }) => {
        n2?.() && r2((0, m.YL)({ json: n2()?.getJSON() })), "splash" === e12 && r2((0, m.e9)()), O2(e12);
      });
      return () => {
        e11(), t10(), i6();
      };
    }, [r2, P2, n2]), (0, l.useEffect)(() => {
      "true" === (0, b.X)().openThemeEditor && (S2 && P2({ view: "editor" }), (0, c.K)({ query: { ...(0, b.X)(), openThemeEditor: void 0 }, emitChange: false }));
    }, [P2, S2]), C2) ? (0, t.jsxs)(o.f, { isDark: false, children: [(0, t.jsxs)(i.n, { returnFocusOnClose: false, isOpen: C2, trapFocus: false, size: "full", onClose: () => D2({ exitType: "genericExit" }), motionPreset: "slideInBottom", blockScrollOnMount: !w2, children: [(0, t.jsx)(s.f, {}), (0, t.jsx)(i7, { view: T2, onMaybeClose: D2, onClose: A2, onThemeCreated: e10, readOnly: I2 })] }), (0, t.jsx)(f.f, { isOpen: a2, onClose: k2, onConfirm: R2 })] }) : (0, t.jsx)(t.Fragment, {});
  }], 932178);
}, 39015, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(969641), n = e.i(335799), r = e.i(775493), s = e.i(704077), a = e.i(112010), o = e.i(588183), l = e.i(75495), c = e.i(575329), h = e.i(751827), d = e.i(887527), u = e.i(358280);
  e.s(["f", 0, ({ isOpen: e2, onClose: f, onConfirm: p, message: g, confirmLabel: m }) => (0, t.jsxs)(r.n, { isOpen: e2, onClose: f, children: [(0, t.jsx)(h.f, {}), (0, t.jsxs)(o.f, { children: [(0, t.jsx)(c.f, { children: (0, t.jsx)(u.O, { id: "sCTlv5" }) }), (0, t.jsx)(a.f, {}), (0, t.jsx)(s.f, { children: (0, t.jsx)(d.f, { children: g ?? (0, t.jsx)(u.O, { id: "nvyKWT" }) }) }), (0, t.jsx)(l.f, { children: (0, t.jsxs)(n.f, { flexWrap: "wrap", gap: "3", justifyContent: "flex-end", spacing: "0", children: [(0, t.jsx)(i.f, { variant: "ghost", onClick: f, children: (0, t.jsx)(u.O, { id: "4OjqAQ" }) }), (0, t.jsx)(i.f, { variant: "hazardous", onClick: p, children: m ?? (0, t.jsx)(u.O, { id: "a7JgI7" }) })] }) })] })] })]);
}, 259632, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(555145), n = e.i(156518), r = e.i(887527), s = e.i(524473), a = e.i(541075);
  e.i(828525);
  var o = e.i(896620), l = e.i(358280);
  e.s(["f", 0, ({ tooltip: e2 }) => (0, t.jsx)(o.f, { label: e2, placement: "top", children: (0, t.jsx)(n.E, { size: "sm", borderRadius: "full", colorScheme: "gray", flexShrink: 0, children: (0, t.jsxs)(i.f, { as: "span", spacing: 1, children: [(0, t.jsx)(a.f, { icon: s.HC }), (0, t.jsx)(r.f, { as: "span", children: (0, t.jsx)(l.O, { id: "U3pytU" }) })] }) }) })]);
}]);
