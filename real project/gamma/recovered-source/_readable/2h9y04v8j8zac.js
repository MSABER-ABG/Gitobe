;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "00a36531-9577-cd60-b6fb-0a302dc9885f");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 257828, 522479, (e) => {
  "use strict";
  var t = e.i(189280);
  e.i(868681);
  var i = e.i(5578), r = e.i(524669), n = e.i(76810), o = e.i(943772), a = e.i(927371), s = e.i(915301), u = e.i(625945), c = e.i(556034), d = e.i(698377), l = e.i(850438), p = e.i(533879), f = e.i(686384), m = e.i(356776), h = e.i(126452);
  function I(e2, i2, n2, o2) {
    var a2 = i2.data, u2 = (0, t.z)(i2, ["data"]), c2 = n2.data, d2 = (0, t.z)(n2, ["data"]);
    return (0, r.U)(u2, d2) && (function e3(t2, i3, n3, o3) {
      if (i3 === n3) return true;
      var a3 = /* @__PURE__ */ new Set();
      return t2.selections.every(function(t3) {
        if (a3.has(t3) || (a3.add(t3), !(0, h.o)(t3, o3.variables) || y(t3))) return true;
        if ((0, m.C)(t3)) {
          var s2 = (0, m.B)(t3), u3 = i3 && i3[s2], c3 = n3 && n3[s2], d3 = t3.selectionSet;
          if (!d3) return (0, r.U)(u3, c3);
          var l2 = Array.isArray(u3), p2 = Array.isArray(c3);
          if (l2 !== p2) return false;
          if (l2 && p2) {
            var I2 = u3.length;
            if (c3.length !== I2) return false;
            for (var $2 = 0; $2 < I2; ++$2) if (!e3(d3, u3[$2], c3[$2], o3)) return false;
            return true;
          }
          return e3(d3, u3, c3, o3);
        }
        var g2 = (0, f.I)(t3, o3.fragmentMap);
        if (g2) return !!y(g2) || e3(g2.selectionSet, i3, n3, o3);
      });
    })((0, s.j)(e2).selectionSet, a2, c2, { fragmentMap: (0, f.a)((0, s.x)(e2)), variables: o2 });
  }
  function y(e2) {
    return !!e2.directives && e2.directives.some($);
  }
  function $(e2) {
    return "nonreactive" === e2.name.value;
  }
  e.s(["f", 0, I], 522479), e.i(606775);
  var g = e.i(898173), v = e.i(369547), k = Object.assign, b = Object.hasOwnProperty, w = (function(e2) {
    function u2(i2) {
      var r2 = i2.queryManager, n2 = i2.queryInfo, o2 = i2.options, a2 = this, c2 = u2.inactiveOnCreation.getValue();
      (a2 = e2.call(this, function(e3) {
        a2._getOrCreateQuery();
        try {
          var t2 = e3._subscription._observer;
          t2 && !t2.error && (t2.error = D);
        } catch (e4) {
        }
        var i3 = !a2.observers.size;
        a2.observers.add(e3);
        var r3 = a2.last;
        return r3 && r3.error ? e3.error && e3.error(r3.error) : r3 && r3.result && e3.next && e3.next(a2.maskResult(r3.result)), i3 && a2.reobserve().catch(function() {
        }), function() {
          a2.observers.delete(e3) && !a2.observers.size && a2.tearDownQuery();
        };
      }) || this).observers = /* @__PURE__ */ new Set(), a2.subscriptions = /* @__PURE__ */ new Set(), a2.dirty = false, a2._getOrCreateQuery = function() {
        return c2 && (r2.queries.set(a2.queryId, n2), c2 = false), a2.queryManager.getOrCreateQuery(a2.queryId);
      }, a2.queryInfo = n2, a2.queryManager = r2, a2.waitForOwnResult = S(o2.fetchPolicy), a2.isTornDown = false, a2.subscribeToMore = a2.subscribeToMore.bind(a2), a2.maskResult = a2.maskResult.bind(a2);
      var d2 = r2.defaultOptions.watchQuery, l2 = (void 0 === d2 ? {} : d2).fetchPolicy, p2 = void 0 === l2 ? "cache-first" : l2, f2 = o2.fetchPolicy, m2 = void 0 === f2 ? p2 : f2, h2 = o2.initialFetchPolicy, I2 = void 0 === h2 ? "standby" === m2 ? p2 : m2 : h2;
      a2.options = (0, t.u)((0, t.u)({}, o2), { initialFetchPolicy: I2, fetchPolicy: m2 }), a2.queryId = n2.queryId || r2.generateQueryId();
      var y2 = (0, s.L)(a2.query);
      return a2.queryName = y2 && y2.name && y2.name.value, a2;
    }
    return (0, t.w)(u2, e2), Object.defineProperty(u2.prototype, "query", { get: function() {
      return this.lastQuery || this.options.query;
    }, enumerable: false, configurable: true }), Object.defineProperty(u2.prototype, "variables", { get: function() {
      return this.options.variables;
    }, enumerable: false, configurable: true }), u2.prototype.result = function() {
      var e3 = this;
      return false !== globalThis.__DEV__ && (0, v.J)("observableQuery.result", function() {
        false !== globalThis.__DEV__ && i.k.warn(23);
      }), new Promise(function(t2, i2) {
        var r2 = { next: function(i3) {
          t2(i3), e3.observers.delete(r2), e3.observers.size || e3.queryManager.removeQuery(e3.queryId), setTimeout(function() {
            n2.unsubscribe();
          }, 0);
        }, error: i2 }, n2 = e3.subscribe(r2);
      });
    }, u2.prototype.resetDiff = function() {
      this.queryInfo.resetDiff();
    }, u2.prototype.getCurrentFullResult = function(e3) {
      var i2 = this;
      void 0 === e3 && (e3 = true);
      var o2 = (0, v.K)("getLastResult", function() {
        return i2.getLastResult(true);
      }), a2 = this.queryInfo.networkStatus || o2 && o2.networkStatus || n.L.ready, s2 = (0, t.u)((0, t.u)({}, o2), { loading: (0, n.j)(a2), networkStatus: a2 }), u3 = this.options.fetchPolicy, c2 = void 0 === u3 ? "cache-first" : u3;
      if (S(c2) || this.queryManager.getDocumentInfo(this.query).hasForcedResolvers) ;
      else if (this.waitForOwnResult) this.queryInfo.updateWatch();
      else {
        var d2 = this.queryInfo.getDiff();
        (d2.complete || this.options.returnPartialData) && (s2.data = d2.result), (0, r.R)(s2.data, {}) && (s2.data = void 0), d2.complete ? (delete s2.partial, d2.complete && s2.networkStatus === n.L.loading && ("cache-first" === c2 || "cache-only" === c2) && (s2.networkStatus = n.L.ready, s2.loading = false)) : s2.partial = true, s2.networkStatus === n.L.ready && (s2.error || s2.errors) && (s2.networkStatus = n.L.error), false === globalThis.__DEV__ || d2.complete || this.options.partialRefetch || s2.loading || s2.data || s2.error || T(d2.missing);
      }
      return e3 && this.updateLastResult(s2), s2;
    }, u2.prototype.getCurrentResult = function(e3) {
      return void 0 === e3 && (e3 = true), this.maskResult(this.getCurrentFullResult(e3));
    }, u2.prototype.isDifferentFromLastResult = function(e3, t2) {
      if (!this.last) return true;
      var i2 = this.queryManager.getDocumentInfo(this.query), n2 = this.queryManager.dataMasking, o2 = n2 ? i2.nonReactiveQuery : this.query;
      return (n2 || i2.hasNonreactiveDirective ? !I(o2, this.last.result, e3, this.variables) : !(0, r.R)(this.last.result, e3)) || t2 && !(0, r.R)(this.last.variables, t2);
    }, u2.prototype.getLast = function(e3, t2) {
      var i2 = this.last;
      if (i2 && i2[e3] && (!t2 || (0, r.R)(i2.variables, this.variables))) return i2[e3];
    }, u2.prototype.getLastResult = function(e3) {
      return false !== globalThis.__DEV__ && (0, v.J)("getLastResult", function() {
        false !== globalThis.__DEV__ && i.k.warn(24);
      }), this.getLast("result", e3);
    }, u2.prototype.getLastError = function(e3) {
      return false !== globalThis.__DEV__ && (0, v.J)("getLastError", function() {
        false !== globalThis.__DEV__ && i.k.warn(25);
      }), this.getLast("error", e3);
    }, u2.prototype.resetLastResults = function() {
      false !== globalThis.__DEV__ && (0, v.J)("resetLastResults", function() {
        false !== globalThis.__DEV__ && i.k.warn(26);
      }), delete this.last, this.isTornDown = false;
    }, u2.prototype.resetQueryStoreErrors = function() {
      false !== globalThis.__DEV__ && false !== globalThis.__DEV__ && i.k.warn(27), this.queryManager.resetErrors(this.queryId);
    }, u2.prototype.refetch = function(e3) {
      var o2, a2 = { pollInterval: 0 };
      if ("no-cache" === this.options.fetchPolicy ? a2.fetchPolicy = "no-cache" : a2.fetchPolicy = "network-only", false !== globalThis.__DEV__ && e3 && b.call(e3, "variables")) {
        var u3 = (0, s.N)(this.query), c2 = u3.variableDefinitions;
        c2 && c2.some(function(e4) {
          return "variables" === e4.variable.name.value;
        }) || false === globalThis.__DEV__ || i.k.warn(28, e3, (null == (o2 = u3.name) ? void 0 : o2.value) || u3);
      }
      return e3 && !(0, r.R)(this.options.variables, e3) && (a2.variables = this.options.variables = (0, t.u)((0, t.u)({}, this.options.variables), e3)), this.queryInfo.resetLastWrite(), this.reobserve(a2, n.L.refetch);
    }, u2.prototype.fetchMore = function(e3) {
      var r2 = this, o2 = (0, t.u)((0, t.u)({}, e3.query ? e3 : (0, t.u)((0, t.u)((0, t.u)((0, t.u)({}, this.options), { query: this.options.query }), e3), { variables: (0, t.u)((0, t.u)({}, this.options.variables), e3.variables) })), { fetchPolicy: "no-cache" });
      o2.query = this.transformDocument(o2.query);
      var a2 = this.queryManager.generateQueryId();
      this.lastQuery = e3.query ? this.transformDocument(this.options.query) : o2.query;
      var s2 = this.queryInfo, u3 = s2.networkStatus;
      s2.networkStatus = n.L.fetchMore, o2.notifyOnNetworkStatusChange && this.observe();
      var c2 = /* @__PURE__ */ new Set(), d2 = null == e3 ? void 0 : e3.updateQuery, l2 = "no-cache" !== this.options.fetchPolicy;
      return l2 || (0, i.k)(d2, 29), this.queryManager.fetchQuery(a2, o2, n.L.fetchMore).then(function(i2) {
        if (r2.queryManager.removeQuery(a2), s2.networkStatus === n.L.fetchMore && (s2.networkStatus = u3), l2) r2.queryManager.cache.batch({ update: function(t2) {
          var n2 = e3.updateQuery;
          n2 ? t2.updateQuery({ query: r2.query, variables: r2.variables, returnPartialData: true, optimistic: false }, function(e4) {
            return n2(e4, { fetchMoreResult: i2.data, variables: o2.variables });
          }) : t2.writeQuery({ query: o2.query, variables: o2.variables, data: i2.data });
        }, onWatchUpdated: function(e4) {
          c2.add(e4.query);
        } });
        else {
          var p2 = r2.getLast("result"), f2 = d2(p2.data, { fetchMoreResult: i2.data, variables: o2.variables });
          r2.reportResult((0, t.u)((0, t.u)({}, p2), { networkStatus: u3, loading: (0, n.j)(u3), data: f2 }), r2.variables);
        }
        return r2.maskResult(i2);
      }).finally(function() {
        l2 && !c2.has(r2.query) && r2.reobserveCacheFirst();
      });
    }, u2.prototype.subscribeToMore = function(e3) {
      var r2 = this, n2 = this.queryManager.startGraphQLSubscription({ query: e3.document, variables: e3.variables, context: e3.context }).subscribe({ next: function(i2) {
        var n3 = e3.updateQuery;
        n3 && r2.updateQuery(function(e4, r3) {
          return n3(e4, (0, t.u)({ subscriptionData: i2 }, r3));
        });
      }, error: function(t2) {
        e3.onError ? e3.onError(t2) : false !== globalThis.__DEV__ && i.k.error(30, t2);
      } });
      return this.subscriptions.add(n2), function() {
        r2.subscriptions.delete(n2) && n2.unsubscribe();
      };
    }, u2.prototype.setOptions = function(e3) {
      return false !== globalThis.__DEV__ && ((0, v.d)(e3, "canonizeResults", "setOptions"), (0, v.J)("setOptions", function() {
        false !== globalThis.__DEV__ && i.k.warn(31);
      })), this.reobserve(e3);
    }, u2.prototype.silentSetOptions = function(e3) {
      var t2 = (0, a.f)(this.options, e3 || {});
      k(this.options, t2);
    }, u2.prototype.setVariables = function(e3) {
      var t2 = this;
      return (0, r.R)(this.variables, e3) ? this.observers.size ? (0, v.K)("observableQuery.result", function() {
        return t2.result();
      }) : Promise.resolve() : (this.options.variables = e3, this.observers.size) ? this.reobserve({ fetchPolicy: this.options.initialFetchPolicy, variables: e3 }, n.L.setVariables) : Promise.resolve();
    }, u2.prototype.updateQuery = function(e3) {
      var t2 = this.queryManager, i2 = t2.cache.diff({ query: this.options.query, variables: this.variables, returnPartialData: true, optimistic: false }), r2 = i2.result, n2 = i2.complete, o2 = e3(r2, { variables: this.variables, complete: !!n2, previousData: r2 });
      o2 && (t2.cache.writeQuery({ query: this.options.query, data: o2, variables: this.variables }), t2.broadcastQueries());
    }, u2.prototype.startPolling = function(e3) {
      this.options.pollInterval = e3, this.updatePolling();
    }, u2.prototype.stopPolling = function() {
      this.options.pollInterval = 0, this.updatePolling();
    }, u2.prototype.applyNextFetchPolicy = function(e3, t2) {
      if (t2.nextFetchPolicy) {
        var i2 = t2.fetchPolicy, r2 = void 0 === i2 ? "cache-first" : i2, n2 = t2.initialFetchPolicy, o2 = void 0 === n2 ? r2 : n2;
        "standby" === r2 || ("function" == typeof t2.nextFetchPolicy ? t2.fetchPolicy = t2.nextFetchPolicy(r2, { reason: e3, options: t2, observable: this, initialFetchPolicy: o2 }) : "variables-changed" === e3 ? t2.fetchPolicy = o2 : t2.fetchPolicy = t2.nextFetchPolicy);
      }
      return t2.fetchPolicy;
    }, u2.prototype.fetch = function(e3, t2, i2) {
      var r2 = this._getOrCreateQuery();
      return r2.setObservableQuery(this), this.queryManager.fetchConcastWithInfo(r2, e3, t2, i2);
    }, u2.prototype.updatePolling = function() {
      var e3 = this;
      if (!this.queryManager.ssrMode) {
        var t2 = this.pollingInfo, r2 = this.options.pollInterval;
        if (!r2 || !this.hasObservers()) {
          t2 && (clearTimeout(t2.timeout), delete this.pollingInfo);
          return;
        }
        if (!t2 || t2.interval !== r2) {
          (0, i.k)(r2, 32), (t2 || (this.pollingInfo = {})).interval = r2;
          var o2 = function() {
            var t3, i2;
            e3.pollingInfo && ((0, n.j)(e3.queryInfo.networkStatus) || (null == (i2 = (t3 = e3.options).skipPollAttempt) ? void 0 : i2.call(t3)) ? a2() : e3.reobserve({ fetchPolicy: "no-cache" === e3.options.initialFetchPolicy ? "no-cache" : "network-only" }, n.L.poll).then(a2, a2));
          }, a2 = function() {
            var t3 = e3.pollingInfo;
            t3 && (clearTimeout(t3.timeout), t3.timeout = setTimeout(o2, t3.interval));
          };
          a2();
        }
      }
    }, u2.prototype.updateLastResult = function(e3, i2) {
      var n2 = this;
      void 0 === i2 && (i2 = this.variables);
      var a2 = (0, v.K)("getLastError", function() {
        return n2.getLastError();
      });
      return a2 && this.last && !(0, r.R)(i2, this.last.variables) && (a2 = void 0), this.last = (0, t.u)({ result: this.queryManager.assumeImmutableResults ? e3 : (0, o.f)(e3), variables: i2 }, a2 ? { error: a2 } : null);
    }, u2.prototype.reobserveAsConcast = function(e3, i2) {
      var o2 = this;
      this.isTornDown = false;
      var s2 = i2 === n.L.refetch || i2 === n.L.fetchMore || i2 === n.L.poll, u3 = this.options.variables, c2 = this.options.fetchPolicy, d2 = (0, a.f)(this.options, e3 || {}), l2 = s2 ? d2 : k(this.options, d2), f2 = this.transformDocument(l2.query);
      this.lastQuery = f2, !s2 && (this.updatePolling(), e3 && e3.variables && !(0, r.R)(e3.variables, u3) && "standby" !== l2.fetchPolicy && (l2.fetchPolicy === c2 || "function" == typeof l2.nextFetchPolicy) && (this.applyNextFetchPolicy("variables-changed", l2), void 0 === i2 && (i2 = n.L.setVariables))), this.waitForOwnResult && (this.waitForOwnResult = S(l2.fetchPolicy));
      var m2 = function() {
        o2.concast === y2 && (o2.waitForOwnResult = false);
      }, h2 = l2.variables && (0, t.u)({}, l2.variables), I2 = this.fetch(l2, i2, f2), y2 = I2.concast, $2 = I2.fromLink, g2 = { next: function(e4) {
        (0, r.R)(o2.variables, h2) && (m2(), o2.reportResult(e4, h2));
      }, error: function(e4) {
        (0, r.R)(o2.variables, h2) && ((0, p.N)(e4) || (e4 = new p.o({ networkError: e4 })), m2(), o2.reportError(e4, h2));
      } };
      return s2 || !$2 && this.concast || (this.concast && this.observer && this.concast.removeObserver(this.observer), this.concast = y2, this.observer = g2), y2.addObserver(g2), y2;
    }, u2.prototype.reobserve = function(e3, t2) {
      return (0, l.f)(this.reobserveAsConcast(e3, t2).promise.then(this.maskResult));
    }, u2.prototype.resubscribeAfterError = function() {
      for (var e3 = this, t2 = [], i2 = 0; i2 < arguments.length; i2++) t2[i2] = arguments[i2];
      var r2 = this.last;
      (0, v.K)("resetLastResults", function() {
        return e3.resetLastResults();
      });
      var n2 = this.subscribe.apply(this, t2);
      return this.last = r2, n2;
    }, u2.prototype.observe = function() {
      this.reportResult(this.getCurrentFullResult(false), this.variables);
    }, u2.prototype.reportResult = function(e3, t2) {
      var i2 = this, r2 = (0, v.K)("getLastError", function() {
        return i2.getLastError();
      }), n2 = this.isDifferentFromLastResult(e3, t2);
      (r2 || !e3.partial || this.options.returnPartialData) && this.updateLastResult(e3, t2), (r2 || n2) && (0, c.f)(this.observers, "next", this.maskResult(e3));
    }, u2.prototype.reportError = function(e3, i2) {
      var r2 = this, o2 = (0, t.u)((0, t.u)({}, (0, v.K)("getLastResult", function() {
        return r2.getLastResult();
      })), { error: e3, errors: e3.graphQLErrors, networkStatus: n.L.error, loading: false });
      this.updateLastResult(o2, i2), (0, c.f)(this.observers, "error", this.last.error = e3);
    }, u2.prototype.hasObservers = function() {
      return this.observers.size > 0;
    }, u2.prototype.tearDownQuery = function() {
      this.isTornDown || (this.concast && this.observer && (this.concast.removeObserver(this.observer), delete this.concast, delete this.observer), this.stopPolling(), this.subscriptions.forEach(function(e3) {
        return e3.unsubscribe();
      }), this.subscriptions.clear(), this.queryManager.stopQuery(this.queryId), this.observers.clear(), this.isTornDown = true);
    }, u2.prototype.transformDocument = function(e3) {
      return this.queryManager.transform(e3);
    }, u2.prototype.maskResult = function(e3) {
      return e3 && "data" in e3 ? (0, t.u)((0, t.u)({}, e3), { data: this.queryManager.maskOperation({ document: this.query, data: e3.data, fetchPolicy: this.options.fetchPolicy, id: this.queryId }) }) : e3;
    }, u2.prototype.resetNotifications = function() {
      this.cancelNotifyTimeout(), this.dirty = false;
    }, u2.prototype.cancelNotifyTimeout = function() {
      this.notifyTimeout && (clearTimeout(this.notifyTimeout), this.notifyTimeout = void 0);
    }, u2.prototype.scheduleNotify = function() {
      var e3 = this;
      !this.dirty && (this.dirty = true, this.notifyTimeout || (this.notifyTimeout = setTimeout(function() {
        return e3.notify();
      }, 0)));
    }, u2.prototype.notify = function() {
      this.cancelNotifyTimeout(), this.dirty && ("cache-only" == this.options.fetchPolicy || "cache-and-network" == this.options.fetchPolicy || !(0, n.j)(this.queryInfo.networkStatus)) && (this.queryInfo.getDiff().fromOptimisticTransaction ? this.observe() : this.reobserveCacheFirst()), this.dirty = false;
    }, u2.prototype.reobserveCacheFirst = function() {
      var e3 = this.options, t2 = e3.fetchPolicy, i2 = e3.nextFetchPolicy;
      return "cache-and-network" === t2 || "network-only" === t2 ? this.reobserve({ fetchPolicy: "cache-first", nextFetchPolicy: function(e4, r2) {
        return (this.nextFetchPolicy = i2, "function" == typeof this.nextFetchPolicy) ? this.nextFetchPolicy(e4, r2) : t2;
      } }) : this.reobserve();
    }, u2.inactiveOnCreation = new g.f(), u2;
  })(u.f);
  function D(e2) {
    false !== globalThis.__DEV__ && i.k.error(33, e2.message, e2.stack);
  }
  function T(e2) {
    false !== globalThis.__DEV__ && e2 && false !== globalThis.__DEV__ && i.k.debug(34, e2);
  }
  function S(e2) {
    return "network-only" === e2 || "no-cache" === e2 || "standby" === e2;
  }
  (0, d.f)(w), e.s(["L", 0, w, "y", 0, T], 257828);
}, 76810, 943772, (e) => {
  "use strict";
  (t = i || (i = {}))[t.loading = 1] = "loading", t[t.setVariables = 2] = "setVariables", t[t.fetchMore = 3] = "fetchMore", t[t.refetch = 4] = "refetch", t[t.poll = 6] = "poll", t[t.ready = 7] = "ready", t[t.error = 8] = "error", e.s(["L", 0, i, "j", 0, function(e2) {
    return !!e2 && e2 < 7;
  }], 76810);
  var t, i, r = Object.prototype.toString;
  e.s(["f", 0, function(e2) {
    return (function e3(t2, i2) {
      switch (r.call(t2)) {
        case "[object Array]":
          if ((i2 = i2 || /* @__PURE__ */ new Map()).has(t2)) return i2.get(t2);
          var n = t2.slice(0);
          return i2.set(t2, n), n.forEach(function(t3, r2) {
            n[r2] = e3(t3, i2);
          }), n;
        case "[object Object]":
          if ((i2 = i2 || /* @__PURE__ */ new Map()).has(t2)) return i2.get(t2);
          var o = Object.create(Object.getPrototypeOf(t2));
          return i2.set(t2, o), Object.keys(t2).forEach(function(r2) {
            o[r2] = e3(t2[r2], i2);
          }), o;
        default:
          return t2;
      }
    })(e2);
  }], 943772);
}, 533879, (e) => {
  "use strict";
  var t = e.i(189280);
  e.i(868681);
  var i = e.i(130101), r = /* @__PURE__ */ Symbol(), n = function(e2) {
    var r2 = (0, t.p)((0, t.p)((0, t.p)([], e2.graphQLErrors, true), e2.clientErrors, true), e2.protocolErrors, true);
    return e2.networkError && r2.push(e2.networkError), r2.map(function(e3) {
      return (0, i.f)(e3) && e3.message || "Error message not found.";
    }).join("\n");
  }, o = (function(e2) {
    function i2(r2) {
      var o2 = r2.graphQLErrors, a = r2.protocolErrors, s = r2.clientErrors, u = r2.networkError, c = r2.errorMessage, d = r2.extraInfo, l = e2.call(this, c) || this;
      return l.name = "ApolloError", l.graphQLErrors = o2 || [], l.protocolErrors = a || [], l.clientErrors = s || [], l.networkError = u || null, l.message = c || n(l), l.extraInfo = d, l.cause = (0, t.p)((0, t.p)((0, t.p)([u], o2 || [], true), a || [], true), s || [], true).find(function(e3) {
        return !!e3;
      }) || null, l.__proto__ = i2.prototype, l;
    }
    return (0, t.w)(i2, e2), i2;
  })(Error);
  e.s(["o", 0, o, "u", 0, r, "O", 0, function(e2) {
    return !!e2.extensions && Array.isArray(e2.extensions[r]);
  }, "N", 0, function(e2) {
    return e2.hasOwnProperty("graphQLErrors");
  }]);
}, 521805, (e) => {
  "use strict";
  var t = e.i(811818), i = e.i(223289);
  e.i(868681);
  var r = e.i(5578), n = i.Z ? /* @__PURE__ */ Symbol.for("__APOLLO_CONTEXT__") : "__APOLLO_CONTEXT__";
  e.s(["f", 0, function() {
    (0, r.k)("createContext" in t, 69);
    var e2 = t.createContext[n];
    return e2 || (Object.defineProperty(t.createContext, n, { value: e2 = t.createContext({}), enumerable: false, writable: false, configurable: true }), e2.displayName = "ApolloContext"), e2;
  }]);
}, 701151, 693641, 631409, 628775, (e) => {
  "use strict";
  var t = /* @__PURE__ */ Symbol.for("apollo.skipToken");
  function i(e2) {
    return "status" in e2 || (e2.status = "pending", e2.then(function(t2) {
      "pending" === e2.status && (e2.status = "fulfilled", e2.value = t2);
    }, function(t2) {
      "pending" === e2.status && (e2.status = "rejected", e2.reason = t2);
    })), e2;
  }
  e.s(["f", 0, t], 701151), e.s(["Y", 0, function(e2) {
    var t2 = Promise.resolve(e2);
    return t2.status = "fulfilled", t2.value = e2, t2;
  }, "B", 0, function(e2) {
    var t2 = Promise.reject(e2);
    return t2.catch(function() {
    }), t2.status = "rejected", t2.reason = e2, t2;
  }, "T", 0, i], 693641);
  var r = e.i(811818), n = r.use || function(e2) {
    var t2 = i(e2);
    switch (t2.status) {
      case "pending":
        throw t2;
      case "rejected":
        throw t2.reason;
      case "fulfilled":
        return t2.value;
    }
  };
  e.s(["f", 0, n], 631409);
  var o = e.i(524669);
  e.s(["f", 0, function(e2, t2) {
    var i2 = r.useRef(void 0);
    return i2.current && (0, o.R)(i2.current.deps, t2) || (i2.current = { value: e2(), deps: t2 }), i2.current.value;
  }], 628775);
}, 98926, (e) => {
  "use strict";
  e.i(868681);
  var t = e.i(5578), i = e.i(811818), r = e.i(521805);
  e.s(["f", 0, function(e2) {
    var n = i.useContext((0, r.f)()), o = e2 || n.client;
    return (0, t.k)(!!o, 78), o;
  }]);
}, 877341, 97046, 432171, (e) => {
  "use strict";
  var t, i = e.i(189280), r = e.i(811818), n = e.i(669570);
  e.i(868681);
  var o = e.i(5578), a = e.i(632854), s = e.i(524669), u = e.i(521805), c = e.i(533879), d = e.i(257828), l = e.i(76810), p = e.i(660601), f = e.i(98926), m = e.i(927371), h = e.i(242419), I = e.i(511922), y = e.i(250026), $ = /* @__PURE__ */ Symbol.for("apollo.hook.wrappers");
  function g(e2, t2, i2) {
    var r2 = i2.queryManager, n2 = r2 && r2[$], o2 = n2 && n2[e2];
    return o2 ? o2(t2) : t2;
  }
  e.s(["f", 0, g], 97046);
  var v = e.i(369547), k = Object.prototype.hasOwnProperty;
  function b() {
  }
  var w = /* @__PURE__ */ Symbol();
  function D(e2, t2) {
    false !== globalThis.__DEV__ && ((0, y.f)(t2, "canonizeResults", "useQuery"), (0, y.f)(t2, "partialRefetch", "useQuery"), (0, y.f)(t2, "defaultOptions", "useQuery", "Pass the options directly to the hook instead."), (0, y.f)(t2, "onCompleted", "useQuery", "If your `onCompleted` callback sets local state, switch to use derived state using `data` returned from the hook instead. Use `useEffect` to perform side-effects as a result of updates to `data`."), (0, y.f)(t2, "onError", "useQuery", "If your `onError` callback sets local state, switch to use derived state using `data`, `error` or `errors` returned from the hook instead. Use `useEffect` if you need to perform side-effects as a result of updates to `data`, `error` or `errors`."));
    var n2 = T(e2, t2), o2 = n2.result, a2 = n2.obsQueryFields;
    return r.useMemo(function() {
      return (0, i.u)((0, i.u)({}, o2), a2);
    }, [o2, a2]);
  }
  function T(e2, t2) {
    var n2, c2, m2, h2, I2, y2, $2, g2, D2, T2, E2, A2, R2, M2, x2, G2, U2, L, q, B, V, j, W = (0, f.f)(t2.client), z = r.useContext((0, u.f)()).renderPromises, K = !!z, Q = W.disableNetworkFetches, Y = false !== t2.ssr && !t2.skip, J = t2.partialRefetch, H = S(W, e2, t2, K), X = (function(e3, t3, n3, o2, a2) {
      function s2(i2) {
        var r2;
        return (0, p.A)(t3, p.R.Query), { client: e3, query: t3, observable: o2 && o2.getSSRObservable(a2()) || d.L.inactiveOnCreation.withValue(!o2, function() {
          return (0, v.K)(["canonizeResults", "partialRefetch"], function() {
            return e3.watchQuery(_(void 0, e3, n3, a2()));
          });
        }), resultData: { previousData: null == (r2 = null == i2 ? void 0 : i2.resultData.current) ? void 0 : r2.data } };
      }
      var u2 = r.useState(s2), c3 = u2[0], l2 = u2[1];
      function f2(e4) {
        Object.assign(c3.observable, ((t4 = {})[w] = e4, t4));
        var t4, r2, n4 = c3.resultData;
        l2((0, i.u)((0, i.u)({}, c3), { query: e4.query, resultData: Object.assign(n4, { previousData: (null == (r2 = n4.current) ? void 0 : r2.data) || n4.previousData, current: void 0 }) }));
      }
      if (e3 !== c3.client || t3 !== c3.query) {
        var m3 = s2(c3);
        return l2(m3), [m3, f2];
      }
      return [c3, f2];
    })(W, e2, t2, z, H), Z = X[0], ee = Z.observable, et = Z.resultData, ei = X[1], er = H(ee);
    n2 = et, c2 = ee, m2 = W, h2 = t2, I2 = er, c2[w] && !(0, s.R)(c2[w], I2) && (c2.reobserve(_(c2, m2, h2, I2)), n2.previousData = (null == (y2 = n2.current) ? void 0 : y2.data) || n2.previousData, n2.current = void 0), c2[w] = I2;
    var en = r.useMemo(function() {
      var e3;
      return { refetch: (e3 = ee).refetch.bind(e3), reobserve: function() {
        for (var t3 = [], i2 = 0; i2 < arguments.length; i2++) t3[i2] = arguments[i2];
        return false !== globalThis.__DEV__ && false !== globalThis.__DEV__ && o.k.warn(83), e3.reobserve.apply(e3, t3);
      }, fetchMore: e3.fetchMore.bind(e3), updateQuery: e3.updateQuery.bind(e3), startPolling: e3.startPolling.bind(e3), stopPolling: e3.stopPolling.bind(e3), subscribeToMore: e3.subscribeToMore.bind(e3) };
    }, [ee]);
    return $2 = ee, g2 = z, D2 = Y, g2 && D2 && (g2.registerSSRObservable($2), $2.getCurrentResult().loading && g2.addObservableQueryPromise($2)), { result: (T2 = et, E2 = ee, A2 = W, R2 = t2, M2 = er, x2 = Q, G2 = J, U2 = K, L = { onCompleted: t2.onCompleted || b, onError: t2.onError || b }, q = r.useRef(L), r.useEffect(function() {
      q.current = L;
    }), B = (U2 || x2) && false === R2.ssr && !R2.skip ? N : R2.skip || "standby" === M2.fetchPolicy ? O : void 0, V = T2.previousData, j = r.useMemo(function() {
      return B && P(B, V, E2, A2);
    }, [A2, E2, B, V]), (0, a.f)(r.useCallback(function(e3) {
      if (U2) return function() {
      };
      var t3 = function() {
        var t4 = T2.current, i3 = E2.getCurrentResult();
        t4 && t4.loading === i3.loading && t4.networkStatus === i3.networkStatus && (0, s.R)(t4.data, i3.data) || F(i3, T2, E2, A2, G2, e3, q.current);
      }, i2 = function(n3) {
        if (r2.current.unsubscribe(), r2.current = E2.resubscribeAfterError(t3, i2), !k.call(n3, "graphQLErrors")) throw n3;
        var o2 = T2.current;
        (!o2 || o2 && o2.loading || !(0, s.R)(n3, o2.error)) && F({ data: o2 && o2.data, error: n3, loading: false, networkStatus: l.L.error }, T2, E2, A2, G2, e3, q.current);
      }, r2 = { current: E2.subscribe(t3, i2) };
      return function() {
        setTimeout(function() {
          return r2.current.unsubscribe();
        });
      };
    }, [x2, U2, E2, T2, G2, A2]), function() {
      return j || C(T2, E2, q.current, G2, A2);
    }, function() {
      return j || C(T2, E2, q.current, G2, A2);
    })), obsQueryFields: en, observable: ee, resultData: et, client: W, onQueryExecuted: ei };
  }
  function S(e2, t2, r2, n2) {
    void 0 === r2 && (r2 = {});
    var o2 = r2.skip, a2 = (r2.ssr, r2.onCompleted, r2.onError, r2.defaultOptions), s2 = (0, i.z)(r2, ["skip", "ssr", "onCompleted", "onError", "defaultOptions"]);
    return function(i2) {
      var r3 = Object.assign(s2, { query: t2 });
      return n2 && ("network-only" === r3.fetchPolicy || "cache-and-network" === r3.fetchPolicy) && (r3.fetchPolicy = "cache-first"), r3.variables || (r3.variables = {}), o2 ? (r3.initialFetchPolicy = r3.initialFetchPolicy || r3.fetchPolicy || E(a2, e2.defaultOptions), r3.fetchPolicy = "standby") : r3.fetchPolicy || (r3.fetchPolicy = (null == i2 ? void 0 : i2.options.initialFetchPolicy) || E(a2, e2.defaultOptions)), r3;
    };
  }
  function _(e2, t2, i2, r2) {
    var o2 = [], a2 = t2.defaultOptions.watchQuery;
    return a2 && o2.push(a2), i2.defaultOptions && o2.push(i2.defaultOptions), o2.push((0, m.f)(e2 && e2.options, r2)), o2.reduce(n.f);
  }
  function F(e2, t2, r2, n2, a2, s2, u2) {
    var d2, p2, f2, m2 = t2.current;
    m2 && m2.data && (t2.previousData = m2.data), !e2.error && (0, h.e)(e2.errors) && (e2.error = new c.o({ graphQLErrors: e2.errors })), t2.current = P((d2 = e2, p2 = r2, f2 = a2, d2.partial && f2 && !d2.loading && (!d2.data || 0 === Object.keys(d2.data).length) && "cache-only" !== p2.options.fetchPolicy ? (p2.refetch(), (0, i.u)((0, i.u)({}, d2), { loading: true, networkStatus: l.L.refetch })) : d2), t2.previousData, r2, n2), s2(), (function(e3, t3, i2) {
      if (!e3.loading) {
        var r3 = A(e3);
        Promise.resolve().then(function() {
          r3 ? i2.onError(r3) : e3.data && t3 !== e3.networkStatus && e3.networkStatus === l.L.ready && i2.onCompleted(e3.data);
        }).catch(function(e4) {
          false !== globalThis.__DEV__ && o.k.warn(e4);
        });
      }
    })(e2, null == m2 ? void 0 : m2.networkStatus, u2);
  }
  function C(e2, t2, i2, r2, n2) {
    return e2.current || F(t2.getCurrentResult(), e2, t2, n2, r2, function() {
    }, i2), e2.current;
  }
  function E(e2, t2) {
    var i2;
    return (null == e2 ? void 0 : e2.fetchPolicy) || (null == (i2 = null == t2 ? void 0 : t2.watchQuery) ? void 0 : i2.fetchPolicy) || "cache-first";
  }
  function A(e2) {
    return (0, h.e)(e2.errors) ? new c.o({ graphQLErrors: e2.errors }) : e2.error;
  }
  function P(e2, t2, r2, n2) {
    var o2 = e2.data, a2 = (e2.partial, (0, i.z)(e2, ["data", "partial"]));
    return (0, i.u)((0, i.u)({ data: o2 }, a2), { client: n2, observable: r2, variables: r2.variables, called: e2 !== N && e2 !== O, previousData: t2 });
  }
  var N = (0, I.f)({ loading: true, data: void 0, error: void 0, networkStatus: l.L.loading }), O = (0, I.f)({ loading: false, data: void 0, error: void 0, networkStatus: l.L.ready });
  e.s(["h", 0, S, "e", 0, E, "m", 0, _, "F", 0, A, "q", 0, P, "t", 0, function(e2, t2) {
    return void 0 === t2 && (t2 = /* @__PURE__ */ Object.create(null)), g("useQuery", D, (0, f.f)(t2 && t2.client))(e2, t2);
  }, "R", 0, T], 432171);
  var R = e.i(250584);
  function M() {
  }
  var x = ["refetch", "reobserve", "fetchMore", "updateQuery", "startPolling", "stopPolling", "subscribeToMore"], G = ["initialFetchPolicy", "onCompleted", "onError", "defaultOptions", "partialRefetch", "canonizeResults"], U = ["query", "ssr", "client", "fetchPolicy", "nextFetchPolicy", "refetchWritePolicy", "errorPolicy", "pollInterval", "notifyOnNetworkStatusChange", "returnPartialData", "skipPollAttempt"];
  e.s(["f", 0, function(e2, a2) {
    if (false !== globalThis.__DEV__) {
      var s2, u2 = a2 || {};
      (0, y.f)(u2, "canonizeResults", "useLazyQuery"), (0, y.f)(u2, "variables", "useLazyQuery", "Pass all `variables` to the returned `execute` function instead."), (0, y.f)(u2, "context", "useLazyQuery", "Pass `context` to the returned `execute` function instead."), (0, y.f)(u2, "onCompleted", "useLazyQuery", "If your `onCompleted` callback sets local state, switch to use derived state using `data` returned from the hook instead. Use `useEffect` to perform side-effects as a result of updates to `data`."), (0, y.f)(u2, "onError", "useLazyQuery", "If your `onError` callback sets local state, switch to use derived state using `data`, `error` or `errors` returned from the hook instead. Use `useEffect` if you need to perform side-effects as a result of updates to `data`, `error` or `errors`."), (0, y.f)(u2, "defaultOptions", "useLazyQuery", "Pass the options directly to the hook instead."), (0, y.f)(u2, "initialFetchPolicy", "useLazyQuery", "Use the `fetchPolicy` option instead."), (0, y.f)(u2, "partialRefetch", "useLazyQuery");
    }
    var c2 = r.useRef(void 0), d2 = r.useRef(void 0), l2 = r.useRef(void 0), p2 = (0, n.f)(a2, c2.current || {}), f2 = null != (s2 = null == p2 ? void 0 : p2.query) ? s2 : e2;
    d2.current = a2, l2.current = f2;
    var m2 = (0, i.u)((0, i.u)({}, p2), { skip: !c2.current }), h2 = T(f2, m2), I2 = h2.obsQueryFields, $2 = h2.result, g2 = h2.client, k2 = h2.resultData, b2 = h2.observable, w2 = h2.onQueryExecuted, D2 = b2.options.initialFetchPolicy || E(m2.defaultOptions, g2.defaultOptions), F2 = r.useReducer(function(e3) {
      return e3 + 1;
    }, 0)[1], C2 = r.useMemo(function() {
      for (var e3 = {}, t2 = function(t3) {
        var i3 = I2[t3];
        e3[t3] = function() {
          return false !== globalThis.__DEV__ && "reobserve" === t3 && false !== globalThis.__DEV__ && o.k.warn(79), c2.current || (c2.current = /* @__PURE__ */ Object.create(null), F2()), i3.apply(this, arguments);
        };
      }, i2 = 0; i2 < x.length; i2++) t2(x[i2]);
      return e3;
    }, [F2, I2]), A2 = !!c2.current, N2 = r.useMemo(function() {
      return (0, i.u)((0, i.u)((0, i.u)({}, $2), C2), { called: A2 });
    }, [$2, C2, A2]), O2 = (t || (t = r.createContext(null)), r.useCallback(function() {
      var e3 = console.error;
      try {
        return console.error = M, r.useContext(t), true;
      } catch (e4) {
        return false;
      } finally {
        console.error = e3;
      }
    }, [])), L = r.useRef(/* @__PURE__ */ new Set()), q = r.useCallback(function(e3) {
      if (false !== globalThis.__DEV__) {
        O2() && false !== globalThis.__DEV__ && o.k.warn(80);
        for (var t2, r2, a3, s3, u3, p3, m3, h3, I3 = 0; I3 < G.length; I3++) {
          var y2 = G[I3];
          L.current.has(y2) || ((0, v.d)(e3 || {}, y2, "useLazyQuery.execute"), L.current.add(y2));
        }
        for (var $3 = 0; $3 < U.length; $3++) {
          var T2 = U[$3];
          L.current.has(T2) || ((0, v.d)(e3 || {}, T2, "useLazyQuery.execute", "Please pass the option to the `useLazyQuery` hook instead."), L.current.add(T2));
        }
      }
      c2.current = e3 ? (0, i.u)((0, i.u)({}, e3), { fetchPolicy: e3.fetchPolicy || D2 }) : { fetchPolicy: D2 };
      var F3 = (0, n.f)(d2.current, (0, i.u)({ query: l2.current }, c2.current)), E2 = (t2 = k2, r2 = b2, a3 = g2, s3 = f2, u3 = (0, i.u)((0, i.u)({}, F3), { skip: false }), p3 = w2, m3 = S(a3, u3.query || s3, u3, false)(r2), h3 = r2.reobserveAsConcast(_(r2, a3, u3, m3)), p3(m3), new Promise(function(e4) {
        var i2;
        h3.subscribe({ next: function(e5) {
          i2 = e5;
        }, error: function() {
          e4(P(r2.getCurrentResult(), t2.previousData, r2, a3));
        }, complete: function() {
          e4(P(r2.maskResult(i2), t2.previousData, r2, a3));
        } });
      })).then(function(e4) {
        return Object.assign(e4, C2);
      });
      return E2.catch(function() {
      }), E2;
    }, [O2, g2, f2, C2, D2, b2, k2, w2]), B = r.useRef(q);
    return (0, R.f)(function() {
      B.current = q;
    }), [r.useCallback(function() {
      for (var e3 = [], t2 = 0; t2 < arguments.length; t2++) e3[t2] = arguments[t2];
      return B.current.apply(B, e3);
    }, []), N2];
  }], 877341);
}, 776204, 250584, 250026, (e) => {
  "use strict";
  var t = e.i(189280), i = e.i(811818), r = e.i(669570), n = e.i(524669), o = e.i(660601), a = e.i(533879), s = e.i(98926), u = e.i(223289).q ? i.useLayoutEffect : i.useEffect;
  e.s(["f", 0, u], 250584);
  var c = e.i(369547);
  function d(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = "Please remove this option.");
    var o2 = i.useRef(false);
    false !== globalThis.__DEV__ && t2 in e2 && !o2.current && ((0, c.d)(e2, t2, r2, n2), o2.current = true);
  }
  e.s(["f", 0, d], 250026), e.s(["f", 0, function(e2, c2) {
    false !== globalThis.__DEV__ && d(c2 || {}, "ignoreResults", "useMutation", "If you don't want to synchronize component state with the mutation, please use the `useApolloClient` hook to get the client instance and call `client.mutate` directly.");
    var l = (0, s.f)(null == c2 ? void 0 : c2.client);
    (0, o.A)(e2, o.R.Mutation);
    var p = i.useState({ called: false, loading: false, client: l }), f = p[0], m = p[1], h = i.useRef({ result: f, mutationId: 0, isMounted: true, client: l, mutation: e2, options: c2 });
    u(function() {
      Object.assign(h.current, { client: l, options: c2, mutation: e2 });
    });
    var I = i.useCallback(function(e3) {
      void 0 === e3 && (e3 = {});
      var i2 = h.current, o2 = i2.options, s2 = i2.mutation, u2 = (0, t.u)((0, t.u)({}, o2), { mutation: s2 }), c3 = e3.client || h.current.client;
      h.current.result.loading || u2.ignoreResults || !h.current.isMounted || m(h.current.result = { loading: true, error: void 0, data: void 0, called: true, client: c3 });
      var d2 = ++h.current.mutationId, l2 = (0, r.f)(u2, e3);
      return c3.mutate(l2).then(function(t2) {
        var i3, r2, o3 = t2.data, s3 = t2.errors, u3 = s3 && s3.length > 0 ? new a.o({ graphQLErrors: s3 }) : void 0, p2 = e3.onError || (null == (i3 = h.current.options) ? void 0 : i3.onError);
        if (u3 && p2 && p2(u3, l2), d2 === h.current.mutationId && !l2.ignoreResults) {
          var f2 = { called: true, loading: false, data: o3, error: u3, client: c3 };
          h.current.isMounted && !(0, n.R)(h.current.result, f2) && m(h.current.result = f2);
        }
        var I2 = e3.onCompleted || (null == (r2 = h.current.options) ? void 0 : r2.onCompleted);
        return u3 || null == I2 || I2(t2.data, l2), t2;
      }, function(t2) {
        if (d2 === h.current.mutationId && h.current.isMounted) {
          var i3, r2 = { loading: false, error: t2, data: void 0, called: true, client: c3 };
          (0, n.R)(h.current.result, r2) || m(h.current.result = r2);
        }
        var o3 = e3.onError || (null == (i3 = h.current.options) ? void 0 : i3.onError);
        if (o3) return o3(t2, l2), { data: void 0, errors: t2 };
        throw t2;
      });
    }, []), y = i.useCallback(function() {
      if (h.current.isMounted) {
        var e3 = { called: false, loading: false, client: h.current.client };
        Object.assign(h.current, { mutationId: 0, result: e3 }), m(e3);
      }
    }, []);
    return i.useEffect(function() {
      var e3 = h.current;
      return e3.isMounted = true, function() {
        e3.isMounted = false;
      };
    }, []), [I, (0, t.u)({ reset: y }, f)];
  }], 776204);
}, 632854, (e) => {
  "use strict";
  e.i(868681);
  var t = e.i(5578), i = e.i(811818), r = e.i(223289), n = false, o = i.useSyncExternalStore || function(e2, o2, s) {
    var u = o2();
    false === globalThis.__DEV__ || n || u === o2() || (n = true, false !== globalThis.__DEV__ && t.k.error(91));
    var c = i.useState({ inst: { value: u, getSnapshot: o2 } }), d = c[0].inst, l = c[1];
    return r.z ? i.useLayoutEffect(function() {
      Object.assign(d, { value: u, getSnapshot: o2 }), a(d) && l({ inst: d });
    }, [e2, u, o2]) : Object.assign(d, { value: u, getSnapshot: o2 }), i.useEffect(function() {
      return a(d) && l({ inst: d }), e2(function() {
        a(d) && l({ inst: d });
      });
    }, [e2]), u;
  };
  function a(e2) {
    var t2 = e2.value, i2 = e2.getSnapshot;
    try {
      return t2 !== i2();
    } catch (e3) {
      return true;
    }
  }
  e.s(["f", 0, o]);
}, 660601, (e) => {
  "use strict";
  e.i(868681);
  var t, i, r, n = e.i(5578), o = e.i(336904), a = e.i(506044), s = e.i(799523), u = e.i(369547);
  function c(e2) {
    var t2;
    switch (e2) {
      case i.Query:
        t2 = "Query";
        break;
      case i.Mutation:
        t2 = "Mutation";
        break;
      case i.Subscription:
        t2 = "Subscription";
    }
    return t2;
  }
  function d(e2) {
    (0, u.J)("parser", function() {
      false !== globalThis.__DEV__ && n.k.warn(93);
    }), r || (r = new o.u(a.f.parser || 1e3));
    var t2, s2, c2 = r.get(e2);
    if (c2) return c2;
    (0, n.k)(!!e2 && !!e2.kind, 94, e2);
    for (var d2 = [], l = [], p = [], f = [], m = 0, h = e2.definitions; m < h.length; m++) {
      var I = h[m];
      if ("FragmentDefinition" === I.kind) {
        d2.push(I);
        continue;
      }
      if ("OperationDefinition" === I.kind) switch (I.operation) {
        case "query":
          l.push(I);
          break;
        case "mutation":
          p.push(I);
          break;
        case "subscription":
          f.push(I);
      }
    }
    (0, n.k)(!d2.length || l.length || p.length || f.length, 95), (0, n.k)(l.length + p.length + f.length <= 1, 96, e2, l.length, f.length, p.length), s2 = l.length ? i.Query : i.Mutation, l.length || p.length || (s2 = i.Subscription);
    var y = l.length ? l : p.length ? p : f;
    (0, n.k)(1 === y.length, 97, e2, y.length);
    var $ = y[0];
    t2 = $.variableDefinitions || [];
    var g = { name: $.name && "Name" === $.name.kind ? $.name.value : "data", type: s2, variables: t2 };
    return r.set(e2, g), g;
  }
  (t = i || (i = {}))[t.Query = 0] = "Query", t[t.Mutation = 1] = "Mutation", t[t.Subscription = 2] = "Subscription", d.resetCache = function() {
    r = void 0;
  }, false !== globalThis.__DEV__ && (0, s.c)("parser", function() {
    return r ? r.size : 0;
  }), e.s(["R", 0, i, "A", 0, function(e2, t2) {
    var i2 = (0, u.K)("parser", d, [e2]), r2 = c(t2), o2 = c(i2.type);
    (0, n.k)(i2.type === t2, 98, r2, r2, o2);
  }]);
}, 336904, 662918, 544128, 465698, 506044, 799523, (e) => {
  "use strict";
  function t() {
  }
  let i = "u" > typeof WeakRef ? WeakRef : function(e2) {
    return { deref: () => e2 };
  }, r = "u" > typeof WeakMap ? WeakMap : Map, n = "u" > typeof FinalizationRegistry ? FinalizationRegistry : function() {
    return { register: t, unregister: t };
  };
  class o {
    constructor(e2 = 1 / 0, o2 = t) {
      this.max = e2, this.dispose = o2, this.map = new r(), this.newest = null, this.oldest = null, this.unfinalizedNodes = /* @__PURE__ */ new Set(), this.finalizationScheduled = false, this.size = 0, this.finalize = () => {
        let e3 = this.unfinalizedNodes.values();
        for (let t2 = 0; t2 < 10024; t2++) {
          let t3 = e3.next().value;
          if (!t3) break;
          this.unfinalizedNodes.delete(t3);
          let r2 = t3.key;
          delete t3.key, t3.keyRef = new i(r2), this.registry.register(r2, t3, t3);
        }
        this.unfinalizedNodes.size > 0 ? queueMicrotask(this.finalize) : this.finalizationScheduled = false;
      }, this.registry = new n(this.deleteNode.bind(this));
    }
    has(e2) {
      return this.map.has(e2);
    }
    get(e2) {
      let t2 = this.getNode(e2);
      return t2 && t2.value;
    }
    getNode(e2) {
      let t2 = this.map.get(e2);
      if (t2 && t2 !== this.newest) {
        let { older: e3, newer: i2 } = t2;
        i2 && (i2.older = e3), e3 && (e3.newer = i2), t2.older = this.newest, t2.older.newer = t2, t2.newer = null, this.newest = t2, t2 === this.oldest && (this.oldest = i2);
      }
      return t2;
    }
    set(e2, t2) {
      let i2 = this.getNode(e2);
      return i2 ? i2.value = t2 : (i2 = { key: e2, value: t2, newer: null, older: this.newest }, this.newest && (this.newest.newer = i2), this.newest = i2, this.oldest = this.oldest || i2, this.scheduleFinalization(i2), this.map.set(e2, i2), this.size++, i2.value);
    }
    clean() {
      for (; this.oldest && this.size > this.max; ) this.deleteNode(this.oldest);
    }
    deleteNode(e2) {
      e2 === this.newest && (this.newest = e2.older), e2 === this.oldest && (this.oldest = e2.newer), e2.newer && (e2.newer.older = e2.older), e2.older && (e2.older.newer = e2.newer), this.size--;
      let t2 = e2.key || e2.keyRef && e2.keyRef.deref();
      this.dispose(e2.value, t2), e2.keyRef ? this.registry.unregister(e2) : this.unfinalizedNodes.delete(e2), t2 && this.map.delete(t2);
    }
    delete(e2) {
      let t2 = this.map.get(e2);
      return !!t2 && (this.deleteNode(t2), true);
    }
    scheduleFinalization(e2) {
      this.unfinalizedNodes.add(e2), this.finalizationScheduled || (this.finalizationScheduled = true, queueMicrotask(this.finalize));
    }
  }
  function a() {
  }
  e.s(["f", 0, o], 662918);
  class s {
    constructor(e2 = 1 / 0, t2 = a) {
      this.max = e2, this.dispose = t2, this.map = /* @__PURE__ */ new Map(), this.newest = null, this.oldest = null;
    }
    has(e2) {
      return this.map.has(e2);
    }
    get(e2) {
      let t2 = this.getNode(e2);
      return t2 && t2.value;
    }
    get size() {
      return this.map.size;
    }
    getNode(e2) {
      let t2 = this.map.get(e2);
      if (t2 && t2 !== this.newest) {
        let { older: e3, newer: i2 } = t2;
        i2 && (i2.older = e3), e3 && (e3.newer = i2), t2.older = this.newest, t2.older.newer = t2, t2.newer = null, this.newest = t2, t2 === this.oldest && (this.oldest = i2);
      }
      return t2;
    }
    set(e2, t2) {
      let i2 = this.getNode(e2);
      return i2 ? i2.value = t2 : (i2 = { key: e2, value: t2, newer: null, older: this.newest }, this.newest && (this.newest.newer = i2), this.newest = i2, this.oldest = this.oldest || i2, this.map.set(e2, i2), i2.value);
    }
    clean() {
      for (; this.oldest && this.map.size > this.max; ) this.delete(this.oldest.key);
    }
    delete(e2) {
      let t2 = this.map.get(e2);
      return !!t2 && (t2 === this.newest && (this.newest = t2.older), t2 === this.oldest && (this.oldest = t2.newer), t2.newer && (t2.newer.older = t2.older), t2.older && (t2.older.newer = t2.newer), this.map.delete(e2), this.dispose(t2.value, e2), true);
    }
  }
  e.s(["f", 0, s], 544128);
  var u = /* @__PURE__ */ new WeakSet();
  function c(e2) {
    !(e2.size <= (e2.max || -1)) && (u.has(e2) || (u.add(e2), setTimeout(function() {
      e2.clean(), u.delete(e2);
    }, 100)));
  }
  e.s(["m", 0, function(e2, t2) {
    var i2 = new s(e2, t2);
    return i2.set = function(e3, t3) {
      var i3 = s.prototype.set.call(this, e3, t3);
      return c(this), i3;
    }, i2;
  }, "u", 0, function(e2, t2) {
    var i2 = new o(e2, t2);
    return i2.set = function(e3, t3) {
      var i3 = o.prototype.set.call(this, e3, t3);
      return c(this), i3;
    }, i2;
  }], 336904);
  var d = e.i(189280);
  e.i(868681);
  var l = e.i(489840);
  e.s(["f", () => l.f], 465698);
  var l = l, p = /* @__PURE__ */ Symbol.for("apollo.cacheSize"), f = (0, d.u)({}, l.f[p]);
  e.s(["f", 0, f], 506044);
  var m = {}, h = false !== globalThis.__DEV__ ? function() {
    var e2, t2, i2, r2, n2;
    if (false === globalThis.__DEV__) throw Error("only supported in development mode");
    return { limits: Object.fromEntries(Object.entries({ parser: 1e3, canonicalStringify: 1e3, print: 2e3, "documentTransform.cache": 2e3, "queryManager.getDocumentInfo": 2e3, "PersistedQueryLink.persistedQueryHashes": 2e3, "fragmentRegistry.transform": 2e3, "fragmentRegistry.lookup": 1e3, "fragmentRegistry.findFragmentSpreads": 4e3, "cache.fragmentQueryDocuments": 1e3, "removeTypenameFromVariables.getVariableDefinitions": 2e3, "inMemoryCache.maybeBroadcastWatch": 5e3, "inMemoryCache.executeSelectionSet": 5e4, "inMemoryCache.executeSubSelectedArray": 1e4 }).map(function(e3) {
      var t3 = e3[0], i3 = e3[1];
      return [t3, f[t3] || i3];
    })), sizes: (0, d.u)({ print: null == (e2 = m.print) ? void 0 : e2.call(m), parser: null == (t2 = m.parser) ? void 0 : t2.call(m), canonicalStringify: null == (i2 = m.canonicalStringify) ? void 0 : i2.call(m), links: (function e3(t3) {
      var i3;
      return t3 ? (0, d.p)((0, d.p)([null == (i3 = null == t3 ? void 0 : t3.getMemoryInternals) ? void 0 : i3.call(t3)], e3(null == t3 ? void 0 : t3.left), true), e3(null == t3 ? void 0 : t3.right), true).filter(v) : [];
    })(this.link), queryManager: { getDocumentInfo: this.queryManager.transformCache.size, documentTransforms: k(this.queryManager.documentTransform) } }, null == (n2 = (r2 = this.cache).getMemoryInternals) ? void 0 : n2.call(r2)) };
  } : void 0, I = false !== globalThis.__DEV__ ? function() {
    var e2 = this.config.fragments;
    return (0, d.u)((0, d.u)({}, $.apply(this)), { addTypenameDocumentTransform: k(this.addTypenameTransform), inMemoryCache: { executeSelectionSet: g(this.storeReader.executeSelectionSet), executeSubSelectedArray: g(this.storeReader.executeSubSelectedArray), maybeBroadcastWatch: g(this.maybeBroadcastWatch) }, fragmentRegistry: { findFragmentSpreads: g(null == e2 ? void 0 : e2.findFragmentSpreads), lookup: g(null == e2 ? void 0 : e2.lookup), transform: g(null == e2 ? void 0 : e2.transform) } });
  } : void 0, y = false !== globalThis.__DEV__ ? $ : void 0;
  function $() {
    return { cache: { fragmentQueryDocuments: g(this.getFragmentDoc) } };
  }
  function g(e2) {
    return e2 && "dirtyKey" in e2 ? e2.size : void 0;
  }
  function v(e2) {
    return null != e2;
  }
  function k(e2) {
    return (function e3(t2) {
      return t2 ? (0, d.p)((0, d.p)([g(null == t2 ? void 0 : t2.performWork)], e3(null == t2 ? void 0 : t2.left), true), e3(null == t2 ? void 0 : t2.right), true).filter(v) : [];
    })(e2).map(function(e3) {
      return { cache: e3 };
    });
  }
  e.s(["U", 0, y, "s", 0, h, "e", 0, I, "c", 0, function(e2, t2) {
    m[e2] = t2;
  }], 799523);
}, 242419, (e) => {
  "use strict";
  var t = Array.isArray;
  e.s(["o", 0, t, "e", 0, function(e2) {
    return Array.isArray(e2) && e2.length > 0;
  }]);
}, 223289, (e) => {
  "use strict";
  e.i(868681);
  var t = e.i(522001), i = "ReactNative" == (0, t.f)(function() {
    return navigator.product;
  }), r = "function" == typeof WeakMap && !(i && !e.g.HermesInternal), n = "function" == typeof WeakSet, o = "function" == typeof Symbol && "function" == typeof Symbol.for, a = o && Symbol.asyncIterator, s = "function" == typeof (0, t.f)(function() {
    return window.document.createElement;
  }), u = (0, t.f)(function() {
    return navigator.userAgent.indexOf("jsdom") >= 0;
  }) || false, c = (s || i) && !u;
  e.s(["c", 0, a, "q", 0, s, "z", 0, c, "Z", 0, o, "u", 0, r, "N", 0, n]);
}, 927371, (e) => {
  "use strict";
  e.s(["f", 0, function() {
    for (var e2 = [], t = 0; t < arguments.length; t++) e2[t] = arguments[t];
    var i = /* @__PURE__ */ Object.create(null);
    return e2.forEach(function(e3) {
      e3 && Object.keys(e3).forEach(function(t2) {
        var r = e3[t2];
        void 0 !== r && (i[t2] = r);
      });
    }), i;
  }]);
}, 511922, (e) => {
  "use strict";
  var t = e.i(130101);
  e.s(["f", 0, function(e2) {
    var i;
    return false !== globalThis.__DEV__ && (i = /* @__PURE__ */ new Set([e2])).forEach(function(e3) {
      (0, t.f)(e3) && (function(e4) {
        if (false !== globalThis.__DEV__ && !Object.isFrozen(e4)) try {
          Object.freeze(e4);
        } catch (e5) {
          if (e5 instanceof TypeError) return null;
          throw e5;
        }
        return e4;
      })(e3) === e3 && Object.getOwnPropertyNames(e3).forEach(function(r) {
        (0, t.f)(e3[r]) && i.add(e3[r]);
      });
    }), e2;
  }]);
}, 669570, (e) => {
  "use strict";
  var t = e.i(189280), i = e.i(927371);
  e.s(["f", 0, function(e2, r) {
    return (0, i.f)(e2, r, r.variables && { variables: (0, i.f)((0, t.u)((0, t.u)({}, e2 && e2.variables), r.variables)) });
  }]);
}, 130101, (e) => {
  "use strict";
  e.s(["f", 0, function(e2) {
    return null !== e2 && "object" == typeof e2;
  }]);
}, 369547, 898173, 822025, 606775, (e) => {
  "use strict";
  let t;
  var i, r = e.i(189280);
  let n = () => /* @__PURE__ */ Object.create(null), { forEach: o, slice: a } = Array.prototype, { hasOwnProperty: s } = Object.prototype;
  class u {
    constructor(e2 = true, t2 = n) {
      this.weakness = e2, this.makeData = t2;
    }
    lookup(...e2) {
      return this.lookupArray(e2);
    }
    lookupArray(e2) {
      let t2 = this;
      return o.call(e2, (e3) => t2 = t2.getChildTrie(e3)), s.call(t2, "data") ? t2.data : t2.data = this.makeData(a.call(e2));
    }
    peek(...e2) {
      return this.peekArray(e2);
    }
    peekArray(e2) {
      let t2 = this;
      for (let i2 = 0, r2 = e2.length; t2 && i2 < r2; ++i2) {
        let r3 = this.weakness && c(e2[i2]) ? t2.weak : t2.strong;
        t2 = r3 && r3.get(e2[i2]);
      }
      return t2 && t2.data;
    }
    getChildTrie(e2) {
      let t2 = this.weakness && c(e2) ? this.weak || (this.weak = /* @__PURE__ */ new WeakMap()) : this.strong || (this.strong = /* @__PURE__ */ new Map()), i2 = t2.get(e2);
      return i2 || t2.set(e2, i2 = new u(this.weakness, this.makeData)), i2;
    }
  }
  function c(e2) {
    switch (typeof e2) {
      case "object":
        if (null === e2) break;
      case "function":
        return true;
    }
    return false;
  }
  var d = e.i(544128);
  let l = null, p = {}, f = 1;
  function m(e2) {
    try {
      return e2();
    } catch (e3) {
    }
  }
  let h = "@wry/context:Slot", I = m(() => globalThis) || m(() => e.g) || /* @__PURE__ */ Object.create(null), y = I[h] || Array[h] || (function(e2) {
    try {
      Object.defineProperty(I, h, { value: e2, enumerable: false, writable: false, configurable: true });
    } finally {
      return e2;
    }
  })(class {
    constructor() {
      this.id = ["slot", f++, Date.now(), Math.random().toString(36).slice(2)].join(":");
    }
    hasValue() {
      for (let e2 = l; e2; e2 = e2.parent) if (this.id in e2.slots) {
        let t2 = e2.slots[this.id];
        if (t2 === p) break;
        return e2 !== l && (l.slots[this.id] = t2), true;
      }
      return l && (l.slots[this.id] = p), false;
    }
    getValue() {
      if (this.hasValue()) return l.slots[this.id];
    }
    withValue(e2, t2, i2, r2) {
      let n2 = { __proto__: null, [this.id]: e2 }, o2 = l;
      l = { parent: o2, slots: n2 };
      try {
        return t2.apply(r2, i2);
      } finally {
        l = o2;
      }
    }
    static bind(e2) {
      let t2 = l;
      return function() {
        let i2 = l;
        try {
          return l = t2, e2.apply(this, arguments);
        } finally {
          l = i2;
        }
      };
    }
    static noContext(e2, t2, i2) {
      if (!l) return e2.apply(i2, t2);
      {
        let r2 = l;
        try {
          return l = null, e2.apply(i2, t2);
        } finally {
          l = r2;
        }
      }
    }
  });
  e.s(["f", 0, y], 898173);
  let { bind: $, noContext: g } = y, v = new y(), { hasOwnProperty: k } = Object.prototype, b = Array.from || function(e2) {
    let t2 = [];
    return e2.forEach((e3) => t2.push(e3)), t2;
  };
  function w(e2) {
    let { unsubscribe: t2 } = e2;
    "function" == typeof t2 && (e2.unsubscribe = void 0, t2());
  }
  let D = [];
  function T(e2, t2) {
    if (!e2) throw Error(t2 || "assertion failure");
  }
  function S(e2, t2) {
    let i2 = e2.length;
    return i2 > 0 && i2 === t2.length && e2[i2 - 1] === t2[i2 - 1];
  }
  function _(e2) {
    switch (e2.length) {
      case 0:
        throw Error("unknown value");
      case 1:
        return e2[0];
      case 2:
        throw e2[1];
    }
  }
  class F {
    constructor(e2) {
      this.fn = e2, this.parents = /* @__PURE__ */ new Set(), this.childValues = /* @__PURE__ */ new Map(), this.dirtyChildren = null, this.dirty = true, this.recomputing = false, this.value = [], this.deps = null, ++F.count;
    }
    peek() {
      if (1 === this.value.length && !A(this)) return C(this), this.value[0];
    }
    recompute(e2) {
      var t2, i2, r2;
      return T(!this.recomputing, "already recomputing"), C(this), A(this) ? (t2 = this, i2 = e2, M(t2), v.withValue(t2, E, [t2, i2]), (function(e3, t3) {
        if ("function" == typeof e3.subscribe) try {
          w(e3), e3.unsubscribe = e3.subscribe.apply(null, t3);
        } catch (t4) {
          return e3.setDirty(), false;
        }
        return true;
      })(t2, i2) && ((r2 = t2).dirty = false, A(r2) || (function(e3) {
        P(e3, O);
      })(r2)), _(t2.value)) : _(this.value);
    }
    setDirty() {
      var e2;
      this.dirty || (this.dirty = true, e2 = this, P(e2, N), w(this));
    }
    dispose() {
      this.setDirty(), M(this), P(this, (e2, t2) => {
        e2.setDirty(), x(e2, this);
      });
    }
    forget() {
      this.dispose();
    }
    dependOn(e2) {
      e2.add(this), this.deps || (this.deps = D.pop() || /* @__PURE__ */ new Set()), this.deps.add(e2);
    }
    forgetDeps() {
      this.deps && (b(this.deps).forEach((e2) => e2.delete(this)), this.deps.clear(), D.push(this.deps), this.deps = null);
    }
  }
  function C(e2) {
    let t2 = v.getValue();
    if (t2) return e2.parents.add(t2), t2.childValues.has(e2) || t2.childValues.set(e2, []), A(e2) ? N(t2, e2) : O(t2, e2), t2;
  }
  function E(e2, t2) {
    let i2;
    e2.recomputing = true;
    let { normalizeResult: r2 } = e2;
    r2 && 1 === e2.value.length && (i2 = e2.value.slice(0)), e2.value.length = 0;
    try {
      if (e2.value[0] = e2.fn.apply(null, t2), r2 && i2 && !S(i2, e2.value)) try {
        e2.value[0] = r2(e2.value[0], i2[0]);
      } catch (e3) {
      }
    } catch (t3) {
      e2.value[1] = t3;
    }
    e2.recomputing = false;
  }
  function A(e2) {
    return e2.dirty || !!(e2.dirtyChildren && e2.dirtyChildren.size);
  }
  F.count = 0;
  function P(e2, t2) {
    let i2 = e2.parents.size;
    if (i2) {
      let r2 = b(e2.parents);
      for (let n2 = 0; n2 < i2; ++n2) t2(r2[n2], e2);
    }
  }
  function N(e2, t2) {
    T(e2.childValues.has(t2)), T(A(t2));
    let i2 = !A(e2);
    if (e2.dirtyChildren) {
      if (e2.dirtyChildren.has(t2)) return;
    } else e2.dirtyChildren = D.pop() || /* @__PURE__ */ new Set();
    e2.dirtyChildren.add(t2), i2 && P(e2, N);
  }
  function O(e2, t2) {
    T(e2.childValues.has(t2)), T(!A(t2));
    let i2 = e2.childValues.get(t2);
    0 === i2.length ? e2.childValues.set(t2, t2.value.slice(0)) : S(i2, t2.value) || e2.setDirty(), R(e2, t2), A(e2) || P(e2, O);
  }
  function R(e2, t2) {
    let i2 = e2.dirtyChildren;
    i2 && (i2.delete(t2), 0 === i2.size && (D.length < 100 && D.push(i2), e2.dirtyChildren = null));
  }
  function M(e2) {
    e2.childValues.size > 0 && e2.childValues.forEach((t2, i2) => {
      x(e2, i2);
    }), e2.forgetDeps(), T(null === e2.dirtyChildren);
  }
  function x(e2, t2) {
    t2.parents.delete(e2), e2.childValues.delete(t2), R(e2, t2);
  }
  let G = { setDirty: true, dispose: true, forget: true };
  function U(...e2) {
    return (t || (t = new u("function" == typeof WeakMap))).lookupArray(e2);
  }
  e.s(["f", 0, function(e2) {
    let t2 = /* @__PURE__ */ new Map(), i2 = e2 && e2.subscribe;
    function r2(e3) {
      let r3 = v.getValue();
      if (r3) {
        let n2 = t2.get(e3);
        n2 || t2.set(e3, n2 = /* @__PURE__ */ new Set()), r3.dependOn(n2), "function" == typeof i2 && (w(n2), n2.unsubscribe = i2(e3));
      }
    }
    return r2.dirty = function(e3, i3) {
      let r3 = t2.get(e3);
      if (r3) {
        let n2 = i3 && k.call(G, i3) ? i3 : "setDirty";
        b(r3).forEach((e4) => e4[n2]()), t2.delete(e3), w(r3);
      }
    }, r2;
  }], 822025);
  let L = /* @__PURE__ */ new Set();
  e.s(["f", 0, function(e2, { max: t2 = 65536, keyArgs: i2, makeCacheKey: r2 = U, normalizeResult: n2, subscribe: o2, cache: a2 = d.f } = /* @__PURE__ */ Object.create(null)) {
    let s2 = "function" == typeof a2 ? new a2(t2, (e3) => e3.dispose()) : a2, u2 = function() {
      let t3 = r2.apply(null, i2 ? i2.apply(null, arguments) : arguments);
      if (void 0 === t3) return e2.apply(null, arguments);
      let a3 = s2.get(t3);
      a3 || (s2.set(t3, a3 = new F(e2)), a3.normalizeResult = n2, a3.subscribe = o2, a3.forget = () => s2.delete(t3));
      let u3 = a3.recompute(Array.prototype.slice.call(arguments));
      return s2.set(t3, a3), L.add(s2), v.hasValue() || (L.forEach((e3) => e3.clean()), L.clear()), u3;
    };
    function c2(e3) {
      let t3 = e3 && s2.get(e3);
      t3 && t3.setDirty();
    }
    function l2(e3) {
      let t3 = e3 && s2.get(e3);
      if (t3) return t3.peek();
    }
    function p2(e3) {
      return !!e3 && s2.delete(e3);
    }
    return Object.defineProperty(u2, "size", { get: () => s2.size, configurable: false, enumerable: false }), Object.freeze(u2.options = { max: t2, keyArgs: i2, makeCacheKey: r2, normalizeResult: n2, subscribe: o2, cache: s2 }), u2.dirtyKey = c2, u2.dirty = function() {
      c2(r2.apply(null, arguments));
    }, u2.peekKey = l2, u2.peek = function() {
      return l2(r2.apply(null, arguments));
    }, u2.forgetKey = p2, u2.forget = function() {
      return p2(r2.apply(null, arguments));
    }, u2.makeCacheKey = r2, u2.getKey = i2 ? function() {
      return r2.apply(null, i2.apply(null, arguments));
    } : r2, Object.freeze(u2);
  }], 606775), e.i(868681);
  var q = e.i(5578), B = e.i(465698), V = /* @__PURE__ */ Symbol.for("apollo.deprecations"), j = /* @__PURE__ */ Symbol.for("apollo.deprecations.slot"), W = B.f, z = null != (i = W[j]) ? i : W[j] = new y();
  function K(e2, t2) {
    W[V] || (z.getValue() || []).includes(e2) || t2();
  }
  e.s(["K", 0, function(e2) {
    for (var t2 = [], i2 = 1; i2 < arguments.length; i2++) t2[i2 - 1] = arguments[i2];
    return z.withValue.apply(z, (0, r.p)([Array.isArray(e2) ? e2 : [e2]], t2, false));
  }, "J", 0, K, "d", 0, function(e2, t2, i2, r2) {
    void 0 === r2 && (r2 = "Please remove this option."), K(t2, function() {
      t2 in e2 && false !== globalThis.__DEV__ && q.k.warn(103, i2, t2, r2);
    });
  }], 369547);
}, 868681, 999849, 522001, 489840, 783874, 410125, 5578, (e) => {
  "use strict";
  var t, i = e.i(189280), r = "Invariant Violation", n = Object.setPrototypeOf, o = void 0 === n ? function(e2, t2) {
    return e2.__proto__ = t2, e2;
  } : n, a = (function(e2) {
    function t2(i2) {
      void 0 === i2 && (i2 = r);
      var n2 = e2.call(this, "number" == typeof i2 ? r + ": " + i2 + " (see https://github.com/apollographql/invariant-packages)" : i2) || this;
      return n2.framesToPop = 1, n2.name = r, o(n2, t2.prototype), n2;
    }
    return (0, i.w)(t2, e2), t2;
  })(Error);
  function s(e2, t2) {
    if (!e2) throw new a(t2);
  }
  var u = ["debug", "log", "warn", "error", "silent"], c = u.indexOf("log");
  function d(e2) {
    return function() {
      if (u.indexOf(e2) >= c) return (console[e2] || console.log).apply(console, arguments);
    };
  }
  (t = s || (s = {})).debug = d("debug"), t.log = d("log"), t.warn = d("warn"), t.error = d("error");
  var l = "3.14.1";
  function p(e2) {
    try {
      return e2();
    } catch (e3) {
    }
  }
  e.s(["f", 0, l], 999849), e.s(["f", 0, p], 522001);
  let f = p(function() {
    return globalThis;
  }) || p(function() {
    return window;
  }) || p(function() {
    return self;
  }) || p(function() {
    return e.g;
  }) || p(function() {
    return p.constructor("return this")();
  });
  e.s(["f", 0, f], 489840);
  var m = /* @__PURE__ */ new Map();
  function h(e2) {
    var t2 = m.get(e2) || 1;
    return m.set(e2, t2 + 1), "".concat(e2, ":").concat(t2, ":").concat(Math.random().toString(36).slice(2));
  }
  function I(e2, t2) {
    void 0 === t2 && (t2 = 0);
    var i2 = h("stringifyForDisplay");
    return JSON.stringify(e2, function(e3, t3) {
      return void 0 === t3 ? i2 : t3;
    }, t2).split(JSON.stringify(i2)).join("<undefined>");
  }
  function y(e2) {
    return function(t2) {
      for (var i2 = [], r2 = 1; r2 < arguments.length; r2++) i2[r2 - 1] = arguments[r2];
      if ("number" == typeof t2) {
        var n2 = t2;
        (t2 = k(n2)) || (t2 = b(n2, i2), i2 = []);
      }
      e2.apply(void 0, [t2].concat(i2));
    };
  }
  e.s(["f", 0, h], 783874), e.s(["f", 0, I], 410125);
  var $ = Object.assign(function(e2, t2) {
    for (var i2 = [], r2 = 2; r2 < arguments.length; r2++) i2[r2 - 2] = arguments[r2];
    e2 || s(e2, k(t2, i2) || b(t2, i2));
  }, { debug: y(s.debug), log: y(s.log), warn: y(s.warn), error: y(s.error) }), g = /* @__PURE__ */ Symbol.for("ApolloErrorMessageHandler_" + l);
  function v(e2) {
    if ("string" == typeof e2) return e2;
    try {
      return I(e2, 2).slice(0, 1e3);
    } catch (e3) {
      return "<non-serializable>";
    }
  }
  function k(e2, t2) {
    if (void 0 === t2 && (t2 = []), e2) return f[g] && f[g](e2, t2.map(v));
  }
  function b(e2, t2) {
    if (void 0 === t2 && (t2 = []), e2) return "An error occurred! For more details, see the full error text at https://go.apollo.dev/c/err#".concat(encodeURIComponent(JSON.stringify({ version: l, message: e2, args: t2.map(v) })));
  }
  e.s(["k", 0, $, "b", 0, function(e2) {
    for (var t2 = [], i2 = 1; i2 < arguments.length; i2++) t2[i2 - 1] = arguments[i2];
    return new a(k(e2, t2) || b(e2, t2));
  }], 5578), e.s([], 868681);
}, 126452, (e) => {
  "use strict";
  e.i(868681);
  var t = e.i(5578), i = e.i(502088), r = e.i(206699);
  function n(e2, t2, r2) {
    var n2 = new Set(e2), o = n2.size;
    return (0, i.c)(t2, { Directive: function(e3) {
      if (n2.delete(e3.name.value) && (!r2 || !n2.size)) return i.z;
    } }), r2 ? !n2.size : n2.size < o;
  }
  e.s(["$", 0, function(e2) {
    var i2, n2, o = null == (i2 = e2.directives) ? void 0 : i2.find(function(e3) {
      return "unmask" === e3.name.value;
    });
    if (!o) return "mask";
    var a = null == (n2 = o.arguments) ? void 0 : n2.find(function(e3) {
      return "mode" === e3.name.value;
    });
    return (false !== globalThis.__DEV__ && a && (a.value.kind === r.f.VARIABLE ? false !== globalThis.__DEV__ && t.k.warn(109) : a.value.kind !== r.f.STRING ? false !== globalThis.__DEV__ && t.k.warn(110) : "migrate" !== a.value.value && false !== globalThis.__DEV__ && t.k.warn(111, a.value.value)), a && "value" in a.value && "migrate" === a.value.value) ? "migrate" : "unmask";
  }, "p", 0, function(e2) {
    return e2 && n(["client", "export"], e2, true);
  }, "f", 0, n, "o", 0, function(e2, i2) {
    var r2, n2, o = e2.directives;
    return !o || !o.length || (n2 = [], (r2 = o) && r2.length && r2.forEach(function(e3) {
      if ("skip" === (i3 = e3.name.value) || "include" === i3) {
        var i3, r3 = e3.arguments, o2 = e3.name.value;
        (0, t.k)(r3 && 1 === r3.length, 106, o2);
        var a = r3[0];
        (0, t.k)(a.name && "if" === a.name.value, 107, o2);
        var s = a.value;
        (0, t.k)(s && ("Variable" === s.kind || "BooleanValue" === s.kind), 108, o2), n2.push({ directive: e3, ifArgument: a });
      }
    }), n2).every(function(e3) {
      var r3 = e3.directive, n3 = e3.ifArgument, o2 = false;
      return "Variable" === n3.value.kind ? (o2 = i2 && i2[n3.value.name.value], (0, t.k)(void 0 !== o2, 105, r3.name.value)) : o2 = n3.value.value, "skip" === r3.name.value ? !o2 : o2;
    });
  }]);
}, 686384, (e) => {
  "use strict";
  var t = e.i(189280);
  e.i(868681);
  var i = e.i(5578), r = e.i(502088);
  e.s(["a", 0, function(e2) {
    void 0 === e2 && (e2 = []);
    var t2 = {};
    return e2.forEach(function(e3) {
      t2[e3.name.value] = e3;
    }), t2;
  }, "I", 0, function(e2, t2) {
    switch (e2.kind) {
      case "InlineFragment":
        return e2;
      case "FragmentSpread":
        var r2 = e2.name.value;
        if ("function" == typeof t2) return t2(r2);
        var n = t2 && t2[r2];
        return (0, i.k)(n, 114, r2), n || null;
      default:
        return null;
    }
  }, "C", 0, function(e2, r2) {
    var n = r2, o = [];
    return e2.definitions.forEach(function(e3) {
      if ("OperationDefinition" === e3.kind) throw (0, i.b)(112, e3.operation, e3.name ? " named '".concat(e3.name.value, "'") : "");
      "FragmentDefinition" === e3.kind && o.push(e3);
    }), void 0 === n && ((0, i.k)(1 === o.length, 113, o.length), n = o[0].name.value), (0, t.u)((0, t.u)({}, e2), { definitions: (0, t.p)([{ kind: "OperationDefinition", operation: "query", selectionSet: { kind: "SelectionSet", selections: [{ kind: "FragmentSpread", name: { kind: "Name", value: n } }] } }], e2.definitions, true) });
  }, "P", 0, function(e2) {
    var t2 = true;
    return (0, r.c)(e2, { FragmentSpread: function(e3) {
      if (!(t2 = !!e3.directives && e3.directives.some(function(e4) {
        return "unmask" === e4.name.value;
      }))) return r.z;
    } }), t2;
  }]);
}, 915301, 228117, 356776, (e) => {
  "use strict";
  e.i(868681);
  var t, i = e.i(5578), r = e.i(130101), n = e.i(686384), o = e.i(336904), a = e.i(506044), s = e.i(799523), u = Object.assign(function(e2) {
    return JSON.stringify(e2, c);
  }, { reset: function() {
    t = new o.m(a.f.canonicalStringify || 1e3);
  } });
  function c(e2, i2) {
    if (i2 && "object" == typeof i2) {
      var r2 = Object.getPrototypeOf(i2);
      if (r2 === Object.prototype || null === r2) {
        var n2 = Object.keys(i2);
        if (n2.every(d)) return i2;
        var o2 = JSON.stringify(n2), a2 = t.get(o2);
        if (!a2) {
          n2.sort();
          var s2 = JSON.stringify(n2);
          a2 = t.get(s2) || n2, t.set(o2, a2), t.set(s2, a2);
        }
        var u2 = Object.create(r2);
        return a2.forEach(function(e3) {
          u2[e3] = i2[e3];
        }), u2;
      }
    }
    return i2;
  }
  function d(e2, t2, i2) {
    return 0 === t2 || i2[t2 - 1] <= e2;
  }
  function l(e2, t2, r2, n2) {
    if ("IntValue" === r2.kind || "FloatValue" === r2.kind) e2[t2.value] = Number(r2.value);
    else if ("BooleanValue" === r2.kind || "StringValue" === r2.kind) e2[t2.value] = r2.value;
    else if ("ObjectValue" === r2.kind) {
      var o2 = {};
      r2.fields.map(function(e3) {
        return l(o2, e3.name, e3.value, n2);
      }), e2[t2.value] = o2;
    } else if ("Variable" === r2.kind) {
      var a2 = (n2 || {})[r2.name.value];
      e2[t2.value] = a2;
    } else if ("ListValue" === r2.kind) e2[t2.value] = r2.values.map(function(e3) {
      var i2 = {};
      return l(i2, t2, e3, n2), i2[t2.value];
    });
    else if ("EnumValue" === r2.kind) e2[t2.value] = r2.value;
    else if ("NullValue" === r2.kind) e2[t2.value] = null;
    else throw (0, i.b)(123, t2.value, r2.kind);
  }
  false !== globalThis.__DEV__ && (0, s.c)("canonicalStringify", function() {
    return t.size;
  }), u.reset(), e.s(["f", 0, u], 228117);
  var p = ["connection", "include", "skip", "client", "rest", "export", "nonreactive"], f = u, m = Object.assign(function(e2, t2, i2) {
    if (t2 && i2 && i2.connection && i2.connection.key) if (!i2.connection.filter || !(i2.connection.filter.length > 0)) return i2.connection.key;
    else {
      var r2 = i2.connection.filter ? i2.connection.filter : [];
      r2.sort();
      var n2 = {};
      return r2.forEach(function(e3) {
        n2[e3] = t2[e3];
      }), "".concat(i2.connection.key, "(").concat(f(n2), ")");
    }
    var o2 = e2;
    if (t2) {
      var a2 = f(t2);
      o2 += "(".concat(a2, ")");
    }
    return i2 && Object.keys(i2).forEach(function(e3) {
      -1 === p.indexOf(e3) && (i2[e3] && Object.keys(i2[e3]).length ? o2 += "@".concat(e3, "(").concat(f(i2[e3]), ")") : o2 += "@".concat(e3));
    }), o2;
  }, { setStringify: function(e2) {
    var t2 = f;
    return f = e2, t2;
  } });
  function h(e2) {
    return e2.alias ? e2.alias.value : e2.name.value;
  }
  function I(e2) {
    return "Field" === e2.kind;
  }
  function y(e2) {
    (0, i.k)(e2 && "Document" === e2.kind, 115);
    var t2 = e2.definitions.filter(function(e3) {
      return "FragmentDefinition" !== e3.kind;
    }).map(function(e3) {
      if ("OperationDefinition" !== e3.kind) throw (0, i.b)(116, e3.kind);
      return e3;
    });
    return (0, i.k)(t2.length <= 1, 117, t2.length), e2;
  }
  function $(e2) {
    return y(e2), e2.definitions.filter(function(e3) {
      return "OperationDefinition" === e3.kind;
    })[0];
  }
  e.s(["L", 0, function(e2, t2) {
    if (e2.arguments && e2.arguments.length) {
      var i2 = {};
      return e2.arguments.forEach(function(e3) {
        return l(i2, e3.name, e3.value, t2);
      }), i2;
    }
    return null;
  }, "R", 0, m, "K", 0, function e2(t2, i2, r2) {
    for (var o2, a2 = 0, s2 = i2.selections; a2 < s2.length; a2++) {
      var u2 = s2[a2];
      if (I(u2)) {
        if ("__typename" === u2.name.value) return t2[h(u2)];
      } else o2 ? o2.push(u2) : o2 = [u2];
    }
    if ("string" == typeof t2.__typename) return t2.__typename;
    if (o2) for (var c2 = 0, d2 = o2; c2 < d2.length; c2++) {
      var u2 = d2[c2], l2 = e2(t2, (0, n.I)(u2, r2).selectionSet, r2);
      if ("string" == typeof l2) return l2;
    }
  }, "Y", 0, function(e2) {
    return (0, r.f)(e2) && "Document" === e2.kind && Array.isArray(e2.definitions);
  }, "C", 0, I, "p", 0, function(e2) {
    return "InlineFragment" === e2.kind;
  }, "G", 0, function(e2) {
    return !!(e2 && "object" == typeof e2 && "string" == typeof e2.__ref);
  }, "m", 0, function(e2) {
    return { __ref: String(e2) };
  }, "B", 0, h, "_", 0, function(e2, t2) {
    var i2 = null;
    e2.directives && (i2 = {}, e2.directives.forEach(function(e3) {
      i2[e3.name.value] = {}, e3.arguments && e3.arguments.forEach(function(r3) {
        var n2 = r3.name, o2 = r3.value;
        return l(i2[e3.name.value], n2, o2, t2);
      });
    }));
    var r2 = null;
    return e2.arguments && e2.arguments.length && (r2 = {}, e2.arguments.forEach(function(e3) {
      var i3 = e3.name, n2 = e3.value;
      return l(r2, i3, n2, t2);
    })), m(e2.name.value, r2, i2);
  }, "P", 0, l], 356776), e.s(["$", 0, y, "M", 0, function(e2) {
    var t2 = /* @__PURE__ */ Object.create(null), i2 = e2 && e2.variableDefinitions;
    return i2 && i2.length && i2.forEach(function(e3) {
      e3.defaultValue && l(t2, e3.variable.name, e3.defaultValue);
    }), t2;
  }, "g", 0, function(e2) {
    (0, i.k)("Document" === e2.kind, 119), (0, i.k)(e2.definitions.length <= 1, 120);
    var t2 = e2.definitions[0];
    return (0, i.k)("FragmentDefinition" === t2.kind, 121), t2;
  }, "x", 0, function(e2) {
    return e2.definitions.filter(function(e3) {
      return "FragmentDefinition" === e3.kind;
    });
  }, "j", 0, function(e2) {
    y(e2);
    for (var t2, r2 = 0, n2 = e2.definitions; r2 < n2.length; r2++) {
      var o2 = n2[r2];
      if ("OperationDefinition" === o2.kind) {
        var a2 = o2.operation;
        if ("query" === a2 || "mutation" === a2 || "subscription" === a2) return o2;
      }
      "FragmentDefinition" !== o2.kind || t2 || (t2 = o2);
    }
    if (t2) return t2;
    throw (0, i.b)(122);
  }, "L", 0, $, "n", 0, function(e2) {
    return e2.definitions.filter(function(e3) {
      return "OperationDefinition" === e3.kind && !!e3.name;
    }).map(function(e3) {
      return e3.name.value;
    })[0] || null;
  }, "N", 0, function(e2) {
    var t2 = $(e2);
    return (0, i.k)(t2 && "query" === t2.operation, 118), t2;
  }], 915301);
}, 556034, 698377, (e) => {
  "use strict";
  e.s(["f", 0, function(e2, t2, i2) {
    var r = [];
    e2.forEach(function(e3) {
      return e3[t2] && r.push(e3);
    }), r.forEach(function(e3) {
      return e3[t2](i2);
    });
  }], 556034);
  var t = e.i(625945), i = e.i(223289);
  e.s(["f", 0, function(e2) {
    function r(i2) {
      Object.defineProperty(e2, i2, { value: t.f });
    }
    return i.Z && Symbol.species && r(Symbol.species), r("@@species"), e2;
  }], 698377);
}, 850438, (e) => {
  "use strict";
  e.s(["f", 0, function(e2) {
    return e2.catch(function() {
    }), e2;
  }]);
}, 524669, (e) => {
  "use strict";
  let { toString: t, hasOwnProperty: i } = Object.prototype, r = Function.prototype.toString, n = /* @__PURE__ */ new Map();
  function o(e2, o2) {
    try {
      return (function e3(n2, o3) {
        if (n2 === o3) return true;
        let s2 = t.call(n2);
        if (s2 !== t.call(o3)) return false;
        switch (s2) {
          case "[object Array]":
            if (n2.length !== o3.length) break;
          case "[object Object]": {
            if (c(n2, o3)) return true;
            let t2 = a(n2), r2 = a(o3), s3 = t2.length;
            if (s3 !== r2.length) return false;
            for (let e4 = 0; e4 < s3; ++e4) if (!i.call(o3, t2[e4])) return false;
            for (let i2 = 0; i2 < s3; ++i2) {
              let r3 = t2[i2];
              if (!e3(n2[r3], o3[r3])) return false;
            }
            return true;
          }
          case "[object Error]":
            return n2.name === o3.name && n2.message === o3.message;
          case "[object Number]":
            if (n2 != n2) return o3 != o3;
          case "[object Boolean]":
          case "[object Date]":
            return +n2 == +o3;
          case "[object RegExp]":
          case "[object String]":
            return n2 == `${o3}`;
          case "[object Map]":
          case "[object Set]": {
            if (n2.size !== o3.size) return false;
            if (c(n2, o3)) return true;
            let t2 = n2.entries(), i2 = "[object Map]" === s2;
            for (; ; ) {
              let r2 = t2.next();
              if (r2.done) break;
              let [n3, a2] = r2.value;
              if (!o3.has(n3) || i2 && !e3(a2, o3.get(n3))) return false;
            }
            return true;
          }
          case "[object Uint16Array]":
          case "[object Uint8Array]":
          case "[object Uint32Array]":
          case "[object Int32Array]":
          case "[object Int8Array]":
          case "[object Int16Array]":
          case "[object ArrayBuffer]":
            n2 = new Uint8Array(n2), o3 = new Uint8Array(o3);
          case "[object DataView]": {
            let e4 = n2.byteLength;
            if (e4 === o3.byteLength) for (; e4-- && n2[e4] === o3[e4]; ) ;
            return -1 === e4;
          }
          case "[object AsyncFunction]":
          case "[object GeneratorFunction]":
          case "[object AsyncGeneratorFunction]":
          case "[object Function]": {
            var d, l;
            let e4, t2 = r.call(n2);
            if (t2 !== r.call(o3)) return false;
            return d = t2, l = u, !((e4 = d.length - l.length) >= 0) || d.indexOf(l, e4) !== e4;
          }
        }
        return false;
      })(e2, o2);
    } finally {
      n.clear();
    }
  }
  function a(e2) {
    return Object.keys(e2).filter(s, e2);
  }
  function s(e2) {
    return void 0 !== this[e2];
  }
  let u = "{ [native code] }";
  function c(e2, t2) {
    let i2 = n.get(e2);
    if (i2) {
      if (i2.has(t2)) return true;
    } else n.set(e2, i2 = /* @__PURE__ */ new Set());
    return i2.add(t2), false;
  }
  e.s(["U", 0, o, "R", 0, o]);
}, 783015, (e) => {
  "use strict";
  let t = () => /* @__PURE__ */ Object.create(null), { forEach: i, slice: r } = Array.prototype, { hasOwnProperty: n } = Object.prototype;
  e.s(["f", 0, class e2 {
    constructor(e3 = true, i2 = t) {
      this.weakness = e3, this.makeData = i2;
    }
    lookup() {
      return this.lookupArray(arguments);
    }
    lookupArray(e3) {
      let t2 = this;
      return i.call(e3, (e4) => t2 = t2.getChildTrie(e4)), n.call(t2, "data") ? t2.data : t2.data = this.makeData(r.call(e3));
    }
    peek() {
      return this.peekArray(arguments);
    }
    peekArray(e3) {
      let t2 = this;
      for (let i2 = 0, r2 = e3.length; t2 && i2 < r2; ++i2) {
        let r3 = t2.mapFor(e3[i2], false);
        t2 = r3 && r3.get(e3[i2]);
      }
      return t2 && t2.data;
    }
    remove() {
      return this.removeArray(arguments);
    }
    removeArray(e3) {
      let t2;
      if (e3.length) {
        let i2 = e3[0], n2 = this.mapFor(i2, false), o = n2 && n2.get(i2);
        o && (t2 = o.removeArray(r.call(e3, 1)), o.data || o.weak || o.strong && o.strong.size || n2.delete(i2));
      } else t2 = this.data, delete this.data;
      return t2;
    }
    getChildTrie(t2) {
      let i2 = this.mapFor(t2, true), r2 = i2.get(t2);
      return r2 || i2.set(t2, r2 = new e2(this.weakness, this.makeData)), r2;
    }
    mapFor(e3, t2) {
      return this.weakness && (function(e4) {
        switch (typeof e4) {
          case "object":
            if (null === e4) break;
          case "function":
            return true;
        }
        return false;
      })(e3) ? this.weak || (t2 ? this.weak = /* @__PURE__ */ new WeakMap() : void 0) : this.strong || (t2 ? this.strong = /* @__PURE__ */ new Map() : void 0);
    }
  }]);
}, 159080, (e) => {
  "use strict";
  var t, i = e.i(189280), r = e.i(148418), n = e.i(442341), o = e.i(959570), a = e.i(206699), s = e.i(629730), u = e.i(417405), c = e.i(328262);
  let d = globalThis.process && 1 ? function(e2, t2) {
    return e2 instanceof t2;
  } : function(e2, t2) {
    if (e2 instanceof t2) return true;
    if ("object" == typeof e2 && null !== e2) {
      var i2;
      let r2 = t2.prototype[Symbol.toStringTag];
      if (r2 === (Symbol.toStringTag in e2 ? e2[Symbol.toStringTag] : null == (i2 = e2.constructor) ? void 0 : i2.name)) {
        let t3 = (0, c.f)(e2);
        throw Error(`Cannot use ${r2} "${t3}" from another module or realm.

Ensure that there is only one instance of "graphql" in the node_modules
directory. If different versions of "graphql" are the dependencies of other
relied on modules, use "resolutions" to ensure only one version is installed.

https://yarnpkg.com/en/docs/selective-version-resolutions

Duplicate "graphql" modules cannot be used at the same time since different
versions may have different capabilities and behavior. The data from one
version used in the function from another could produce confusing and
spurious results.`);
      }
    }
    return false;
  };
  class l {
    constructor(e2, t2 = "GraphQL request", i2 = { line: 1, column: 1 }) {
      "string" == typeof e2 || (0, u.f)(false, `Body must be a string. Received: ${(0, c.f)(e2)}.`), this.body = e2, this.name = t2, this.locationOffset = i2, this.locationOffset.line > 0 || (0, u.f)(false, "line in locationOffset is 1-indexed and must be positive."), this.locationOffset.column > 0 || (0, u.f)(false, "column in locationOffset is 1-indexed and must be positive.");
    }
    get [Symbol.toStringTag]() {
      return "Source";
    }
  }
  var p = e.i(100477);
  class f {
    constructor(e2, t2 = {}) {
      let { lexer: i2, ...r2 } = t2;
      if (i2) this._lexer = i2;
      else {
        let t3 = d(e2, l) ? e2 : new l(e2);
        this._lexer = new s.Y(t3);
      }
      this._options = r2, this._tokenCounter = 0;
    }
    get tokenCount() {
      return this._tokenCounter;
    }
    parseName() {
      let e2 = this.expectToken(p.f.NAME);
      return this.node(e2, { kind: a.f.NAME, value: e2.value });
    }
    parseDocument() {
      return this.node(this._lexer.token, { kind: a.f.DOCUMENT, definitions: this.many(p.f.SOF, this.parseDefinition, p.f.EOF) });
    }
    parseDefinition() {
      if (this.peek(p.f.BRACE_L)) return this.parseOperationDefinition();
      let e2 = this.peekDescription(), t2 = e2 ? this._lexer.lookahead() : this._lexer.token;
      if (e2 && t2.kind === p.f.BRACE_L) throw (0, r.f)(this._lexer.source, this._lexer.token.start, "Unexpected description, descriptions are not supported on shorthand queries.");
      if (t2.kind === p.f.NAME) {
        switch (t2.value) {
          case "schema":
            return this.parseSchemaDefinition();
          case "scalar":
            return this.parseScalarTypeDefinition();
          case "type":
            return this.parseObjectTypeDefinition();
          case "interface":
            return this.parseInterfaceTypeDefinition();
          case "union":
            return this.parseUnionTypeDefinition();
          case "enum":
            return this.parseEnumTypeDefinition();
          case "input":
            return this.parseInputObjectTypeDefinition();
          case "directive":
            return this.parseDirectiveDefinition();
        }
        switch (t2.value) {
          case "query":
          case "mutation":
          case "subscription":
            return this.parseOperationDefinition();
          case "fragment":
            return this.parseFragmentDefinition();
        }
        if (e2) throw (0, r.f)(this._lexer.source, this._lexer.token.start, "Unexpected description, only GraphQL definitions support descriptions.");
        if ("extend" === t2.value) return this.parseTypeSystemExtension();
      }
      throw this.unexpected(t2);
    }
    parseOperationDefinition() {
      let e2, t2 = this._lexer.token;
      if (this.peek(p.f.BRACE_L)) return this.node(t2, { kind: a.f.OPERATION_DEFINITION, operation: n.E.QUERY, description: void 0, name: void 0, variableDefinitions: [], directives: [], selectionSet: this.parseSelectionSet() });
      let i2 = this.parseDescription(), r2 = this.parseOperationType();
      return this.peek(p.f.NAME) && (e2 = this.parseName()), this.node(t2, { kind: a.f.OPERATION_DEFINITION, operation: r2, description: i2, name: e2, variableDefinitions: this.parseVariableDefinitions(), directives: this.parseDirectives(false), selectionSet: this.parseSelectionSet() });
    }
    parseOperationType() {
      let e2 = this.expectToken(p.f.NAME);
      switch (e2.value) {
        case "query":
          return n.E.QUERY;
        case "mutation":
          return n.E.MUTATION;
        case "subscription":
          return n.E.SUBSCRIPTION;
      }
      throw this.unexpected(e2);
    }
    parseVariableDefinitions() {
      return this.optionalMany(p.f.PAREN_L, this.parseVariableDefinition, p.f.PAREN_R);
    }
    parseVariableDefinition() {
      return this.node(this._lexer.token, { kind: a.f.VARIABLE_DEFINITION, description: this.parseDescription(), variable: this.parseVariable(), type: (this.expectToken(p.f.COLON), this.parseTypeReference()), defaultValue: this.expectOptionalToken(p.f.EQUALS) ? this.parseConstValueLiteral() : void 0, directives: this.parseConstDirectives() });
    }
    parseVariable() {
      let e2 = this._lexer.token;
      return this.expectToken(p.f.DOLLAR), this.node(e2, { kind: a.f.VARIABLE, name: this.parseName() });
    }
    parseSelectionSet() {
      return this.node(this._lexer.token, { kind: a.f.SELECTION_SET, selections: this.many(p.f.BRACE_L, this.parseSelection, p.f.BRACE_R) });
    }
    parseSelection() {
      return this.peek(p.f.SPREAD) ? this.parseFragment() : this.parseField();
    }
    parseField() {
      let e2, t2, i2 = this._lexer.token, r2 = this.parseName();
      return this.expectOptionalToken(p.f.COLON) ? (e2 = r2, t2 = this.parseName()) : t2 = r2, this.node(i2, { kind: a.f.FIELD, alias: e2, name: t2, arguments: this.parseArguments(false), directives: this.parseDirectives(false), selectionSet: this.peek(p.f.BRACE_L) ? this.parseSelectionSet() : void 0 });
    }
    parseArguments(e2) {
      let t2 = e2 ? this.parseConstArgument : this.parseArgument;
      return this.optionalMany(p.f.PAREN_L, t2, p.f.PAREN_R);
    }
    parseArgument(e2 = false) {
      let t2 = this._lexer.token, i2 = this.parseName();
      return this.expectToken(p.f.COLON), this.node(t2, { kind: a.f.ARGUMENT, name: i2, value: this.parseValueLiteral(e2) });
    }
    parseConstArgument() {
      return this.parseArgument(true);
    }
    parseFragment() {
      let e2 = this._lexer.token;
      this.expectToken(p.f.SPREAD);
      let t2 = this.expectOptionalKeyword("on");
      return !t2 && this.peek(p.f.NAME) ? this.node(e2, { kind: a.f.FRAGMENT_SPREAD, name: this.parseFragmentName(), directives: this.parseDirectives(false) }) : this.node(e2, { kind: a.f.INLINE_FRAGMENT, typeCondition: t2 ? this.parseNamedType() : void 0, directives: this.parseDirectives(false), selectionSet: this.parseSelectionSet() });
    }
    parseFragmentDefinition() {
      let e2 = this._lexer.token, t2 = this.parseDescription();
      return (this.expectKeyword("fragment"), true === this._options.allowLegacyFragmentVariables) ? this.node(e2, { kind: a.f.FRAGMENT_DEFINITION, description: t2, name: this.parseFragmentName(), variableDefinitions: this.parseVariableDefinitions(), typeCondition: (this.expectKeyword("on"), this.parseNamedType()), directives: this.parseDirectives(false), selectionSet: this.parseSelectionSet() }) : this.node(e2, { kind: a.f.FRAGMENT_DEFINITION, description: t2, name: this.parseFragmentName(), typeCondition: (this.expectKeyword("on"), this.parseNamedType()), directives: this.parseDirectives(false), selectionSet: this.parseSelectionSet() });
    }
    parseFragmentName() {
      if ("on" === this._lexer.token.value) throw this.unexpected();
      return this.parseName();
    }
    parseValueLiteral(e2) {
      let t2 = this._lexer.token;
      switch (t2.kind) {
        case p.f.BRACKET_L:
          return this.parseList(e2);
        case p.f.BRACE_L:
          return this.parseObject(e2);
        case p.f.INT:
          return this.advanceLexer(), this.node(t2, { kind: a.f.INT, value: t2.value });
        case p.f.FLOAT:
          return this.advanceLexer(), this.node(t2, { kind: a.f.FLOAT, value: t2.value });
        case p.f.STRING:
        case p.f.BLOCK_STRING:
          return this.parseStringLiteral();
        case p.f.NAME:
          switch (this.advanceLexer(), t2.value) {
            case "true":
              return this.node(t2, { kind: a.f.BOOLEAN, value: true });
            case "false":
              return this.node(t2, { kind: a.f.BOOLEAN, value: false });
            case "null":
              return this.node(t2, { kind: a.f.NULL });
            default:
              return this.node(t2, { kind: a.f.ENUM, value: t2.value });
          }
        case p.f.DOLLAR:
          if (e2) {
            if (this.expectToken(p.f.DOLLAR), this._lexer.token.kind === p.f.NAME) {
              let e3 = this._lexer.token.value;
              throw (0, r.f)(this._lexer.source, t2.start, `Unexpected variable "$${e3}" in constant value.`);
            }
            throw this.unexpected(t2);
          }
          return this.parseVariable();
        default:
          throw this.unexpected();
      }
    }
    parseConstValueLiteral() {
      return this.parseValueLiteral(true);
    }
    parseStringLiteral() {
      let e2 = this._lexer.token;
      return this.advanceLexer(), this.node(e2, { kind: a.f.STRING, value: e2.value, block: e2.kind === p.f.BLOCK_STRING });
    }
    parseList(e2) {
      let t2 = () => this.parseValueLiteral(e2);
      return this.node(this._lexer.token, { kind: a.f.LIST, values: this.any(p.f.BRACKET_L, t2, p.f.BRACKET_R) });
    }
    parseObject(e2) {
      let t2 = () => this.parseObjectField(e2);
      return this.node(this._lexer.token, { kind: a.f.OBJECT, fields: this.any(p.f.BRACE_L, t2, p.f.BRACE_R) });
    }
    parseObjectField(e2) {
      let t2 = this._lexer.token, i2 = this.parseName();
      return this.expectToken(p.f.COLON), this.node(t2, { kind: a.f.OBJECT_FIELD, name: i2, value: this.parseValueLiteral(e2) });
    }
    parseDirectives(e2) {
      let t2 = [];
      for (; this.peek(p.f.AT); ) t2.push(this.parseDirective(e2));
      return t2;
    }
    parseConstDirectives() {
      return this.parseDirectives(true);
    }
    parseDirective(e2) {
      let t2 = this._lexer.token;
      return this.expectToken(p.f.AT), this.node(t2, { kind: a.f.DIRECTIVE, name: this.parseName(), arguments: this.parseArguments(e2) });
    }
    parseTypeReference() {
      let e2, t2 = this._lexer.token;
      if (this.expectOptionalToken(p.f.BRACKET_L)) {
        let i2 = this.parseTypeReference();
        this.expectToken(p.f.BRACKET_R), e2 = this.node(t2, { kind: a.f.LIST_TYPE, type: i2 });
      } else e2 = this.parseNamedType();
      return this.expectOptionalToken(p.f.BANG) ? this.node(t2, { kind: a.f.NON_NULL_TYPE, type: e2 }) : e2;
    }
    parseNamedType() {
      return this.node(this._lexer.token, { kind: a.f.NAMED_TYPE, name: this.parseName() });
    }
    peekDescription() {
      return this.peek(p.f.STRING) || this.peek(p.f.BLOCK_STRING);
    }
    parseDescription() {
      if (this.peekDescription()) return this.parseStringLiteral();
    }
    parseSchemaDefinition() {
      let e2 = this._lexer.token, t2 = this.parseDescription();
      this.expectKeyword("schema");
      let i2 = this.parseConstDirectives(), r2 = this.many(p.f.BRACE_L, this.parseOperationTypeDefinition, p.f.BRACE_R);
      return this.node(e2, { kind: a.f.SCHEMA_DEFINITION, description: t2, directives: i2, operationTypes: r2 });
    }
    parseOperationTypeDefinition() {
      let e2 = this._lexer.token, t2 = this.parseOperationType();
      this.expectToken(p.f.COLON);
      let i2 = this.parseNamedType();
      return this.node(e2, { kind: a.f.OPERATION_TYPE_DEFINITION, operation: t2, type: i2 });
    }
    parseScalarTypeDefinition() {
      let e2 = this._lexer.token, t2 = this.parseDescription();
      this.expectKeyword("scalar");
      let i2 = this.parseName(), r2 = this.parseConstDirectives();
      return this.node(e2, { kind: a.f.SCALAR_TYPE_DEFINITION, description: t2, name: i2, directives: r2 });
    }
    parseObjectTypeDefinition() {
      let e2 = this._lexer.token, t2 = this.parseDescription();
      this.expectKeyword("type");
      let i2 = this.parseName(), r2 = this.parseImplementsInterfaces(), n2 = this.parseConstDirectives(), o2 = this.parseFieldsDefinition();
      return this.node(e2, { kind: a.f.OBJECT_TYPE_DEFINITION, description: t2, name: i2, interfaces: r2, directives: n2, fields: o2 });
    }
    parseImplementsInterfaces() {
      return this.expectOptionalKeyword("implements") ? this.delimitedMany(p.f.AMP, this.parseNamedType) : [];
    }
    parseFieldsDefinition() {
      return this.optionalMany(p.f.BRACE_L, this.parseFieldDefinition, p.f.BRACE_R);
    }
    parseFieldDefinition() {
      let e2 = this._lexer.token, t2 = this.parseDescription(), i2 = this.parseName(), r2 = this.parseArgumentDefs();
      this.expectToken(p.f.COLON);
      let n2 = this.parseTypeReference(), o2 = this.parseConstDirectives();
      return this.node(e2, { kind: a.f.FIELD_DEFINITION, description: t2, name: i2, arguments: r2, type: n2, directives: o2 });
    }
    parseArgumentDefs() {
      return this.optionalMany(p.f.PAREN_L, this.parseInputValueDef, p.f.PAREN_R);
    }
    parseInputValueDef() {
      let e2, t2 = this._lexer.token, i2 = this.parseDescription(), r2 = this.parseName();
      this.expectToken(p.f.COLON);
      let n2 = this.parseTypeReference();
      this.expectOptionalToken(p.f.EQUALS) && (e2 = this.parseConstValueLiteral());
      let o2 = this.parseConstDirectives();
      return this.node(t2, { kind: a.f.INPUT_VALUE_DEFINITION, description: i2, name: r2, type: n2, defaultValue: e2, directives: o2 });
    }
    parseInterfaceTypeDefinition() {
      let e2 = this._lexer.token, t2 = this.parseDescription();
      this.expectKeyword("interface");
      let i2 = this.parseName(), r2 = this.parseImplementsInterfaces(), n2 = this.parseConstDirectives(), o2 = this.parseFieldsDefinition();
      return this.node(e2, { kind: a.f.INTERFACE_TYPE_DEFINITION, description: t2, name: i2, interfaces: r2, directives: n2, fields: o2 });
    }
    parseUnionTypeDefinition() {
      let e2 = this._lexer.token, t2 = this.parseDescription();
      this.expectKeyword("union");
      let i2 = this.parseName(), r2 = this.parseConstDirectives(), n2 = this.parseUnionMemberTypes();
      return this.node(e2, { kind: a.f.UNION_TYPE_DEFINITION, description: t2, name: i2, directives: r2, types: n2 });
    }
    parseUnionMemberTypes() {
      return this.expectOptionalToken(p.f.EQUALS) ? this.delimitedMany(p.f.PIPE, this.parseNamedType) : [];
    }
    parseEnumTypeDefinition() {
      let e2 = this._lexer.token, t2 = this.parseDescription();
      this.expectKeyword("enum");
      let i2 = this.parseName(), r2 = this.parseConstDirectives(), n2 = this.parseEnumValuesDefinition();
      return this.node(e2, { kind: a.f.ENUM_TYPE_DEFINITION, description: t2, name: i2, directives: r2, values: n2 });
    }
    parseEnumValuesDefinition() {
      return this.optionalMany(p.f.BRACE_L, this.parseEnumValueDefinition, p.f.BRACE_R);
    }
    parseEnumValueDefinition() {
      let e2 = this._lexer.token, t2 = this.parseDescription(), i2 = this.parseEnumValueName(), r2 = this.parseConstDirectives();
      return this.node(e2, { kind: a.f.ENUM_VALUE_DEFINITION, description: t2, name: i2, directives: r2 });
    }
    parseEnumValueName() {
      if ("true" === this._lexer.token.value || "false" === this._lexer.token.value || "null" === this._lexer.token.value) throw (0, r.f)(this._lexer.source, this._lexer.token.start, `${m(this._lexer.token)} is reserved and cannot be used for an enum value.`);
      return this.parseName();
    }
    parseInputObjectTypeDefinition() {
      let e2 = this._lexer.token, t2 = this.parseDescription();
      this.expectKeyword("input");
      let i2 = this.parseName(), r2 = this.parseConstDirectives(), n2 = this.parseInputFieldsDefinition();
      return this.node(e2, { kind: a.f.INPUT_OBJECT_TYPE_DEFINITION, description: t2, name: i2, directives: r2, fields: n2 });
    }
    parseInputFieldsDefinition() {
      return this.optionalMany(p.f.BRACE_L, this.parseInputValueDef, p.f.BRACE_R);
    }
    parseTypeSystemExtension() {
      let e2 = this._lexer.lookahead();
      if (e2.kind === p.f.NAME) switch (e2.value) {
        case "schema":
          return this.parseSchemaExtension();
        case "scalar":
          return this.parseScalarTypeExtension();
        case "type":
          return this.parseObjectTypeExtension();
        case "interface":
          return this.parseInterfaceTypeExtension();
        case "union":
          return this.parseUnionTypeExtension();
        case "enum":
          return this.parseEnumTypeExtension();
        case "input":
          return this.parseInputObjectTypeExtension();
        case "directive":
          if (this._options.experimentalDirectivesOnDirectiveDefinitions) return this.parseDirectiveDefinitionExtension();
      }
      throw this.unexpected(e2);
    }
    parseSchemaExtension() {
      let e2 = this._lexer.token;
      this.expectKeyword("extend"), this.expectKeyword("schema");
      let t2 = this.parseConstDirectives(), i2 = this.optionalMany(p.f.BRACE_L, this.parseOperationTypeDefinition, p.f.BRACE_R);
      if (0 === t2.length && 0 === i2.length) throw this.unexpected();
      return this.node(e2, { kind: a.f.SCHEMA_EXTENSION, directives: t2, operationTypes: i2 });
    }
    parseScalarTypeExtension() {
      let e2 = this._lexer.token;
      this.expectKeyword("extend"), this.expectKeyword("scalar");
      let t2 = this.parseName(), i2 = this.parseConstDirectives();
      if (0 === i2.length) throw this.unexpected();
      return this.node(e2, { kind: a.f.SCALAR_TYPE_EXTENSION, name: t2, directives: i2 });
    }
    parseObjectTypeExtension() {
      let e2 = this._lexer.token;
      this.expectKeyword("extend"), this.expectKeyword("type");
      let t2 = this.parseName(), i2 = this.parseImplementsInterfaces(), r2 = this.parseConstDirectives(), n2 = this.parseFieldsDefinition();
      if (0 === i2.length && 0 === r2.length && 0 === n2.length) throw this.unexpected();
      return this.node(e2, { kind: a.f.OBJECT_TYPE_EXTENSION, name: t2, interfaces: i2, directives: r2, fields: n2 });
    }
    parseInterfaceTypeExtension() {
      let e2 = this._lexer.token;
      this.expectKeyword("extend"), this.expectKeyword("interface");
      let t2 = this.parseName(), i2 = this.parseImplementsInterfaces(), r2 = this.parseConstDirectives(), n2 = this.parseFieldsDefinition();
      if (0 === i2.length && 0 === r2.length && 0 === n2.length) throw this.unexpected();
      return this.node(e2, { kind: a.f.INTERFACE_TYPE_EXTENSION, name: t2, interfaces: i2, directives: r2, fields: n2 });
    }
    parseUnionTypeExtension() {
      let e2 = this._lexer.token;
      this.expectKeyword("extend"), this.expectKeyword("union");
      let t2 = this.parseName(), i2 = this.parseConstDirectives(), r2 = this.parseUnionMemberTypes();
      if (0 === i2.length && 0 === r2.length) throw this.unexpected();
      return this.node(e2, { kind: a.f.UNION_TYPE_EXTENSION, name: t2, directives: i2, types: r2 });
    }
    parseEnumTypeExtension() {
      let e2 = this._lexer.token;
      this.expectKeyword("extend"), this.expectKeyword("enum");
      let t2 = this.parseName(), i2 = this.parseConstDirectives(), r2 = this.parseEnumValuesDefinition();
      if (0 === i2.length && 0 === r2.length) throw this.unexpected();
      return this.node(e2, { kind: a.f.ENUM_TYPE_EXTENSION, name: t2, directives: i2, values: r2 });
    }
    parseInputObjectTypeExtension() {
      let e2 = this._lexer.token;
      this.expectKeyword("extend"), this.expectKeyword("input");
      let t2 = this.parseName(), i2 = this.parseConstDirectives(), r2 = this.parseInputFieldsDefinition();
      if (0 === i2.length && 0 === r2.length) throw this.unexpected();
      return this.node(e2, { kind: a.f.INPUT_OBJECT_TYPE_EXTENSION, name: t2, directives: i2, fields: r2 });
    }
    parseDirectiveDefinitionExtension() {
      let e2 = this._lexer.token;
      this.expectKeyword("extend"), this.expectKeyword("directive"), this.expectToken(p.f.AT);
      let t2 = this.parseName(), i2 = this.parseConstDirectives();
      if (0 === i2.length) throw this.unexpected();
      return this.node(e2, { kind: a.f.DIRECTIVE_EXTENSION, name: t2, directives: i2 });
    }
    parseDirectiveDefinition() {
      let e2 = this._lexer.token, t2 = this.parseDescription();
      this.expectKeyword("directive"), this.expectToken(p.f.AT);
      let i2 = this.parseName(), r2 = this.parseArgumentDefs(), n2 = this._options.experimentalDirectivesOnDirectiveDefinitions ? this.parseConstDirectives() : [], o2 = this.expectOptionalKeyword("repeatable");
      this.expectKeyword("on");
      let s2 = this.parseDirectiveLocations();
      return this.node(e2, { kind: a.f.DIRECTIVE_DEFINITION, description: t2, name: i2, arguments: r2, directives: n2, repeatable: o2, locations: s2 });
    }
    parseDirectiveLocations() {
      return this.delimitedMany(p.f.PIPE, this.parseDirectiveLocation);
    }
    parseDirectiveLocation() {
      let e2 = this._lexer.token, t2 = this.parseName();
      if (Object.prototype.hasOwnProperty.call(o.f, t2.value)) return t2;
      throw this.unexpected(e2);
    }
    parseSchemaCoordinate() {
      let e2, t2, i2 = this._lexer.token, r2 = this.expectOptionalToken(p.f.AT), n2 = this.parseName();
      return (!r2 && this.expectOptionalToken(p.f.DOT) && (e2 = this.parseName()), (r2 || e2) && this.expectOptionalToken(p.f.PAREN_L) && (t2 = this.parseName(), this.expectToken(p.f.COLON), this.expectToken(p.f.PAREN_R)), r2) ? t2 ? this.node(i2, { kind: a.f.DIRECTIVE_ARGUMENT_COORDINATE, name: n2, argumentName: t2 }) : this.node(i2, { kind: a.f.DIRECTIVE_COORDINATE, name: n2 }) : e2 ? t2 ? this.node(i2, { kind: a.f.ARGUMENT_COORDINATE, name: n2, fieldName: e2, argumentName: t2 }) : this.node(i2, { kind: a.f.MEMBER_COORDINATE, name: n2, memberName: e2 }) : this.node(i2, { kind: a.f.TYPE_COORDINATE, name: n2 });
    }
    node(e2, t2) {
      return true !== this._options.noLocation && (t2.loc = new n.a(e2, this._lexer.lastToken, this._lexer.source)), t2;
    }
    peek(e2) {
      return this._lexer.token.kind === e2;
    }
    expectToken(e2) {
      let t2 = this._lexer.token;
      if (t2.kind === e2) return this.advanceLexer(), t2;
      throw (0, r.f)(this._lexer.source, t2.start, `Expected ${h(e2)}, found ${m(t2)}.`);
    }
    expectOptionalToken(e2) {
      return this._lexer.token.kind === e2 && (this.advanceLexer(), true);
    }
    expectKeyword(e2) {
      let t2 = this._lexer.token;
      if (t2.kind === p.f.NAME && t2.value === e2) this.advanceLexer();
      else throw (0, r.f)(this._lexer.source, t2.start, `Expected "${e2}", found ${m(t2)}.`);
    }
    expectOptionalKeyword(e2) {
      let t2 = this._lexer.token;
      return t2.kind === p.f.NAME && t2.value === e2 && (this.advanceLexer(), true);
    }
    unexpected(e2) {
      let t2 = null != e2 ? e2 : this._lexer.token;
      return (0, r.f)(this._lexer.source, t2.start, `Unexpected ${m(t2)}.`);
    }
    any(e2, t2, i2) {
      this.expectToken(e2);
      let r2 = [];
      for (; !this.expectOptionalToken(i2); ) r2.push(t2.call(this));
      return r2;
    }
    optionalMany(e2, t2, i2) {
      if (this.expectOptionalToken(e2)) {
        let e3 = [];
        do
          e3.push(t2.call(this));
        while (!this.expectOptionalToken(i2));
        return e3;
      }
      return [];
    }
    many(e2, t2, i2) {
      this.expectToken(e2);
      let r2 = [];
      do
        r2.push(t2.call(this));
      while (!this.expectOptionalToken(i2));
      return r2;
    }
    delimitedMany(e2, t2) {
      this.expectOptionalToken(e2);
      let i2 = [];
      do
        i2.push(t2.call(this));
      while (this.expectOptionalToken(e2));
      return i2;
    }
    advanceLexer() {
      let { maxTokens: e2 } = this._options, t2 = this._lexer.advance();
      if (t2.kind !== p.f.EOF && (++this._tokenCounter, void 0 !== e2 && this._tokenCounter > e2)) throw (0, r.f)(this._lexer.source, t2.start, `Document contains more that ${e2} tokens. Parsing aborted.`);
    }
  }
  function m(e2) {
    let t2 = e2.value;
    return h(e2.kind) + (null != t2 ? ` "${t2}"` : "");
  }
  function h(e2) {
    return (0, s.l)(e2) ? `"${e2}"` : e2;
  }
  var I = /* @__PURE__ */ new Map(), y = /* @__PURE__ */ new Map(), $ = true, g = false;
  function v(e2) {
    return e2.replace(/[\s,]+/g, " ").trim();
  }
  function k(e2) {
    for (var t2 = [], r2 = 1; r2 < arguments.length; r2++) t2[r2 - 1] = arguments[r2];
    "string" == typeof e2 && (e2 = [e2]);
    var n2 = e2[0];
    return t2.forEach(function(t3, i2) {
      t3 && "Document" === t3.kind ? n2 += t3.loc.source.body : n2 += t3, n2 += e2[i2 + 1];
    }), (function(e3) {
      var t3 = v(e3);
      if (!I.has(t3)) {
        let c2, d2;
        var r3, n3, o2, a2, s2, u2 = (Object.defineProperty(d2 = (c2 = new f(e3, { experimentalFragmentVariables: g, allowLegacyFragmentVariables: g, experimentalFragmentArguments: g })).parseDocument(), "tokenCount", { enumerable: false, value: c2.tokenCount }), d2);
        if (!u2 || "Document" !== u2.kind) throw Error("Not a valid GraphQL document.");
        I.set(t3, ((a2 = new Set((r3 = /* @__PURE__ */ new Set(), n3 = [], u2.definitions.forEach(function(e4) {
          if ("FragmentDefinition" === e4.kind) {
            var t4, i2 = e4.name.value, o3 = v((t4 = e4.loc).source.body.substring(t4.start, t4.end)), a3 = y.get(i2);
            a3 && !a3.has(o3) ? $ && console.warn("Warning: fragment with name " + i2 + " already exists.\ngraphql-tag enforces all fragment names across your application to be unique; read more about\nthis in the docs: http://dev.apollodata.com/core/fragments.html#unique-names") : a3 || y.set(i2, a3 = /* @__PURE__ */ new Set()), a3.add(o3), r3.has(o3) || (r3.add(o3), n3.push(e4));
          } else n3.push(e4);
        }), o2 = (0, i.u)((0, i.u)({}, u2), { definitions: n3 })).definitions)).forEach(function(e4) {
          e4.loc && delete e4.loc, Object.keys(e4).forEach(function(t4) {
            var i2 = e4[t4];
            i2 && "object" == typeof i2 && a2.add(i2);
          });
        }), (s2 = o2.loc) && (delete s2.startToken, delete s2.endToken), o2));
      }
      return I.get(t3);
    })(n2);
  }
  var b = k;
  (t = k || (k = {})).gql = b, t.resetCaches = function() {
    I.clear(), y.clear();
  }, t.disableFragmentWarnings = function() {
    $ = false;
  }, t.enableExperimentalFragmentVariables = function() {
    g = true;
  }, t.disableExperimentalFragmentVariables = function() {
    g = false;
  }, k.default = k, e.s(["f", 0, k], 159080);
}, 148418, (e) => {
  "use strict";
  let t = /\r\n|[\n\r]/g;
  function i(e2, i2) {
    let r2 = 0, n2 = 1;
    for (let o2 of e2.body.matchAll(t)) {
      if ("number" == typeof o2.index || (function(e3) {
        if (!e3) throw Error("Unexpected invariant triggered.");
      })(false), o2.index >= i2) break;
      r2 = o2.index + o2[0].length, n2 += 1;
    }
    return { line: n2, column: i2 + 1 - r2 };
  }
  function r(e2, t2) {
    let i2 = e2.locationOffset.column - 1, r2 = "".padStart(i2) + e2.body, o2 = t2.line - 1, a2 = e2.locationOffset.line - 1, s = t2.line + a2, u = 1 === t2.line ? i2 : 0, c = t2.column + u, d = `${e2.name}:${s}:${c}
`, l = r2.split(/\r\n|[\n\r]/g), p = l[o2];
    if (p.length > 120) {
      let e3 = Math.floor(c / 80), t3 = [];
      for (let e4 = 0; e4 < p.length; e4 += 80) t3.push(p.slice(e4, e4 + 80));
      return d + n([[`${s} |`, t3[0]], ...t3.slice(1, e3 + 1).map((e4) => ["|", e4]), ["|", "^".padStart(c % 80)], ["|", t3[e3 + 1]]]);
    }
    return d + n([[`${s - 1} |`, l[o2 - 1]], [`${s} |`, p], ["|", "^".padStart(c)], [`${s + 1} |`, l[o2 + 1]]]);
  }
  function n(e2) {
    let t2 = e2.filter(([e3, t3]) => void 0 !== t3), i2 = Math.max(...t2.map(([e3]) => e3.length));
    return t2.map(([e3, t3]) => e3.padStart(i2) + (t3 ? " " + t3 : "")).join("\n");
  }
  class o extends Error {
    constructor(e2, ...t2) {
      var r2, n2, s, u;
      let c, { nodes: d, source: l, positions: p, path: f, originalError: m, extensions: h } = null == (c = t2[0]) || "kind" in c || "length" in c ? { nodes: c, source: t2[1], positions: t2[2], path: t2[3], originalError: t2[4], extensions: t2[5] } : c;
      super(e2), this.name = "GraphQLError", this.path = null != f ? f : void 0, this.originalError = null != m ? m : void 0, this.nodes = a(Array.isArray(d) ? d : d ? [d] : void 0);
      let I = a(null == (r2 = this.nodes) ? void 0 : r2.map((e3) => e3.loc).filter((e3) => null != e3));
      this.source = null != l ? l : null == I || null == (n2 = I[0]) ? void 0 : n2.source, this.positions = null != p ? p : null == I ? void 0 : I.map((e3) => e3.start), this.locations = p && l ? p.map((e3) => i(l, e3)) : null == I ? void 0 : I.map((e3) => i(e3.source, e3.start));
      let y = "object" == typeof (u = null == m ? void 0 : m.extensions) && null !== u ? null == m ? void 0 : m.extensions : void 0;
      this.extensions = null != (s = null != h ? h : y) ? s : /* @__PURE__ */ Object.create(null), Object.defineProperties(this, { message: { writable: true, enumerable: true }, name: { enumerable: false }, nodes: { enumerable: false }, source: { enumerable: false }, positions: { enumerable: false }, originalError: { enumerable: false } }), null != m && m.stack ? Object.defineProperty(this, "stack", { value: m.stack, writable: true, configurable: true }) : Error.captureStackTrace ? Error.captureStackTrace(this, o) : Object.defineProperty(this, "stack", { value: Error().stack, writable: true, configurable: true });
    }
    get [Symbol.toStringTag]() {
      return "GraphQLError";
    }
    toString() {
      let e2 = this.message;
      if (this.nodes) for (let n2 of this.nodes) {
        var t2;
        n2.loc && (e2 += "\n\n" + r((t2 = n2.loc).source, i(t2.source, t2.start)));
      }
      else if (this.source && this.locations) for (let t3 of this.locations) e2 += "\n\n" + r(this.source, t3);
      return e2;
    }
    toJSON() {
      let e2 = { message: this.message };
      return null != this.locations && (e2.locations = this.locations), null != this.path && (e2.path = this.path), null != this.extensions && Object.keys(this.extensions).length > 0 && (e2.extensions = this.extensions), e2;
    }
  }
  function a(e2) {
    return void 0 === e2 || 0 === e2.length ? void 0 : e2;
  }
  e.s(["f", 0, function(e2, t2, i2) {
    return new o(`Syntax Error: ${i2}`, { source: e2, positions: [t2] });
  }], 148418);
}, 417405, 328262, (e) => {
  "use strict";
  e.s(["f", 0, function(e2, t) {
    if (!e2) throw Error(t);
  }], 417405);
  e.s(["f", 0, function(e2) {
    return (function e3(t, i) {
      switch (typeof t) {
        case "string":
          return JSON.stringify(t);
        case "function":
          return t.name ? `[function ${t.name}]` : "[function]";
        case "object":
          return (function(t2, i2) {
            let r;
            if (null === t2) return "null";
            if (i2.includes(t2)) return "[Circular]";
            let n = [...i2, t2];
            if ("function" == typeof t2.toJSON) {
              let i3 = t2.toJSON();
              if (i3 !== t2) return "string" == typeof i3 ? i3 : e3(i3, n);
            } else if (Array.isArray(t2)) {
              var o, a, s = t2, u = n;
              if (0 === s.length) return "[]";
              if (u.length > 2) return "[Array]";
              let i3 = Math.min(10, s.length), r2 = s.length - i3, c = [];
              for (let t3 = 0; t3 < i3; ++t3) c.push(e3(s[t3], u));
              return 1 === r2 ? c.push("... 1 more item") : r2 > 1 && c.push(`... ${r2} more items`), "[" + c.join(", ") + "]";
            }
            return o = t2, a = n, 0 === (r = Object.entries(o)).length ? "{}" : a.length > 2 ? "[" + (function(e4) {
              let t3 = Object.prototype.toString.call(e4).replace(/^\[object /, "").replace(/]$/, "");
              if ("Object" === t3 && "function" == typeof e4.constructor) {
                let t4 = e4.constructor.name;
                if ("string" == typeof t4 && "" !== t4) return t4;
              }
              return t3;
            })(o) + "]" : "{ " + r.map(([t3, i3]) => t3 + ": " + e3(i3, a)).join(", ") + " }";
          })(t, i);
        default:
          return String(t);
      }
    })(e2, []);
  }], 328262);
}, 442341, (e) => {
  "use strict";
  var t, i;
  class r {
    constructor(e2, t2, i2) {
      this.start = e2.start, this.end = t2.end, this.startToken = e2, this.endToken = t2, this.source = i2;
    }
    get [Symbol.toStringTag]() {
      return "Location";
    }
    toJSON() {
      return { start: this.start, end: this.end };
    }
  }
  class n {
    constructor(e2, t2, i2, r2, n2, o2) {
      this.kind = e2, this.start = t2, this.end = i2, this.line = r2, this.column = n2, this.value = o2, this.prev = null, this.next = null;
    }
    get [Symbol.toStringTag]() {
      return "Token";
    }
    toJSON() {
      return { kind: this.kind, value: this.value, line: this.line, column: this.column };
    }
  }
  let o = { Name: [], Document: ["definitions"], OperationDefinition: ["description", "name", "variableDefinitions", "directives", "selectionSet"], VariableDefinition: ["description", "variable", "type", "defaultValue", "directives"], Variable: ["name"], SelectionSet: ["selections"], Field: ["alias", "name", "arguments", "directives", "selectionSet"], Argument: ["name", "value"], FragmentSpread: ["name", "directives"], InlineFragment: ["typeCondition", "directives", "selectionSet"], FragmentDefinition: ["description", "name", "variableDefinitions", "typeCondition", "directives", "selectionSet"], IntValue: [], FloatValue: [], StringValue: [], BooleanValue: [], NullValue: [], EnumValue: [], ListValue: ["values"], ObjectValue: ["fields"], ObjectField: ["name", "value"], Directive: ["name", "arguments"], NamedType: ["name"], ListType: ["type"], NonNullType: ["type"], SchemaDefinition: ["description", "directives", "operationTypes"], OperationTypeDefinition: ["type"], ScalarTypeDefinition: ["description", "name", "directives"], ObjectTypeDefinition: ["description", "name", "interfaces", "directives", "fields"], FieldDefinition: ["description", "name", "arguments", "type", "directives"], InputValueDefinition: ["description", "name", "type", "defaultValue", "directives"], InterfaceTypeDefinition: ["description", "name", "interfaces", "directives", "fields"], UnionTypeDefinition: ["description", "name", "directives", "types"], EnumTypeDefinition: ["description", "name", "directives", "values"], EnumValueDefinition: ["description", "name", "directives"], InputObjectTypeDefinition: ["description", "name", "directives", "fields"], DirectiveDefinition: ["description", "name", "arguments", "directives", "locations"], SchemaExtension: ["directives", "operationTypes"], DirectiveExtension: ["name", "directives"], ScalarTypeExtension: ["name", "directives"], ObjectTypeExtension: ["name", "interfaces", "directives", "fields"], InterfaceTypeExtension: ["name", "interfaces", "directives", "fields"], UnionTypeExtension: ["name", "directives", "types"], EnumTypeExtension: ["name", "directives", "values"], InputObjectTypeExtension: ["name", "directives", "fields"], TypeCoordinate: ["name"], MemberCoordinate: ["name", "memberName"], ArgumentCoordinate: ["name", "fieldName", "argumentName"], DirectiveCoordinate: ["name"], DirectiveArgumentCoordinate: ["name", "argumentName"] }, a = new Set(Object.keys(o));
  (i = t || (t = {})).QUERY = "query", i.MUTATION = "mutation", i.SUBSCRIPTION = "subscription", e.s(["a", 0, r, "E", 0, t, "Q", 0, o, "_", 0, n, "t", 0, function(e2) {
    let t2 = null == e2 ? void 0 : e2.kind;
    return "string" == typeof t2 && a.has(t2);
  }]);
}, 267757, 210696, (e) => {
  "use strict";
  function t(e2) {
    return 9 === e2 || 32 === e2;
  }
  function i(e2) {
    return e2 >= 48 && e2 <= 57;
  }
  function r(e2) {
    return e2 >= 97 && e2 <= 122 || e2 >= 65 && e2 <= 90;
  }
  e.s(["J", 0, i, "E", 0, function(e2) {
    return r(e2) || i(e2) || 95 === e2;
  }, "C", 0, function(e2) {
    return r(e2) || 95 === e2;
  }, "S", 0, t], 210696), e.s(["X", 0, function(e2) {
    var i2, r2;
    let n = Number.MAX_SAFE_INTEGER, o = null, a = -1;
    for (let i3 = 0; i3 < e2.length; ++i3) {
      let s = e2[i3], u = (function(e3) {
        let i4 = 0;
        for (; i4 < e3.length && t(e3.charCodeAt(i4)); ) ++i4;
        return i4;
      })(s);
      u !== s.length && (o = null != (r2 = o) ? r2 : i3, a = i3, 0 !== i3 && u < n && (n = u));
    }
    return e2.map((e3, t2) => 0 === t2 ? e3 : e3.slice(n)).slice(null != (i2 = o) ? i2 : 0, a + 1);
  }, "V", 0, function(e2, i2) {
    let r2 = e2.replace(/"""/g, '\\"""'), n = r2.split(/\r\n|[\n\r]/g), o = 1 === n.length, a = n.length > 1 && n.slice(1).every((e3) => 0 === e3.length || t(e3.charCodeAt(0))), s = r2.endsWith('\\"""'), u = e2.endsWith('"') && !s, c = e2.endsWith("\\"), d = u || c, l = !(null != i2 && i2.minimize) && (!o || e2.length > 70 || d || a || s), p = "", f = o && t(e2.charCodeAt(0));
    return (l && !f || a) && (p += "\n"), p += r2, (l || d) && (p += "\n"), '"""' + p + '"""';
  }], 267757);
}, 959570, (e) => {
  "use strict";
  var t, i;
  (i = t || (t = {})).QUERY = "QUERY", i.MUTATION = "MUTATION", i.SUBSCRIPTION = "SUBSCRIPTION", i.FIELD = "FIELD", i.FRAGMENT_DEFINITION = "FRAGMENT_DEFINITION", i.FRAGMENT_SPREAD = "FRAGMENT_SPREAD", i.INLINE_FRAGMENT = "INLINE_FRAGMENT", i.VARIABLE_DEFINITION = "VARIABLE_DEFINITION", i.SCHEMA = "SCHEMA", i.SCALAR = "SCALAR", i.OBJECT = "OBJECT", i.FIELD_DEFINITION = "FIELD_DEFINITION", i.ARGUMENT_DEFINITION = "ARGUMENT_DEFINITION", i.INTERFACE = "INTERFACE", i.UNION = "UNION", i.ENUM = "ENUM", i.ENUM_VALUE = "ENUM_VALUE", i.INPUT_OBJECT = "INPUT_OBJECT", i.INPUT_FIELD_DEFINITION = "INPUT_FIELD_DEFINITION", i.DIRECTIVE_DEFINITION = "DIRECTIVE_DEFINITION", e.s(["f", 0, t]);
}, 206699, (e) => {
  "use strict";
  var t, i;
  (i = t || (t = {})).NAME = "Name", i.DOCUMENT = "Document", i.OPERATION_DEFINITION = "OperationDefinition", i.VARIABLE_DEFINITION = "VariableDefinition", i.SELECTION_SET = "SelectionSet", i.FIELD = "Field", i.ARGUMENT = "Argument", i.FRAGMENT_SPREAD = "FragmentSpread", i.INLINE_FRAGMENT = "InlineFragment", i.FRAGMENT_DEFINITION = "FragmentDefinition", i.VARIABLE = "Variable", i.INT = "IntValue", i.FLOAT = "FloatValue", i.STRING = "StringValue", i.BOOLEAN = "BooleanValue", i.NULL = "NullValue", i.ENUM = "EnumValue", i.LIST = "ListValue", i.OBJECT = "ObjectValue", i.OBJECT_FIELD = "ObjectField", i.DIRECTIVE = "Directive", i.NAMED_TYPE = "NamedType", i.LIST_TYPE = "ListType", i.NON_NULL_TYPE = "NonNullType", i.SCHEMA_DEFINITION = "SchemaDefinition", i.OPERATION_TYPE_DEFINITION = "OperationTypeDefinition", i.SCALAR_TYPE_DEFINITION = "ScalarTypeDefinition", i.OBJECT_TYPE_DEFINITION = "ObjectTypeDefinition", i.FIELD_DEFINITION = "FieldDefinition", i.INPUT_VALUE_DEFINITION = "InputValueDefinition", i.INTERFACE_TYPE_DEFINITION = "InterfaceTypeDefinition", i.UNION_TYPE_DEFINITION = "UnionTypeDefinition", i.ENUM_TYPE_DEFINITION = "EnumTypeDefinition", i.ENUM_VALUE_DEFINITION = "EnumValueDefinition", i.INPUT_OBJECT_TYPE_DEFINITION = "InputObjectTypeDefinition", i.DIRECTIVE_DEFINITION = "DirectiveDefinition", i.SCHEMA_EXTENSION = "SchemaExtension", i.DIRECTIVE_EXTENSION = "DirectiveExtension", i.SCALAR_TYPE_EXTENSION = "ScalarTypeExtension", i.OBJECT_TYPE_EXTENSION = "ObjectTypeExtension", i.INTERFACE_TYPE_EXTENSION = "InterfaceTypeExtension", i.UNION_TYPE_EXTENSION = "UnionTypeExtension", i.ENUM_TYPE_EXTENSION = "EnumTypeExtension", i.INPUT_OBJECT_TYPE_EXTENSION = "InputObjectTypeExtension", i.TYPE_COORDINATE = "TypeCoordinate", i.MEMBER_COORDINATE = "MemberCoordinate", i.ARGUMENT_COORDINATE = "ArgumentCoordinate", i.DIRECTIVE_COORDINATE = "DirectiveCoordinate", i.DIRECTIVE_ARGUMENT_COORDINATE = "DirectiveArgumentCoordinate", e.s(["f", 0, t]);
}, 629730, 100477, (e) => {
  "use strict";
  var t, i, r = e.i(148418), n = e.i(442341), o = e.i(267757), a = e.i(210696);
  (t = i || (i = {})).SOF = "<SOF>", t.EOF = "<EOF>", t.BANG = "!", t.DOLLAR = "$", t.AMP = "&", t.PAREN_L = "(", t.PAREN_R = ")", t.DOT = ".", t.SPREAD = "...", t.COLON = ":", t.EQUALS = "=", t.AT = "@", t.BRACKET_L = "[", t.BRACKET_R = "]", t.BRACE_L = "{", t.PIPE = "|", t.BRACE_R = "}", t.NAME = "Name", t.INT = "Int", t.FLOAT = "Float", t.STRING = "String", t.BLOCK_STRING = "BlockString", t.COMMENT = "Comment", e.s(["f", 0, i], 100477);
  class s {
    constructor(e2) {
      let t2 = new n._(i.SOF, 0, 0, 0, 0);
      this.source = e2, this.lastToken = t2, this.token = t2, this.line = 1, this.lineStart = 0;
    }
    get [Symbol.toStringTag]() {
      return "Lexer";
    }
    advance() {
      return this.lastToken = this.token, this.token = this.lookahead();
    }
    lookahead() {
      let e2 = this.token;
      if (e2.kind !== i.EOF) do
        if (e2.next) e2 = e2.next;
        else {
          let t2 = (function(e3, t3) {
            let n2 = e3.source.body, s2 = n2.length, y = t3;
            for (; y < s2; ) {
              let t4 = n2.charCodeAt(y);
              switch (t4) {
                case 65279:
                case 9:
                case 32:
                case 44:
                  ++y;
                  continue;
                case 10:
                  ++y, ++e3.line, e3.lineStart = y;
                  continue;
                case 13:
                  10 === n2.charCodeAt(y + 1) ? y += 2 : ++y, ++e3.line, e3.lineStart = y;
                  continue;
                case 35:
                  return (function(e4, t5) {
                    let r2 = e4.source.body, n3 = r2.length, o2 = t5 + 1;
                    for (; o2 < n3; ) {
                      let e5 = r2.charCodeAt(o2);
                      if (10 === e5 || 13 === e5) break;
                      if (u(e5)) ++o2;
                      else if (c(r2, o2)) o2 += 2;
                      else break;
                    }
                    return f(e4, i.COMMENT, t5, o2, r2.slice(t5 + 1, o2));
                  })(e3, y);
                case 33:
                  return f(e3, i.BANG, y, y + 1);
                case 36:
                  return f(e3, i.DOLLAR, y, y + 1);
                case 38:
                  return f(e3, i.AMP, y, y + 1);
                case 40:
                  return f(e3, i.PAREN_L, y, y + 1);
                case 41:
                  return f(e3, i.PAREN_R, y, y + 1);
                case 46:
                  if (46 === n2.charCodeAt(y + 1) && 46 === n2.charCodeAt(y + 2)) return f(e3, i.SPREAD, y, y + 3);
                  break;
                case 58:
                  return f(e3, i.COLON, y, y + 1);
                case 61:
                  return f(e3, i.EQUALS, y, y + 1);
                case 64:
                  return f(e3, i.AT, y, y + 1);
                case 91:
                  return f(e3, i.BRACKET_L, y, y + 1);
                case 93:
                  return f(e3, i.BRACKET_R, y, y + 1);
                case 123:
                  return f(e3, i.BRACE_L, y, y + 1);
                case 124:
                  return f(e3, i.PIPE, y, y + 1);
                case 125:
                  return f(e3, i.BRACE_R, y, y + 1);
                case 34:
                  if (34 === n2.charCodeAt(y + 1) && 34 === n2.charCodeAt(y + 2)) return (function(e4, t5) {
                    let n3 = e4.source.body, a2 = n3.length, s3 = e4.lineStart, d2 = t5 + 3, l2 = d2, m2 = "", h2 = [];
                    for (; d2 < a2; ) {
                      let a3 = n3.charCodeAt(d2);
                      if (34 === a3 && 34 === n3.charCodeAt(d2 + 1) && 34 === n3.charCodeAt(d2 + 2)) {
                        m2 += n3.slice(l2, d2), h2.push(m2);
                        let r2 = f(e4, i.BLOCK_STRING, t5, d2 + 3, (0, o.X)(h2).join("\n"));
                        return e4.line += h2.length - 1, e4.lineStart = s3, r2;
                      }
                      if (92 === a3 && 34 === n3.charCodeAt(d2 + 1) && 34 === n3.charCodeAt(d2 + 2) && 34 === n3.charCodeAt(d2 + 3)) {
                        m2 += n3.slice(l2, d2), l2 = d2 + 1, d2 += 4;
                        continue;
                      }
                      if (10 === a3 || 13 === a3) {
                        m2 += n3.slice(l2, d2), h2.push(m2), 13 === a3 && 10 === n3.charCodeAt(d2 + 1) ? d2 += 2 : ++d2, m2 = "", l2 = d2, s3 = d2;
                        continue;
                      }
                      if (u(a3)) ++d2;
                      else if (c(n3, d2)) d2 += 2;
                      else throw (0, r.f)(e4.source, d2, `Invalid character within String: ${p(e4, d2)}.`);
                    }
                    throw (0, r.f)(e4.source, d2, "Unterminated string.");
                  })(e3, y);
                  return (function(e4, t5) {
                    let n3 = e4.source.body, o2 = n3.length, a2 = t5 + 1, s3 = a2, m2 = "";
                    for (; a2 < o2; ) {
                      let o3 = n3.charCodeAt(a2);
                      if (34 === o3) return m2 += n3.slice(s3, a2), f(e4, i.STRING, t5, a2 + 1, m2);
                      if (92 === o3) {
                        m2 += n3.slice(s3, a2);
                        let t6 = 117 === n3.charCodeAt(a2 + 1) ? 123 === n3.charCodeAt(a2 + 2) ? (function(e5, t7) {
                          let i2 = e5.source.body, n4 = 0, o4 = 3;
                          for (; o4 < 12; ) {
                            let e6 = i2.charCodeAt(t7 + o4++);
                            if (125 === e6) {
                              if (o4 < 5 || !u(n4)) break;
                              return { value: String.fromCodePoint(n4), size: o4 };
                            }
                            if ((n4 = n4 << 4 | I(e6)) < 0) break;
                          }
                          throw (0, r.f)(e5.source, t7, `Invalid Unicode escape sequence: "${i2.slice(t7, t7 + o4)}".`);
                        })(e4, a2) : (function(e5, t7) {
                          let i2 = e5.source.body, n4 = h(i2, t7 + 2);
                          if (u(n4)) return { value: String.fromCodePoint(n4), size: 6 };
                          if (d(n4) && 92 === i2.charCodeAt(t7 + 6) && 117 === i2.charCodeAt(t7 + 7)) {
                            let e6 = h(i2, t7 + 8);
                            if (l(e6)) return { value: String.fromCodePoint(n4, e6), size: 12 };
                          }
                          throw (0, r.f)(e5.source, t7, `Invalid Unicode escape sequence: "${i2.slice(t7, t7 + 6)}".`);
                        })(e4, a2) : (function(e5, t7) {
                          let i2 = e5.source.body;
                          switch (i2.charCodeAt(t7 + 1)) {
                            case 34:
                              return { value: '"', size: 2 };
                            case 92:
                              return { value: "\\", size: 2 };
                            case 47:
                              return { value: "/", size: 2 };
                            case 98:
                              return { value: "\b", size: 2 };
                            case 102:
                              return { value: "\f", size: 2 };
                            case 110:
                              return { value: "\n", size: 2 };
                            case 114:
                              return { value: "\r", size: 2 };
                            case 116:
                              return { value: "	", size: 2 };
                          }
                          throw (0, r.f)(e5.source, t7, `Invalid character escape sequence: "${i2.slice(t7, t7 + 2)}".`);
                        })(e4, a2);
                        m2 += t6.value, a2 += t6.size, s3 = a2;
                        continue;
                      }
                      if (10 === o3 || 13 === o3) break;
                      if (u(o3)) ++a2;
                      else if (c(n3, a2)) a2 += 2;
                      else throw (0, r.f)(e4.source, a2, `Invalid character within String: ${p(e4, a2)}.`);
                    }
                    throw (0, r.f)(e4.source, a2, "Unterminated string.");
                  })(e3, y);
              }
              if ((0, a.J)(t4) || 45 === t4) return (function(e4, t5, n3) {
                let o2 = e4.source.body, s3 = t5, u2 = n3, c2 = false;
                if (45 === u2 && (u2 = o2.charCodeAt(++s3)), 48 === u2) {
                  if (u2 = o2.charCodeAt(++s3), (0, a.J)(u2)) throw (0, r.f)(e4.source, s3, `Invalid number, unexpected digit after 0: ${p(e4, s3)}.`);
                } else s3 = m(e4, s3, u2), u2 = o2.charCodeAt(s3);
                if (46 === u2 && (c2 = true, u2 = o2.charCodeAt(++s3), s3 = m(e4, s3, u2), u2 = o2.charCodeAt(s3)), (69 === u2 || 101 === u2) && (c2 = true, (43 === (u2 = o2.charCodeAt(++s3)) || 45 === u2) && (u2 = o2.charCodeAt(++s3)), s3 = m(e4, s3, u2), u2 = o2.charCodeAt(s3)), 46 === u2 || (0, a.C)(u2)) throw (0, r.f)(e4.source, s3, `Invalid number, expected digit but got: ${p(e4, s3)}.`);
                return f(e4, c2 ? i.FLOAT : i.INT, t5, s3, o2.slice(t5, s3));
              })(e3, y, t4);
              if ((0, a.C)(t4)) return (function(e4, t5) {
                let r2 = e4.source.body, n3 = r2.length, o2 = t5 + 1;
                for (; o2 < n3; ) {
                  let e5 = r2.charCodeAt(o2);
                  if ((0, a.E)(e5)) ++o2;
                  else break;
                }
                return f(e4, i.NAME, t5, o2, r2.slice(t5, o2));
              })(e3, y);
              throw (0, r.f)(e3.source, y, 39 === t4 ? `Unexpected single quote character ('), did you mean to use a double quote (")?` : u(t4) || c(n2, y) ? `Unexpected character: ${p(e3, y)}.` : `Invalid character: ${p(e3, y)}.`);
            }
            return f(e3, i.EOF, s2, s2);
          })(this, e2.end);
          e2.next = t2, t2.prev = e2, e2 = t2;
        }
      while (e2.kind === i.COMMENT);
      return e2;
    }
  }
  function u(e2) {
    return e2 >= 0 && e2 <= 55295 || e2 >= 57344 && e2 <= 1114111;
  }
  function c(e2, t2) {
    return d(e2.charCodeAt(t2)) && l(e2.charCodeAt(t2 + 1));
  }
  function d(e2) {
    return e2 >= 55296 && e2 <= 56319;
  }
  function l(e2) {
    return e2 >= 56320 && e2 <= 57343;
  }
  function p(e2, t2) {
    let r2 = e2.source.body.codePointAt(t2);
    if (void 0 === r2) return i.EOF;
    if (r2 >= 32 && r2 <= 126) {
      let e3 = String.fromCodePoint(r2);
      return '"' === e3 ? `'"'` : `"${e3}"`;
    }
    return "U+" + r2.toString(16).toUpperCase().padStart(4, "0");
  }
  function f(e2, t2, i2, r2, o2) {
    let a2 = e2.line, s2 = 1 + i2 - e2.lineStart;
    return new n._(t2, i2, r2, a2, s2, o2);
  }
  function m(e2, t2, i2) {
    if (!(0, a.J)(i2)) throw (0, r.f)(e2.source, t2, `Invalid number, expected digit but got: ${p(e2, t2)}.`);
    let n2 = e2.source.body, o2 = t2 + 1;
    for (; (0, a.J)(n2.charCodeAt(o2)); ) ++o2;
    return o2;
  }
  function h(e2, t2) {
    return I(e2.charCodeAt(t2)) << 12 | I(e2.charCodeAt(t2 + 1)) << 8 | I(e2.charCodeAt(t2 + 2)) << 4 | I(e2.charCodeAt(t2 + 3));
  }
  function I(e2) {
    return e2 >= 48 && e2 <= 57 ? e2 - 48 : e2 >= 65 && e2 <= 70 ? e2 - 55 : e2 >= 97 && e2 <= 102 ? e2 - 87 : -1;
  }
  e.s(["Y", 0, s, "l", 0, function(e2) {
    return e2 === i.BANG || e2 === i.DOLLAR || e2 === i.AMP || e2 === i.PAREN_L || e2 === i.PAREN_R || e2 === i.DOT || e2 === i.SPREAD || e2 === i.COLON || e2 === i.EQUALS || e2 === i.AT || e2 === i.BRACKET_L || e2 === i.BRACKET_R || e2 === i.BRACE_L || e2 === i.PIPE || e2 === i.BRACE_R;
  }], 629730);
}, 502088, (e) => {
  "use strict";
  var t = e.i(417405), i = e.i(328262), r = e.i(442341), n = e.i(206699);
  let o = Object.freeze({});
  e.s(["z", 0, o, "c", 0, function(e2, a, s = r.Q) {
    let u, c, d, l = /* @__PURE__ */ new Map();
    for (let e3 of Object.values(n.f)) l.set(e3, (function(e4, t2) {
      let i2 = e4[t2];
      return "object" == typeof i2 ? i2 : "function" == typeof i2 ? { enter: i2, leave: void 0 } : { enter: e4.enter, leave: e4.leave };
    })(a, e3));
    let p = Array.isArray(e2), f = [e2], m = -1, h = [], I = e2, y = [], $ = [];
    do {
      var g, v, k;
      let e3, n2 = ++m === f.length, b = n2 && 0 !== h.length;
      if (n2) {
        if (c = 0 === $.length ? void 0 : y[y.length - 1], I = d, d = $.pop(), b) if (p) {
          I = I.slice();
          let e4 = 0;
          for (let [t2, i2] of h) {
            let r2 = t2 - e4;
            null === i2 ? (I.splice(r2, 1), e4++) : I[r2] = i2;
          }
        } else for (let [e4, t2] of (I = { ...I }, h)) I[e4] = t2;
        m = u.index, f = u.keys, h = u.edits, p = u.inArray, u = u.prev;
      } else if (d) {
        if (null == (I = d[c = p ? m : f[m]])) continue;
        y.push(c);
      }
      if (!Array.isArray(I)) {
        (0, r.t)(I) || (0, t.f)(false, `Invalid AST Node: ${(0, i.f)(I)}.`);
        let s2 = n2 ? null == (g = l.get(I.kind)) ? void 0 : g.leave : null == (v = l.get(I.kind)) ? void 0 : v.enter;
        if ((e3 = null == s2 ? void 0 : s2.call(a, I, c, d, y, $)) === o) break;
        if (false === e3) {
          if (!n2) {
            y.pop();
            continue;
          }
        } else if (void 0 !== e3 && (h.push([c, e3]), !n2)) if ((0, r.t)(e3)) I = e3;
        else {
          y.pop();
          continue;
        }
      }
      void 0 === e3 && b && h.push([c, I]), n2 ? y.pop() : (u = { inArray: p, index: m, keys: f, edits: h, prev: u }, f = (p = Array.isArray(I)) ? I : null != (k = s[I.kind]) ? k : [], m = -1, h = [], d && $.push(d), d = I);
    } while (void 0 !== u);
    return 0 !== h.length ? h[h.length - 1][1] : e2;
  }]);
}, 811818, (e, t, i) => {
  "use strict";
  t.exports.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = void 0, t.exports.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = void 0, t.exports.__SERVER_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = void 0, Object.assign(t.exports, e.r(191788));
}, 625945, (e) => {
  "use strict";
  function t(e2, t2) {
    (null == t2 || t2 > e2.length) && (t2 = e2.length);
    for (var i2 = 0, r2 = Array(t2); i2 < t2; i2++) r2[i2] = e2[i2];
    return r2;
  }
  function i(e2, t2) {
    for (var i2 = 0; i2 < t2.length; i2++) {
      var r2 = t2[i2];
      r2.enumerable = r2.enumerable || false, r2.configurable = true, "value" in r2 && (r2.writable = true), Object.defineProperty(e2, r2.key, r2);
    }
  }
  function r(e2, t2, r2) {
    return t2 && i(e2.prototype, t2), r2 && i(e2, r2), Object.defineProperty(e2, "prototype", { writable: false }), e2;
  }
  var n = function() {
    return "function" == typeof Symbol;
  }, o = function(e2) {
    return n() && !!Symbol[e2];
  }, a = function(e2) {
    return o(e2) ? Symbol[e2] : "@@" + e2;
  };
  n() && !o("observable") && (Symbol.observable = /* @__PURE__ */ Symbol("observable"));
  var s = a("iterator"), u = a("observable"), c = a("species");
  function d(e2, t2) {
    var i2 = e2[t2];
    if (null != i2) {
      if ("function" != typeof i2) throw TypeError(i2 + " is not a function");
      return i2;
    }
  }
  function l(e2) {
    var t2 = e2.constructor;
    return void 0 !== t2 && null === (t2 = t2[c]) && (t2 = void 0), void 0 !== t2 ? t2 : v;
  }
  function p(e2) {
    p.log ? p.log(e2) : setTimeout(function() {
      throw e2;
    });
  }
  function f(e2) {
    Promise.resolve().then(function() {
      try {
        e2();
      } catch (e3) {
        p(e3);
      }
    });
  }
  function m(e2) {
    var t2 = e2._cleanup;
    if (void 0 !== t2 && (e2._cleanup = void 0, t2)) try {
      if ("function" == typeof t2) t2();
      else {
        var i2 = d(t2, "unsubscribe");
        i2 && i2.call(t2);
      }
    } catch (e3) {
      p(e3);
    }
  }
  function h(e2) {
    e2._observer = void 0, e2._queue = void 0, e2._state = "closed";
  }
  function I(e2, t2, i2) {
    e2._state = "running";
    var r2 = e2._observer;
    try {
      var n2 = d(r2, t2);
      switch (t2) {
        case "next":
          n2 && n2.call(r2, i2);
          break;
        case "error":
          if (h(e2), n2) n2.call(r2, i2);
          else throw i2;
          break;
        case "complete":
          h(e2), n2 && n2.call(r2);
      }
    } catch (e3) {
      p(e3);
    }
    "closed" === e2._state ? m(e2) : "running" === e2._state && (e2._state = "ready");
  }
  function y(e2, t2, i2) {
    if ("closed" !== e2._state) {
      if ("buffering" === e2._state) return void e2._queue.push({ type: t2, value: i2 });
      if ("ready" !== e2._state) {
        e2._state = "buffering", e2._queue = [{ type: t2, value: i2 }], f(function() {
          var t3 = e2._queue;
          if (t3) {
            e2._queue = void 0, e2._state = "ready";
            for (var i3 = 0; i3 < t3.length && (I(e2, t3[i3].type, t3[i3].value), "closed" !== e2._state); ++i3) ;
          }
        });
        return;
      }
      I(e2, t2, i2);
    }
  }
  var $ = (function() {
    function e2(e3, t2) {
      this._cleanup = void 0, this._observer = e3, this._queue = void 0, this._state = "initializing";
      var i2 = new g(this);
      try {
        this._cleanup = t2.call(void 0, i2);
      } catch (e4) {
        i2.error(e4);
      }
      "initializing" === this._state && (this._state = "ready");
    }
    return e2.prototype.unsubscribe = function() {
      "closed" !== this._state && (h(this), m(this));
    }, r(e2, [{ key: "closed", get: function() {
      return "closed" === this._state;
    } }]), e2;
  })(), g = (function() {
    function e2(e3) {
      this._subscription = e3;
    }
    var t2 = e2.prototype;
    return t2.next = function(e3) {
      y(this._subscription, "next", e3);
    }, t2.error = function(e3) {
      y(this._subscription, "error", e3);
    }, t2.complete = function() {
      y(this._subscription, "complete");
    }, r(e2, [{ key: "closed", get: function() {
      return "closed" === this._subscription._state;
    } }]), e2;
  })(), v = (function() {
    function e2(t2) {
      if (!(this instanceof e2)) throw TypeError("Observable cannot be called as a function");
      if ("function" != typeof t2) throw TypeError("Observable initializer must be a function");
      this._subscriber = t2;
    }
    var i2 = e2.prototype;
    return i2.subscribe = function(e3) {
      return ("object" != typeof e3 || null === e3) && (e3 = { next: e3, error: arguments[1], complete: arguments[2] }), new $(e3, this._subscriber);
    }, i2.forEach = function(e3) {
      var t2 = this;
      return new Promise(function(i3, r2) {
        if ("function" != typeof e3) return void r2(TypeError(e3 + " is not a function"));
        function n2() {
          o2.unsubscribe(), i3();
        }
        var o2 = t2.subscribe({ next: function(t3) {
          try {
            e3(t3, n2);
          } catch (e4) {
            r2(e4), o2.unsubscribe();
          }
        }, error: r2, complete: i3 });
      });
    }, i2.map = function(e3) {
      var t2 = this;
      if ("function" != typeof e3) throw TypeError(e3 + " is not a function");
      return new (l(this))(function(i3) {
        return t2.subscribe({ next: function(t3) {
          try {
            t3 = e3(t3);
          } catch (e4) {
            return i3.error(e4);
          }
          i3.next(t3);
        }, error: function(e4) {
          i3.error(e4);
        }, complete: function() {
          i3.complete();
        } });
      });
    }, i2.filter = function(e3) {
      var t2 = this;
      if ("function" != typeof e3) throw TypeError(e3 + " is not a function");
      return new (l(this))(function(i3) {
        return t2.subscribe({ next: function(t3) {
          try {
            if (!e3(t3)) return;
          } catch (e4) {
            return i3.error(e4);
          }
          i3.next(t3);
        }, error: function(e4) {
          i3.error(e4);
        }, complete: function() {
          i3.complete();
        } });
      });
    }, i2.reduce = function(e3) {
      var t2 = this;
      if ("function" != typeof e3) throw TypeError(e3 + " is not a function");
      var i3 = l(this), r2 = arguments.length > 1, n2 = false, o2 = arguments[1], a2 = o2;
      return new i3(function(i4) {
        return t2.subscribe({ next: function(t3) {
          var o3 = !n2;
          if (n2 = true, !o3 || r2) try {
            a2 = e3(a2, t3);
          } catch (e4) {
            return i4.error(e4);
          }
          else a2 = t3;
        }, error: function(e4) {
          i4.error(e4);
        }, complete: function() {
          if (!n2 && !r2) return i4.error(TypeError("Cannot reduce an empty sequence"));
          i4.next(a2), i4.complete();
        } });
      });
    }, i2.concat = function() {
      for (var e3 = this, t2 = arguments.length, i3 = Array(t2), r2 = 0; r2 < t2; r2++) i3[r2] = arguments[r2];
      var n2 = l(this);
      return new n2(function(t3) {
        var r3, o2 = 0;
        return !(function e4(a2) {
          r3 = a2.subscribe({ next: function(e5) {
            t3.next(e5);
          }, error: function(e5) {
            t3.error(e5);
          }, complete: function() {
            o2 === i3.length ? (r3 = void 0, t3.complete()) : e4(n2.from(i3[o2++]));
          } });
        })(e3), function() {
          r3 && (r3.unsubscribe(), r3 = void 0);
        };
      });
    }, i2.flatMap = function(e3) {
      var t2 = this;
      if ("function" != typeof e3) throw TypeError(e3 + " is not a function");
      var i3 = l(this);
      return new i3(function(r2) {
        var n2 = [], o2 = t2.subscribe({ next: function(t3) {
          if (e3) try {
            t3 = e3(t3);
          } catch (e4) {
            return r2.error(e4);
          }
          var o3 = i3.from(t3).subscribe({ next: function(e4) {
            r2.next(e4);
          }, error: function(e4) {
            r2.error(e4);
          }, complete: function() {
            var e4 = n2.indexOf(o3);
            e4 >= 0 && n2.splice(e4, 1), a2();
          } });
          n2.push(o3);
        }, error: function(e4) {
          r2.error(e4);
        }, complete: function() {
          a2();
        } });
        function a2() {
          o2.closed && 0 === n2.length && r2.complete();
        }
        return function() {
          n2.forEach(function(e4) {
            return e4.unsubscribe();
          }), o2.unsubscribe();
        };
      });
    }, i2[u] = function() {
      return this;
    }, e2.from = function(i3) {
      var r2 = "function" == typeof this ? this : e2;
      if (null == i3) throw TypeError(i3 + " is not an object");
      var n2 = d(i3, u);
      if (n2) {
        var a2 = n2.call(i3);
        if (Object(a2) !== a2) throw TypeError(a2 + " is not an object");
        return a2 instanceof v && a2.constructor === r2 ? a2 : new r2(function(e3) {
          return a2.subscribe(e3);
        });
      }
      if (o("iterator") && (n2 = d(i3, s))) return new r2(function(e3) {
        f(function() {
          if (!e3.closed) {
            for (var r3, o2 = (function(e4) {
              var i4 = "u" > typeof Symbol && e4[Symbol.iterator] || e4["@@iterator"];
              if (i4) return (i4 = i4.call(e4)).next.bind(i4);
              if (Array.isArray(e4) || (i4 = (function(e5) {
                if (e5) {
                  if ("string" == typeof e5) return t(e5, void 0);
                  var i5 = Object.prototype.toString.call(e5).slice(8, -1);
                  if ("Object" === i5 && e5.constructor && (i5 = e5.constructor.name), "Map" === i5 || "Set" === i5) return Array.from(e5);
                  if ("Arguments" === i5 || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(i5)) return t(e5, void 0);
                }
              })(e4))) {
                i4 && (e4 = i4);
                var r4 = 0;
                return function() {
                  return r4 >= e4.length ? { done: true } : { done: false, value: e4[r4++] };
                };
              }
              throw TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
            })(n2.call(i3)); !(r3 = o2()).done; ) {
              var a3 = r3.value;
              if (e3.next(a3), e3.closed) return;
            }
            e3.complete();
          }
        });
      });
      if (Array.isArray(i3)) return new r2(function(e3) {
        f(function() {
          if (!e3.closed) {
            for (var t2 = 0; t2 < i3.length; ++t2) if (e3.next(i3[t2]), e3.closed) return;
            e3.complete();
          }
        });
      });
      throw TypeError(i3 + " is not observable");
    }, e2.of = function() {
      for (var t2 = arguments.length, i3 = Array(t2), r2 = 0; r2 < t2; r2++) i3[r2] = arguments[r2];
      return new ("function" == typeof this ? this : e2)(function(e3) {
        f(function() {
          if (!e3.closed) {
            for (var t3 = 0; t3 < i3.length; ++t3) if (e3.next(i3[t3]), e3.closed) return;
            e3.complete();
          }
        });
      });
    }, r(e2, null, [{ key: c, get: function() {
      return this;
    } }]), e2;
  })();
  n() && Object.defineProperty(v, /* @__PURE__ */ Symbol("extensions"), { value: { symbol: u, hostReportError: p }, configurable: true }), e.s(["f", 0, v]);
}, 727961, (e) => {
  "use strict";
  e.i(976154);
  var t = e.i(159080), i = e.i(776204), r = e.i(432171), n = e.i(877341);
  e.i(701151);
  var o = e.i(189280), a = e.i(811818);
  e.i(868681);
  var s = e.i(5578), u = e.i(533879);
  e.i(76810), e.i(242419);
  var c = e.i(98926), d = e.i(660601);
  e.i(631409);
  var l = e.i(628775);
  e.i(250026), e.i(97046);
  var p = e.i(369547), f = e.i(783015), m = e.i(223289), h = e.i(524669), I = e.i(693641);
  /* @__PURE__ */ Symbol.for("apollo.internal.queryRef"), /* @__PURE__ */ Symbol.for("apollo.internal.refPromise");
  var y = ["canonizeResults", "context", "errorPolicy", "fetchPolicy", "refetchWritePolicy", "returnPartialData"], $ = (function() {
    function e10(e11, t10) {
      var i10 = this;
      this.key = {}, this.listeners = /* @__PURE__ */ new Set(), this.references = 0, this.softReferences = 0, this.handleNext = this.handleNext.bind(this), this.handleError = this.handleError.bind(this), this.dispose = this.dispose.bind(this), this.observable = e11, t10.onDispose && (this.onDispose = t10.onDispose), this.setResult(), this.subscribeToQuery();
      var r10 = function() {
        var e12;
        i10.references || (i10.autoDisposeTimeoutId = setTimeout(i10.dispose, null != (e12 = t10.autoDisposeTimeoutMs) ? e12 : 3e4));
      };
      this.promise.then(r10, r10);
    }
    return Object.defineProperty(e10.prototype, "disposed", { get: function() {
      return this.subscription.closed;
    }, enumerable: false, configurable: true }), Object.defineProperty(e10.prototype, "watchQueryOptions", { get: function() {
      return this.observable.options;
    }, enumerable: false, configurable: true }), e10.prototype.reinitialize = function() {
      var e11 = this.observable, t10 = this.watchQueryOptions.fetchPolicy, i10 = "no-cache" === t10 || "standby" === t10;
      try {
        if (i10 ? e11.silentSetOptions({ fetchPolicy: "standby" }) : ((0, p.K)("resetLastResults", function() {
          return e11.resetLastResults();
        }), e11.silentSetOptions({ fetchPolicy: "cache-first" })), this.subscribeToQuery(), i10) return;
        e11.resetDiff(), this.setResult();
      } finally {
        e11.silentSetOptions({ fetchPolicy: t10 });
      }
    }, e10.prototype.retain = function() {
      var e11 = this;
      this.references++, clearTimeout(this.autoDisposeTimeoutId);
      var t10 = false;
      return function() {
        t10 || (t10 = true, e11.references--, setTimeout(function() {
          e11.references || e11.dispose();
        }));
      };
    }, e10.prototype.softRetain = function() {
      var e11 = this;
      this.softReferences++;
      var t10 = false;
      return function() {
        t10 || (t10 = true, e11.softReferences--, setTimeout(function() {
          e11.softReferences || e11.references || e11.dispose();
        }));
      };
    }, e10.prototype.didChangeOptions = function(e11) {
      var t10 = this;
      return y.some(function(i10) {
        return i10 in e11 && !(0, h.R)(t10.watchQueryOptions[i10], e11[i10]);
      });
    }, e10.prototype.applyOptions = function(e11) {
      var t10 = this.watchQueryOptions, i10 = t10.fetchPolicy, r10 = t10.canonizeResults;
      return "standby" === i10 && i10 !== e11.fetchPolicy ? this.initiateFetch(this.observable.reobserve(e11)) : (this.observable.silentSetOptions(e11), r10 !== e11.canonizeResults && (this.result = (0, o.u)((0, o.u)({}, this.result), this.observable.getCurrentResult()), this.promise = (0, I.Y)(this.result))), this.promise;
    }, e10.prototype.listen = function(e11) {
      var t10 = this;
      return this.listeners.add(e11), function() {
        t10.listeners.delete(e11);
      };
    }, e10.prototype.refetch = function(e11) {
      return this.initiateFetch(this.observable.refetch(e11));
    }, e10.prototype.fetchMore = function(e11) {
      return this.initiateFetch(this.observable.fetchMore(e11));
    }, e10.prototype.dispose = function() {
      this.subscription.unsubscribe(), this.onDispose();
    }, e10.prototype.onDispose = function() {
    }, e10.prototype.handleNext = function(e11) {
      var t10;
      if ("pending" === this.promise.status) void 0 === e11.data && (e11.data = this.result.data), this.result = e11, null == (t10 = this.resolve) || t10.call(this, e11);
      else {
        if (e11.data === this.result.data && e11.networkStatus === this.result.networkStatus) return;
        void 0 === e11.data && (e11.data = this.result.data), this.result = e11, this.promise = (0, I.Y)(e11), this.deliver(this.promise);
      }
    }, e10.prototype.handleError = function(e11) {
      var t10;
      this.subscription.unsubscribe(), this.subscription = this.observable.resubscribeAfterError(this.handleNext, this.handleError), "pending" === this.promise.status ? null == (t10 = this.reject) || t10.call(this, e11) : (this.promise = (0, I.B)(e11), this.deliver(this.promise));
    }, e10.prototype.deliver = function(e11) {
      this.listeners.forEach(function(t10) {
        return t10(e11);
      });
    }, e10.prototype.initiateFetch = function(e11) {
      var t10 = this;
      return this.promise = this.createPendingPromise(), this.promise.catch(function() {
      }), e11.then(function() {
        setTimeout(function() {
          var e12;
          "pending" === t10.promise.status && (t10.result = t10.observable.getCurrentResult(), null == (e12 = t10.resolve) || e12.call(t10, t10.result));
        });
      }).catch(function(e12) {
        var i10;
        return null == (i10 = t10.reject) ? void 0 : i10.call(t10, e12);
      }), e11;
    }, e10.prototype.subscribeToQuery = function() {
      var e11 = this;
      this.subscription = this.observable.filter(function(t10) {
        return !(0, h.R)(t10.data, {}) && !(0, h.R)(t10, e11.result);
      }).subscribe(this.handleNext, this.handleError);
    }, e10.prototype.setResult = function() {
      var e11 = this.observable.getCurrentResult(false);
      (0, h.R)(e11, this.result) || (this.result = e11, this.promise = e11.data && (!e11.partial || this.watchQueryOptions.returnPartialData) ? (0, I.Y)(e11) : this.createPendingPromise());
    }, e10.prototype.createPendingPromise = function() {
      var e11 = this;
      return (0, I.T)(new Promise(function(t10, i10) {
        e11.resolve = t10, e11.reject = i10;
      }));
    }, e10;
  })(), g = (function() {
    function e10(e11, t10, i10) {
      var r10 = this;
      this.key = {}, this.listeners = /* @__PURE__ */ new Set(), this.references = 0, this.dispose = this.dispose.bind(this), this.handleNext = this.handleNext.bind(this), this.handleError = this.handleError.bind(this), this.observable = e11.watchFragment(t10), i10.onDispose && (this.onDispose = i10.onDispose);
      var n10 = this.getDiff(e11, t10), o10 = function() {
        var e12;
        r10.references || (r10.autoDisposeTimeoutId = setTimeout(r10.dispose, null != (e12 = i10.autoDisposeTimeoutMs) ? e12 : 3e4));
      };
      this.promise = n10.complete ? (0, I.Y)(n10.result) : this.createPendingPromise(), this.subscribeToFragment(), this.promise.then(o10, o10);
    }
    return e10.prototype.listen = function(e11) {
      var t10 = this;
      return this.listeners.add(e11), function() {
        t10.listeners.delete(e11);
      };
    }, e10.prototype.retain = function() {
      var e11 = this;
      this.references++, clearTimeout(this.autoDisposeTimeoutId);
      var t10 = false;
      return function() {
        t10 || (t10 = true, e11.references--, setTimeout(function() {
          e11.references || e11.dispose();
        }));
      };
    }, e10.prototype.dispose = function() {
      this.subscription.unsubscribe(), this.onDispose();
    }, e10.prototype.onDispose = function() {
    }, e10.prototype.subscribeToFragment = function() {
      this.subscription = this.observable.subscribe(this.handleNext.bind(this), this.handleError.bind(this));
    }, e10.prototype.handleNext = function(e11) {
      var t10;
      switch (this.promise.status) {
        case "pending":
          if (e11.complete) return null == (t10 = this.resolve) ? void 0 : t10.call(this, e11.data);
          this.deliver(this.promise);
          break;
        case "fulfilled":
          if ((0, h.R)(this.promise.value, e11.data)) return;
          this.promise = e11.complete ? (0, I.Y)(e11.data) : this.createPendingPromise(), this.deliver(this.promise);
      }
    }, e10.prototype.handleError = function(e11) {
      var t10;
      null == (t10 = this.reject) || t10.call(this, e11);
    }, e10.prototype.deliver = function(e11) {
      this.listeners.forEach(function(t10) {
        return t10(e11);
      });
    }, e10.prototype.createPendingPromise = function() {
      var e11 = this;
      return (0, I.T)(new Promise(function(t10, i10) {
        e11.resolve = t10, e11.reject = i10;
      }));
    }, e10.prototype.getDiff = function(e11, t10) {
      var i10 = e11.cache, r10 = t10.from, n10 = t10.fragment, a2 = t10.fragmentName, s2 = i10.diff((0, o.u)((0, o.u)({}, t10), { query: i10.getFragmentDoc(n10, a2), returnPartialData: true, id: r10, optimistic: true }));
      return (0, o.u)((0, o.u)({}, s2), { result: e11.queryManager.maskFragment({ fragment: n10, fragmentName: a2, data: s2.result }) });
    }, e10;
  })();
  function v(e10) {
    void 0 === e10 && (e10 = /* @__PURE__ */ Object.create(null)), this.queryRefs = new f.f(m.u), this.fragmentRefs = new f.f(m.u), this.options = e10;
  }
  v.prototype.getQueryRef = function(e10, t10) {
    var i10 = this.queryRefs.lookupArray(e10);
    return i10.current || (i10.current = new $(t10(), { autoDisposeTimeoutMs: this.options.autoDisposeTimeoutMs, onDispose: function() {
      delete i10.current;
    } })), i10.current;
  }, v.prototype.getFragmentRef = function(e10, t10, i10) {
    var r10 = this.fragmentRefs.lookupArray(e10);
    return r10.current || (r10.current = new g(t10, i10, { autoDisposeTimeoutMs: this.options.autoDisposeTimeoutMs, onDispose: function() {
      delete r10.current;
    } })), r10.current;
  }, v.prototype.add = function(e10, t10) {
    this.queryRefs.lookupArray(e10).current = t10;
  }, /* @__PURE__ */ Symbol.for("apollo.suspenseCache"), e.i(228117);
  var k = e.i(625945), b = e.i(632854), w = e.i(250584);
  function D(e10, t10) {
    void 0 === t10 && (t10 = /* @__PURE__ */ Object.create(null));
    var i10 = a.useRef(false), n10 = (0, c.f)(t10.client);
    (0, d.A)(e10, d.R.Subscription), !i10.current && (i10.current = true, t10.onSubscriptionData && false !== globalThis.__DEV__ && s.k.warn(t10.onData ? 84 : 85), t10.onSubscriptionComplete && false !== globalThis.__DEV__ && s.k.warn(t10.onComplete ? 86 : 87));
    var p2 = t10.skip, f2 = t10.fetchPolicy, m2 = t10.errorPolicy, I2 = t10.shouldResubscribe, y2 = t10.context, $2 = t10.extensions, g2 = t10.ignoreResults, v2 = (0, l.f)(function() {
      return t10.variables;
    }, [t10.variables]), D2 = function() {
      var t11, i11, r10, a2, s2;
      return t11 = n10, r10 = { query: e10, variables: i11 = v2, fetchPolicy: f2, errorPolicy: m2, context: y2, extensions: $2 }, a2 = (0, o.u)((0, o.u)({}, r10), { client: t11, result: { loading: true, data: void 0, error: void 0, variables: i11 }, setResult: function(e11) {
        a2.result = e11;
      } }), s2 = null, Object.assign(new k.f(function(e11) {
        s2 || (s2 = t11.subscribe(r10));
        var i12 = s2.subscribe(e11);
        return function() {
          return i12.unsubscribe();
        };
      }), { __: a2 });
    }, T2 = a.useState(t10.skip ? null : D2), S2 = T2[0], _2 = T2[1], F2 = a.useRef(D2);
    (0, w.f)(function() {
      F2.current = D2;
    }), p2 ? S2 && _2(S2 = null) : S2 && (n10 === S2.__.client && e10 === S2.__.query && f2 === S2.__.fetchPolicy && m2 === S2.__.errorPolicy && (0, h.R)(v2, S2.__.variables) || ("function" == typeof I2 ? !!I2(t10) : I2) === false) || _2(S2 = D2());
    var C2 = a.useRef(t10);
    a.useEffect(function() {
      C2.current = t10;
    });
    var E2 = !p2 && !g2, A2 = a.useMemo(function() {
      return { loading: E2, error: void 0, data: void 0, variables: v2 };
    }, [E2, v2]), P2 = a.useRef(g2);
    (0, w.f)(function() {
      P2.current = g2;
    });
    var N2 = (0, b.f)(a.useCallback(function(e11) {
      if (!S2) return function() {
      };
      var t11 = false, i11 = S2.__.variables, n11 = S2.__.client, o10 = S2.subscribe({ next: function(o11) {
        if (!t11) {
          var a2, s2, u2 = { loading: false, data: o11.data, error: (0, r.F)(o11), variables: i11 };
          S2.__.setResult(u2), P2.current || e11(), u2.error ? null == (s2 = (a2 = C2.current).onError) || s2.call(a2, u2.error) : C2.current.onData ? C2.current.onData({ client: n11, data: u2 }) : C2.current.onSubscriptionData && C2.current.onSubscriptionData({ client: n11, subscriptionData: u2 });
        }
      }, error: function(r10) {
        var n12, o11;
        r10 = r10 instanceof u.o ? r10 : new u.o({ protocolErrors: [r10] }), t11 || (S2.__.setResult({ loading: false, data: void 0, error: r10, variables: i11 }), P2.current || e11(), null == (o11 = (n12 = C2.current).onError) || o11.call(n12, r10));
      }, complete: function() {
        !t11 && (C2.current.onComplete ? C2.current.onComplete() : C2.current.onSubscriptionComplete && C2.current.onSubscriptionComplete());
      } });
      return function() {
        t11 = true, setTimeout(function() {
          o10.unsubscribe();
        });
      };
    }, [S2]), function() {
      return !S2 || p2 || g2 ? A2 : S2.__.result;
    }, function() {
      return A2;
    }), O2 = a.useCallback(function() {
      (0, s.k)(!C2.current.skip, 88), _2(F2.current());
    }, [C2, F2]);
    return a.useMemo(function() {
      return (0, o.u)((0, o.u)({}, N2), { restart: O2 });
    }, [N2, O2]);
  }
  let T = {}, S = t.f`
    fragment DocGenerateInputFragment on DocGenerateInput {
  id
  docGenerationId
  interactionId
  status
  prompt
  content
  format
  settings
  docId
  docGenerateOutputId
  createdTime
  updatedTime
}
    `, _ = t.f`
    fragment DocGenerationFragment on DocGeneration {
  id
  generationType
  templateType
  userId
  workspaceId
  templateDocId
  gen3ChatTitle
  draftInput {
    ...DocGenerateInputFragment
  }
  docGenerateInputs {
    ...DocGenerateInputFragment
  }
  createdTime
  updatedTime
}
    ${S}`, F = t.f`
    fragment AutomationFields on Automation {
  id
  name
  enabled
  status
  ownerUserId
  canManage
  owner {
    id
    name
    profileImageUrl
  }
  bill
  triggers {
    id
    type
    config
  }
  decider
  target
  deliverTo
  instructions
  launch
  queue
  batch
  limits
  version
  nextRunTime
  lastRunTime
  createdTime
  updatedTime
}
    `, C = t.f`
    fragment McpIntegrationFields on McpIntegration {
  provider
  customMcpServerId
  displayName
  status
  enabled
  accountEmail
  sourceName
  lastUsedAt
  toolPermissionsSupported
}
    `, E = t.f`
    fragment WorkspaceConnectorAccessSettingsFields on WorkspaceConnectorAccessSettings {
  workspaceId
  connectorsEnabled
  interactiveToolsEnabled
  providerEnabledOverrides {
    provider
    enabled
  }
}
    `, A = t.f`
    fragment CustomMcpServerFields on CustomMcpServer {
  id
  workspaceId
  name
  mcpUrl
  enabled
  createdTime
  updatedTime
}
    `, P = t.f`
    fragment ConnectorToolPermissionCatalogFields on ConnectorToolPermissionCatalog {
  connectorKey
  connectionId
  authorizationVersion
  stale
  discoveredTime
  accountEmail
  sourceName
  interactiveToolsEnabled
  tools {
    toolKey
    name
    description
    contractFingerprint
    section
    permission
    memberPermission
    source
    locked
    lockedPermission
    available
    memberEditRestriction
    isDestructive
  }
  policies {
    scopeType
    scopeKey
    permission
    locked
  }
}
    `, N = t.f`
    fragment DesignSessionFragment on DesignSession {
  id
  userId
  workspaceId
  generatorSettings
  previewImageUrl
  lastSelectedImageId
  title
  chatData
  imagesData
  createdAt
  updatedAt
}
    `, O = t.f`
    fragment DesignSessionMetaFragment on DesignSessionMeta {
  id
  previewImageUrl
  generatorSettings
  title
  updatedAt
}
    `, R = t.f`
    fragment CommentAuthorFields on User {
  id
  displayName
  profileImageUrl
  email
}
    `, M = t.f`
    fragment ReactionFields on Reaction {
  emoji
  count
  targetId
  targetType
  docId
  users {
    id
    displayName
    profileImageUrl
  }
}
    `, x = t.f`
    fragment ReplyFields on Comment {
  id
  commentId
  content
  createdTime
  updatedTime
  archived
  user {
    ...CommentAuthorFields
  }
  reactions {
    ...ReactionFields
  }
}
    ${R}
${M}`, G = t.f`
    fragment CommentFields on Comment {
  id
  docId
  cardId
  content
  targetText
  targetHtml
  createdTime
  updatedTime
  archived
  targetId
  status
  user {
    ...CommentAuthorFields
  }
  replies {
    ...ReplyFields
  }
  reactions {
    ...ReactionFields
  }
}
    ${R}
${x}
${M}`, U = t.f`
    fragment DocEditorsFields on DocEditor {
  user {
    id
    displayName
    email
    profileImageUrl
    deleted
  }
  lastEdited
}
    `, L = t.f`
    fragment PageFields on Doc {
  id
  title
  titleEdited
  titleCard {
    id
    previewUrl
  }
  path
  previewUrl
  archived
  disabled
  createdTime
  updatedTime
  editedTime
  savedTime
  currentSnapshotId
  publishedSnapshotId
  publishedSnapshot {
    content
  }
  publishedTime
  source
  canvasCards
  generationTemplateDocId
  comments {
    ...CommentFields
  }
  reactions {
    ...ReactionFields
  }
  links {
    url
    status
  }
  editors {
    ...DocEditorsFields
  }
  createdBy {
    firstName
    displayName
    id
    email
    profileImageUrl
    deleted
  }
  docGenerateInput {
    id
    status
    settings
    docGeneration {
      id
      generationType
    }
  }
}
    ${G}
${M}
${U}`, q = t.f`
    fragment PageSubscriptionFields on DocSubscription {
  id
  title
  titleEdited
  titleCard {
    id
    previewUrl
  }
  archived
  updatedTime
  editedTime
  savedTime
  publishedTime
  editors {
    ...DocEditorsFields
  }
}
    ${U}`, B = t.f`
    fragment DefaultThemeFontFields on ThemeFont {
  id
  name
  url
}
    `, V = t.f`
    fragment DefaultThemeFields on Theme {
  id
  workspaceId
  name
  headingFont
  headingFontWeight
  bodyFont
  bodyFontWeight
  accentColor
  logoUrl
  config
  priority
  previewUrl
  archived
  createdTime
  updatedTime
  fonts {
    ... on ThemeFont {
      ...DefaultThemeFontFields
    }
  }
}
    ${B}`, j = t.f`
    fragment SourceThemeFields on Theme {
  id
  workspaceId
  name
  headingFont
  headingFontWeight
  bodyFont
  bodyFontWeight
  accentColor
  logoUrl
  config
  priority
  previewUrl
  archived
  createdTime
  updatedTime
}
    `, W = t.f`
    fragment AccessLinkFields on AccessLink {
  id
  docId
  fileId
  type
  permission
  token
  url
}
    `, z = t.f`
    fragment FileCollaboratorFields on FileCollaborator {
  user {
    id
    displayName
    email
    profileImageUrl
  }
  fileId
  permission
  guest
  accessLinkId
}
    `, K = t.f`
    fragment FileInvitationsFields on FileInvitation {
  id
  fileId
  email
  permission
}
    `, Q = t.f`
    fragment DefaultDomainsFields on Domain {
  id
  name
  status
  builtin
  createdTime
  updatedTime
  setupMethod
  siteId
  canonical
}
    `, Y = t.f`
    fragment FileGrantFields on Grant {
  subjectType
  subjectId
  permission
  inherited
  user {
    displayName
    email
    profileImageUrl
  }
  group {
    id
    name
    memberCount
  }
  folder {
    id
    name
  }
}
    `, J = t.f`
    fragment MyAccessRequestFields on AccessRequest {
  id
  permission
  status
  grantedPermission
  createdTime
}
    `, H = t.f`
    fragment MinimalPageFields on Page {
  id
  title
  description
  archived
  path
  offline
  createdTime
  updatedTime
  editedTime
  titleEdited
  pathEdited
  previewUrl
  pageOrder
  currentSnapshotId
  publishedSnapshotId
  publishedTime
}
    `, X = t.f`
    fragment FileFields on File {
  id
  canvasCards
  title
  titleEdited
  createdByHarnessSessionId
  previewUrl
  archived
  disabled
  theme {
    ...DefaultThemeFields
  }
  sourceTheme {
    ...SourceThemeFields
  }
  createdBy {
    id
    displayName
    email
    deleted
  }
  accessLinks {
    ...AccessLinkFields
  }
  collaborators {
    ...FileCollaboratorFields
  }
  invitations {
    ...FileInvitationsFields
  }
  fileUser {
    id
    fileId
    lastViewed
    lastEdited
    favorited
    editCount
  }
  site {
    id
    enabled
    archived
    hasCustomDomain
    currentDeployment {
      id
      deploymentTime
    }
    domains {
      ...DefaultDomainsFields
    }
  }
  createdTime
  updatedTime
  editedTime
  publishedTime
  savedTime
  mainPageId
  workspace {
    id
    name
    products
    createdTime
    gammaDataProcessingRole
    workspaceSettings {
      workspaceId
      sites
      accessLinks
      searchIndexing
      workspaceGuestInvites
      workspaceSharing
    }
  }
  workspaceAccess
  visibility
  permissions {
    ...FileGrantFields
  }
  accessRequest {
    ...MyAccessRequestFields
  }
  pages {
    ...MinimalPageFields
  }
  searchEngineIndexingEnabled
  isTemplate
  contentType
}
    ${V}
${j}
${W}
${z}
${K}
${Q}
${Y}
${J}
${H}`, Z = t.f`
    fragment FileUserUpdate on File {
  fileUser {
    id
    fileId
    lastViewed
    lastEdited
    favorited
  }
}
    `, ee = t.f`
    fragment HomeFileFields on File {
  id
  canvasCards
  title
  mainPageId
  archived
  isTemplate
  createdTime
  updatedTime
  editedTime
  source
  contentType
  format
  cardDimensions
  previewUrl
  createdBy {
    profileImageUrl
    displayName
    id
    email
    deleted
  }
  fileUser {
    id
    lastViewed
    lastEdited
    favorited
  }
  workspace {
    id
    name
    createdTime
    gammaDataProcessingRole
    workspaceSettings {
      workspaceId
      sites
      accessLinks
      searchIndexing
      workspaceGuestInvites
      workspaceSharing
    }
  }
  workspaceAccess
  myPermission
  visibility
  hasFolder
  folder {
    id
    name
    myPermission
  }
  site {
    id
    name
    archived
    enabled
    faviconUrl
    hasCustomDomain
    previewUrl
    domains {
      ...DefaultDomainsFields
    }
  }
  collaborators {
    permission
    fileId
    user {
      id
    }
  }
  accessLinks {
    ...AccessLinkFields
  }
}
    ${Q}
${W}`, et = t.f`
    fragment FileSharingFields on File {
  id
  workspaceAccess
  collaborators {
    ...FileCollaboratorFields
  }
  invitations {
    ...FileInvitationsFields
  }
  accessLinks {
    ...AccessLinkFields
  }
  permissions {
    ...FileGrantFields
  }
}
    ${z}
${K}
${W}
${Y}`, ei = t.f`
    fragment Font on Font {
  id
  name
  cssUrl
  fontFiles {
    id
    name
    weight
    isItalic
    fileType
    sourceUrl
  }
  workspaceId
  archived
  fontFileCount
  isDefault
}
    `, er = t.f`
    fragment DocGenerationSourceFragment on DocGenerationSource {
  id
  name
  type
  url
  mediaSourceKey
  savedMediaId
  workspaceId
  userId
  docGenerationId
  hidden
  deleted
  createdAt
  updatedAt
  extraction {
    status
    images {
      url
      caption
    }
    pageCount
    error
  }
}
    `, en = t.f`
    fragment Gen3ChatStateFragment on Gen3ChatState {
  docGenerationId
  userId
  workspaceId
  createdAt
  updatedAt
  chatData
}
    `, eo = t.f`
    fragment IconLibraryIconFields on IconLibraryIcon {
  id
  iconLibraryId
  name
  keywords
  mediaKind
  assetUrl
  contentType
  contentLength
  width
  height
  durationMs
  posterUrl
  createdTime
  updatedTime
}
    `, ea = t.f`
    fragment IconLibraryFields on IconLibrary {
  id
  workspaceId
  provider
  name
  isDefault
  hiddenInEditor
  position
  iconCount
  previewIcons {
    ...IconLibraryIconFields
  }
  createdTime
  updatedTime
}
    ${eo}`, es = t.f`
    fragment SavedMediaBase on SavedMedia {
  id
  userId
  workspaceId
  interactionId
  docId
  themeId
  designSessionId
  context
  type
  source
  attrs
  favorited
  createdTime
  updatedTime
}
    `, eu = t.f`
    fragment SavedMediaFragment on SavedMedia {
  ...SavedMediaBase
  folderId
  isFiled
  folder {
    id
    name
    myPermission
  }
  myPermission
  accessSources
}
    ${es}`, ec = t.f`
    fragment SavedMediaPermissions on SavedMedia {
  id
  workspaceId
  folder {
    id
    name
  }
  myPermission
  accessSources
  permissions {
    subjectType
    subjectId
    permission
    inherited
    user {
      displayName
      email
    }
    group {
      id
      name
    }
    folder {
      id
      name
    }
  }
}
    `, ed = t.f`
    fragment NotificationFields on Notification {
  key
  status
  scope
  reward {
    type
    amount
    expirationTime
  }
}
    `, el = t.f`
    fragment DocResultFragment on DocResult {
  id
  title
  rawTitle
  text
  archived
  previewUrl
  createdBy {
    id
    displayName
    profileImageUrl
  }
  organization {
    id
  }
  editors {
    user {
      id
      displayName
      profileImageUrl
    }
    lastViewed
    lastEdited
  }
  updatedTime
  createdTime
  editedTime
  siteId
  file {
    id
    title
    mainPageId
    isTemplate
    canvasCards
    contentType
  }
}
    `, ep = t.f`
    fragment FileFieldsForSearch on File {
  id
  title
  archived
  mainPageId
  previewUrl
  createdTime
  updatedTime
  editedTime
  isTemplate
  canvasCards
  contentType
  createdBy {
    id
    displayName
    profileImageUrl
  }
  editors {
    user {
      id
      displayName
      profileImageUrl
    }
  }
  site {
    id
  }
}
    `, ef = t.f`
    fragment ShareSearchUser on User {
  id
  displayName
  email
  profileImageUrl
  workspaceGuest
}
    `, em = t.f`
    fragment ShareSearchGroup on Group {
  id
  name
  source
  memberCount
}
    `, eh = t.f`
    fragment AccessRequestFields on AccessRequest {
  id
  resourceType
  resourceId
  permission
  status
  grantedPermission
  createdTime
  user {
    id
    displayName
    email
    profileImageUrl
  }
}
    `, eI = t.f`
    fragment FolderPermissionFields on Folder {
  permissions {
    subjectType
    subjectId
    permission
    user {
      displayName
      email
    }
    group {
      id
      name
      memberCount
    }
  }
}
    `, ey = t.f`
    fragment FileSiteFragment on Site {
  id
  workspaceId
  name
  domains {
    ...DefaultDomainsFields
  }
  hasCustomDomain
  currentDeployment {
    id
    buildHost
    deploymentTime
    siteSettings
  }
  createdTime
  updatedTime
  previewUrl
  archived
  enabled
  faviconUrl
  createdBy {
    email
    profileImageUrl
    displayName
    id
  }
  navEnabled
  navContent
  gtmContainerId
  metaPixelId
}
    ${Q}`, e$ = t.f`
    fragment SiteFragment on Site {
  ...FileSiteFragment
  themeId
  theme {
    ...DefaultThemeFields
  }
  files {
    id
    title
    workspaceAccess
    pages {
      ...MinimalPageFields
    }
  }
}
    ${ey}
${V}
${H}`, eg = t.f`
    fragment SkillMetadata on Skill {
  id
  workspaceId
  name
  description
  agentName
  currentVersion {
    skillId
    versionId
  }
  visibility
  workspaceAccess
  createdByUserId
  createdBy {
    id
    displayName
    deleted
  }
  lastModifiedByUserId
  lastModifiedBy {
    id
    displayName
    deleted
  }
  createdTime
  updatedTime
  archivedTime
  permissions {
    subjectType
    subjectId
    permission
  }
}
    `, ev = t.f`
    fragment TeammateFields on Teammate {
  id
  name
  description
  avatarUrl
  instructions
  dmPolicy
  midThreadMention
}
    `, ek = t.f`
    fragment TeammateSlackFields on TeammateSlack {
  connectionId
  status
  slackAppId
  slackTeamId
  slackTeamName
  botUserId
  manifestOutdated
  linked
  linkedSlackUserId
  linkedSlackHandle
  linkedCount
  slackDomain
  installedBy
}
    `, eb = t.f`
    fragment TeammateChannelFields on TeammateChannel {
  id
  conversationId
  name
  isPrivate
  level
  addedBy
}
    `, ew = t.f`
    fragment TeammateSlackSyncFields on TeammateSlackSync {
  status
  reason
}
    `, eD = t.f`
    fragment TemplateFileFields on File {
  id
  title
  archived
  previewUrl
  cardDimensions
  canvasCards
  createdTime
  editedTime
  mainPageId
  createdBy {
    id
    displayName
    email
    profileImageUrl
  }
  visibility
  workspaceAccess
  myPermission
  workspace {
    id
  }
  collaborators {
    user {
      id
    }
    permission
  }
  hasFolder
  accessLinks {
    id
    token
    type
    permission
  }
}
    `, eT = t.f`
    fragment ThemeCreatedByFields on Theme {
  createdBy {
    id
    displayName
    email
    profileImageUrl
  }
}
    `, eS = t.f`
    fragment PublicApiKeyFields on PublicApiKey {
  id
  name
  maskedKey
  lastUsedTime
  createdTime
}
    `, e_ = t.f`
    fragment WorkspaceGroupFields on Group {
  id
  name
  source
  memberCount
  pendingAccessRequestCount
}
    `, eF = t.f`
    fragment GroupAccessRequestFields on Group {
  accessRequest {
    id
    status
  }
}
    `, eC = t.f`
    fragment LastUpdateAttemptFields on SubscriptionUpdateAttempt {
  id
  subscriptionId
  status
  expirationTime
  createdTime
  resolvedTime
  targetSeatCount
  targetProductPrice {
    id
    price
    currency
    frequencyUnit
    product {
      id
      key
      name
    }
  }
  previousSeatCount
  previousProductPrice {
    id
    price
    currency
    frequencyUnit
    product {
      id
      key
      name
    }
  }
}
    `, eE = t.f`
    fragment WorkspaceSubscriptionFields on WorkspaceSubscription {
  id
  workspaceId
  status
  collectionMethod
  billingProvider
  billingSubscriptionId
  nextCreditRefillTime
  creditsConfiguration {
    user_plan {
      monthlyCredits
      maxCredits
    }
  }
  discountPercent
  enforceSeatLimit
  workspace {
    id
    billingCustomerId
  }
  managedByUser {
    id
    email
    displayName
    billingCustomerId
  }
  products {
    id
    name
    key
    purchaseMethod
    productPrice {
      id
      price
      currency
      frequencyUnit
      frequencyInterval
    }
    units
    createdTime
  }
  scheduledUpdate {
    id
    subscriptionId
    updateType
    scheduledUpdateTime
    createdTime
    updatedTime
    productPrice {
      id
      price
      currency
      frequencyUnit
      frequencyInterval
      product {
        id
        key
        name
      }
    }
  }
  createdTime
  startTime
  nextBillingTime
  expirationTime
  cancellationRequestedTime
  pausedUntilTime
  lastUpdateAttempt {
    ...LastUpdateAttemptFields
  }
}
    ${eC}`, eA = t.f`
    fragment DocReactionsCreate on Doc {
  reactions {
    ...ReactionFields
  }
}
    ${M}`;
  t.f`
    fragment DocCommentsCreate on Doc {
  comments {
    id
    docId
    cardId
    content
    targetText
    targetHtml
    createdTime
    updatedTime
    archived
    targetId
    status
    user {
      ...CommentAuthorFields
    }
  }
}
    ${R}`, t.f`
    fragment DocRepliesCreate on Doc {
  comments {
    id
    replies {
      ...ReplyFields
    }
  }
}
    ${x}`;
  let eP = t.f`
    fragment DocCommentsUpdate on Doc {
  comments {
    id
    docId
    content
    updatedTime
    reactions {
      ...ReactionFields
    }
  }
}
    ${M}`;
  t.f`
    fragment DocRepliesUpdate on Doc {
  comments {
    id
    replies {
      id
      docId
      content
      updatedTime
      reactions {
        ...ReactionFields
      }
    }
  }
}
    ${M}`, t.f`
    fragment DocCommentsRemove on Doc {
  comments {
    id
    archived
  }
}
    `, t.f`
    fragment DocRepliesRemove on Doc {
  comments {
    id
    replies {
      id
      archived
    }
  }
}
    `;
  let eN = t.f`
    fragment BrandDashboardBrandFields on Brand {
  id
  workspaceId
  name
  description
  archivedTime
  permissions {
    subjectType
    subjectId
    permission
  }
  iconUrl
  currentVersion {
    id
    sources {
      kind
      url
      filename
    }
    colors {
      instructions
      palette {
        name
        value
        roles
        instructions
      }
    }
    typography {
      instructions
      fonts {
        name
        family
        weight
        role
        level
        instructions
        font {
          id
        }
      }
    }
    logos {
      instructions
      logos {
        url
        description
        isPrimary
        colorModes
        type
      }
    }
    imagery {
      instructions
      images {
        url
        description
        tag
      }
    }
    toneAndVoice
    taglines
    terminology
    guardrails {
      claims
      restrictions
    }
  }
}
    `, eO = t.f`
    fragment DirectoryGroupGammaGroupFields on Group {
  id
  workspaceId
  name
  source
  memberCount
}
    `, eR = t.f`
    fragment DirectoryGroupFields on DirectoryGroup {
  id
  name
  mappedGroups {
    ...DirectoryGroupGammaGroupFields
  }
}
    ${eO}`, eM = t.f`
    fragment FolderFields on Folder {
  id
  resourceTypes
  name
  workspaceId
  parentId
  createdByUserId
  createdBy {
    id
    displayName
    profileImageUrl
  }
  createdTime
  updatedTime
  myPermission
  visibility
}
    `, ex = t.f`
    mutation ReportAbuse($input: AbuseReportInput!) {
  reportAbuse(input: $input)
}
    `, eG = t.f`
    query AgentSavedBrands($workspaceId: ID!, $folderId: ID) {
  brands(workspaceId: $workspaceId, folderId: $folderId) {
    id
    workspaceId
    name
    iconUrl
  }
}
    `, eU = t.f`
    query AgentFolderSearch($workspaceId: ID!, $folderId: ID!, $query: String!) {
  search(orgId: $workspaceId, query: $query, types: [doc], folderId: $folderId) {
    __typename
    ... on DocResult {
      id
      file {
        ...HomeFileFields
      }
    }
  }
}
    ${ee}
${Q}
${W}`, eL = t.f`
    mutation CreateDocGeneration($input: CreateDocGenerationInput!) {
  createDocGeneration(input: $input) {
    ...DocGenerationFragment
  }
}
    ${_}
${S}`, eq = t.f`
    mutation UpdateDocGenerationDraftInput($docGenerateInputId: ID!, $input: UpdateDocGenerateInput!) {
  updateDocGenerationDraftInput(
    docGenerateInputId: $docGenerateInputId
    input: $input
  ) {
    ...DocGenerationFragment
  }
}
    ${_}
${S}`, eB = t.f`
    mutation GenerateDoc($docGenerateInputId: ID!, $fileId: ID, $options: GenerateDocOptions!) {
  generateDoc(
    docGenerateInputId: $docGenerateInputId
    fileId: $fileId
    options: $options
  ) {
    id
    file {
      id
    }
    docGenerateInput {
      ...DocGenerateInputFragment
    }
  }
}
    ${S}`, eV = t.f`
    mutation GeneratePage($docGenerateInputId: ID!, $options: GeneratePageOptions!, $fileId: ID!, $path: String!) {
  generatePage(
    input: {docGenerateInputId: $docGenerateInputId, options: $options, fileId: $fileId, path: $path}
  ) {
    id
    docGenerateInput {
      ...DocGenerateInputFragment
    }
  }
}
    ${S}`, ej = t.f`
    mutation GenerateDocFromImport($docGenerateInputId: ID!, $options: GenerateDocFromImportOptions!) {
  generateDocFromImport(
    docGenerateInputId: $docGenerateInputId
    options: $options
  ) {
    id
    docGenerateInput {
      ...DocGenerateInputFragment
    }
  }
}
    ${S}`, eW = t.f`
    query GetDocGeneration($id: ID!) {
  docGeneration(id: $id) {
    ...DocGenerationFragment
  }
}
    ${_}
${S}`, ez = t.f`
    query GetDocGenerations($workspaceId: ID!, $first: Int, $after: String, $last: Int, $before: String, $generationTypes: [GenerationType!]) {
  docGenerations(
    workspaceId: $workspaceId
    first: $first
    after: $after
    last: $last
    before: $before
    generationTypes: $generationTypes
  ) {
    edges {
      cursor
      node {
        ...DocGenerationFragment
      }
    }
    pageInfo {
      endCursor
      hasNextPage
    }
  }
}
    ${_}
${S}`, eK = t.f`
    mutation ParseDocxHtml($input: ParseDocxHtmlInput!) {
  parseDocxHtml(input: $input) {
    html
    htmlUrl
  }
}
    `, eQ = t.f`
    mutation GenerateDocFromRemix($docGenerateInputId: ID!, $options: GenerateDocFromRemixOptions!) {
  generateDocFromRemix(docGenerateInputId: $docGenerateInputId, options: $options) {
    id
    docGenerateInput {
      ...DocGenerateInputFragment
    }
  }
}
    ${S}`, eY = t.f`
    mutation GeneratePageFromRemix($docGenerateInputId: ID!, $options: GeneratePageFromRemixOptions!, $fileId: ID!, $path: String!) {
  generatePageFromRemix(
    input: {docGenerateInputId: $docGenerateInputId, options: $options, fileId: $fileId, path: $path}
  ) {
    id
    docGenerateInput {
      ...DocGenerateInputFragment
    }
  }
}
    ${S}`, eJ = t.f`
    mutation GenerateImportPptTheme($input: GeneratePptThemeInput!) {
  generateImportPptTheme(input: $input) {
    thumbnails {
      url
      width
      height
      index
    }
    theme {
      headingFont {
        suggested
        original
      }
      headingFontWeight
      bodyFont {
        suggested
        original
      }
      bodyFontWeight
      headingColors
      bodyColors
      accentColors
      cardColors
      backgroundColors
      logos {
        url
        width
        height
      }
    }
  }
}
    `, eH = t.f`
    mutation GetPptHtml($input: GetPptHtmlInput!) {
  getPptHtml(input: $input) {
    slideHtml
    htmlUrl
  }
}
    `, eX = t.f`
    mutation RefreshImportPptSlideUrls($input: RefreshImportPptSlideUrlsInput!) {
  refreshImportPptSlideUrls(input: $input) {
    slidesUrl
    imageUrl
  }
}
    `, eZ = t.f`
    query GetOAuthConsentData($sessionId: String!) {
  oauthConsentData(sessionId: $sessionId) {
    clientName
    clientLogoUrl
    callbackKind
    callbackDestination
    sharedCallbackPlatform
    permissions
    resources {
      url
      kind
    }
  }
}
    `, e0 = t.f`
    query GetAutomations($workspaceId: String!, $filter: AutomationListFilter) {
  automations(workspaceId: $workspaceId, filter: $filter) {
    ...AutomationFields
  }
}
    ${F}`, e1 = t.f`
    query GetAutomation($workspaceId: String!, $id: ID!) {
  automation(workspaceId: $workspaceId, id: $id) {
    ...AutomationFields
  }
}
    ${F}`, e2 = t.f`
    query GetAutomationTriggerTypes($workspaceId: String!) {
  automationTriggerTypes(workspaceId: $workspaceId) {
    type
    label
    description
    source
    hasConversation
    configSchema
    conditionFields
  }
}
    `, e8 = t.f`
    query GetAutomationSlackTeams($workspaceId: String!, $automationId: ID) {
  automationSlackTeams(workspaceId: $workspaceId, automationId: $automationId) {
    teamId
    name
  }
}
    `, e6 = t.f`
    query GetAutomationSlackChannels($workspaceId: String!, $teamId: String!, $automationId: ID) {
  automationSlackChannels(
    workspaceId: $workspaceId
    teamId: $teamId
    automationId: $automationId
  ) {
    id
    name
    isPrivate
    botIsMember
  }
}
    `, e5 = t.f`
    mutation CreateAutomation($workspaceId: String!, $input: JSON!) {
  createAutomation(workspaceId: $workspaceId, input: $input) {
    ...AutomationFields
  }
}
    ${F}`, e3 = t.f`
    mutation UpdateAutomation($workspaceId: String!, $id: ID!, $version: Int!, $input: JSON!) {
  updateAutomation(
    workspaceId: $workspaceId
    id: $id
    version: $version
    input: $input
  ) {
    ...AutomationFields
  }
}
    ${F}`, e4 = t.f`
    mutation SetAutomationEnabled($workspaceId: String!, $id: ID!, $enabled: Boolean!) {
  setAutomationEnabled(workspaceId: $workspaceId, id: $id, enabled: $enabled) {
    ...AutomationFields
  }
}
    ${F}`, e9 = t.f`
    mutation DeleteAutomation($workspaceId: String!, $id: ID!) {
  deleteAutomation(workspaceId: $workspaceId, id: $id)
}
    `, e7 = t.f`
    subscription AutomationEvents($workspaceId: String!) {
  automationEvents(workspaceId: $workspaceId) {
    automationId
    kind
    version
  }
}
    `, te = t.f`
    query GetDocBrief($docId: ID!) {
  doc(id: $docId) {
    id
    docGenerateInput {
      id
      brief
    }
  }
}
    `;
  t.f`
    query GetMcpIntegrations($workspaceId: ID!) {
  mcpIntegrations(workspaceId: $workspaceId) {
    ...McpIntegrationFields
  }
}
    ${C}`, t.f`
    query GetMcpOAuthStatus($workspaceId: ID!, $oauthSessionId: String!) {
  mcpOAuthCompleted(workspaceId: $workspaceId, oauthSessionId: $oauthSessionId)
  mcpIntegrations(workspaceId: $workspaceId) {
    ...McpIntegrationFields
  }
}
    ${C}`, t.f`
    query GetWorkspaceConnectorAccessSettings($workspaceId: ID!) {
  workspaceConnectorAccessSettings(workspaceId: $workspaceId) {
    ...WorkspaceConnectorAccessSettingsFields
  }
}
    ${E}`, t.f`
    mutation UpdateWorkspaceConnectorAccessSettings($input: UpdateWorkspaceConnectorAccessSettingsInput!) {
  updateWorkspaceConnectorAccessSettings(input: $input) {
    ...WorkspaceConnectorAccessSettingsFields
  }
}
    ${E}`, t.f`
    mutation ConnectMcpIntegration($input: ConnectMcpIntegrationInput!) {
  connectMcpIntegration(input: $input) {
    authUrl
    oauthSessionId
  }
}
    `, t.f`
    mutation DisconnectMcpIntegration($input: DisconnectMcpIntegrationInput!) {
  disconnectMcpIntegration(input: $input)
}
    `, t.f`
    query GetMcpDemoMode($workspaceId: ID!) {
  mcpDemoMode(workspaceId: $workspaceId) {
    active
    canManageConnectors
  }
}
    `, t.f`
    query GetCustomMcpServers($workspaceId: ID!) {
  customMcpServers(workspaceId: $workspaceId) {
    ...CustomMcpServerFields
  }
}
    ${A}`, t.f`
    mutation CreateCustomMcpServer($input: CreateCustomMcpServerInput!) {
  createCustomMcpServer(input: $input) {
    ...CustomMcpServerFields
  }
}
    ${A}`, t.f`
    mutation UpdateCustomMcpServer($input: UpdateCustomMcpServerInput!) {
  updateCustomMcpServer(input: $input) {
    ...CustomMcpServerFields
  }
}
    ${A}`, t.f`
    mutation DeleteCustomMcpServer($input: DeleteCustomMcpServerInput!) {
  deleteCustomMcpServer(input: $input)
}
    `, t.f`
    mutation ConnectCustomMcpServer($input: ConnectCustomMcpServerInput!) {
  connectCustomMcpServer(input: $input) {
    authUrl
    oauthSessionId
  }
}
    `, t.f`
    mutation DisconnectCustomMcpServer($input: DisconnectCustomMcpServerInput!) {
  disconnectCustomMcpServer(input: $input)
}
    `, t.f`
    mutation SetCustomMcpConnectionEnabled($input: SetCustomMcpConnectionEnabledInput!) {
  setCustomMcpConnectionEnabled(input: $input)
}
    `, t.f`
    query GetConnectorToolPermissions($input: ConnectorToolPermissionCatalogInput!) {
  catalog: connectorToolPermissions(input: $input) {
    ...ConnectorToolPermissionCatalogFields
  }
}
    ${P}`, t.f`
    query GetWorkspaceConnectorToolPermissions($input: ConnectorToolPermissionCatalogInput!) {
  catalog: workspaceConnectorToolPermissions(input: $input) {
    ...ConnectorToolPermissionCatalogFields
  }
}
    ${P}`, t.f`
    mutation UpdateConnectorMemberToolPermissions($input: UpdateConnectorMemberToolPermissionsInput!) {
  updateConnectorMemberToolPermissions(input: $input)
}
    `, t.f`
    mutation ResetConnectorMemberToolPermissions($input: ResetConnectorMemberToolPermissionsInput!) {
  resetConnectorMemberToolPermissions(input: $input)
}
    `, t.f`
    mutation UpdateConnectorMemberToolSectionPermissions($input: UpdateConnectorMemberToolSectionPermissionsInput!) {
  catalog: updateConnectorMemberToolSectionPermissionsAndCatalog(input: $input) {
    ...ConnectorToolPermissionCatalogFields
  }
}
    ${P}`, t.f`
    mutation UpdateConnectorWorkspaceToolPolicy($input: UpdateConnectorWorkspaceToolPolicyInput!) {
  updateConnectorWorkspaceToolPolicy(input: $input)
}
    `, t.f`
    mutation UpdateConnectorWorkspaceToolSectionPermissions($input: UpdateConnectorWorkspaceToolSectionPermissionsInput!) {
  catalog: updateConnectorWorkspaceToolSectionPermissions(input: $input) {
    ...ConnectorToolPermissionCatalogFields
  }
}
    ${P}`, t.f`
    mutation UpdateConnectorInteractiveTools($input: UpdateConnectorInteractiveToolsInput!) {
  updateConnectorInteractiveTools(input: $input)
}
    `;
  let tt = t.f`
    query getCredits($workspaceId: ID!) {
  credits(workspaceId: $workspaceId) {
    userId
    credits
    nextCreditRefillTime
    counts {
      userPlan
      userPurchased
      workspacePurchased
    }
  }
}
    `, ti = t.f`
    mutation deductCredits($value: Int!, $workspaceId: ID!, $source: String, $interactionId: String) {
  deductCredits(
    value: $value
    workspaceId: $workspaceId
    source: $source
    interactionId: $interactionId
  ) {
    userId
    credits
  }
}
    `, tr = t.f`
    mutation deductCreditsV2($input: DeductCreditsV2Input!) {
  deductCreditsV2(input: $input) {
    userId
    deducted
    remaining
  }
}
    `, tn = t.f`
    subscription SubscribeToCredits($workspaceId: ID!) {
  credits(workspaceId: $workspaceId) {
    userId
    credits
    nextCreditRefillTime
    counts {
      userPlan
      userPurchased
      workspacePurchased
    }
  }
}
    `, to = t.f`
    mutation purchaseCredits($input: PurchaseCreditsInput!) {
  purchaseCredits(input: $input) {
    userId
    credits
  }
}
    `, ta = t.f`
    mutation requestCredits($workspaceId: ID!, $amount: Int) {
  requestCredits(workspaceId: $workspaceId, amount: $amount)
}
    `, ts = t.f`
    query previewCreditsPurchase($input: PurchaseCreditsInput!) {
  previewCreditsPurchase(input: $input) {
    currency
    total
  }
}
    `, tu = t.f`
    mutation updateCreditsAutoPurchase($input: UpdateCreditsAutoPurchaseInput!) {
  updateCreditsAutoPurchase(input: $input) {
    id
    workspaceId
    creditsThreshold
    enabled
    creditsToAdd
  }
}
    `, tc = t.f`
    query workspaceCreditsState($workspaceId: ID!) {
  workspaceCreditsState(workspaceId: $workspaceId) {
    outOfCreditsMemberCount
  }
}
    `, td = t.f`
    query creditsAutoPurchase($workspaceId: ID!) {
  creditsAutoPurchase(workspaceId: $workspaceId) {
    id
    creditsThreshold
    creditsToAdd
    enabled
    latestPurchaseTime
    latestPurchaseStatus
  }
}
    `, tl = t.f`
    mutation claimOocBonus($workspaceId: ID!) {
  claimOocBonus(workspaceId: $workspaceId) {
    userId
    credits
    nextCreditRefillTime
    counts {
      userPlan
      userPurchased
      workspacePurchased
    }
  }
}
    `, tp = t.f`
    mutation claimLaunchBonus($workspaceId: ID!) {
  claimLaunchBonus(workspaceId: $workspaceId) {
    userId
    credits
    nextCreditRefillTime
    counts {
      userPlan
      userPurchased
      workspacePurchased
    }
  }
}
    `, tf = t.f`
    query GetUserCustomInstructions($workspaceId: ID!) {
  userCustomInstructions(workspaceId: $workspaceId) {
    userId
    workspaceId
    body
    mode
    createdTime
    updatedTime
  }
}
    `, tm = t.f`
    query GetWorkspaceCustomInstructions($workspaceId: ID!) {
  workspaceCustomInstructions(workspaceId: $workspaceId) {
    workspaceId
    body
    mode
    createdTime
    updatedTime
  }
}
    `, th = t.f`
    query GetWorkspaceCustomInstructionsHistory($workspaceId: ID!, $limit: Int, $nextToken: String) {
  workspaceCustomInstructionsHistory(
    workspaceId: $workspaceId
    limit: $limit
    nextToken: $nextToken
  ) {
    nextToken
    revisions {
      workspaceId
      body
      updatedTime
      lastModifiedBy {
        id
        displayName
        profileImageUrl
      }
    }
  }
}
    `, tI = t.f`
    query GetUserCustomInstructionsHistory($workspaceId: ID!, $limit: Int, $nextToken: String) {
  userCustomInstructionsHistory(
    workspaceId: $workspaceId
    limit: $limit
    nextToken: $nextToken
  ) {
    nextToken
    revisions {
      userId
      workspaceId
      body
      updatedTime
    }
  }
}
    `, ty = t.f`
    query GetUserMemory($workspaceId: ID!) {
  userMemory(workspaceId: $workspaceId) {
    body
    maxLength
  }
}
    `, t$ = t.f`
    mutation UpdateUserMemory($input: UpdateUserMemoryInput!) {
  updateUserMemory(input: $input) {
    body
    maxLength
  }
}
    `, tg = t.f`
    mutation TrashUserMemory($workspaceId: ID!) {
  trashUserMemory(workspaceId: $workspaceId) {
    body
    maxLength
  }
}
    `, tv = t.f`
    mutation UpdateUserCustomInstructions($input: UpdateUserCustomInstructionsInput!) {
  updateUserCustomInstructions(input: $input) {
    userId
    workspaceId
    body
    mode
    createdTime
    updatedTime
  }
}
    `, tk = t.f`
    mutation UpdateWorkspaceCustomInstructions($input: UpdateWorkspaceCustomInstructionsInput!) {
  updateWorkspaceCustomInstructions(input: $input) {
    workspaceId
    body
    mode
    createdTime
    updatedTime
  }
}
    `, tb = t.f`
    query GetDesignSession($id: ID!) {
  designSession(id: $id) {
    ...DesignSessionFragment
  }
}
    ${N}`, tw = t.f`
    query GetDesignSessions($workspaceId: ID!) {
  designSessions(workspaceId: $workspaceId) {
    ...DesignSessionMetaFragment
  }
}
    ${O}`, tD = t.f`
    mutation SaveDesignSession($input: SaveDesignSessionInput!) {
  saveDesignSession(input: $input) {
    id
    updatedAt
  }
}
    `, tT = t.f`
    mutation ArchiveDesignSession($id: ID!) {
  archiveDesignSession(id: $id) {
    id
  }
}
    `, tS = t.f`
    mutation PrepareDesignSession($input: PrepareDesignSessionInput!) {
  prepareDesignSession(input: $input) {
    id
  }
}
    `;
  t.f`
    mutation UpdateImageDesignSession($input: UpdateImageDesignSessionInput!) {
  updateImageDesignSession(input: $input)
}
    `;
  let t_ = t.f`
    query ExportMetadata($exportId: ID!) {
  exportMetadata(exportId: $exportId) {
    exportId
    exportFormat
    docId
    docTitle
    feedbackSent
  }
}
    `, tF = t.f`
    mutation AddExportFeedback($input: AddExportFeedbackInput!) {
  addExportFeedback(input: $input) {
    ok
  }
}
    `;
  t.f`
    query GetFileVisibility($id: ID!) {
  file(id: $id) {
    id
    visibility
  }
}
    `;
  let tC = t.f`
    query GetFilePassword($id: ID!) {
  getFilePassword(id: $id)
}
    `, tE = t.f`
    query GetFileFolder($id: ID!) {
  file(id: $id) {
    id
    hasFolder
    folder {
      id
      name
      myPermission
    }
  }
}
    `, tA = t.f`
    query GetFilePageIds($id: ID!) {
  file(id: $id) {
    id
    archived
    pages {
      id
      archived
    }
  }
}
    `, tP = t.f`
    subscription SubscribeToFile($id: ID!) {
  file(id: $id) {
    ... on FileSubscription {
      file {
        ...FileFields
      }
    }
  }
}
    ${X}
${V}
${B}
${j}
${W}
${z}
${K}
${Q}
${Y}
${J}
${H}`, tN = t.f`
    mutation archiveFile($id: ID!) {
  archiveFile(id: $id) {
    id
    archived
  }
}
    `, tO = t.f`
    mutation updateFileAccessLinks($id: ID!, $access: Permission) {
  updateFile(input: {id: $id, accessLinks: [{permission: $access}]}) {
    id
    visibility
    accessLinks {
      ...AccessLinkFields
    }
  }
}
    ${W}`, tR = t.f`
    mutation updateFileWorkspaceAccess($id: ID!, $access: Permission) {
  updateFile(input: {id: $id, workspaceAccess: $access}) {
    id
    workspaceAccess
    visibility
  }
}
    `, tM = t.f`
    mutation unarchiveFile($id: ID!) {
  unarchiveFile(id: $id) {
    id
    archived
  }
}
    `, tx = t.f`
    mutation archiveFiles($ids: [ID!]!) {
  archiveFiles(ids: $ids)
}
    `, tG = t.f`
    mutation unarchiveFiles($ids: [ID!]!) {
  unarchiveFiles(ids: $ids)
}
    `, tU = t.f`
    mutation UpdateFileTitle($id: ID!, $title: String!, $titleEdited: Boolean) {
  updateFile(input: {id: $id, title: $title, titleEdited: $titleEdited}) {
    id
    title
    titleEdited
  }
}
    `, tL = t.f`
    mutation UpdateFileTheme($id: ID!, $themeId: ID) {
  updateFile(input: {id: $id, themeId: $themeId}) {
    id
    theme {
      ...DefaultThemeFields
    }
  }
}
    ${V}
${B}`, tq = t.f`
    mutation UpdateFileMainPage($fileId: ID!, $pageId: ID!) {
  updateFile(input: {id: $fileId, mainPageId: $pageId}) {
    id
    mainPageId
    pages {
      ...MinimalPageFields
    }
  }
}
    ${H}`, tB = t.f`
    mutation UpdatePageTitle($id: ID!, $title: String!, $titleEdited: Boolean, $path: String, $pathEdited: Boolean) {
  updatePage(
    input: {id: $id, title: $title, titleEdited: $titleEdited, path: $path, pathEdited: $pathEdited}
  ) {
    id
    title
    path
    titleEdited
    pathEdited
    updatedTime
  }
}
    `, tV = t.f`
    mutation UpdatePageDescription($id: ID!, $description: String!) {
  updatePage(input: {id: $id, description: $description}) {
    id
    description
    updatedTime
  }
}
    `, tj = t.f`
    mutation UpdatePagePath($id: ID!, $path: String, $pathEdited: Boolean) {
  updatePage(input: {id: $id, path: $path, pathEdited: $pathEdited}) {
    id
    title
    path
    titleEdited
    pathEdited
    updatedTime
  }
}
    `, tW = t.f`
    mutation UpdatePageOffline($id: ID!, $offline: Boolean!) {
  updatePage(input: {id: $id, offline: $offline}) {
    id
    offline
    updatedTime
  }
}
    `, tz = t.f`
    mutation archivePage($id: ID!) {
  archivePage(id: $id) {
    id
    archived
  }
}
    `, tK = t.f`
    mutation unarchivePage($id: ID!) {
  unarchivePage(id: $id) {
    id
    archived
  }
}
    `, tQ = t.f`
    mutation DeletePage($id: ID!) {
  deletePage(id: $id)
}
    `, tY = t.f`
    mutation SetFilePassword($id: ID!, $password: String!) {
  setFilePassword(id: $id, password: $password) {
    id
    visibility
    accessLinks {
      ...AccessLinkFields
    }
  }
}
    ${W}`, tJ = t.f`
    mutation RemoveFilePassword($id: ID!) {
  removeFilePassword(id: $id) {
    id
    visibility
    accessLinks {
      ...AccessLinkFields
    }
  }
}
    ${W}`, tH = t.f`
    mutation UpdateFileSearchIndexing($id: ID!, $enabled: Boolean!) {
  updateSearchEngineIndexing(fileId: $id, enable: $enabled) {
    id
    searchEngineIndexingEnabled
  }
}
    `, tX = t.f`
    mutation AddFileCollaborators($id: ID!, $collaborators: [FileCollaboratorInput!]!) {
  addFileCollaborators(fileId: $id, collaborators: $collaborators) {
    id
    visibility
    collaborators {
      ...FileCollaboratorFields
    }
    invitations {
      ...FileInvitationsFields
    }
  }
}
    ${z}
${K}`, tZ = t.f`
    mutation RemoveFileCollaborators($id: ID!, $collaborators: [FileCollaboratorRemovalInput!]!) {
  removeFileCollaborators(fileId: $id, collaborators: $collaborators) {
    id
    visibility
    collaborators {
      ...FileCollaboratorFields
    }
    invitations {
      ...FileInvitationsFields
    }
  }
}
    ${z}
${K}`, t0 = t.f`
    mutation ModifyFilePermissions($input: ModifyFilePermissionsInput!) {
  modifyFilePermissions(input: $input) {
    id
    visibility
    permissions {
      ...FileGrantFields
    }
  }
}
    ${Y}`, t1 = t.f`
    mutation EnablePublishing($id: ID!) {
  enablePublishing(id: $id) {
    id
    site {
      id
      enabled
    }
  }
}
    `, t2 = t.f`
    mutation DisablePublishing($id: ID!) {
  disablePublishing(id: $id) {
    id
    site {
      id
      enabled
    }
  }
}
    `, t8 = t.f`
    mutation DuplicatePage($duplicatePageInput: DuplicatePageInput!) {
  duplicatePage(input: $duplicatePageInput) {
    id
    title
  }
}
    `, t6 = t.f`
    mutation AddFileCollaboratorByAccessLink($fileId: ID!) {
  addFileCollaboratorByAccessLink(fileId: $fileId) {
    id
    collaborators {
      ...FileCollaboratorFields
    }
  }
}
    ${z}`, t5 = t.f`
    mutation FavoriteFile($id: ID!) {
  favoriteFile(id: $id) {
    id
    fileId
    lastViewed
    lastEdited
    favorited
  }
}
    `, t3 = t.f`
    mutation UnfavoriteFile($id: ID!) {
  unfavoriteFile(id: $id) {
    id
    fileId
    lastViewed
    lastEdited
    favorited
  }
}
    `, t4 = t.f`
    mutation DeleteFile($id: ID!) {
  deleteFile(id: $id)
}
    `, t9 = t.f`
    mutation deleteFiles($ids: [ID!]!) {
  deleteFiles(ids: $ids)
}
    `, t7 = t.f`
    query GetCurrentPageForRemix($id: ID!) {
  currentPage(id: $id) {
    file {
      id
      title
      previewUrl
      isTemplate
    }
    page {
      id
      canvasCards
    }
  }
}
    `, ie = t.f`
    query GetDocCanvasCards($id: ID!) {
  doc(id: $id) {
    id
    canvasCards
  }
}
    `, it = t.f`
    mutation CreateFile($input: CreateFileInput!) {
  createFile(input: $input) {
    id
    pages {
      id
    }
  }
}
    `, ii = t.f`
    mutation DuplicateFile($duplicateFileInput: DuplicateFileInput!) {
  duplicateFile(input: $duplicateFileInput) {
    ...HomeFileFields
  }
}
    ${ee}
${Q}
${W}`, ir = t.f`
    mutation ConvertFileToGamma5($input: ConvertFileToGamma5Input!) {
  convertFileToGamma5(input: $input) {
    id
    mainPageId
    isTemplate
    pages {
      id
      archived
    }
  }
}
    `, io = t.f`
    query GetFiles($first: Int, $after: String, $workspaceId: ID, $createdBy: ID, $archived: Boolean, $sortBy: FileSortOrder, $isPrivate: Boolean, $isApiGenerated: Boolean, $isSite: Boolean, $isTemplate: Boolean) {
  files(
    first: $first
    after: $after
    workspaceId: $workspaceId
    createdBy: $createdBy
    archived: $archived
    sortBy: $sortBy
    isPrivate: $isPrivate
    isApiGenerated: $isApiGenerated
    isSite: $isSite
    isTemplate: $isTemplate
  ) {
    edges {
      node {
        ...HomeFileFields
      }
    }
    pageInfo {
      endCursor
      hasNextPage
    }
  }
}
    ${ee}
${Q}
${W}`, ia = t.f`
    query GetSharedFiles($first: Int, $after: String, $archived: Boolean, $sortBy: FileSortOrder) {
  sharedFiles(first: $first, after: $after, archived: $archived, sortBy: $sortBy) {
    edges {
      node {
        ...HomeFileFields
      }
    }
    pageInfo {
      endCursor
      hasNextPage
    }
  }
}
    ${ee}
${Q}
${W}`, is = t.f`
    query GetSharedWithYouFiles($workspaceId: ID!, $first: Int, $after: String) {
  sharedWithYouFiles(workspaceId: $workspaceId, first: $first, after: $after) {
    edges {
      node {
        ...HomeFileFields
      }
    }
    pageInfo {
      endCursor
      hasNextPage
    }
  }
}
    ${ee}
${Q}
${W}`, iu = t.f`
    query GetFilePermission($id: ID!) {
  filePermission(id: $id) {
    fileId
    permission
  }
}
    `, ic = t.f`
    query GetFile($id: ID!) {
  file(id: $id) {
    ...HomeFileFields
    titleEdited
    disabled
    permissions {
      ...FileGrantFields
    }
    savedTime
    publishedTime
    searchEngineIndexingEnabled
    isTemplate
    mainPageId
    pages {
      ...MinimalPageFields
    }
    theme {
      ...DefaultThemeFields
    }
    invitations {
      ...FileInvitationsFields
    }
    accessLinks {
      ...AccessLinkFields
    }
    collaborators {
      ...FileCollaboratorFields
    }
    workspace {
      id
      name
      products
      createdTime
      workspaceSettings {
        workspaceId
        sites
        accessLinks
        searchIndexing
        workspaceGuestInvites
      }
    }
  }
}
    ${ee}
${Q}
${W}
${Y}
${H}
${V}
${B}
${K}
${z}`, id = t.f`
    query GetPage($id: ID!, $password: String) {
  currentPage(id: $id, password: $password) {
    file {
      id
    }
    page {
      ...PageFields
    }
  }
}
    ${L}
${G}
${R}
${x}
${M}
${U}`, il = t.f`
    query GetCurrentPage($id: ID!, $password: String) {
  currentPage(id: $id, password: $password) {
    slackEmbedViewerId
    file {
      ...FileFields
    }
    page {
      ...PageFields
    }
  }
}
    ${X}
${V}
${B}
${j}
${W}
${z}
${K}
${Q}
${Y}
${J}
${H}
${L}
${G}
${R}
${x}
${M}
${U}`, ip = t.f`
    mutation ReorderPages($fileId: ID!, $pages: [ID!]!, $bounds: OrderBounds!) {
  reorderPages(input: {fileId: $fileId, pages: $pages, bounds: $bounds}) {
    id
    __typename
    pages {
      id
      pageOrder
    }
  }
}
    `, im = t.f`
    subscription SubscribeToPage($id: ID!) {
  doc(id: $id) {
    ... on DocSubscription {
      ...PageSubscriptionFields
    }
    ... on DocCommentsSubscription {
      id
      comments {
        ...CommentFields
      }
    }
    ... on DocReactionsSubscription {
      id
      reactions {
        ...ReactionFields
      }
    }
    ... on DocLinksSubscription {
      id
      links {
        url
        status
      }
    }
  }
}
    ${q}
${U}
${G}
${R}
${x}
${M}`, ih = t.f`
    query GetFolderGrantSubjects($id: ID!) {
  folder(id: $id) {
    id
    permissions {
      subjectType
      subjectId
    }
  }
}
    `, iI = t.f`
    query GetWorkspaceFonts($workspaceId: ID, $archived: Boolean, $sortBy: FontSortOrder) {
  fonts(workspaceId: $workspaceId, archived: $archived, sortBy: $sortBy) {
    ...Font
  }
}
    ${ei}`, iy = t.f`
    query GetGlobalFonts($isDefault: Boolean) {
  fonts(
    workspaceId: null
    archived: false
    isDefault: $isDefault
    sortBy: {field: name, direction: asc}
  ) {
    ...Font
  }
}
    ${ei}`;
  t.f`
    query GetFont($id: ID!) {
  font(id: $id) {
    ...Font
  }
}
    ${ei}`;
  let i$ = t.f`
    mutation CreateFont($input: CreateFontInput) {
  createFont(input: $input) {
    ...Font
  }
}
    ${ei}`, ig = t.f`
    mutation UpdateFont($input: UpdateFontInput) {
  updateFont(input: $input) {
    ...Font
  }
}
    ${ei}`, iv = t.f`
    mutation ArchiveFont($id: ID!) {
  archiveFont(id: $id) {
    ...Font
  }
}
    ${ei}`, ik = t.f`
    query GetDocGenerationSources($docGenerationId: ID!) {
  docGenerationSources(docGenerationId: $docGenerationId) {
    ...DocGenerationSourceFragment
  }
}
    ${er}`, ib = t.f`
    mutation CreateDocGenerationSource($input: CreateDocGenerationSourceInput!) {
  createDocGenerationSource(input: $input) {
    ...DocGenerationSourceFragment
  }
}
    ${er}`, iw = t.f`
    mutation CreateDocGenerationSources($input: CreateDocGenerationSourcesInput!) {
  createDocGenerationSources(input: $input) {
    ...DocGenerationSourceFragment
  }
}
    ${er}`, iD = t.f`
    mutation UpdateDocGenerationSource($id: ID!, $docGenerationId: ID!, $input: UpdateSourceInput!) {
  updateDocGenerationSource(
    id: $id
    docGenerationId: $docGenerationId
    input: $input
  ) {
    ...DocGenerationSourceFragment
  }
}
    ${er}`, iT = t.f`
    mutation DeleteDocGenerationSource($id: ID!, $docGenerationId: ID!) {
  deleteDocGenerationSource(id: $id, docGenerationId: $docGenerationId)
}
    `;
  t.f`
    subscription DocGenerationSourceUpdated($docGenerationId: ID!) {
  docGenerationSourceUpdated(docGenerationId: $docGenerationId) {
    ...DocGenerationSourceFragment
  }
}
    ${er}`;
  let iS = t.f`
    query GetGen3ChatState($docGenerationId: ID!) {
  gen3ChatState(docGenerationId: $docGenerationId) {
    ...Gen3ChatStateFragment
  }
}
    ${en}`, i_ = t.f`
    mutation SaveGen3ChatState($input: SaveGen3ChatStateInput!) {
  saveGen3ChatState(input: $input) {
    docGenerationId
    updatedAt
  }
}
    `, iF = t.f`
    query GetIconLibraries($workspaceId: ID!) {
  iconLibraries(workspaceId: $workspaceId) {
    ...IconLibraryFields
  }
}
    ${ea}
${eo}`, iC = t.f`
    query GetIconLibraryIcons($libraryId: ID!, $query: String, $first: Int!, $after: String) {
  iconLibraryIcons(
    libraryId: $libraryId
    query: $query
    first: $first
    after: $after
  ) {
    nodes {
      ...IconLibraryIconFields
    }
    pageInfo {
      endCursor
      hasNextPage
    }
  }
}
    ${eo}`, iE = t.f`
    mutation CreateIconLibrary($input: CreateIconLibraryInput!) {
  createIconLibrary(input: $input) {
    ...IconLibraryFields
  }
}
    ${ea}
${eo}`, iA = t.f`
    mutation UpdateIconLibrary($input: UpdateIconLibraryInput!) {
  updateIconLibrary(input: $input) {
    ...IconLibraryFields
  }
}
    ${ea}
${eo}`, iP = t.f`
    mutation DeleteIconLibrary($id: ID!, $workspaceId: ID!) {
  deleteIconLibrary(id: $id, workspaceId: $workspaceId) {
    ...IconLibraryFields
  }
}
    ${ea}
${eo}`, iN = t.f`
    mutation UpdateIconLibraryIcon($input: UpdateIconLibraryIconInput!) {
  updateIconLibraryIcon(input: $input) {
    ...IconLibraryIconFields
  }
}
    ${eo}`, iO = t.f`
    mutation DeleteIconLibraryIcons($input: DeleteIconLibraryIconsInput!) {
  deleteIconLibraryIcons(input: $input) {
    ...IconLibraryIconFields
  }
}
    ${eo}`, iR = t.f`
    mutation SetIconLibraryEditorVisibility($input: SetIconLibraryEditorVisibilityInput!) {
  setIconLibraryEditorVisibility(input: $input) {
    ...IconLibraryFields
  }
}
    ${ea}
${eo}`, iM = t.f`
    mutation PrepareIconLibraryUpload($input: PrepareIconLibraryUploadInput!) {
  prepareIconLibraryUpload(input: $input) {
    iconId
    params
    signature
    expires
  }
}
    `, ix = t.f`
    mutation RegisterIconLibraryUpload($input: RegisterIconLibraryUploadInput!) {
  registerIconLibraryUpload(input: $input) {
    ...IconLibraryIconFields
  }
}
    ${eo}`, iG = t.f`
    query GetIconLibraryIconSourceUrl($libraryId: ID!, $iconId: ID!, $workspaceId: ID!) {
  iconLibraryIconSourceUrl(
    libraryId: $libraryId
    iconId: $iconId
    workspaceId: $workspaceId
  )
}
    `, iU = t.f`
    query GenerationStatus($generationId: String!) {
  generationStatus(generationId: $generationId) {
    status
    gammaUrl
    error
  }
}
    `;
  t.f`
    mutation GenerateAnimation($input: GenerateAnimationInput!) {
  generateAnimation(input: $input) {
    id
    attrs
    workspaceId
    userId
  }
}
    `, t.f`
    mutation GenerateImageCard($input: GenerateImageCardInput!) {
  generateImageCard(input: $input) {
    id
    attrs
    workspaceId
    userId
  }
}
    `, t.f`
    mutation BeautifyCard($input: BeautifyCardInput!) {
  beautifyCard(input: $input) {
    id
    attrs
    workspaceId
    userId
  }
}
    `, t.f`
    mutation GenerateInfographic($input: GenerateInfographicInput!) {
  generateInfographic(input: $input) {
    id
    attrs
    workspaceId
    userId
  }
}
    `;
  let iL = t.f`
    query IsSavedMediaSearchEnabled($workspaceId: ID!) {
  isSavedMediaSearchEnabled(workspaceId: $workspaceId)
}
    `, iq = t.f`
    mutation CreateSavedMedia($input: CreateSavedMediaInput!) {
  createSavedMedia(input: $input) {
    ...SavedMediaBase
    folder {
      id
      resourceTypes
    }
  }
}
    ${es}`, iB = t.f`
    mutation AddSavedMediaToLibrary($id: ID!, $workspaceId: ID!) {
  addSavedMediaToLibrary(id: $id, workspaceId: $workspaceId) {
    ...SavedMediaBase
    isInMediaLibrary
  }
}
    ${es}`, iV = t.f`
    mutation ArchiveSavedMedia($id: ID!) {
  archiveSavedMedia(id: $id) {
    id
    folder {
      id
      resourceTypes
    }
  }
}
    `, ij = t.f`
    mutation ArchiveManySavedMedia($ids: [ID!]!) {
  archiveManySavedMedia(ids: $ids) {
    id
    folder {
      id
      resourceTypes
    }
  }
}
    `, iW = t.f`
    mutation UnarchiveManySavedMedia($ids: [ID!]!) {
  unarchiveManySavedMedia(ids: $ids) {
    id
    folder {
      id
      resourceTypes
    }
  }
}
    `;
  t.f`
    mutation DeleteSavedMedia($id: ID!) {
  deleteSavedMedia(id: $id)
}
    `;
  let iz = t.f`
    query GetSavedMediaById($id: ID!) {
  savedMediaById(id: $id) {
    ...SavedMediaBase
    isInMediaLibrary
  }
}
    ${es}`, iK = t.f`
    query GetUploadedMediaLibraryState($id: ID!, $workspaceId: ID!) {
  savedMediaById(id: $id) {
    id
    isInMediaLibrary(workspaceId: $workspaceId)
  }
}
    `, iQ = t.f`
    query GetSavedMediaByIds($workspaceId: ID!, $ids: [ID!]!) {
  savedMediaByIds(workspaceId: $workspaceId, ids: $ids) {
    ...SavedMediaFragment
  }
}
    ${eu}
${es}`, iY = t.f`
    query GetSavedMediaPermissions($id: ID!) {
  savedMediaById(id: $id) {
    ...SavedMediaPermissions
  }
}
    ${ec}`, iJ = t.f`
    mutation ModifySavedMediaPermissions($input: ModifySavedMediaPermissionsInput!) {
  modifySavedMediaPermissions(input: $input) {
    ...SavedMediaPermissions
  }
}
    ${ec}`, iH = t.f`
    mutation MoveSavedMediaToFolder($input: MoveSavedMediaToFolderInput!) {
  moveSavedMediaToFolder(input: $input) {
    ...SavedMediaFragment
    folder {
      id
      resourceTypes
    }
  }
}
    ${eu}
${es}`, iX = t.f`
    query SearchSavedMedia($workspaceId: ID!, $query: String!, $filter: SavedMediaLibraryFilter, $type: MediaType, $sources: [String!]) {
  searchSavedMedia(
    workspaceId: $workspaceId
    query: $query
    scope: workspace
    filter: $filter
    type: $type
    sources: $sources
  ) {
    ...SavedMediaFragment
  }
}
    ${eu}
${es}`, iZ = t.f`
    query SearchUserSavedMedia($workspaceId: ID!, $query: String!, $filter: SavedMediaLibraryFilter, $type: MediaType, $sources: [String!]) {
  searchSavedMedia(
    workspaceId: $workspaceId
    query: $query
    scope: user
    filter: $filter
    type: $type
    sources: $sources
  ) {
    ...SavedMediaBase
  }
}
    ${es}`, i0 = t.f`
    mutation FavoriteManySavedMedia($ids: [ID!]!) {
  favoriteManySavedMedia(ids: $ids) {
    ...SavedMediaBase
  }
}
    ${es}`, i1 = t.f`
    mutation UnfavoriteManySavedMedia($ids: [ID!]!) {
  unfavoriteManySavedMedia(ids: $ids) {
    ...SavedMediaBase
  }
}
    ${es}`, i2 = t.f`
    query GetWorkspaceSavedMedia($workspaceId: ID!, $types: [MediaType!]!, $source: String, $sources: [String!], $docId: ID, $themeId: ID, $interactionId: ID, $sortBy: SavedMediaSortOrder, $first: Int, $after: String, $last: Int, $before: String) {
  workspaceSavedMedia(
    workspaceId: $workspaceId
    types: $types
    source: $source
    sources: $sources
    docId: $docId
    themeId: $themeId
    interactionId: $interactionId
    sortBy: $sortBy
    first: $first
    after: $after
    last: $last
    before: $before
  ) {
    edges {
      node {
        ...SavedMediaBase
      }
    }
    pageInfo {
      endCursor
      hasNextPage
    }
  }
}
    ${es}`, i8 = t.f`
    query GetUserSavedMedia($workspaceId: ID!, $types: [MediaType!]!, $source: String, $sources: [String!], $docId: ID, $themeId: ID, $interactionId: ID, $mediaLibraryFilter: SavedMediaLibraryFilter, $sortBy: SavedMediaSortOrder, $first: Int, $after: String, $last: Int, $before: String) {
  userSavedMedia(
    workspaceId: $workspaceId
    types: $types
    source: $source
    sources: $sources
    docId: $docId
    themeId: $themeId
    interactionId: $interactionId
    mediaLibraryFilter: $mediaLibraryFilter
    sortBy: $sortBy
    first: $first
    after: $after
    last: $last
    before: $before
  ) {
    edges {
      node {
        ...SavedMediaBase
      }
    }
    pageInfo {
      endCursor
      hasNextPage
    }
  }
}
    ${es}`, i6 = t.f`
    query GetWorkspaceMediaLibrary($workspaceId: ID!, $types: [MediaType!]!, $source: String, $sources: [String!], $docId: ID, $themeId: ID, $interactionId: ID, $mediaLibraryFilter: SavedMediaLibraryFilter, $sortBy: SavedMediaSortOrder, $first: Int, $after: String, $last: Int, $before: String) {
  workspaceSavedMedia(
    workspaceId: $workspaceId
    types: $types
    source: $source
    sources: $sources
    docId: $docId
    themeId: $themeId
    interactionId: $interactionId
    mediaLibraryFilter: $mediaLibraryFilter
    sortBy: $sortBy
    first: $first
    after: $after
    last: $last
    before: $before
  ) {
    edges {
      node {
        ...SavedMediaFragment
      }
    }
    pageInfo {
      endCursor
      hasNextPage
    }
  }
}
    ${eu}
${es}`, i5 = t.f`
    query Products($workspaceId: ID, $productPriceFilter: ProductPriceInput, $productType: ProductType) {
  products(
    workspaceId: $workspaceId
    productPriceFilter: $productPriceFilter
    productType: $productType
  ) {
    id
    key
    prices {
      id
      price
      currency
      discount {
        price
        discountPercent
        discountAmount
      }
      frequencyUnit
      frequencyInterval
    }
  }
}
    `, i3 = t.f`
    query GetWorkspaceSubscriptions($workspaceId: ID!) {
  subscriptions(workspaceId: $workspaceId) {
    id
  }
}
    `, i4 = t.f`
    mutation CreateCheckoutSession($workspaceId: ID!, $items: [CheckoutItemInput!]!, $embedded: Boolean) {
  createCheckoutSession(
    workspaceId: $workspaceId
    items: $items
    embedded: $embedded
  ) {
    url
    clientSecret
  }
}
    `, i9 = t.f`
    mutation UpdateSubscriptionProduct($id: ID!, $productPriceId: String!, $newSeatCount: Int) {
  updateSubscriptionProduct(
    id: $id
    productPriceId: $productPriceId
    newSeatCount: $newSeatCount
  ) {
    id
    lastUpdateAttempt {
      ...LastUpdateAttemptFields
    }
  }
}
    ${eC}`, i7 = t.f`
    mutation UpdateSubscriptionSeats($workspaceId: ID!, $newSeatCount: Int!) {
  updateSubscriptionSeats(workspaceId: $workspaceId, newSeatCount: $newSeatCount) {
    id
    products {
      id
      key
      units
    }
    lastUpdateAttempt {
      ...LastUpdateAttemptFields
    }
  }
}
    ${eC}`, re = t.f`
    query PreviewSubscriptionUpdate($subscriptionId: ID!, $newProductPriceId: ID, $newSeatCount: Int) {
  previewSubscriptionUpdate(
    subscriptionId: $subscriptionId
    newProductPriceId: $newProductPriceId
    newSeatCount: $newSeatCount
  ) {
    amountDue
    currency
    periodStart
    periodEnd
    subtotal
    total
    taxAmount
    startingBalance
    endingBalance
    lineItems {
      id
      amount
      proration
      quantity
    }
  }
}
    `, rt = t.f`
    mutation CancelSubscriptionUpdate($id: ID!) {
  cancelSubscriptionUpdate(id: $id) {
    id
    workspaceId
    status
    billingSubscriptionId
    nextCreditRefillTime
    discountPercent
    enforceSeatLimit
    workspace {
      id
      billingCustomerId
    }
    managedByUser {
      id
      email
      displayName
      billingCustomerId
    }
    products {
      id
      name
      key
      productPrice {
        id
        price
        currency
        frequencyUnit
        frequencyInterval
      }
      units
      createdTime
    }
    scheduledUpdate {
      id
      subscriptionId
      updateType
      scheduledUpdateTime
      createdTime
      updatedTime
      productPrice {
        id
        price
        currency
        frequencyUnit
        frequencyInterval
        product {
          id
          key
          name
        }
      }
    }
    createdTime
    nextBillingTime
    expirationTime
    cancellationRequestedTime
  }
}
    `, ri = t.f`
    mutation ReactivateSubscription($id: ID!) {
  reactivateSubscription(id: $id) {
    id
    workspaceId
    status
    billingSubscriptionId
    nextCreditRefillTime
    discountPercent
    enforceSeatLimit
    workspace {
      id
      billingCustomerId
    }
    managedByUser {
      id
      email
      displayName
      billingCustomerId
    }
    products {
      id
      name
      key
      productPrice {
        id
        price
        currency
        frequencyUnit
        frequencyInterval
      }
      units
      createdTime
    }
    createdTime
    nextBillingTime
    expirationTime
    cancellationRequestedTime
  }
}
    `, rr = t.f`
    mutation CancelSubscription($id: ID!) {
  cancelSubscription(id: $id) {
    id
    workspaceId
    status
    billingSubscriptionId
    nextCreditRefillTime
    discountPercent
    enforceSeatLimit
    workspace {
      id
      billingCustomerId
    }
    managedByUser {
      id
      email
      displayName
      billingCustomerId
    }
    products {
      id
      name
      key
      productPrice {
        id
        price
        currency
        frequencyUnit
        frequencyInterval
      }
      units
      createdTime
    }
    createdTime
    nextBillingTime
    expirationTime
    cancellationRequestedTime
  }
}
    `, rn = t.f`
    query GetNotifications($workspaceId: ID!) {
  notifications(workspaceId: $workspaceId) {
    ...NotificationFields
  }
}
    ${ed}`, ro = t.f`
    mutation UpdateNotifications($workspaceId: ID!) {
  updateNotifications(workspaceId: $workspaceId) {
    ...NotificationFields
  }
}
    ${ed}`, ra = t.f`
    mutation UpdateNotificationStatus($workspaceId: ID!, $key: String!, $status: NotificationStatus!) {
  updateNotificationStatus(workspaceId: $workspaceId, key: $key, status: $status) {
    ...NotificationFields
  }
}
    ${ed}`, rs = t.f`
    query GlobalSearch($workspaceId: ID, $query: String!, $types: [SearchType!]!, $includeMediaFolders: Boolean = false) {
  search(
    orgId: $workspaceId
    query: $query
    types: $types
    includeMediaFolders: $includeMediaFolders
  ) {
    __typename
    ... on DocResult {
      ...DocResultFragment
    }
    ... on Folder {
      ...FolderFields
    }
  }
}
    ${el}
${eM}`, ru = t.f`
    query GlobalMediaSearch($workspaceId: ID!, $query: String!, $scope: SavedMediaSearchScope!) {
  searchSavedMedia(
    workspaceId: $workspaceId
    query: $query
    scope: $scope
    first: 10
  ) {
    ...SavedMediaBase
  }
}
    ${es}`, rc = t.f`
    query GetFilesForGlobalSearch($first: Int, $after: String, $workspaceId: ID, $createdBy: ID, $archived: Boolean, $sortBy: FileSortOrder) {
  files(
    first: $first
    after: $after
    workspaceId: $workspaceId
    createdBy: $createdBy
    archived: $archived
    sortBy: $sortBy
  ) {
    edges {
      node {
        ...FileFieldsForSearch
      }
    }
    pageInfo {
      endCursor
      hasNextPage
    }
  }
}
    ${ep}`, rd = t.f`
    query SharingSearchUser($workspaceId: ID!, $query: String!) {
  search(orgId: $workspaceId, query: $query, types: [user]) {
    __typename
    ... on User {
      ...ShareSearchUser
    }
  }
}
    ${ef}`, rl = t.f`
    query SharingSearchMembers($workspaceId: ID!, $query: String!) {
  search(orgId: $workspaceId, query: $query, types: [user], excludeGuests: true) {
    __typename
    ... on User {
      ...ShareSearchUser
    }
  }
}
    ${ef}`;
  t.f`
    query SharingSearchFolder($workspaceId: ID!, $query: String!) {
  search(orgId: $workspaceId, query: $query, types: [folder]) {
    __typename
    ... on Folder {
      ...FolderFields
    }
  }
}
    ${eM}`;
  let rp = t.f`
    query SharingSearchGroup($workspaceId: ID!, $query: String!) {
  search(orgId: $workspaceId, query: $query, types: [group]) {
    __typename
    ... on Group {
      ...ShareSearchGroup
    }
  }
}
    ${em}`, rf = t.f`
    query GetFileAccessRequests($fileId: ID!, $first: Int, $after: String) {
  accessRequests(
    resourceType: file
    resourceId: $fileId
    first: $first
    after: $after
  ) {
    nodes {
      ...AccessRequestFields
    }
    pageInfo {
      hasNextPage
      endCursor
    }
  }
}
    ${eh}`, rm = t.f`
    query GetMyFileAccessRequest($id: ID!) {
  file(id: $id) {
    id
    archived
    accessRequest {
      ...MyAccessRequestFields
    }
  }
}
    ${J}`, rh = t.f`
    mutation RequestFileAccess($fileId: ID!, $permission: Permission!) {
  requestAccess(resourceType: file, resourceId: $fileId, permission: $permission)
}
    `, rI = t.f`
    mutation RequestAccess($resourceType: AccessRequestRequestableResourceType!, $resourceId: ID!, $permission: Permission!) {
  requestAccess(
    resourceType: $resourceType
    resourceId: $resourceId
    permission: $permission
  )
}
    `, ry = t.f`
    mutation ReviewFileAccessRequest($id: ID!, $decision: AccessRequestDecision!, $permission: Permission) {
  reviewAccess(id: $id, decision: $decision, permission: $permission) {
    ...AccessRequestFields
  }
}
    ${eh}`, r$ = t.f`
    query GetFolder($id: ID!) {
  folder(id: $id) {
    ...FolderFields
    ...FolderPermissionFields
    accessRequest {
      ...MyAccessRequestFields
    }
  }
}
    ${eM}
${eI}
${J}`, rg = t.f`
    mutation ModifyFolderPermissions($input: ModifyFolderPermissionsInput!) {
  modifyFolderPermissions(input: $input) {
    ...FolderFields
    ...FolderPermissionFields
    files(first: 50) {
      nodes {
        id
        visibility
      }
    }
  }
}
    ${eM}
${eI}`, rv = t.f`
    query GetFolderAccessRequests($folderId: ID!, $first: Int, $after: String) {
  accessRequests(
    resourceType: folder
    resourceId: $folderId
    first: $first
    after: $after
  ) {
    nodes {
      ...AccessRequestFields
    }
    pageInfo {
      hasNextPage
      endCursor
    }
  }
}
    ${eh}`, rk = t.f`
    mutation UpdateSite($input: UpdateSiteInput!) {
  updateSite(input: $input) {
    id
    name
    faviconUrl
    themeId
    navEnabled
    navContent
    gtmContainerId
    metaPixelId
  }
}
    `, rb = t.f`
    mutation AddDomain($input: AddDomainInput!) {
  addDomain(input: $input) {
    id
    domains {
      id
      name
      status
    }
  }
}
    `, rw = t.f`
    mutation DeleteDomain($id: ID!) {
  deleteDomain(id: $id) {
    id
  }
}
    `, rD = t.f`
    mutation changeBuiltinDomain($input: ChangeBuiltinDomainInput!) {
  changeBuiltinDomain(input: $input) {
    id
    domains {
      name
      status
      builtin
    }
  }
}
    `;
  t.f`
    query GetSite($id: ID!) {
  site(id: $id) {
    ...SiteFragment
  }
}
    ${e$}
${ey}
${Q}
${V}
${B}
${H}`;
  let rT = t.f`
    query GetSiteForFile($id: ID!) {
  site(id: $id) {
    ...FileSiteFragment
  }
}
    ${ey}
${Q}`, rS = t.f`
    query GetDomains($workspaceId: ID!, $name: String!) {
  domains(workspaceId: $workspaceId, name: $name) {
    ...DefaultDomainsFields
    siteId
    siteName
    siteArchived
  }
}
    ${Q}`;
  t.f`
    query GetPublishedPageWithSnapshot($id: ID!) {
  publishedPage(id: $id) {
    id
    title
    file {
      id
      title
      archived
      disabled
      workspace {
        products
        id
        __typename
      }
      theme {
        ...DefaultThemeFields
      }
      site {
        id
        hasCustomDomain
        faviconUrl
        navEnabled
        navContent
        gtmContainerId
        metaPixelId
      }
      createdTime
      updatedTime
      editedTime
      publishedTime
      savedTime
      links {
        url
        nodeType
        status
      }
      mainPageId
      pages {
        id
        title
        description
        archived
        path
        offline
        createdTime
        updatedTime
        editedTime
        previewUrl
        pageOrder
        currentSnapshotId
        publishedSnapshotId
        publishedTime
      }
      isTemplate
      source
      __typename
    }
    editors {
      user {
        id
        firstName
        lastName
        displayName
        profileImageUrl
        __typename
      }
      docId
      lastEdited
      __typename
    }
    publishedSnapshot {
      id
      content
    }
    previewUrl
    editedTime
    canonicalUrl
    links {
      url
      nodeType
      status
    }
    searchEngineIndexingAllowed
    __typename
  }
}
    ${V}
${B}`;
  let r_ = t.f`
    mutation PublishSite($id: ID!) {
  publishSite(id: $id) {
    ...SiteFragment
  }
}
    ${e$}
${ey}
${Q}
${V}
${B}
${H}`, rF = t.f`
    mutation UnpublishSite($id: ID!) {
  unpublishSite(id: $id) {
    ...SiteFragment
  }
}
    ${e$}
${ey}
${Q}
${V}
${B}
${H}`, rC = t.f`
    mutation PublishDoc($id: ID!) {
  publishDoc(id: $id) {
    id
    publishedTime
    publishedSnapshot {
      id
    }
  }
}
    `, rE = t.f`
    mutation VerifyDomain($id: ID!) {
  verifyDomain(id: $id) {
    id
    domains {
      id
      name
      status
    }
  }
}
    `, rA = t.f`
    mutation TransferDomain($id: ID!, $siteId: ID!) {
  transferDomain(id: $id, siteId: $siteId) {
    id
    siteId
    name
  }
}
    `, rP = t.f`
    mutation MakeCanonicalDomain($id: ID!) {
  makeCanonicalDomain(id: $id) {
    id
    domains {
      ...DefaultDomainsFields
    }
  }
}
    ${Q}`, rN = t.f`
    query CheckDomain($name: String!) {
  checkDomain(name: $name) {
    ok
    dns {
      status
      errors {
        code
        message
      }
    }
    ssl {
      ok
      errors {
        code
        message
      }
    }
    http {
      ok
      errors {
        code
        message
      }
    }
    actions {
      code
      data
    }
  }
}
    `, rO = t.f`
    query GetSkills($workspaceId: String!, $visibility: Visibility) {
  skills(workspaceId: $workspaceId, visibility: $visibility) {
    ...SkillMetadata
  }
}
    ${eg}`, rR = t.f`
    query GetTrashedSkills($workspaceId: String!) {
  skills(workspaceId: $workspaceId, archived: true) {
    ...SkillMetadata
  }
}
    ${eg}`, rM = t.f`
    query GetSkill($id: ID!) {
  skill(id: $id) {
    ...SkillMetadata
    currentVersion {
      content
    }
  }
}
    ${eg}`, rx = t.f`
    mutation CreateSkill($input: CreateSkillInput!) {
  createSkill(input: $input) {
    ...SkillMetadata
  }
}
    ${eg}`, rG = t.f`
    mutation ModifySkillPermissions($input: ModifySkillPermissionsInput!) {
  modifySkillPermissions(input: $input) {
    ...SkillMetadata
  }
}
    ${eg}`, rU = t.f`
    mutation UnshareSkill($id: ID!, $expectedVersionId: String!) {
  modifySkillPermissions(
    input: {id: $id, expectedVersionId: $expectedVersionId, workspaceAccess: null}
  ) {
    ...SkillMetadata
  }
}
    ${eg}`, rL = t.f`
    mutation ArchiveSkill($id: ID!) {
  archiveSkill(id: $id) {
    ...SkillMetadata
  }
}
    ${eg}`, rq = t.f`
    mutation UnarchiveSkill($id: ID!) {
  unarchiveSkill(id: $id) {
    ...SkillMetadata
  }
}
    ${eg}`, rB = t.f`
    mutation DeleteSkill($id: ID!) {
  deleteSkill(id: $id)
}
    `, rV = t.f`
    query GetTeammate($workspaceId: String!) {
  teammate(workspaceId: $workspaceId) {
    isAdmin
    hasManagerGrant
    teammate {
      ...TeammateFields
    }
    slack {
      ...TeammateSlackFields
    }
    channels {
      ...TeammateChannelFields
    }
  }
}
    ${ev}
${ek}
${eb}`, rj = t.f`
    query GetTeammateSlackChannels($id: ID!) {
  teammateSlackChannels(id: $id) {
    channels {
      id
      name
      isPrivate
      memberCount
      isMember
    }
    complete
  }
}
    `, rW = t.f`
    mutation CreateTeammate($workspaceId: String!, $input: CreateTeammateInput!) {
  createTeammate(workspaceId: $workspaceId, input: $input) {
    ...TeammateFields
  }
}
    ${ev}`, rz = t.f`
    mutation UpdateTeammate($id: ID!, $input: UpdateTeammateInput!) {
  updateTeammate(id: $id, input: $input) {
    teammate {
      ...TeammateFields
    }
    slackSync {
      ...TeammateSlackSyncFields
    }
  }
}
    ${ev}
${ew}`, rK = t.f`
    mutation StartTeammateSlackAuthorize($workspaceId: String!) {
  startTeammateSlackAuthorize(workspaceId: $workspaceId) {
    url
  }
}
    `, rQ = t.f`
    mutation InstallTeammateSlack($id: ID!) {
  installTeammateSlack(id: $id) {
    status
    authorizeUrl
  }
}
    `, rY = t.f`
    mutation SyncTeammateSlack($id: ID!, $reinstall: Boolean) {
  syncTeammateSlack(id: $id, reinstall: $reinstall) {
    ...TeammateSlackSyncFields
  }
}
    ${ew}`, rJ = t.f`
    mutation StartTeammateSlackLink($id: ID!) {
  startTeammateSlackLink(id: $id) {
    url
  }
}
    `, rH = t.f`
    mutation UnlinkTeammateSlack($id: ID!) {
  unlinkTeammateSlack(id: $id)
}
    `, rX = t.f`
    mutation SetTeammateChannels($id: ID!, $conversationIds: [String!]!, $knownConversationIds: [String!]) {
  setTeammateChannels(
    id: $id
    conversationIds: $conversationIds
    knownConversationIds: $knownConversationIds
  ) {
    notJoined
    notLeft
  }
}
    `, rZ = t.f`
    mutation UpdateTeammateChannel($channelId: ID!, $input: UpdateTeammateChannelInput!) {
  updateTeammateChannel(channelId: $channelId, input: $input) {
    ...TeammateChannelFields
  }
}
    ${eb}`, r0 = t.f`
    mutation DisconnectTeammateSlack($connectionId: ID!, $slackAppId: String!) {
  disconnectTeammateSlack(connectionId: $connectionId, slackAppId: $slackAppId) {
    slackAppDeleted
  }
}
    `, r1 = t.f`
    subscription TeammateEvents($workspaceId: String!) {
  teammateEvents(workspaceId: $workspaceId) {
    kind
  }
}
    `, r2 = t.f`
    query SearchDocsToMakeTemplates($workspaceId: ID, $query: String!) {
  search(orgId: $workspaceId, query: $query, types: [doc], isTemplate: false) {
    __typename
    ... on DocResult {
      ...DocResultFragment
      file {
        id
        workspaceAccess
        workspace {
          id
        }
        collaborators {
          user {
            id
          }
          permission
        }
        permissions {
          subjectType
          subjectId
          permission
        }
      }
    }
  }
}
    ${el}`, r8 = t.f`
    query GetFilesForWorkspaceTemplates($first: Int, $after: String, $workspaceId: ID, $archived: Boolean, $sortBy: FileSortOrder) {
  files(
    first: $first
    after: $after
    workspaceId: $workspaceId
    archived: $archived
    sortBy: $sortBy
    isTemplate: false
  ) {
    edges {
      node {
        id
        title
        mainPageId
        previewUrl
        editedTime
        createdBy {
          id
          displayName
        }
        editors {
          user {
            id
            displayName
            profileImageUrl
          }
        }
        site {
          id
        }
        workspaceAccess
        workspace {
          id
        }
        collaborators {
          user {
            id
          }
          permission
        }
        permissions {
          subjectType
          subjectId
          permission
        }
      }
    }
    pageInfo {
      endCursor
      hasNextPage
    }
  }
}
    `, r6 = t.f`
    query GetTemplateFilesForWorkspace($first: Int, $after: String, $workspaceId: ID, $archived: Boolean, $createdBy: ID, $brandId: ID, $sortBy: FileSortOrder) {
  files(
    first: $first
    after: $after
    workspaceId: $workspaceId
    archived: $archived
    createdBy: $createdBy
    brandId: $brandId
    sortBy: $sortBy
    isTemplate: true
  ) {
    edges {
      node {
        ...TemplateFileFields
      }
    }
    pageInfo {
      endCursor
      hasNextPage
    }
  }
}
    ${eD}`, r5 = t.f`
    mutation CreateTemplateFromFile($input: CreateTemplateFromFileInput!) {
  createTemplateFromFile(input: $input) {
    id
    mainPageId
  }
}
    `, r3 = t.f`
    mutation ConvertFileToTemplate($input: ConvertFileToTemplateInput!) {
  convertFileToTemplate(input: $input) {
    id
    isTemplate
    mainPageId
  }
}
    `, r4 = t.f`
    query SearchTemplates($workspaceId: ID, $query: String!, $isTemplate: Boolean, $createdBy: ID) {
  search(
    orgId: $workspaceId
    query: $query
    types: [doc]
    isTemplate: $isTemplate
    createdBy: $createdBy
  ) {
    __typename
    ... on DocResult {
      ...DocResultFragment
      file {
        id
        archived
        canvasCards
        visibility
        workspaceAccess
        myPermission
        workspace {
          id
        }
        collaborators {
          user {
            id
          }
          permission
        }
      }
    }
  }
}
    ${el}`, r9 = t.f`
    query GetTemplateFile($id: ID!) {
  file(id: $id) {
    ...TemplateFileFields
    brandId
  }
}
    ${eD}`, r7 = t.f`
    mutation CreateTheme($input: CreateThemeInput!) {
  createTheme(input: $input) {
    ...DefaultThemeFields
    ...ThemeCreatedByFields
    docCount
  }
}
    ${V}
${B}
${eT}`, ne = t.f`
    mutation UpdateTheme($input: UpdateThemeInput!) {
  updateTheme(input: $input) {
    ...DefaultThemeFields
    ...ThemeCreatedByFields
    docCount
  }
}
    ${V}
${B}
${eT}`, nt = t.f`
    mutation MakeThemeStandard($id: ID!, $newId: ID) {
  makeThemeStandard(id: $id, newId: $newId) {
    ...DefaultThemeFields
    docCount
  }
}
    ${V}
${B}`, ni = t.f`
    mutation DuplicateTheme($id: ID!) {
  duplicateTheme(id: $id) {
    ...DefaultThemeFields
    ...ThemeCreatedByFields
  }
}
    ${V}
${B}
${eT}`, nr = t.f`
    query GetTheme($id: ID) {
  theme(id: $id) {
    ...DefaultThemeFields
    ...ThemeCreatedByFields
  }
}
    ${V}
${B}
${eT}`, nn = t.f`
    query GetThemeWithCount($id: ID) {
  theme(id: $id) {
    ...DefaultThemeFields
    ...ThemeCreatedByFields
    docCount
    siteCount
  }
}
    ${V}
${B}
${eT}`, no = t.f`
    query GetThemes($workspaceId: ID, $archived: Boolean) {
  themes(workspaceId: $workspaceId, archived: $archived) {
    ...DefaultThemeFields
    ...ThemeCreatedByFields
  }
}
    ${V}
${B}
${eT}`, na = t.f`
    mutation ArchiveTheme($id: ID!) {
  archiveTheme(id: $id) {
    ...DefaultThemeFields
    ...ThemeCreatedByFields
    docCount
    siteCount
  }
}
    ${V}
${B}
${eT}`, ns = t.f`
    mutation UnarchiveTheme($id: ID!) {
  unarchiveTheme(id: $id) {
    ...DefaultThemeFields
    ...ThemeCreatedByFields
  }
}
    ${V}
${B}
${eT}`, nu = t.f`
    query GetFileThemeData($fileId: ID!) {
  file(id: $fileId) {
    id
    theme {
      id
    }
    fileTheme {
      ...DefaultThemeFields
    }
  }
}
    ${V}
${B}`, nc = t.f`
    mutation UpdateFileThemeData($input: UpdateFileThemeInput!) {
  updateFileTheme(input: $input) {
    id
    fileTheme {
      ...DefaultThemeFields
    }
    theme {
      ...DefaultThemeFields
    }
  }
}
    ${V}
${B}`, nd = t.f`
    mutation RestoreThemeFromSnapshot($input: RestoreThemeFromSnapshotInput!) {
  restoreThemeFromSnapshot(input: $input)
}
    `, nl = t.f`
    query GetDocMention($id: ID!) {
  doc(id: $id) {
    id
    title
    updatedTime
    editedTime
    previewUrl
    createdTime
    createdBy {
      id
      displayName
      email
      profileImageUrl
    }
    file {
      id
      fileUser {
        id
        favorited
      }
    }
    editors {
      user {
        id
        displayName
        profileImageUrl
      }
      lastViewed
      lastEdited
    }
  }
}
    `, np = t.f`
    subscription SubscribeToDocMention($id: ID!) {
  doc(id: $id) {
    ... on DocSubscription {
      id
      title
      updatedTime
      editedTime
      previewUrl
      editors {
        user {
          id
          displayName
          profileImageUrl
        }
        lastViewed
        lastEdited
      }
    }
  }
}
    `, nf = t.f`
    mutation UpdateUser($input: UpdateUserInput!) {
  updateUser(input: $input) {
    id
    jobFunction
    referrer
    trainingOptOutTime
  }
}
    `, nm = t.f`
    mutation UpdateUserSettings($patch: [JSONPatch!]) {
  updateUserSettings(patch: $patch) {
    showWorkspaceSetup
    showGetStarted
    welcomeDocId
    locale
    unsubscribeAnnouncementEmails
    unsubscribeOnboardingEmails
    goals
    onboardingComplete
  }
}
    `, nh = t.f`
    query GetGraphqlUser {
  user {
    id
    firstName
    lastName
    displayName
    profileImageUrl
    email
    trainingOptOutTime
    workspaceMemberships {
      workspace {
        id
        name
        adminCount
        memberCount
        gammaDataProcessingRole
        billingAdminUserId
      }
      role
      disabled
    }
    groupMemberships {
      groupId
      workspaceId
      role
    }
    settings {
      unsubscribeOnboardingEmails
      unsubscribeAnnouncementEmails
    }
    authProviders {
      authProvider
    }
  }
}
    `, nI = t.f`
    mutation DeleteUser {
  deleteUser {
    id
  }
}
    `, ny = t.f`
    mutation CreateIntegration($input: CreateIntegrationInput!) {
  createIntegration(input: $input) {
    id
    integrations
  }
}
    `, n$ = t.f`
    query UserIntegrations {
  userIntegrations {
    id
    integrations
  }
}
    `, ng = t.f`
    mutation PublishLinkedInSkill {
  publishLinkedInSkill {
    tier
    lastPublishedAt
  }
}
    `, nv = t.f`
    query UserSkillLevel {
  userSkillLevel {
    tier
    level
    lastPublishedAt
  }
}
    `, nk = t.f`
    mutation DisconnectLinkedInSkill {
  disconnectLinkedInSkill
}
    `;
  t.f`
    query GetPublicApiKeys($workspaceId: ID!) {
  publicApiKeys(workspaceId: $workspaceId) {
    ...PublicApiKeyFields
  }
}
    ${eS}`, t.f`
    mutation CreatePublicApiKey($input: CreatePublicApiKeyInput!) {
  createPublicApiKey(input: $input) {
    apiKey {
      ...PublicApiKeyFields
    }
    plaintextKey
  }
}
    ${eS}`, t.f`
    mutation UpdatePublicApiKey($input: UpdatePublicApiKeyInput!) {
  updatePublicApiKey(input: $input) {
    ...PublicApiKeyFields
  }
}
    ${eS}`, t.f`
    mutation DeletePublicApiKey($input: DeletePublicApiKeyInput!) {
  deletePublicApiKey(input: $input)
}
    `;
  let nb = t.f`
    query GetWorkspaceGroups($workspaceId: String!, $sortBy: GroupSortOrder, $query: String, $first: Int, $after: String) {
  groups(
    workspaceId: $workspaceId
    sortBy: $sortBy
    query: $query
    first: $first
    after: $after
  ) {
    edges {
      node {
        ...WorkspaceGroupFields
      }
    }
    pageInfo {
      endCursor
      hasNextPage
    }
  }
}
    ${e_}`, nw = t.f`
    query GetGroup($id: ID!) {
  group(id: $id) {
    ...WorkspaceGroupFields
    members {
      id
      userId
      role
      user {
        id
        displayName
        email
        profileImageUrl
      }
    }
    ...GroupAccessRequestFields
  }
}
    ${e_}
${eF}`, nD = t.f`
    mutation RequestGroupAccess($groupId: ID!) {
  requestGroupAccess(groupId: $groupId) {
    ...WorkspaceGroupFields
    ...GroupAccessRequestFields
  }
}
    ${e_}
${eF}`, nT = t.f`
    mutation ReviewGroupAccessRequest($input: ReviewGroupAccessRequestInput!) {
  reviewGroupAccessRequest(input: $input) {
    ...WorkspaceGroupFields
    members {
      id
      userId
      role
      user {
        id
        displayName
        email
        profileImageUrl
      }
    }
    ...GroupAccessRequestFields
  }
}
    ${e_}
${eF}`, nS = t.f`
    query GetGroupAccessRequests($groupId: ID!, $first: Int, $after: String) {
  groupAccessRequests(groupId: $groupId, first: $first, after: $after) {
    nodes {
      id
      user {
        id
        displayName
        email
        profileImageUrl
      }
    }
    pageInfo {
      hasNextPage
      endCursor
    }
  }
}
    `, n_ = t.f`
    query GetGroupFolders($groupId: ID!) {
  groupFolders(groupId: $groupId) {
    id
    name
    permission
  }
}
    `, nF = t.f`
    query GetGroupFiles($groupId: ID!, $first: Int, $after: String) {
  groupFiles(groupId: $groupId, first: $first, after: $after) {
    nodes {
      id
      title
      mainPageId
      permission
    }
    pageInfo {
      hasNextPage
      endCursor
    }
  }
}
    `, nC = t.f`
    mutation CreateGroup($input: CreateGroupInput!) {
  createGroup(input: $input) {
    ...WorkspaceGroupFields
  }
}
    ${e_}`, nE = t.f`
    mutation AddGroupMembers($input: AddGroupMembersInput!) {
  addGroupMembers(input: $input) {
    ...WorkspaceGroupFields
    members {
      id
      userId
      role
      user {
        id
        displayName
        email
        profileImageUrl
      }
    }
    ...GroupAccessRequestFields
  }
}
    ${e_}
${eF}`, nA = t.f`
    mutation RemoveGroupMembers($input: RemoveGroupMembersInput!) {
  removeGroupMembers(input: $input) {
    ...WorkspaceGroupFields
    members {
      id
      userId
      role
      user {
        id
        displayName
        email
        profileImageUrl
      }
    }
    ...GroupAccessRequestFields
  }
}
    ${e_}
${eF}`, nP = t.f`
    mutation UpdateGroup($input: UpdateGroupInput!) {
  updateGroup(input: $input) {
    ...WorkspaceGroupFields
    members {
      id
      userId
      role
      user {
        id
        displayName
        email
        profileImageUrl
      }
    }
  }
}
    ${e_}`, nN = t.f`
    mutation DeleteGroup($id: ID!) {
  deleteGroup(id: $id)
}
    `, nO = t.f`
    query GetWorkspaceSubscription($workspaceId: ID!, $includeExpired: Boolean) {
  subscription(workspaceId: $workspaceId, includeExpired: $includeExpired) {
    ...WorkspaceSubscriptionFields
  }
}
    ${eE}
${eC}`, nR = t.f`
    subscription SubscribeToWorkspaceSubscription($workspaceId: ID!, $includeExpired: Boolean) {
  workspaceSubscription(
    workspaceId: $workspaceId
    includeExpired: $includeExpired
  ) {
    ...WorkspaceSubscriptionFields
  }
}
    ${eE}
${eC}`, nM = t.f`
    mutation UpdateWorkspace($input: UpdateWorkspaceInput!) {
  updateWorkspace(input: $input) {
    id
    name
    defaultThemeId
    defaultIconLibraryId
    logoUrl
    workspaceMemberPermission
    accessLinkPermission
  }
}
    `, nx = t.f`
    query GetWorkspaceMembers($first: Int, $after: String, $sortBy: WorkspaceMembersSortOrder, $id: ID!, $query: String, $role: WorkspaceRole, $affiliation: MemberAffiliation) {
  workspaceMembers(
    id: $id
    first: $first
    after: $after
    sortBy: $sortBy
    query: $query
    role: $role
    affiliation: $affiliation
  ) {
    edges {
      cursor
      node {
        displayName
        id
        createdTime
        profileImageUrl
        email
        workspaceMemberships {
          workspace {
            id
          }
          role
          createdTime
          disabled
        }
      }
    }
    pageInfo {
      endCursor
      hasNextPage
    }
  }
}
    `, nG = t.f`
    query GetWorkspaceGuests($workspaceId: ID!, $sortBy: WorkspaceGuestsSortOrder, $first: Int, $after: String) {
  workspaceGuests(
    workspaceId: $workspaceId
    sortBy: $sortBy
    first: $first
    after: $after
  ) {
    edges {
      cursor
      node {
        id
        createdTime
        user {
          id
          displayName
          email
          profileImageUrl
        }
      }
    }
    pageInfo {
      endCursor
      hasNextPage
    }
  }
}
    `, nU = t.f`
    query GetPendingGuestInvitees($workspaceId: ID!, $first: Int!, $after: String) {
  pendingGuestInvitees(workspaceId: $workspaceId, first: $first, after: $after) {
    invitees {
      email
      invitationCount
      inviterCount
      invitations {
        id
        fileId
        title
        isPrivate
        createdTime
        invitedBy {
          id
          displayName
          profileImageUrl
        }
      }
    }
    pageInfo {
      endCursor
      hasNextPage
    }
    totalInviteeCount
  }
}
    `, nL = t.f`
    mutation RevokeFileInvitations($workspaceId: ID!, $email: String!) {
  revokeFileInvitations(workspaceId: $workspaceId, email: $email)
}
    `, nq = t.f`
    query GetWorkspaceUserResourceAccess($workspaceId: ID!, $userId: ID!) {
  workspaceUserResourceAccess(workspaceId: $workspaceId, userId: $userId) {
    hasMoreFiles
    files {
      id
      name
      isPrivate
      createdByUser
    }
    hasMoreFolders
    folders {
      id
      name
      isPrivate
      permission
      createdByUser
    }
  }
}
    `, nB = t.f`
    mutation RevokeGuestAccess($workspaceId: ID!, $userIds: [ID!]!) {
  revokeGuestAccess(workspaceId: $workspaceId, userIds: $userIds)
}
    `, nV = t.f`
    query GetWorkspace($id: String!) {
  workspace(id: $id) {
    id
    name
    adminCount
    memberCount
    groupCount
    billingCustomerId
    invitations {
      id
      email
      role
      createdTime
    }
    defaultThemeId
    defaultIconLibraryId
    logoUrl
    workspaceMemberPermission
    accessLinkPermission
    gammaDataProcessingRole
    workspaceSettings {
      workspaceId
      accessLinks
      sites
      workspaceSharing
      searchIndexing
      apiKeyGeneration
      settingsPageAccess
      themeAndFontManagement
      iconLibraryManagement
      templateCreation
      workspaceGuestInvites
      ssoJoinMode
      agent_network_egress_level
      agent_network_allowlist
      agent_network_denylist
      agent_web_search_allowed
      agentWebImagesAllowed
    }
    ssoOrganization {
      id
      createdTime
      emailDomains {
        emailDomain
      }
      directorySyncActivatedTime
      ssoActivatedTime
      auditLogsEnabledTime
    }
  }
}
    `, nj = t.f`
    query GetWorkspaceInviteCode($id: String!) {
  workspaceInviteCode(id: $id)
}
    `, nW = t.f`
    query GetWorkspaceTrustedDevice($workspaceId: ID!) {
  workspaceTrustedDevice(workspaceId: $workspaceId)
}
    `, nz = t.f`
    mutation UpdateMemberRole($workspaceId: ID!, $userId: ID!, $role: WorkspaceRole) {
  updateMemberRole(workspaceId: $workspaceId, userId: $userId, role: $role) {
    id
    workspaceMemberships {
      workspace {
        id
        name
      }
      role
      disabled
      createdTime
    }
  }
}
    `, nK = t.f`
    query WorkspaceMemberApiCredentials($workspaceId: ID!, $userId: ID!) {
  workspaceMemberApiCredentials(workspaceId: $workspaceId, userId: $userId) {
    activeApiKeyCount
    hasConnectedApps
  }
}
    `, nQ = t.f`
    mutation WorkspaceAdminForceSignOut($workspaceId: ID!, $userId: ID!, $revokeApiKeys: Boolean!, $disconnectConnectedApps: Boolean!) {
  workspaceAdminForceSignOut(
    workspaceId: $workspaceId
    userId: $userId
    revokeApiKeys: $revokeApiKeys
    disconnectConnectedApps: $disconnectConnectedApps
  ) {
    success
    revokedApiKeyCount
    disconnectedAppCount
  }
}
    `, nY = t.f`
    query WorkspaceForceSignOutAllTargets($workspaceId: ID!) {
  workspaceForceSignOutAllTargets(workspaceId: $workspaceId) {
    memberCount
    membersWithApiKeysCount
    hasMembersWithConnectedApps
  }
}
    `, nJ = t.f`
    mutation WorkspaceAdminForceSignOutAll($workspaceId: ID!, $revokeApiKeys: Boolean!, $disconnectConnectedApps: Boolean!) {
  workspaceAdminForceSignOutAll(
    workspaceId: $workspaceId
    revokeApiKeys: $revokeApiKeys
    disconnectConnectedApps: $disconnectConnectedApps
  ) {
    jobId
    status
    memberCount
    processedCount
    revokedApiKeyCount
  }
}
    `, nH = t.f`
    query WorkspaceForceSignOutAllJob($workspaceId: ID!, $jobId: ID!) {
  workspaceForceSignOutAllJob(workspaceId: $workspaceId, jobId: $jobId) {
    jobId
    status
    memberCount
    processedCount
    revokedApiKeyCount
  }
}
    `, nX = t.f`
    mutation RemoveMember($workspaceId: ID!, $userId: ID!, $keepAsGuest: Boolean!) {
  removeMember(
    workspaceId: $workspaceId
    userId: $userId
    keepAsGuest: $keepAsGuest
  ) {
    id
    name
    adminCount
  }
}
    `, nZ = t.f`
    mutation RevokeWorkspaceInvitation($id: ID!) {
  revokeWorkspaceInvitation(id: $id) {
    id
    invitations {
      id
      email
      role
      createdTime
    }
  }
}
    `, n0 = t.f`
    mutation LeaveWorkspace($workspaceId: ID!) {
  leaveWorkspace(workspaceId: $workspaceId) {
    id
    workspaceMemberships {
      workspace {
        id
        name
      }
      role
      disabled
      createdTime
    }
  }
}
    `, n1 = t.f`
    mutation UpdateWorkspaceSettings($input: UpdateWorkspaceSettingsInput!) {
  updateWorkspaceSettings(input: $input) {
    workspaceId
    accessLinks
    sites
    workspaceSharing
    searchIndexing
    templateCreation
    apiKeyGeneration
    settingsPageAccess
    themeAndFontManagement
    iconLibraryManagement
    workspaceGuestInvites
    agent_network_egress_level
    agent_network_allowlist
    agent_network_denylist
    agent_web_search_allowed
    agentWebImagesAllowed
  }
}
    `, n2 = t.f`
    query WorkspaceGuestAccessStats($workspaceId: ID!) {
  workspaceGuestAccessStats(workspaceId: $workspaceId) {
    guestCount
    pendingInviteeCount
  }
}
    `, n8 = t.f`
    query WorkspaceAccessLinkFileStats($workspaceId: ID!) {
  workspaceAccessLinkFileStats(workspaceId: $workspaceId) {
    filesWithAccessLinks
    filesWithEditOrCommentAccessLinks
    filesWithViewAccessLinks
    filesWithCommentAccessLinks
    filesWithEditAccessLinks
  }
}
    `, n6 = t.f`
    query WorkspaceAccessLinkFileCount($workspaceId: ID!, $filter: WorkspaceAccessLinkFileFilter!) {
  workspaceAccessLinkFileCount(workspaceId: $workspaceId, filter: $filter)
}
    `, n5 = t.f`
    query WorkspaceAccessLinkFiles($workspaceId: ID!, $query: String, $accessLinkPermissions: [Permission!], $createdByUserId: ID, $isTemplate: Boolean, $archived: Boolean, $passwordProtected: Boolean, $sortDirection: SortDirection, $first: Int, $after: String) {
  workspaceAccessLinkFiles(
    workspaceId: $workspaceId
    query: $query
    accessLinkPermissions: $accessLinkPermissions
    createdByUserId: $createdByUserId
    isTemplate: $isTemplate
    archived: $archived
    passwordProtected: $passwordProtected
    sortDirection: $sortDirection
    first: $first
    after: $after
  ) {
    edges {
      cursor
      node {
        id
        title
        createdTime
        editedTime
        archived
        isTemplate
        passwordProtected
        accessLinkPermission
        createdBy {
          id
          displayName
          email
          profileImageUrl
        }
        accessLinks {
          id
          docId
          type
          permission
          url
        }
      }
    }
    pageInfo {
      hasNextPage
      endCursor
    }
  }
}
    `, n3 = t.f`
    query WorkspaceTemplatesForAdmin($workspaceId: ID!, $query: String, $archived: Boolean!, $sortBy: WorkspaceAdminFileSortOrder, $fileVersion: FileVersion, $createdByUserId: ID, $visibility: [Visibility!], $first: Int!, $after: String) {
  workspaceFilesForAdmin(
    workspaceId: $workspaceId
    query: $query
    isTemplate: true
    archived: $archived
    sortBy: $sortBy
    fileVersion: $fileVersion
    createdByUserId: $createdByUserId
    visibility: $visibility
    first: $first
    after: $after
  ) {
    nodes {
      id
      title
      mainPageId
      contentType
      createdTime
      editedTime
      fileVersion
      visibility
      workspacePermission
      myPermission
      createdBy {
        id
        displayName
        firstName
        lastName
        email
        profileImageUrl
        deleted
        workspaceGuest
      }
    }
    pageInfo {
      hasNextPage
      endCursor
    }
  }
}
    `, n4 = t.f`
    mutation WorkspaceAdminArchiveTemplates($workspaceId: ID!, $fileIds: [ID!]!, $notifyManagers: Boolean, $entryPoint: AdminEntryPoint) {
  workspaceAdminArchiveTemplates(
    workspaceId: $workspaceId
    fileIds: $fileIds
    notifyManagers: $notifyManagers
    entryPoint: $entryPoint
  )
}
    `, n9 = t.f`
    mutation WorkspaceAdminRestoreTemplates($workspaceId: ID!, $fileIds: [ID!]!, $notifyManagers: Boolean) {
  workspaceAdminRestoreTemplates(
    workspaceId: $workspaceId
    fileIds: $fileIds
    notifyManagers: $notifyManagers
  )
}
    `, n7 = t.f`
    mutation WorkspaceAdminGetFileAccess($workspaceId: ID!, $fileIds: [ID!]!, $notifyManagers: Boolean) {
  workspaceAdminGetFileAccess(
    workspaceId: $workspaceId
    fileIds: $fileIds
    notifyManagers: $notifyManagers
  )
}
    `, oe = t.f`
    mutation RevokeWorkspaceFileAccessLinks($workspaceId: ID!, $fileIds: [ID!]!, $notifyManagers: Boolean!) {
  revokeWorkspaceFileAccessLinks(
    workspaceId: $workspaceId
    fileIds: $fileIds
    notifyManagers: $notifyManagers
  )
}
    `, ot = t.f`
    mutation RevokeMatchingWorkspaceFileAccessLinks($workspaceId: ID!, $filter: WorkspaceAccessLinkFileFilter!, $notifyManagers: Boolean!) {
  revokeMatchingWorkspaceFileAccessLinks(
    workspaceId: $workspaceId
    filter: $filter
    notifyManagers: $notifyManagers
  )
}
    `, oi = t.f`
    mutation RemindWorkspaceInvitations($workspaceId: ID!, $ids: [ID!]!) {
  remindWorkspaceInvitations(workspaceId: $workspaceId, ids: $ids) {
    id
  }
}
    `, or = t.f`
    mutation AddSeatsAndInviteMembers($workspaceId: ID!, $newSeatCount: Int!, $invitees: [InvitationInput!]!) {
  addSeatsAndInviteMembers(
    workspaceId: $workspaceId
    newSeatCount: $newSeatCount
    invitees: $invitees
  ) {
    id
    name
    adminCount
    memberCount
    invitations {
      id
      email
      role
      createdTime
    }
  }
}
    `, on = t.f`
    query WorkspaceConsolidationNotice($id: String!) {
  workspace(id: $id) {
    id
    consolidationNotice {
      role
      otherWorkspaceName
      scheduledTime
    }
  }
}
    `, oo = t.f`
    query WorkspaceSSOOrganization($id: String!) {
  workspace(id: $id) {
    id
    ssoOrganization {
      id
      emailDomains {
        emailDomain
      }
      sessionDurationSeconds
      workspaceCaptureTime
      directorySyncActivatedTime
      ssoInitiatedTime
      ssoActivatedTime
      pendingOrganizationDomains {
        id
        domain
        state
      }
    }
  }
}
    `, oa = t.f`
    mutation InitiateSSOSetup($workspaceId: ID!) {
  initiateSSOSetup(workspaceId: $workspaceId) {
    success
  }
}
    `, os = t.f`
    mutation RemoveSSOSetupDomain($workspaceId: ID!, $ssoOrganizationId: ID!, $domainId: ID!) {
  removeSSOSetupDomain(
    workspaceId: $workspaceId
    ssoOrganizationId: $ssoOrganizationId
    domainId: $domainId
  )
}
    `, ou = t.f`
    mutation SetWorkspaceSSOSessionDuration($workspaceId: ID!, $ssoOrganizationId: ID!, $sessionDurationSeconds: Int!) {
  setWorkspaceSSOSessionDuration(
    workspaceId: $workspaceId
    ssoOrganizationId: $ssoOrganizationId
    sessionDurationSeconds: $sessionDurationSeconds
  ) {
    id
    sessionDurationSeconds
  }
}
    `, oc = t.f`
    mutation ReactivateWorkspace($workspaceId: ID!) {
  reactivateWorkspace(workspaceId: $workspaceId) {
    id
  }
}
    `, od = t.f`
    mutation CancelWorkspaceDeletion($workspaceId: ID!) {
  cancelWorkspaceDeletion(workspaceId: $workspaceId) {
    id
  }
}
    `, ol = t.f`
    query GetContentCenterNotice($workspaceId: ID!) {
  contentCenterNotice(workspaceId: $workspaceId) {
    version
    acknowledged
  }
}
    `, op = t.f`
    mutation AcknowledgeContentCenterNotice($workspaceId: ID!, $version: String!) {
  acknowledgeContentCenterNotice(workspaceId: $workspaceId, version: $version)
}
    `, of = t.f`
    query SearchMention($workspaceId: ID!, $query: String!, $types: [SearchType!] = [user, doc]) {
  search(orgId: $workspaceId, query: $query, types: $types) {
    __typename
    ... on DocResult {
      ...DocResultFragment
    }
    ... on User {
      id
      displayName
      email
      profileImageUrl
    }
  }
}
    ${el}`;
  t.f`
    query GetDocRobots($id: ID!) {
  doc(id: $id) {
    id
    title
    createdTime
    updatedTime
    searchEngineIndexingAllowed
    canonicalUrl
    currentSnapshot {
      id
      docId
      content
    }
    previewUrl
    organization {
      id
      name
      products
      __typename
    }
    createdBy {
      displayName
      id
      email
      deleted
    }
    links {
      url
      nodeType
      status
    }
    theme {
      ...DefaultThemeFields
    }
  }
}
    ${V}
${B}`;
  let om = t.f`
    mutation InviteMembers($workspaceId: ID!, $invitees: [InvitationInput!]!) {
  inviteMembers(orgId: $workspaceId, invitees: $invitees) {
    id
    name
    invitations {
      email
    }
  }
}
    `, oh = t.f`
    mutation CreateComment($input: CreateCommentInput) {
  createComment(input: $input) {
    id
    docId
    cardId
    content
    targetText
    targetHtml
    createdTime
    updatedTime
    commentId
    archived
    targetId
    status
    user {
      ...CommentAuthorFields
    }
    replies {
      ...ReplyFields
    }
    reactions {
      ...ReactionFields
    }
  }
}
    ${R}
${x}
${M}`, oI = t.f`
    mutation UpdateComment($input: UpdateCommentInput!) {
  updateComment(input: $input) {
    id
    docId
    content
    updatedTime
  }
}
    `, oy = t.f`
    mutation UpdateCommentStatus($input: UpdateCommentStatusInput!) {
  updateCommentStatus(input: $input) {
    id
    status
    updatedTime
  }
}
    `, o$ = t.f`
    mutation RemoveComment($id: ID!) {
  archiveComment(id: $id) {
    id
    archived
  }
}
    `, og = t.f`
    mutation AddReaction($reactionInput: AddReactionInput!) {
  addReaction(input: $reactionInput) {
    ...ReactionFields
  }
}
    ${M}`, ov = t.f`
    mutation RemoveReaction($reactionInput: RemoveReactionInput!) {
  removeReaction(input: $reactionInput) {
    ...ReactionFields
  }
}
    ${M}`, ok = t.f`
    query GetMemoAnalytics($memoId: ID!) {
  memoStats(id: $memoId) {
    memoId
    uniqueViewers
    uniqueEditors
    cardCount
    lastOpened
    viewers {
      user {
        id
        displayName
        email
        profileImageUrl
      }
      visitorId
      lastOpened
      cardsViewed
    }
    dailyViews {
      dayCount
      timezone
      everyone {
        date
        uniqueVisitors
      }
      viewers {
        date
        uniqueVisitors
      }
    }
  }
}
    `, ob = t.f`
    query GetDocCardsAnalytics($docId: ID!, $userId: ID) {
  docCardsStats(docId: $docId, userId: $userId) {
    docId
    uniqueVisitors
    uniqueEditors
    cardCount
    everyone {
      cardId
      viewTimePercent
      viewersPercent
    }
    viewers {
      cardId
      viewTimePercent
      viewersPercent
    }
  }
}
    `;
  t.f`
    mutation UpdateSearchEngineIndexing($fileId: ID!, $enable: Boolean!) {
  updateSearchEngineIndexing(fileId: $fileId, enable: $enable) {
    id
    searchEngineIndexingEnabled
  }
}
    `;
  let ow = t.f`
    query GetPublicDoc($docId: ID!) {
  publicDoc(id: $docId) {
    id
    logoUrl
  }
}
    `, oD = t.f`
    query GetDocCurrentSnapshotId($id: ID!) {
  doc(id: $id) {
    id
    currentSnapshotId
  }
}
    `, oT = t.f`
    query GetDocCurrentSnapshot($id: ID!, $password: String) {
  doc(id: $id, password: $password) {
    id
    currentSnapshot {
      content
      __typename
    }
  }
}
    `, oS = t.f`
    query BrandDashboardBrands($workspaceId: ID!) {
  brands(workspaceId: $workspaceId) {
    id
    workspaceId
    name
    iconUrl
  }
}
    `, o_ = t.f`
    query BrandDashboardBrand($id: ID!) {
  brand(id: $id) {
    ...BrandDashboardBrandFields
  }
}
    ${eN}`, oF = t.f`
    mutation BrandDashboardUpdateBrand($input: UpdateBrandInput!) {
  updateBrand(input: $input) {
    ...BrandDashboardBrandFields
  }
}
    ${eN}`, oC = t.f`
    query BrandDashboardArchivedBrands($workspaceId: ID!) {
  brands(workspaceId: $workspaceId, archived: true) {
    id
    workspaceId
    name
    iconUrl
    permissions {
      subjectType
      subjectId
      permission
    }
  }
}
    `, oE = t.f`
    mutation BrandDashboardArchiveBrand($id: ID!) {
  archiveBrand(id: $id) {
    id
    archivedTime
  }
}
    `, oA = t.f`
    mutation BrandDashboardUnarchiveBrand($id: ID!) {
  unarchiveBrand(id: $id) {
    id
    archivedTime
  }
}
    `, oP = t.f`
    mutation BrandDashboardDeleteBrand($id: ID!) {
  deleteBrand(id: $id)
}
    `, oN = t.f`
    query GetDirectoryGroups($ssoOrganizationId: ID!) {
  directoryGroups(ssoOrganizationId: $ssoOrganizationId) {
    ...DirectoryGroupFields
  }
}
    ${eR}
${eO}`, oO = t.f`
    mutation CreateGroupFromDirectoryGroup($input: CreateGroupFromDirectoryGroupInput!) {
  createGroupFromDirectoryGroup(input: $input) {
    ...DirectoryGroupFields
  }
}
    ${eR}
${eO}`, oR = t.f`
    mutation LinkDirectoryGroup($input: LinkDirectoryGroupInput!) {
  linkDirectoryGroup(input: $input) {
    ...DirectoryGroupFields
  }
}
    ${eR}
${eO}`, oM = t.f`
    mutation UnlinkDirectoryGroup($input: UnlinkDirectoryGroupInput!) {
  unlinkDirectoryGroup(input: $input) {
    ...DirectoryGroupFields
  }
}
    ${eR}
${eO}`, ox = t.f`
    mutation SyncAllDirectoryGroups($ssoOrganizationId: ID!) {
  syncAllDirectoryGroups(ssoOrganizationId: $ssoOrganizationId)
}
    `, oG = t.f`
    mutation DeleteLinkedGroup($input: DeleteLinkedGroupInput!) {
  deleteLinkedGroup(input: $input) {
    ...DirectoryGroupFields
  }
}
    ${eR}
${eO}`, oU = t.f`
    mutation CreatePage($fileId: ID!, $title: String, $titleEdited: Boolean, $initialContent: BaseSnapshotInput, $attributes: JSON, $source: DocSource, $path: String!, $offline: Boolean) {
  createPage(
    input: {fileId: $fileId, title: $title, titleEdited: $titleEdited, initialContent: $initialContent, attributes: $attributes, source: $source, path: $path, offline: $offline}
  ) {
    id
  }
}
    `, oL = t.f`
    query GetSnapshots($docId: ID!, $first: Int, $after: String) {
  snapshots(docId: $docId, first: $first, after: $after) {
    edges {
      node {
        id
        docId
        createdTime
        editors {
          displayName
          id
        }
        schemaVersion
      }
    }
    pageInfo {
      endCursor
      hasNextPage
    }
  }
}
    `, oq = t.f`
    query GetSnapshot($snapshotId: ID!, $password: String) {
  snapshot(id: $snapshotId, password: $password) {
    createdTime
    id
    content
    schemaVersion
    fileYdocVersion
    theme {
      ...DefaultThemeFields
    }
  }
}
    ${V}
${B}`, oB = t.f`
    query GetSnapshotContent($snapshotId: ID!, $password: String) {
  snapshot(id: $snapshotId, password: $password) {
    id
    content
  }
}
    `;
  t.f`
    query GetDocForSnapshotViewer($id: ID!) {
  doc(id: $id) {
    id
    currentSnapshotId
    createdTime
    title
    createdBy {
      profileImageUrl
      displayName
      id
    }
  }
}
    `;
  let oV = t.f`
    query GetOwnerlessFiles($workspaceId: ID!, $first: Int!, $after: String, $query: String, $sortBy: OwnerlessFileSortOrder, $excludeGuestManaged: Boolean, $createdByUserId: ID) {
  ownerlessFiles(
    workspaceId: $workspaceId
    first: $first
    after: $after
    query: $query
    sortBy: $sortBy
    excludeGuestManaged: $excludeGuestManaged
    createdByUserId: $createdByUserId
  ) {
    nodes {
      id
      title
      mainPageId
      contentType
      createdTime
      editedTime
      visibility
      createdBy {
        id
        firstName
        lastName
        email
        deleted
        workspaceGuest
      }
    }
    pageInfo {
      endCursor
      hasNextPage
    }
  }
}
    `, oj = t.f`
    mutation AssignOwnerlessFiles($workspaceId: ID!, $fileIds: [ID!]!, $userIds: [ID!]!) {
  assignOwnerlessFiles(
    workspaceId: $workspaceId
    fileIds: $fileIds
    userIds: $userIds
  )
}
    `, oW = t.f`
    query GetFormerWorkspaceMembers($workspaceId: ID!, $query: String, $first: Int, $after: String) {
  formerWorkspaceMembers(
    workspaceId: $workspaceId
    query: $query
    first: $first
    after: $after
  ) {
    edges {
      node {
        id
        firstName
        lastName
        displayName
        email
        profileImageUrl
      }
    }
    pageInfo {
      endCursor
      hasNextPage
    }
  }
}
    `, oz = t.f`
    query GetUnownedFolders($workspaceId: String!) {
  unownedFolders(workspaceId: $workspaceId) {
    ...FolderFields
    createdBy {
      id
      email
    }
    permissions {
      subjectType
      subjectId
      permission
    }
    previousOwners {
      userId
      displayName
      email
      profileImageUrl
      status
    }
  }
}
    ${eM}`, oK = t.f`
    query GetUnownedFolderCount($workspaceId: String!) {
  unownedFolderCount(workspaceId: $workspaceId)
}
    `, oQ = t.f`
    query GetFolders($workspaceId: String!) {
  folders(workspaceId: $workspaceId) {
    pinned {
      ...FolderFields
    }
    recent {
      ...FolderFields
    }
    all {
      ...FolderFields
    }
  }
}
    ${eM}`, oY = t.f`
    query GetFolderFiles($id: ID!, $first: Int, $after: String, $sortBy: FileSortOrder, $createdBy: ID) {
  folder(id: $id) {
    ...FolderFields
    files(
      archived: false
      sortBy: $sortBy
      createdBy: $createdBy
      first: $first
      after: $after
    ) {
      edges {
        node {
          ...HomeFileFields
        }
      }
      pageInfo {
        endCursor
        hasNextPage
      }
    }
  }
}
    ${eM}
${ee}
${Q}
${W}`, oJ = t.f`
    mutation CreateFolder($input: CreateFolderInput!) {
  createFolder(input: $input) {
    ...FolderFields
  }
}
    ${eM}`, oH = t.f`
    mutation UpdateFolder($input: UpdateFolderInput!) {
  updateFolder(input: $input) {
    ...FolderFields
  }
}
    ${eM}`, oX = t.f`
    mutation AssignFolderOwner($input: AssignFolderOwnerInput!) {
  assignFolderOwner(input: $input) {
    ...FolderFields
  }
}
    ${eM}`, oZ = t.f`
    mutation PinFolder($id: ID!) {
  pinFolder(id: $id) {
    ...FolderFields
  }
}
    ${eM}`, o0 = t.f`
    mutation UnpinFolder($id: ID!) {
  unpinFolder(id: $id) {
    ...FolderFields
  }
}
    ${eM}`, o1 = t.f`
    mutation MoveFilesToFolder($input: MoveFilesToFolderInput!) {
  moveFilesToFolder(input: $input)
}
    `, o2 = t.f`
    mutation DeleteFolder($id: ID!) {
  deleteFolder(id: $id)
}
    `, o8 = t.f`
    mutation SendCode($input: SendCodeInput!) {
  sendCode(input: $input) {
    emailSent
    provider
    link
  }
}
    `, o6 = t.f`
    query VerifyCode($input: VerifyCodeInput!) {
  verifyCode(input: $input) {
    verified
    isNew
  }
}
    `, o5 = t.f`
    mutation Signin($input: SigninInput!) {
  signin(input: $input) {
    success
  }
}
    `, o3 = t.f`
    mutation Signup($input: SignupInput!) {
  signup(input: $input) {
    id
    organizations {
      id
      workspaceSettings {
        workspaceId
        signupTreatment
      }
    }
    settings {
      showWorkspaceSetup
      showGetStarted
      welcomeDocId
    }
  }
}
    `, o4 = t.f`
    mutation ResetPassword($input: ResetPasswordInput!) {
  resetPassword(input: $input) {
    success
  }
}
    `, o9 = t.f`
    mutation ChangePassword($input: ChangePasswordInput!) {
  changePassword(input: $input) {
    success
  }
}
    `, o7 = t.f`
    mutation AddPasswordSignin($input: AddPasswordSigninInput!) {
  addPasswordSignin(input: $input) {
    success
  }
}
    `, ae = t.f`
    mutation SignOutOfAllDevices {
  signOutOfAllDevices {
    success
  }
}
    `, at = t.f`
    subscription UserEvents {
  userEvents {
    __typename
    ... on LogoutEvent {
      eventType
      timestamp
    }
  }
}
    `, ai = t.f`
    query GetInvitation($id: ID!, $email: String!, $inviteCode: String!) {
  invitation(id: $id, email: $email, inviteCode: $inviteCode) {
    id
    title
    email
    fileId
    invitedBy {
      displayName
    }
    permission
  }
}
    `, ar = t.f`
    mutation AcceptFileInvitation($fileId: ID!, $inviteCode: String!) {
  acceptFileInvitation(fileId: $fileId, inviteCode: $inviteCode) {
    id
  }
}
    `, an = t.f`
    query GetWorkspaceInvitation($email: String!, $inviteCode: String!, $workspaceId: String) {
  workspaceInvitation(
    email: $email
    inviteCode: $inviteCode
    workspaceId: $workspaceId
  ) {
    email
    workspaceId
    workspace {
      name
    }
    invitedBy {
      displayName
    }
    requireSSOForJoin
  }
}
    `, ao = t.f`
    mutation JoinWorkspace($input: Invite!) {
  joinWorkspace(input: $input) {
    success
  }
}
    `;
  e.s(["$K", 0, og, "UK", 0, tN, "O4", 0, e7, "g2", 0, e5, "eP", 0, oh, "D0", 0, it, "cT", 0, ny, "x1", 0, iq, "dw", 0, rW, "B1", 0, ti, "Vy", 0, tr, "sf", 0, e9, "$", 0, r0, "yA", 0, eP, "Jt", 0, eA, "Fp", 0, ii, "yg", 0, t8, "eC", 0, t5, "IJ", 0, et, "vC", 0, Z, "LU", 0, eB, "B8", 0, e1, "cU", 0, e6, "cK", 0, e8, "Vu", 0, e2, "j6", 0, e0, "N0", 0, ol, "xE", 0, il, "hD", 0, tb, "Tn", 0, te, "Sx", 0, oT, "eL", 0, eW, "D2", 0, ik, "lV", 0, nl, "Sb", 0, tA, "E5", 0, iu, "qC", 0, nu, "SP", 0, ih, "q0", 0, oQ, "i3", 0, iS, "fy", 0, iy, "Lq", 0, nw, "oj", 0, rn, "k$", 0, iz, "l1", 0, iQ, "Lf", 0, rM, "ei", 0, oB, "eM", 0, oL, "Mk", 0, rV, "XL", 0, rj, "j_", 0, r9, "dY", 0, r6, "ia", 0, nr, "RM", 0, no, "Mh", 0, i8, "Sy", 0, nV, "XS", 0, iI, "QV", 0, i6, "sI", 0, i2, "uB", 0, nO, "Wy", 0, rQ, "E4", 0, H, "Uu", 0, L, "ln", 0, tS, "lB", 0, o$, "Nm", 0, ov, "jm", 0, nd, "pq", 0, of, "tt", 0, e4, "Wn", 0, rX, "G1", 0, rd, "nj", 0, rK, "fw", 0, rJ, "lG", 0, tn, "WW", 0, np, "hR", 0, tP, "kX", 0, im, "BR", 0, nR, "w1", 0, rY, "Hz", 0, r1, "LN", 0, t3, "vo", 0, rH, "ny", 0, e3, "Cl", 0, oI, "XQ", 0, oy, "pu", 0, eq, "pl", 0, nc, "jK", 0, tL, "no", 0, rZ, "i9", 0, rz, "gs", 0, nf, "b4", 0, nm, "j$", 0, n5, "nC", 0, n3, "PO", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(ar, t10);
  }, "Ya", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(op, t10);
  }, "NL", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(rb, t10);
  }, "MO", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(tF, t10);
  }, "MV", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(t6, t10);
  }, "dg", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(tX, t10);
  }, "x0", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(nE, t10);
  }, "At", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(o7, t10);
  }, "vK", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(og, t10);
  }, "xg", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(iB, t10);
  }, "JD", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(or, t10);
  }, "Zc", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(eU, t10);
  }, "RE", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(eG, t10);
  }, "fA", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(tT, t10);
  }, "_2", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(tN, t10);
  }, "Lj", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(tx, t10);
  }, "yG", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(iv, t10);
  }, "a$", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(ij, t10);
  }, "JB", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(tz, t10);
  }, "Ay", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(iV, t10);
  }, "Om", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(rL, t10);
  }, "Eq", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(na, t10);
  }, "wR", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(oX, t10);
  }, "B9", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(oj, t10);
  }, "SG", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(oE, t10);
  }, "zV", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(oC, t10);
  }, "SN", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(o_, t10);
  }, "eh", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(oS, t10);
  }, "XE", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(oP, t10);
  }, "qo", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(oA, t10);
  }, "bo", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(oF, t10);
  }, "Ot", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(rr, t10);
  }, "TM", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(rt, t10);
  }, "iZ", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(od, t10);
  }, "kc", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(rD, t10);
  }, "yM", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(o9, t10);
  }, "js", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(rN, t10);
  }, "oW", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(tp, t10);
  }, "JM", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(tl, t10);
  }, "KD", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(ir, t10);
  }, "I$", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(r3, t10);
  }, "eQ", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(i4, t10);
  }, "Ph", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(oh, t10);
  }, "Y1", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(eL, t10);
  }, "ks", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(ib, t10);
  }, "Kk", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(iw, t10);
  }, "CT", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(oJ, t10);
  }, "g7", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(i$, t10);
  }, "cE", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(oO, t10);
  }, "Ei", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(nC, t10);
  }, "Gy", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(iE, t10);
  }, "zc", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(oU, t10);
  }, "CG", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(iq, t10);
  }, "X_", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(rx, t10);
  }, "go", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(r5, t10);
  }, "L0", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(r7, t10);
  }, "nR", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(td, t10);
  }, "ug", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(iT, t10);
  }, "gt", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(rw, t10);
  }, "AL", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(t4, t10);
  }, "JA", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(t9, t10);
  }, "TC", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(o2, t10);
  }, "P2", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(nN, t10);
  }, "rW", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(iO, t10);
  }, "fo", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(iP, t10);
  }, "e8", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(oG, t10);
  }, "S9", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(tQ, t10);
  }, "RJ", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(rB, t10);
  }, "oa", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(nI, t10);
  }, "Px", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(t2, t10);
  }, "q2", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(nk, t10);
  }, "iM", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(ii, t10);
  }, "Ww", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(t8, t10);
  }, "ve", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(ni, t10);
  }, "gy", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(t1, t10);
  }, "Z6", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(t_, t10);
  }, "MR", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(t5, t10);
  }, "ML", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(i0, t10);
  }, "Li", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(ej, t10);
  }, "ZE", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(eQ, t10);
  }, "ac", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(eB, t10);
  }, "Mo", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(eJ, t10);
  }, "Zm", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(eY, t10);
  }, "jo", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(eV, t10);
  }, "w_", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(iU, t10);
  }, "wV", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(ol, t10);
  }, "Xh", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return n.f(tt, t10);
  }, "HG", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(tt, t10);
  }, "B7", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return n.f(t7, t10);
  }, "Hk", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(t7, t10);
  }, "Ca", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return n.f(il, t10);
  }, "BA", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(il, t10);
  }, "uw", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(tb, t10);
  }, "Ka", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(tw, t10);
  }, "RI", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(oN, t10);
  }, "YI", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return n.f(ie, t10);
  }, "ym", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(ob, t10);
  }, "$H", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return n.f(oD, t10);
  }, "$h", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return n.f(oT, t10);
  }, "ZO", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(oT, t10);
  }, "TI", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return n.f(eW, t10);
  }, "k3", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(ez, t10);
  }, "Eb", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(nl, t10);
  }, "$G", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return n.f(rS, t10);
  }, "dX", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(rf, t10);
  }, "eg", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(tE, t10);
  }, "ZP", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return n.f(ic, t10);
  }, "lw", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(tA, t10);
  }, "Ta", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return n.f(tC, t10);
  }, "Vn", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(iu, t10);
  }, "$3", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(ic, t10);
  }, "kC", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(nu, t10);
  }, "AB", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(rc, t10);
  }, "e1", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(r8, t10);
  }, "V8", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(io, t10);
  }, "dZ", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(rv, t10);
  }, "Mx", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(oY, t10);
  }, "ZM", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(r$, t10);
  }, "a6", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(oW, t10);
  }, "Pw", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(iy, t10);
  }, "UU", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(nh, t10);
  }, "Dk", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(nS, t10);
  }, "cq", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(nF, t10);
  }, "Vc", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(n_, t10);
  }, "Kr", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(nw, t10);
  }, "uQ", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(iF, t10);
  }, "B0", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return n.f(iG, t10);
  }, "UA", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(iC, t10);
  }, "Hb", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(ai, t10);
  }, "_Z", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return n.f(ok, t10);
  }, "RK", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(ok, t10);
  }, "wZ", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(rm, t10);
  }, "pj", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(rn, t10);
  }, "PM", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(eZ, t10);
  }, "gZ", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(oV, t10);
  }, "an", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return n.f(id, t10);
  }, "cf", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(nU, t10);
  }, "yI", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(eH, t10);
  }, "KA", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return n.f(ow, t10);
  }, "F4", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(iz, t10);
  }, "Di", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(iY, t10);
  }, "Sf", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(ia, t10);
  }, "TO", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(is, t10);
  }, "m3", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return n.f(rT, t10);
  }, "xj", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(rM, t10);
  }, "qE", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(rO, t10);
  }, "nc", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(oB, t10);
  }, "Nd", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return n.f(oq, t10);
  }, "XM", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(oq, t10);
  }, "zX", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(oL, t10);
  }, "ys", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(r6, t10);
  }, "GQ", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return n.f(nr, t10);
  }, "Ik", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(nr, t10);
  }, "jY", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(nn, t10);
  }, "bN", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return n.f(no, t10);
  }, "MZ", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(no, t10);
  }, "a", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(rR, t10);
  }, "D3", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(oK, t10);
  }, "WV", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(oz, t10);
  }, "tQ", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(iK, t10);
  }, "$X", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(tI, t10);
  }, "ke", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(tf, t10);
  }, "Ys", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(ty, t10);
  }, "Ek", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(i8, t10);
  }, "M2", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(th, t10);
  }, "WF", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(tm, t10);
  }, "zk", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(iI, t10);
  }, "Zd", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(nb, t10);
  }, "Mq", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(nG, t10);
  }, "mE", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(an, t10);
  }, "Oy", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(nj, t10);
  }, "N8", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(i6, t10);
  }, "e3", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(nx, t10);
  }, "wT", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(nV, t10);
  }, "KY", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(i2, t10);
  }, "sD", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(nO, t10);
  }, "v0", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(i3, t10);
  }, "px", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return n.f(nW, t10);
  }, "lb", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return n.f(nq, t10);
  }, "Gg", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(nq, t10);
  }, "IF", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return n.f(ru, t10);
  }, "YH", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return n.f(rs, t10);
  }, "IV", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(oa, t10);
  }, "WI", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(om, t10);
  }, "Yf", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(iL, t10);
  }, "ez", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(ao, t10);
  }, "C9", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(n0, t10);
  }, "fe", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(oR, t10);
  }, "cV", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(rP, t10);
  }, "GD", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(nt, t10);
  }, "e2", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(t0, t10);
  }, "JH", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(rg, t10);
  }, "Xb", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(iJ, t10);
  }, "GU", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(rG, t10);
  }, "uG", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(o1, t10);
  }, "f7", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(iH, t10);
  }, "ni", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(eK, t10);
  }, "EI", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(oZ, t10);
  }, "xN", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(tS, t10);
  }, "CU", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(iM, t10);
  }, "Ng", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(ts, t10);
  }, "hE", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(re, t10);
  }, "th", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return n.f(i5, t10);
  }, "ep", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(i5, t10);
  }, "lN", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(rC, t10);
  }, "wl", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(ng, t10);
  }, "dV", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(r_, t10);
  }, "FY", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(to, t10);
  }, "Zf", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(ri, t10);
  }, "fj", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(oc, t10);
  }, "xJ", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(eX, t10);
  }, "ih", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(ix, t10);
  }, "Vd", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(oi, t10);
  }, "vl", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(o$, t10);
  }, "pt", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(tZ, t10);
  }, "A_", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(tJ, t10);
  }, "Wx", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(nA, t10);
  }, "AY", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(nX, t10);
  }, "Rm", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(ov, t10);
  }, "dW", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(os, t10);
  }, "dd", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(ip, t10);
  }, "fY", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(ex, t10);
  }, "tb", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(rI, t10);
  }, "PP", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(ta, t10);
  }, "uL", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(rh, t10);
  }, "Y2", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(nD, t10);
  }, "Rr", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(o4, t10);
  }, "eE", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(nd, t10);
  }, "WT", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(ry, t10);
  }, "T7", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(nT, t10);
  }, "uR", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(nL, t10);
  }, "RN", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(nB, t10);
  }, "k4", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(ot, t10);
  }, "n1", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(oe, t10);
  }, "FN", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(nZ, t10);
  }, "NP", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(tD, t10);
  }, "QQ", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(i_, t10);
  }, "lq", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return n.f(r2, t10);
  }, "K3", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(of, t10);
  }, "Gd", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(iX, t10);
  }, "PA", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return n.f(r4, t10);
  }, "ZC", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(iZ, t10);
  }, "b8", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(o8, t10);
  }, "zO", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(tY, t10);
  }, "Jn", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(iR, t10);
  }, "nA", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(ou, t10);
  }, "jU", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(rp, t10);
  }, "Rl", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(rl, t10);
  }, "nS", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(rd, t10);
  }, "Gz", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(ae, t10);
  }, "oU", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(o5, t10);
  }, "Nl", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(o3, t10);
  }, "fI", 0, function(e10) {
    return D(tP, { ...T, ...e10 });
  }, "KU", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(ox, t10);
  }, "fN", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(rA, t10);
  }, "wW", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(tg, t10);
  }, "Qe", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(tM, t10);
  }, "km", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(tG, t10);
  }, "Ze", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(iW, t10);
  }, "LV", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(tK, t10);
  }, "Im", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(rq, t10);
  }, "tf", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(ns, t10);
  }, "Jr", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(t3, t10);
  }, "jr", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(i1, t10);
  }, "wt", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(oM, t10);
  }, "cH", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(o0, t10);
  }, "JX", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(rF, t10);
  }, "NO", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(rU, t10);
  }, "jL", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(oI, t10);
  }, "ME", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(oy, t10);
  }, "fc", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(tu, t10);
  }, "XU", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(eq, t10);
  }, "ud", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(iD, t10);
  }, "Vv", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(tO, t10);
  }, "ly", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(tq, t10);
  }, "nF", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(tH, t10);
  }, "j3", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(nc, t10);
  }, "hu", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(tL, t10);
  }, "al", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(tU, t10);
  }, "Cm", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(tR, t10);
  }, "Ds", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(oH, t10);
  }, "MM", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(ig, t10);
  }, "wX", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(nP, t10);
  }, "yH", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(iN, t10);
  }, "Dt", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(iA, t10);
  }, "aZ", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(nz, t10);
  }, "z0", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(ra, t10);
  }, "rf", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(ro, t10);
  }, "_u", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(tV, t10);
  }, "np", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(tW, t10);
  }, "_4", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(tj, t10);
  }, "xV", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(tB, t10);
  }, "kv", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(rk, t10);
  }, "Qo", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(i9, t10);
  }, "hd", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(i7, t10);
  }, "nl", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(ne, t10);
  }, "Zg", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(tv, t10);
  }, "Nn", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(t$, t10);
  }, "U1", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(nf, t10);
  }, "po", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(nm, t10);
  }, "bO", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(tk, t10);
  }, "NK", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(nM, t10);
  }, "JV", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(n1, t10);
  }, "P0", 0, function(e10) {
    return D(at, { ...T, ...e10 });
  }, "i2", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(n$, t10);
  }, "k", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(nv, t10);
  }, "SR", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(o6, t10);
  }, "Jo", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(rE, t10);
  }, "PQ", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(n6, t10);
  }, "H9", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(n8, t10);
  }, "SL", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(n5, t10);
  }, "tF", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(n4, t10);
  }, "Ms", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(nJ, t10);
  }, "Pi", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(nQ, t10);
  }, "Xy", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(n7, t10);
  }, "Z8", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return i.f(n9, t10);
  }, "Xo", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(on, t10);
  }, "bQ", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(tc, t10);
  }, "PK", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(nH, t10);
  }, "jn", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(nY, t10);
  }, "Op", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(n2, t10);
  }, "vI", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(nK, t10);
  }, "t$", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(oo, t10);
  }, "gS", 0, function(e10) {
    let t10 = { ...T, ...e10 };
    return r.t(n3, t10);
  }], 727961);
}, 976154, (e) => {
  "use strict";
  var t, i, r, n, o, a, s, u, c, d, l, p, f, m, h, I, y, $, g, v, k, b, w, D, T, S, _, F, C, E, A, P, N, O, R, M, x, G, U, L, q, B, V, j, W, z, K, Q, Y, J, H, X, Z, ee, et, ei, er, en, eo, ea, es, eu, ec, ed, el, ep, ef, em, eh, eI, ey, e$, eg, ev, ek, eb, ew, eD, eT, eS, e_, eF, eC, eE, eA, eP, eN, eO, eR, eM, ex, eG, eU, eL, eq, eB, eV, ej, eW, ez, eK, eQ, eY, eJ, eH, eX, eZ, e0 = ((t = {}).Abuse = "abuse", t.AbuseAdmin = "abuse_admin", t.AbuseAutomatedReview = "abuse_automated_review", t.AbuseReportLimitExceeded = "abuse_report_limit_exceeded", t.ChildSafety = "child_safety", t.DeceptiveOrMisleading = "deceptive_or_misleading", t.DmcaRequest = "dmca_request", t.Explicit = "explicit", t.Harassment = "harassment", t.HateSpeech = "hate_speech", t.Inappropriate = "inappropriate", t.Interference = "interference", t.IpInfringement = "ip_infringement", t.Other = "other", t.ScimDeprovisioned = "scim_deprovisioned", t.Spam = "spam", t.UnauthorizedSharing = "unauthorized_sharing", t.Violence = "violence", t.WorkspaceConsolidation = "workspace_consolidation", t), e1 = ((i = {}).Approved = "approved", i.Denied = "denied", i), e2 = ((r = {}).Doc = "doc", r.File = "file", r.Folder = "folder", r), e8 = ((n = {}).File = "file", n.Folder = "folder", n.Group = "group", n), e6 = ((o = {}).ContentCenter = "content_center", o.TemplateMenu = "template_menu", o), e5 = ((a = {}).All = "all", a.Allowlist = "allowlist", a.None = "none", a.Safelist = "safelist", a), e3 = ((s = {}).Apple = "APPLE", s.Google = "GOOGLE", s.Password = "PASSWORD", s.Sso = "SSO", s), e4 = ((u = {}).All = "all", u.Mine = "mine", u), e9 = ((c = {}).Active = "active", c.Failing = "failing", c.Paused = "paused", c), e7 = ((d = {}).AppStore = "app_store", d.PlayStore = "play_store", d.Stripe = "stripe", d), te = ((l = {}).Lockup = "lockup", l.Logomark = "logomark", l.Wordmark = "wordmark", l), tt = ((p = {}).Colors = "colors", p.Guardrails = "guardrails", p.Imagery = "imagery", p.Logos = "logos", p.Terminology = "terminology", p.ToneAndVoice = "toneAndVoice", p.Typography = "typography", p), ti = ((f = {}).Code = "code", f.Image = "image", f.Responsive = "responsive", f), tr = ((m = {}).ChargeAutomatically = "charge_automatically", m.SendInvoice = "send_invoice", m), tn = ((h = {}).Closed = "closed", h.Open = "open", h), to = ((I = {}).AdminDefault = "admin_default", I.AdminLock = "admin_lock", I.ChangedContract = "changed_contract", I.DestructiveTool = "destructive_tool", I.InvalidContract = "invalid_contract", I.Member = "member", I.SystemDefault = "system_default", I.WorkspaceSwitch = "workspace_switch", I), ta = ((y = {}).AdminLock = "admin_lock", y), ts = (($ = {}).AlwaysAllow = "always_allow", $.AskFirst = "ask_first", $.Disabled = "disabled", $), tu = ((g = {}).Section = "section", g.Tool = "tool", g), tc = ((v = {}).Interactive = "interactive", v.ReadOnly = "read_only", v), td = ((k = {}).Source = "source", k.Target = "target", k), tl = ((b = {}).Card = "card", b.CardLayout = "card_layout", b.FromTemplateCard = "from_template_card", b.Image = "image", b.ImageEditAnimate = "image_edit_animate", b.ImageEditMaskless = "image_edit_maskless", b.ImageEditRemoveBackground = "image_edit_remove_background", b.ImageEditUpscale = "image_edit_upscale", b.ImageEditVectorize = "image_edit_vectorize", b), tp = ((w = {}).ChangeRecommended = "changeRecommended", w.Degraded = "degraded", w.Failed = "failed", w.Ok = "ok", w.Unknown = "unknown", w), tf = ((D = {}).Deck = "deck", D.Document = "document", D.Graphic = "graphic", D.Social = "social", D.Webpage = "webpage", D), tm = ((T = {}).CreatedTime = "createdTime", T.EditedTime = "editedTime", T.Favorited = "favorited", T.LastEdited = "lastEdited", T.LastViewed = "lastViewed", T.Title = "title", T.UpdatedTime = "updatedTime", T), th = ((S = {}).AgentSandbox = "agent_sandbox", S.AiGenerated = "ai_generated", S.ApiAiGenerated = "api_ai_generated", S.Blank = "blank", S.DuplicateDoc = "duplicate_doc", S.DuplicateFile = "duplicate_file", S.DuplicateInspiration = "duplicate_inspiration", S.DuplicateTemplate = "duplicate_template", S.GammaGenerated = "gamma_generated", S.ImportDocx = "import_docx", S.ImportGoogleDoc = "import_google_doc", S.ImportGoogleSlides = "import_google_slides", S.ImportPdf = "import_pdf", S.ImportPptx = "import_pptx", S.ImportWebpage = "import_webpage", S.SitesAddPage = "sites_add_page", S.SitesCopyToSite = "sites_copy_to_site", S.SitesDuplicatePage = "sites_duplicate_page", S.SlashNew = "slash_new", S), tI = ((_ = {}).AddARecord = "add_a_record", _.AddCnameRecordSubdomain = "add_cname_record_subdomain", _.AddCnameRecordWww = "add_cname_record_www", _.CheckDnsCloudflare = "check_dns_cloudflare", _.ContactGammaSupport = "contact_gamma_support", _.EditCnameRecordSubdomain = "edit_cname_record_subdomain", _.EditCnameRecordWww = "edit_cname_record_www", _.EditWwwCnameRecord = "edit_www_cname_record", _.RemoveARecord = "remove_a_record", _.RemoveAaaaRecord = "remove_aaaa_record", _.SslModeFullCloudflare = "ssl_mode_full_cloudflare", _), ty = ((F = {}).Automatic = "automatic", F.Manual = "manual", F.Purchase = "purchase", F), t$ = ((C = {}).Failed = "failed", C.Pending = "pending", C.Verified = "verified", C), tg = ((E = {}).Bad = "bad", E.Good = "good", E), tv = ((A = {}).Banner = "banner", A.FeedbackForm = "feedback_form", A), tk = ((P = {}).Aurora = "aurora", P.Html = "html", P.Prosemirror = "prosemirror", P), tb = ((N = {}).CreatedTime = "createdTime", N.EditedTime = "editedTime", N.Favorited = "favorited", N.LastEdited = "lastEdited", N.LastViewed = "lastViewed", N.Title = "title", N.UpdatedTime = "updatedTime", N), tw = ((O = {}).Classic = "classic", O.Gamma5 = "gamma5", O), tD = ((R = {}).Brand = "brand", R.File = "file", R.Media = "media", R), tT = ((M = {}).Deactivated = "deactivated", M.Removed = "removed", M), tS = ((x = {}).Otf = "otf", x.Ttf = "ttf", x), t_ = ((G = {}).Name = "name", G.UpdatedTime = "updatedTime", G), tF = ((U = {}).Day = "day", U.Month = "month", U.Week = "week", U.Year = "year", U), tC = ((L = {}).Controller = "controller", L.Processor = "processor", L), tE = ((q = {}).Agent = "agent", q.Api = "api", q.FromTemplateApi = "from_template_api", q.Generate = "generate", q.GenerateV3 = "generate_v3", q.ImportGoogleDoc = "import_google_doc", q.ImportGoogleSlides = "import_google_slides", q.ImportPdf = "import_pdf", q.ImportWebpage = "import_webpage", q.PasteText = "paste_text", q.Remix = "remix", q.RemixTemplate = "remix_template", q.Studio = "studio", q.UploadPpt = "upload_ppt", q.UploadPptV2 = "upload_ppt_v2", q.UploadWordFile = "upload_word_file", q), tA = ((B = {}).Manager = "manager", B.Member = "member", B), tP = ((V = {}).Name = "name", V), tN = ((j = {}).Admin = "admin", j.Scim = "scim", j.User = "user", j), tO = ((W = {}).Linkedin = "linkedin", W), tR = ((z = {}).Add = "add", z.Copy = "copy", z.Move = "move", z.Remove = "remove", z.Replace = "replace", z.Test = "test", z), tM = ((K = {}).Connected = "connected", K.Disconnected = "disconnected", K.ProviderError = "provider_error", K.TokenExpired = "token_expired", K), tx = ((Q = {}).Popup = "popup", Q.Redirect = "redirect", Q), tG = ((Y = {}).AirtableMcp = "airtable_mcp", Y.AmplitudeMcp = "amplitude_mcp", Y.AsanaMcp = "asana_mcp", Y.AtlassianMcp = "atlassian_mcp", Y.Aws = "aws", Y.BlinkfireMcp = "blinkfire_mcp", Y.BoxMcp = "box_mcp", Y.ClayMcp = "clay_mcp", Y.ClickupMcp = "clickup_mcp", Y.DropboxMcp = "dropbox_mcp", Y.EgnyteMcp = "egnyte_mcp", Y.FathomMcp = "fathom_mcp", Y.FigmaMcp = "figma_mcp", Y.FirefliesMcp = "fireflies_mcp", Y.FloraMcp = "flora_mcp", Y.FrontifyMcp = "frontify_mcp", Y.GongMcp = "gong_mcp", Y.GoogleWorkspaceMcp = "google_workspace_mcp", Y.GranolaMcp = "granola_mcp", Y.HexMcp = "hex_mcp", Y.HighspotMcp = "highspot_mcp", Y.HubspotMcp = "hubspot_mcp", Y.IntercomMcp = "intercom_mcp", Y.LinearMcp = "linear_mcp", Y.Microsoft_365 = "microsoft_365", Y.MicrosoftFabric = "microsoft_fabric", Y.MondayMcp = "monday_mcp", Y.NotionMcp = "notion_mcp", Y.OrangeLogicMcp = "orange_logic_mcp", Y.ProductnowMcp = "productnow_mcp", Y.QuotientMcp = "quotient_mcp", Y.ReadAiMcp = "read_ai_mcp", Y.ResponsiveMcp = "responsive_mcp", Y.SalesforceHeadless_360Mcp = "salesforce_headless_360_mcp", Y.SalesforceMcp = "salesforce_mcp", Y.SentryMcp = "sentry_mcp", Y.SlackMcp = "slack_mcp", Y.StackoneMcp = "stackone_mcp", Y.StripeMcp = "stripe_mcp", Y.TownMcp = "town_mcp", Y.UserevidenceMcp = "userevidence_mcp", Y.ZapierMcp = "zapier_mcp", Y), tU = ((J = {}).Embed = "embed", J.Image = "image", J.Video = "video", J), tL = ((H = {}).External = "external", H.Internal = "internal", H), tq = ((X = {}).User = "user", X.UserWorkspace = "user_workspace", X), tB = ((Z = {}).ClaimedReward = "claimed_reward", Z.DeclinedOffer = "declined_offer", Z.Dismissed = "dismissed", Z.Eligible = "eligible", Z.Engaged = "engaged", Z.Expired = "expired", Z.GrantedReward = "granted_reward", Z.GrantedRewardSeen = "granted_reward_seen", Z.Ineligible = "ineligible", Z.QualifiedForReward = "qualified_for_reward", Z.Seen = "seen", Z), tV = ((ee = {}).CustomScheme = "CUSTOM_SCHEME", ee.Loopback = "LOOPBACK", ee.Web = "WEB", ee), tj = ((et = {}).GammaRead = "GAMMA_READ", et.Generate = "GENERATE", et), tW = ((ei = {}).McpServer = "MCP_SERVER", ei.Other = "OTHER", ei.PublicApi = "PUBLIC_API", ei), tz = ((er = {}).Size_1 = "size_1", er.Size_2_10 = "size_2_10", er.Size_11_50 = "size_11_50", er.Size_51_500 = "size_51_500", er.Size_501_5000 = "size_501_5000", er.Size_5001Plus = "size_5001_plus", er), tK = ((en = {}).CreatedBy = "createdBy", en.EditedTime = "editedTime", en), tQ = ((eo = {}).Comment = "comment", eo.Edit = "edit", eo.Manage = "manage", eo.View = "view", eo), tY = ((ea = {}).AddOn = "add_on", ea.SubscriptionPlan = "subscription_plan", ea), tJ = ((es = {}).SalesAssisted = "sales_assisted", es.SelfServe = "self_serve", es), tH = ((eu = {}).AddPassword = "add_password", eu.Reset = "reset", eu.Signin = "signin", eu.Signup = "signup", eu), tX = ((ec = {}).Credits = "credits", ec), tZ = ((ed = {}).Direct = "direct", ed.Doc = "doc", ed.Folder = "folder", ed.Owner = "owner", ed.Theme = "theme", ed), t0 = ((el = {}).Dashboard = "dashboard", el.Doc = "doc", el.Theme = "theme", el), t1 = ((ep = {}).Animation = "animation", ep.Image = "image", ep.Video = "video", ep), t2 = ((ef = {}).AiAnimation = "aiAnimation", ef.AiImage = "aiImage", ef.AiInfographic = "aiInfographic", ef.Imagine = "imagine", ef.StudioMode = "studioMode", ef), t8 = ((em = {}).Generated = "generated", em.Uploaded = "uploaded", em), t6 = ((eh = {}).All = "all", eh.CreatedByYou = "createdByYou", eh.Favorites = "favorites", eh), t5 = ((eI = {}).User = "user", eI.Workspace = "workspace", eI), t3 = ((ey = {}).CreatedTime = "createdTime", ey), t4 = ((e$ = {}).Doc = "doc", e$.Folder = "folder", e$.Group = "group", e$.User = "user", e$), t9 = ((eg = {}).AddPassword = "add_password", eg.Reset = "reset", eg.Setup = "setup", eg), t7 = ((ev = {}).AiCreator = "ai_creator", ev.AiMaven = "ai_maven", ev.AiStoryteller = "ai_storyteller", ev.AiTrailblazer = "ai_trailblazer", ev), ie = ((ek = {}).Edit = "edit", ek.View = "view", ek), it = ((eb = {}).Asc = "asc", eb.Desc = "desc", eb), ii = ((ew = {}).Failed = "failed", ew.Processing = "processing", ew.Ready = "ready", ew), ir = ((eD = {}).Docx = "docx", eD.Image = "image", eD.Pdf = "pdf", eD.Pptx = "pptx", eD.Webpage = "webpage", eD), io = ((eT = {}).Group = "group", eT.User = "user", eT.Workspace = "workspace", eT), ia = ((eS = {}).Active = "active", eS.ActivePendingInvoicePayment = "active_pending_invoice_payment", eS.ActiveProcessingPayment = "active_processing_payment", eS.Canceled = "canceled", eS.Incomplete = "incomplete", eS.IncompleteExpired = "incomplete_expired", eS.PastDue = "past_due", eS.PastDueProcessing = "past_due_processing", eS.Paused = "paused", eS.Trialing = "trialing", eS.Unpaid = "unpaid", eS.UnpaidPartial = "unpaid_partial", eS), is = ((e_ = {}).Errored = "ERRORED", e_.Failed = "FAILED", e_.Pending = "PENDING", e_.Started = "STARTED", e_.Successful = "SUCCESSFUL", e_.Superseded = "SUPERSEDED", e_), iu = ((eF = {}).Downgrade = "downgrade", eF), ic = ((eC = {}).Card = "card", eC.Comment = "comment", eC.Decoration = "decoration", eC), id = ((eE = {}).Mentions = "mentions", eE.Offers = "offers", eE), il = ((eA = {}).Connected = "connected", eA.Disconnected = "disconnected", eA.NeedsReauth = "needs_reauth", eA.PendingInstall = "pending_install", eA), ip = ((eP = {}).Off = "off", eP.WorkspaceMembers = "workspace_members", eP), im = ((eN = {}).NewThread = "new_thread", eN.TakeOver = "take_over", eN.TakeOverMentionsOnly = "take_over_mentions_only", eN), ih = ((eO = {}).ApprovalDenied = "approval_denied", eO.ApprovalPending = "approval_pending", eO.AuthorizationRequired = "authorization_required", eO.Installed = "installed", eO), iI = ((eR = {}).Failed = "failed", eR.Skipped = "skipped", eR.Synced = "synced", eR), iy = ((eM = {}).StandardTemplate = "standard_template", eM.WorkspaceTemplate = "workspace_template", eM), i$ = ((ex = {}).PasswordProtected = "password_protected", ex.Private = "private", ex.Public = "public", ex.SpecificPeople = "specific_people", ex.Workspace = "workspace", ex), ig = ((eG = {}).CannotCreate = "cannot_create", eG.Enabled = "enabled", eG), iv = ((eU = {}).CreatedBy = "createdBy", eU.EditedTime = "editedTime", eU.Title = "title", eU), ik = ((eL = {}).AdminsOnly = "admins_only", eL.Everyone = "everyone", eL.Nobody = "nobody", eL), ib = ((eq = {}).Completed = "completed", eq.Failed = "failed", eq.Queued = "queued", eq.Running = "running", eq), iw = ((eB = {}).AdminsOnly = "admins_only", eB.Everyone = "everyone", eB), iD = ((eV = {}).CreatedTime = "createdTime", eV.DisplayName = "displayName", eV), iT = ((ej = {}).AdminsOnly = "admins_only", ej.Everyone = "everyone", ej), iS = ((eW = {}).CreatedTime = "createdTime", eW.DisplayName = "displayName", eW.Role = "role", eW), i_ = ((ez = {}).Admin = "admin", ez.Member = "member", ez), iF = ((eK = {}).AlwaysAdd = "always_add", eK.DirectoryGroup = "directory_group", eK.Manual = "manual", eK), iC = ((eQ = {}).CannotIndex = "cannot_index", eQ.Enabled = "enabled", eQ), iE = ((eY = {}).AdminsOnly = "admins_only", eY.Everyone = "everyone", eY), iA = ((eJ = {}).AdminsOnly = "admins_only", eJ.Everyone = "everyone", eJ), iP = ((eH = {}).CannotPublish = "cannot_publish", eH.Enabled = "enabled", eH), iN = ((eX = {}).AdminsOnly = "admins_only", eX.Everyone = "everyone", eX), iO = ((eZ = {}).AdminsOnly = "admins_only", eZ.Everyone = "everyone", eZ);
  e.s(["J", () => e0, "Z1", () => e1, "K9", () => e2, "b6", () => e8, "$l", () => e6, "Xt", () => e5, "zP", () => e3, "PG", () => e4, "qz", () => e9, "mQ", () => e7, "lK", () => te, "GC", () => tt, "kr", () => ti, "w$", () => tr, "s1", () => tn, "H0", () => to, "Oa", () => ta, "eB", () => ts, "vO", () => tu, "d3", () => tc, "uK", () => td, "Rb", () => tl, "jq", () => tp, "AT", () => tf, "F4", () => tm, "Wg", () => th, "PQ", () => tI, "yS", () => ty, "B$", () => t$, "Ew", () => tg, "ob", () => tv, "xF", () => tk, "TR", () => tb, "Yk", () => tw, "SN", () => tD, "Uh", () => tT, "dP", () => tS, "JZ", () => t_, "nJ", () => tF, "VE", () => tC, "ee", () => tE, "rH", () => tA, "u5", () => tP, "Ou", () => tN, "FY", () => tO, "CG", () => tR, "eh", () => tM, "MY", () => tx, "vp", () => tG, "nR", () => tU, "Gh", () => tL, "ju", () => tq, "T7", () => tB, "eR", () => tV, "NM", () => tj, "Hl", () => tW, "oO", () => tz, "_Q", () => tK, "LF", () => tQ, "zV", () => tY, "Jz", () => tJ, "Ef", () => tH, "uX", () => tX, "v", () => tZ, "or", () => t0, "y9", () => t1, "BO", () => t2, "_H", () => t8, "zh", () => t6, "Nq", () => t5, "bQ", () => t3, "B8", () => t4, "ky", () => t9, "eA", () => t7, "Vs", () => ie, "p1", () => it, "jt", () => ii, "_I", () => ir, "cN", () => io, "w", () => ia, "i0", () => is, "$p", () => iu, "eC", () => ic, "b$", () => id, "YD", () => il, "iZ", () => ip, "KZ", () => im, "EL", () => ih, "Gy", () => iI, "dl", () => iy, "dv", () => i$, "vY", () => ig, "am", () => iv, "SO", () => ik, "DA", () => ib, "_2", () => iw, "GN", () => iD, "V1", () => iT, "SL", () => iS, "sk", () => i_, "LS", () => iC, "O0", () => iE, "vx", () => iA, "Rs", () => iP, "d4", () => iF, "Or", () => iN, "EX", () => iO]);
}]);
