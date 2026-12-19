/*! jQuery v3.7.1 | (c) OpenJS Foundation and other contributors | jquery.org/license */
(function(r, ut) {
  "use strict";
  typeof module == "object" && typeof module.exports == "object" ? module.exports = r.document ? ut(r, true) : function(ce) {
    if (!ce.document) throw new Error("jQuery requires a window with a document");
    return ut(ce);
  } : ut(r);
})(typeof window < "u" ? window : this, function(r, ut) {
  "use strict";
  var ce = [], me = Object.getPrototypeOf, Kt = ce.slice, q = ce.flat ? function(h) {
    return ce.flat.call(h);
  } : function(h) {
    return ce.concat.apply([], h);
  }, Le = ce.push, Ie = ce.indexOf, oe = {}, de = oe.toString, De = oe.hasOwnProperty, Ce = De.toString, Et = Ce.call(Object), bt = {}, Ot = function(h) {
    return typeof h == "function" && typeof h.nodeType != "number" && typeof h.item != "function";
  }, Ft = function(h) {
    return h != null && h === h.window;
  }, xt = r.document, pe = { type: true, src: true, nonce: true, noModule: true };
  function zt(h, d, v) {
    var b, T, A = (v = v || xt).createElement("script");
    if (A.text = h, d) for (b in pe) (T = d[b] || d.getAttribute && d.getAttribute(b)) && A.setAttribute(b, T);
    v.head.appendChild(A).parentNode.removeChild(A);
  }
  function jt(h) {
    return h == null ? h + "" : typeof h == "object" || typeof h == "function" ? oe[de.call(h)] || "object" : typeof h;
  }
  var D = "3.7.1", Qe = /HTML$/i, y = function(h, d) {
    return new y.fn.init(h, d);
  };
  function _e(h) {
    var d = !!h && "length" in h && h.length, v = jt(h);
    return !Ot(h) && !Ft(h) && (v === "array" || d === 0 || typeof d == "number" && 0 < d && d - 1 in h);
  }
  function ie(h, d) {
    return h.nodeName && h.nodeName.toLowerCase() === d.toLowerCase();
  }
  y.fn = y.prototype = { jquery: D, constructor: y, length: 0, toArray: function() {
    return Kt.call(this);
  }, get: function(h) {
    return h == null ? Kt.call(this) : h < 0 ? this[h + this.length] : this[h];
  }, pushStack: function(h) {
    var d = y.merge(this.constructor(), h);
    return d.prevObject = this, d;
  }, each: function(h) {
    return y.each(this, h);
  }, map: function(h) {
    return this.pushStack(y.map(this, function(d, v) {
      return h.call(d, v, d);
    }));
  }, slice: function() {
    return this.pushStack(Kt.apply(this, arguments));
  }, first: function() {
    return this.eq(0);
  }, last: function() {
    return this.eq(-1);
  }, even: function() {
    return this.pushStack(y.grep(this, function(h, d) {
      return (d + 1) % 2;
    }));
  }, odd: function() {
    return this.pushStack(y.grep(this, function(h, d) {
      return d % 2;
    }));
  }, eq: function(h) {
    var d = this.length, v = +h + (h < 0 ? d : 0);
    return this.pushStack(0 <= v && v < d ? [this[v]] : []);
  }, end: function() {
    return this.prevObject || this.constructor();
  }, push: Le, sort: ce.sort, splice: ce.splice }, y.extend = y.fn.extend = function() {
    var h, d, v, b, T, A, P = arguments[0] || {}, R = 1, N = arguments.length, W = false;
    for (typeof P == "boolean" && (W = P, P = arguments[R] || {}, R++), typeof P == "object" || Ot(P) || (P = {}), R === N && (P = this, R--); R < N; R++) if ((h = arguments[R]) != null) for (d in h) b = h[d], d !== "__proto__" && P !== b && (W && b && (y.isPlainObject(b) || (T = Array.isArray(b))) ? (v = P[d], A = T && !Array.isArray(v) ? [] : T || y.isPlainObject(v) ? v : {}, T = false, P[d] = y.extend(W, A, b)) : b !== void 0 && (P[d] = b));
    return P;
  }, y.extend({ expando: "jQuery" + (D + Math.random()).replace(/\D/g, ""), isReady: true, error: function(h) {
    throw new Error(h);
  }, noop: function() {
  }, isPlainObject: function(h) {
    var d, v;
    return !(!h || de.call(h) !== "[object Object]") && (!(d = me(h)) || typeof (v = De.call(d, "constructor") && d.constructor) == "function" && Ce.call(v) === Et);
  }, isEmptyObject: function(h) {
    var d;
    for (d in h) return false;
    return true;
  }, globalEval: function(h, d, v) {
    zt(h, { nonce: d && d.nonce }, v);
  }, each: function(h, d) {
    var v, b = 0;
    if (_e(h)) for (v = h.length; b < v && d.call(h[b], b, h[b]) !== false; b++) ;
    else for (b in h) if (d.call(h[b], b, h[b]) === false) break;
    return h;
  }, text: function(h) {
    var d, v = "", b = 0, T = h.nodeType;
    if (!T) for (; d = h[b++]; ) v += y.text(d);
    return T === 1 || T === 11 ? h.textContent : T === 9 ? h.documentElement.textContent : T === 3 || T === 4 ? h.nodeValue : v;
  }, makeArray: function(h, d) {
    var v = d || [];
    return h != null && (_e(Object(h)) ? y.merge(v, typeof h == "string" ? [h] : h) : Le.call(v, h)), v;
  }, inArray: function(h, d, v) {
    return d == null ? -1 : Ie.call(d, h, v);
  }, isXMLDoc: function(h) {
    var d = h && h.namespaceURI, v = h && (h.ownerDocument || h).documentElement;
    return !Qe.test(d || v && v.nodeName || "HTML");
  }, merge: function(h, d) {
    for (var v = +d.length, b = 0, T = h.length; b < v; b++) h[T++] = d[b];
    return h.length = T, h;
  }, grep: function(h, d, v) {
    for (var b = [], T = 0, A = h.length, P = !v; T < A; T++) !d(h[T], T) !== P && b.push(h[T]);
    return b;
  }, map: function(h, d, v) {
    var b, T, A = 0, P = [];
    if (_e(h)) for (b = h.length; A < b; A++) (T = d(h[A], A, v)) != null && P.push(T);
    else for (A in h) (T = d(h[A], A, v)) != null && P.push(T);
    return q(P);
  }, guid: 1, support: bt }), typeof Symbol == "function" && (y.fn[Symbol.iterator] = ce[Symbol.iterator]), y.each("Boolean Number String Function Array Date RegExp Object Error Symbol".split(" "), function(h, d) {
    oe["[object " + d + "]"] = d.toLowerCase();
  });
  var Ae = ce.pop, Ne = ce.sort, Y = ce.splice, z = "[\\x20\\t\\r\\n\\f]", e = new RegExp("^" + z + "+|((?:^|[^\\\\])(?:\\\\.)*)" + z + "+$", "g");
  y.contains = function(h, d) {
    var v = d && d.parentNode;
    return h === v || !(!v || v.nodeType !== 1 || !(h.contains ? h.contains(v) : h.compareDocumentPosition && 16 & h.compareDocumentPosition(v)));
  };
  var n = /([\0-\x1f\x7f]|^-?\d)|^-$|[^\x80-\uFFFF\w-]/g;
  function a(h, d) {
    return d ? h === "\0" ? "\uFFFD" : h.slice(0, -1) + "\\" + h.charCodeAt(h.length - 1).toString(16) + " " : "\\" + h;
  }
  y.escapeSelector = function(h) {
    return (h + "").replace(n, a);
  };
  var c = xt, p = Le;
  (function() {
    var h, d, v, b, T, A, P, R, N, W, Q = p, nt = y.expando, U = 0, lt = 0, kt = Xe(), Zt = Xe(), Jt = Xe(), Be = Xe(), Ze = function(E, j) {
      return E === j && (T = true), 0;
    }, Ci = "checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped", Ai = "(?:\\\\[\\da-fA-F]{1,6}" + z + "?|\\\\[^\\r\\n\\f]|[\\w-]|[^\0-\\x7f])+", fe = "\\[" + z + "*(" + Ai + ")(?:" + z + "*([*^$|!~]?=)" + z + `*(?:'((?:\\\\.|[^\\\\'])*)'|"((?:\\\\.|[^\\\\"])*)"|(` + Ai + "))|)" + z + "*\\]", Qi = ":(" + Ai + `)(?:\\((('((?:\\\\.|[^\\\\'])*)'|"((?:\\\\.|[^\\\\"])*)")|((?:\\\\.|[^\\\\()[\\]]|` + fe + ")*)|.*)\\)|)", xe = new RegExp(z + "+", "g"), ze = new RegExp("^" + z + "*," + z + "*"), Wi = new RegExp("^" + z + "*([>+~]|" + z + ")" + z + "*"), En = new RegExp(z + "|>"), yi = new RegExp(Qi), rn = new RegExp("^" + Ai + "$"), di = { ID: new RegExp("^#(" + Ai + ")"), CLASS: new RegExp("^\\.(" + Ai + ")"), TAG: new RegExp("^(" + Ai + "|[*])"), ATTR: new RegExp("^" + fe), PSEUDO: new RegExp("^" + Qi), CHILD: new RegExp("^:(only|first|last|nth|nth-last)-(child|of-type)(?:\\(" + z + "*(even|odd|(([+-]|)(\\d*)n|)" + z + "*(?:([+-]|)" + z + "*(\\d+)|))" + z + "*\\)|)", "i"), bool: new RegExp("^(?:" + Ci + ")$", "i"), needsContext: new RegExp("^" + z + "*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\(" + z + "*((?:-\\d)?\\d*)" + z + "*\\)|)(?=[^-]|$)", "i") }, ki = /^(?:input|select|textarea|button)$/i, Bi = /^h\d$/i, gi = /^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/, Je = /[+~]/, Ke = new RegExp("\\\\[\\da-fA-F]{1,6}" + z + "?|\\\\([^\\r\\n\\f])", "g"), Ye = function(E, j) {
      var K = "0x" + E.slice(1) - 65536;
      return j || (K < 0 ? String.fromCharCode(K + 65536) : String.fromCharCode(K >> 10 | 55296, 1023 & K | 56320));
    }, Yi = function() {
      Ni();
    }, si = Xi(function(E) {
      return E.disabled === true && ie(E, "fieldset");
    }, { dir: "parentNode", next: "legend" });
    try {
      Q.apply(ce = Kt.call(c.childNodes), c.childNodes), ce[c.childNodes.length].nodeType;
    } catch {
      Q = { apply: function(j, K) {
        p.apply(j, Kt.call(K));
      }, call: function(j) {
        p.apply(j, Kt.call(arguments, 1));
      } };
    }
    function Bt(E, j, K, tt) {
      var at, At, Ct, Lt, Tt, we, te, se = j && j.ownerDocument, ge = j ? j.nodeType : 9;
      if (K = K || [], typeof E != "string" || !E || ge !== 1 && ge !== 9 && ge !== 11) return K;
      if (!tt && (Ni(j), j = j || A, R)) {
        if (ge !== 11 && (Tt = gi.exec(E))) if (at = Tt[1]) {
          if (ge === 9) {
            if (!(Ct = j.getElementById(at))) return K;
            if (Ct.id === at) return Q.call(K, Ct), K;
          } else if (se && (Ct = se.getElementById(at)) && Bt.contains(j, Ct) && Ct.id === at) return Q.call(K, Ct), K;
        } else {
          if (Tt[2]) return Q.apply(K, j.getElementsByTagName(E)), K;
          if ((at = Tt[3]) && j.getElementsByClassName) return Q.apply(K, j.getElementsByClassName(at)), K;
        }
        if (!(Be[E + " "] || N && N.test(E))) {
          if (te = E, se = j, ge === 1 && (En.test(E) || Wi.test(E))) {
            for ((se = Je.test(E) && pn(j.parentNode) || j) == j && bt.scope || ((Lt = j.getAttribute("id")) ? Lt = y.escapeSelector(Lt) : j.setAttribute("id", Lt = nt)), At = (we = fn(E)).length; At--; ) we[At] = (Lt ? "#" + Lt : ":scope") + " " + Tn(we[At]);
            te = we.join(",");
          }
          try {
            return Q.apply(K, se.querySelectorAll(te)), K;
          } catch {
            Be(E, true);
          } finally {
            Lt === nt && j.removeAttribute("id");
          }
        }
      }
      return qn(E.replace(e, "$1"), j, K, tt);
    }
    function Xe() {
      var E = [];
      return function j(K, tt) {
        return E.push(K + " ") > d.cacheLength && delete j[E.shift()], j[K + " "] = tt;
      };
    }
    function Ge(E) {
      return E[nt] = true, E;
    }
    function Ve(E) {
      var j = A.createElement("fieldset");
      try {
        return !!E(j);
      } catch {
        return false;
      } finally {
        j.parentNode && j.parentNode.removeChild(j), j = null;
      }
    }
    function Pi(E) {
      return function(j) {
        return ie(j, "input") && j.type === E;
      };
    }
    function Zi(E) {
      return function(j) {
        return (ie(j, "input") || ie(j, "button")) && j.type === E;
      };
    }
    function Sn(E) {
      return function(j) {
        return "form" in j ? j.parentNode && j.disabled === false ? "label" in j ? "label" in j.parentNode ? j.parentNode.disabled === E : j.disabled === E : j.isDisabled === E || j.isDisabled !== !E && si(j) === E : j.disabled === E : "label" in j && j.disabled === E;
      };
    }
    function mi(E) {
      return Ge(function(j) {
        return j = +j, Ge(function(K, tt) {
          for (var at, At = E([], K.length, j), Ct = At.length; Ct--; ) K[at = At[Ct]] && (K[at] = !(tt[at] = K[at]));
        });
      });
    }
    function pn(E) {
      return E && typeof E.getElementsByTagName < "u" && E;
    }
    function Ni(E) {
      var j, K = E ? E.ownerDocument || E : c;
      return K != A && K.nodeType === 9 && K.documentElement && (P = (A = K).documentElement, R = !y.isXMLDoc(A), W = P.matches || P.webkitMatchesSelector || P.msMatchesSelector, P.msMatchesSelector && c != A && (j = A.defaultView) && j.top !== j && j.addEventListener("unload", Yi), bt.getById = Ve(function(tt) {
        return P.appendChild(tt).id = y.expando, !A.getElementsByName || !A.getElementsByName(y.expando).length;
      }), bt.disconnectedMatch = Ve(function(tt) {
        return W.call(tt, "*");
      }), bt.scope = Ve(function() {
        return A.querySelectorAll(":scope");
      }), bt.cssHas = Ve(function() {
        try {
          return A.querySelector(":has(*,:jqfake)"), false;
        } catch {
          return true;
        }
      }), bt.getById ? (d.filter.ID = function(tt) {
        var at = tt.replace(Ke, Ye);
        return function(At) {
          return At.getAttribute("id") === at;
        };
      }, d.find.ID = function(tt, at) {
        if (typeof at.getElementById < "u" && R) {
          var At = at.getElementById(tt);
          return At ? [At] : [];
        }
      }) : (d.filter.ID = function(tt) {
        var at = tt.replace(Ke, Ye);
        return function(At) {
          var Ct = typeof At.getAttributeNode < "u" && At.getAttributeNode("id");
          return Ct && Ct.value === at;
        };
      }, d.find.ID = function(tt, at) {
        if (typeof at.getElementById < "u" && R) {
          var At, Ct, Lt, Tt = at.getElementById(tt);
          if (Tt) {
            if ((At = Tt.getAttributeNode("id")) && At.value === tt) return [Tt];
            for (Lt = at.getElementsByName(tt), Ct = 0; Tt = Lt[Ct++]; ) if ((At = Tt.getAttributeNode("id")) && At.value === tt) return [Tt];
          }
          return [];
        }
      }), d.find.TAG = function(tt, at) {
        return typeof at.getElementsByTagName < "u" ? at.getElementsByTagName(tt) : at.querySelectorAll(tt);
      }, d.find.CLASS = function(tt, at) {
        if (typeof at.getElementsByClassName < "u" && R) return at.getElementsByClassName(tt);
      }, N = [], Ve(function(tt) {
        var at;
        P.appendChild(tt).innerHTML = "<a id='" + nt + "' href='' disabled='disabled'></a><select id='" + nt + "-\r\\' disabled='disabled'><option selected=''></option></select>", tt.querySelectorAll("[selected]").length || N.push("\\[" + z + "*(?:value|" + Ci + ")"), tt.querySelectorAll("[id~=" + nt + "-]").length || N.push("~="), tt.querySelectorAll("a#" + nt + "+*").length || N.push(".#.+[+~]"), tt.querySelectorAll(":checked").length || N.push(":checked"), (at = A.createElement("input")).setAttribute("type", "hidden"), tt.appendChild(at).setAttribute("name", "D"), P.appendChild(tt).disabled = true, tt.querySelectorAll(":disabled").length !== 2 && N.push(":enabled", ":disabled"), (at = A.createElement("input")).setAttribute("name", ""), tt.appendChild(at), tt.querySelectorAll("[name='']").length || N.push("\\[" + z + "*name" + z + "*=" + z + `*(?:''|"")`);
      }), bt.cssHas || N.push(":has"), N = N.length && new RegExp(N.join("|")), Ze = function(tt, at) {
        if (tt === at) return T = true, 0;
        var At = !tt.compareDocumentPosition - !at.compareDocumentPosition;
        return At || (1 & (At = (tt.ownerDocument || tt) == (at.ownerDocument || at) ? tt.compareDocumentPosition(at) : 1) || !bt.sortDetached && at.compareDocumentPosition(tt) === At ? tt === A || tt.ownerDocument == c && Bt.contains(c, tt) ? -1 : at === A || at.ownerDocument == c && Bt.contains(c, at) ? 1 : b ? Ie.call(b, tt) - Ie.call(b, at) : 0 : 4 & At ? -1 : 1);
      }), A;
    }
    for (h in Bt.matches = function(E, j) {
      return Bt(E, null, null, j);
    }, Bt.matchesSelector = function(E, j) {
      if (Ni(E), R && !Be[j + " "] && (!N || !N.test(j))) try {
        var K = W.call(E, j);
        if (K || bt.disconnectedMatch || E.document && E.document.nodeType !== 11) return K;
      } catch {
        Be(j, true);
      }
      return 0 < Bt(j, A, null, [E]).length;
    }, Bt.contains = function(E, j) {
      return (E.ownerDocument || E) != A && Ni(E), y.contains(E, j);
    }, Bt.attr = function(E, j) {
      (E.ownerDocument || E) != A && Ni(E);
      var K = d.attrHandle[j.toLowerCase()], tt = K && De.call(d.attrHandle, j.toLowerCase()) ? K(E, j, !R) : void 0;
      return tt !== void 0 ? tt : E.getAttribute(j);
    }, Bt.error = function(E) {
      throw new Error("Syntax error, unrecognized expression: " + E);
    }, y.uniqueSort = function(E) {
      var j, K = [], tt = 0, at = 0;
      if (T = !bt.sortStable, b = !bt.sortStable && Kt.call(E, 0), Ne.call(E, Ze), T) {
        for (; j = E[at++]; ) j === E[at] && (tt = K.push(at));
        for (; tt--; ) Y.call(E, K[tt], 1);
      }
      return b = null, E;
    }, y.fn.uniqueSort = function() {
      return this.pushStack(y.uniqueSort(Kt.apply(this)));
    }, (d = y.expr = { cacheLength: 50, createPseudo: Ge, match: di, attrHandle: {}, find: {}, relative: { ">": { dir: "parentNode", first: true }, " ": { dir: "parentNode" }, "+": { dir: "previousSibling", first: true }, "~": { dir: "previousSibling" } }, preFilter: { ATTR: function(E) {
      return E[1] = E[1].replace(Ke, Ye), E[3] = (E[3] || E[4] || E[5] || "").replace(Ke, Ye), E[2] === "~=" && (E[3] = " " + E[3] + " "), E.slice(0, 4);
    }, CHILD: function(E) {
      return E[1] = E[1].toLowerCase(), E[1].slice(0, 3) === "nth" ? (E[3] || Bt.error(E[0]), E[4] = +(E[4] ? E[5] + (E[6] || 1) : 2 * (E[3] === "even" || E[3] === "odd")), E[5] = +(E[7] + E[8] || E[3] === "odd")) : E[3] && Bt.error(E[0]), E;
    }, PSEUDO: function(E) {
      var j, K = !E[6] && E[2];
      return di.CHILD.test(E[0]) ? null : (E[3] ? E[2] = E[4] || E[5] || "" : K && yi.test(K) && (j = fn(K, true)) && (j = K.indexOf(")", K.length - j) - K.length) && (E[0] = E[0].slice(0, j), E[2] = K.slice(0, j)), E.slice(0, 3));
    } }, filter: { TAG: function(E) {
      var j = E.replace(Ke, Ye).toLowerCase();
      return E === "*" ? function() {
        return true;
      } : function(K) {
        return ie(K, j);
      };
    }, CLASS: function(E) {
      var j = kt[E + " "];
      return j || (j = new RegExp("(^|" + z + ")" + E + "(" + z + "|$)")) && kt(E, function(K) {
        return j.test(typeof K.className == "string" && K.className || typeof K.getAttribute < "u" && K.getAttribute("class") || "");
      });
    }, ATTR: function(E, j, K) {
      return function(tt) {
        var at = Bt.attr(tt, E);
        return at == null ? j === "!=" : !j || (at += "", j === "=" ? at === K : j === "!=" ? at !== K : j === "^=" ? K && at.indexOf(K) === 0 : j === "*=" ? K && -1 < at.indexOf(K) : j === "$=" ? K && at.slice(-K.length) === K : j === "~=" ? -1 < (" " + at.replace(xe, " ") + " ").indexOf(K) : j === "|=" && (at === K || at.slice(0, K.length + 1) === K + "-"));
      };
    }, CHILD: function(E, j, K, tt, at) {
      var At = E.slice(0, 3) !== "nth", Ct = E.slice(-4) !== "last", Lt = j === "of-type";
      return tt === 1 && at === 0 ? function(Tt) {
        return !!Tt.parentNode;
      } : function(Tt, we, te) {
        var se, ge, $t, qe, ii, je = At !== Ct ? "nextSibling" : "previousSibling", Ue = Tt.parentNode, pi = Lt && Tt.nodeName.toLowerCase(), bi = !te && !Lt, Fe = false;
        if (Ue) {
          if (At) {
            for (; je; ) {
              for ($t = Tt; $t = $t[je]; ) if (Lt ? ie($t, pi) : $t.nodeType === 1) return false;
              ii = je = E === "only" && !ii && "nextSibling";
            }
            return true;
          }
          if (ii = [Ct ? Ue.firstChild : Ue.lastChild], Ct && bi) {
            for (Fe = (qe = (se = (ge = Ue[nt] || (Ue[nt] = {}))[E] || [])[0] === U && se[1]) && se[2], $t = qe && Ue.childNodes[qe]; $t = ++qe && $t && $t[je] || (Fe = qe = 0) || ii.pop(); ) if ($t.nodeType === 1 && ++Fe && $t === Tt) {
              ge[E] = [U, qe, Fe];
              break;
            }
          } else if (bi && (Fe = qe = (se = (ge = Tt[nt] || (Tt[nt] = {}))[E] || [])[0] === U && se[1]), Fe === false) for (; ($t = ++qe && $t && $t[je] || (Fe = qe = 0) || ii.pop()) && !((Lt ? ie($t, pi) : $t.nodeType === 1) && ++Fe && (bi && ((ge = $t[nt] || ($t[nt] = {}))[E] = [U, Fe]), $t === Tt)); ) ;
          return (Fe -= at) === tt || Fe % tt == 0 && 0 <= Fe / tt;
        }
      };
    }, PSEUDO: function(E, j) {
      var K, tt = d.pseudos[E] || d.setFilters[E.toLowerCase()] || Bt.error("unsupported pseudo: " + E);
      return tt[nt] ? tt(j) : 1 < tt.length ? (K = [E, E, "", j], d.setFilters.hasOwnProperty(E.toLowerCase()) ? Ge(function(at, At) {
        for (var Ct, Lt = tt(at, j), Tt = Lt.length; Tt--; ) at[Ct = Ie.call(at, Lt[Tt])] = !(At[Ct] = Lt[Tt]);
      }) : function(at) {
        return tt(at, 0, K);
      }) : tt;
    } }, pseudos: { not: Ge(function(E) {
      var j = [], K = [], tt = On(E.replace(e, "$1"));
      return tt[nt] ? Ge(function(at, At, Ct, Lt) {
        for (var Tt, we = tt(at, null, Lt, []), te = at.length; te--; ) (Tt = we[te]) && (at[te] = !(At[te] = Tt));
      }) : function(at, At, Ct) {
        return j[0] = at, tt(j, null, Ct, K), j[0] = null, !K.pop();
      };
    }), has: Ge(function(E) {
      return function(j) {
        return 0 < Bt(E, j).length;
      };
    }), contains: Ge(function(E) {
      return E = E.replace(Ke, Ye), function(j) {
        return -1 < (j.textContent || y.text(j)).indexOf(E);
      };
    }), lang: Ge(function(E) {
      return rn.test(E || "") || Bt.error("unsupported lang: " + E), E = E.replace(Ke, Ye).toLowerCase(), function(j) {
        var K;
        do
          if (K = R ? j.lang : j.getAttribute("xml:lang") || j.getAttribute("lang")) return (K = K.toLowerCase()) === E || K.indexOf(E + "-") === 0;
        while ((j = j.parentNode) && j.nodeType === 1);
        return false;
      };
    }), target: function(E) {
      var j = r.location && r.location.hash;
      return j && j.slice(1) === E.id;
    }, root: function(E) {
      return E === P;
    }, focus: function(E) {
      return E === (function() {
        try {
          return A.activeElement;
        } catch {
        }
      })() && A.hasFocus() && !!(E.type || E.href || ~E.tabIndex);
    }, enabled: Sn(false), disabled: Sn(true), checked: function(E) {
      return ie(E, "input") && !!E.checked || ie(E, "option") && !!E.selected;
    }, selected: function(E) {
      return E.parentNode && E.parentNode.selectedIndex, E.selected === true;
    }, empty: function(E) {
      for (E = E.firstChild; E; E = E.nextSibling) if (E.nodeType < 6) return false;
      return true;
    }, parent: function(E) {
      return !d.pseudos.empty(E);
    }, header: function(E) {
      return Bi.test(E.nodeName);
    }, input: function(E) {
      return ki.test(E.nodeName);
    }, button: function(E) {
      return ie(E, "input") && E.type === "button" || ie(E, "button");
    }, text: function(E) {
      var j;
      return ie(E, "input") && E.type === "text" && ((j = E.getAttribute("type")) == null || j.toLowerCase() === "text");
    }, first: mi(function() {
      return [0];
    }), last: mi(function(E, j) {
      return [j - 1];
    }), eq: mi(function(E, j, K) {
      return [K < 0 ? K + j : K];
    }), even: mi(function(E, j) {
      for (var K = 0; K < j; K += 2) E.push(K);
      return E;
    }), odd: mi(function(E, j) {
      for (var K = 1; K < j; K += 2) E.push(K);
      return E;
    }), lt: mi(function(E, j, K) {
      var tt;
      for (tt = K < 0 ? K + j : j < K ? j : K; 0 <= --tt; ) E.push(tt);
      return E;
    }), gt: mi(function(E, j, K) {
      for (var tt = K < 0 ? K + j : K; ++tt < j; ) E.push(tt);
      return E;
    }) } }).pseudos.nth = d.pseudos.eq, { radio: true, checkbox: true, file: true, password: true, image: true }) d.pseudos[h] = Pi(h);
    for (h in { submit: true, reset: true }) d.pseudos[h] = Zi(h);
    function Xn() {
    }
    function fn(E, j) {
      var K, tt, at, At, Ct, Lt, Tt, we = Zt[E + " "];
      if (we) return j ? 0 : we.slice(0);
      for (Ct = E, Lt = [], Tt = d.preFilter; Ct; ) {
        for (At in K && !(tt = ze.exec(Ct)) || (tt && (Ct = Ct.slice(tt[0].length) || Ct), Lt.push(at = [])), K = false, (tt = Wi.exec(Ct)) && (K = tt.shift(), at.push({ value: K, type: tt[0].replace(e, " ") }), Ct = Ct.slice(K.length)), d.filter) !(tt = di[At].exec(Ct)) || Tt[At] && !(tt = Tt[At](tt)) || (K = tt.shift(), at.push({ value: K, type: At, matches: tt }), Ct = Ct.slice(K.length));
        if (!K) break;
      }
      return j ? Ct.length : Ct ? Bt.error(E) : Zt(E, Lt).slice(0);
    }
    function Tn(E) {
      for (var j = 0, K = E.length, tt = ""; j < K; j++) tt += E[j].value;
      return tt;
    }
    function Xi(E, j, K) {
      var tt = j.dir, at = j.next, At = at || tt, Ct = K && At === "parentNode", Lt = lt++;
      return j.first ? function(Tt, we, te) {
        for (; Tt = Tt[tt]; ) if (Tt.nodeType === 1 || Ct) return E(Tt, we, te);
        return false;
      } : function(Tt, we, te) {
        var se, ge, $t = [U, Lt];
        if (te) {
          for (; Tt = Tt[tt]; ) if ((Tt.nodeType === 1 || Ct) && E(Tt, we, te)) return true;
        } else for (; Tt = Tt[tt]; ) if (Tt.nodeType === 1 || Ct) if (ge = Tt[nt] || (Tt[nt] = {}), at && ie(Tt, at)) Tt = Tt[tt] || Tt;
        else {
          if ((se = ge[At]) && se[0] === U && se[1] === Lt) return $t[2] = se[2];
          if ((ge[At] = $t)[2] = E(Tt, we, te)) return true;
        }
        return false;
      };
    }
    function Ri(E) {
      return 1 < E.length ? function(j, K, tt) {
        for (var at = E.length; at--; ) if (!E[at](j, K, tt)) return false;
        return true;
      } : E[0];
    }
    function Cn(E, j, K, tt, at) {
      for (var At, Ct = [], Lt = 0, Tt = E.length, we = j != null; Lt < Tt; Lt++) (At = E[Lt]) && (K && !K(At, tt, at) || (Ct.push(At), we && j.push(Lt)));
      return Ct;
    }
    function Ln(E, j, K, tt, at, At) {
      return tt && !tt[nt] && (tt = Ln(tt)), at && !at[nt] && (at = Ln(at, At)), Ge(function(Ct, Lt, Tt, we) {
        var te, se, ge, $t, qe = [], ii = [], je = Lt.length, Ue = Ct || (function(bi, Fe, Ji) {
          for (var xi = 0, An = Fe.length; xi < An; xi++) Bt(bi, Fe[xi], Ji);
          return Ji;
        })(j || "*", Tt.nodeType ? [Tt] : Tt, []), pi = !E || !Ct && j ? Ue : Cn(Ue, qe, E, Tt, we);
        if (K ? K(pi, $t = at || (Ct ? E : je || tt) ? [] : Lt, Tt, we) : $t = pi, tt) for (te = Cn($t, ii), tt(te, [], Tt, we), se = te.length; se--; ) (ge = te[se]) && ($t[ii[se]] = !(pi[ii[se]] = ge));
        if (Ct) {
          if (at || E) {
            if (at) {
              for (te = [], se = $t.length; se--; ) (ge = $t[se]) && te.push(pi[se] = ge);
              at(null, $t = [], te, we);
            }
            for (se = $t.length; se--; ) (ge = $t[se]) && -1 < (te = at ? Ie.call(Ct, ge) : qe[se]) && (Ct[te] = !(Lt[te] = ge));
          }
        } else $t = Cn($t === Lt ? $t.splice(je, $t.length) : $t), at ? at(null, Lt, $t, we) : Q.apply(Lt, $t);
      });
    }
    function In(E) {
      for (var j, K, tt, at = E.length, At = d.relative[E[0].type], Ct = At || d.relative[" "], Lt = At ? 1 : 0, Tt = Xi(function(se) {
        return se === j;
      }, Ct, true), we = Xi(function(se) {
        return -1 < Ie.call(j, se);
      }, Ct, true), te = [function(se, ge, $t) {
        var qe = !At && ($t || ge != v) || ((j = ge).nodeType ? Tt(se, ge, $t) : we(se, ge, $t));
        return j = null, qe;
      }]; Lt < at; Lt++) if (K = d.relative[E[Lt].type]) te = [Xi(Ri(te), K)];
      else {
        if ((K = d.filter[E[Lt].type].apply(null, E[Lt].matches))[nt]) {
          for (tt = ++Lt; tt < at && !d.relative[E[tt].type]; tt++) ;
          return Ln(1 < Lt && Ri(te), 1 < Lt && Tn(E.slice(0, Lt - 1).concat({ value: E[Lt - 2].type === " " ? "*" : "" })).replace(e, "$1"), K, Lt < tt && In(E.slice(Lt, tt)), tt < at && In(E = E.slice(tt)), tt < at && Tn(E));
        }
        te.push(K);
      }
      return Ri(te);
    }
    function On(E, j) {
      var K, tt, at, At, Ct, Lt, Tt = [], we = [], te = Jt[E + " "];
      if (!te) {
        for (j || (j = fn(E)), K = j.length; K--; ) (te = In(j[K]))[nt] ? Tt.push(te) : we.push(te);
        (te = Jt(E, (tt = we, At = 0 < (at = Tt).length, Ct = 0 < tt.length, Lt = function(se, ge, $t, qe, ii) {
          var je, Ue, pi, bi = 0, Fe = "0", Ji = se && [], xi = [], An = v, Un = se || Ct && d.find.TAG("*", ii), $n = U += An == null ? 1 : Math.random() || 0.1, Kn = Un.length;
          for (ii && (v = ge == A || ge || ii); Fe !== Kn && (je = Un[Fe]) != null; Fe++) {
            if (Ct && je) {
              for (Ue = 0, ge || je.ownerDocument == A || (Ni(je), $t = !R); pi = tt[Ue++]; ) if (pi(je, ge || A, $t)) {
                Q.call(qe, je);
                break;
              }
              ii && (U = $n);
            }
            At && ((je = !pi && je) && bi--, se && Ji.push(je));
          }
          if (bi += Fe, At && Fe !== bi) {
            for (Ue = 0; pi = at[Ue++]; ) pi(Ji, xi, ge, $t);
            if (se) {
              if (0 < bi) for (; Fe--; ) Ji[Fe] || xi[Fe] || (xi[Fe] = Ae.call(qe));
              xi = Cn(xi);
            }
            Q.apply(qe, xi), ii && !se && 0 < xi.length && 1 < bi + at.length && y.uniqueSort(qe);
          }
          return ii && (U = $n, v = An), Ji;
        }, At ? Ge(Lt) : Lt))).selector = E;
      }
      return te;
    }
    function qn(E, j, K, tt) {
      var at, At, Ct, Lt, Tt, we = typeof E == "function" && E, te = !tt && fn(E = we.selector || E);
      if (K = K || [], te.length === 1) {
        if (2 < (At = te[0] = te[0].slice(0)).length && (Ct = At[0]).type === "ID" && j.nodeType === 9 && R && d.relative[At[1].type]) {
          if (!(j = (d.find.ID(Ct.matches[0].replace(Ke, Ye), j) || [])[0])) return K;
          we && (j = j.parentNode), E = E.slice(At.shift().value.length);
        }
        for (at = di.needsContext.test(E) ? 0 : At.length; at-- && (Ct = At[at], !d.relative[Lt = Ct.type]); ) if ((Tt = d.find[Lt]) && (tt = Tt(Ct.matches[0].replace(Ke, Ye), Je.test(At[0].type) && pn(j.parentNode) || j))) {
          if (At.splice(at, 1), !(E = tt.length && Tn(At))) return Q.apply(K, tt), K;
          break;
        }
      }
      return (we || On(E, te))(tt, j, !R, K, !j || Je.test(E) && pn(j.parentNode) || j), K;
    }
    Xn.prototype = d.filters = d.pseudos, d.setFilters = new Xn(), bt.sortStable = nt.split("").sort(Ze).join("") === nt, Ni(), bt.sortDetached = Ve(function(E) {
      return 1 & E.compareDocumentPosition(A.createElement("fieldset"));
    }), y.find = Bt, y.expr[":"] = y.expr.pseudos, y.unique = y.uniqueSort, Bt.compile = On, Bt.select = qn, Bt.setDocument = Ni, Bt.tokenize = fn, Bt.escape = y.escapeSelector, Bt.getText = y.text, Bt.isXML = y.isXMLDoc, Bt.selectors = y.expr, Bt.support = y.support, Bt.uniqueSort = y.uniqueSort;
  })();
  var t = function(h, d, v) {
    for (var b = [], T = v !== void 0; (h = h[d]) && h.nodeType !== 9; ) if (h.nodeType === 1) {
      if (T && y(h).is(v)) break;
      b.push(h);
    }
    return b;
  }, i = function(h, d) {
    for (var v = []; h; h = h.nextSibling) h.nodeType === 1 && h !== d && v.push(h);
    return v;
  }, s = y.expr.match.needsContext, o = /^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i;
  function l(h, d, v) {
    return Ot(d) ? y.grep(h, function(b, T) {
      return !!d.call(b, T, b) !== v;
    }) : d.nodeType ? y.grep(h, function(b) {
      return b === d !== v;
    }) : typeof d != "string" ? y.grep(h, function(b) {
      return -1 < Ie.call(d, b) !== v;
    }) : y.filter(d, h, v);
  }
  y.filter = function(h, d, v) {
    var b = d[0];
    return v && (h = ":not(" + h + ")"), d.length === 1 && b.nodeType === 1 ? y.find.matchesSelector(b, h) ? [b] : [] : y.find.matches(h, y.grep(d, function(T) {
      return T.nodeType === 1;
    }));
  }, y.fn.extend({ find: function(h) {
    var d, v, b = this.length, T = this;
    if (typeof h != "string") return this.pushStack(y(h).filter(function() {
      for (d = 0; d < b; d++) if (y.contains(T[d], this)) return true;
    }));
    for (v = this.pushStack([]), d = 0; d < b; d++) y.find(h, T[d], v);
    return 1 < b ? y.uniqueSort(v) : v;
  }, filter: function(h) {
    return this.pushStack(l(this, h || [], false));
  }, not: function(h) {
    return this.pushStack(l(this, h || [], true));
  }, is: function(h) {
    return !!l(this, typeof h == "string" && s.test(h) ? y(h) : h || [], false).length;
  } });
  var u, m = /^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
  (y.fn.init = function(h, d, v) {
    var b, T;
    if (!h) return this;
    if (v = v || u, typeof h == "string") {
      if (!(b = h[0] === "<" && h[h.length - 1] === ">" && 3 <= h.length ? [null, h, null] : m.exec(h)) || !b[1] && d) return !d || d.jquery ? (d || v).find(h) : this.constructor(d).find(h);
      if (b[1]) {
        if (d = d instanceof y ? d[0] : d, y.merge(this, y.parseHTML(b[1], d && d.nodeType ? d.ownerDocument || d : xt, true)), o.test(b[1]) && y.isPlainObject(d)) for (b in d) Ot(this[b]) ? this[b](d[b]) : this.attr(b, d[b]);
        return this;
      }
      return (T = xt.getElementById(b[2])) && (this[0] = T, this.length = 1), this;
    }
    return h.nodeType ? (this[0] = h, this.length = 1, this) : Ot(h) ? v.ready !== void 0 ? v.ready(h) : h(y) : y.makeArray(h, this);
  }).prototype = y.fn, u = y(xt);
  var f = /^(?:parents|prev(?:Until|All))/, _ = { children: true, contents: true, next: true, prev: true };
  function w(h, d) {
    for (; (h = h[d]) && h.nodeType !== 1; ) ;
    return h;
  }
  y.fn.extend({ has: function(h) {
    var d = y(h, this), v = d.length;
    return this.filter(function() {
      for (var b = 0; b < v; b++) if (y.contains(this, d[b])) return true;
    });
  }, closest: function(h, d) {
    var v, b = 0, T = this.length, A = [], P = typeof h != "string" && y(h);
    if (!s.test(h)) {
      for (; b < T; b++) for (v = this[b]; v && v !== d; v = v.parentNode) if (v.nodeType < 11 && (P ? -1 < P.index(v) : v.nodeType === 1 && y.find.matchesSelector(v, h))) {
        A.push(v);
        break;
      }
    }
    return this.pushStack(1 < A.length ? y.uniqueSort(A) : A);
  }, index: function(h) {
    return h ? typeof h == "string" ? Ie.call(y(h), this[0]) : Ie.call(this, h.jquery ? h[0] : h) : this[0] && this[0].parentNode ? this.first().prevAll().length : -1;
  }, add: function(h, d) {
    return this.pushStack(y.uniqueSort(y.merge(this.get(), y(h, d))));
  }, addBack: function(h) {
    return this.add(h == null ? this.prevObject : this.prevObject.filter(h));
  } }), y.each({ parent: function(h) {
    var d = h.parentNode;
    return d && d.nodeType !== 11 ? d : null;
  }, parents: function(h) {
    return t(h, "parentNode");
  }, parentsUntil: function(h, d, v) {
    return t(h, "parentNode", v);
  }, next: function(h) {
    return w(h, "nextSibling");
  }, prev: function(h) {
    return w(h, "previousSibling");
  }, nextAll: function(h) {
    return t(h, "nextSibling");
  }, prevAll: function(h) {
    return t(h, "previousSibling");
  }, nextUntil: function(h, d, v) {
    return t(h, "nextSibling", v);
  }, prevUntil: function(h, d, v) {
    return t(h, "previousSibling", v);
  }, siblings: function(h) {
    return i((h.parentNode || {}).firstChild, h);
  }, children: function(h) {
    return i(h.firstChild);
  }, contents: function(h) {
    return h.contentDocument != null && me(h.contentDocument) ? h.contentDocument : (ie(h, "template") && (h = h.content || h), y.merge([], h.childNodes));
  } }, function(h, d) {
    y.fn[h] = function(v, b) {
      var T = y.map(this, d, v);
      return h.slice(-5) !== "Until" && (b = v), b && typeof b == "string" && (T = y.filter(b, T)), 1 < this.length && (_[h] || y.uniqueSort(T), f.test(h) && T.reverse()), this.pushStack(T);
    };
  });
  var S = /[^\x20\t\r\n\f]+/g;
  function k(h) {
    return h;
  }
  function x(h) {
    throw h;
  }
  function M(h, d, v, b) {
    var T;
    try {
      h && Ot(T = h.promise) ? T.call(h).done(d).fail(v) : h && Ot(T = h.then) ? T.call(h, d, v) : d.apply(void 0, [h].slice(b));
    } catch (A) {
      v.apply(void 0, [A]);
    }
  }
  y.Callbacks = function(h) {
    var d, v;
    h = typeof h == "string" ? (d = h, v = {}, y.each(d.match(S) || [], function(U, lt) {
      v[lt] = true;
    }), v) : y.extend({}, h);
    var b, T, A, P, R = [], N = [], W = -1, Q = function() {
      for (P = P || h.once, A = b = true; N.length; W = -1) for (T = N.shift(); ++W < R.length; ) R[W].apply(T[0], T[1]) === false && h.stopOnFalse && (W = R.length, T = false);
      h.memory || (T = false), b = false, P && (R = T ? [] : "");
    }, nt = { add: function() {
      return R && (T && !b && (W = R.length - 1, N.push(T)), (function U(lt) {
        y.each(lt, function(kt, Zt) {
          Ot(Zt) ? h.unique && nt.has(Zt) || R.push(Zt) : Zt && Zt.length && jt(Zt) !== "string" && U(Zt);
        });
      })(arguments), T && !b && Q()), this;
    }, remove: function() {
      return y.each(arguments, function(U, lt) {
        for (var kt; -1 < (kt = y.inArray(lt, R, kt)); ) R.splice(kt, 1), kt <= W && W--;
      }), this;
    }, has: function(U) {
      return U ? -1 < y.inArray(U, R) : 0 < R.length;
    }, empty: function() {
      return R && (R = []), this;
    }, disable: function() {
      return P = N = [], R = T = "", this;
    }, disabled: function() {
      return !R;
    }, lock: function() {
      return P = N = [], T || b || (R = T = ""), this;
    }, locked: function() {
      return !!P;
    }, fireWith: function(U, lt) {
      return P || (lt = [U, (lt = lt || []).slice ? lt.slice() : lt], N.push(lt), b || Q()), this;
    }, fire: function() {
      return nt.fireWith(this, arguments), this;
    }, fired: function() {
      return !!A;
    } };
    return nt;
  }, y.extend({ Deferred: function(h) {
    var d = [["notify", "progress", y.Callbacks("memory"), y.Callbacks("memory"), 2], ["resolve", "done", y.Callbacks("once memory"), y.Callbacks("once memory"), 0, "resolved"], ["reject", "fail", y.Callbacks("once memory"), y.Callbacks("once memory"), 1, "rejected"]], v = "pending", b = { state: function() {
      return v;
    }, always: function() {
      return T.done(arguments).fail(arguments), this;
    }, catch: function(A) {
      return b.then(null, A);
    }, pipe: function() {
      var A = arguments;
      return y.Deferred(function(P) {
        y.each(d, function(R, N) {
          var W = Ot(A[N[4]]) && A[N[4]];
          T[N[1]](function() {
            var Q = W && W.apply(this, arguments);
            Q && Ot(Q.promise) ? Q.promise().progress(P.notify).done(P.resolve).fail(P.reject) : P[N[0] + "With"](this, W ? [Q] : arguments);
          });
        }), A = null;
      }).promise();
    }, then: function(A, P, R) {
      var N = 0;
      function W(Q, nt, U, lt) {
        return function() {
          var kt = this, Zt = arguments, Jt = function() {
            var Ze, Ci;
            if (!(Q < N)) {
              if ((Ze = U.apply(kt, Zt)) === nt.promise()) throw new TypeError("Thenable self-resolution");
              Ci = Ze && (typeof Ze == "object" || typeof Ze == "function") && Ze.then, Ot(Ci) ? lt ? Ci.call(Ze, W(N, nt, k, lt), W(N, nt, x, lt)) : (N++, Ci.call(Ze, W(N, nt, k, lt), W(N, nt, x, lt), W(N, nt, k, nt.notifyWith))) : (U !== k && (kt = void 0, Zt = [Ze]), (lt || nt.resolveWith)(kt, Zt));
            }
          }, Be = lt ? Jt : function() {
            try {
              Jt();
            } catch (Ze) {
              y.Deferred.exceptionHook && y.Deferred.exceptionHook(Ze, Be.error), N <= Q + 1 && (U !== x && (kt = void 0, Zt = [Ze]), nt.rejectWith(kt, Zt));
            }
          };
          Q ? Be() : (y.Deferred.getErrorHook ? Be.error = y.Deferred.getErrorHook() : y.Deferred.getStackHook && (Be.error = y.Deferred.getStackHook()), r.setTimeout(Be));
        };
      }
      return y.Deferred(function(Q) {
        d[0][3].add(W(0, Q, Ot(R) ? R : k, Q.notifyWith)), d[1][3].add(W(0, Q, Ot(A) ? A : k)), d[2][3].add(W(0, Q, Ot(P) ? P : x));
      }).promise();
    }, promise: function(A) {
      return A != null ? y.extend(A, b) : b;
    } }, T = {};
    return y.each(d, function(A, P) {
      var R = P[2], N = P[5];
      b[P[1]] = R.add, N && R.add(function() {
        v = N;
      }, d[3 - A][2].disable, d[3 - A][3].disable, d[0][2].lock, d[0][3].lock), R.add(P[3].fire), T[P[0]] = function() {
        return T[P[0] + "With"](this === T ? void 0 : this, arguments), this;
      }, T[P[0] + "With"] = R.fireWith;
    }), b.promise(T), h && h.call(T, T), T;
  }, when: function(h) {
    var d = arguments.length, v = d, b = Array(v), T = Kt.call(arguments), A = y.Deferred(), P = function(R) {
      return function(N) {
        b[R] = this, T[R] = 1 < arguments.length ? Kt.call(arguments) : N, --d || A.resolveWith(b, T);
      };
    };
    if (d <= 1 && (M(h, A.done(P(v)).resolve, A.reject, !d), A.state() === "pending" || Ot(T[v] && T[v].then))) return A.then();
    for (; v--; ) M(T[v], P(v), A.reject);
    return A.promise();
  } });
  var I = /^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
  y.Deferred.exceptionHook = function(h, d) {
    r.console && r.console.warn && h && I.test(h.name) && r.console.warn("jQuery.Deferred exception: " + h.message, h.stack, d);
  }, y.readyException = function(h) {
    r.setTimeout(function() {
      throw h;
    });
  };
  var F = y.Deferred();
  function B() {
    xt.removeEventListener("DOMContentLoaded", B), r.removeEventListener("load", B), y.ready();
  }
  y.fn.ready = function(h) {
    return F.then(h).catch(function(d) {
      y.readyException(d);
    }), this;
  }, y.extend({ isReady: false, readyWait: 1, ready: function(h) {
    (h === true ? --y.readyWait : y.isReady) || (y.isReady = true) !== h && 0 < --y.readyWait || F.resolveWith(xt, [y]);
  } }), y.ready.then = F.then, xt.readyState === "complete" || xt.readyState !== "loading" && !xt.documentElement.doScroll ? r.setTimeout(y.ready) : (xt.addEventListener("DOMContentLoaded", B), r.addEventListener("load", B));
  var Z = function(h, d, v, b, T, A, P) {
    var R = 0, N = h.length, W = v == null;
    if (jt(v) === "object") for (R in T = true, v) Z(h, d, R, v[R], true, A, P);
    else if (b !== void 0 && (T = true, Ot(b) || (P = true), W && (P ? (d.call(h, b), d = null) : (W = d, d = function(Q, nt, U) {
      return W.call(y(Q), U);
    })), d)) for (; R < N; R++) d(h[R], v, P ? b : b.call(h[R], R, d(h[R], v)));
    return T ? h : W ? d.call(h) : N ? d(h[0], v) : A;
  }, J = /^-ms-/, X = /-([a-z])/g;
  function it(h, d) {
    return d.toUpperCase();
  }
  function st(h) {
    return h.replace(J, "ms-").replace(X, it);
  }
  var dt = function(h) {
    return h.nodeType === 1 || h.nodeType === 9 || !+h.nodeType;
  };
  function wt() {
    this.expando = y.expando + wt.uid++;
  }
  wt.uid = 1, wt.prototype = { cache: function(h) {
    var d = h[this.expando];
    return d || (d = {}, dt(h) && (h.nodeType ? h[this.expando] = d : Object.defineProperty(h, this.expando, { value: d, configurable: true }))), d;
  }, set: function(h, d, v) {
    var b, T = this.cache(h);
    if (typeof d == "string") T[st(d)] = v;
    else for (b in d) T[st(b)] = d[b];
    return T;
  }, get: function(h, d) {
    return d === void 0 ? this.cache(h) : h[this.expando] && h[this.expando][st(d)];
  }, access: function(h, d, v) {
    return d === void 0 || d && typeof d == "string" && v === void 0 ? this.get(h, d) : (this.set(h, d, v), v !== void 0 ? v : d);
  }, remove: function(h, d) {
    var v, b = h[this.expando];
    if (b !== void 0) {
      if (d !== void 0) for (v = (d = Array.isArray(d) ? d.map(st) : (d = st(d)) in b ? [d] : d.match(S) || []).length; v--; ) delete b[d[v]];
      (d === void 0 || y.isEmptyObject(b)) && (h.nodeType ? h[this.expando] = void 0 : delete h[this.expando]);
    }
  }, hasData: function(h) {
    var d = h[this.expando];
    return d !== void 0 && !y.isEmptyObject(d);
  } };
  var et = new wt(), Pt = new wt(), ee = /^(?:\{[\w\W]*\}|\[[\w\W]*\])$/, vt = /[A-Z]/g;
  function Gt(h, d, v) {
    var b, T;
    if (v === void 0 && h.nodeType === 1) if (b = "data-" + d.replace(vt, "-$&").toLowerCase(), typeof (v = h.getAttribute(b)) == "string") {
      try {
        v = (T = v) === "true" || T !== "false" && (T === "null" ? null : T === +T + "" ? +T : ee.test(T) ? JSON.parse(T) : T);
      } catch {
      }
      Pt.set(h, d, v);
    } else v = void 0;
    return v;
  }
  y.extend({ hasData: function(h) {
    return Pt.hasData(h) || et.hasData(h);
  }, data: function(h, d, v) {
    return Pt.access(h, d, v);
  }, removeData: function(h, d) {
    Pt.remove(h, d);
  }, _data: function(h, d, v) {
    return et.access(h, d, v);
  }, _removeData: function(h, d) {
    et.remove(h, d);
  } }), y.fn.extend({ data: function(h, d) {
    var v, b, T, A = this[0], P = A && A.attributes;
    if (h === void 0) {
      if (this.length && (T = Pt.get(A), A.nodeType === 1 && !et.get(A, "hasDataAttrs"))) {
        for (v = P.length; v--; ) P[v] && (b = P[v].name).indexOf("data-") === 0 && (b = st(b.slice(5)), Gt(A, b, T[b]));
        et.set(A, "hasDataAttrs", true);
      }
      return T;
    }
    return typeof h == "object" ? this.each(function() {
      Pt.set(this, h);
    }) : Z(this, function(R) {
      var N;
      if (A && R === void 0) return (N = Pt.get(A, h)) !== void 0 || (N = Gt(A, h)) !== void 0 ? N : void 0;
      this.each(function() {
        Pt.set(this, h, R);
      });
    }, null, d, 1 < arguments.length, null, true);
  }, removeData: function(h) {
    return this.each(function() {
      Pt.remove(this, h);
    });
  } }), y.extend({ queue: function(h, d, v) {
    var b;
    if (h) return d = (d || "fx") + "queue", b = et.get(h, d), v && (!b || Array.isArray(v) ? b = et.access(h, d, y.makeArray(v)) : b.push(v)), b || [];
  }, dequeue: function(h, d) {
    d = d || "fx";
    var v = y.queue(h, d), b = v.length, T = v.shift(), A = y._queueHooks(h, d);
    T === "inprogress" && (T = v.shift(), b--), T && (d === "fx" && v.unshift("inprogress"), delete A.stop, T.call(h, function() {
      y.dequeue(h, d);
    }, A)), !b && A && A.empty.fire();
  }, _queueHooks: function(h, d) {
    var v = d + "queueHooks";
    return et.get(h, v) || et.access(h, v, { empty: y.Callbacks("once memory").add(function() {
      et.remove(h, [d + "queue", v]);
    }) });
  } }), y.fn.extend({ queue: function(h, d) {
    var v = 2;
    return typeof h != "string" && (d = h, h = "fx", v--), arguments.length < v ? y.queue(this[0], h) : d === void 0 ? this : this.each(function() {
      var b = y.queue(this, h, d);
      y._queueHooks(this, h), h === "fx" && b[0] !== "inprogress" && y.dequeue(this, h);
    });
  }, dequeue: function(h) {
    return this.each(function() {
      y.dequeue(this, h);
    });
  }, clearQueue: function(h) {
    return this.queue(h || "fx", []);
  }, promise: function(h, d) {
    var v, b = 1, T = y.Deferred(), A = this, P = this.length, R = function() {
      --b || T.resolveWith(A, [A]);
    };
    for (typeof h != "string" && (d = h, h = void 0), h = h || "fx"; P--; ) (v = et.get(A[P], h + "queueHooks")) && v.empty && (b++, v.empty.add(R));
    return R(), T.promise(d);
  } });
  var Vt = /[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/.source, pt = new RegExp("^(?:([+-])=|)(" + Vt + ")([a-z%]*)$", "i"), Ht = ["Top", "Right", "Bottom", "Left"], Oe = xt.documentElement, ve = function(h) {
    return y.contains(h.ownerDocument, h);
  }, Nt = { composed: true };
  Oe.getRootNode && (ve = function(h) {
    return y.contains(h.ownerDocument, h) || h.getRootNode(Nt) === h.ownerDocument;
  });
  var ae = function(h, d) {
    return (h = d || h).style.display === "none" || h.style.display === "" && ve(h) && y.css(h, "display") === "none";
  };
  function ye(h, d, v, b) {
    var T, A, P = 20, R = b ? function() {
      return b.cur();
    } : function() {
      return y.css(h, d, "");
    }, N = R(), W = v && v[3] || (y.cssNumber[d] ? "" : "px"), Q = h.nodeType && (y.cssNumber[d] || W !== "px" && +N) && pt.exec(y.css(h, d));
    if (Q && Q[3] !== W) {
      for (N /= 2, W = W || Q[3], Q = +N || 1; P--; ) y.style(h, d, Q + W), (1 - A) * (1 - (A = R() / N || 0.5)) <= 0 && (P = 0), Q /= A;
      Q *= 2, y.style(h, d, Q + W), v = v || [];
    }
    return v && (Q = +Q || +N || 0, T = v[1] ? Q + (v[1] + 1) * v[2] : +v[2], b && (b.unit = W, b.start = Q, b.end = T)), T;
  }
  var ke = {};
  function le(h, d) {
    for (var v, b, T, A, P, R, N, W = [], Q = 0, nt = h.length; Q < nt; Q++) (b = h[Q]).style && (v = b.style.display, d ? (v === "none" && (W[Q] = et.get(b, "display") || null, W[Q] || (b.style.display = "")), b.style.display === "" && ae(b) && (W[Q] = (N = P = A = void 0, P = (T = b).ownerDocument, R = T.nodeName, (N = ke[R]) || (A = P.body.appendChild(P.createElement(R)), N = y.css(A, "display"), A.parentNode.removeChild(A), N === "none" && (N = "block"), ke[R] = N)))) : v !== "none" && (W[Q] = "none", et.set(b, "display", v)));
    for (Q = 0; Q < nt; Q++) W[Q] != null && (h[Q].style.display = W[Q]);
    return h;
  }
  y.fn.extend({ show: function() {
    return le(this, true);
  }, hide: function() {
    return le(this);
  }, toggle: function(h) {
    return typeof h == "boolean" ? h ? this.show() : this.hide() : this.each(function() {
      ae(this) ? y(this).show() : y(this).hide();
    });
  } });
  var Pe, He, ue = /^(?:checkbox|radio)$/i, L = /<([a-z][^\/\0>\x20\t\r\n\f]*)/i, O = /^$|^module$|\/(?:java|ecma)script/i;
  Pe = xt.createDocumentFragment().appendChild(xt.createElement("div")), (He = xt.createElement("input")).setAttribute("type", "radio"), He.setAttribute("checked", "checked"), He.setAttribute("name", "t"), Pe.appendChild(He), bt.checkClone = Pe.cloneNode(true).cloneNode(true).lastChild.checked, Pe.innerHTML = "<textarea>x</textarea>", bt.noCloneChecked = !!Pe.cloneNode(true).lastChild.defaultValue, Pe.innerHTML = "<option></option>", bt.option = !!Pe.lastChild;
  var G = { thead: [1, "<table>", "</table>"], col: [2, "<table><colgroup>", "</colgroup></table>"], tr: [2, "<table><tbody>", "</tbody></table>"], td: [3, "<table><tbody><tr>", "</tr></tbody></table>"], _default: [0, "", ""] };
  function $(h, d) {
    var v;
    return v = typeof h.getElementsByTagName < "u" ? h.getElementsByTagName(d || "*") : typeof h.querySelectorAll < "u" ? h.querySelectorAll(d || "*") : [], d === void 0 || d && ie(h, d) ? y.merge([h], v) : v;
  }
  function ct(h, d) {
    for (var v = 0, b = h.length; v < b; v++) et.set(h[v], "globalEval", !d || et.get(d[v], "globalEval"));
  }
  G.tbody = G.tfoot = G.colgroup = G.caption = G.thead, G.th = G.td, bt.option || (G.optgroup = G.option = [1, "<select multiple='multiple'>", "</select>"]);
  var rt = /<|&#?\w+;/;
  function _t(h, d, v, b, T) {
    for (var A, P, R, N, W, Q, nt = d.createDocumentFragment(), U = [], lt = 0, kt = h.length; lt < kt; lt++) if ((A = h[lt]) || A === 0) if (jt(A) === "object") y.merge(U, A.nodeType ? [A] : A);
    else if (rt.test(A)) {
      for (P = P || nt.appendChild(d.createElement("div")), R = (L.exec(A) || ["", ""])[1].toLowerCase(), N = G[R] || G._default, P.innerHTML = N[1] + y.htmlPrefilter(A) + N[2], Q = N[0]; Q--; ) P = P.lastChild;
      y.merge(U, P.childNodes), (P = nt.firstChild).textContent = "";
    } else U.push(d.createTextNode(A));
    for (nt.textContent = "", lt = 0; A = U[lt++]; ) if (b && -1 < y.inArray(A, b)) T && T.push(A);
    else if (W = ve(A), P = $(nt.appendChild(A), "script"), W && ct(P), v) for (Q = 0; A = P[Q++]; ) O.test(A.type || "") && v.push(A);
    return nt;
  }
  var ft = /^([^.]*)(?:\.(.+)|)/;
  function gt() {
    return true;
  }
  function yt() {
    return false;
  }
  function mt(h, d, v, b, T, A) {
    var P, R;
    if (typeof d == "object") {
      for (R in typeof v != "string" && (b = b || v, v = void 0), d) mt(h, R, v, b, d[R], A);
      return h;
    }
    if (b == null && T == null ? (T = v, b = v = void 0) : T == null && (typeof v == "string" ? (T = b, b = void 0) : (T = b, b = v, v = void 0)), T === false) T = yt;
    else if (!T) return h;
    return A === 1 && (P = T, (T = function(N) {
      return y().off(N), P.apply(this, arguments);
    }).guid = P.guid || (P.guid = y.guid++)), h.each(function() {
      y.event.add(this, d, T, b, v);
    });
  }
  function ht(h, d, v) {
    v ? (et.set(h, d, false), y.event.add(h, d, { namespace: false, handler: function(b) {
      var T, A = et.get(this, d);
      if (1 & b.isTrigger && this[d]) {
        if (A) (y.event.special[d] || {}).delegateType && b.stopPropagation();
        else if (A = Kt.call(arguments), et.set(this, d, A), this[d](), T = et.get(this, d), et.set(this, d, false), A !== T) return b.stopImmediatePropagation(), b.preventDefault(), T;
      } else A && (et.set(this, d, y.event.trigger(A[0], A.slice(1), this)), b.stopPropagation(), b.isImmediatePropagationStopped = gt);
    } })) : et.get(h, d) === void 0 && y.event.add(h, d, gt);
  }
  y.event = { global: {}, add: function(h, d, v, b, T) {
    var A, P, R, N, W, Q, nt, U, lt, kt, Zt, Jt = et.get(h);
    if (dt(h)) for (v.handler && (v = (A = v).handler, T = A.selector), T && y.find.matchesSelector(Oe, T), v.guid || (v.guid = y.guid++), (N = Jt.events) || (N = Jt.events = /* @__PURE__ */ Object.create(null)), (P = Jt.handle) || (P = Jt.handle = function(Be) {
      return typeof y < "u" && y.event.triggered !== Be.type ? y.event.dispatch.apply(h, arguments) : void 0;
    }), W = (d = (d || "").match(S) || [""]).length; W--; ) lt = Zt = (R = ft.exec(d[W]) || [])[1], kt = (R[2] || "").split(".").sort(), lt && (nt = y.event.special[lt] || {}, lt = (T ? nt.delegateType : nt.bindType) || lt, nt = y.event.special[lt] || {}, Q = y.extend({ type: lt, origType: Zt, data: b, handler: v, guid: v.guid, selector: T, needsContext: T && y.expr.match.needsContext.test(T), namespace: kt.join(".") }, A), (U = N[lt]) || ((U = N[lt] = []).delegateCount = 0, nt.setup && nt.setup.call(h, b, kt, P) !== false || h.addEventListener && h.addEventListener(lt, P)), nt.add && (nt.add.call(h, Q), Q.handler.guid || (Q.handler.guid = v.guid)), T ? U.splice(U.delegateCount++, 0, Q) : U.push(Q), y.event.global[lt] = true);
  }, remove: function(h, d, v, b, T) {
    var A, P, R, N, W, Q, nt, U, lt, kt, Zt, Jt = et.hasData(h) && et.get(h);
    if (Jt && (N = Jt.events)) {
      for (W = (d = (d || "").match(S) || [""]).length; W--; ) if (lt = Zt = (R = ft.exec(d[W]) || [])[1], kt = (R[2] || "").split(".").sort(), lt) {
        for (nt = y.event.special[lt] || {}, U = N[lt = (b ? nt.delegateType : nt.bindType) || lt] || [], R = R[2] && new RegExp("(^|\\.)" + kt.join("\\.(?:.*\\.|)") + "(\\.|$)"), P = A = U.length; A--; ) Q = U[A], !T && Zt !== Q.origType || v && v.guid !== Q.guid || R && !R.test(Q.namespace) || b && b !== Q.selector && (b !== "**" || !Q.selector) || (U.splice(A, 1), Q.selector && U.delegateCount--, nt.remove && nt.remove.call(h, Q));
        P && !U.length && (nt.teardown && nt.teardown.call(h, kt, Jt.handle) !== false || y.removeEvent(h, lt, Jt.handle), delete N[lt]);
      } else for (lt in N) y.event.remove(h, lt + d[W], v, b, true);
      y.isEmptyObject(N) && et.remove(h, "handle events");
    }
  }, dispatch: function(h) {
    var d, v, b, T, A, P, R = new Array(arguments.length), N = y.event.fix(h), W = (et.get(this, "events") || /* @__PURE__ */ Object.create(null))[N.type] || [], Q = y.event.special[N.type] || {};
    for (R[0] = N, d = 1; d < arguments.length; d++) R[d] = arguments[d];
    if (N.delegateTarget = this, !Q.preDispatch || Q.preDispatch.call(this, N) !== false) {
      for (P = y.event.handlers.call(this, N, W), d = 0; (T = P[d++]) && !N.isPropagationStopped(); ) for (N.currentTarget = T.elem, v = 0; (A = T.handlers[v++]) && !N.isImmediatePropagationStopped(); ) N.rnamespace && A.namespace !== false && !N.rnamespace.test(A.namespace) || (N.handleObj = A, N.data = A.data, (b = ((y.event.special[A.origType] || {}).handle || A.handler).apply(T.elem, R)) !== void 0 && (N.result = b) === false && (N.preventDefault(), N.stopPropagation()));
      return Q.postDispatch && Q.postDispatch.call(this, N), N.result;
    }
  }, handlers: function(h, d) {
    var v, b, T, A, P, R = [], N = d.delegateCount, W = h.target;
    if (N && W.nodeType && !(h.type === "click" && 1 <= h.button)) {
      for (; W !== this; W = W.parentNode || this) if (W.nodeType === 1 && (h.type !== "click" || W.disabled !== true)) {
        for (A = [], P = {}, v = 0; v < N; v++) P[T = (b = d[v]).selector + " "] === void 0 && (P[T] = b.needsContext ? -1 < y(T, this).index(W) : y.find(T, this, null, [W]).length), P[T] && A.push(b);
        A.length && R.push({ elem: W, handlers: A });
      }
    }
    return W = this, N < d.length && R.push({ elem: W, handlers: d.slice(N) }), R;
  }, addProp: function(h, d) {
    Object.defineProperty(y.Event.prototype, h, { enumerable: true, configurable: true, get: Ot(d) ? function() {
      if (this.originalEvent) return d(this.originalEvent);
    } : function() {
      if (this.originalEvent) return this.originalEvent[h];
    }, set: function(v) {
      Object.defineProperty(this, h, { enumerable: true, configurable: true, writable: true, value: v });
    } });
  }, fix: function(h) {
    return h[y.expando] ? h : new y.Event(h);
  }, special: { load: { noBubble: true }, click: { setup: function(h) {
    var d = this || h;
    return ue.test(d.type) && d.click && ie(d, "input") && ht(d, "click", true), false;
  }, trigger: function(h) {
    var d = this || h;
    return ue.test(d.type) && d.click && ie(d, "input") && ht(d, "click"), true;
  }, _default: function(h) {
    var d = h.target;
    return ue.test(d.type) && d.click && ie(d, "input") && et.get(d, "click") || ie(d, "a");
  } }, beforeunload: { postDispatch: function(h) {
    h.result !== void 0 && h.originalEvent && (h.originalEvent.returnValue = h.result);
  } } } }, y.removeEvent = function(h, d, v) {
    h.removeEventListener && h.removeEventListener(d, v);
  }, y.Event = function(h, d) {
    if (!(this instanceof y.Event)) return new y.Event(h, d);
    h && h.type ? (this.originalEvent = h, this.type = h.type, this.isDefaultPrevented = h.defaultPrevented || h.defaultPrevented === void 0 && h.returnValue === false ? gt : yt, this.target = h.target && h.target.nodeType === 3 ? h.target.parentNode : h.target, this.currentTarget = h.currentTarget, this.relatedTarget = h.relatedTarget) : this.type = h, d && y.extend(this, d), this.timeStamp = h && h.timeStamp || Date.now(), this[y.expando] = true;
  }, y.Event.prototype = { constructor: y.Event, isDefaultPrevented: yt, isPropagationStopped: yt, isImmediatePropagationStopped: yt, isSimulated: false, preventDefault: function() {
    var h = this.originalEvent;
    this.isDefaultPrevented = gt, h && !this.isSimulated && h.preventDefault();
  }, stopPropagation: function() {
    var h = this.originalEvent;
    this.isPropagationStopped = gt, h && !this.isSimulated && h.stopPropagation();
  }, stopImmediatePropagation: function() {
    var h = this.originalEvent;
    this.isImmediatePropagationStopped = gt, h && !this.isSimulated && h.stopImmediatePropagation(), this.stopPropagation();
  } }, y.each({ altKey: true, bubbles: true, cancelable: true, changedTouches: true, ctrlKey: true, detail: true, eventPhase: true, metaKey: true, pageX: true, pageY: true, shiftKey: true, view: true, char: true, code: true, charCode: true, key: true, keyCode: true, button: true, buttons: true, clientX: true, clientY: true, offsetX: true, offsetY: true, pointerId: true, pointerType: true, screenX: true, screenY: true, targetTouches: true, toElement: true, touches: true, which: true }, y.event.addProp), y.each({ focus: "focusin", blur: "focusout" }, function(h, d) {
    function v(b) {
      if (xt.documentMode) {
        var T = et.get(this, "handle"), A = y.event.fix(b);
        A.type = b.type === "focusin" ? "focus" : "blur", A.isSimulated = true, T(b), A.target === A.currentTarget && T(A);
      } else y.event.simulate(d, b.target, y.event.fix(b));
    }
    y.event.special[h] = { setup: function() {
      var b;
      if (ht(this, h, true), !xt.documentMode) return false;
      (b = et.get(this, d)) || this.addEventListener(d, v), et.set(this, d, (b || 0) + 1);
    }, trigger: function() {
      return ht(this, h), true;
    }, teardown: function() {
      var b;
      if (!xt.documentMode) return false;
      (b = et.get(this, d) - 1) ? et.set(this, d, b) : (this.removeEventListener(d, v), et.remove(this, d));
    }, _default: function(b) {
      return et.get(b.target, h);
    }, delegateType: d }, y.event.special[d] = { setup: function() {
      var b = this.ownerDocument || this.document || this, T = xt.documentMode ? this : b, A = et.get(T, d);
      A || (xt.documentMode ? this.addEventListener(d, v) : b.addEventListener(h, v, true)), et.set(T, d, (A || 0) + 1);
    }, teardown: function() {
      var b = this.ownerDocument || this.document || this, T = xt.documentMode ? this : b, A = et.get(T, d) - 1;
      A ? et.set(T, d, A) : (xt.documentMode ? this.removeEventListener(d, v) : b.removeEventListener(h, v, true), et.remove(T, d));
    } };
  }), y.each({ mouseenter: "mouseover", mouseleave: "mouseout", pointerenter: "pointerover", pointerleave: "pointerout" }, function(h, d) {
    y.event.special[h] = { delegateType: d, bindType: d, handle: function(v) {
      var b, T = v.relatedTarget, A = v.handleObj;
      return T && (T === this || y.contains(this, T)) || (v.type = A.origType, b = A.handler.apply(this, arguments), v.type = d), b;
    } };
  }), y.fn.extend({ on: function(h, d, v, b) {
    return mt(this, h, d, v, b);
  }, one: function(h, d, v, b) {
    return mt(this, h, d, v, b, 1);
  }, off: function(h, d, v) {
    var b, T;
    if (h && h.preventDefault && h.handleObj) return b = h.handleObj, y(h.delegateTarget).off(b.namespace ? b.origType + "." + b.namespace : b.origType, b.selector, b.handler), this;
    if (typeof h == "object") {
      for (T in h) this.off(T, d, h[T]);
      return this;
    }
    return d !== false && typeof d != "function" || (v = d, d = void 0), v === false && (v = yt), this.each(function() {
      y.event.remove(this, h, v, d);
    });
  } });
  var Dt = /<script|<style|<link/i, Qt = /checked\s*(?:[^=]|=\s*.checked.)/i, Ut = /^\s*<!\[CDATA\[|\]\]>\s*$/g;
  function Mt(h, d) {
    return ie(h, "table") && ie(d.nodeType !== 11 ? d : d.firstChild, "tr") && y(h).children("tbody")[0] || h;
  }
  function Yt(h) {
    return h.type = (h.getAttribute("type") !== null) + "/" + h.type, h;
  }
  function Se(h) {
    return (h.type || "").slice(0, 5) === "true/" ? h.type = h.type.slice(5) : h.removeAttribute("type"), h;
  }
  function Xt(h, d) {
    var v, b, T, A, P, R;
    if (d.nodeType === 1) {
      if (et.hasData(h) && (R = et.get(h).events)) for (T in et.remove(d, "handle events"), R) for (v = 0, b = R[T].length; v < b; v++) y.event.add(d, T, R[T][v]);
      Pt.hasData(h) && (A = Pt.access(h), P = y.extend({}, A), Pt.set(d, P));
    }
  }
  function qt(h, d, v, b) {
    d = q(d);
    var T, A, P, R, N, W, Q = 0, nt = h.length, U = nt - 1, lt = d[0], kt = Ot(lt);
    if (kt || 1 < nt && typeof lt == "string" && !bt.checkClone && Qt.test(lt)) return h.each(function(Zt) {
      var Jt = h.eq(Zt);
      kt && (d[0] = lt.call(this, Zt, Jt.html())), qt(Jt, d, v, b);
    });
    if (nt && (A = (T = _t(d, h[0].ownerDocument, false, h, b)).firstChild, T.childNodes.length === 1 && (T = A), A || b)) {
      for (R = (P = y.map($(T, "script"), Yt)).length; Q < nt; Q++) N = T, Q !== U && (N = y.clone(N, true, true), R && y.merge(P, $(N, "script"))), v.call(h[Q], N, Q);
      if (R) for (W = P[P.length - 1].ownerDocument, y.map(P, Se), Q = 0; Q < R; Q++) N = P[Q], O.test(N.type || "") && !et.access(N, "globalEval") && y.contains(W, N) && (N.src && (N.type || "").toLowerCase() !== "module" ? y._evalUrl && !N.noModule && y._evalUrl(N.src, { nonce: N.nonce || N.getAttribute("nonce") }, W) : zt(N.textContent.replace(Ut, ""), N, W));
    }
    return h;
  }
  function ne(h, d, v) {
    for (var b, T = d ? y.filter(d, h) : h, A = 0; (b = T[A]) != null; A++) v || b.nodeType !== 1 || y.cleanData($(b)), b.parentNode && (v && ve(b) && ct($(b, "script")), b.parentNode.removeChild(b));
    return h;
  }
  y.extend({ htmlPrefilter: function(h) {
    return h;
  }, clone: function(h, d, v) {
    var b, T, A, P, R, N, W, Q = h.cloneNode(true), nt = ve(h);
    if (!(bt.noCloneChecked || h.nodeType !== 1 && h.nodeType !== 11 || y.isXMLDoc(h))) for (P = $(Q), b = 0, T = (A = $(h)).length; b < T; b++) R = A[b], N = P[b], (W = N.nodeName.toLowerCase()) === "input" && ue.test(R.type) ? N.checked = R.checked : W !== "input" && W !== "textarea" || (N.defaultValue = R.defaultValue);
    if (d) if (v) for (A = A || $(h), P = P || $(Q), b = 0, T = A.length; b < T; b++) Xt(A[b], P[b]);
    else Xt(h, Q);
    return 0 < (P = $(Q, "script")).length && ct(P, !nt && $(h, "script")), Q;
  }, cleanData: function(h) {
    for (var d, v, b, T = y.event.special, A = 0; (v = h[A]) !== void 0; A++) if (dt(v)) {
      if (d = v[et.expando]) {
        if (d.events) for (b in d.events) T[b] ? y.event.remove(v, b) : y.removeEvent(v, b, d.handle);
        v[et.expando] = void 0;
      }
      v[Pt.expando] && (v[Pt.expando] = void 0);
    }
  } }), y.fn.extend({ detach: function(h) {
    return ne(this, h, true);
  }, remove: function(h) {
    return ne(this, h);
  }, text: function(h) {
    return Z(this, function(d) {
      return d === void 0 ? y.text(this) : this.empty().each(function() {
        this.nodeType !== 1 && this.nodeType !== 11 && this.nodeType !== 9 || (this.textContent = d);
      });
    }, null, h, arguments.length);
  }, append: function() {
    return qt(this, arguments, function(h) {
      this.nodeType !== 1 && this.nodeType !== 11 && this.nodeType !== 9 || Mt(this, h).appendChild(h);
    });
  }, prepend: function() {
    return qt(this, arguments, function(h) {
      if (this.nodeType === 1 || this.nodeType === 11 || this.nodeType === 9) {
        var d = Mt(this, h);
        d.insertBefore(h, d.firstChild);
      }
    });
  }, before: function() {
    return qt(this, arguments, function(h) {
      this.parentNode && this.parentNode.insertBefore(h, this);
    });
  }, after: function() {
    return qt(this, arguments, function(h) {
      this.parentNode && this.parentNode.insertBefore(h, this.nextSibling);
    });
  }, empty: function() {
    for (var h, d = 0; (h = this[d]) != null; d++) h.nodeType === 1 && (y.cleanData($(h, false)), h.textContent = "");
    return this;
  }, clone: function(h, d) {
    return h = h != null && h, d = d ?? h, this.map(function() {
      return y.clone(this, h, d);
    });
  }, html: function(h) {
    return Z(this, function(d) {
      var v = this[0] || {}, b = 0, T = this.length;
      if (d === void 0 && v.nodeType === 1) return v.innerHTML;
      if (typeof d == "string" && !Dt.test(d) && !G[(L.exec(d) || ["", ""])[1].toLowerCase()]) {
        d = y.htmlPrefilter(d);
        try {
          for (; b < T; b++) (v = this[b] || {}).nodeType === 1 && (y.cleanData($(v, false)), v.innerHTML = d);
          v = 0;
        } catch {
        }
      }
      v && this.empty().append(d);
    }, null, h, arguments.length);
  }, replaceWith: function() {
    var h = [];
    return qt(this, arguments, function(d) {
      var v = this.parentNode;
      y.inArray(this, h) < 0 && (y.cleanData($(this)), v && v.replaceChild(d, this));
    }, h);
  } }), y.each({ appendTo: "append", prependTo: "prepend", insertBefore: "before", insertAfter: "after", replaceAll: "replaceWith" }, function(h, d) {
    y.fn[h] = function(v) {
      for (var b, T = [], A = y(v), P = A.length - 1, R = 0; R <= P; R++) b = R === P ? this : this.clone(true), y(A[R])[d](b), Le.apply(T, b.get());
      return this.pushStack(T);
    };
  });
  var Wt = new RegExp("^(" + Vt + ")(?!px)[a-z%]+$", "i"), Rt = /^--/, re = function(h) {
    var d = h.ownerDocument.defaultView;
    return d && d.opener || (d = r), d.getComputedStyle(h);
  }, be = function(h, d, v) {
    var b, T, A = {};
    for (T in d) A[T] = h.style[T], h.style[T] = d[T];
    for (T in b = v.call(h), d) h.style[T] = A[T];
    return b;
  }, he = new RegExp(Ht.join("|"), "i");
  function Te(h, d, v) {
    var b, T, A, P, R = Rt.test(d), N = h.style;
    return (v = v || re(h)) && (P = v.getPropertyValue(d) || v[d], R && P && (P = P.replace(e, "$1") || void 0), P !== "" || ve(h) || (P = y.style(h, d)), !bt.pixelBoxStyles() && Wt.test(P) && he.test(d) && (b = N.width, T = N.minWidth, A = N.maxWidth, N.minWidth = N.maxWidth = N.width = P, P = v.width, N.width = b, N.minWidth = T, N.maxWidth = A)), P !== void 0 ? P + "" : P;
  }
  function Re(h, d) {
    return { get: function() {
      if (!h()) return (this.get = d).apply(this, arguments);
      delete this.get;
    } };
  }
  (function() {
    function h() {
      if (W) {
        N.style.cssText = "position:absolute;left:-11111px;width:60px;margin-top:1px;padding:0;border:0", W.style.cssText = "position:relative;display:block;box-sizing:border-box;overflow:scroll;margin:auto;border:1px;padding:1px;width:60%;top:1%", Oe.appendChild(N).appendChild(W);
        var Q = r.getComputedStyle(W);
        v = Q.top !== "1%", R = d(Q.marginLeft) === 12, W.style.right = "60%", A = d(Q.right) === 36, b = d(Q.width) === 36, W.style.position = "absolute", T = d(W.offsetWidth / 3) === 12, Oe.removeChild(N), W = null;
      }
    }
    function d(Q) {
      return Math.round(parseFloat(Q));
    }
    var v, b, T, A, P, R, N = xt.createElement("div"), W = xt.createElement("div");
    W.style && (W.style.backgroundClip = "content-box", W.cloneNode(true).style.backgroundClip = "", bt.clearCloneStyle = W.style.backgroundClip === "content-box", y.extend(bt, { boxSizingReliable: function() {
      return h(), b;
    }, pixelBoxStyles: function() {
      return h(), A;
    }, pixelPosition: function() {
      return h(), v;
    }, reliableMarginLeft: function() {
      return h(), R;
    }, scrollboxSize: function() {
      return h(), T;
    }, reliableTrDimensions: function() {
      var Q, nt, U, lt;
      return P == null && (Q = xt.createElement("table"), nt = xt.createElement("tr"), U = xt.createElement("div"), Q.style.cssText = "position:absolute;left:-11111px;border-collapse:separate", nt.style.cssText = "box-sizing:content-box;border:1px solid", nt.style.height = "1px", U.style.height = "9px", U.style.display = "block", Oe.appendChild(Q).appendChild(nt).appendChild(U), lt = r.getComputedStyle(nt), P = parseInt(lt.height, 10) + parseInt(lt.borderTopWidth, 10) + parseInt(lt.borderBottomWidth, 10) === nt.offsetHeight, Oe.removeChild(Q)), P;
    } }));
  })();
  var ei = ["Webkit", "Moz", "ms"], ri = xt.createElement("div").style, ui = {};
  function oi(h) {
    var d = y.cssProps[h] || ui[h];
    return d || (h in ri ? h : ui[h] = (function(v) {
      for (var b = v[0].toUpperCase() + v.slice(1), T = ei.length; T--; ) if ((v = ei[T] + b) in ri) return v;
    })(h) || h);
  }
  var We = /^(none|table(?!-c[ea]).+)/, Si = { position: "absolute", visibility: "hidden", display: "block" }, Ti = { letterSpacing: "0", fontWeight: "400" };
  function Fi(h, d, v) {
    var b = pt.exec(d);
    return b ? Math.max(0, b[2] - (v || 0)) + (b[3] || "px") : d;
  }
  function vi(h, d, v, b, T, A) {
    var P = d === "width" ? 1 : 0, R = 0, N = 0, W = 0;
    if (v === (b ? "border" : "content")) return 0;
    for (; P < 4; P += 2) v === "margin" && (W += y.css(h, v + Ht[P], true, T)), b ? (v === "content" && (N -= y.css(h, "padding" + Ht[P], true, T)), v !== "margin" && (N -= y.css(h, "border" + Ht[P] + "Width", true, T))) : (N += y.css(h, "padding" + Ht[P], true, T), v !== "padding" ? N += y.css(h, "border" + Ht[P] + "Width", true, T) : R += y.css(h, "border" + Ht[P] + "Width", true, T));
    return !b && 0 <= A && (N += Math.max(0, Math.ceil(h["offset" + d[0].toUpperCase() + d.slice(1)] - A - N - R - 0.5)) || 0), N + W;
  }
  function ai(h, d, v) {
    var b = re(h), T = (!bt.boxSizingReliable() || v) && y.css(h, "boxSizing", false, b) === "border-box", A = T, P = Te(h, d, b), R = "offset" + d[0].toUpperCase() + d.slice(1);
    if (Wt.test(P)) {
      if (!v) return P;
      P = "auto";
    }
    return (!bt.boxSizingReliable() && T || !bt.reliableTrDimensions() && ie(h, "tr") || P === "auto" || !parseFloat(P) && y.css(h, "display", false, b) === "inline") && h.getClientRects().length && (T = y.css(h, "boxSizing", false, b) === "border-box", (A = R in h) && (P = h[R])), (P = parseFloat(P) || 0) + vi(h, d, v || (T ? "border" : "content"), A, b, P) + "px";
  }
  function Me(h, d, v, b, T) {
    return new Me.prototype.init(h, d, v, b, T);
  }
  y.extend({ cssHooks: { opacity: { get: function(h, d) {
    if (d) {
      var v = Te(h, "opacity");
      return v === "" ? "1" : v;
    }
  } } }, cssNumber: { animationIterationCount: true, aspectRatio: true, borderImageSlice: true, columnCount: true, flexGrow: true, flexShrink: true, fontWeight: true, gridArea: true, gridColumn: true, gridColumnEnd: true, gridColumnStart: true, gridRow: true, gridRowEnd: true, gridRowStart: true, lineHeight: true, opacity: true, order: true, orphans: true, scale: true, widows: true, zIndex: true, zoom: true, fillOpacity: true, floodOpacity: true, stopOpacity: true, strokeMiterlimit: true, strokeOpacity: true }, cssProps: {}, style: function(h, d, v, b) {
    if (h && h.nodeType !== 3 && h.nodeType !== 8 && h.style) {
      var T, A, P, R = st(d), N = Rt.test(d), W = h.style;
      if (N || (d = oi(R)), P = y.cssHooks[d] || y.cssHooks[R], v === void 0) return P && "get" in P && (T = P.get(h, false, b)) !== void 0 ? T : W[d];
      (A = typeof v) == "string" && (T = pt.exec(v)) && T[1] && (v = ye(h, d, T), A = "number"), v != null && v == v && (A !== "number" || N || (v += T && T[3] || (y.cssNumber[R] ? "" : "px")), bt.clearCloneStyle || v !== "" || d.indexOf("background") !== 0 || (W[d] = "inherit"), P && "set" in P && (v = P.set(h, v, b)) === void 0 || (N ? W.setProperty(d, v) : W[d] = v));
    }
  }, css: function(h, d, v, b) {
    var T, A, P, R = st(d);
    return Rt.test(d) || (d = oi(R)), (P = y.cssHooks[d] || y.cssHooks[R]) && "get" in P && (T = P.get(h, true, v)), T === void 0 && (T = Te(h, d, b)), T === "normal" && d in Ti && (T = Ti[d]), v === "" || v ? (A = parseFloat(T), v === true || isFinite(A) ? A || 0 : T) : T;
  } }), y.each(["height", "width"], function(h, d) {
    y.cssHooks[d] = { get: function(v, b, T) {
      if (b) return !We.test(y.css(v, "display")) || v.getClientRects().length && v.getBoundingClientRect().width ? ai(v, d, T) : be(v, Si, function() {
        return ai(v, d, T);
      });
    }, set: function(v, b, T) {
      var A, P = re(v), R = !bt.scrollboxSize() && P.position === "absolute", N = (R || T) && y.css(v, "boxSizing", false, P) === "border-box", W = T ? vi(v, d, T, N, P) : 0;
      return N && R && (W -= Math.ceil(v["offset" + d[0].toUpperCase() + d.slice(1)] - parseFloat(P[d]) - vi(v, d, "border", false, P) - 0.5)), W && (A = pt.exec(b)) && (A[3] || "px") !== "px" && (v.style[d] = b, b = y.css(v, d)), Fi(0, b, W);
    } };
  }), y.cssHooks.marginLeft = Re(bt.reliableMarginLeft, function(h, d) {
    if (d) return (parseFloat(Te(h, "marginLeft")) || h.getBoundingClientRect().left - be(h, { marginLeft: 0 }, function() {
      return h.getBoundingClientRect().left;
    })) + "px";
  }), y.each({ margin: "", padding: "", border: "Width" }, function(h, d) {
    y.cssHooks[h + d] = { expand: function(v) {
      for (var b = 0, T = {}, A = typeof v == "string" ? v.split(" ") : [v]; b < 4; b++) T[h + Ht[b] + d] = A[b] || A[b - 2] || A[0];
      return T;
    } }, h !== "margin" && (y.cssHooks[h + d].set = Fi);
  }), y.fn.extend({ css: function(h, d) {
    return Z(this, function(v, b, T) {
      var A, P, R = {}, N = 0;
      if (Array.isArray(b)) {
        for (A = re(v), P = b.length; N < P; N++) R[b[N]] = y.css(v, b[N], false, A);
        return R;
      }
      return T !== void 0 ? y.style(v, b, T) : y.css(v, b);
    }, h, d, 1 < arguments.length);
  } }), ((y.Tween = Me).prototype = { constructor: Me, init: function(h, d, v, b, T, A) {
    this.elem = h, this.prop = v, this.easing = T || y.easing._default, this.options = d, this.start = this.now = this.cur(), this.end = b, this.unit = A || (y.cssNumber[v] ? "" : "px");
  }, cur: function() {
    var h = Me.propHooks[this.prop];
    return h && h.get ? h.get(this) : Me.propHooks._default.get(this);
  }, run: function(h) {
    var d, v = Me.propHooks[this.prop];
    return this.options.duration ? this.pos = d = y.easing[this.easing](h, this.options.duration * h, 0, 1, this.options.duration) : this.pos = d = h, this.now = (this.end - this.start) * d + this.start, this.options.step && this.options.step.call(this.elem, this.now, this), v && v.set ? v.set(this) : Me.propHooks._default.set(this), this;
  } }).init.prototype = Me.prototype, (Me.propHooks = { _default: { get: function(h) {
    var d;
    return h.elem.nodeType !== 1 || h.elem[h.prop] != null && h.elem.style[h.prop] == null ? h.elem[h.prop] : (d = y.css(h.elem, h.prop, "")) && d !== "auto" ? d : 0;
  }, set: function(h) {
    y.fx.step[h.prop] ? y.fx.step[h.prop](h) : h.elem.nodeType !== 1 || !y.cssHooks[h.prop] && h.elem.style[oi(h.prop)] == null ? h.elem[h.prop] = h.now : y.style(h.elem, h.prop, h.now + h.unit);
  } } }).scrollTop = Me.propHooks.scrollLeft = { set: function(h) {
    h.elem.nodeType && h.elem.parentNode && (h.elem[h.prop] = h.now);
  } }, y.easing = { linear: function(h) {
    return h;
  }, swing: function(h) {
    return 0.5 - Math.cos(h * Math.PI) / 2;
  }, _default: "swing" }, y.fx = Me.prototype.init, y.fx.step = {};
  var ti, Di, li, on, _n = /^(?:toggle|show|hide)$/, nn = /queueHooks$/;
  function an() {
    Di && (xt.hidden === false && r.requestAnimationFrame ? r.requestAnimationFrame(an) : r.setTimeout(an, y.fx.interval), y.fx.tick());
  }
  function vn() {
    return r.setTimeout(function() {
      ti = void 0;
    }), ti = Date.now();
  }
  function zi(h, d) {
    var v, b = 0, T = { height: h };
    for (d = d ? 1 : 0; b < 4; b += 2 - d) T["margin" + (v = Ht[b])] = T["padding" + v] = h;
    return d && (T.opacity = T.width = h), T;
  }
  function yn(h, d, v) {
    for (var b, T = (ci.tweeners[d] || []).concat(ci.tweeners["*"]), A = 0, P = T.length; A < P; A++) if (b = T[A].call(v, d, h)) return b;
  }
  function ci(h, d, v) {
    var b, T, A = 0, P = ci.prefilters.length, R = y.Deferred().always(function() {
      delete N.elem;
    }), N = function() {
      if (T) return false;
      for (var nt = ti || vn(), U = Math.max(0, W.startTime + W.duration - nt), lt = 1 - (U / W.duration || 0), kt = 0, Zt = W.tweens.length; kt < Zt; kt++) W.tweens[kt].run(lt);
      return R.notifyWith(h, [W, lt, U]), lt < 1 && Zt ? U : (Zt || R.notifyWith(h, [W, 1, 0]), R.resolveWith(h, [W]), false);
    }, W = R.promise({ elem: h, props: y.extend({}, d), opts: y.extend(true, { specialEasing: {}, easing: y.easing._default }, v), originalProperties: d, originalOptions: v, startTime: ti || vn(), duration: v.duration, tweens: [], createTween: function(nt, U) {
      var lt = y.Tween(h, W.opts, nt, U, W.opts.specialEasing[nt] || W.opts.easing);
      return W.tweens.push(lt), lt;
    }, stop: function(nt) {
      var U = 0, lt = nt ? W.tweens.length : 0;
      if (T) return this;
      for (T = true; U < lt; U++) W.tweens[U].run(1);
      return nt ? (R.notifyWith(h, [W, 1, 0]), R.resolveWith(h, [W, nt])) : R.rejectWith(h, [W, nt]), this;
    } }), Q = W.props;
    for (!(function(nt, U) {
      var lt, kt, Zt, Jt, Be;
      for (lt in nt) if (Zt = U[kt = st(lt)], Jt = nt[lt], Array.isArray(Jt) && (Zt = Jt[1], Jt = nt[lt] = Jt[0]), lt !== kt && (nt[kt] = Jt, delete nt[lt]), (Be = y.cssHooks[kt]) && "expand" in Be) for (lt in Jt = Be.expand(Jt), delete nt[kt], Jt) lt in nt || (nt[lt] = Jt[lt], U[lt] = Zt);
      else U[kt] = Zt;
    })(Q, W.opts.specialEasing); A < P; A++) if (b = ci.prefilters[A].call(W, h, Q, W.opts)) return Ot(b.stop) && (y._queueHooks(W.elem, W.opts.queue).stop = b.stop.bind(b)), b;
    return y.map(Q, yn, W), Ot(W.opts.start) && W.opts.start.call(h, W), W.progress(W.opts.progress).done(W.opts.done, W.opts.complete).fail(W.opts.fail).always(W.opts.always), y.fx.timer(y.extend(N, { elem: h, anim: W, queue: W.opts.queue })), W;
  }
  y.Animation = y.extend(ci, { tweeners: { "*": [function(h, d) {
    var v = this.createTween(h, d);
    return ye(v.elem, h, pt.exec(d), v), v;
  }] }, tweener: function(h, d) {
    Ot(h) ? (d = h, h = ["*"]) : h = h.match(S);
    for (var v, b = 0, T = h.length; b < T; b++) v = h[b], ci.tweeners[v] = ci.tweeners[v] || [], ci.tweeners[v].unshift(d);
  }, prefilters: [function(h, d, v) {
    var b, T, A, P, R, N, W, Q, nt = "width" in d || "height" in d, U = this, lt = {}, kt = h.style, Zt = h.nodeType && ae(h), Jt = et.get(h, "fxshow");
    for (b in v.queue || ((P = y._queueHooks(h, "fx")).unqueued == null && (P.unqueued = 0, R = P.empty.fire, P.empty.fire = function() {
      P.unqueued || R();
    }), P.unqueued++, U.always(function() {
      U.always(function() {
        P.unqueued--, y.queue(h, "fx").length || P.empty.fire();
      });
    })), d) if (T = d[b], _n.test(T)) {
      if (delete d[b], A = A || T === "toggle", T === (Zt ? "hide" : "show")) {
        if (T !== "show" || !Jt || Jt[b] === void 0) continue;
        Zt = true;
      }
      lt[b] = Jt && Jt[b] || y.style(h, b);
    }
    if ((N = !y.isEmptyObject(d)) || !y.isEmptyObject(lt)) for (b in nt && h.nodeType === 1 && (v.overflow = [kt.overflow, kt.overflowX, kt.overflowY], (W = Jt && Jt.display) == null && (W = et.get(h, "display")), (Q = y.css(h, "display")) === "none" && (W ? Q = W : (le([h], true), W = h.style.display || W, Q = y.css(h, "display"), le([h]))), (Q === "inline" || Q === "inline-block" && W != null) && y.css(h, "float") === "none" && (N || (U.done(function() {
      kt.display = W;
    }), W == null && (Q = kt.display, W = Q === "none" ? "" : Q)), kt.display = "inline-block")), v.overflow && (kt.overflow = "hidden", U.always(function() {
      kt.overflow = v.overflow[0], kt.overflowX = v.overflow[1], kt.overflowY = v.overflow[2];
    })), N = false, lt) N || (Jt ? "hidden" in Jt && (Zt = Jt.hidden) : Jt = et.access(h, "fxshow", { display: W }), A && (Jt.hidden = !Zt), Zt && le([h], true), U.done(function() {
      for (b in Zt || le([h]), et.remove(h, "fxshow"), lt) y.style(h, b, lt[b]);
    })), N = yn(Zt ? Jt[b] : 0, b, U), b in Jt || (Jt[b] = N.start, Zt && (N.end = N.start, N.start = 0));
  }], prefilter: function(h, d) {
    d ? ci.prefilters.unshift(h) : ci.prefilters.push(h);
  } }), y.speed = function(h, d, v) {
    var b = h && typeof h == "object" ? y.extend({}, h) : { complete: v || !v && d || Ot(h) && h, duration: h, easing: v && d || d && !Ot(d) && d };
    return y.fx.off ? b.duration = 0 : typeof b.duration != "number" && (b.duration in y.fx.speeds ? b.duration = y.fx.speeds[b.duration] : b.duration = y.fx.speeds._default), b.queue != null && b.queue !== true || (b.queue = "fx"), b.old = b.complete, b.complete = function() {
      Ot(b.old) && b.old.call(this), b.queue && y.dequeue(this, b.queue);
    }, b;
  }, y.fn.extend({ fadeTo: function(h, d, v, b) {
    return this.filter(ae).css("opacity", 0).show().end().animate({ opacity: d }, h, v, b);
  }, animate: function(h, d, v, b) {
    var T = y.isEmptyObject(h), A = y.speed(d, v, b), P = function() {
      var R = ci(this, y.extend({}, h), A);
      (T || et.get(this, "finish")) && R.stop(true);
    };
    return P.finish = P, T || A.queue === false ? this.each(P) : this.queue(A.queue, P);
  }, stop: function(h, d, v) {
    var b = function(T) {
      var A = T.stop;
      delete T.stop, A(v);
    };
    return typeof h != "string" && (v = d, d = h, h = void 0), d && this.queue(h || "fx", []), this.each(function() {
      var T = true, A = h != null && h + "queueHooks", P = y.timers, R = et.get(this);
      if (A) R[A] && R[A].stop && b(R[A]);
      else for (A in R) R[A] && R[A].stop && nn.test(A) && b(R[A]);
      for (A = P.length; A--; ) P[A].elem !== this || h != null && P[A].queue !== h || (P[A].anim.stop(v), T = false, P.splice(A, 1));
      !T && v || y.dequeue(this, h);
    });
  }, finish: function(h) {
    return h !== false && (h = h || "fx"), this.each(function() {
      var d, v = et.get(this), b = v[h + "queue"], T = v[h + "queueHooks"], A = y.timers, P = b ? b.length : 0;
      for (v.finish = true, y.queue(this, h, []), T && T.stop && T.stop.call(this, true), d = A.length; d--; ) A[d].elem === this && A[d].queue === h && (A[d].anim.stop(true), A.splice(d, 1));
      for (d = 0; d < P; d++) b[d] && b[d].finish && b[d].finish.call(this);
      delete v.finish;
    });
  } }), y.each(["toggle", "show", "hide"], function(h, d) {
    var v = y.fn[d];
    y.fn[d] = function(b, T, A) {
      return b == null || typeof b == "boolean" ? v.apply(this, arguments) : this.animate(zi(d, true), b, T, A);
    };
  }), y.each({ slideDown: zi("show"), slideUp: zi("hide"), slideToggle: zi("toggle"), fadeIn: { opacity: "show" }, fadeOut: { opacity: "hide" }, fadeToggle: { opacity: "toggle" } }, function(h, d) {
    y.fn[h] = function(v, b, T) {
      return this.animate(d, v, b, T);
    };
  }), y.timers = [], y.fx.tick = function() {
    var h, d = 0, v = y.timers;
    for (ti = Date.now(); d < v.length; d++) (h = v[d])() || v[d] !== h || v.splice(d--, 1);
    v.length || y.fx.stop(), ti = void 0;
  }, y.fx.timer = function(h) {
    y.timers.push(h), y.fx.start();
  }, y.fx.interval = 13, y.fx.start = function() {
    Di || (Di = true, an());
  }, y.fx.stop = function() {
    Di = null;
  }, y.fx.speeds = { slow: 600, fast: 200, _default: 400 }, y.fn.delay = function(h, d) {
    return h = y.fx && y.fx.speeds[h] || h, d = d || "fx", this.queue(d, function(v, b) {
      var T = r.setTimeout(v, h);
      b.stop = function() {
        r.clearTimeout(T);
      };
    });
  }, li = xt.createElement("input"), on = xt.createElement("select").appendChild(xt.createElement("option")), li.type = "checkbox", bt.checkOn = li.value !== "", bt.optSelected = on.selected, (li = xt.createElement("input")).value = "t", li.type = "radio", bt.radioValue = li.value === "t";
  var hi, Ei = y.expr.attrHandle;
  y.fn.extend({ attr: function(h, d) {
    return Z(this, y.attr, h, d, 1 < arguments.length);
  }, removeAttr: function(h) {
    return this.each(function() {
      y.removeAttr(this, h);
    });
  } }), y.extend({ attr: function(h, d, v) {
    var b, T, A = h.nodeType;
    if (A !== 3 && A !== 8 && A !== 2) return typeof h.getAttribute > "u" ? y.prop(h, d, v) : (A === 1 && y.isXMLDoc(h) || (T = y.attrHooks[d.toLowerCase()] || (y.expr.match.bool.test(d) ? hi : void 0)), v !== void 0 ? v === null ? void y.removeAttr(h, d) : T && "set" in T && (b = T.set(h, v, d)) !== void 0 ? b : (h.setAttribute(d, v + ""), v) : T && "get" in T && (b = T.get(h, d)) !== null ? b : (b = y.find.attr(h, d)) == null ? void 0 : b);
  }, attrHooks: { type: { set: function(h, d) {
    if (!bt.radioValue && d === "radio" && ie(h, "input")) {
      var v = h.value;
      return h.setAttribute("type", d), v && (h.value = v), d;
    }
  } } }, removeAttr: function(h, d) {
    var v, b = 0, T = d && d.match(S);
    if (T && h.nodeType === 1) for (; v = T[b++]; ) h.removeAttribute(v);
  } }), hi = { set: function(h, d, v) {
    return d === false ? y.removeAttr(h, v) : h.setAttribute(v, v), v;
  } }, y.each(y.expr.match.bool.source.match(/\w+/g), function(h, d) {
    var v = Ei[d] || y.find.attr;
    Ei[d] = function(b, T, A) {
      var P, R, N = T.toLowerCase();
      return A || (R = Ei[N], Ei[N] = P, P = v(b, T, A) != null ? N : null, Ei[N] = R), P;
    };
  });
  var ln = /^(?:input|select|textarea|button)$/i, bn = /^(?:a|area)$/i;
  function Li(h) {
    return (h.match(S) || []).join(" ");
  }
  function ni(h) {
    return h.getAttribute && h.getAttribute("class") || "";
  }
  function Ii(h) {
    return Array.isArray(h) ? h : typeof h == "string" && h.match(S) || [];
  }
  y.fn.extend({ prop: function(h, d) {
    return Z(this, y.prop, h, d, 1 < arguments.length);
  }, removeProp: function(h) {
    return this.each(function() {
      delete this[y.propFix[h] || h];
    });
  } }), y.extend({ prop: function(h, d, v) {
    var b, T, A = h.nodeType;
    if (A !== 3 && A !== 8 && A !== 2) return A === 1 && y.isXMLDoc(h) || (d = y.propFix[d] || d, T = y.propHooks[d]), v !== void 0 ? T && "set" in T && (b = T.set(h, v, d)) !== void 0 ? b : h[d] = v : T && "get" in T && (b = T.get(h, d)) !== null ? b : h[d];
  }, propHooks: { tabIndex: { get: function(h) {
    var d = y.find.attr(h, "tabindex");
    return d ? parseInt(d, 10) : ln.test(h.nodeName) || bn.test(h.nodeName) && h.href ? 0 : -1;
  } } }, propFix: { for: "htmlFor", class: "className" } }), bt.optSelected || (y.propHooks.selected = { get: function(h) {
    var d = h.parentNode;
    return d && d.parentNode && d.parentNode.selectedIndex, null;
  }, set: function(h) {
    var d = h.parentNode;
    d && (d.selectedIndex, d.parentNode && d.parentNode.selectedIndex);
  } }), y.each(["tabIndex", "readOnly", "maxLength", "cellSpacing", "cellPadding", "rowSpan", "colSpan", "useMap", "frameBorder", "contentEditable"], function() {
    y.propFix[this.toLowerCase()] = this;
  }), y.fn.extend({ addClass: function(h) {
    var d, v, b, T, A, P;
    return Ot(h) ? this.each(function(R) {
      y(this).addClass(h.call(this, R, ni(this)));
    }) : (d = Ii(h)).length ? this.each(function() {
      if (b = ni(this), v = this.nodeType === 1 && " " + Li(b) + " ") {
        for (A = 0; A < d.length; A++) T = d[A], v.indexOf(" " + T + " ") < 0 && (v += T + " ");
        P = Li(v), b !== P && this.setAttribute("class", P);
      }
    }) : this;
  }, removeClass: function(h) {
    var d, v, b, T, A, P;
    return Ot(h) ? this.each(function(R) {
      y(this).removeClass(h.call(this, R, ni(this)));
    }) : arguments.length ? (d = Ii(h)).length ? this.each(function() {
      if (b = ni(this), v = this.nodeType === 1 && " " + Li(b) + " ") {
        for (A = 0; A < d.length; A++) for (T = d[A]; -1 < v.indexOf(" " + T + " "); ) v = v.replace(" " + T + " ", " ");
        P = Li(v), b !== P && this.setAttribute("class", P);
      }
    }) : this : this.attr("class", "");
  }, toggleClass: function(h, d) {
    var v, b, T, A, P = typeof h, R = P === "string" || Array.isArray(h);
    return Ot(h) ? this.each(function(N) {
      y(this).toggleClass(h.call(this, N, ni(this), d), d);
    }) : typeof d == "boolean" && R ? d ? this.addClass(h) : this.removeClass(h) : (v = Ii(h), this.each(function() {
      if (R) for (A = y(this), T = 0; T < v.length; T++) b = v[T], A.hasClass(b) ? A.removeClass(b) : A.addClass(b);
      else h !== void 0 && P !== "boolean" || ((b = ni(this)) && et.set(this, "__className__", b), this.setAttribute && this.setAttribute("class", b || h === false ? "" : et.get(this, "__className__") || ""));
    }));
  }, hasClass: function(h) {
    var d, v, b = 0;
    for (d = " " + h + " "; v = this[b++]; ) if (v.nodeType === 1 && -1 < (" " + Li(ni(v)) + " ").indexOf(d)) return true;
    return false;
  } });
  var qi = /\r/g;
  y.fn.extend({ val: function(h) {
    var d, v, b, T = this[0];
    return arguments.length ? (b = Ot(h), this.each(function(A) {
      var P;
      this.nodeType === 1 && ((P = b ? h.call(this, A, y(this).val()) : h) == null ? P = "" : typeof P == "number" ? P += "" : Array.isArray(P) && (P = y.map(P, function(R) {
        return R == null ? "" : R + "";
      })), (d = y.valHooks[this.type] || y.valHooks[this.nodeName.toLowerCase()]) && "set" in d && d.set(this, P, "value") !== void 0 || (this.value = P));
    })) : T ? (d = y.valHooks[T.type] || y.valHooks[T.nodeName.toLowerCase()]) && "get" in d && (v = d.get(T, "value")) !== void 0 ? v : typeof (v = T.value) == "string" ? v.replace(qi, "") : v ?? "" : void 0;
  } }), y.extend({ valHooks: { option: { get: function(h) {
    var d = y.find.attr(h, "value");
    return d ?? Li(y.text(h));
  } }, select: { get: function(h) {
    var d, v, b, T = h.options, A = h.selectedIndex, P = h.type === "select-one", R = P ? null : [], N = P ? A + 1 : T.length;
    for (b = A < 0 ? N : P ? A : 0; b < N; b++) if (((v = T[b]).selected || b === A) && !v.disabled && (!v.parentNode.disabled || !ie(v.parentNode, "optgroup"))) {
      if (d = y(v).val(), P) return d;
      R.push(d);
    }
    return R;
  }, set: function(h, d) {
    for (var v, b, T = h.options, A = y.makeArray(d), P = T.length; P--; ) ((b = T[P]).selected = -1 < y.inArray(y.valHooks.option.get(b), A)) && (v = true);
    return v || (h.selectedIndex = -1), A;
  } } } }), y.each(["radio", "checkbox"], function() {
    y.valHooks[this] = { set: function(h, d) {
      if (Array.isArray(d)) return h.checked = -1 < y.inArray(y(h).val(), d);
    } }, bt.checkOn || (y.valHooks[this].get = function(h) {
      return h.getAttribute("value") === null ? "on" : h.value;
    });
  });
  var Gi = r.location, sn = { guid: Date.now() }, Ui = /\?/;
  y.parseXML = function(h) {
    var d, v;
    if (!h || typeof h != "string") return null;
    try {
      d = new r.DOMParser().parseFromString(h, "text/xml");
    } catch {
    }
    return v = d && d.getElementsByTagName("parsererror")[0], d && !v || y.error("Invalid XML: " + (v ? y.map(v.childNodes, function(b) {
      return b.textContent;
    }).join(`
`) : h)), d;
  };
  var cn = /^(?:focusinfocus|focusoutblur)$/, hn = function(h) {
    h.stopPropagation();
  };
  y.extend(y.event, { trigger: function(h, d, v, b) {
    var T, A, P, R, N, W, Q, nt, U = [v || xt], lt = De.call(h, "type") ? h.type : h, kt = De.call(h, "namespace") ? h.namespace.split(".") : [];
    if (A = nt = P = v = v || xt, v.nodeType !== 3 && v.nodeType !== 8 && !cn.test(lt + y.event.triggered) && (-1 < lt.indexOf(".") && (lt = (kt = lt.split(".")).shift(), kt.sort()), N = lt.indexOf(":") < 0 && "on" + lt, (h = h[y.expando] ? h : new y.Event(lt, typeof h == "object" && h)).isTrigger = b ? 2 : 3, h.namespace = kt.join("."), h.rnamespace = h.namespace ? new RegExp("(^|\\.)" + kt.join("\\.(?:.*\\.|)") + "(\\.|$)") : null, h.result = void 0, h.target || (h.target = v), d = d == null ? [h] : y.makeArray(d, [h]), Q = y.event.special[lt] || {}, b || !Q.trigger || Q.trigger.apply(v, d) !== false)) {
      if (!b && !Q.noBubble && !Ft(v)) {
        for (R = Q.delegateType || lt, cn.test(R + lt) || (A = A.parentNode); A; A = A.parentNode) U.push(A), P = A;
        P === (v.ownerDocument || xt) && U.push(P.defaultView || P.parentWindow || r);
      }
      for (T = 0; (A = U[T++]) && !h.isPropagationStopped(); ) nt = A, h.type = 1 < T ? R : Q.bindType || lt, (W = (et.get(A, "events") || /* @__PURE__ */ Object.create(null))[h.type] && et.get(A, "handle")) && W.apply(A, d), (W = N && A[N]) && W.apply && dt(A) && (h.result = W.apply(A, d), h.result === false && h.preventDefault());
      return h.type = lt, b || h.isDefaultPrevented() || Q._default && Q._default.apply(U.pop(), d) !== false || !dt(v) || N && Ot(v[lt]) && !Ft(v) && ((P = v[N]) && (v[N] = null), y.event.triggered = lt, h.isPropagationStopped() && nt.addEventListener(lt, hn), v[lt](), h.isPropagationStopped() && nt.removeEventListener(lt, hn), y.event.triggered = void 0, P && (v[N] = P)), h.result;
    }
  }, simulate: function(h, d, v) {
    var b = y.extend(new y.Event(), v, { type: h, isSimulated: true });
    y.event.trigger(b, null, d);
  } }), y.fn.extend({ trigger: function(h, d) {
    return this.each(function() {
      y.event.trigger(h, d, this);
    });
  }, triggerHandler: function(h, d) {
    var v = this[0];
    if (v) return y.event.trigger(h, d, v, true);
  } });
  var un = /\[\]$/, dn = /\r?\n/g, xn = /^(?:submit|button|image|reset|file)$/i, ji = /^(?:input|select|textarea|keygen)/i;
  function $i(h, d, v, b) {
    var T;
    if (Array.isArray(d)) y.each(d, function(A, P) {
      v || un.test(h) ? b(h, P) : $i(h + "[" + (typeof P == "object" && P != null ? A : "") + "]", P, v, b);
    });
    else if (v || jt(d) !== "object") b(h, d);
    else for (T in d) $i(h + "[" + T + "]", d[T], v, b);
  }
  y.param = function(h, d) {
    var v, b = [], T = function(A, P) {
      var R = Ot(P) ? P() : P;
      b[b.length] = encodeURIComponent(A) + "=" + encodeURIComponent(R ?? "");
    };
    if (h == null) return "";
    if (Array.isArray(h) || h.jquery && !y.isPlainObject(h)) y.each(h, function() {
      T(this.name, this.value);
    });
    else for (v in h) $i(v, h[v], d, T);
    return b.join("&");
  }, y.fn.extend({ serialize: function() {
    return y.param(this.serializeArray());
  }, serializeArray: function() {
    return this.map(function() {
      var h = y.prop(this, "elements");
      return h ? y.makeArray(h) : this;
    }).filter(function() {
      var h = this.type;
      return this.name && !y(this).is(":disabled") && ji.test(this.nodeName) && !xn.test(h) && (this.checked || !ue.test(h));
    }).map(function(h, d) {
      var v = y(this).val();
      return v == null ? null : Array.isArray(v) ? y.map(v, function(b) {
        return { name: d.name, value: b.replace(dn, `\r
`) };
      }) : { name: d.name, value: v.replace(dn, `\r
`) };
    }).get();
  } });
  var kn = /%20/g, fi = /#.*$/, ts = /([?&])_=[^&]*/, es = /^(.*?):[ \t]*([^\r\n]*)$/gm, Rn = /^(?:GET|HEAD)$/, Vn = /^\/\//, Hn = {}, Pn = {}, Fn = "*/".concat("*"), Dn = xt.createElement("a");
  function zn(h) {
    return function(d, v) {
      typeof d != "string" && (v = d, d = "*");
      var b, T = 0, A = d.toLowerCase().match(S) || [];
      if (Ot(v)) for (; b = A[T++]; ) b[0] === "+" ? (b = b.slice(1) || "*", (h[b] = h[b] || []).unshift(v)) : (h[b] = h[b] || []).push(v);
    };
  }
  function Gn(h, d, v, b) {
    var T = {}, A = h === Pn;
    function P(R) {
      var N;
      return T[R] = true, y.each(h[R] || [], function(W, Q) {
        var nt = Q(d, v, b);
        return typeof nt != "string" || A || T[nt] ? A ? !(N = nt) : void 0 : (d.dataTypes.unshift(nt), P(nt), false);
      }), N;
    }
    return P(d.dataTypes[0]) || !T["*"] && P("*");
  }
  function wn(h, d) {
    var v, b, T = y.ajaxSettings.flatOptions || {};
    for (v in d) d[v] !== void 0 && ((T[v] ? h : b || (b = {}))[v] = d[v]);
    return b && y.extend(true, h, b), h;
  }
  Dn.href = Gi.href, y.extend({ active: 0, lastModified: {}, etag: {}, ajaxSettings: { url: Gi.href, type: "GET", isLocal: /^(?:about|app|app-storage|.+-extension|file|res|widget):$/.test(Gi.protocol), global: true, processData: true, async: true, contentType: "application/x-www-form-urlencoded; charset=UTF-8", accepts: { "*": Fn, text: "text/plain", html: "text/html", xml: "application/xml, text/xml", json: "application/json, text/javascript" }, contents: { xml: /\bxml\b/, html: /\bhtml/, json: /\bjson\b/ }, responseFields: { xml: "responseXML", text: "responseText", json: "responseJSON" }, converters: { "* text": String, "text html": true, "text json": JSON.parse, "text xml": y.parseXML }, flatOptions: { url: true, context: true } }, ajaxSetup: function(h, d) {
    return d ? wn(wn(h, y.ajaxSettings), d) : wn(y.ajaxSettings, h);
  }, ajaxPrefilter: zn(Hn), ajaxTransport: zn(Pn), ajax: function(h, d) {
    typeof h == "object" && (d = h, h = void 0), d = d || {};
    var v, b, T, A, P, R, N, W, Q, nt, U = y.ajaxSetup({}, d), lt = U.context || U, kt = U.context && (lt.nodeType || lt.jquery) ? y(lt) : y.event, Zt = y.Deferred(), Jt = y.Callbacks("once memory"), Be = U.statusCode || {}, Ze = {}, Ci = {}, Ai = "canceled", fe = { readyState: 0, getResponseHeader: function(xe) {
      var ze;
      if (N) {
        if (!A) for (A = {}; ze = es.exec(T); ) A[ze[1].toLowerCase() + " "] = (A[ze[1].toLowerCase() + " "] || []).concat(ze[2]);
        ze = A[xe.toLowerCase() + " "];
      }
      return ze == null ? null : ze.join(", ");
    }, getAllResponseHeaders: function() {
      return N ? T : null;
    }, setRequestHeader: function(xe, ze) {
      return N == null && (xe = Ci[xe.toLowerCase()] = Ci[xe.toLowerCase()] || xe, Ze[xe] = ze), this;
    }, overrideMimeType: function(xe) {
      return N == null && (U.mimeType = xe), this;
    }, statusCode: function(xe) {
      var ze;
      if (xe) if (N) fe.always(xe[fe.status]);
      else for (ze in xe) Be[ze] = [Be[ze], xe[ze]];
      return this;
    }, abort: function(xe) {
      var ze = xe || Ai;
      return v && v.abort(ze), Qi(0, ze), this;
    } };
    if (Zt.promise(fe), U.url = ((h || U.url || Gi.href) + "").replace(Vn, Gi.protocol + "//"), U.type = d.method || d.type || U.method || U.type, U.dataTypes = (U.dataType || "*").toLowerCase().match(S) || [""], U.crossDomain == null) {
      R = xt.createElement("a");
      try {
        R.href = U.url, R.href = R.href, U.crossDomain = Dn.protocol + "//" + Dn.host != R.protocol + "//" + R.host;
      } catch {
        U.crossDomain = true;
      }
    }
    if (U.data && U.processData && typeof U.data != "string" && (U.data = y.param(U.data, U.traditional)), Gn(Hn, U, d, fe), N) return fe;
    for (Q in (W = y.event && U.global) && y.active++ == 0 && y.event.trigger("ajaxStart"), U.type = U.type.toUpperCase(), U.hasContent = !Rn.test(U.type), b = U.url.replace(fi, ""), U.hasContent ? U.data && U.processData && (U.contentType || "").indexOf("application/x-www-form-urlencoded") === 0 && (U.data = U.data.replace(kn, "+")) : (nt = U.url.slice(b.length), U.data && (U.processData || typeof U.data == "string") && (b += (Ui.test(b) ? "&" : "?") + U.data, delete U.data), U.cache === false && (b = b.replace(ts, "$1"), nt = (Ui.test(b) ? "&" : "?") + "_=" + sn.guid++ + nt), U.url = b + nt), U.ifModified && (y.lastModified[b] && fe.setRequestHeader("If-Modified-Since", y.lastModified[b]), y.etag[b] && fe.setRequestHeader("If-None-Match", y.etag[b])), (U.data && U.hasContent && U.contentType !== false || d.contentType) && fe.setRequestHeader("Content-Type", U.contentType), fe.setRequestHeader("Accept", U.dataTypes[0] && U.accepts[U.dataTypes[0]] ? U.accepts[U.dataTypes[0]] + (U.dataTypes[0] !== "*" ? ", " + Fn + "; q=0.01" : "") : U.accepts["*"]), U.headers) fe.setRequestHeader(Q, U.headers[Q]);
    if (U.beforeSend && (U.beforeSend.call(lt, fe, U) === false || N)) return fe.abort();
    if (Ai = "abort", Jt.add(U.complete), fe.done(U.success), fe.fail(U.error), v = Gn(Pn, U, d, fe)) {
      if (fe.readyState = 1, W && kt.trigger("ajaxSend", [fe, U]), N) return fe;
      U.async && 0 < U.timeout && (P = r.setTimeout(function() {
        fe.abort("timeout");
      }, U.timeout));
      try {
        N = false, v.send(Ze, Qi);
      } catch (xe) {
        if (N) throw xe;
        Qi(-1, xe);
      }
    } else Qi(-1, "No Transport");
    function Qi(xe, ze, Wi, En) {
      var yi, rn, di, ki, Bi, gi = ze;
      N || (N = true, P && r.clearTimeout(P), v = void 0, T = En || "", fe.readyState = 0 < xe ? 4 : 0, yi = 200 <= xe && xe < 300 || xe === 304, Wi && (ki = (function(Je, Ke, Ye) {
        for (var Yi, si, Bt, Xe, Ge = Je.contents, Ve = Je.dataTypes; Ve[0] === "*"; ) Ve.shift(), Yi === void 0 && (Yi = Je.mimeType || Ke.getResponseHeader("Content-Type"));
        if (Yi) {
          for (si in Ge) if (Ge[si] && Ge[si].test(Yi)) {
            Ve.unshift(si);
            break;
          }
        }
        if (Ve[0] in Ye) Bt = Ve[0];
        else {
          for (si in Ye) {
            if (!Ve[0] || Je.converters[si + " " + Ve[0]]) {
              Bt = si;
              break;
            }
            Xe || (Xe = si);
          }
          Bt = Bt || Xe;
        }
        if (Bt) return Bt !== Ve[0] && Ve.unshift(Bt), Ye[Bt];
      })(U, fe, Wi)), !yi && -1 < y.inArray("script", U.dataTypes) && y.inArray("json", U.dataTypes) < 0 && (U.converters["text script"] = function() {
      }), ki = (function(Je, Ke, Ye, Yi) {
        var si, Bt, Xe, Ge, Ve, Pi = {}, Zi = Je.dataTypes.slice();
        if (Zi[1]) for (Xe in Je.converters) Pi[Xe.toLowerCase()] = Je.converters[Xe];
        for (Bt = Zi.shift(); Bt; ) if (Je.responseFields[Bt] && (Ye[Je.responseFields[Bt]] = Ke), !Ve && Yi && Je.dataFilter && (Ke = Je.dataFilter(Ke, Je.dataType)), Ve = Bt, Bt = Zi.shift()) {
          if (Bt === "*") Bt = Ve;
          else if (Ve !== "*" && Ve !== Bt) {
            if (!(Xe = Pi[Ve + " " + Bt] || Pi["* " + Bt])) {
              for (si in Pi) if ((Ge = si.split(" "))[1] === Bt && (Xe = Pi[Ve + " " + Ge[0]] || Pi["* " + Ge[0]])) {
                Xe === true ? Xe = Pi[si] : Pi[si] !== true && (Bt = Ge[0], Zi.unshift(Ge[1]));
                break;
              }
            }
            if (Xe !== true) if (Xe && Je.throws) Ke = Xe(Ke);
            else try {
              Ke = Xe(Ke);
            } catch (Sn) {
              return { state: "parsererror", error: Xe ? Sn : "No conversion from " + Ve + " to " + Bt };
            }
          }
        }
        return { state: "success", data: Ke };
      })(U, ki, fe, yi), yi ? (U.ifModified && ((Bi = fe.getResponseHeader("Last-Modified")) && (y.lastModified[b] = Bi), (Bi = fe.getResponseHeader("etag")) && (y.etag[b] = Bi)), xe === 204 || U.type === "HEAD" ? gi = "nocontent" : xe === 304 ? gi = "notmodified" : (gi = ki.state, rn = ki.data, yi = !(di = ki.error))) : (di = gi, !xe && gi || (gi = "error", xe < 0 && (xe = 0))), fe.status = xe, fe.statusText = (ze || gi) + "", yi ? Zt.resolveWith(lt, [rn, gi, fe]) : Zt.rejectWith(lt, [fe, gi, di]), fe.statusCode(Be), Be = void 0, W && kt.trigger(yi ? "ajaxSuccess" : "ajaxError", [fe, U, yi ? rn : di]), Jt.fireWith(lt, [fe, gi]), W && (kt.trigger("ajaxComplete", [fe, U]), --y.active || y.event.trigger("ajaxStop")));
    }
    return fe;
  }, getJSON: function(h, d, v) {
    return y.get(h, d, v, "json");
  }, getScript: function(h, d) {
    return y.get(h, void 0, d, "script");
  } }), y.each(["get", "post"], function(h, d) {
    y[d] = function(v, b, T, A) {
      return Ot(b) && (A = A || T, T = b, b = void 0), y.ajax(y.extend({ url: v, type: d, dataType: A, data: b, success: T }, y.isPlainObject(v) && v));
    };
  }), y.ajaxPrefilter(function(h) {
    var d;
    for (d in h.headers) d.toLowerCase() === "content-type" && (h.contentType = h.headers[d] || "");
  }), y._evalUrl = function(h, d, v) {
    return y.ajax({ url: h, type: "GET", dataType: "script", cache: true, async: false, global: false, converters: { "text script": function() {
    } }, dataFilter: function(b) {
      y.globalEval(b, d, v);
    } });
  }, y.fn.extend({ wrapAll: function(h) {
    var d;
    return this[0] && (Ot(h) && (h = h.call(this[0])), d = y(h, this[0].ownerDocument).eq(0).clone(true), this[0].parentNode && d.insertBefore(this[0]), d.map(function() {
      for (var v = this; v.firstElementChild; ) v = v.firstElementChild;
      return v;
    }).append(this)), this;
  }, wrapInner: function(h) {
    return Ot(h) ? this.each(function(d) {
      y(this).wrapInner(h.call(this, d));
    }) : this.each(function() {
      var d = y(this), v = d.contents();
      v.length ? v.wrapAll(h) : d.append(h);
    });
  }, wrap: function(h) {
    var d = Ot(h);
    return this.each(function(v) {
      y(this).wrapAll(d ? h.call(this, v) : h);
    });
  }, unwrap: function(h) {
    return this.parent(h).not("body").each(function() {
      y(this).replaceWith(this.childNodes);
    }), this;
  } }), y.expr.pseudos.hidden = function(h) {
    return !y.expr.pseudos.visible(h);
  }, y.expr.pseudos.visible = function(h) {
    return !!(h.offsetWidth || h.offsetHeight || h.getClientRects().length);
  }, y.ajaxSettings.xhr = function() {
    try {
      return new r.XMLHttpRequest();
    } catch {
    }
  };
  var jn = { 0: 200, 1223: 204 }, Ki = y.ajaxSettings.xhr();
  bt.cors = !!Ki && "withCredentials" in Ki, bt.ajax = Ki = !!Ki, y.ajaxTransport(function(h) {
    var d, v;
    if (bt.cors || Ki && !h.crossDomain) return { send: function(b, T) {
      var A, P = h.xhr();
      if (P.open(h.type, h.url, h.async, h.username, h.password), h.xhrFields) for (A in h.xhrFields) P[A] = h.xhrFields[A];
      for (A in h.mimeType && P.overrideMimeType && P.overrideMimeType(h.mimeType), h.crossDomain || b["X-Requested-With"] || (b["X-Requested-With"] = "XMLHttpRequest"), b) P.setRequestHeader(A, b[A]);
      d = function(R) {
        return function() {
          d && (d = v = P.onload = P.onerror = P.onabort = P.ontimeout = P.onreadystatechange = null, R === "abort" ? P.abort() : R === "error" ? typeof P.status != "number" ? T(0, "error") : T(P.status, P.statusText) : T(jn[P.status] || P.status, P.statusText, (P.responseType || "text") !== "text" || typeof P.responseText != "string" ? { binary: P.response } : { text: P.responseText }, P.getAllResponseHeaders()));
        };
      }, P.onload = d(), v = P.onerror = P.ontimeout = d("error"), P.onabort !== void 0 ? P.onabort = v : P.onreadystatechange = function() {
        P.readyState === 4 && r.setTimeout(function() {
          d && v();
        });
      }, d = d("abort");
      try {
        P.send(h.hasContent && h.data || null);
      } catch (R) {
        if (d) throw R;
      }
    }, abort: function() {
      d && d();
    } };
  }), y.ajaxPrefilter(function(h) {
    h.crossDomain && (h.contents.script = false);
  }), y.ajaxSetup({ accepts: { script: "text/javascript, application/javascript, application/ecmascript, application/x-ecmascript" }, contents: { script: /\b(?:java|ecma)script\b/ }, converters: { "text script": function(h) {
    return y.globalEval(h), h;
  } } }), y.ajaxPrefilter("script", function(h) {
    h.cache === void 0 && (h.cache = false), h.crossDomain && (h.type = "GET");
  }), y.ajaxTransport("script", function(h) {
    var d, v;
    if (h.crossDomain || h.scriptAttrs) return { send: function(b, T) {
      d = y("<script>").attr(h.scriptAttrs || {}).prop({ charset: h.scriptCharset, src: h.url }).on("load error", v = function(A) {
        d.remove(), v = null, A && T(A.type === "error" ? 404 : 200, A.type);
      }), xt.head.appendChild(d[0]);
    }, abort: function() {
      v && v();
    } };
  });
  var Wn, Bn = [], Oi = /(=)\?(?=&|$)|\?\?/;
  y.ajaxSetup({ jsonp: "callback", jsonpCallback: function() {
    var h = Bn.pop() || y.expando + "_" + sn.guid++;
    return this[h] = true, h;
  } }), y.ajaxPrefilter("json jsonp", function(h, d, v) {
    var b, T, A, P = h.jsonp !== false && (Oi.test(h.url) ? "url" : typeof h.data == "string" && (h.contentType || "").indexOf("application/x-www-form-urlencoded") === 0 && Oi.test(h.data) && "data");
    if (P || h.dataTypes[0] === "jsonp") return b = h.jsonpCallback = Ot(h.jsonpCallback) ? h.jsonpCallback() : h.jsonpCallback, P ? h[P] = h[P].replace(Oi, "$1" + b) : h.jsonp !== false && (h.url += (Ui.test(h.url) ? "&" : "?") + h.jsonp + "=" + b), h.converters["script json"] = function() {
      return A || y.error(b + " was not called"), A[0];
    }, h.dataTypes[0] = "json", T = r[b], r[b] = function() {
      A = arguments;
    }, v.always(function() {
      T === void 0 ? y(r).removeProp(b) : r[b] = T, h[b] && (h.jsonpCallback = d.jsonpCallback, Bn.push(b)), A && Ot(T) && T(A[0]), A = T = void 0;
    }), "script";
  }), bt.createHTMLDocument = ((Wn = xt.implementation.createHTMLDocument("").body).innerHTML = "<form></form><form></form>", Wn.childNodes.length === 2), y.parseHTML = function(h, d, v) {
    return typeof h != "string" ? [] : (typeof d == "boolean" && (v = d, d = false), d || (bt.createHTMLDocument ? ((b = (d = xt.implementation.createHTMLDocument("")).createElement("base")).href = xt.location.href, d.head.appendChild(b)) : d = xt), A = !v && [], (T = o.exec(h)) ? [d.createElement(T[1])] : (T = _t([h], d, A), A && A.length && y(A).remove(), y.merge([], T.childNodes)));
    var b, T, A;
  }, y.fn.load = function(h, d, v) {
    var b, T, A, P = this, R = h.indexOf(" ");
    return -1 < R && (b = Li(h.slice(R)), h = h.slice(0, R)), Ot(d) ? (v = d, d = void 0) : d && typeof d == "object" && (T = "POST"), 0 < P.length && y.ajax({ url: h, type: T || "GET", dataType: "html", data: d }).done(function(N) {
      A = arguments, P.html(b ? y("<div>").append(y.parseHTML(N)).find(b) : N);
    }).always(v && function(N, W) {
      P.each(function() {
        v.apply(this, A || [N.responseText, W, N]);
      });
    }), this;
  }, y.expr.pseudos.animated = function(h) {
    return y.grep(y.timers, function(d) {
      return h === d.elem;
    }).length;
  }, y.offset = { setOffset: function(h, d, v) {
    var b, T, A, P, R, N, W = y.css(h, "position"), Q = y(h), nt = {};
    W === "static" && (h.style.position = "relative"), R = Q.offset(), A = y.css(h, "top"), N = y.css(h, "left"), (W === "absolute" || W === "fixed") && -1 < (A + N).indexOf("auto") ? (P = (b = Q.position()).top, T = b.left) : (P = parseFloat(A) || 0, T = parseFloat(N) || 0), Ot(d) && (d = d.call(h, v, y.extend({}, R))), d.top != null && (nt.top = d.top - R.top + P), d.left != null && (nt.left = d.left - R.left + T), "using" in d ? d.using.call(h, nt) : Q.css(nt);
  } }, y.fn.extend({ offset: function(h) {
    if (arguments.length) return h === void 0 ? this : this.each(function(T) {
      y.offset.setOffset(this, h, T);
    });
    var d, v, b = this[0];
    return b ? b.getClientRects().length ? (d = b.getBoundingClientRect(), v = b.ownerDocument.defaultView, { top: d.top + v.pageYOffset, left: d.left + v.pageXOffset }) : { top: 0, left: 0 } : void 0;
  }, position: function() {
    if (this[0]) {
      var h, d, v, b = this[0], T = { top: 0, left: 0 };
      if (y.css(b, "position") === "fixed") d = b.getBoundingClientRect();
      else {
        for (d = this.offset(), v = b.ownerDocument, h = b.offsetParent || v.documentElement; h && (h === v.body || h === v.documentElement) && y.css(h, "position") === "static"; ) h = h.parentNode;
        h && h !== b && h.nodeType === 1 && ((T = y(h).offset()).top += y.css(h, "borderTopWidth", true), T.left += y.css(h, "borderLeftWidth", true));
      }
      return { top: d.top - T.top - y.css(b, "marginTop", true), left: d.left - T.left - y.css(b, "marginLeft", true) };
    }
  }, offsetParent: function() {
    return this.map(function() {
      for (var h = this.offsetParent; h && y.css(h, "position") === "static"; ) h = h.offsetParent;
      return h || Oe;
    });
  } }), y.each({ scrollLeft: "pageXOffset", scrollTop: "pageYOffset" }, function(h, d) {
    var v = d === "pageYOffset";
    y.fn[h] = function(b) {
      return Z(this, function(T, A, P) {
        var R;
        if (Ft(T) ? R = T : T.nodeType === 9 && (R = T.defaultView), P === void 0) return R ? R[d] : T[A];
        R ? R.scrollTo(v ? R.pageXOffset : P, v ? P : R.pageYOffset) : T[A] = P;
      }, h, b, arguments.length);
    };
  }), y.each(["top", "left"], function(h, d) {
    y.cssHooks[d] = Re(bt.pixelPosition, function(v, b) {
      if (b) return b = Te(v, d), Wt.test(b) ? y(v).position()[d] + "px" : b;
    });
  }), y.each({ Height: "height", Width: "width" }, function(h, d) {
    y.each({ padding: "inner" + h, content: d, "": "outer" + h }, function(v, b) {
      y.fn[b] = function(T, A) {
        var P = arguments.length && (v || typeof T != "boolean"), R = v || (T === true || A === true ? "margin" : "border");
        return Z(this, function(N, W, Q) {
          var nt;
          return Ft(N) ? b.indexOf("outer") === 0 ? N["inner" + h] : N.document.documentElement["client" + h] : N.nodeType === 9 ? (nt = N.documentElement, Math.max(N.body["scroll" + h], nt["scroll" + h], N.body["offset" + h], nt["offset" + h], nt["client" + h])) : Q === void 0 ? y.css(N, W, R) : y.style(N, W, Q, R);
        }, d, P ? T : void 0, P);
      };
    });
  }), y.each(["ajaxStart", "ajaxStop", "ajaxComplete", "ajaxError", "ajaxSuccess", "ajaxSend"], function(h, d) {
    y.fn[d] = function(v) {
      return this.on(d, v);
    };
  }), y.fn.extend({ bind: function(h, d, v) {
    return this.on(h, null, d, v);
  }, unbind: function(h, d) {
    return this.off(h, null, d);
  }, delegate: function(h, d, v, b) {
    return this.on(d, h, v, b);
  }, undelegate: function(h, d, v) {
    return arguments.length === 1 ? this.off(h, "**") : this.off(d, h || "**", v);
  }, hover: function(h, d) {
    return this.on("mouseenter", h).on("mouseleave", d || h);
  } }), y.each("blur focus focusin focusout resize scroll click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup contextmenu".split(" "), function(h, d) {
    y.fn[d] = function(v, b) {
      return 0 < arguments.length ? this.on(d, null, v, b) : this.trigger(d);
    };
  });
  var Mi = /^[\s\uFEFF\xA0]+|([^\s\uFEFF\xA0])[\s\uFEFF\xA0]+$/g;
  y.proxy = function(h, d) {
    var v, b, T;
    if (typeof d == "string" && (v = h[d], d = h, h = v), Ot(h)) return b = Kt.call(arguments, 2), (T = function() {
      return h.apply(d || this, b.concat(Kt.call(arguments)));
    }).guid = h.guid = h.guid || y.guid++, T;
  }, y.holdReady = function(h) {
    h ? y.readyWait++ : y.ready(true);
  }, y.isArray = Array.isArray, y.parseJSON = JSON.parse, y.nodeName = ie, y.isFunction = Ot, y.isWindow = Ft, y.camelCase = st, y.type = jt, y.now = Date.now, y.isNumeric = function(h) {
    var d = y.type(h);
    return (d === "number" || d === "string") && !isNaN(h - parseFloat(h));
  }, y.trim = function(h) {
    return h == null ? "" : (h + "").replace(Mi, "$1");
  }, typeof define == "function" && define.amd && define("jquery", [], function() {
    return y;
  });
  var Yn = r.jQuery, is = r.$;
  return y.noConflict = function(h) {
    return r.$ === y && (r.$ = is), h && r.jQuery === y && (r.jQuery = Yn), y;
  }, typeof ut > "u" && (r.jQuery = r.$ = y), y;
}), function() {
  var r, ut = [].indexOf || function(q) {
    for (var Le = 0, Ie = this.length; Le < Ie; Le++) if (Le in this && this[Le] === q) return Le;
    return -1;
  }, ce = [].slice, me = function(q, Le) {
    return function() {
      return q.apply(Le, arguments);
    };
  }, Kt = {}.hasOwnProperty;
  (r = function(q) {
    return typeof exports == "object" && typeof module == "object" ? q(require("jquery")) : typeof define == "function" && define.amd ? define(["jquery"], q) : q(jQuery);
  })(function(q) {
    var Le, Ie, oe, de, De, Ce, Et, bt, Ot, Ft, xt, pe, zt, jt, D, Qe, y, _e, ie, Ae, Ne;
    return Ie = function(Y, z, e) {
      var n, a, c, p;
      for (Y += "", a = Y.split("."), c = a[0], p = a.length > 1 ? e + a[1] : "", n = /(\d+)(\d{3})/; n.test(c); ) c = c.replace(n, "$1" + z + "$2");
      return c + p;
    }, xt = function(Y) {
      var z;
      return z = { digitsAfterDecimal: 2, scaler: 1, thousandsSep: ",", decimalSep: ".", prefix: "", suffix: "" }, Y = q.extend({}, z, Y), function(e) {
        var n;
        return isNaN(e) || !isFinite(e) ? "" : (n = Ie((Y.scaler * e).toFixed(Y.digitsAfterDecimal), Y.thousandsSep, Y.decimalSep), "" + Y.prefix + n + Y.suffix);
      };
    }, _e = xt(), ie = xt({ digitsAfterDecimal: 0 }), Ae = xt({ digitsAfterDecimal: 1, scaler: 100, suffix: "%" }), oe = { count: function(Y) {
      return Y == null && (Y = ie), function() {
        return function(z, e, n) {
          return { count: 0, push: function() {
            return this.count++;
          }, value: function() {
            return this.count;
          }, format: Y };
        };
      };
    }, uniques: function(Y, z) {
      return z == null && (z = ie), function(e) {
        var n;
        return n = e[0], function(a, c, p) {
          return { uniq: [], push: function(t) {
            var i;
            if (i = t[n], ut.call(this.uniq, i) < 0) return this.uniq.push(t[n]);
          }, value: function() {
            return Y(this.uniq);
          }, format: z, numInputs: n != null ? 0 : 1 };
        };
      };
    }, sum: function(Y) {
      return Y == null && (Y = _e), function(z) {
        var e;
        return e = z[0], function(n, a, c) {
          return { sum: 0, push: function(p) {
            if (!isNaN(parseFloat(p[e]))) return this.sum += parseFloat(p[e]);
          }, value: function() {
            return this.sum;
          }, format: Y, numInputs: e != null ? 0 : 1 };
        };
      };
    }, extremes: function(Y, z) {
      return z == null && (z = _e), function(e) {
        var n;
        return n = e[0], function(a, c, p) {
          return { val: null, sorter: Et(a?.sorters, n), push: function(t) {
            var i, s, o, l;
            if (l = t[n], Y !== "min" && Y !== "max" || (l = parseFloat(l), isNaN(l) || (this.val = Math[Y](l, (i = this.val) != null ? i : l))), Y === "first" && this.sorter(l, (s = this.val) != null ? s : l) <= 0 && (this.val = l), Y === "last" && this.sorter(l, (o = this.val) != null ? o : l) >= 0) return this.val = l;
          }, value: function() {
            return this.val;
          }, format: function(t) {
            return isNaN(t) ? t : z(t);
          }, numInputs: n != null ? 0 : 1 };
        };
      };
    }, quantile: function(Y, z) {
      return z == null && (z = _e), function(e) {
        var n;
        return n = e[0], function(a, c, p) {
          return { vals: [], push: function(t) {
            var i;
            if (i = parseFloat(t[n]), !isNaN(i)) return this.vals.push(i);
          }, value: function() {
            var t;
            return this.vals.length === 0 ? null : (this.vals.sort(function(i, s) {
              return i - s;
            }), t = (this.vals.length - 1) * Y, (this.vals[Math.floor(t)] + this.vals[Math.ceil(t)]) / 2);
          }, format: z, numInputs: n != null ? 0 : 1 };
        };
      };
    }, runningStat: function(Y, z, e) {
      return Y == null && (Y = "mean"), z == null && (z = 1), e == null && (e = _e), function(n) {
        var a;
        return a = n[0], function(c, p, t) {
          return { n: 0, m: 0, s: 0, push: function(i) {
            var s, o;
            if (o = parseFloat(i[a]), !isNaN(o)) return this.n += 1, this.n === 1 ? this.m = o : (s = this.m + (o - this.m) / this.n, this.s = this.s + (o - this.m) * (o - s), this.m = s);
          }, value: function() {
            if (Y === "mean") return this.n === 0 ? NaN : this.m;
            if (this.n <= z) return 0;
            switch (Y) {
              case "var":
                return this.s / (this.n - z);
              case "stdev":
                return Math.sqrt(this.s / (this.n - z));
            }
          }, format: e, numInputs: a != null ? 0 : 1 };
        };
      };
    }, sumOverSum: function(Y) {
      return Y == null && (Y = _e), function(z) {
        var e, n;
        return n = z[0], e = z[1], function(a, c, p) {
          return { sumNum: 0, sumDenom: 0, push: function(t) {
            if (isNaN(parseFloat(t[n])) || (this.sumNum += parseFloat(t[n])), !isNaN(parseFloat(t[e]))) return this.sumDenom += parseFloat(t[e]);
          }, value: function() {
            return this.sumNum / this.sumDenom;
          }, format: Y, numInputs: n != null && e != null ? 0 : 2 };
        };
      };
    }, sumOverSumBound80: function(Y, z) {
      return Y == null && (Y = true), z == null && (z = _e), function(e) {
        var n, a;
        return a = e[0], n = e[1], function(c, p, t) {
          return { sumNum: 0, sumDenom: 0, push: function(i) {
            if (isNaN(parseFloat(i[a])) || (this.sumNum += parseFloat(i[a])), !isNaN(parseFloat(i[n]))) return this.sumDenom += parseFloat(i[n]);
          }, value: function() {
            var i;
            return i = Y ? 1 : -1, (0.821187207574908 / this.sumDenom + this.sumNum / this.sumDenom + 1.2815515655446004 * i * Math.sqrt(0.410593603787454 / (this.sumDenom * this.sumDenom) + this.sumNum * (1 - this.sumNum / this.sumDenom) / (this.sumDenom * this.sumDenom))) / (1 + 1.642374415149816 / this.sumDenom);
          }, format: z, numInputs: a != null && n != null ? 0 : 2 };
        };
      };
    }, fractionOf: function(Y, z, e) {
      return z == null && (z = "total"), e == null && (e = Ae), function() {
        var n;
        return n = 1 <= arguments.length ? ce.call(arguments, 0) : [], function(a, c, p) {
          return { selector: { total: [[], []], row: [c, []], col: [[], p] }[z], inner: Y.apply(null, n)(a, c, p), push: function(t) {
            return this.inner.push(t);
          }, format: e, value: function() {
            return this.inner.value() / a.getAggregator.apply(a, this.selector).inner.value();
          }, numInputs: Y.apply(null, n)().numInputs };
        };
      };
    } }, oe.countUnique = function(Y) {
      return oe.uniques(function(z) {
        return z.length;
      }, Y);
    }, oe.listUnique = function(Y) {
      return oe.uniques(function(z) {
        return z.sort(Ft).join(Y);
      }, function(z) {
        return z;
      });
    }, oe.max = function(Y) {
      return oe.extremes("max", Y);
    }, oe.min = function(Y) {
      return oe.extremes("min", Y);
    }, oe.first = function(Y) {
      return oe.extremes("first", Y);
    }, oe.last = function(Y) {
      return oe.extremes("last", Y);
    }, oe.median = function(Y) {
      return oe.quantile(0.5, Y);
    }, oe.average = function(Y) {
      return oe.runningStat("mean", 1, Y);
    }, oe.var = function(Y, z) {
      return oe.runningStat("var", Y, z);
    }, oe.stdev = function(Y, z) {
      return oe.runningStat("stdev", Y, z);
    }, de = (function(Y) {
      return { Count: Y.count(ie), "Count Unique Values": Y.countUnique(ie), "List Unique Values": Y.listUnique(", "), Sum: Y.sum(_e), "Integer Sum": Y.sum(ie), Average: Y.average(_e), Median: Y.median(_e), "Sample Variance": Y.var(1, _e), "Sample Standard Deviation": Y.stdev(1, _e), Minimum: Y.min(_e), Maximum: Y.max(_e), First: Y.first(_e), Last: Y.last(_e), "Sum over Sum": Y.sumOverSum(_e), "80% Upper Bound": Y.sumOverSumBound80(true, _e), "80% Lower Bound": Y.sumOverSumBound80(false, _e), "Sum as Fraction of Total": Y.fractionOf(Y.sum(), "total", Ae), "Sum as Fraction of Rows": Y.fractionOf(Y.sum(), "row", Ae), "Sum as Fraction of Columns": Y.fractionOf(Y.sum(), "col", Ae), "Count as Fraction of Total": Y.fractionOf(Y.count(), "total", Ae), "Count as Fraction of Rows": Y.fractionOf(Y.count(), "row", Ae), "Count as Fraction of Columns": Y.fractionOf(Y.count(), "col", Ae) };
    })(oe), jt = { Table: function(Y, z) {
      return pe(Y, z);
    }, "Table Barchart": function(Y, z) {
      return q(pe(Y, z)).barchart();
    }, Heatmap: function(Y, z) {
      return q(pe(Y, z)).heatmap("heatmap", z);
    }, "Row Heatmap": function(Y, z) {
      return q(pe(Y, z)).heatmap("rowheatmap", z);
    }, "Col Heatmap": function(Y, z) {
      return q(pe(Y, z)).heatmap("colheatmap", z);
    } }, bt = { en: { aggregators: de, renderers: jt, localeStrings: { renderError: "An error occurred rendering the PivotTable results.", computeError: "An error occurred computing the PivotTable results.", uiRenderError: "An error occurred rendering the PivotTable UI.", selectAll: "Select All", selectNone: "Select None", tooMany: "(too many to list)", filterResults: "Filter values", apply: "Apply", cancel: "Cancel", totals: "Totals", vs: "vs", by: "by" } } }, Ot = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], De = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], Ne = function(Y) {
      return ("0" + Y).substr(-2, 2);
    }, Ce = { bin: function(Y, z) {
      return function(e) {
        return e[Y] - e[Y] % z;
      };
    }, dateFormat: function(Y, z, e, n, a) {
      var c;
      return e == null && (e = false), n == null && (n = Ot), a == null && (a = De), c = e ? "UTC" : "", function(p) {
        var t;
        return t = new Date(Date.parse(p[Y])), isNaN(t) ? "" : z.replace(/%(.)/g, function(i, s) {
          switch (s) {
            case "y":
              return t["get" + c + "FullYear"]();
            case "m":
              return Ne(t["get" + c + "Month"]() + 1);
            case "n":
              return n[t["get" + c + "Month"]()];
            case "d":
              return Ne(t["get" + c + "Date"]());
            case "w":
              return a[t["get" + c + "Day"]()];
            case "x":
              return t["get" + c + "Day"]();
            case "H":
              return Ne(t["get" + c + "Hours"]());
            case "M":
              return Ne(t["get" + c + "Minutes"]());
            case "S":
              return Ne(t["get" + c + "Seconds"]());
            default:
              return "%" + s;
          }
        });
      };
    } }, D = /(\d+)|(\D+)/g, zt = /\d/, Qe = /^0/, Ft = /* @__PURE__ */ (function(Y) {
      return function(z, e) {
        var n, a, c, p, t, i;
        if (e != null && z == null) return -1;
        if (z != null && e == null) return 1;
        if (typeof z == "number" && isNaN(z)) return -1;
        if (typeof e == "number" && isNaN(e)) return 1;
        if (t = +z, i = +e, t < i) return -1;
        if (t > i) return 1;
        if (typeof z == "number" && typeof e != "number") return -1;
        if (typeof e == "number" && typeof z != "number") return 1;
        if (typeof z == "number" && typeof e == "number") return 0;
        if (isNaN(i) && !isNaN(t)) return -1;
        if (isNaN(t) && !isNaN(i)) return 1;
        if (n = String(z), c = String(e), n === c) return 0;
        if (!zt.test(n) || !zt.test(c)) return n > c ? 1 : -1;
        for (n = n.match(D), c = c.match(D); n.length && c.length; ) if (a = n.shift(), p = c.shift(), a !== p) return zt.test(a) && zt.test(p) ? a.replace(Qe, ".0") - p.replace(Qe, ".0") : a > p ? 1 : -1;
        return n.length - c.length;
      };
    })(this), y = function(Y) {
      var z, e, n, a;
      n = {}, e = {};
      for (z in Y) a = Y[z], n[a] = z, typeof a == "string" && (e[a.toLowerCase()] = z);
      return function(c, p) {
        return n[c] != null && n[p] != null ? n[c] - n[p] : n[c] != null ? -1 : n[p] != null ? 1 : e[c] != null && e[p] != null ? e[c] - e[p] : e[c] != null ? -1 : e[p] != null ? 1 : Ft(c, p);
      };
    }, Et = function(Y, z) {
      var e;
      if (Y != null) {
        if (q.isFunction(Y)) {
          if (e = Y(z), q.isFunction(e)) return e;
        } else if (Y[z] != null) return Y[z];
      }
      return Ft;
    }, Le = (function() {
      function Y(z, e) {
        var n, a, c, p, t, i, s, o, l, u;
        e == null && (e = {}), this.getAggregator = me(this.getAggregator, this), this.getRowKeys = me(this.getRowKeys, this), this.getColKeys = me(this.getColKeys, this), this.sortKeys = me(this.sortKeys, this), this.arrSort = me(this.arrSort, this), this.input = z, this.aggregator = (n = e.aggregator) != null ? n : oe.count()(), this.aggregatorName = (a = e.aggregatorName) != null ? a : "Count", this.colAttrs = (c = e.cols) != null ? c : [], this.rowAttrs = (p = e.rows) != null ? p : [], this.valAttrs = (t = e.vals) != null ? t : [], this.sorters = (i = e.sorters) != null ? i : {}, this.rowOrder = (s = e.rowOrder) != null ? s : "key_a_to_z", this.colOrder = (o = e.colOrder) != null ? o : "key_a_to_z", this.derivedAttributes = (l = e.derivedAttributes) != null ? l : {}, this.filter = (u = e.filter) != null ? u : function() {
          return true;
        }, this.tree = {}, this.rowKeys = [], this.colKeys = [], this.rowTotals = {}, this.colTotals = {}, this.allTotal = this.aggregator(this, [], []), this.sorted = false, Y.forEachRecord(this.input, this.derivedAttributes, /* @__PURE__ */ (function(m) {
          return function(f) {
            if (m.filter(f)) return m.processRecord(f);
          };
        })(this));
      }
      return Y.forEachRecord = function(z, e, n) {
        var a, c, p, t, i, s, o, l, u, m, f, _;
        if (a = q.isEmptyObject(e) ? n : function(w) {
          var S, k, x;
          for (S in e) x = e[S], w[S] = (k = x(w)) != null ? k : w[S];
          return n(w);
        }, q.isFunction(z)) return z(a);
        if (q.isArray(z)) {
          if (q.isArray(z[0])) {
            m = [];
            for (p in z) if (Kt.call(z, p) && (c = z[p], p > 0)) {
              l = {}, u = z[0];
              for (t in u) Kt.call(u, t) && (i = u[t], l[i] = c[t]);
              m.push(a(l));
            }
            return m;
          }
          for (f = [], s = 0, o = z.length; s < o; s++) l = z[s], f.push(a(l));
          return f;
        }
        if (z instanceof q) return _ = [], q("thead > tr > th", z).each(function(w) {
          return _.push(q(this).text());
        }), q("tbody > tr", z).each(function(w) {
          return l = {}, q("td", this).each(function(S) {
            return l[_[S]] = q(this).text();
          }), a(l);
        });
        throw new Error("unknown input format");
      }, Y.prototype.forEachMatchingRecord = function(z, e) {
        return Y.forEachRecord(this.input, this.derivedAttributes, /* @__PURE__ */ (function(n) {
          return function(a) {
            var c, p, t;
            if (n.filter(a)) {
              for (c in z) if (t = z[c], t !== ((p = a[c]) != null ? p : "null")) return;
              return e(a);
            }
          };
        })(this));
      }, Y.prototype.arrSort = function(z) {
        var e, n;
        return n = function() {
          var a, c, p;
          for (p = [], a = 0, c = z.length; a < c; a++) e = z[a], p.push(Et(this.sorters, e));
          return p;
        }.call(this), function(a, c) {
          var p, t, i;
          for (t in n) if (Kt.call(n, t) && (i = n[t], p = i(a[t], c[t]), p !== 0)) return p;
          return 0;
        };
      }, Y.prototype.sortKeys = function() {
        var z;
        if (!this.sorted) {
          switch (this.sorted = true, z = /* @__PURE__ */ (function(e) {
            return function(n, a) {
              return e.getAggregator(n, a).value();
            };
          })(this), this.rowOrder) {
            case "value_a_to_z":
              this.rowKeys.sort(/* @__PURE__ */ (function(e) {
                return function(n, a) {
                  return Ft(z(n, []), z(a, []));
                };
              })(this));
              break;
            case "value_z_to_a":
              this.rowKeys.sort(/* @__PURE__ */ (function(e) {
                return function(n, a) {
                  return -Ft(z(n, []), z(a, []));
                };
              })(this));
              break;
            default:
              this.rowKeys.sort(this.arrSort(this.rowAttrs));
          }
          switch (this.colOrder) {
            case "value_a_to_z":
              return this.colKeys.sort(/* @__PURE__ */ (function(e) {
                return function(n, a) {
                  return Ft(z([], n), z([], a));
                };
              })(this));
            case "value_z_to_a":
              return this.colKeys.sort(/* @__PURE__ */ (function(e) {
                return function(n, a) {
                  return -Ft(z([], n), z([], a));
                };
              })(this));
            default:
              return this.colKeys.sort(this.arrSort(this.colAttrs));
          }
        }
      }, Y.prototype.getColKeys = function() {
        return this.sortKeys(), this.colKeys;
      }, Y.prototype.getRowKeys = function() {
        return this.sortKeys(), this.rowKeys;
      }, Y.prototype.processRecord = function(z) {
        var e, n, a, c, p, t, i, s, o, l, u, m, f;
        for (e = [], m = [], s = this.colAttrs, c = 0, p = s.length; c < p; c++) f = s[c], e.push((o = z[f]) != null ? o : "null");
        for (l = this.rowAttrs, i = 0, t = l.length; i < t; i++) f = l[i], m.push((u = z[f]) != null ? u : "null");
        if (a = m.join("\0"), n = e.join("\0"), this.allTotal.push(z), m.length !== 0 && (this.rowTotals[a] || (this.rowKeys.push(m), this.rowTotals[a] = this.aggregator(this, m, [])), this.rowTotals[a].push(z)), e.length !== 0 && (this.colTotals[n] || (this.colKeys.push(e), this.colTotals[n] = this.aggregator(this, [], e)), this.colTotals[n].push(z)), e.length !== 0 && m.length !== 0) return this.tree[a] || (this.tree[a] = {}), this.tree[a][n] || (this.tree[a][n] = this.aggregator(this, m, e)), this.tree[a][n].push(z);
      }, Y.prototype.getAggregator = function(z, e) {
        var n, a, c;
        return c = z.join("\0"), a = e.join("\0"), n = z.length === 0 && e.length === 0 ? this.allTotal : z.length === 0 ? this.colTotals[a] : e.length === 0 ? this.rowTotals[c] : this.tree[c][a], n ?? { value: function() {
          return null;
        }, format: function() {
          return "";
        } };
      }, Y;
    })(), q.pivotUtilities = { aggregatorTemplates: oe, aggregators: de, renderers: jt, derivers: Ce, locales: bt, naturalSort: Ft, numberFormat: xt, sortAs: y, PivotData: Le }, pe = function(Y, z) {
      var e, n, a, c, p, t, i, s, o, l, u, m, f, _, w, S, k, x, M, I, F, B, Z, J;
      t = { table: { clickCallback: null, rowTotals: true, colTotals: true }, localeStrings: { totals: "Totals" } }, z = q.extend(true, {}, t, z), a = Y.colAttrs, m = Y.rowAttrs, _ = Y.getRowKeys(), p = Y.getColKeys(), z.table.clickCallback && (i = function(X, it, st) {
        var dt, wt, et;
        wt = {};
        for (et in a) Kt.call(a, et) && (dt = a[et], st[et] != null && (wt[dt] = st[et]));
        for (et in m) Kt.call(m, et) && (dt = m[et], it[et] != null && (wt[dt] = it[et]));
        return function(Pt) {
          return z.table.clickCallback(Pt, X, wt, Y);
        };
      }), u = document.createElement("table"), u.className = "pvtTable", w = function(X, it, st) {
        var dt, wt, et, Pt, ee, vt, Gt, Vt;
        if (it !== 0) {
          for (Pt = true, Vt = dt = 0, ee = st; 0 <= ee ? dt <= ee : dt >= ee; Vt = 0 <= ee ? ++dt : --dt) X[it - 1][Vt] !== X[it][Vt] && (Pt = false);
          if (Pt) return -1;
        }
        for (wt = 0; it + wt < X.length; ) {
          for (Gt = false, Vt = et = 0, vt = st; 0 <= vt ? et <= vt : et >= vt; Vt = 0 <= vt ? ++et : --et) X[it][Vt] !== X[it + wt][Vt] && (Gt = true);
          if (Gt) break;
          wt++;
        }
        return wt;
      }, M = document.createElement("thead");
      for (o in a) if (Kt.call(a, o)) {
        n = a[o], F = document.createElement("tr"), parseInt(o) === 0 && m.length !== 0 && (x = document.createElement("th"), x.setAttribute("colspan", m.length), x.setAttribute("rowspan", a.length), F.appendChild(x)), x = document.createElement("th"), x.className = "pvtAxisLabel", x.textContent = n, F.appendChild(x);
        for (s in p) Kt.call(p, s) && (c = p[s], J = w(p, parseInt(s), parseInt(o)), J !== -1 && (x = document.createElement("th"), x.className = "pvtColLabel", x.textContent = c[o], x.setAttribute("colspan", J), parseInt(o) === a.length - 1 && m.length !== 0 && x.setAttribute("rowspan", 2), F.appendChild(x)));
        parseInt(o) === 0 && z.table.rowTotals && (x = document.createElement("th"), x.className = "pvtTotalLabel pvtRowTotalLabel", x.innerHTML = z.localeStrings.totals, x.setAttribute("rowspan", a.length + (m.length === 0 ? 0 : 1)), F.appendChild(x)), M.appendChild(F);
      }
      if (m.length !== 0) {
        F = document.createElement("tr");
        for (s in m) Kt.call(m, s) && (l = m[s], x = document.createElement("th"), x.className = "pvtAxisLabel", x.textContent = l, F.appendChild(x));
        x = document.createElement("th"), a.length === 0 && (x.className = "pvtTotalLabel pvtRowTotalLabel", x.innerHTML = z.localeStrings.totals), F.appendChild(x), M.appendChild(F);
      }
      u.appendChild(M), S = document.createElement("tbody");
      for (s in _) if (Kt.call(_, s)) {
        f = _[s], F = document.createElement("tr");
        for (o in f) Kt.call(f, o) && (B = f[o], J = w(_, parseInt(s), parseInt(o)), J !== -1 && (x = document.createElement("th"), x.className = "pvtRowLabel", x.textContent = B, x.setAttribute("rowspan", J), parseInt(o) === m.length - 1 && a.length !== 0 && x.setAttribute("colspan", 2), F.appendChild(x)));
        for (o in p) Kt.call(p, o) && (c = p[o], e = Y.getAggregator(f, c), Z = e.value(), k = document.createElement("td"), k.className = "pvtVal row" + s + " col" + o, k.textContent = e.format(Z), k.setAttribute("data-value", Z), i != null && (k.onclick = i(Z, f, c)), F.appendChild(k));
        (z.table.rowTotals || a.length === 0) && (I = Y.getAggregator(f, []), Z = I.value(), k = document.createElement("td"), k.className = "pvtTotal rowTotal", k.textContent = I.format(Z), k.setAttribute("data-value", Z), i != null && (k.onclick = i(Z, f, [])), k.setAttribute("data-for", "row" + s), F.appendChild(k)), S.appendChild(F);
      }
      if (z.table.colTotals || m.length === 0) {
        F = document.createElement("tr"), (z.table.colTotals || m.length === 0) && (x = document.createElement("th"), x.className = "pvtTotalLabel pvtColTotalLabel", x.innerHTML = z.localeStrings.totals, x.setAttribute("colspan", m.length + (a.length === 0 ? 0 : 1)), F.appendChild(x));
        for (o in p) Kt.call(p, o) && (c = p[o], I = Y.getAggregator([], c), Z = I.value(), k = document.createElement("td"), k.className = "pvtTotal colTotal", k.textContent = I.format(Z), k.setAttribute("data-value", Z), i != null && (k.onclick = i(Z, [], c)), k.setAttribute("data-for", "col" + o), F.appendChild(k));
        (z.table.rowTotals || a.length === 0) && (I = Y.getAggregator([], []), Z = I.value(), k = document.createElement("td"), k.className = "pvtGrandTotal", k.textContent = I.format(Z), k.setAttribute("data-value", Z), i != null && (k.onclick = i(Z, [], [])), F.appendChild(k)), S.appendChild(F);
      }
      return u.appendChild(S), u.setAttribute("data-numrows", _.length), u.setAttribute("data-numcols", p.length), u;
    }, q.fn.pivot = function(Y, z, e) {
      var n, a, c, p, t, i, s, o;
      e == null && (e = "en"), bt[e] == null && (e = "en"), n = { cols: [], rows: [], vals: [], rowOrder: "key_a_to_z", colOrder: "key_a_to_z", dataClass: Le, filter: function() {
        return true;
      }, aggregator: oe.count()(), aggregatorName: "Count", sorters: {}, derivedAttributes: {}, renderer: pe }, p = q.extend(true, {}, bt.en.localeStrings, bt[e].localeStrings), c = { rendererOptions: { localeStrings: p }, localeStrings: p }, t = q.extend(true, {}, c, q.extend({}, n, z)), s = null;
      try {
        i = new t.dataClass(Y, t);
        try {
          s = t.renderer(i, t.rendererOptions);
        } catch (l) {
          a = l, typeof console < "u" && console !== null && console.error(a.stack), s = q("<span>").html(t.localeStrings.renderError);
        }
      } catch (l) {
        a = l, typeof console < "u" && console !== null && console.error(a.stack), s = q("<span>").html(t.localeStrings.computeError);
      }
      for (o = this[0]; o.hasChildNodes(); ) o.removeChild(o.lastChild);
      return this.append(s);
    }, q.fn.pivotUI = function(Y, z, e, n) {
      var a, c, p, t, i, s, o, l, u, m, f, _, w, S, k, x, M, I, F, B, Z, J, X, it, st, dt, wt, et, Pt, ee, vt, Gt, Vt, pt, Ht, Oe, ve, Nt, ae, ye, ke, le, Pe, He, ue;
      e == null && (e = false), n == null && (n = "en"), bt[n] == null && (n = "en"), l = { derivedAttributes: {}, aggregators: bt[n].aggregators, renderers: bt[n].renderers, hiddenAttributes: [], hiddenFromAggregators: [], hiddenFromDragDrop: [], menuLimit: 500, cols: [], rows: [], vals: [], rowOrder: "key_a_to_z", colOrder: "key_a_to_z", dataClass: Le, exclusions: {}, inclusions: {}, unusedAttrsVertical: 85, autoSortUnusedAttrs: false, onRefresh: null, showUI: true, filter: function() {
        return true;
      }, sorters: {} }, F = q.extend(true, {}, bt.en.localeStrings, bt[n].localeStrings), I = { rendererOptions: { localeStrings: F }, localeStrings: F }, m = this.data("pivotUIOptions"), X = m == null || e ? q.extend(true, {}, I, q.extend({}, l, z)) : m;
      try {
        i = {}, B = [], dt = 0, Le.forEachRecord(Y, X.derivedAttributes, function(L) {
          var O, G, $, ct;
          if (X.filter(L)) {
            B.push(L);
            for (O in L) Kt.call(L, O) && i[O] == null && (i[O] = {}, dt > 0 && (i[O].null = dt));
            for (O in i) ct = ($ = L[O]) != null ? $ : "null", (G = i[O])[ct] == null && (G[ct] = 0), i[O][ct]++;
            return dt++;
          }
        }), ke = q("<table>", { class: "pvtUi" }).attr("cellpadding", 5), pt = q("<td>").addClass("pvtUiCell"), Vt = q("<select>").addClass("pvtRenderer").appendTo(pt).bind("change", function() {
          return vt();
        }), wt = X.renderers;
        for (ue in wt) Kt.call(wt, ue) && q("<option>").val(ue).html(ue).appendTo(Vt);
        if (le = q("<td>").addClass("pvtAxisContainer pvtUnused pvtUiCell"), Oe = (function() {
          var L;
          L = [];
          for (a in i) ut.call(X.hiddenAttributes, a) < 0 && L.push(a);
          return L;
        })(), ve = (function() {
          var L, O, G;
          for (G = [], L = 0, O = Oe.length; L < O; L++) s = Oe[L], ut.call(X.hiddenFromAggregators, s) < 0 && G.push(s);
          return G;
        })(), Nt = (function() {
          var L, O, G;
          for (G = [], L = 0, O = Oe.length; L < O; L++) s = Oe[L], ut.call(X.hiddenFromDragDrop, s) < 0 && G.push(s);
          return G;
        })(), He = false, Pe = X.unusedAttrsVertical === "auto" ? 120 : parseInt(X.unusedAttrsVertical), !isNaN(Pe)) {
          for (t = 0, S = 0, k = Nt.length; S < k; S++) a = Nt[S], t += a.length;
          He = t > Pe;
        }
        X.unusedAttrsVertical === true || He ? le.addClass("pvtVertList") : le.addClass("pvtHorizList"), f = function(L) {
          var O, G, $, ct, rt, _t, ft, gt, yt, mt, ht, Dt, Qt, Ut, Mt, Yt, Se, Xt, qt;
          if (qt = (function() {
            var ne;
            ne = [];
            for (Mt in i[L]) ne.push(Mt);
            return ne;
          })(), gt = false, Xt = q("<div>").addClass("pvtFilterBox").hide(), Xt.append(q("<h4>").append(q("<span>").text(L), q("<span>").addClass("count").text("(" + qt.length + ")"))), qt.length > X.menuLimit) Xt.append(q("<p>").html(X.localeStrings.tooMany));
          else for (qt.length > 5 && (ct = q("<p>").appendTo(Xt), Qt = Et(X.sorters, L), ht = X.localeStrings.filterResults, q("<input>", { type: "text" }).appendTo(ct).attr({ placeholder: ht, class: "pvtSearch" }).bind("keyup", function() {
            var ne, Wt, Rt;
            return Rt = q(this).val().toLowerCase().trim(), Wt = function(re, be) {
              return function(he) {
                var Te, Re;
                return Te = Rt.substring(re.length).trim(), Te.length === 0 || (Re = Math.sign(Qt(he.toLowerCase(), Te)), ut.call(be, Re) >= 0);
              };
            }, ne = Rt.indexOf(">=") === 0 ? Wt(">=", [1, 0]) : Rt.indexOf("<=") === 0 ? Wt("<=", [-1, 0]) : Rt.indexOf(">") === 0 ? Wt(">", [1]) : Rt.indexOf("<") === 0 ? Wt("<", [-1]) : Rt.indexOf("~") === 0 ? function(re) {
              return Rt.substring(1).trim().length === 0 || re.toLowerCase().match(Rt.substring(1));
            } : function(re) {
              return re.toLowerCase().indexOf(Rt) !== -1;
            }, Xt.find(".pvtCheckContainer p label span.value").each(function() {
              return ne(q(this).text()) ? q(this).parent().parent().show() : q(this).parent().parent().hide();
            });
          }), ct.append(q("<br>")), q("<button>", { type: "button" }).appendTo(ct).html(X.localeStrings.selectAll).bind("click", function() {
            return Xt.find("input:visible:not(:checked)").prop("checked", true).toggleClass("changed"), false;
          }), q("<button>", { type: "button" }).appendTo(ct).html(X.localeStrings.selectNone).bind("click", function() {
            return Xt.find("input:visible:checked").prop("checked", false).toggleClass("changed"), false;
          })), G = q("<div>").addClass("pvtCheckContainer").appendTo(Xt), Dt = qt.sort(Et(X.sorters, L)), mt = 0, yt = Dt.length; mt < yt; mt++) Yt = Dt[mt], Se = i[L][Yt], rt = q("<label>"), _t = false, X.inclusions[L] ? _t = ut.call(X.inclusions[L], Yt) < 0 : X.exclusions[L] && (_t = ut.call(X.exclusions[L], Yt) >= 0), gt || (gt = _t), q("<input>").attr("type", "checkbox").addClass("pvtFilter").attr("checked", !_t).data("filter", [L, Yt]).appendTo(rt).bind("change", function() {
            return q(this).toggleClass("changed");
          }), rt.append(q("<span>").addClass("value").text(Yt)), rt.append(q("<span>").addClass("count").text("(" + Se + ")")), G.append(q("<p>").append(rt));
          return $ = function() {
            return Xt.find("[type='checkbox']").length > Xt.find("[type='checkbox']:checked").length ? O.addClass("pvtFilteredAttribute") : O.removeClass("pvtFilteredAttribute"), Xt.find(".pvtSearch").val(""), Xt.find(".pvtCheckContainer p").show(), Xt.hide();
          }, ft = q("<p>").appendTo(Xt), qt.length <= X.menuLimit && q("<button>", { type: "button" }).text(X.localeStrings.apply).appendTo(ft).bind("click", function() {
            return Xt.find(".changed").removeClass("changed").length && vt(), $();
          }), q("<button>", { type: "button" }).text(X.localeStrings.cancel).appendTo(ft).bind("click", function() {
            return Xt.find(".changed:checked").removeClass("changed").prop("checked", false), Xt.find(".changed:not(:checked)").removeClass("changed").prop("checked", true), $();
          }), Ut = q("<span>").addClass("pvtTriangle").html(" &#x25BE;").bind("click", function(ne) {
            var Wt, Rt, re;
            return Rt = q(ne.currentTarget).position(), Wt = Rt.left, re = Rt.top, Xt.css({ left: Wt + 10, top: re + 10 }).show();
          }), O = q("<li>").addClass("axis_" + _).append(q("<span>").addClass("pvtAttr").text(L).data("attrName", L).append(Ut)), gt && O.addClass("pvtFilteredAttribute"), le.append(O).append(Xt);
        };
        for (_ in Nt) Kt.call(Nt, _) && (p = Nt[_], f(p));
        ae = q("<tr>").appendTo(ke), c = q("<select>").addClass("pvtAggregator").bind("change", function() {
          return vt();
        }), et = X.aggregators;
        for (ue in et) Kt.call(et, ue) && c.append(q("<option>").val(ue).html(ue));
        for (it = { key_a_to_z: { rowSymbol: "&varr;", colSymbol: "&harr;", next: "value_a_to_z" }, value_a_to_z: { rowSymbol: "&darr;", colSymbol: "&rarr;", next: "value_z_to_a" }, value_z_to_a: { rowSymbol: "&uarr;", colSymbol: "&larr;", next: "key_a_to_z" } }, Ht = q("<a>", { role: "button" }).addClass("pvtRowOrder").data("order", X.rowOrder).html(it[X.rowOrder].rowSymbol).bind("click", function() {
          return q(this).data("order", it[q(this).data("order")].next), q(this).html(it[q(this).data("order")].rowSymbol), vt();
        }), o = q("<a>", { role: "button" }).addClass("pvtColOrder").data("order", X.colOrder).html(it[X.colOrder].colSymbol).bind("click", function() {
          return q(this).data("order", it[q(this).data("order")].next), q(this).html(it[q(this).data("order")].colSymbol), vt();
        }), q("<td>").addClass("pvtVals pvtUiCell").appendTo(ae).append(c).append(Ht).append(o).append(q("<br>")), q("<td>").addClass("pvtAxisContainer pvtHorizList pvtCols pvtUiCell").appendTo(ae), ye = q("<tr>").appendTo(ke), ye.append(q("<td>").addClass("pvtAxisContainer pvtRows pvtUiCell").attr("valign", "top")), st = q("<td>").attr("valign", "top").addClass("pvtRendererArea").appendTo(ye), X.unusedAttrsVertical === true || He ? (ke.find("tr:nth-child(1)").prepend(pt), ke.find("tr:nth-child(2)").prepend(le)) : ke.prepend(q("<tr>").append(pt).append(le)), this.html(ke), Pt = X.cols, Z = 0, x = Pt.length; Z < x; Z++) ue = Pt[Z], this.find(".pvtCols").append(this.find(".axis_" + q.inArray(ue, Nt)));
        for (ee = X.rows, J = 0, M = ee.length; J < M; J++) ue = ee[J], this.find(".pvtRows").append(this.find(".axis_" + q.inArray(ue, Nt)));
        X.aggregatorName != null && this.find(".pvtAggregator").val(X.aggregatorName), X.rendererName != null && this.find(".pvtRenderer").val(X.rendererName), X.showUI || this.find(".pvtUiCell").hide(), w = true, Gt = /* @__PURE__ */ (function(L) {
          return function() {
            var O, G, $, ct, rt, _t, ft, gt, yt, mt, ht, Dt, Qt, Ut;
            if (mt = { derivedAttributes: X.derivedAttributes, localeStrings: X.localeStrings, rendererOptions: X.rendererOptions, sorters: X.sorters, cols: [], rows: [], dataClass: X.dataClass }, rt = (gt = X.aggregators[c.val()]([])().numInputs) != null ? gt : 0, Ut = [], L.find(".pvtRows li span.pvtAttr").each(function() {
              return mt.rows.push(q(this).data("attrName"));
            }), L.find(".pvtCols li span.pvtAttr").each(function() {
              return mt.cols.push(q(this).data("attrName"));
            }), L.find(".pvtVals select.pvtAttrDropdown").each(function() {
              return rt === 0 ? q(this).remove() : (rt--, q(this).val() !== "" ? Ut.push(q(this).val()) : void 0);
            }), rt !== 0) for (ft = L.find(".pvtVals"), ue = ht = 0, yt = rt; 0 <= yt ? ht < yt : ht > yt; ue = 0 <= yt ? ++ht : --ht) {
              for (ct = q("<select>").addClass("pvtAttrDropdown").append(q("<option>")).bind("change", function() {
                return vt();
              }), Dt = 0, $ = ve.length; Dt < $; Dt++) p = ve[Dt], ct.append(q("<option>").val(p).text(p));
              ft.append(ct);
            }
            if (w && (Ut = X.vals, _ = 0, L.find(".pvtVals select.pvtAttrDropdown").each(function() {
              return q(this).val(Ut[_]), _++;
            }), w = false), mt.aggregatorName = c.val(), mt.vals = Ut, mt.aggregator = X.aggregators[c.val()](Ut), mt.renderer = X.renderers[Vt.val()], mt.rowOrder = Ht.data("order"), mt.colOrder = o.data("order"), O = {}, L.find("input.pvtFilter").not(":checked").each(function() {
              var Mt;
              return Mt = q(this).data("filter"), O[Mt[0]] != null ? O[Mt[0]].push(Mt[1]) : O[Mt[0]] = [Mt[1]];
            }), G = {}, L.find("input.pvtFilter:checked").each(function() {
              var Mt;
              if (Mt = q(this).data("filter"), O[Mt[0]] != null) return G[Mt[0]] != null ? G[Mt[0]].push(Mt[1]) : G[Mt[0]] = [Mt[1]];
            }), mt.filter = function(Mt) {
              var Yt, Se, Xt, qt;
              if (!X.filter(Mt)) return false;
              for (Se in O) if (Yt = O[Se], Xt = "" + ((qt = Mt[Se]) != null ? qt : "null"), ut.call(Yt, Xt) >= 0) return false;
              return true;
            }, st.pivot(B, mt), _t = q.extend({}, X, { cols: mt.cols, rows: mt.rows, colOrder: mt.colOrder, rowOrder: mt.rowOrder, vals: Ut, exclusions: O, inclusions: G, inclusionsInfo: G, aggregatorName: c.val(), rendererName: Vt.val() }), L.data("pivotUIOptions", _t), X.autoSortUnusedAttrs && (Qt = L.find("td.pvtUnused.pvtAxisContainer"), q(Qt).children("li").sort(function(Mt, Yt) {
              return Ft(q(Mt).text(), q(Yt).text());
            }).appendTo(Qt)), st.css("opacity", 1), X.onRefresh != null) return X.onRefresh(_t);
          };
        })(this), vt = /* @__PURE__ */ (function(L) {
          return function() {
            return st.css("opacity", 0.5), setTimeout(Gt, 10);
          };
        })(this), vt(), this.find(".pvtAxisContainer").sortable({ update: function(L, O) {
          if (O.sender == null) return vt();
        }, connectWith: this.find(".pvtAxisContainer"), items: "li", placeholder: "pvtPlaceholder" });
      } catch (L) {
        u = L, typeof console < "u" && console !== null && console.error(u.stack), this.html(X.localeStrings.uiRenderError);
      }
      return this;
    }, q.fn.heatmap = function(Y, z) {
      var e, n, a, c, p, t, i, s, o, l, u;
      switch (Y == null && (Y = "heatmap"), s = this.data("numrows"), i = this.data("numcols"), e = z != null && (o = z.heatmap) != null ? o.colorScaleGenerator : void 0, e == null && (e = function(m) {
        var f, _;
        return _ = Math.min.apply(Math, m), f = Math.max.apply(Math, m), function(w) {
          var S;
          return S = 255 - Math.round(255 * (w - _) / (f - _)), "rgb(255," + S + "," + S + ")";
        };
      }), n = /* @__PURE__ */ (function(m) {
        return function(f) {
          var _, w, S;
          return w = function(k) {
            return m.find(f).each(function() {
              var x;
              if (x = q(this).data("value"), x != null && isFinite(x)) return k(x, q(this));
            });
          }, S = [], w(function(k) {
            return S.push(k);
          }), _ = e(S), w(function(k, x) {
            return x.css("background-color", _(k));
          });
        };
      })(this), Y) {
        case "heatmap":
          n(".pvtVal");
          break;
        case "rowheatmap":
          for (a = p = 0, l = s; 0 <= l ? p < l : p > l; a = 0 <= l ? ++p : --p) n(".pvtVal.row" + a);
          break;
        case "colheatmap":
          for (c = t = 0, u = i; 0 <= u ? t < u : t > u; c = 0 <= u ? ++t : --t) n(".pvtVal.col" + c);
      }
      return n(".pvtTotal.rowTotal"), n(".pvtTotal.colTotal"), this;
    }, q.fn.barchart = function(Y) {
      var z, e, n, a, c, p;
      for (c = this.data("numrows"), a = this.data("numcols"), z = /* @__PURE__ */ (function(t) {
        return function(i) {
          var s, o, l, u, m, f;
          return s = function(_) {
            return t.find(i).each(function() {
              var w;
              if (w = q(this).data("value"), w != null && isFinite(w)) return _(w, q(this));
            });
          }, f = [], s(function(_) {
            return f.push(_);
          }), o = Math.max.apply(Math, f), o < 0 && (o = 0), u = o, l = Math.min.apply(Math, f), l < 0 && (u = o - l), m = function(_) {
            return 100 * _ / (1.4 * u);
          }, s(function(_, w) {
            var S, k, x, M;
            return x = w.text(), M = q("<div>").css({ position: "relative", height: "55px" }), k = "gray", S = 0, l < 0 && (S = m(-l)), _ < 0 && (S += m(_), k = "darkred", _ = -_), M.append(q("<div>").css({ position: "absolute", bottom: S + "%", left: 0, right: 0, height: m(_) + "%", "background-color": k })), M.append(q("<div>").text(x).css({ position: "relative", "padding-left": "5px", "padding-right": "5px" })), w.css({ padding: 0, "padding-top": "5px", "text-align": "center" }).html(M);
          });
        };
      })(this), e = n = 0, p = c; 0 <= p ? n < p : n > p; e = 0 <= p ? ++n : --n) z(".pvtVal.row" + e);
      return z(".pvtTotal.colTotal"), this;
    };
  });
}.call(this);
/*! jQuery UI - v1.14.2 - 2026-01-28
* https://jqueryui.com
* Includes: widget.js, position.js, data.js, disable-selection.js, effect.js, effects/effect-blind.js, effects/effect-bounce.js, effects/effect-clip.js, effects/effect-drop.js, effects/effect-explode.js, effects/effect-fade.js, effects/effect-fold.js, effects/effect-highlight.js, effects/effect-puff.js, effects/effect-pulsate.js, effects/effect-scale.js, effects/effect-shake.js, effects/effect-size.js, effects/effect-slide.js, effects/effect-transfer.js, focusable.js, form-reset-mixin.js, jquery-patch.js, keycode.js, labels.js, scroll-parent.js, tabbable.js, unique-id.js, widgets/accordion.js, widgets/autocomplete.js, widgets/button.js, widgets/checkboxradio.js, widgets/controlgroup.js, widgets/datepicker.js, widgets/dialog.js, widgets/draggable.js, widgets/droppable.js, widgets/menu.js, widgets/mouse.js, widgets/progressbar.js, widgets/resizable.js, widgets/selectable.js, widgets/selectmenu.js, widgets/slider.js, widgets/sortable.js, widgets/spinner.js, widgets/tabs.js, widgets/tooltip.js
* Copyright OpenJS Foundation and other contributors; Licensed MIT */
(function(r) {
  "use strict";
  typeof define == "function" && define.amd ? define(["jquery"], r) : r(jQuery);
})(function(r) {
  "use strict";
  r.ui = r.ui || {}, r.ui.version = "1.14.2";
  var ut, ce, me, Ne, Kt, q = 0, Le = Array.prototype.hasOwnProperty, Ie = Array.prototype.slice;
  oe = r.cleanData, r.cleanData = function(t) {
    var i, s, o;
    for (o = 0; (s = t[o]) != null; o++) (i = r._data(s, "events")) && i.remove && r(s).triggerHandler("remove");
    oe(t);
  }, r.widget = function(t, i, s) {
    var o, l, u, m = {}, f = t.split(".")[0];
    if ((t = t.split(".")[1]) === "__proto__" || t === "constructor") return r.error("Invalid widget name: " + t);
    var _ = f + "-" + t;
    return s || (s = i, i = r.Widget), Array.isArray(s) && (s = r.extend.apply(null, [{}].concat(s))), r.expr.pseudos[_.toLowerCase()] = function(w) {
      return !!r.data(w, _);
    }, r[f] = r[f] || {}, o = r[f][t], l = r[f][t] = function(w, S) {
      if (!this || !this._createWidget) return new l(w, S);
      arguments.length && this._createWidget(w, S);
    }, r.extend(l, o, { version: s.version, _proto: r.extend({}, s), _childConstructors: [] }), (u = new i()).options = r.widget.extend({}, u.options), r.each(s, function(w, S) {
      if (typeof S != "function") {
        m[w] = S;
        return;
      }
      m[w] = /* @__PURE__ */ (function() {
        function k() {
          return i.prototype[w].apply(this, arguments);
        }
        function x(M) {
          return i.prototype[w].apply(this, M);
        }
        return function() {
          var M, I = this._super, F = this._superApply;
          return this._super = k, this._superApply = x, M = S.apply(this, arguments), this._super = I, this._superApply = F, M;
        };
      })();
    }), l.prototype = r.widget.extend(u, { widgetEventPrefix: o && u.widgetEventPrefix || t }, m, { constructor: l, namespace: f, widgetName: t, widgetFullName: _ }), o ? (r.each(o._childConstructors, function(w, S) {
      var k = S.prototype;
      r.widget(k.namespace + "." + k.widgetName, l, S._proto);
    }), delete o._childConstructors) : i._childConstructors.push(l), r.widget.bridge(t, l), l;
  }, r.widget.extend = function(t) {
    for (var i, s, o = Ie.call(arguments, 1), l = 0, u = o.length; l < u; l++) for (i in o[l]) s = o[l][i], Le.call(o[l], i) && s !== void 0 && (r.isPlainObject(s) ? t[i] = r.isPlainObject(t[i]) ? r.widget.extend({}, t[i], s) : r.widget.extend({}, s) : t[i] = s);
    return t;
  }, r.widget.bridge = function(t, i) {
    var s = i.prototype.widgetFullName || t;
    r.fn[t] = function(o) {
      var l = typeof o == "string", u = Ie.call(arguments, 1), m = this;
      return l ? this.length || o !== "instance" ? this.each(function() {
        var f, _ = r.data(this, s);
        return o === "instance" ? (m = _, false) : _ ? typeof _[o] != "function" || o.charAt(0) === "_" ? r.error("no such method '" + o + "' for " + t + " widget instance") : (f = _[o].apply(_, u)) !== _ && f !== void 0 ? (m = f && f.jquery ? m.pushStack(f.get()) : f, false) : void 0 : r.error("cannot call methods on " + t + " prior to initialization; attempted to call method '" + o + "'");
      }) : m = void 0 : (u.length && (o = r.widget.extend.apply(null, [o].concat(u))), this.each(function() {
        var f = r.data(this, s);
        f ? (f.option(o || {}), f._init && f._init()) : r.data(this, s, new i(o, this));
      })), m;
    };
  }, r.Widget = function() {
  }, r.Widget._childConstructors = [], r.Widget.prototype = { widgetName: "widget", widgetEventPrefix: "", defaultElement: "<div>", options: { classes: {}, disabled: false, create: null }, _createWidget: function(t, i) {
    i = r(i || this.defaultElement || this)[0], this.element = r(i), this.uuid = q++, this.eventNamespace = "." + this.widgetName + this.uuid, this.bindings = r(), this.hoverable = r(), this.focusable = r(), this.classesElementLookup = {}, i !== this && (r.data(i, this.widgetFullName, this), this._on(true, this.element, { remove: function(s) {
      s.target === i && this.destroy();
    } }), this.document = r(i.style ? i.ownerDocument : i.document || i), this.window = r(this.document[0].defaultView || this.document[0].parentWindow)), this.options = r.widget.extend({}, this.options, this._getCreateOptions(), t), this._create(), this.options.disabled && this._setOptionDisabled(this.options.disabled), this._trigger("create", null, this._getCreateEventData()), this._init();
  }, _getCreateOptions: function() {
    return {};
  }, _getCreateEventData: r.noop, _create: r.noop, _init: r.noop, destroy: function() {
    var t = this;
    this._destroy(), r.each(this.classesElementLookup, function(i, s) {
      t._removeClass(s, i);
    }), this.element.off(this.eventNamespace).removeData(this.widgetFullName), this.widget().off(this.eventNamespace).removeAttr("aria-disabled"), this.bindings.off(this.eventNamespace);
  }, _destroy: r.noop, widget: function() {
    return this.element;
  }, option: function(t, i) {
    var s, o, l, u = t;
    if (arguments.length == 0) return r.widget.extend({}, this.options);
    if (typeof t == "string") if (u = {}, t = (s = t.split(".")).shift(), s.length) {
      for (l = 0, o = u[t] = r.widget.extend({}, this.options[t]); l < s.length - 1; l++) o[s[l]] = o[s[l]] || {}, o = o[s[l]];
      if (t = s.pop(), arguments.length == 1) return o[t] === void 0 ? null : o[t];
      o[t] = i;
    } else {
      if (arguments.length == 1) return this.options[t] === void 0 ? null : this.options[t];
      u[t] = i;
    }
    return this._setOptions(u), this;
  }, _setOptions: function(t) {
    var i;
    for (i in t) this._setOption(i, t[i]);
    return this;
  }, _setOption: function(t, i) {
    return t === "classes" && this._setOptionClasses(i), this.options[t] = i, t === "disabled" && this._setOptionDisabled(i), this;
  }, _setOptionClasses: function(t) {
    var i, s, o;
    for (i in t) o = this.classesElementLookup[i], t[i] !== this.options.classes[i] && o && o.length && (s = r(o.get()), this._removeClass(o, i), s.addClass(this._classes({ element: s, keys: i, classes: t, add: true })));
  }, _setOptionDisabled: function(t) {
    this._toggleClass(this.widget(), this.widgetFullName + "-disabled", null, !!t), t && (this._removeClass(this.hoverable, null, "ui-state-hover"), this._removeClass(this.focusable, null, "ui-state-focus"));
  }, enable: function() {
    return this._setOptions({ disabled: false });
  }, disable: function() {
    return this._setOptions({ disabled: true });
  }, _classes: function(t) {
    var i = [], s = this;
    function o(l, u) {
      var m, f;
      for (f = 0; f < l.length; f++) m = s.classesElementLookup[l[f]] || r(), t.add ? ((function() {
        var _ = [];
        t.element.each(function(w, S) {
          r.map(s.classesElementLookup, function(k) {
            return k;
          }).some(function(k) {
            return k.is(S);
          }) || _.push(S);
        }), s._on(r(_), { remove: "_untrackClassesElement" });
      })(), m = r(r.uniqueSort(m.get().concat(t.element.get())))) : m = r(m.not(t.element).get()), s.classesElementLookup[l[f]] = m, i.push(l[f]), u && t.classes[l[f]] && i.push(t.classes[l[f]]);
    }
    return (t = r.extend({ element: this.element, classes: this.options.classes || {} }, t)).keys && o(t.keys.match(/\S+/g) || [], true), t.extra && o(t.extra.match(/\S+/g) || []), i.join(" ");
  }, _untrackClassesElement: function(t) {
    var i = this;
    r.each(i.classesElementLookup, function(s, o) {
      r.inArray(t.target, o) !== -1 && (i.classesElementLookup[s] = r(o.not(t.target).get()));
    }), this._off(r(t.target));
  }, _removeClass: function(t, i, s) {
    return this._toggleClass(t, i, s, false);
  }, _addClass: function(t, i, s) {
    return this._toggleClass(t, i, s, true);
  }, _toggleClass: function(t, i, s, o) {
    o = typeof o == "boolean" ? o : s;
    var l = typeof t == "string" || t === null, u = { extra: l ? i : s, keys: l ? t : i, element: l ? this.element : t, add: o };
    return u.element.toggleClass(this._classes(u), o), this;
  }, _on: function(t, i, s) {
    var o, l = this;
    typeof t != "boolean" && (s = i, i = t, t = false), s ? (i = o = r(i), this.bindings = this.bindings.add(i)) : (s = i, i = this.element, o = this.widget()), r.each(s, function(u, m) {
      function f() {
        if (!(!t && (l.options.disabled === true || r(this).hasClass("ui-state-disabled")))) return (typeof m == "string" ? l[m] : m).apply(l, arguments);
      }
      typeof m != "string" && (f.guid = m.guid = m.guid || f.guid || r.guid++);
      var _ = u.match(/^([\w:-]*)\s*(.*)$/), w = _[1] + l.eventNamespace, S = _[2];
      S ? o.on(w, S, f) : i.on(w, f);
    });
  }, _off: function(t, i) {
    i = (i || "").split(" ").join(this.eventNamespace + " ") + this.eventNamespace, t.off(i), this.bindings = r(this.bindings.not(t).get()), this.focusable = r(this.focusable.not(t).get()), this.hoverable = r(this.hoverable.not(t).get());
  }, _delay: function(t, i) {
    var s = this;
    return setTimeout(function() {
      return (typeof t == "string" ? s[t] : t).apply(s, arguments);
    }, i || 0);
  }, _hoverable: function(t) {
    this.hoverable = this.hoverable.add(t), this._on(t, { mouseenter: function(i) {
      this._addClass(r(i.currentTarget), null, "ui-state-hover");
    }, mouseleave: function(i) {
      this._removeClass(r(i.currentTarget), null, "ui-state-hover");
    } });
  }, _focusable: function(t) {
    this.focusable = this.focusable.add(t), this._on(t, { focusin: function(i) {
      this._addClass(r(i.currentTarget), null, "ui-state-focus");
    }, focusout: function(i) {
      this._removeClass(r(i.currentTarget), null, "ui-state-focus");
    } });
  }, _trigger: function(t, i, s) {
    var o, l, u = this.options[t];
    if (s = s || {}, (i = r.Event(i)).type = (t === this.widgetEventPrefix ? t : this.widgetEventPrefix + t).toLowerCase(), i.target = this.element[0], l = i.originalEvent) for (o in l) o in i || (i[o] = l[o]);
    return this.element.trigger(i, s), !(typeof u == "function" && u.apply(this.element[0], [i].concat(s)) === false || i.isDefaultPrevented());
  } }, r.each({ show: "fadeIn", hide: "fadeOut" }, function(t, i) {
    r.Widget.prototype["_" + t] = function(s, o, l) {
      typeof o == "string" && (o = { effect: o });
      var u, m = o ? o === true || typeof o == "number" ? i : o.effect || i : t;
      typeof (o = o || {}) == "number" ? o = { duration: o } : o === true && (o = {}), u = !r.isEmptyObject(o), o.complete = l, o.delay && s.delay(o.delay), u && r.effects && r.effects.effect[m] ? s[t](o) : m !== t && s[m] ? s[m](o.duration, o.easing, l) : s.queue(function(f) {
        r(this)[t](), l && l.call(s[0]), f();
      });
    };
  }), r.widget, (function() {
    var t, i = Math.max, s = Math.abs, o = /left|center|right/, l = /top|center|bottom/, u = /[\+\-]\d+(\.[\d]+)?%?/, m = /^\w+/, f = /%$/, _ = r.fn.position;
    function w(x, M, I) {
      return [parseFloat(x[0]) * (f.test(x[0]) ? M / 100 : 1), parseFloat(x[1]) * (f.test(x[1]) ? I / 100 : 1)];
    }
    function S(x, M) {
      return parseInt(r.css(x, M), 10) || 0;
    }
    function k(x) {
      return x != null && x === x.window;
    }
    r.position = { scrollbarWidth: function() {
      if (t !== void 0) return t;
      var x, M, I = r("<div style='display:block;position:absolute;width:200px;height:200px;overflow:hidden;'><div style='height:300px;width:auto;'></div></div>"), F = I.children()[0];
      return r("body").append(I), x = F.offsetWidth, I.css("overflow", "scroll"), x === (M = F.offsetWidth) && (M = I[0].clientWidth), I.remove(), t = x - M;
    }, getScrollInfo: function(x) {
      var M = x.isWindow || x.isDocument ? "" : x.element.css("overflow-x"), I = x.isWindow || x.isDocument ? "" : x.element.css("overflow-y"), F = M === "scroll" || M === "auto" && x.width < x.element[0].scrollWidth;
      return { width: I === "scroll" || I === "auto" && x.height < x.element[0].scrollHeight ? r.position.scrollbarWidth() : 0, height: F ? r.position.scrollbarWidth() : 0 };
    }, getWithinInfo: function(x) {
      var M = r(x || window), I = k(M[0]), F = !!M[0] && M[0].nodeType === 9;
      return { element: M, isWindow: I, isDocument: F, offset: I || F ? { left: 0, top: 0 } : r(x).offset(), scrollLeft: M.scrollLeft(), scrollTop: M.scrollTop(), width: M.outerWidth(), height: M.outerHeight() };
    } }, r.fn.position = function(x) {
      if (!x || !x.of) return _.apply(this, arguments);
      var M, I, F, B, Z, J, X, it = typeof (x = r.extend({}, x)).of == "string" ? r(document).find(x.of) : r(x.of), st = r.position.getWithinInfo(x.within), dt = r.position.getScrollInfo(st), wt = (x.collision || "flip").split(" "), et = {};
      return X = (M = it[0]).nodeType === 9 ? { width: it.width(), height: it.height(), offset: { top: 0, left: 0 } } : k(M) ? { width: it.width(), height: it.height(), offset: { top: it.scrollTop(), left: it.scrollLeft() } } : M.preventDefault ? { width: 0, height: 0, offset: { top: M.pageY, left: M.pageX } } : { width: it.outerWidth(), height: it.outerHeight(), offset: it.offset() }, it[0].preventDefault && (x.at = "left top"), F = X.width, B = X.height, Z = X.offset, J = r.extend({}, Z), r.each(["my", "at"], function() {
        var Pt, ee, vt = (x[this] || "").split(" ");
        vt.length === 1 && (vt = o.test(vt[0]) ? vt.concat(["center"]) : l.test(vt[0]) ? ["center"].concat(vt) : ["center", "center"]), vt[0] = o.test(vt[0]) ? vt[0] : "center", vt[1] = l.test(vt[1]) ? vt[1] : "center", Pt = u.exec(vt[0]), ee = u.exec(vt[1]), et[this] = [Pt ? Pt[0] : 0, ee ? ee[0] : 0], x[this] = [m.exec(vt[0])[0], m.exec(vt[1])[0]];
      }), wt.length === 1 && (wt[1] = wt[0]), x.at[0] === "right" ? J.left += F : x.at[0] === "center" && (J.left += F / 2), x.at[1] === "bottom" ? J.top += B : x.at[1] === "center" && (J.top += B / 2), I = w(et.at, F, B), J.left += I[0], J.top += I[1], this.each(function() {
        var Pt, ee, vt = r(this), Gt = vt.outerWidth(), Vt = vt.outerHeight(), pt = S(this, "marginLeft"), Ht = S(this, "marginTop"), Oe = Gt + pt + S(this, "marginRight") + dt.width, ve = Vt + Ht + S(this, "marginBottom") + dt.height, Nt = r.extend({}, J), ae = w(et.my, vt.outerWidth(), vt.outerHeight());
        x.my[0] === "right" ? Nt.left -= Gt : x.my[0] === "center" && (Nt.left -= Gt / 2), x.my[1] === "bottom" ? Nt.top -= Vt : x.my[1] === "center" && (Nt.top -= Vt / 2), Nt.left += ae[0], Nt.top += ae[1], Pt = { marginLeft: pt, marginTop: Ht }, r.each(["left", "top"], function(ye, ke) {
          r.ui.position[wt[ye]] && r.ui.position[wt[ye]][ke](Nt, { targetWidth: F, targetHeight: B, elemWidth: Gt, elemHeight: Vt, collisionPosition: Pt, collisionWidth: Oe, collisionHeight: ve, offset: [I[0] + ae[0], I[1] + ae[1]], my: x.my, at: x.at, within: st, elem: vt });
        }), x.using && (ee = function(ye) {
          var ke = Z.left - Nt.left, le = ke + F - Gt, Pe = Z.top - Nt.top, He = Pe + B - Vt, ue = { target: { element: it, left: Z.left, top: Z.top, width: F, height: B }, element: { element: vt, left: Nt.left, top: Nt.top, width: Gt, height: Vt }, horizontal: le < 0 ? "left" : ke > 0 ? "right" : "center", vertical: He < 0 ? "top" : Pe > 0 ? "bottom" : "middle" };
          F < Gt && s(ke + le) < F && (ue.horizontal = "center"), B < Vt && s(Pe + He) < B && (ue.vertical = "middle"), i(s(ke), s(le)) > i(s(Pe), s(He)) ? ue.important = "horizontal" : ue.important = "vertical", x.using.call(this, ye, ue);
        }), vt.offset(r.extend(Nt, { using: ee }));
      });
    }, r.ui.position = { fit: { left: function(x, M) {
      var I, F = M.within, B = F.isWindow ? F.scrollLeft : F.offset.left, Z = F.width, J = x.left - M.collisionPosition.marginLeft, X = B - J, it = J + M.collisionWidth - Z - B;
      M.collisionWidth > Z ? X > 0 && it <= 0 ? (I = x.left + X + M.collisionWidth - Z - B, x.left += X - I) : it > 0 && X <= 0 ? x.left = B : X > it ? x.left = B + Z - M.collisionWidth : x.left = B : X > 0 ? x.left += X : it > 0 ? x.left -= it : x.left = i(x.left - J, x.left);
    }, top: function(x, M) {
      var I, F = M.within, B = F.isWindow ? F.scrollTop : F.offset.top, Z = M.within.height, J = x.top - M.collisionPosition.marginTop, X = B - J, it = J + M.collisionHeight - Z - B;
      M.collisionHeight > Z ? X > 0 && it <= 0 ? (I = x.top + X + M.collisionHeight - Z - B, x.top += X - I) : it > 0 && X <= 0 ? x.top = B : X > it ? x.top = B + Z - M.collisionHeight : x.top = B : X > 0 ? x.top += X : it > 0 ? x.top -= it : x.top = i(x.top - J, x.top);
    } }, flip: { left: function(x, M) {
      var I, F, B = M.within, Z = B.offset.left + B.scrollLeft, J = B.width, X = B.isWindow ? B.scrollLeft : B.offset.left, it = x.left - M.collisionPosition.marginLeft, st = it - X, dt = it + M.collisionWidth - J - X, wt = M.my[0] === "left" ? -M.elemWidth : M.my[0] === "right" ? M.elemWidth : 0, et = M.at[0] === "left" ? M.targetWidth : M.at[0] === "right" ? -M.targetWidth : 0, Pt = -2 * M.offset[0];
      st < 0 ? ((I = x.left + wt + et + Pt + M.collisionWidth - J - Z) < 0 || I < s(st)) && (x.left += wt + et + Pt) : dt > 0 && ((F = x.left - M.collisionPosition.marginLeft + wt + et + Pt - X) > 0 || s(F) < dt) && (x.left += wt + et + Pt);
    }, top: function(x, M) {
      var I, F, B = M.within, Z = B.offset.top + B.scrollTop, J = B.height, X = B.isWindow ? B.scrollTop : B.offset.top, it = x.top - M.collisionPosition.marginTop, st = it - X, dt = it + M.collisionHeight - J - X, wt = M.my[1] === "top" ? -M.elemHeight : M.my[1] === "bottom" ? M.elemHeight : 0, et = M.at[1] === "top" ? M.targetHeight : M.at[1] === "bottom" ? -M.targetHeight : 0, Pt = -2 * M.offset[1];
      st < 0 ? ((F = x.top + wt + et + Pt + M.collisionHeight - J - Z) < 0 || F < s(st)) && (x.top += wt + et + Pt) : dt > 0 && ((I = x.top - M.collisionPosition.marginTop + wt + et + Pt - X) > 0 || s(I) < dt) && (x.top += wt + et + Pt);
    } }, flipfit: { left: function() {
      r.ui.position.flip.left.apply(this, arguments), r.ui.position.fit.left.apply(this, arguments);
    }, top: function() {
      r.ui.position.flip.top.apply(this, arguments), r.ui.position.fit.top.apply(this, arguments);
    } } };
  })(), r.ui.position, r.extend(r.expr.pseudos, { data: r.expr.createPseudo(function(t) {
    return function(i) {
      return !!r.data(i, t);
    };
  }) }), r.fn.extend({ disableSelection: (de = "onselectstart" in document.createElement("div") ? "selectstart" : "mousedown", function() {
    return this.on(de + ".ui-disableSelection", function(t) {
      t.preventDefault();
    });
  }), enableSelection: function() {
    return this.off(".ui-disableSelection");
  } });
  var oe, de, De, Ce = {}, Et = Ce.toString, bt = /^([\-+])=\s*(\d+\.?\d*)/, Ot = [{ re: /rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*(?:,\s*(\d?(?:\.\d+)?)\s*)?\)/, parse: function(t) {
    return [t[1], t[2], t[3], t[4]];
  } }, { re: /rgba?\(\s*(\d+(?:\.\d+)?)\%\s*,\s*(\d+(?:\.\d+)?)\%\s*,\s*(\d+(?:\.\d+)?)\%\s*(?:,\s*(\d?(?:\.\d+)?)\s*)?\)/, parse: function(t) {
    return [2.55 * t[1], 2.55 * t[2], 2.55 * t[3], t[4]];
  } }, { re: /#([a-f0-9]{2})([a-f0-9]{2})([a-f0-9]{2})([a-f0-9]{2})?/, parse: function(t) {
    return [parseInt(t[1], 16), parseInt(t[2], 16), parseInt(t[3], 16), t[4] ? (parseInt(t[4], 16) / 255).toFixed(2) : 1];
  } }, { re: /#([a-f0-9])([a-f0-9])([a-f0-9])([a-f0-9])?/, parse: function(t) {
    return [parseInt(t[1] + t[1], 16), parseInt(t[2] + t[2], 16), parseInt(t[3] + t[3], 16), t[4] ? (parseInt(t[4] + t[4], 16) / 255).toFixed(2) : 1];
  } }, { re: /hsla?\(\s*(\d+(?:\.\d+)?)\s*,\s*(\d+(?:\.\d+)?)\%\s*,\s*(\d+(?:\.\d+)?)\%\s*(?:,\s*(\d?(?:\.\d+)?)\s*)?\)/, space: "hsla", parse: function(t) {
    return [t[1], t[2] / 100, t[3] / 100, t[4]];
  } }], Ft = r.Color = function(t, i, s, o) {
    return new r.Color.fn.parse(t, i, s, o);
  }, xt = { rgba: { props: { red: { idx: 0, type: "byte" }, green: { idx: 1, type: "byte" }, blue: { idx: 2, type: "byte" } } }, hsla: { props: { hue: { idx: 0, type: "degrees" }, saturation: { idx: 1, type: "percent" }, lightness: { idx: 2, type: "percent" } } } }, pe = { byte: { floor: true, max: 255 }, percent: { max: 1 }, degrees: { mod: 360, floor: true } }, zt = r.each;
  function jt(t) {
    return t == null ? t + "" : typeof t == "object" ? Ce[Et.call(t)] || "object" : typeof t;
  }
  function D(t, i, s) {
    var o = pe[i.type] || {};
    return t == null ? s || !i.def ? null : i.def : (t = o.floor ? ~~t : parseFloat(t), o.mod ? (t + o.mod) % o.mod : Math.min(o.max, Math.max(0, t)));
  }
  function Qe(t) {
    var i = Ft(), s = i._rgba = [];
    return t = t.toLowerCase(), zt(Ot, function(o, l) {
      var u, m = l.re.exec(t), f = m && l.parse(m), _ = l.space || "rgba";
      if (f) return u = i[_](f), i[xt[_].cache] = u[xt[_].cache], s = i._rgba = u._rgba, false;
    }), s.length ? (s.join() === "0,0,0,0" && r.extend(s, De.transparent), i) : De[t];
  }
  function y(t, i, s) {
    return 6 * (s = (s + 1) % 1) < 1 ? t + (i - t) * s * 6 : 2 * s < 1 ? i : 3 * s < 2 ? t + (i - t) * (2 / 3 - s) * 6 : t;
  }
  zt(xt, function(t, i) {
    i.cache = "_" + t, i.props.alpha = { idx: 3, type: "percent", def: 1 };
  }), r.each("Boolean Number String Function Array Date RegExp Object Error Symbol".split(" "), function(t, i) {
    Ce["[object " + i + "]"] = i.toLowerCase();
  }), Ft.fn = r.extend(Ft.prototype, { parse: function(t, i, s, o) {
    if (t === void 0) return this._rgba = [null, null, null, null], this;
    (t.jquery || t.nodeType) && (t = r(t).css(i), i = void 0);
    var l = this, u = jt(t), m = this._rgba = [];
    return i !== void 0 && (t = [t, i, s, o], u = "array"), u === "string" ? this.parse(Qe(t) || De._default) : u === "array" ? (zt(xt.rgba.props, function(f, _) {
      m[_.idx] = D(t[_.idx], _);
    }), this) : u === "object" ? (t instanceof Ft ? zt(xt, function(f, _) {
      t[_.cache] && (l[_.cache] = t[_.cache].slice());
    }) : zt(xt, function(f, _) {
      var w = _.cache;
      zt(_.props, function(S, k) {
        if (!l[w] && _.to) {
          if (S === "alpha" || t[S] == null) return;
          l[w] = _.to(l._rgba);
        }
        l[w][k.idx] = D(t[S], k, true);
      }), l[w] && 0 > r.inArray(null, l[w].slice(0, 3)) && (l[w][3] == null && (l[w][3] = 1), _.from && (l._rgba = _.from(l[w])));
    }), this) : void 0;
  }, is: function(t) {
    var i = Ft(t), s = true, o = this;
    return zt(xt, function(l, u) {
      var m, f = i[u.cache];
      return f && (m = o[u.cache] || u.to && u.to(o._rgba) || [], zt(u.props, function(_, w) {
        if (f[w.idx] != null) return s = f[w.idx] === m[w.idx];
      })), s;
    }), s;
  }, _space: function() {
    var t = [], i = this;
    return zt(xt, function(s, o) {
      i[o.cache] && t.push(s);
    }), t.pop();
  }, transition: function(t, i) {
    var s = Ft(t), o = s._space(), l = xt[o], u = this.alpha() === 0 ? Ft("transparent") : this, m = u[l.cache] || l.to(u._rgba), f = m.slice();
    return s = s[l.cache], zt(l.props, function(_, w) {
      var S = w.idx, k = m[S], x = s[S], M = pe[w.type] || {};
      x !== null && (k === null ? f[S] = x : (M.mod && (x - k > M.mod / 2 ? k += M.mod : k - x > M.mod / 2 && (k -= M.mod)), f[S] = D((x - k) * i + k, w)));
    }), this[o](f);
  }, blend: function(t) {
    if (this._rgba[3] === 1) return this;
    var i = this._rgba.slice(), s = i.pop(), o = Ft(t)._rgba;
    return Ft(r.map(i, function(l, u) {
      return (1 - s) * o[u] + s * l;
    }));
  }, toRgbaString: function() {
    var t = "rgba(", i = r.map(this._rgba, function(s, o) {
      return s ?? +(o > 2);
    });
    return i[3] === 1 && (i.pop(), t = "rgb("), t + i.join(", ") + ")";
  }, toHslaString: function() {
    var t = "hsla(", i = r.map(this.hsla(), function(s, o) {
      return s == null && (s = +(o > 2)), o && o < 3 && (s = Math.round(100 * s) + "%"), s;
    });
    return i[3] === 1 && (i.pop(), t = "hsl("), t + i.join(", ") + ")";
  }, toHexString: function(t) {
    var i = this._rgba.slice(), s = i.pop();
    return t && i.push(~~(255 * s)), "#" + r.map(i, function(o) {
      return ("0" + (o || 0).toString(16)).substr(-2);
    }).join("");
  }, toString: function() {
    return this.toRgbaString();
  } }), Ft.fn.parse.prototype = Ft.fn, xt.hsla.to = function(t) {
    if (t[0] == null || t[1] == null || t[2] == null) return [null, null, null, t[3]];
    var i, s = t[0] / 255, o = t[1] / 255, l = t[2] / 255, u = t[3], m = Math.max(s, o, l), f = Math.min(s, o, l), _ = m - f, w = m + f, S = 0.5 * w;
    return [Math.round(f === m ? 0 : s === m ? 60 * (o - l) / _ + 360 : o === m ? 60 * (l - s) / _ + 120 : 60 * (s - o) / _ + 240) % 360, _ === 0 ? 0 : S <= 0.5 ? _ / w : _ / (2 - w), S, u ?? 1];
  }, xt.hsla.from = function(t) {
    if (t[0] == null || t[1] == null || t[2] == null) return [null, null, null, t[3]];
    var i = t[0] / 360, s = t[1], o = t[2], l = t[3], u = o <= 0.5 ? o * (1 + s) : o + s - o * s, m = 2 * o - u;
    return [Math.round(255 * y(m, u, i + 1 / 3)), Math.round(255 * y(m, u, i)), Math.round(255 * y(m, u, i - 1 / 3)), l];
  }, zt(xt, function(t, i) {
    var s = i.props, o = i.cache, l = i.to, u = i.from;
    Ft.fn[t] = function(m) {
      if (l && !this[o] && (this[o] = l(this._rgba)), m === void 0) return this[o].slice();
      var f, _ = jt(m), w = _ === "array" || _ === "object" ? m : arguments, S = this[o].slice();
      return zt(s, function(k, x) {
        var M = w[_ === "object" ? k : x.idx];
        M == null && (M = S[x.idx]), S[x.idx] = D(M, x);
      }), u ? ((f = Ft(u(S)))[o] = S, f) : Ft(S);
    }, zt(s, function(m, f) {
      !Ft.fn[m] && (Ft.fn[m] = function(_) {
        var w, S, k, x, M = jt(_);
        return S = (w = this[x = m === "alpha" ? this._hsla ? "hsla" : "rgba" : t]())[f.idx], M === "undefined" ? S : (M === "function" && (M = jt(_ = _.call(this, S))), _ == null && f.empty ? this : (M === "string" && (k = bt.exec(_)) && (_ = S + parseFloat(k[2]) * (k[1] === "+" ? 1 : -1)), w[f.idx] = _, this[x](w)));
      });
    });
  }), Ft.hook = function(t) {
    zt(t.split(" "), function(i, s) {
      r.cssHooks[s] = { set: function(o, l) {
        var u;
        l !== "transparent" && (jt(l) !== "string" || (u = Qe(l))) && (l = (l = Ft(u || l)).toRgbaString()), o.style[s] = l;
      } }, r.fx.step[s] = function(o) {
        o.colorInit || (o.start = Ft(o.elem, s), o.end = Ft(o.end), o.colorInit = true), r.cssHooks[s].set(o.elem, o.start.transition(o.end, o.pos));
      };
    });
  }, Ft.hook("backgroundColor borderBottomColor borderLeftColor borderRightColor borderTopColor color columnRuleColor outlineColor textDecorationColor textEmphasisColor"), r.cssHooks.borderColor = { expand: function(t) {
    var i = {};
    return zt(["Top", "Right", "Bottom", "Left"], function(s, o) {
      i["border" + o + "Color"] = t;
    }), i;
  } }, De = r.Color.names = { aqua: "#00ffff", black: "#000000", blue: "#0000ff", fuchsia: "#ff00ff", gray: "#808080", green: "#008000", lime: "#00ff00", maroon: "#800000", navy: "#000080", olive: "#808000", purple: "#800080", red: "#ff0000", silver: "#c0c0c0", teal: "#008080", white: "#ffffff", yellow: "#ffff00", transparent: [null, null, null, 0], _default: "#ffffff" };
  var _e = "ui-effects-", ie = "ui-effects-style", Ae = "ui-effects-animated";
  r.effects = { effect: {} }, (function() {
    var t, i, s, o = ["add", "remove", "toggle"], l = { border: 1, borderBottom: 1, borderColor: 1, borderLeft: 1, borderRight: 1, borderTop: 1, borderWidth: 1, margin: 1, padding: 1 };
    function u(m) {
      var f, _, w = m.ownerDocument.defaultView.getComputedStyle(m), S = {};
      for (_ = w.length; _--; ) f = w[_], typeof w[f] == "string" && (S[f.replace(/-([\da-z])/gi, function(k, x) {
        return x.toUpperCase();
      })] = w[f]);
      return S;
    }
    r.each(["borderLeftStyle", "borderRightStyle", "borderBottomStyle", "borderTopStyle"], function(m, f) {
      r.fx.step[f] = function(_) {
        (_.end === "none" || _.setAttr) && (_.pos !== 1 || _.setAttr) || (r.style(_.elem, f, _.end), _.setAttr = true);
      };
    }), r.effects.animateClass = function(m, f, _, w) {
      var S = r.speed(f, _, w);
      return this.queue(function() {
        var k, x = r(this), M = x.attr("class") || "", I = S.children ? x.find("*").addBack() : x;
        I = I.map(function() {
          return { el: r(this), start: u(this) };
        }), (k = function() {
          r.each(o, function(F, B) {
            m[B] && x[B + "Class"](m[B]);
          });
        })(), I = I.map(function() {
          return this.end = u(this.el[0]), this.diff = (function(F, B) {
            var Z, J, X = {};
            for (Z in B) J = B[Z], F[Z] === J || l[Z] || !r.fx.step[Z] && isNaN(parseFloat(J)) || (X[Z] = J);
            return X;
          })(this.start, this.end), this;
        }), x.attr("class", M), I = I.map(function() {
          var F = this, B = r.Deferred(), Z = r.extend({}, S, { queue: false, complete: function() {
            B.resolve(F);
          } });
          return this.el.animate(this.diff, Z), B.promise();
        }), r.when.apply(r, I.get()).done(function() {
          k(), r.each(arguments, function() {
            var F = this.el;
            r.each(this.diff, function(B) {
              F.css(B, "");
            });
          }), S.complete.call(x[0]);
        });
      });
    }, r.fn.extend({ addClass: (t = r.fn.addClass, function(m, f, _, w) {
      return f ? r.effects.animateClass.call(this, { add: m }, f, _, w) : t.apply(this, arguments);
    }), removeClass: (i = r.fn.removeClass, function(m, f, _, w) {
      return arguments.length > 1 ? r.effects.animateClass.call(this, { remove: m }, f, _, w) : i.apply(this, arguments);
    }), toggleClass: (s = r.fn.toggleClass, function(m, f, _, w, S) {
      return typeof f != "boolean" && f !== void 0 ? r.effects.animateClass.call(this, { toggle: m }, f, _, w) : _ ? r.effects.animateClass.call(this, f ? { add: m } : { remove: m }, _, w, S) : s.apply(this, arguments);
    }), switchClass: function(m, f, _, w, S) {
      return r.effects.animateClass.call(this, { add: f, remove: m }, _, w, S);
    } });
  })(), (function() {
    var t, i, s, o;
    function l(f, _, w, S) {
      return r.isPlainObject(f) && (_ = f, f = f.effect), f = { effect: f }, _ == null && (_ = {}), typeof _ == "function" && (S = _, w = null, _ = {}), (typeof _ == "number" || r.fx.speeds[_]) && (S = w, w = _, _ = {}), typeof w == "function" && (S = w, w = null), _ && r.extend(f, _), w = w || _.duration, f.duration = r.fx.off ? 0 : typeof w == "number" ? w : w in r.fx.speeds ? r.fx.speeds[w] : r.fx.speeds._default, f.complete = S || _.complete, f;
    }
    function u(f) {
      return !f || typeof f == "number" || !!r.fx.speeds[f] || typeof f == "string" && !r.effects.effect[f] || typeof f == "function" || typeof f == "object" && !f.effect;
    }
    function m(f, _) {
      var w = _.outerWidth(), S = _.outerHeight(), k = /^rect\((-?\d*\.?\d*px|-?\d+%|auto),?\s*(-?\d*\.?\d*px|-?\d+%|auto),?\s*(-?\d*\.?\d*px|-?\d+%|auto),?\s*(-?\d*\.?\d*px|-?\d+%|auto)\)$/.exec(f) || ["", 0, w, S, 0];
      return { top: parseFloat(k[1]) || 0, right: k[2] === "auto" ? w : parseFloat(k[2]), bottom: k[3] === "auto" ? S : parseFloat(k[3]), left: parseFloat(k[4]) || 0 };
    }
    r.expr && r.expr.pseudos && r.expr.pseudos.animated && (r.expr.pseudos.animated = (t = r.expr.pseudos.animated, function(f) {
      return !!r(f).data(Ae) || t(f);
    })), r.uiBackCompat === true && r.extend(r.effects, { save: function(f, _) {
      for (var w = 0, S = _.length; w < S; w++) _[w] !== null && f.data(_e + _[w], f[0].style[_[w]]);
    }, restore: function(f, _) {
      for (var w, S = 0, k = _.length; S < k; S++) _[S] !== null && (w = f.data(_e + _[S]), f.css(_[S], w));
    }, setMode: function(f, _) {
      return _ === "toggle" && (_ = f.is(":hidden") ? "show" : "hide"), _;
    }, createWrapper: function(f) {
      if (f.parent().is(".ui-effects-wrapper")) return f.parent();
      var _ = { width: f.outerWidth(true), height: f.outerHeight(true), float: f.css("float") }, w = r("<div></div>").addClass("ui-effects-wrapper").css({ fontSize: "100%", background: "transparent", border: "none", margin: 0, padding: 0 }), S = { width: f.width(), height: f.height() }, k = document.activeElement;
      try {
        k.id;
      } catch {
        k = document.body;
      }
      return f.wrap(w), (f[0] === k || r.contains(f[0], k)) && r(k).trigger("focus"), w = f.parent(), f.css("position") === "static" ? (w.css({ position: "relative" }), f.css({ position: "relative" })) : (r.extend(_, { position: f.css("position"), zIndex: f.css("z-index") }), r.each(["top", "left", "bottom", "right"], function(x, M) {
        _[M] = f.css(M), isNaN(parseInt(_[M], 10)) && (_[M] = "auto");
      }), f.css({ position: "relative", top: 0, left: 0, right: "auto", bottom: "auto" })), f.css(S), w.css(_).show();
    }, removeWrapper: function(f) {
      var _ = document.activeElement;
      return f.parent().is(".ui-effects-wrapper") && (f.parent().replaceWith(f), (f[0] === _ || r.contains(f[0], _)) && r(_).trigger("focus")), f;
    } }), r.extend(r.effects, { version: "1.14.2", define: function(f, _, w) {
      return w || (w = _, _ = "effect"), r.effects.effect[f] = w, r.effects.effect[f].mode = _, w;
    }, scaledDimensions: function(f, _, w) {
      if (_ === 0) return { height: 0, width: 0, outerHeight: 0, outerWidth: 0 };
      var S = w !== "horizontal" ? (_ || 100) / 100 : 1, k = w !== "vertical" ? (_ || 100) / 100 : 1;
      return { height: f.height() * k, width: f.width() * S, outerHeight: f.outerHeight() * k, outerWidth: f.outerWidth() * S };
    }, clipToBox: function(f) {
      return { width: f.clip.right - f.clip.left, height: f.clip.bottom - f.clip.top, left: f.clip.left, top: f.clip.top };
    }, unshift: function(f, _, w) {
      var S = f.queue();
      _ > 1 && S.splice.apply(S, [1, 0].concat(S.splice(_, w))), f.dequeue();
    }, saveStyle: function(f) {
      f.data(ie, f[0].style.cssText);
    }, restoreStyle: function(f) {
      f[0].style.cssText = f.data(ie) || "", f.removeData(ie);
    }, mode: function(f, _) {
      var w = f.is(":hidden");
      return _ === "toggle" && (_ = w ? "show" : "hide"), (w ? _ === "hide" : _ === "show") && (_ = "none"), _;
    }, getBaseline: function(f, _) {
      var w, S;
      switch (f[0]) {
        case "top":
          w = 0;
          break;
        case "middle":
          w = 0.5;
          break;
        case "bottom":
          w = 1;
          break;
        default:
          w = f[0] / _.height;
      }
      switch (f[1]) {
        case "left":
          S = 0;
          break;
        case "center":
          S = 0.5;
          break;
        case "right":
          S = 1;
          break;
        default:
          S = f[1] / _.width;
      }
      return { x: S, y: w };
    }, createPlaceholder: function(f) {
      var _, w = f.css("position"), S = f.position();
      return f.css({ marginTop: f.css("marginTop"), marginBottom: f.css("marginBottom"), marginLeft: f.css("marginLeft"), marginRight: f.css("marginRight") }).outerWidth(f.outerWidth()).outerHeight(f.outerHeight()), /^(static|relative)/.test(w) && (w = "absolute", _ = r("<" + f[0].nodeName + ">").insertAfter(f).css({ display: /^(inline|ruby)/.test(f.css("display")) ? "inline-block" : "block", visibility: "hidden", marginTop: f.css("marginTop"), marginBottom: f.css("marginBottom"), marginLeft: f.css("marginLeft"), marginRight: f.css("marginRight"), float: f.css("float") }).outerWidth(f.outerWidth()).outerHeight(f.outerHeight()).addClass("ui-effects-placeholder"), f.data(_e + "placeholder", _)), f.css({ position: w, left: S.left, top: S.top }), _;
    }, removePlaceholder: function(f) {
      var _ = _e + "placeholder", w = f.data(_);
      w && (w.remove(), f.removeData(_));
    }, cleanUp: function(f) {
      r.effects.restoreStyle(f), r.effects.removePlaceholder(f);
    }, setTransition: function(f, _, w, S) {
      return S = S || {}, r.each(_, function(k, x) {
        var M = f.cssUnit(x);
        M[0] > 0 && (S[x] = M[0] * w + M[1]);
      }), S;
    } }), r.fn.extend({ effect: function() {
      var f = l.apply(this, arguments), _ = r.effects.effect[f.effect], w = _.mode, S = f.queue, k = S || "fx", x = f.complete, M = f.mode, I = [], F = function(Z) {
        var J = r(this), X = r.effects.mode(J, M) || w;
        J.data(Ae, true), I.push(X), w && (X === "show" || X === w && X === "hide") && J.show(), w && X === "none" || r.effects.saveStyle(J), typeof Z == "function" && Z();
      };
      if (r.fx.off || !_) return M ? this[M](f.duration, x) : this.each(function() {
        x && x.call(this);
      });
      function B(Z) {
        var J = r(this);
        function X() {
          typeof x == "function" && x.call(J[0]), typeof Z == "function" && Z();
        }
        f.mode = I.shift(), r.uiBackCompat !== true || w ? f.mode === "none" ? (J[M](), X()) : _.call(J[0], f, function() {
          J.removeData(Ae), r.effects.cleanUp(J), f.mode === "hide" && J.hide(), X();
        }) : (J.is(":hidden") ? M === "hide" : M === "show") ? (J[M](), X()) : _.call(J[0], f, X);
      }
      return S === false ? this.each(F).each(B) : this.queue(k, F).queue(k, B);
    }, show: (i = r.fn.show, function(f) {
      if (u(f)) return i.apply(this, arguments);
      var _ = l.apply(this, arguments);
      return _.mode = "show", this.effect.call(this, _);
    }), hide: (s = r.fn.hide, function(f) {
      if (u(f)) return s.apply(this, arguments);
      var _ = l.apply(this, arguments);
      return _.mode = "hide", this.effect.call(this, _);
    }), toggle: (o = r.fn.toggle, function(f) {
      if (u(f) || typeof f == "boolean") return o.apply(this, arguments);
      var _ = l.apply(this, arguments);
      return _.mode = "toggle", this.effect.call(this, _);
    }), cssUnit: function(f) {
      var _ = this.css(f), w = [];
      return r.each(["em", "px", "%", "pt"], function(S, k) {
        _.indexOf(k) > 0 && (w = [parseFloat(_), k]);
      }), w;
    }, cssClip: function(f) {
      return f ? this.css("clip", "rect(" + f.top + "px " + f.right + "px " + f.bottom + "px " + f.left + "px)") : m(this.css("clip"), this);
    }, transfer: function(f, _) {
      var w = r(this), S = r(f.to), k = S.css("position") === "fixed", x = r("body"), M = k ? x.scrollTop() : 0, I = k ? x.scrollLeft() : 0, F = S.offset(), B = { top: F.top - M, left: F.left - I, height: S.innerHeight(), width: S.innerWidth() }, Z = w.offset(), J = r("<div class='ui-effects-transfer'></div>");
      J.appendTo("body").addClass(f.className).css({ top: Z.top - M, left: Z.left - I, height: w.innerHeight(), width: w.innerWidth(), position: k ? "fixed" : "absolute" }).animate(B, f.duration, f.easing, function() {
        J.remove(), typeof _ == "function" && _();
      });
    } }), r.fx.step.clip = function(f) {
      f.clipInit || (f.start = r(f.elem).cssClip(), typeof f.end == "string" && (f.end = m(f.end, f.elem)), f.clipInit = true), r(f.elem).cssClip({ top: f.pos * (f.end.top - f.start.top) + f.start.top, right: f.pos * (f.end.right - f.start.right) + f.start.right, bottom: f.pos * (f.end.bottom - f.start.bottom) + f.start.bottom, left: f.pos * (f.end.left - f.start.left) + f.start.left });
    };
  })(), ut = {}, r.each(["Quad", "Cubic", "Quart", "Quint", "Expo"], function(t, i) {
    ut[i] = function(s) {
      return Math.pow(s, t + 2);
    };
  }), r.extend(ut, { Sine: function(t) {
    return 1 - Math.cos(t * Math.PI / 2);
  }, Circ: function(t) {
    return 1 - Math.sqrt(1 - t * t);
  }, Elastic: function(t) {
    return t === 0 || t === 1 ? t : -Math.pow(2, 8 * (t - 1)) * Math.sin(((t - 1) * 80 - 7.5) * Math.PI / 15);
  }, Back: function(t) {
    return t * t * (3 * t - 2);
  }, Bounce: function(t) {
    for (var i, s = 4; t < ((i = Math.pow(2, --s)) - 1) / 11; ) ;
    return 1 / Math.pow(4, 3 - s) - 7.5625 * Math.pow((3 * i - 2) / 22 - t, 2);
  } }), r.each(ut, function(t, i) {
    r.easing["easeIn" + t] = i, r.easing["easeOut" + t] = function(s) {
      return 1 - i(1 - s);
    }, r.easing["easeInOut" + t] = function(s) {
      return s < 0.5 ? i(2 * s) / 2 : 1 - i(-2 * s + 2) / 2;
    };
  });
  var Ne = r.effects;
  r.effects.define("blind", "hide", function(t, i) {
    var s = { up: ["bottom", "top"], vertical: ["bottom", "top"], down: ["top", "bottom"], left: ["right", "left"], horizontal: ["right", "left"], right: ["left", "right"] }, o = r(this), l = t.direction || "up", u = o.cssClip(), m = { clip: r.extend({}, u) }, f = r.effects.createPlaceholder(o);
    m.clip[s[l][0]] = m.clip[s[l][1]], t.mode === "show" && (o.cssClip(m.clip), f && f.css(r.effects.clipToBox(m)), m.clip = u), f && f.animate(r.effects.clipToBox(m), t.duration, t.easing), o.animate(m, { queue: false, duration: t.duration, easing: t.easing, complete: i });
  }), r.effects.define("bounce", function(t, i) {
    var s, o, l, u = r(this), m = t.mode, f = m === "hide", _ = m === "show", w = t.direction || "up", S = t.distance, k = t.times || 5, x = 2 * k + (_ || f ? 1 : 0), M = t.duration / x, I = t.easing, F = w === "up" || w === "down" ? "top" : "left", B = w === "up" || w === "left", Z = 0, J = u.queue().length;
    for (r.effects.createPlaceholder(u), l = u.css(F), S || (S = u[F === "top" ? "outerHeight" : "outerWidth"]() / 3), _ && ((o = { opacity: 1 })[F] = l, u.css("opacity", 0).css(F, B ? -(2 * S) : 2 * S).animate(o, M, I)), f && (S /= Math.pow(2, k - 1)), (o = {})[F] = l; Z < k; Z++) (s = {})[F] = (B ? "-=" : "+=") + S, u.animate(s, M, I).animate(o, M, I), S = f ? 2 * S : S / 2;
    f && ((s = { opacity: 0 })[F] = (B ? "-=" : "+=") + S, u.animate(s, M, I)), u.queue(i), r.effects.unshift(u, J, x + 1);
  }), r.effects.define("clip", "hide", function(t, i) {
    var s, o = {}, l = r(this), u = t.direction || "vertical", m = u === "both", f = m || u === "horizontal", _ = m || u === "vertical";
    s = l.cssClip(), o.clip = { top: _ ? (s.bottom - s.top) / 2 : s.top, right: f ? (s.right - s.left) / 2 : s.right, bottom: _ ? (s.bottom - s.top) / 2 : s.bottom, left: f ? (s.right - s.left) / 2 : s.left }, r.effects.createPlaceholder(l), t.mode === "show" && (l.cssClip(o.clip), o.clip = s), l.animate(o, { queue: false, duration: t.duration, easing: t.easing, complete: i });
  }), r.effects.define("drop", "hide", function(t, i) {
    var s, o = r(this), l = t.mode, u = t.direction || "left", m = u === "up" || u === "down" ? "top" : "left", f = u === "up" || u === "left" ? "-=" : "+=", _ = { opacity: 0 };
    r.effects.createPlaceholder(o), s = t.distance || o[m === "top" ? "outerHeight" : "outerWidth"](true) / 2, _[m] = f + s, l === "show" && (o.css(_), _[m] = (f === "+=" ? "-=" : "+=") + s, _.opacity = 1), o.animate(_, { queue: false, duration: t.duration, easing: t.easing, complete: i });
  }), r.effects.define("explode", "hide", function(t, i) {
    var s, o, l, u, m, f, _ = t.pieces ? Math.round(Math.sqrt(t.pieces)) : 3, w = r(this), S = t.mode === "show", k = w.show().css("visibility", "hidden").offset(), x = Math.ceil(w.outerWidth() / _), M = Math.ceil(w.outerHeight() / _), I = [];
    function F() {
      I.push(this), I.length === _ * _ && (w.css({ visibility: "visible" }), r(I).remove(), i());
    }
    for (s = 0; s < _; s++) for (o = 0, u = k.top + s * M, f = s - (_ - 1) / 2; o < _; o++) l = k.left + o * x, m = o - (_ - 1) / 2, w.clone().appendTo("body").wrap("<div></div>").css({ position: "absolute", visibility: "visible", left: -o * x, top: -s * M }).parent().addClass("ui-effects-explode").css({ position: "absolute", overflow: "hidden", width: x, height: M, left: l + (S ? m * x : 0), top: u + (S ? f * M : 0), opacity: +!S }).animate({ left: l + (S ? 0 : m * x), top: u + (S ? 0 : f * M), opacity: +!!S }, t.duration || 500, t.easing, F);
  }), r.effects.define("fade", "toggle", function(t, i) {
    var s = t.mode === "show";
    r(this).css("opacity", +!s).animate({ opacity: +!!s }, { queue: false, duration: t.duration, easing: t.easing, complete: i });
  }), r.effects.define("fold", "hide", function(t, i) {
    var s = r(this), o = t.mode, l = t.size || 15, u = /([0-9]+)%/.exec(l), m = t.horizFirst ? ["right", "bottom"] : ["bottom", "right"], f = t.duration / 2, _ = r.effects.createPlaceholder(s), w = s.cssClip(), S = { clip: r.extend({}, w) }, k = { clip: r.extend({}, w) }, x = [w[m[0]], w[m[1]]], M = s.queue().length;
    u && (l = parseInt(u[1], 10) / 100 * x[+(o !== "hide")]), S.clip[m[0]] = l, k.clip[m[0]] = l, k.clip[m[1]] = 0, o === "show" && (s.cssClip(k.clip), _ && _.css(r.effects.clipToBox(k)), k.clip = w), s.queue(function(I) {
      _ && _.animate(r.effects.clipToBox(S), f, t.easing).animate(r.effects.clipToBox(k), f, t.easing), I();
    }).animate(S, f, t.easing).animate(k, f, t.easing).queue(i), r.effects.unshift(s, M, 4);
  }), r.effects.define("highlight", "show", function(t, i) {
    var s = r(this), o = { backgroundColor: s.css("backgroundColor") };
    t.mode === "hide" && (o.opacity = 0), r.effects.saveStyle(s), s.css({ backgroundImage: "none", backgroundColor: t.color || "#ffff99" }).animate(o, { queue: false, duration: t.duration, easing: t.easing, complete: i });
  }), r.effects.define("size", function(t, i) {
    var s, o, l, u = r(this), m = ["fontSize"], f = ["borderTopWidth", "borderBottomWidth", "paddingTop", "paddingBottom"], _ = ["borderLeftWidth", "borderRightWidth", "paddingLeft", "paddingRight"], w = t.mode, S = w !== "effect", k = t.scale || "both", x = t.origin || ["middle", "center"], M = u.css("position"), I = u.position(), F = r.effects.scaledDimensions(u), B = t.from || F, Z = t.to || r.effects.scaledDimensions(u, 0);
    r.effects.createPlaceholder(u), w === "show" && (l = B, B = Z, Z = l), o = { from: { y: B.height / F.height, x: B.width / F.width }, to: { y: Z.height / F.height, x: Z.width / F.width } }, (k === "box" || k === "both") && (o.from.y !== o.to.y && (B = r.effects.setTransition(u, f, o.from.y, B), Z = r.effects.setTransition(u, f, o.to.y, Z)), o.from.x !== o.to.x && (B = r.effects.setTransition(u, _, o.from.x, B), Z = r.effects.setTransition(u, _, o.to.x, Z))), (k === "content" || k === "both") && o.from.y !== o.to.y && (B = r.effects.setTransition(u, m, o.from.y, B), Z = r.effects.setTransition(u, m, o.to.y, Z)), x && (s = r.effects.getBaseline(x, F), B.top = (F.outerHeight - B.outerHeight) * s.y + I.top, B.left = (F.outerWidth - B.outerWidth) * s.x + I.left, Z.top = (F.outerHeight - Z.outerHeight) * s.y + I.top, Z.left = (F.outerWidth - Z.outerWidth) * s.x + I.left), delete B.outerHeight, delete B.outerWidth, u.css(B), (k === "content" || k === "both") && (f = f.concat(["marginTop", "marginBottom"]).concat(m), _ = _.concat(["marginLeft", "marginRight"]), u.find("*[width]").each(function() {
      var J = r(this), X = r.effects.scaledDimensions(J), it = { height: X.height * o.from.y, width: X.width * o.from.x, outerHeight: X.outerHeight * o.from.y, outerWidth: X.outerWidth * o.from.x }, st = { height: X.height * o.to.y, width: X.width * o.to.x, outerHeight: X.height * o.to.y, outerWidth: X.width * o.to.x };
      o.from.y !== o.to.y && (it = r.effects.setTransition(J, f, o.from.y, it), st = r.effects.setTransition(J, f, o.to.y, st)), o.from.x !== o.to.x && (it = r.effects.setTransition(J, _, o.from.x, it), st = r.effects.setTransition(J, _, o.to.x, st)), S && r.effects.saveStyle(J), J.css(it), J.animate(st, t.duration, t.easing, function() {
        S && r.effects.restoreStyle(J);
      });
    })), u.animate(Z, { queue: false, duration: t.duration, easing: t.easing, complete: function() {
      var J = u.offset();
      Z.opacity === 0 && u.css("opacity", B.opacity), S || (u.css("position", M === "static" ? "relative" : M).offset(J), r.effects.saveStyle(u)), i();
    } });
  }), r.effects.define("scale", function(t, i) {
    var s = r(this), o = t.mode, l = parseInt(t.percent, 10) || (parseInt(t.percent, 10) === 0 ? 0 : 100 * (o === "effect")), u = r.extend(true, { from: r.effects.scaledDimensions(s), to: r.effects.scaledDimensions(s, l, t.direction || "both"), origin: t.origin || ["middle", "center"] }, t);
    t.fade && (u.from.opacity = 1, u.to.opacity = 0), r.effects.effect.size.call(this, u, i);
  }), r.effects.define("puff", "hide", function(t, i) {
    var s = r.extend(true, {}, t, { fade: true, percent: parseInt(t.percent, 10) || 150 });
    r.effects.effect.scale.call(this, s, i);
  }), r.effects.define("pulsate", "show", function(t, i) {
    var s = r(this), o = t.mode, l = o === "show", u = 2 * (t.times || 5) + +!!(l || o === "hide"), m = t.duration / u, f = 0, _ = 1, w = s.queue().length;
    for ((l || !s.is(":visible")) && (s.css("opacity", 0).show(), f = 1); _ < u; _++) s.animate({ opacity: f }, m, t.easing), f = 1 - f;
    s.animate({ opacity: f }, m, t.easing), s.queue(i), r.effects.unshift(s, w, u + 1);
  }), r.effects.define("shake", function(t, i) {
    var s = 1, o = r(this), l = t.direction || "left", u = t.distance || 20, m = t.times || 3, f = 2 * m + 1, _ = Math.round(t.duration / f), w = l === "up" || l === "down" ? "top" : "left", S = l === "up" || l === "left", k = {}, x = {}, M = {}, I = o.queue().length;
    for (r.effects.createPlaceholder(o), k[w] = (S ? "-=" : "+=") + u, x[w] = (S ? "+=" : "-=") + 2 * u, M[w] = (S ? "-=" : "+=") + 2 * u, o.animate(k, _, t.easing); s < m; s++) o.animate(x, _, t.easing).animate(M, _, t.easing);
    o.animate(x, _, t.easing).animate(k, _ / 2, t.easing).queue(i), r.effects.unshift(o, I, f + 1);
  }), r.effects.define("slide", "show", function(t, i) {
    var s, o, l = r(this), u = { up: ["bottom", "top"], down: ["top", "bottom"], left: ["right", "left"], right: ["left", "right"] }, m = t.mode, f = t.direction || "left", _ = f === "up" || f === "down" ? "top" : "left", w = t.distance || l[_ === "top" ? "outerHeight" : "outerWidth"](true), S = {};
    r.effects.createPlaceholder(l), s = l.cssClip(), o = l.position()[_], S[_] = (f === "up" || f === "left" ? -1 : 1) * w + o, S.clip = l.cssClip(), S.clip[u[f][1]] = S.clip[u[f][0]], m === "show" && (l.cssClip(S.clip), l.css(_, S[_]), S.clip = s, S[_] = o), l.animate(S, { queue: false, duration: t.duration, easing: t.easing, complete: i });
  }), r.uiBackCompat === true && r.effects.define("transfer", function(t, i) {
    r(this).transfer(t, i);
  }), r.ui.focusable = function(t, i) {
    var s, o, l, u, m, f = t.nodeName.toLowerCase();
    return f === "area" ? (o = (s = t.parentNode).name, !!t.href && !!o && s.nodeName.toLowerCase() === "map" && (l = r("img[usemap='#" + o + "']")).length > 0 && l.is(":visible")) : (/^(input|select|textarea|button|object)$/.test(f) ? (u = !t.disabled) && (m = r(t).closest("fieldset")[0]) && (u = !m.disabled) : u = f === "a" && t.href || i, u && r(t).is(":visible") && r(t).css("visibility") === "visible");
  }, r.extend(r.expr.pseudos, { focusable: function(t) {
    return r.ui.focusable(t, r.attr(t, "tabindex") != null);
  } }), r.ui.focusable, r.ui.formResetMixin = { _formResetHandler: function() {
    var t = r(this);
    setTimeout(function() {
      var i = t.data("ui-form-reset-instances");
      r.each(i, function() {
        this.refresh();
      });
    });
  }, _bindFormResetHandler: function() {
    if (this.form = r(this.element.prop("form")), this.form.length) {
      var t = this.form.data("ui-form-reset-instances") || [];
      t.length || this.form.on("reset.ui-form-reset", this._formResetHandler), t.push(this), this.form.data("ui-form-reset-instances", t);
    }
  }, _unbindFormResetHandler: function() {
    if (this.form.length) {
      var t = this.form.data("ui-form-reset-instances");
      t.splice(r.inArray(this, t), 1), t.length ? this.form.data("ui-form-reset-instances", t) : this.form.removeData("ui-form-reset-instances").off("reset.ui-form-reset");
    }
  } }, r.escapeSelector || (r.escapeSelector = function(t) {
    return CSS.escape(t + "");
  }), r.fn.even && r.fn.odd || r.fn.extend({ even: function() {
    return this.filter(function(t) {
      return t % 2 == 0;
    });
  }, odd: function() {
    return this.filter(function(t) {
      return t % 2 == 1;
    });
  } }), r.ui.keyCode = { BACKSPACE: 8, COMMA: 188, DELETE: 46, DOWN: 40, END: 35, ENTER: 13, ESCAPE: 27, HOME: 36, LEFT: 37, PAGE_DOWN: 34, PAGE_UP: 33, PERIOD: 190, RIGHT: 39, SPACE: 32, TAB: 9, UP: 38 }, r.fn.labels = function() {
    var t, i, s, o, l;
    return this.length ? this[0].labels && this[0].labels.length ? this.pushStack(this[0].labels) : (o = this.eq(0).parents("label"), (s = this.attr("id")) && (l = (t = this.eq(0).parents().last()).add(t.length ? t.siblings() : this.siblings()), i = "label[for='" + CSS.escape(s) + "']", o = o.add(l.find(i).addBack(i))), this.pushStack(o)) : this.pushStack([]);
  }, r.fn.scrollParent = function(t) {
    var i = this.css("position"), s = i === "absolute", o = t ? /(auto|scroll|hidden)/ : /(auto|scroll)/, l = this.parents().filter(function() {
      var u = r(this);
      return (!s || u.css("position") !== "static") && o.test(u.css("overflow") + u.css("overflow-y") + u.css("overflow-x"));
    }).eq(0);
    return i !== "fixed" && l.length ? l : r(this[0].ownerDocument || document);
  }, r.extend(r.expr.pseudos, { tabbable: function(t) {
    var i = r.attr(t, "tabindex"), s = i != null;
    return (!s || i >= 0) && r.ui.focusable(t, s);
  } }), r.fn.extend({ uniqueId: (ce = 0, function() {
    return this.each(function() {
      this.id || (this.id = "ui-id-" + ++ce);
    });
  }), removeUniqueId: function() {
    return this.each(function() {
      /^ui-id-\d+$/.test(this.id) && r(this).removeAttr("id");
    });
  } }), r.widget("ui.accordion", { version: "1.14.2", options: { active: 0, animate: {}, classes: { "ui-accordion-header": "ui-corner-top", "ui-accordion-header-collapsed": "ui-corner-all", "ui-accordion-content": "ui-corner-bottom" }, collapsible: false, event: "click", header: function(t) {
    return t.find("> li > :first-child").add(t.find("> :not(li)").filter(function(i) {
      return i % 2 == 0;
    }));
  }, heightStyle: "auto", icons: { activeHeader: "ui-icon-triangle-1-s", header: "ui-icon-triangle-1-e" }, activate: null, beforeActivate: null }, hideProps: { borderTopWidth: "hide", borderBottomWidth: "hide", paddingTop: "hide", paddingBottom: "hide", height: "hide" }, showProps: { borderTopWidth: "show", borderBottomWidth: "show", paddingTop: "show", paddingBottom: "show", height: "show" }, _create: function() {
    var t = this.options;
    this.prevShow = this.prevHide = r(), this._addClass("ui-accordion", "ui-widget ui-helper-reset"), this.element.attr("role", "tablist"), t.collapsible || t.active !== false && t.active != null || (t.active = 0), this._processPanels(), t.active < 0 && (t.active += this.headers.length), this._refresh();
  }, _getCreateEventData: function() {
    return { header: this.active, panel: this.active.length ? this.active.next() : r() };
  }, _createIcons: function() {
    var t, i, s = this.options.icons;
    s && (t = r("<span>"), this._addClass(t, "ui-accordion-header-icon", "ui-icon " + s.header), t.prependTo(this.headers), i = this.active.children(".ui-accordion-header-icon"), this._removeClass(i, s.header)._addClass(i, null, s.activeHeader)._addClass(this.headers, "ui-accordion-icons"));
  }, _destroyIcons: function() {
    this._removeClass(this.headers, "ui-accordion-icons"), this.headers.children(".ui-accordion-header-icon").remove();
  }, _destroy: function() {
    var t;
    this.element.removeAttr("role"), this.headers.removeAttr("role aria-expanded aria-selected aria-controls tabIndex").removeUniqueId(), this._destroyIcons(), t = this.headers.next().css("display", "").removeAttr("role aria-hidden aria-labelledby").removeUniqueId(), this.options.heightStyle !== "content" && t.css("height", "");
  }, _setOption: function(t, i) {
    if (t === "active") {
      this._activate(i);
      return;
    }
    t === "event" && (this.options.event && this._off(this.headers, this.options.event), this._setupEvents(i)), this._super(t, i), t !== "collapsible" || i || this.options.active !== false || this._activate(0), t === "icons" && (this._destroyIcons(), i && this._createIcons());
  }, _setOptionDisabled: function(t) {
    this._super(t), this.element.attr("aria-disabled", t), this._toggleClass(null, "ui-state-disabled", !!t);
  }, _keydown: function(t) {
    if (!t.altKey && !t.ctrlKey) {
      var i = r.ui.keyCode, s = this.headers.length, o = this.headers.index(t.target), l = false;
      switch (t.keyCode) {
        case i.RIGHT:
        case i.DOWN:
          l = this.headers[(o + 1) % s];
          break;
        case i.LEFT:
        case i.UP:
          l = this.headers[(o - 1 + s) % s];
          break;
        case i.SPACE:
        case i.ENTER:
          this._eventHandler(t);
          break;
        case i.HOME:
          l = this.headers[0];
          break;
        case i.END:
          l = this.headers[s - 1];
      }
      l && (r(t.target).attr("tabIndex", -1), r(l).attr("tabIndex", 0), r(l).trigger("focus"), t.preventDefault());
    }
  }, _panelKeyDown: function(t) {
    t.keyCode === r.ui.keyCode.UP && t.ctrlKey && r(t.currentTarget).prev().trigger("focus");
  }, refresh: function() {
    var t = this.options;
    this._processPanels(), (t.active !== false || t.collapsible !== true) && this.headers.length ? t.active === false ? this._activate(0) : this.active.length && !r.contains(this.element[0], this.active[0]) ? this.headers.length === this.headers.find(".ui-state-disabled").length ? (t.active = false, this.active = r()) : this._activate(Math.max(0, t.active - 1)) : t.active = this.headers.index(this.active) : (t.active = false, this.active = r()), this._destroyIcons(), this._refresh();
  }, _processPanels: function() {
    var t = this.headers, i = this.panels;
    typeof this.options.header == "function" ? this.headers = this.options.header(this.element) : this.headers = this.element.find(this.options.header), this._addClass(this.headers, "ui-accordion-header ui-accordion-header-collapsed", "ui-state-default"), this.panels = this.headers.next().filter(":not(.ui-accordion-content-active)").hide(), this._addClass(this.panels, "ui-accordion-content", "ui-helper-reset ui-widget-content"), i && (this._off(t.not(this.headers)), this._off(i.not(this.panels)));
  }, _refresh: function() {
    var t, i = this.options, s = i.heightStyle, o = this.element.parent();
    this.active = this._findActive(i.active), this._addClass(this.active, "ui-accordion-header-active", "ui-state-active")._removeClass(this.active, "ui-accordion-header-collapsed"), this._addClass(this.active.next(), "ui-accordion-content-active"), this.active.next().show(), this.headers.attr("role", "tab").each(function() {
      var l = r(this), u = l.uniqueId().attr("id"), m = l.next(), f = m.uniqueId().attr("id");
      l.attr("aria-controls", f), m.attr("aria-labelledby", u);
    }).next().attr("role", "tabpanel"), this.headers.not(this.active).attr({ "aria-selected": "false", "aria-expanded": "false", tabIndex: -1 }).next().attr({ "aria-hidden": "true" }).hide(), this.active.length ? this.active.attr({ "aria-selected": "true", "aria-expanded": "true", tabIndex: 0 }).next().attr({ "aria-hidden": "false" }) : this.headers.eq(0).attr("tabIndex", 0), this._createIcons(), this._setupEvents(i.event), s === "fill" ? (t = o.height(), this.element.siblings(":visible").each(function() {
      var l = r(this), u = l.css("position");
      u !== "absolute" && u !== "fixed" && (t -= l.outerHeight(true));
    }), this.headers.each(function() {
      t -= r(this).outerHeight(true);
    }), this.headers.next().each(function() {
      r(this).height(Math.max(0, t - r(this).innerHeight() + r(this).height()));
    }).css("overflow", "auto")) : s === "auto" && (t = 0, this.headers.next().each(function() {
      var l = r(this).is(":visible");
      l || r(this).show(), t = Math.max(t, r(this).css("height", "").height()), l || r(this).hide();
    }).height(t));
  }, _activate: function(t) {
    var i = this._findActive(t)[0];
    i !== this.active[0] && (i = i || this.active[0], this._eventHandler({ target: i, currentTarget: i, preventDefault: r.noop }));
  }, _findActive: function(t) {
    return typeof t == "number" ? this.headers.eq(t) : r();
  }, _setupEvents: function(t) {
    var i = { keydown: "_keydown" };
    t && r.each(t.split(" "), function(s, o) {
      i[o] = "_eventHandler";
    }), this._off(this.headers.add(this.headers.next())), this._on(this.headers, i), this._on(this.headers.next(), { keydown: "_panelKeyDown" }), this._hoverable(this.headers), this._focusable(this.headers);
  }, _eventHandler: function(t) {
    var i, s, o = this.options, l = this.active, u = r(t.currentTarget), m = u[0] === l[0], f = m && o.collapsible, _ = f ? r() : u.next(), w = l.next(), S = { oldHeader: l, oldPanel: w, newHeader: f ? r() : u, newPanel: _ };
    t.preventDefault(), (!m || o.collapsible) && this._trigger("beforeActivate", t, S) !== false && (o.active = !f && this.headers.index(u), this.active = m ? r() : u, this._toggle(S), this._removeClass(l, "ui-accordion-header-active", "ui-state-active"), o.icons && (i = l.children(".ui-accordion-header-icon"), this._removeClass(i, null, o.icons.activeHeader)._addClass(i, null, o.icons.header)), m || (this._removeClass(u, "ui-accordion-header-collapsed")._addClass(u, "ui-accordion-header-active", "ui-state-active"), o.icons && (s = u.children(".ui-accordion-header-icon"), this._removeClass(s, null, o.icons.header)._addClass(s, null, o.icons.activeHeader)), this._addClass(u.next(), "ui-accordion-content-active")));
  }, _toggle: function(t) {
    var i = t.newPanel, s = this.prevShow.length ? this.prevShow : t.oldPanel;
    this.prevShow.add(this.prevHide).stop(true, true), this.prevShow = i, this.prevHide = s, this.options.animate ? this._animate(i, s, t) : (s.hide(), i.show(), this._toggleComplete(t)), s.attr({ "aria-hidden": "true" }), s.prev().attr({ "aria-selected": "false", "aria-expanded": "false" }), i.length && s.length ? s.prev().attr({ tabIndex: -1, "aria-expanded": "false" }) : i.length && this.headers.filter(function() {
      return parseInt(r(this).attr("tabIndex"), 10) === 0;
    }).attr("tabIndex", -1), i.attr("aria-hidden", "false").prev().attr({ "aria-selected": "true", "aria-expanded": "true", tabIndex: 0 });
  }, _animate: function(t, i, s) {
    var o, l, u, m = this, f = 0, _ = t.css("box-sizing"), w = t.length && (!i.length || t.index() < i.index()), S = this.options.animate || {}, k = w && S.down || S, x = function() {
      m._toggleComplete(s);
    };
    return typeof k == "number" && (u = k), typeof k == "string" && (l = k), l = l || k.easing || S.easing, u = u || k.duration || S.duration, i.length ? t.length ? (o = t.show().outerHeight(), i.animate(this.hideProps, { duration: u, easing: l, step: function(M, I) {
      I.now = Math.round(M);
    } }), void t.hide().animate(this.showProps, { duration: u, easing: l, complete: x, step: function(M, I) {
      I.now = Math.round(M), I.prop !== "height" ? _ === "content-box" && (f += I.now) : m.options.heightStyle !== "content" && (I.now = Math.round(o - i.outerHeight() - f), f = 0);
    } })) : i.animate(this.hideProps, u, l, x) : t.animate(this.showProps, u, l, x);
  }, _toggleComplete: function(t) {
    var i = t.oldPanel, s = i.prev();
    this._removeClass(i, "ui-accordion-content-active"), this._removeClass(s, "ui-accordion-header-active")._addClass(s, "ui-accordion-header-collapsed"), this._trigger("activate", null, t);
  } }), r.widget("ui.menu", { version: "1.14.2", defaultElement: "<ul>", delay: 300, options: { icons: { submenu: "ui-icon-caret-1-e" }, items: "> *", menus: "ul", position: { my: "left top", at: "right top" }, role: "menu", blur: null, focus: null, select: null }, _create: function() {
    this.activeMenu = this.element, this.mouseHandled = false, this.lastMousePosition = { x: null, y: null }, this.element.uniqueId().attr({ role: this.options.role, tabIndex: 0 }), this._addClass("ui-menu", "ui-widget ui-widget-content"), this._on({ "mousedown .ui-menu-item": function(t) {
      t.preventDefault(), this._activateItem(t);
    }, "click .ui-menu-item": function(t) {
      var i = r(t.target), s = r(this.document[0].activeElement);
      !this.mouseHandled && i.not(".ui-state-disabled").length && (this.select(t), t.isPropagationStopped() || (this.mouseHandled = true), i.has(".ui-menu").length ? this.expand(t) : !this.element.is(":focus") && s.closest(".ui-menu").length && (this.element.trigger("focus", [true]), this.active && this.active.parents(".ui-menu").length === 1 && clearTimeout(this.timer)));
    }, "mouseenter .ui-menu-item": "_activateItem", "mousemove .ui-menu-item": "_activateItem", mouseleave: "collapseAll", "mouseleave .ui-menu": "collapseAll", focus: function(t, i) {
      var s = this.active || this._menuItems().first();
      i || this.focus(t, s);
    }, blur: function(t) {
      this._delay(function() {
        r.contains(this.element[0], this.document[0].activeElement) || this.collapseAll(t);
      });
    }, keydown: "_keydown" }), this.refresh(), this._on(this.document, { click: function(t) {
      this._closeOnDocumentClick(t) && this.collapseAll(t, true), this.mouseHandled = false;
    } });
  }, _activateItem: function(t) {
    if (!this.previousFilter && (t.clientX !== this.lastMousePosition.x || t.clientY !== this.lastMousePosition.y)) {
      this.lastMousePosition = { x: t.clientX, y: t.clientY };
      var i = r(t.target).closest(".ui-menu-item"), s = r(t.currentTarget);
      !(i[0] !== s[0] || s.is(".ui-state-active")) && (this._removeClass(s.siblings().children(".ui-state-active"), null, "ui-state-active"), this.focus(t, s));
    }
  }, _destroy: function() {
    var t = this.element.find(".ui-menu-item").removeAttr("role aria-disabled").children(".ui-menu-item-wrapper").removeUniqueId().removeAttr("tabIndex role aria-haspopup");
    this.element.removeAttr("aria-activedescendant").find(".ui-menu").addBack().removeAttr("role aria-labelledby aria-expanded aria-hidden aria-disabled tabIndex").removeUniqueId().show(), t.children().each(function() {
      var i = r(this);
      i.data("ui-menu-submenu-caret") && i.remove();
    });
  }, _keydown: function(t) {
    var i, s, o, l, u = true;
    switch (t.keyCode) {
      case r.ui.keyCode.PAGE_UP:
        this.previousPage(t);
        break;
      case r.ui.keyCode.PAGE_DOWN:
        this.nextPage(t);
        break;
      case r.ui.keyCode.HOME:
        this._move("first", "first", t);
        break;
      case r.ui.keyCode.END:
        this._move("last", "last", t);
        break;
      case r.ui.keyCode.UP:
        this.previous(t);
        break;
      case r.ui.keyCode.DOWN:
        this.next(t);
        break;
      case r.ui.keyCode.LEFT:
        this.collapse(t);
        break;
      case r.ui.keyCode.RIGHT:
        this.active && !this.active.is(".ui-state-disabled") && this.expand(t);
        break;
      case r.ui.keyCode.ENTER:
      case r.ui.keyCode.SPACE:
        this._activate(t);
        break;
      case r.ui.keyCode.ESCAPE:
        this.collapse(t);
        break;
      default:
        u = false, s = this.previousFilter || "", l = false, o = t.keyCode >= 96 && t.keyCode <= 105 ? (t.keyCode - 96).toString() : String.fromCharCode(t.keyCode), clearTimeout(this.filterTimer), o === s ? l = true : o = s + o, i = this._filterMenuItems(o), (i = l && i.index(this.active.next()) !== -1 ? this.active.nextAll(".ui-menu-item") : i).length || (o = String.fromCharCode(t.keyCode), i = this._filterMenuItems(o)), i.length ? (this.focus(t, i), this.previousFilter = o, this.filterTimer = this._delay(function() {
          delete this.previousFilter;
        }, 1e3)) : delete this.previousFilter;
    }
    u && t.preventDefault();
  }, _activate: function(t) {
    this.active && !this.active.is(".ui-state-disabled") && (this.active.children("[aria-haspopup='true']").length ? this.expand(t) : this.select(t));
  }, refresh: function() {
    var t, i, s, o, l = this, u = this.options.icons.submenu, m = this.element.find(this.options.menus);
    this._toggleClass("ui-menu-icons", null, !!this.element.find(".ui-icon").length), i = m.filter(":not(.ui-menu)").hide().attr({ role: this.options.role, "aria-hidden": "true", "aria-expanded": "false" }).each(function() {
      var f = r(this), _ = f.prev(), w = r("<span>").data("ui-menu-submenu-caret", true);
      l._addClass(w, "ui-menu-icon", "ui-icon " + u), _.attr("aria-haspopup", "true").prepend(w), f.attr("aria-labelledby", _.attr("id"));
    }), this._addClass(i, "ui-menu", "ui-widget ui-widget-content ui-front"), (t = m.add(this.element).find(this.options.items)).not(".ui-menu-item").each(function() {
      var f = r(this);
      l._isDivider(f) && l._addClass(f, "ui-menu-divider", "ui-widget-content");
    }), o = (s = t.not(".ui-menu-item, .ui-menu-divider")).children().not(".ui-menu").uniqueId().attr({ tabIndex: -1, role: this._itemRole() }), this._addClass(s, "ui-menu-item")._addClass(o, "ui-menu-item-wrapper"), t.filter(".ui-state-disabled").attr("aria-disabled", "true"), this.active && !r.contains(this.element[0], this.active[0]) && this.blur();
  }, _itemRole: function() {
    return { menu: "menuitem", listbox: "option" }[this.options.role];
  }, _setOption: function(t, i) {
    if (t === "icons") {
      var s = this.element.find(".ui-menu-icon");
      this._removeClass(s, null, this.options.icons.submenu)._addClass(s, null, i.submenu);
    }
    this._super(t, i);
  }, _setOptionDisabled: function(t) {
    this._super(t), this.element.attr("aria-disabled", String(t)), this._toggleClass(null, "ui-state-disabled", !!t);
  }, focus: function(t, i) {
    var s, o, l;
    this.blur(t, t && t.type === "focus"), this._scrollIntoView(i), this.active = i.first(), o = this.active.children(".ui-menu-item-wrapper"), this._addClass(o, null, "ui-state-active"), this.options.role && this.element.attr("aria-activedescendant", o.attr("id")), l = this.active.parent().closest(".ui-menu-item").children(".ui-menu-item-wrapper"), this._addClass(l, null, "ui-state-active"), t && t.type === "keydown" ? this._close() : this.timer = this._delay(function() {
      this._close();
    }, this.delay), (s = i.children(".ui-menu")).length && t && /^mouse/.test(t.type) && this._startOpening(s), this.activeMenu = i.parent(), this._trigger("focus", t, { item: i });
  }, _scrollIntoView: function(t) {
    var i, s, o, l, u, m;
    this._hasScroll() && (i = parseFloat(r.css(this.activeMenu[0], "borderTopWidth")) || 0, s = parseFloat(r.css(this.activeMenu[0], "paddingTop")) || 0, o = t.offset().top - this.activeMenu.offset().top - i - s, l = this.activeMenu.scrollTop(), u = this.activeMenu.height(), m = t.outerHeight(), o < 0 ? this.activeMenu.scrollTop(l + o) : o + m > u && this.activeMenu.scrollTop(l + o - u + m));
  }, blur: function(t, i) {
    i || clearTimeout(this.timer), this.active && (this._removeClass(this.active.children(".ui-menu-item-wrapper"), null, "ui-state-active"), this._trigger("blur", t, { item: this.active }), this.active = null);
  }, _startOpening: function(t) {
    clearTimeout(this.timer), t.attr("aria-hidden") === "true" && (this.timer = this._delay(function() {
      this._close(), this._open(t);
    }, this.delay));
  }, _open: function(t) {
    var i = r.extend({ of: this.active }, this.options.position);
    clearTimeout(this.timer), this.element.find(".ui-menu").not(t.parents(".ui-menu")).hide().attr("aria-hidden", "true"), t.show().removeAttr("aria-hidden").attr("aria-expanded", "true").position(i);
  }, collapseAll: function(t, i) {
    clearTimeout(this.timer), this.timer = this._delay(function() {
      var s = i ? this.element : r(t && t.target).closest(this.element.find(".ui-menu"));
      s.length || (s = this.element), this._close(s), this.blur(t), this._removeClass(s.find(".ui-state-active"), null, "ui-state-active"), this.activeMenu = s;
    }, i ? 0 : this.delay);
  }, _close: function(t) {
    t || (t = this.active ? this.active.parent() : this.element), t.find(".ui-menu").hide().attr("aria-hidden", "true").attr("aria-expanded", "false");
  }, _closeOnDocumentClick: function(t) {
    return !r(t.target).closest(".ui-menu").length;
  }, _isDivider: function(t) {
    return !/[^\-\u2014\u2013\s]/.test(t.text());
  }, collapse: function(t) {
    var i = this.active && this.active.parent().closest(".ui-menu-item", this.element);
    i && i.length && (this._close(), this.focus(t, i));
  }, expand: function(t) {
    var i = this.active && this._menuItems(this.active.children(".ui-menu")).first();
    i && i.length && (this._open(i.parent()), this._delay(function() {
      this.focus(t, i);
    }));
  }, next: function(t) {
    this._move("next", "first", t);
  }, previous: function(t) {
    this._move("prev", "last", t);
  }, isFirstItem: function() {
    return this.active && !this.active.prevAll(".ui-menu-item").length;
  }, isLastItem: function() {
    return this.active && !this.active.nextAll(".ui-menu-item").length;
  }, _menuItems: function(t) {
    return (t || this.element).find(this.options.items).filter(".ui-menu-item");
  }, _move: function(t, i, s) {
    var o;
    this.active && (o = t === "first" || t === "last" ? this.active[t === "first" ? "prevAll" : "nextAll"](".ui-menu-item").last() : this.active[t + "All"](".ui-menu-item").first()), o && o.length && this.active || (o = this._menuItems(this.activeMenu)[i]()), this.focus(s, o);
  }, nextPage: function(t) {
    var i, s, o;
    if (!this.active) {
      this.next(t);
      return;
    }
    !this.isLastItem() && (this._hasScroll() ? (s = this.active.offset().top, o = this.element.innerHeight(), r.fn.jquery.indexOf("3.2.") === 0 && (o += this.element[0].offsetHeight - this.element.outerHeight()), this.active.nextAll(".ui-menu-item").each(function() {
      return (i = r(this)).offset().top - s - o < 0;
    }), this.focus(t, i)) : this.focus(t, this._menuItems(this.activeMenu)[this.active ? "last" : "first"]()));
  }, previousPage: function(t) {
    var i, s, o;
    if (!this.active) {
      this.next(t);
      return;
    }
    !this.isFirstItem() && (this._hasScroll() ? (s = this.active.offset().top, o = this.element.innerHeight(), r.fn.jquery.indexOf("3.2.") === 0 && (o += this.element[0].offsetHeight - this.element.outerHeight()), this.active.prevAll(".ui-menu-item").each(function() {
      return (i = r(this)).offset().top - s + o > 0;
    }), this.focus(t, i)) : this.focus(t, this._menuItems(this.activeMenu).first()));
  }, _hasScroll: function() {
    return this.element.outerHeight() < this.element.prop("scrollHeight");
  }, select: function(t) {
    this.active = this.active || r(t.target).closest(".ui-menu-item");
    var i = { item: this.active };
    this.active.has(".ui-menu").length || this.collapseAll(t, true), this._trigger("select", t, i);
  }, _filterMenuItems: function(t) {
    var i = RegExp("^" + t.replace(/[\-\[\]{}()*+?.,\\\^$|#\s]/g, "\\$&"), "i");
    return this.activeMenu.find(this.options.items).filter(".ui-menu-item").filter(function() {
      return i.test(String.prototype.trim.call(r(this).children(".ui-menu-item-wrapper").text()));
    });
  } }), r.widget("ui.autocomplete", { version: "1.14.2", defaultElement: "<input>", options: { appendTo: null, autoFocus: false, delay: 300, minLength: 1, position: { my: "left top", at: "left bottom", collision: "none" }, source: null, change: null, close: null, focus: null, open: null, response: null, search: null, select: null }, requestIndex: 0, pending: 0, liveRegionTimer: null, _create: function() {
    var t, i, s, o = this.element[0].nodeName.toLowerCase(), l = o === "textarea", u = o === "input";
    this.isMultiLine = l || !u && this.element.prop("contentEditable") === "true", this.valueMethod = this.element[l || u ? "val" : "text"], this.isNewMenu = true, this._addClass("ui-autocomplete-input"), this.element.attr("autocomplete", "off"), this._on(this.element, { keydown: function(m) {
      if (this.element.prop("readOnly")) {
        t = true, s = true, i = true;
        return;
      }
      t = false, s = false, i = false;
      var f = r.ui.keyCode;
      switch (m.keyCode) {
        case f.PAGE_UP:
          t = true, this._move("previousPage", m);
          break;
        case f.PAGE_DOWN:
          t = true, this._move("nextPage", m);
          break;
        case f.UP:
          t = true, this._keyEvent("previous", m);
          break;
        case f.DOWN:
          t = true, this._keyEvent("next", m);
          break;
        case f.ENTER:
          this.menu.active && (t = true, m.preventDefault(), this.menu.select(m));
          break;
        case f.TAB:
          this.menu.active && this.menu.select(m);
          break;
        case f.ESCAPE:
          this.menu.element.is(":visible") && (this.isMultiLine || this._value(this.term), this.close(m), m.preventDefault());
          break;
        default:
          i = true, this._searchTimeout(m);
      }
    }, keypress: function(m) {
      if (t) {
        t = false, (!this.isMultiLine || this.menu.element.is(":visible")) && m.preventDefault();
        return;
      }
      if (!i) {
        var f = r.ui.keyCode;
        switch (m.keyCode) {
          case f.PAGE_UP:
            this._move("previousPage", m);
            break;
          case f.PAGE_DOWN:
            this._move("nextPage", m);
            break;
          case f.UP:
            this._keyEvent("previous", m);
            break;
          case f.DOWN:
            this._keyEvent("next", m);
        }
      }
    }, input: function(m) {
      if (s) {
        s = false, m.preventDefault();
        return;
      }
      this._searchTimeout(m);
    }, focus: function() {
      this.selectedItem = null, this.previous = this._value();
    }, blur: function(m) {
      clearTimeout(this.searching), this.close(m), this._change(m);
    } }), this._initSource(), this.menu = r("<ul>").appendTo(this._appendTo()).menu({ role: null }).hide().menu("instance"), this._addClass(this.menu.element, "ui-autocomplete", "ui-front"), this._on(this.menu.element, { mousedown: function(m) {
      m.preventDefault();
    }, menufocus: function(m, f) {
      var _, w;
      if (this.isNewMenu && (this.isNewMenu = false, m.originalEvent && /^mouse/.test(m.originalEvent.type))) {
        this.menu.blur(), this.document.one("mousemove", function() {
          r(m.target).trigger(m.originalEvent);
        });
        return;
      }
      w = f.item.data("ui-autocomplete-item"), this._trigger("focus", m, { item: w }) !== false && m.originalEvent && /^key/.test(m.originalEvent.type) && this._value(w.value), (_ = f.item.attr("aria-label") || w.value) && String.prototype.trim.call(_).length && (clearTimeout(this.liveRegionTimer), this.liveRegionTimer = this._delay(function() {
        this.liveRegion.html(r("<div>").text(_));
      }, 100));
    }, menuselect: function(m, f) {
      var _ = f.item.data("ui-autocomplete-item"), w = this.previous;
      this.element[0] !== this.document[0].activeElement && (this.element.trigger("focus"), this.previous = w), this._trigger("select", m, { item: _ }) !== false && this._value(_.value), this.term = this._value(), this.close(m), this.selectedItem = _;
    } }), this.liveRegion = r("<div>", { role: "status", "aria-live": "assertive", "aria-relevant": "additions" }).appendTo(this.document[0].body), this._addClass(this.liveRegion, null, "ui-helper-hidden-accessible"), this._on(this.window, { beforeunload: function() {
      this.element.removeAttr("autocomplete");
    } });
  }, _destroy: function() {
    clearTimeout(this.searching), this.element.removeAttr("autocomplete"), this.menu.element.remove(), this.liveRegion.remove();
  }, _setOption: function(t, i) {
    this._super(t, i), t === "source" && this._initSource(), t === "appendTo" && this.menu.element.appendTo(this._appendTo()), t === "disabled" && i && this.xhr && this.xhr.abort();
  }, _isEventTargetInWidget: function(t) {
    var i = this.menu.element[0];
    return t.target === this.element[0] || t.target === i || r.contains(i, t.target);
  }, _closeOnClickOutside: function(t) {
    this._isEventTargetInWidget(t) || this.close();
  }, _appendTo: function() {
    var t = this.options.appendTo;
    return t && (t = t.jquery || t.nodeType ? r(t) : this.document.find(t).eq(0)), t && t[0] || (t = this.element.closest(".ui-front, dialog")), t.length || (t = this.document[0].body), t;
  }, _initSource: function() {
    var t, i, s = this;
    Array.isArray(this.options.source) ? (t = this.options.source, this.source = function(o, l) {
      l(r.ui.autocomplete.filter(t, o.term));
    }) : typeof this.options.source == "string" ? (i = this.options.source, this.source = function(o, l) {
      s.xhr && s.xhr.abort(), s.xhr = r.ajax({ url: i, data: o, dataType: "json", success: function(u) {
        l(u);
      }, error: function() {
        l([]);
      } });
    }) : this.source = this.options.source;
  }, _searchTimeout: function(t) {
    clearTimeout(this.searching), this.searching = this._delay(function() {
      var i = this.term === this._value(), s = this.menu.element.is(":visible"), o = t.altKey || t.ctrlKey || t.metaKey || t.shiftKey;
      i && (!i || s || o) || (this.selectedItem = null, this.search(null, t));
    }, this.options.delay);
  }, search: function(t, i) {
    return t = t ?? this._value(), this.term = this._value(), t.length < this.options.minLength ? this.close(i) : this._trigger("search", i) !== false ? this._search(t) : void 0;
  }, _search: function(t) {
    this.pending++, this._addClass("ui-autocomplete-loading"), this.cancelSearch = false, this.source({ term: t }, this._response());
  }, _response: function() {
    var t = ++this.requestIndex;
    return function(i) {
      t === this.requestIndex && this.__response(i), this.pending--, this.pending || this._removeClass("ui-autocomplete-loading");
    }.bind(this);
  }, __response: function(t) {
    t && (t = this._normalize(t)), this._trigger("response", null, { content: t }), !this.options.disabled && t && t.length && !this.cancelSearch ? (this._suggest(t), this._trigger("open")) : this._close();
  }, close: function(t) {
    this.cancelSearch = true, this._close(t);
  }, _close: function(t) {
    this._off(this.document, "mousedown"), this.menu.element.is(":visible") && (this.menu.element.hide(), this.menu.blur(), this.isNewMenu = true, this._trigger("close", t));
  }, _change: function(t) {
    this.previous !== this._value() && this._trigger("change", t, { item: this.selectedItem });
  }, _normalize: function(t) {
    return t.length && t[0].label && t[0].value ? t : r.map(t, function(i) {
      return typeof i == "string" ? { label: i, value: i } : r.extend({}, i, { label: i.label || i.value, value: i.value || i.label });
    });
  }, _suggest: function(t) {
    var i = this.menu.element.empty();
    this._renderMenu(i, t), this.isNewMenu = true, this.menu.refresh(), i.show(), this._resizeMenu(), i.position(r.extend({ of: this.element }, this.options.position)), this.options.autoFocus && this.menu.next(), this._on(this.document, { mousedown: "_closeOnClickOutside" });
  }, _resizeMenu: function() {
    var t = this.menu.element;
    t.outerWidth(Math.max(t.width("").outerWidth() + 1, this.element.outerWidth()));
  }, _renderMenu: function(t, i) {
    var s = this;
    r.each(i, function(o, l) {
      s._renderItemData(t, l);
    });
  }, _renderItemData: function(t, i) {
    return this._renderItem(t, i).data("ui-autocomplete-item", i);
  }, _renderItem: function(t, i) {
    return r("<li>").append(r("<div>").text(i.label)).appendTo(t);
  }, _move: function(t, i) {
    if (!this.menu.element.is(":visible")) {
      this.search(null, i);
      return;
    }
    if (this.menu.isFirstItem() && /^previous/.test(t) || this.menu.isLastItem() && /^next/.test(t)) {
      this.isMultiLine || this._value(this.term), this.menu.blur();
      return;
    }
    this.menu[t](i);
  }, widget: function() {
    return this.menu.element;
  }, _value: function() {
    return this.valueMethod.apply(this.element, arguments);
  }, _keyEvent: function(t, i) {
    (!this.isMultiLine || this.menu.element.is(":visible")) && (this._move(t, i), i.preventDefault());
  } }), r.extend(r.ui.autocomplete, { escapeRegex: function(t) {
    return t.replace(/[\-\[\]{}()*+?.,\\\^$|#\s]/g, "\\$&");
  }, filter: function(t, i) {
    var s = RegExp(r.ui.autocomplete.escapeRegex(i), "i");
    return r.grep(t, function(o) {
      return s.test(o.label || o.value || o);
    });
  } }), r.widget("ui.autocomplete", r.ui.autocomplete, { options: { messages: { noResults: "No search results.", results: function(t) {
    return t + (t > 1 ? " results are" : " result is") + " available, use up and down arrow keys to navigate.";
  } } }, __response: function(t) {
    var i;
    this._superApply(arguments), !this.options.disabled && !this.cancelSearch && (i = t && t.length ? this.options.messages.results(t.length) : this.options.messages.noResults, clearTimeout(this.liveRegionTimer), this.liveRegionTimer = this._delay(function() {
      this.liveRegion.html(r("<div>").text(i));
    }, 100));
  } }), r.ui.autocomplete;
  var Y = /ui-corner-([a-z]){2,6}/g;
  function z() {
    this._curInst = null, this._keyEvent = false, this._disabledInputs = [], this._datepickerShowing = false, this._inDialog = false, this._mainDivId = "ui-datepicker-div", this._inlineClass = "ui-datepicker-inline", this._appendClass = "ui-datepicker-append", this._triggerClass = "ui-datepicker-trigger", this._dialogClass = "ui-datepicker-dialog", this._disableClass = "ui-datepicker-disabled", this._unselectableClass = "ui-datepicker-unselectable", this._currentClass = "ui-datepicker-current-day", this._dayOverClass = "ui-datepicker-days-cell-over", this.regional = [], this.regional[""] = { closeText: "Done", prevText: "Prev", nextText: "Next", currentText: "Today", monthNames: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"], monthNamesShort: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], dayNames: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], dayNamesShort: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], dayNamesMin: ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"], weekHeader: "Wk", dateFormat: "mm/dd/yy", firstDay: 0, isRTL: false, showMonthAfterYear: false, yearSuffix: "", selectMonthLabel: "Select month", selectYearLabel: "Select year" }, this._defaults = { showOn: "focus", showAnim: "fadeIn", showOptions: {}, defaultDate: null, appendText: "", buttonText: "...", buttonImage: "", buttonImageOnly: false, hideIfNoPrevNext: false, navigationAsDateFormat: false, gotoCurrent: false, changeMonth: false, changeYear: false, yearRange: "c-10:c+10", showOtherMonths: false, selectOtherMonths: false, showWeek: false, calculateWeek: this.iso8601Week, shortYearCutoff: "+10", minDate: null, maxDate: null, duration: "fast", beforeShowDay: null, beforeShow: null, onSelect: null, onChangeMonthYear: null, onClose: null, onUpdateDatepicker: null, numberOfMonths: 1, showCurrentAtPos: 0, stepMonths: 1, stepBigMonths: 12, altField: "", altFormat: "", constrainInput: true, showButtonPanel: false, autoSize: false, disabled: false }, r.extend(this._defaults, this.regional[""]), this.regional.en = r.extend(true, {}, this.regional[""]), this.regional["en-US"] = r.extend(true, {}, this.regional.en), this.dpDiv = e(r("<div id='" + this._mainDivId + "' class='ui-datepicker ui-widget ui-widget-content ui-helper-clearfix ui-corner-all'></div>"));
  }
  function e(t) {
    var i = "button, .ui-datepicker-prev, .ui-datepicker-next, .ui-datepicker-calendar td a";
    return t.on("mouseout", i, function() {
      r(this).removeClass("ui-state-hover"), this.className.indexOf("ui-datepicker-prev") !== -1 && r(this).removeClass("ui-datepicker-prev-hover"), this.className.indexOf("ui-datepicker-next") !== -1 && r(this).removeClass("ui-datepicker-next-hover");
    }).on("mouseover", i, n);
  }
  function n() {
    r.datepicker._isDisabledDatepicker(Kt.inline ? Kt.dpDiv.parent()[0] : Kt.input[0]) || (r(this).parents(".ui-datepicker-calendar").find("a").removeClass("ui-state-hover"), r(this).addClass("ui-state-hover"), this.className.indexOf("ui-datepicker-prev") !== -1 && r(this).addClass("ui-datepicker-prev-hover"), this.className.indexOf("ui-datepicker-next") !== -1 && r(this).addClass("ui-datepicker-next-hover"));
  }
  function a(t, i) {
    for (var s in r.extend(t, i), i) i[s] == null && (t[s] = i[s]);
    return t;
  }
  r.widget("ui.controlgroup", { version: "1.14.2", defaultElement: "<div>", options: { direction: "horizontal", disabled: null, onlyVisible: true, items: { button: "input[type=button], input[type=submit], input[type=reset], button, a", controlgroupLabel: ".ui-controlgroup-label", checkboxradio: "input[type='checkbox'], input[type='radio']", selectmenu: "select", spinner: ".ui-spinner-input" } }, _create: function() {
    this._enhance();
  }, _enhance: function() {
    this.element.attr("role", "toolbar"), this.refresh();
  }, _destroy: function() {
    this._callChildMethod("destroy"), this.childWidgets.removeData("ui-controlgroup-data"), this.element.removeAttr("role"), this.options.items.controlgroupLabel && this.element.find(this.options.items.controlgroupLabel).find(".ui-controlgroup-label-contents").contents().unwrap();
  }, _initWidgets: function() {
    var t = this, i = [];
    r.each(this.options.items, function(s, o) {
      var l, u = {};
      if (o) {
        if (s === "controlgroupLabel") {
          (l = t.element.find(o)).each(function() {
            var m = r(this);
            !m.children(".ui-controlgroup-label-contents").length && m.contents().wrapAll("<span class='ui-controlgroup-label-contents'></span>");
          }), t._addClass(l, null, "ui-widget ui-widget-content ui-state-default"), i = i.concat(l.get());
          return;
        }
        r.fn[s] && (u = t["_" + s + "Options"] ? t["_" + s + "Options"]("middle") : { classes: {} }, t.element.find(o).each(function() {
          var m = r(this), f = m[s]("instance"), _ = r.widget.extend({}, u);
          if (s !== "button" || !m.parent(".ui-spinner").length) {
            f || (f = m[s]()[s]("instance")), f && (_.classes = t._resolveClassesValues(_.classes, f)), m[s](_);
            var w = m[s]("widget");
            r.data(w[0], "ui-controlgroup-data", f || m[s]("instance")), i.push(w[0]);
          }
        }));
      }
    }), this.childWidgets = r(r.uniqueSort(i)), this._addClass(this.childWidgets, "ui-controlgroup-item");
  }, _callChildMethod: function(t) {
    this.childWidgets.each(function() {
      var i = r(this).data("ui-controlgroup-data");
      i && i[t] && i[t]();
    });
  }, _updateCornerClass: function(t, i) {
    var s = this._buildSimpleOptions(i, "label").classes.label;
    this._removeClass(t, null, "ui-corner-top ui-corner-bottom ui-corner-left ui-corner-right ui-corner-all"), this._addClass(t, null, s);
  }, _buildSimpleOptions: function(t, i) {
    var s = this.options.direction === "vertical", o = { classes: {} };
    return o.classes[i] = { middle: "", first: "ui-corner-" + (s ? "top" : "left"), last: "ui-corner-" + (s ? "bottom" : "right"), only: "ui-corner-all" }[t], o;
  }, _spinnerOptions: function(t) {
    var i = this._buildSimpleOptions(t, "ui-spinner");
    return i.classes["ui-spinner-up"] = "", i.classes["ui-spinner-down"] = "", i;
  }, _buttonOptions: function(t) {
    return this._buildSimpleOptions(t, "ui-button");
  }, _checkboxradioOptions: function(t) {
    return this._buildSimpleOptions(t, "ui-checkboxradio-label");
  }, _selectmenuOptions: function(t) {
    var i = this.options.direction === "vertical";
    return { width: !!i && "auto", classes: { middle: { "ui-selectmenu-button-open": "", "ui-selectmenu-button-closed": "" }, first: { "ui-selectmenu-button-open": "ui-corner-" + (i ? "top" : "tl"), "ui-selectmenu-button-closed": "ui-corner-" + (i ? "top" : "left") }, last: { "ui-selectmenu-button-open": i ? "" : "ui-corner-tr", "ui-selectmenu-button-closed": "ui-corner-" + (i ? "bottom" : "right") }, only: { "ui-selectmenu-button-open": "ui-corner-top", "ui-selectmenu-button-closed": "ui-corner-all" } }[t] };
  }, _resolveClassesValues: function(t, i) {
    var s = {};
    return r.each(t, function(o) {
      var l = i.options.classes[o] || "";
      l = String.prototype.trim.call(l.replace(Y, "")), s[o] = (l + " " + t[o]).replace(/\s+/g, " ");
    }), s;
  }, _setOption: function(t, i) {
    if (t === "direction" && this._removeClass("ui-controlgroup-" + this.options.direction), this._super(t, i), t === "disabled") {
      this._callChildMethod(i ? "disable" : "enable");
      return;
    }
    this.refresh();
  }, refresh: function() {
    var t, i = this;
    this._addClass("ui-controlgroup ui-controlgroup-" + this.options.direction), this.options.direction === "horizontal" && this._addClass(null, "ui-helper-clearfix"), this._initWidgets(), t = this.childWidgets, this.options.onlyVisible && (t = t.filter(":visible")), t.length && (r.each(["first", "last"], function(s, o) {
      var l = t[o]().data("ui-controlgroup-data");
      if (l && i["_" + l.widgetName + "Options"]) {
        var u = i["_" + l.widgetName + "Options"](t.length === 1 ? "only" : o);
        u.classes = i._resolveClassesValues(u.classes, l), l.element[l.widgetName](u);
      } else i._updateCornerClass(t[o](), o);
    }), this._callChildMethod("refresh"));
  } }), r.widget("ui.checkboxradio", [r.ui.formResetMixin, { version: "1.14.2", options: { disabled: null, label: null, icon: true, classes: { "ui-checkboxradio-label": "ui-corner-all", "ui-checkboxradio-icon": "ui-corner-all" } }, _getCreateOptions: function() {
    var t, i, s, o = this._super() || {};
    return this._readType(), i = this.element.labels(), this.label = r(i[i.length - 1]), this.label.length || r.error("No label found for checkboxradio widget"), this.originalLabel = "", (s = this.label.contents().not(this.element[0])).length && (this.originalLabel += s.clone().wrapAll("<div></div>").parent().html()), this.originalLabel && (o.label = this.originalLabel), (t = this.element[0].disabled) != null && (o.disabled = t), o;
  }, _create: function() {
    var t = this.element[0].checked;
    this._bindFormResetHandler(), this.options.disabled == null && (this.options.disabled = this.element[0].disabled), this._setOption("disabled", this.options.disabled), this._addClass("ui-checkboxradio", "ui-helper-hidden-accessible"), this._addClass(this.label, "ui-checkboxradio-label", "ui-button ui-widget"), this.type === "radio" && this._addClass(this.label, "ui-checkboxradio-radio-label"), this.options.label && this.options.label !== this.originalLabel ? this._updateLabel() : this.originalLabel && (this.options.label = this.originalLabel), this._enhance(), t && this._addClass(this.label, "ui-checkboxradio-checked", "ui-state-active"), this._on({ change: "_toggleClasses", focus: function() {
      this._addClass(this.label, null, "ui-state-focus ui-visual-focus");
    }, blur: function() {
      this._removeClass(this.label, null, "ui-state-focus ui-visual-focus");
    } });
  }, _readType: function() {
    var t = this.element[0].nodeName.toLowerCase();
    this.type = this.element[0].type, t === "input" && /radio|checkbox/.test(this.type) || r.error("Can't create checkboxradio on element.nodeName=" + t + " and element.type=" + this.type);
  }, _enhance: function() {
    this._updateIcon(this.element[0].checked);
  }, widget: function() {
    return this.label;
  }, _getRadioGroup: function() {
    var t, i = this.element[0].name, s = "input[name='" + CSS.escape(i) + "']";
    return i ? (this.form.length ? r(this.form[0].elements).filter(s) : r(s).filter(function() {
      return r(r(this).prop("form")).length === 0;
    })).not(this.element) : r([]);
  }, _toggleClasses: function() {
    var t = this.element[0].checked;
    this._toggleClass(this.label, "ui-checkboxradio-checked", "ui-state-active", t), this.options.icon && this.type === "checkbox" && this._toggleClass(this.icon, null, "ui-icon-check ui-state-checked", t)._toggleClass(this.icon, null, "ui-icon-blank", !t), this.type === "radio" && this._getRadioGroup().each(function() {
      var i = r(this).checkboxradio("instance");
      i && i._removeClass(i.label, "ui-checkboxradio-checked", "ui-state-active");
    });
  }, _destroy: function() {
    this._unbindFormResetHandler(), this.icon && (this.icon.remove(), this.iconSpace.remove());
  }, _setOption: function(t, i) {
    if (t !== "label" || i) {
      if (this._super(t, i), t === "disabled") {
        this._toggleClass(this.label, null, "ui-state-disabled", i), this.element[0].disabled = i;
        return;
      }
      this.refresh();
    }
  }, _updateIcon: function(t) {
    var i = "ui-icon ui-icon-background ";
    this.options.icon ? (this.icon || (this.icon = r("<span>"), this.iconSpace = r("<span> </span>"), this._addClass(this.iconSpace, "ui-checkboxradio-icon-space")), this.type === "checkbox" ? (i += t ? "ui-icon-check ui-state-checked" : "ui-icon-blank", this._removeClass(this.icon, null, t ? "ui-icon-blank" : "ui-icon-check")) : i += "ui-icon-blank", this._addClass(this.icon, "ui-checkboxradio-icon", i), t || this._removeClass(this.icon, null, "ui-icon-check ui-state-checked"), this.icon.prependTo(this.label).after(this.iconSpace)) : this.icon !== void 0 && (this.icon.remove(), this.iconSpace.remove(), delete this.icon);
  }, _updateLabel: function() {
    var t = this.label.contents().not(this.element[0]);
    this.icon && (t = t.not(this.icon[0])), this.iconSpace && (t = t.not(this.iconSpace[0])), t.remove(), this.label.append(this.options.label);
  }, refresh: function() {
    var t = this.element[0].checked, i = this.element[0].disabled;
    this._updateIcon(t), this._toggleClass(this.label, "ui-checkboxradio-checked", "ui-state-active", t), this.options.label !== null && this._updateLabel(), i !== this.options.disabled && this._setOptions({ disabled: i });
  } }]), r.ui.checkboxradio, r.widget("ui.button", { version: "1.14.2", defaultElement: "<button>", options: { classes: { "ui-button": "ui-corner-all" }, disabled: null, icon: null, iconPosition: "beginning", label: null, showLabel: true }, _getCreateOptions: function() {
    var t, i = this._super() || {};
    return this.isInput = this.element.is("input"), (t = this.element[0].disabled) != null && (i.disabled = t), this.originalLabel = this.isInput ? this.element.val() : this.element.html(), this.originalLabel && (i.label = this.originalLabel), i;
  }, _create: function() {
    !this.option.showLabel & !this.options.icon && (this.options.showLabel = true), this.options.disabled == null && (this.options.disabled = this.element[0].disabled || false), this.hasTitle = !!this.element.attr("title"), this.options.label && this.options.label !== this.originalLabel && (this.isInput ? this.element.val(this.options.label) : this.element.html(this.options.label)), this._addClass("ui-button", "ui-widget"), this._setOption("disabled", this.options.disabled), this._enhance(), this.element.is("a") && this._on({ keyup: function(t) {
      t.keyCode === r.ui.keyCode.SPACE && (t.preventDefault(), this.element[0].click ? this.element[0].click() : this.element.trigger("click"));
    } });
  }, _enhance: function() {
    this.element.is("button") || this.element.attr("role", "button"), this.options.icon && (this._updateIcon("icon", this.options.icon), this._updateTooltip());
  }, _updateTooltip: function() {
    this.title = this.element.attr("title"), this.options.showLabel || this.title || this.element.attr("title", this.options.label);
  }, _updateIcon: function(t, i) {
    var s = t !== "iconPosition", o = s ? this.options.iconPosition : i, l = o === "top" || o === "bottom";
    this.icon ? s && this._removeClass(this.icon, null, this.options.icon) : (this.icon = r("<span>"), this._addClass(this.icon, "ui-button-icon", "ui-icon"), this.options.showLabel || this._addClass("ui-button-icon-only")), s && this._addClass(this.icon, null, i), this._attachIcon(o), l ? (this._addClass(this.icon, null, "ui-widget-icon-block"), this.iconSpace && this.iconSpace.remove()) : (this.iconSpace || (this.iconSpace = r("<span> </span>"), this._addClass(this.iconSpace, "ui-button-icon-space")), this._removeClass(this.icon, null, "ui-wiget-icon-block"), this._attachIconSpace(o));
  }, _destroy: function() {
    this.element.removeAttr("role"), this.icon && this.icon.remove(), this.iconSpace && this.iconSpace.remove(), this.hasTitle || this.element.removeAttr("title");
  }, _attachIconSpace: function(t) {
    this.icon[/^(?:end|bottom)/.test(t) ? "before" : "after"](this.iconSpace);
  }, _attachIcon: function(t) {
    this.element[/^(?:end|bottom)/.test(t) ? "append" : "prepend"](this.icon);
  }, _setOptions: function(t) {
    var i = t.showLabel === void 0 ? this.options.showLabel : t.showLabel, s = t.icon === void 0 ? this.options.icon : t.icon;
    i || s || (t.showLabel = true), this._super(t);
  }, _setOption: function(t, i) {
    t === "icon" && (i ? this._updateIcon(t, i) : this.icon && (this.icon.remove(), this.iconSpace && this.iconSpace.remove())), t === "iconPosition" && this._updateIcon(t, i), t === "showLabel" && (this._toggleClass("ui-button-icon-only", null, !i), this._updateTooltip()), t === "label" && (this.isInput ? this.element.val(i) : (this.element.html(i), this.icon && (this._attachIcon(this.options.iconPosition), this._attachIconSpace(this.options.iconPosition)))), this._super(t, i), t === "disabled" && (this._toggleClass(null, "ui-state-disabled", i), this.element[0].disabled = i, i && this.element.trigger("blur"));
  }, refresh: function() {
    var t = this.element.is("input, button") ? this.element[0].disabled : this.element.hasClass("ui-button-disabled");
    t !== this.options.disabled && this._setOptions({ disabled: t }), this._updateTooltip();
  } }), r.uiBackCompat === true && (r.widget("ui.button", r.ui.button, { options: { text: true, icons: { primary: null, secondary: null } }, _create: function() {
    this.options.showLabel && !this.options.text && (this.options.showLabel = this.options.text), !this.options.showLabel && this.options.text && (this.options.text = this.options.showLabel), !this.options.icon && (this.options.icons.primary || this.options.icons.secondary) ? this.options.icons.primary ? this.options.icon = this.options.icons.primary : (this.options.icon = this.options.icons.secondary, this.options.iconPosition = "end") : this.options.icon && (this.options.icons.primary = this.options.icon), this._super();
  }, _setOption: function(t, i) {
    if (t === "text") {
      this._super("showLabel", i);
      return;
    }
    t === "showLabel" && (this.options.text = i), t === "icon" && (this.options.icons.primary = i), t === "icons" && (i.primary ? (this._super("icon", i.primary), this._super("iconPosition", "beginning")) : i.secondary && (this._super("icon", i.secondary), this._super("iconPosition", "end"))), this._superApply(arguments);
  } }), r.fn.button = (me = r.fn.button, function(t) {
    var i = typeof t == "string", s = Array.prototype.slice.call(arguments, 1), o = this;
    return i ? this.length || t !== "instance" ? this.each(function() {
      var l, u = r(this).attr("type"), m = r.data(this, "ui-" + (u !== "checkbox" && u !== "radio" ? "button" : "checkboxradio"));
      return t === "instance" ? (o = m, false) : m ? typeof m[t] != "function" || t.charAt(0) === "_" ? r.error("no such method '" + t + "' for button widget instance") : (l = m[t].apply(m, s)) !== m && l !== void 0 ? (o = l && l.jquery ? o.pushStack(l.get()) : l, false) : void 0 : r.error("cannot call methods on button prior to initialization; attempted to call method '" + t + "'");
    }) : o = void 0 : (s.length && (t = r.widget.extend.apply(null, [t].concat(s))), this.each(function() {
      var l = r(this).attr("type"), u = l !== "checkbox" && l !== "radio" ? "button" : "checkboxradio", m = r.data(this, "ui-" + u);
      if (m) m.option(t || {}), m._init && m._init();
      else {
        if (u === "button") {
          me.call(r(this), t);
          return;
        }
        r(this).checkboxradio(r.extend({ icon: false }, t));
      }
    })), o;
  }), r.fn.buttonset = function() {
    return r.ui.controlgroup || r.error("Controlgroup widget missing"), arguments[0] === "option" && arguments[1] === "items" && arguments[2] ? this.controlgroup.apply(this, [arguments[0], "items.button", arguments[2]]) : arguments[0] === "option" && arguments[1] === "items" ? this.controlgroup.apply(this, [arguments[0], "items.button"]) : (typeof arguments[0] == "object" && arguments[0].items && (arguments[0].items = { button: arguments[0].items }), this.controlgroup.apply(this, arguments));
  }), r.ui.button, r.extend(r.ui, { datepicker: { version: "1.14.2" } }), r.extend(z.prototype, { markerClassName: "hasDatepicker", maxRows: 4, _widgetDatepicker: function() {
    return this.dpDiv;
  }, setDefaults: function(t) {
    return a(this._defaults, t || {}), this;
  }, _attachDatepicker: function(t, i) {
    var s, o, l;
    o = (s = t.nodeName.toLowerCase()) === "div" || s === "span", t.id || (this.uuid += 1, t.id = "dp" + this.uuid), (l = this._newInst(r(t), o)).settings = r.extend({}, i || {}), s === "input" ? this._connectDatepicker(t, l) : o && this._inlineDatepicker(t, l);
  }, _newInst: function(t, i) {
    return { id: t[0].id.replace(/([^A-Za-z0-9_\-])/g, "\\\\$1"), input: t, selectedDay: 0, selectedMonth: 0, selectedYear: 0, drawMonth: 0, drawYear: 0, inline: i, dpDiv: i ? e(r("<div class='" + this._inlineClass + " ui-datepicker ui-widget ui-widget-content ui-helper-clearfix ui-corner-all'></div>")) : this.dpDiv };
  }, _connectDatepicker: function(t, i) {
    var s = r(t);
    i.append = r([]), i.trigger = r([]), !s.hasClass(this.markerClassName) && (this._attachments(s, i), s.addClass(this.markerClassName).on("keydown", this._doKeyDown).on("keypress", this._doKeyPress).on("keyup", this._doKeyUp), this._autoSize(i), r.data(t, "datepicker", i), i.settings.disabled && this._disableDatepicker(t));
  }, _attachments: function(t, i) {
    var s, o, l, u = this._get(i, "appendText"), m = this._get(i, "isRTL");
    i.append && i.append.remove(), u && (i.append = r("<span>").addClass(this._appendClass).text(u), t[m ? "before" : "after"](i.append)), t.off("focus", this._showDatepicker), i.trigger && i.trigger.remove(), ((s = this._get(i, "showOn")) === "focus" || s === "both") && t.on("focus", this._showDatepicker), (s === "button" || s === "both") && (o = this._get(i, "buttonText"), l = this._get(i, "buttonImage"), this._get(i, "buttonImageOnly") ? i.trigger = r("<img>").addClass(this._triggerClass).attr({ src: l, alt: o, title: o }) : (i.trigger = r("<button type='button'>").addClass(this._triggerClass), l ? i.trigger.html(r("<img>").attr({ src: l, alt: o, title: o })) : i.trigger.text(o)), t[m ? "before" : "after"](i.trigger), i.trigger.on("click", function() {
      return r.datepicker._datepickerShowing && r.datepicker._lastInput === t[0] ? r.datepicker._hideDatepicker() : (r.datepicker._datepickerShowing && r.datepicker._lastInput !== t[0] && r.datepicker._hideDatepicker(), r.datepicker._showDatepicker(t[0])), false;
    }));
  }, _autoSize: function(t) {
    if (this._get(t, "autoSize") && !t.inline) {
      var i, s, o, l, u = new Date(2009, 11, 20), m = this._get(t, "dateFormat");
      m.match(/[DM]/) && (i = function(f) {
        for (l = 0, s = 0, o = 0; l < f.length; l++) f[l].length > s && (s = f[l].length, o = l);
        return o;
      }, u.setMonth(i(this._get(t, m.match(/MM/) ? "monthNames" : "monthNamesShort"))), u.setDate(i(this._get(t, m.match(/DD/) ? "dayNames" : "dayNamesShort")) + 20 - u.getDay())), t.input.attr("size", this._formatDate(t, u).length);
    }
  }, _inlineDatepicker: function(t, i) {
    var s = r(t);
    !s.hasClass(this.markerClassName) && (s.addClass(this.markerClassName).append(i.dpDiv), r.data(t, "datepicker", i), this._setDate(i, this._getDefaultDate(i), true), this._updateDatepicker(i), this._updateAlternate(i), i.settings.disabled && this._disableDatepicker(t), i.dpDiv.css("display", "block"));
  }, _dialogDatepicker: function(t, i, s, o, l) {
    var u, m, f, _, w, S = this._dialogInst;
    return S || (this.uuid += 1, u = "dp" + this.uuid, this._dialogInput = r("<input type='text' id='" + u + "' style='position: absolute; top: -100px; width: 0px;'/>"), this._dialogInput.on("keydown", this._doKeyDown), r("body").append(this._dialogInput), (S = this._dialogInst = this._newInst(this._dialogInput, false)).settings = {}, r.data(this._dialogInput[0], "datepicker", S)), a(S.settings, o || {}), i = i && i.constructor === Date ? this._formatDate(S, i) : i, this._dialogInput.val(i), this._pos = l ? l.length ? l : [l.pageX, l.pageY] : null, this._pos || (m = document.documentElement.clientWidth, f = document.documentElement.clientHeight, _ = document.documentElement.scrollLeft || document.body.scrollLeft, w = document.documentElement.scrollTop || document.body.scrollTop, this._pos = [m / 2 - 100 + _, f / 2 - 150 + w]), this._dialogInput.css("left", this._pos[0] + 20 + "px").css("top", this._pos[1] + "px"), S.settings.onSelect = s, this._inDialog = true, this.dpDiv.addClass(this._dialogClass), this._showDatepicker(this._dialogInput[0]), r.blockUI && r.blockUI(this.dpDiv), r.data(this._dialogInput[0], "datepicker", S), this;
  }, _destroyDatepicker: function(t) {
    var i, s = r(t), o = r.data(t, "datepicker");
    s.hasClass(this.markerClassName) && (i = t.nodeName.toLowerCase(), r.removeData(t, "datepicker"), i === "input" ? (o.append.remove(), o.trigger.remove(), s.removeClass(this.markerClassName).off("focus", this._showDatepicker).off("keydown", this._doKeyDown).off("keypress", this._doKeyPress).off("keyup", this._doKeyUp)) : (i === "div" || i === "span") && s.removeClass(this.markerClassName).empty(), r.datepicker._hideDatepicker(), Kt === o && (Kt = null, this._curInst = null));
  }, _enableDatepicker: function(t) {
    var i, s, o = r(t), l = r.data(t, "datepicker");
    o.hasClass(this.markerClassName) && ((i = t.nodeName.toLowerCase()) === "input" ? (t.disabled = false, l.trigger.filter("button").each(function() {
      this.disabled = false;
    }).end().filter("img").css({ opacity: "1.0", cursor: "" })) : (i === "div" || i === "span") && ((s = o.children("." + this._inlineClass)).children().removeClass("ui-state-disabled"), s.find("select.ui-datepicker-month, select.ui-datepicker-year").prop("disabled", false)), this._disabledInputs = r.map(this._disabledInputs, function(u) {
      return u === t ? null : u;
    }));
  }, _disableDatepicker: function(t) {
    var i, s, o = r(t), l = r.data(t, "datepicker");
    o.hasClass(this.markerClassName) && ((i = t.nodeName.toLowerCase()) === "input" ? (t.disabled = true, l.trigger.filter("button").each(function() {
      this.disabled = true;
    }).end().filter("img").css({ opacity: "0.5", cursor: "default" })) : (i === "div" || i === "span") && ((s = o.children("." + this._inlineClass)).children().addClass("ui-state-disabled"), s.find("select.ui-datepicker-month, select.ui-datepicker-year").prop("disabled", true)), this._disabledInputs = r.map(this._disabledInputs, function(u) {
      return u === t ? null : u;
    }), this._disabledInputs[this._disabledInputs.length] = t);
  }, _isDisabledDatepicker: function(t) {
    if (!t) return false;
    for (var i = 0; i < this._disabledInputs.length; i++) if (this._disabledInputs[i] === t) return true;
    return false;
  }, _getInst: function(t) {
    try {
      return r.data(t, "datepicker");
    } catch {
      throw "Missing instance data for this datepicker";
    }
  }, _optionDatepicker: function(t, i, s) {
    var o, l, u, m, f = this._getInst(t);
    if (arguments.length == 2 && typeof i == "string") return i === "defaults" ? r.extend({}, r.datepicker._defaults) : f ? i === "all" ? r.extend({}, f.settings) : this._get(f, i) : null;
    o = i || {}, typeof i == "string" && ((o = {})[i] = s), f && (this._curInst === f && this._hideDatepicker(), l = this._getDateDatepicker(t, true), u = this._getMinMaxDate(f, "min"), m = this._getMinMaxDate(f, "max"), a(f.settings, o), u !== null && o.dateFormat !== void 0 && o.minDate === void 0 && (f.settings.minDate = this._formatDate(f, u)), m !== null && o.dateFormat !== void 0 && o.maxDate === void 0 && (f.settings.maxDate = this._formatDate(f, m)), "disabled" in o && (o.disabled ? this._disableDatepicker(t) : this._enableDatepicker(t)), this._attachments(r(t), f), this._autoSize(f), this._setDate(f, l), this._updateAlternate(f), this._updateDatepicker(f));
  }, _changeDatepicker: function(t, i, s) {
    this._optionDatepicker(t, i, s);
  }, _refreshDatepicker: function(t) {
    var i = this._getInst(t);
    i && this._updateDatepicker(i);
  }, _setDateDatepicker: function(t, i) {
    var s = this._getInst(t);
    s && (this._setDate(s, i), this._updateDatepicker(s), this._updateAlternate(s));
  }, _getDateDatepicker: function(t, i) {
    var s = this._getInst(t);
    return s && !s.inline && this._setDateFromField(s, i), s ? this._getDate(s) : null;
  }, _doKeyDown: function(t) {
    var i, s, o, l = r.datepicker._getInst(t.target), u = true, m = l.dpDiv.is(".ui-datepicker-rtl");
    if (l._keyEvent = true, r.datepicker._datepickerShowing) switch (t.keyCode) {
      case 9:
        r.datepicker._hideDatepicker(), u = false;
        break;
      case 13:
        return (o = r("td." + r.datepicker._dayOverClass + ":not(." + r.datepicker._currentClass + ")", l.dpDiv))[0] && r.datepicker._selectDay(t.target, l.selectedMonth, l.selectedYear, o[0]), (i = r.datepicker._get(l, "onSelect")) ? (s = r.datepicker._formatDate(l), i.apply(l.input ? l.input[0] : null, [s, l])) : r.datepicker._hideDatepicker(), false;
      case 27:
        r.datepicker._hideDatepicker();
        break;
      case 33:
        r.datepicker._adjustDate(t.target, t.ctrlKey ? -r.datepicker._get(l, "stepBigMonths") : -r.datepicker._get(l, "stepMonths"), "M");
        break;
      case 34:
        r.datepicker._adjustDate(t.target, t.ctrlKey ? +r.datepicker._get(l, "stepBigMonths") : +r.datepicker._get(l, "stepMonths"), "M");
        break;
      case 35:
        (t.ctrlKey || t.metaKey) && r.datepicker._clearDate(t.target), u = t.ctrlKey || t.metaKey;
        break;
      case 36:
        (t.ctrlKey || t.metaKey) && r.datepicker._gotoToday(t.target), u = t.ctrlKey || t.metaKey;
        break;
      case 37:
        (t.ctrlKey || t.metaKey) && r.datepicker._adjustDate(t.target, m ? 1 : -1, "D"), u = t.ctrlKey || t.metaKey, t.originalEvent.altKey && r.datepicker._adjustDate(t.target, t.ctrlKey ? -r.datepicker._get(l, "stepBigMonths") : -r.datepicker._get(l, "stepMonths"), "M");
        break;
      case 38:
        (t.ctrlKey || t.metaKey) && r.datepicker._adjustDate(t.target, -7, "D"), u = t.ctrlKey || t.metaKey;
        break;
      case 39:
        (t.ctrlKey || t.metaKey) && r.datepicker._adjustDate(t.target, m ? -1 : 1, "D"), u = t.ctrlKey || t.metaKey, t.originalEvent.altKey && r.datepicker._adjustDate(t.target, t.ctrlKey ? +r.datepicker._get(l, "stepBigMonths") : +r.datepicker._get(l, "stepMonths"), "M");
        break;
      case 40:
        (t.ctrlKey || t.metaKey) && r.datepicker._adjustDate(t.target, 7, "D"), u = t.ctrlKey || t.metaKey;
        break;
      default:
        u = false;
    }
    else t.keyCode === 36 && t.ctrlKey ? r.datepicker._showDatepicker(this) : u = false;
    u && (t.preventDefault(), t.stopPropagation());
  }, _doKeyPress: function(t) {
    var i, s, o = r.datepicker._getInst(t.target);
    if (r.datepicker._get(o, "constrainInput")) return i = r.datepicker._possibleChars(r.datepicker._get(o, "dateFormat")), s = String.fromCharCode(t.charCode == null ? t.keyCode : t.charCode), t.ctrlKey || t.metaKey || s < " " || !i || i.indexOf(s) > -1;
  }, _doKeyUp: function(t) {
    var i = r.datepicker._getInst(t.target);
    if (i.input.val() !== i.lastVal) try {
      r.datepicker.parseDate(r.datepicker._get(i, "dateFormat"), i.input ? i.input.val() : null, r.datepicker._getFormatConfig(i)) && (r.datepicker._setDateFromField(i), r.datepicker._updateAlternate(i), r.datepicker._updateDatepicker(i));
    } catch {
    }
    return true;
  }, _showDatepicker: function(t) {
    var i, s, o, l, u, m, f;
    (t = t.target || t).nodeName.toLowerCase() !== "input" && (t = r("input", t.parentNode)[0]), !r.datepicker._isDisabledDatepicker(t) && r.datepicker._lastInput !== t && (i = r.datepicker._getInst(t), r.datepicker._curInst && r.datepicker._curInst !== i && (r.datepicker._curInst.dpDiv.stop(true, true), i && r.datepicker._datepickerShowing && r.datepicker._hideDatepicker(r.datepicker._curInst.input[0])), (o = (s = r.datepicker._get(i, "beforeShow")) ? s.apply(t, [t, i]) : {}) !== false && (a(i.settings, o), i.lastVal = null, r.datepicker._lastInput = t, r.datepicker._setDateFromField(i), r.datepicker._inDialog && (t.value = ""), r.datepicker._pos || (r.datepicker._pos = r.datepicker._findPos(t), r.datepicker._pos[1] += t.offsetHeight), l = false, r(t).parents().each(function() {
      return !(l |= r(this).css("position") === "fixed");
    }), u = { left: r.datepicker._pos[0], top: r.datepicker._pos[1] }, r.datepicker._pos = null, i.dpDiv.empty(), i.dpDiv.css({ position: "absolute", display: "block", top: "-1000px" }), r.datepicker._updateDatepicker(i), u = r.datepicker._checkOffset(i, u, l), i.dpDiv.css({ position: r.datepicker._inDialog && r.blockUI ? "static" : l ? "fixed" : "absolute", display: "none", left: u.left + "px", top: u.top + "px" }), i.inline || (m = r.datepicker._get(i, "showAnim"), f = r.datepicker._get(i, "duration"), i.dpDiv.css("z-index", (function(_) {
      for (var w, S; _.length && _[0] !== document; ) {
        if (((w = _.css("position")) === "absolute" || w === "relative" || w === "fixed") && !isNaN(S = parseInt(_.css("zIndex"), 10)) && S !== 0) return S;
        _ = _.parent();
      }
      return 0;
    })(r(t)) + 1), r.datepicker._datepickerShowing = true, r.effects && r.effects.effect[m] ? i.dpDiv.show(m, r.datepicker._get(i, "showOptions"), f) : i.dpDiv[m || "show"](m ? f : null), r.datepicker._shouldFocusInput(i) && i.input.trigger("focus"), r.datepicker._curInst = i)));
  }, _updateDatepicker: function(t) {
    this.maxRows = 4, Kt = t, t.dpDiv.empty().append(this._generateHTML(t)), this._attachHandlers(t);
    var i, s = this._getNumberOfMonths(t), o = s[1], l = t.dpDiv.find("." + this._dayOverClass + " a"), u = r.datepicker._get(t, "onUpdateDatepicker");
    l.length > 0 && n.apply(l.get(0)), t.dpDiv.removeClass("ui-datepicker-multi-2 ui-datepicker-multi-3 ui-datepicker-multi-4").width(""), o > 1 && t.dpDiv.addClass("ui-datepicker-multi-" + o).css("width", 17 * o + "em"), t.dpDiv[(s[0] !== 1 || s[1] !== 1 ? "add" : "remove") + "Class"]("ui-datepicker-multi"), t.dpDiv[(this._get(t, "isRTL") ? "add" : "remove") + "Class"]("ui-datepicker-rtl"), t === r.datepicker._curInst && r.datepicker._datepickerShowing && r.datepicker._shouldFocusInput(t) && t.input.trigger("focus"), t.yearshtml && (i = t.yearshtml, setTimeout(function() {
      i === t.yearshtml && t.yearshtml && t.dpDiv.find("select.ui-datepicker-year").first().replaceWith(t.yearshtml), i = t.yearshtml = null;
    }, 0)), u && u.apply(t.input ? t.input[0] : null, [t]);
  }, _shouldFocusInput: function(t) {
    return t.input && t.input.is(":visible") && !t.input.is(":disabled");
  }, _checkOffset: function(t, i, s) {
    var o = t.dpDiv.outerWidth(), l = t.dpDiv.outerHeight(), u = t.input ? t.input.outerWidth() : 0, m = t.input ? t.input.outerHeight() : 0, f = document.documentElement.clientWidth + (s ? 0 : r(document).scrollLeft()), _ = document.documentElement.clientHeight + (s ? 0 : r(document).scrollTop());
    return i.left -= this._get(t, "isRTL") ? o - u : 0, i.left -= s && i.left === t.input.offset().left ? r(document).scrollLeft() : 0, i.top -= s && i.top === t.input.offset().top + m ? r(document).scrollTop() : 0, i.left -= Math.min(i.left, i.left + o > f && f > o ? Math.abs(i.left + o - f) : 0), i.top -= Math.min(i.top, i.top + l > _ && _ > l ? Math.abs(l + m) : 0), i;
  }, _findPos: function(t) {
    for (var i, s = this._getInst(t), o = this._get(s, "isRTL"); t && (t.type === "hidden" || t.nodeType !== 1 || r.expr.pseudos.hidden(t)); ) t = t[o ? "previousSibling" : "nextSibling"];
    return [(i = r(t).offset()).left, i.top];
  }, _hideDatepicker: function(t) {
    var i, s, o, l, u = this._curInst;
    u && (!t || u === r.data(t, "datepicker")) && this._datepickerShowing && (i = this._get(u, "showAnim"), s = this._get(u, "duration"), o = function() {
      r.datepicker._tidyDialog(u);
    }, r.effects && r.effects.effect[i] ? u.dpDiv.hide(i, r.datepicker._get(u, "showOptions"), s, o) : u.dpDiv[i === "slideDown" ? "slideUp" : i === "fadeIn" ? "fadeOut" : "hide"](i ? s : null, o), i || o(), this._datepickerShowing = false, (l = this._get(u, "onClose")) && l.apply(u.input ? u.input[0] : null, [u.input ? u.input.val() : "", u]), this._lastInput = null, this._inDialog && (this._dialogInput.css({ position: "absolute", left: "0", top: "-100px" }), r.blockUI && (r.unblockUI(), r("body").append(this.dpDiv))), this._inDialog = false);
  }, _tidyDialog: function(t) {
    t.dpDiv.removeClass(this._dialogClass).off(".ui-datepicker-calendar");
  }, _checkExternalClick: function(t) {
    if (r.datepicker._curInst) {
      var i = r(t.target), s = r.datepicker._getInst(i[0]);
      (i[0].id !== r.datepicker._mainDivId && i.parents("#" + r.datepicker._mainDivId).length === 0 && !i.hasClass(r.datepicker.markerClassName) && !i.closest("." + r.datepicker._triggerClass).length && r.datepicker._datepickerShowing && !(r.datepicker._inDialog && r.blockUI) || i.hasClass(r.datepicker.markerClassName) && r.datepicker._curInst !== s) && r.datepicker._hideDatepicker();
    }
  }, _adjustDate: function(t, i, s) {
    var o = r(t), l = this._getInst(o[0]);
    !this._isDisabledDatepicker(o[0]) && (this._adjustInstDate(l, i, s), this._updateDatepicker(l));
  }, _gotoToday: function(t) {
    var i, s = r(t), o = this._getInst(s[0]);
    this._get(o, "gotoCurrent") && o.currentDay ? (o.selectedDay = o.currentDay, o.drawMonth = o.selectedMonth = o.currentMonth, o.drawYear = o.selectedYear = o.currentYear) : (o.selectedDay = (i = /* @__PURE__ */ new Date()).getDate(), o.drawMonth = o.selectedMonth = i.getMonth(), o.drawYear = o.selectedYear = i.getFullYear()), this._notifyChange(o), this._adjustDate(s);
  }, _selectMonthYear: function(t, i, s) {
    var o = r(t), l = this._getInst(o[0]);
    l["selected" + (s === "M" ? "Month" : "Year")] = l["draw" + (s === "M" ? "Month" : "Year")] = parseInt(i.options[i.selectedIndex].value, 10), this._notifyChange(l), this._adjustDate(o);
  }, _selectDay: function(t, i, s, o) {
    var l, u = r(t);
    !(r(o).hasClass(this._unselectableClass) || this._isDisabledDatepicker(u[0])) && ((l = this._getInst(u[0])).selectedDay = l.currentDay = parseInt(r("a", o).attr("data-date")), l.selectedMonth = l.currentMonth = i, l.selectedYear = l.currentYear = s, this._selectDate(t, this._formatDate(l, l.currentDay, l.currentMonth, l.currentYear)));
  }, _clearDate: function(t) {
    var i = r(t);
    this._selectDate(i, "");
  }, _selectDate: function(t, i) {
    var s, o = r(t), l = this._getInst(o[0]);
    i = i ?? this._formatDate(l), l.input && l.input.val(i), this._updateAlternate(l), (s = this._get(l, "onSelect")) ? s.apply(l.input ? l.input[0] : null, [i, l]) : l.input && l.input.trigger("change"), l.inline ? this._updateDatepicker(l) : (this._hideDatepicker(), this._lastInput = l.input[0], typeof l.input[0] != "object" && l.input.trigger("focus"), this._lastInput = null);
  }, _updateAlternate: function(t) {
    var i, s, o, l = this._get(t, "altField");
    l && (i = this._get(t, "altFormat") || this._get(t, "dateFormat"), s = this._getDate(t), o = this.formatDate(i, s, this._getFormatConfig(t)), r(document).find(l).val(o));
  }, noWeekends: function(t) {
    var i = t.getDay();
    return [i > 0 && i < 6, ""];
  }, iso8601Week: function(t) {
    var i, s = new Date(t.getTime());
    return s.setDate(s.getDate() + 4 - (s.getDay() || 7)), i = s.getTime(), s.setMonth(0), s.setDate(1), Math.floor(Math.round((i - s) / 864e5) / 7) + 1;
  }, parseDate: function(t, i, s) {
    if (t == null || i == null) throw "Invalid arguments";
    if ((i = typeof i == "object" ? i.toString() : i + "") === "") return null;
    var o, l, u, m, f = 0, _ = (s ? s.shortYearCutoff : null) || this._defaults.shortYearCutoff, w = typeof _ != "string" ? _ : (/* @__PURE__ */ new Date()).getFullYear() % 100 + parseInt(_, 10), S = (s ? s.dayNamesShort : null) || this._defaults.dayNamesShort, k = (s ? s.dayNames : null) || this._defaults.dayNames, x = (s ? s.monthNamesShort : null) || this._defaults.monthNamesShort, M = (s ? s.monthNames : null) || this._defaults.monthNames, I = -1, F = -1, B = -1, Z = -1, J = false, X = function(wt) {
      var et = o + 1 < t.length && t.charAt(o + 1) === wt;
      return et && o++, et;
    }, it = function(wt) {
      var et = X(wt), Pt = wt === "@" ? 14 : wt === "!" ? 20 : wt === "y" && et ? 4 : wt === "o" ? 3 : 2, ee = RegExp("^\\d{" + (wt === "y" ? Pt : 1) + "," + Pt + "}"), vt = i.substring(f).match(ee);
      if (!vt) throw "Missing number at position " + f;
      return f += vt[0].length, parseInt(vt[0], 10);
    }, st = function(wt, et, Pt) {
      var ee = -1, vt = r.map(X(wt) ? Pt : et, function(Gt, Vt) {
        return [[Vt, Gt]];
      }).sort(function(Gt, Vt) {
        return -(Gt[1].length - Vt[1].length);
      });
      if (r.each(vt, function(Gt, Vt) {
        var pt = Vt[1];
        if (i.substr(f, pt.length).toLowerCase() === pt.toLowerCase()) return ee = Vt[0], f += pt.length, false;
      }), ee !== -1) return ee + 1;
      throw "Unknown name at position " + f;
    }, dt = function() {
      if (i.charAt(f) !== t.charAt(o)) throw "Unexpected literal at position " + f;
      f++;
    };
    for (o = 0; o < t.length; o++) if (J) t.charAt(o) !== "'" || X("'") ? dt() : J = false;
    else switch (t.charAt(o)) {
      case "d":
        B = it("d");
        break;
      case "D":
        st("D", S, k);
        break;
      case "o":
        Z = it("o");
        break;
      case "m":
        F = it("m");
        break;
      case "M":
        F = st("M", x, M);
        break;
      case "y":
        I = it("y");
        break;
      case "@":
        I = (m = new Date(it("@"))).getFullYear(), F = m.getMonth() + 1, B = m.getDate();
        break;
      case "!":
        I = (m = new Date((it("!") - this._ticksTo1970) / 1e4)).getFullYear(), F = m.getMonth() + 1, B = m.getDate();
        break;
      case "'":
        X("'") ? dt() : J = true;
        break;
      default:
        dt();
    }
    if (f < i.length && (u = i.substr(f), !/^\s+/.test(u))) throw "Extra/unparsed characters found in date: " + u;
    if (I === -1 ? I = (/* @__PURE__ */ new Date()).getFullYear() : I < 100 && (I += (/* @__PURE__ */ new Date()).getFullYear() - (/* @__PURE__ */ new Date()).getFullYear() % 100 + (I <= w ? 0 : -100)), Z > -1) {
      F = 1, B = Z;
      do {
        if (B <= (l = this._getDaysInMonth(I, F - 1))) break;
        F++, B -= l;
      } while (true);
    }
    if ((m = this._daylightSavingAdjust(new Date(I, F - 1, B))).getFullYear() !== I || m.getMonth() + 1 !== F || m.getDate() !== B) throw "Invalid date";
    return m;
  }, ATOM: "yy-mm-dd", COOKIE: "D, dd M yy", ISO_8601: "yy-mm-dd", RFC_822: "D, d M y", RFC_850: "DD, dd-M-y", RFC_1036: "D, d M y", RFC_1123: "D, d M yy", RFC_2822: "D, d M yy", RSS: "D, d M y", TICKS: "!", TIMESTAMP: "@", W3C: "yy-mm-dd", _ticksTo1970: (718685 + Math.floor(492.5) - Math.floor(19.7) + Math.floor(4.925)) * 864e9, formatDate: function(t, i, s) {
    if (!i) return "";
    var o, l = (s ? s.dayNamesShort : null) || this._defaults.dayNamesShort, u = (s ? s.dayNames : null) || this._defaults.dayNames, m = (s ? s.monthNamesShort : null) || this._defaults.monthNamesShort, f = (s ? s.monthNames : null) || this._defaults.monthNames, _ = function(M) {
      var I = o + 1 < t.length && t.charAt(o + 1) === M;
      return I && o++, I;
    }, w = function(M, I, F) {
      var B = "" + I;
      if (_(M)) for (; B.length < F; ) B = "0" + B;
      return B;
    }, S = function(M, I, F, B) {
      return _(M) ? B[I] : F[I];
    }, k = "", x = false;
    if (i) for (o = 0; o < t.length; o++) if (x) t.charAt(o) !== "'" || _("'") ? k += t.charAt(o) : x = false;
    else switch (t.charAt(o)) {
      case "d":
        k += w("d", i.getDate(), 2);
        break;
      case "D":
        k += S("D", i.getDay(), l, u);
        break;
      case "o":
        k += w("o", Math.round((new Date(i.getFullYear(), i.getMonth(), i.getDate()).getTime() - new Date(i.getFullYear(), 0, 0).getTime()) / 864e5), 3);
        break;
      case "m":
        k += w("m", i.getMonth() + 1, 2);
        break;
      case "M":
        k += S("M", i.getMonth(), m, f);
        break;
      case "y":
        k += _("y") ? i.getFullYear() : (i.getFullYear() % 100 < 10 ? "0" : "") + i.getFullYear() % 100;
        break;
      case "@":
        k += i.getTime();
        break;
      case "!":
        k += 1e4 * i.getTime() + this._ticksTo1970;
        break;
      case "'":
        _("'") ? k += "'" : x = true;
        break;
      default:
        k += t.charAt(o);
    }
    return k;
  }, _possibleChars: function(t) {
    var i, s = "", o = false, l = function(u) {
      var m = i + 1 < t.length && t.charAt(i + 1) === u;
      return m && i++, m;
    };
    for (i = 0; i < t.length; i++) if (o) t.charAt(i) !== "'" || l("'") ? s += t.charAt(i) : o = false;
    else switch (t.charAt(i)) {
      case "d":
      case "m":
      case "y":
      case "@":
        s += "0123456789";
        break;
      case "D":
      case "M":
        return null;
      case "'":
        l("'") ? s += "'" : o = true;
        break;
      default:
        s += t.charAt(i);
    }
    return s;
  }, _get: function(t, i) {
    return t.settings[i] !== void 0 ? t.settings[i] : this._defaults[i];
  }, _setDateFromField: function(t, i) {
    if (t.input.val() !== t.lastVal) {
      var s = this._get(t, "dateFormat"), o = t.lastVal = t.input ? t.input.val() : null, l = this._getDefaultDate(t), u = l, m = this._getFormatConfig(t);
      try {
        u = this.parseDate(s, o, m) || l;
      } catch {
        o = i ? "" : o;
      }
      t.selectedDay = u.getDate(), t.drawMonth = t.selectedMonth = u.getMonth(), t.drawYear = t.selectedYear = u.getFullYear(), t.currentDay = o ? u.getDate() : 0, t.currentMonth = o ? u.getMonth() : 0, t.currentYear = o ? u.getFullYear() : 0, this._adjustInstDate(t);
    }
  }, _getDefaultDate: function(t) {
    return this._restrictMinMax(t, this._determineDate(t, this._get(t, "defaultDate"), /* @__PURE__ */ new Date()));
  }, _determineDate: function(t, i, s) {
    var o, l = i == null || i === "" ? s : typeof i == "string" ? (function(u) {
      try {
        return r.datepicker.parseDate(r.datepicker._get(t, "dateFormat"), u, r.datepicker._getFormatConfig(t));
      } catch {
      }
      for (var m = (u.toLowerCase().match(/^c/) ? r.datepicker._getDate(t) : null) || /* @__PURE__ */ new Date(), f = m.getFullYear(), _ = m.getMonth(), w = m.getDate(), S = /([+\-]?[0-9]+)\s*(d|D|w|W|m|M|y|Y)?/g, k = S.exec(u); k; ) {
        switch (k[2] || "d") {
          case "d":
          case "D":
            w += parseInt(k[1], 10);
            break;
          case "w":
          case "W":
            w += 7 * parseInt(k[1], 10);
            break;
          case "m":
          case "M":
            _ += parseInt(k[1], 10), w = Math.min(w, r.datepicker._getDaysInMonth(f, _));
            break;
          case "y":
          case "Y":
            f += parseInt(k[1], 10), w = Math.min(w, r.datepicker._getDaysInMonth(f, _));
        }
        k = S.exec(u);
      }
      return new Date(f, _, w);
    })(i) : typeof i == "number" ? isNaN(i) ? s : ((o = /* @__PURE__ */ new Date()).setDate(o.getDate() + i), o) : new Date(i.getTime());
    return (l = l && l.toString() === "Invalid Date" ? s : l) && (l.setHours(0), l.setMinutes(0), l.setSeconds(0), l.setMilliseconds(0)), this._daylightSavingAdjust(l);
  }, _daylightSavingAdjust: function(t) {
    return t ? (t.setHours(t.getHours() > 12 ? t.getHours() + 2 : 0), t) : null;
  }, _setDate: function(t, i, s) {
    var o = !i, l = t.selectedMonth, u = t.selectedYear, m = this._restrictMinMax(t, this._determineDate(t, i, /* @__PURE__ */ new Date()));
    t.selectedDay = t.currentDay = m.getDate(), t.drawMonth = t.selectedMonth = t.currentMonth = m.getMonth(), t.drawYear = t.selectedYear = t.currentYear = m.getFullYear(), l === t.selectedMonth && u === t.selectedYear || s || this._notifyChange(t), this._adjustInstDate(t), t.input && t.input.val(o ? "" : this._formatDate(t));
  }, _getDate: function(t) {
    return !t.currentYear || t.input && t.input.val() === "" ? null : this._daylightSavingAdjust(new Date(t.currentYear, t.currentMonth, t.currentDay));
  }, _attachHandlers: function(t) {
    var i = this._get(t, "stepMonths"), s = "#" + t.id.replace(/\\\\/g, "\\");
    t.dpDiv.find("[data-handler]").map(function() {
      r(this).on(this.getAttribute("data-event"), { prev: function() {
        r.datepicker._adjustDate(s, -i, "M");
      }, next: function() {
        r.datepicker._adjustDate(s, +i, "M");
      }, hide: function() {
        r.datepicker._hideDatepicker();
      }, today: function() {
        r.datepicker._gotoToday(s);
      }, selectDay: function() {
        return r.datepicker._selectDay(s, +this.getAttribute("data-month"), +this.getAttribute("data-year"), this), false;
      }, selectMonth: function() {
        return r.datepicker._selectMonthYear(s, this, "M"), false;
      }, selectYear: function() {
        return r.datepicker._selectMonthYear(s, this, "Y"), false;
      } }[this.getAttribute("data-handler")]);
    });
  }, _generateHTML: function(t) {
    var i, s, o, l, u, m, f, _, w, S, k, x, M, I, F, B, Z, J, X, it, st, dt, wt, et, Pt, ee, vt, Gt, Vt, pt, Ht, Oe, ve, Nt, ae, ye, ke, le, Pe, He = /* @__PURE__ */ new Date(), ue = this._daylightSavingAdjust(new Date(He.getFullYear(), He.getMonth(), He.getDate())), L = this._get(t, "isRTL"), O = this._get(t, "showButtonPanel"), G = this._get(t, "hideIfNoPrevNext"), $ = this._get(t, "navigationAsDateFormat"), ct = this._getNumberOfMonths(t), rt = this._get(t, "showCurrentAtPos"), _t = this._get(t, "stepMonths"), ft = ct[0] !== 1 || ct[1] !== 1, gt = this._daylightSavingAdjust(t.currentDay ? new Date(t.currentYear, t.currentMonth, t.currentDay) : new Date(9999, 9, 9)), yt = this._getMinMaxDate(t, "min"), mt = this._getMinMaxDate(t, "max"), ht = t.drawMonth - rt, Dt = t.drawYear;
    if (ht < 0 && (ht += 12, Dt--), mt) for (i = this._daylightSavingAdjust(new Date(mt.getFullYear(), mt.getMonth() - ct[0] * ct[1] + 1, mt.getDate())), i = yt && i < yt ? yt : i; this._daylightSavingAdjust(new Date(Dt, ht, 1)) > i; ) --ht < 0 && (ht = 11, Dt--);
    for (t.drawMonth = ht, t.drawYear = Dt, s = this._get(t, "prevText"), s = $ ? this.formatDate(s, this._daylightSavingAdjust(new Date(Dt, ht - _t, 1)), this._getFormatConfig(t)) : s, o = this._canAdjustMonth(t, -1, Dt, ht) ? r("<a>").attr({ class: "ui-datepicker-prev ui-corner-all", "data-handler": "prev", "data-event": "click", title: s }).append(r("<span>").addClass("ui-icon ui-icon-circle-triangle-" + (L ? "e" : "w")).text(s))[0].outerHTML : G ? "" : r("<a>").attr({ class: "ui-datepicker-prev ui-corner-all ui-state-disabled", title: s }).append(r("<span>").addClass("ui-icon ui-icon-circle-triangle-" + (L ? "e" : "w")).text(s))[0].outerHTML, l = this._get(t, "nextText"), l = $ ? this.formatDate(l, this._daylightSavingAdjust(new Date(Dt, ht + _t, 1)), this._getFormatConfig(t)) : l, u = this._canAdjustMonth(t, 1, Dt, ht) ? r("<a>").attr({ class: "ui-datepicker-next ui-corner-all", "data-handler": "next", "data-event": "click", title: l }).append(r("<span>").addClass("ui-icon ui-icon-circle-triangle-" + (L ? "w" : "e")).text(l))[0].outerHTML : G ? "" : r("<a>").attr({ class: "ui-datepicker-next ui-corner-all ui-state-disabled", title: l }).append(r("<span>").attr("class", "ui-icon ui-icon-circle-triangle-" + (L ? "w" : "e")).text(l))[0].outerHTML, m = this._get(t, "currentText"), f = this._get(t, "gotoCurrent") && t.currentDay ? gt : ue, m = $ ? this.formatDate(m, f, this._getFormatConfig(t)) : m, _ = "", t.inline || (_ = r("<button>").attr({ type: "button", class: "ui-datepicker-close ui-state-default ui-priority-primary ui-corner-all", "data-handler": "hide", "data-event": "click" }).text(this._get(t, "closeText"))[0].outerHTML), w = "", O && (w = r("<div class='ui-datepicker-buttonpane ui-widget-content'>").append(L ? _ : "").append(this._isInRange(t, f) ? r("<button>").attr({ type: "button", class: "ui-datepicker-current ui-state-default ui-priority-secondary ui-corner-all", "data-handler": "today", "data-event": "click" }).text(m) : "").append(L ? "" : _)[0].outerHTML), S = isNaN(S = parseInt(this._get(t, "firstDay"), 10)) ? 0 : S, k = this._get(t, "showWeek"), x = this._get(t, "dayNames"), M = this._get(t, "dayNamesMin"), I = this._get(t, "monthNames"), F = this._get(t, "monthNamesShort"), B = this._get(t, "beforeShowDay"), Z = this._get(t, "showOtherMonths"), J = this._get(t, "selectOtherMonths"), X = this._getDefaultDate(t), it = "", dt = 0; dt < ct[0]; dt++) {
      for (et = 0, wt = "", this.maxRows = 4; et < ct[1]; et++) {
        if (Pt = this._daylightSavingAdjust(new Date(Dt, ht, t.selectedDay)), ee = " ui-corner-all", vt = "", ft) {
          if (vt += "<div class='ui-datepicker-group", ct[1] > 1) switch (et) {
            case 0:
              vt += " ui-datepicker-group-first", ee = " ui-corner-" + (L ? "right" : "left");
              break;
            case ct[1] - 1:
              vt += " ui-datepicker-group-last", ee = " ui-corner-" + (L ? "left" : "right");
              break;
            default:
              vt += " ui-datepicker-group-middle", ee = "";
          }
          vt += "'>";
        }
        for (vt += "<div class='ui-datepicker-header ui-widget-header ui-helper-clearfix" + ee + "'>" + (/all|left/.test(ee) && dt === 0 ? L ? u : o : "") + (/all|right/.test(ee) && dt === 0 ? L ? o : u : "") + this._generateMonthYearHeader(t, ht, Dt, yt, mt, dt > 0 || et > 0, I, F) + "</div><table class='ui-datepicker-calendar'><thead><tr>", Gt = k ? "<th class='ui-datepicker-week-col'>" + this._get(t, "weekHeader") + "</th>" : "", st = 0; st < 7; st++) Vt = (st + S) % 7, Gt += "<th scope='col'" + ((st + S + 6) % 7 >= 5 ? " class='ui-datepicker-week-end'" : "") + "><span title='" + x[Vt] + "'>" + M[Vt] + "</span></th>";
        for (vt += Gt + "</tr></thead><tbody>", pt = this._getDaysInMonth(Dt, ht), Dt === t.selectedYear && ht === t.selectedMonth && (t.selectedDay = Math.min(t.selectedDay, pt)), Oe = Math.ceil(((Ht = (this._getFirstDayOfMonth(Dt, ht) - S + 7) % 7) + pt) / 7), ve = ft && this.maxRows > Oe ? this.maxRows : Oe, this.maxRows = ve, Nt = this._daylightSavingAdjust(new Date(Dt, ht, 1 - Ht)), ae = 0; ae < ve; ae++) {
          for (vt += "<tr>", ye = k ? "<td class='ui-datepicker-week-col'>" + this._get(t, "calculateWeek")(Nt) + "</td>" : "", st = 0; st < 7; st++) ke = B ? B.apply(t.input ? t.input[0] : null, [Nt]) : [true, ""], Pe = (le = Nt.getMonth() !== ht) && !J || !ke[0] || yt && Nt < yt || mt && Nt > mt, ye += "<td class='" + ((st + S + 6) % 7 >= 5 ? " ui-datepicker-week-end" : "") + (le ? " ui-datepicker-other-month" : "") + (Nt.getTime() === Pt.getTime() && ht === t.selectedMonth && t._keyEvent || X.getTime() === Nt.getTime() && X.getTime() === Pt.getTime() ? " " + this._dayOverClass : "") + (Pe ? " " + this._unselectableClass + " ui-state-disabled" : "") + (le && !Z ? "" : " " + ke[1] + (Nt.getTime() === gt.getTime() ? " " + this._currentClass : "") + (Nt.getTime() === ue.getTime() ? " ui-datepicker-today" : "")) + "'" + ((!le || Z) && ke[2] ? " title='" + ke[2].replace(/'/g, "&#39;") + "'" : "") + (Pe ? "" : " data-handler='selectDay' data-event='click' data-month='" + Nt.getMonth() + "' data-year='" + Nt.getFullYear() + "'") + ">" + (le && !Z ? "&#xa0;" : Pe ? "<span class='ui-state-default'>" + Nt.getDate() + "</span>" : "<a class='ui-state-default" + (Nt.getTime() === ue.getTime() ? " ui-state-highlight" : "") + (Nt.getTime() === gt.getTime() ? " ui-state-active" : "") + (le ? " ui-priority-secondary" : "") + "' href='#' aria-current='" + (Nt.getTime() === gt.getTime() ? "true" : "false") + "' data-date='" + Nt.getDate() + "'>" + Nt.getDate() + "</a>") + "</td>", Nt.setDate(Nt.getDate() + 1), Nt = this._daylightSavingAdjust(Nt);
          vt += ye + "</tr>";
        }
        ++ht > 11 && (ht = 0, Dt++), vt += "</tbody></table>" + (ft ? "</div>" + (ct[0] > 0 && et === ct[1] - 1 ? "<div class='ui-datepicker-row-break'></div>" : "") : ""), wt += vt;
      }
      it += wt;
    }
    return it += w, t._keyEvent = false, it;
  }, _generateMonthYearHeader: function(t, i, s, o, l, u, m, f) {
    var _, w, S, k, x, M, I, F, B = this._get(t, "changeMonth"), Z = this._get(t, "changeYear"), J = this._get(t, "showMonthAfterYear"), X = this._get(t, "selectMonthLabel"), it = this._get(t, "selectYearLabel"), st = "<div class='ui-datepicker-title'>", dt = "";
    if (u || !B) dt += "<span class='ui-datepicker-month'>" + m[i] + "</span>";
    else {
      for (_ = o && o.getFullYear() === s, w = l && l.getFullYear() === s, dt += "<select class='ui-datepicker-month' aria-label='" + X + "' data-handler='selectMonth' data-event='change'>", S = 0; S < 12; S++) (!_ || S >= o.getMonth()) && (!w || S <= l.getMonth()) && (dt += "<option value='" + S + "'" + (S === i ? " selected='selected'" : "") + ">" + f[S] + "</option>");
      dt += "</select>";
    }
    if (J || (st += dt + (u || !(B && Z) ? "&#xa0;" : "")), !t.yearshtml) if (t.yearshtml = "", u || !Z) st += "<span class='ui-datepicker-year'>" + s + "</span>";
    else {
      for (k = this._get(t, "yearRange").split(":"), x = (/* @__PURE__ */ new Date()).getFullYear(), F = Math.max(I = (M = function(wt) {
        var et = wt.match(/c[+\-].*/) ? s + parseInt(wt.substring(1), 10) : wt.match(/[+\-].*/) ? x + parseInt(wt, 10) : parseInt(wt, 10);
        return isNaN(et) ? x : et;
      })(k[0]), M(k[1] || "")), I = o ? Math.max(I, o.getFullYear()) : I, F = l ? Math.min(F, l.getFullYear()) : F, t.yearshtml += "<select class='ui-datepicker-year' aria-label='" + it + "' data-handler='selectYear' data-event='change'>"; I <= F; I++) t.yearshtml += "<option value='" + I + "'" + (I === s ? " selected='selected'" : "") + ">" + I + "</option>";
      t.yearshtml += "</select>", st += t.yearshtml, t.yearshtml = null;
    }
    return st += this._get(t, "yearSuffix"), J && (st += (u || !(B && Z) ? "&#xa0;" : "") + dt), st += "</div>";
  }, _adjustInstDate: function(t, i, s) {
    var o = t.selectedYear + (s === "Y" ? i : 0), l = t.selectedMonth + (s === "M" ? i : 0), u = Math.min(t.selectedDay, this._getDaysInMonth(o, l)) + (s === "D" ? i : 0), m = this._restrictMinMax(t, this._daylightSavingAdjust(new Date(o, l, u)));
    t.selectedDay = m.getDate(), t.drawMonth = t.selectedMonth = m.getMonth(), t.drawYear = t.selectedYear = m.getFullYear(), (s === "M" || s === "Y") && this._notifyChange(t);
  }, _restrictMinMax: function(t, i) {
    var s = this._getMinMaxDate(t, "min"), o = this._getMinMaxDate(t, "max"), l = s && i < s ? s : i;
    return o && l > o ? o : l;
  }, _notifyChange: function(t) {
    var i = this._get(t, "onChangeMonthYear");
    i && i.apply(t.input ? t.input[0] : null, [t.selectedYear, t.selectedMonth + 1, t]);
  }, _getNumberOfMonths: function(t) {
    var i = this._get(t, "numberOfMonths");
    return i == null ? [1, 1] : typeof i == "number" ? [1, i] : i;
  }, _getMinMaxDate: function(t, i) {
    return this._determineDate(t, this._get(t, i + "Date"), null);
  }, _getDaysInMonth: function(t, i) {
    return 32 - this._daylightSavingAdjust(new Date(t, i, 32)).getDate();
  }, _getFirstDayOfMonth: function(t, i) {
    return new Date(t, i, 1).getDay();
  }, _canAdjustMonth: function(t, i, s, o) {
    var l = this._getNumberOfMonths(t), u = this._daylightSavingAdjust(new Date(s, o + (i < 0 ? i : l[0] * l[1]), 1));
    return i < 0 && u.setDate(this._getDaysInMonth(u.getFullYear(), u.getMonth())), this._isInRange(t, u);
  }, _isInRange: function(t, i) {
    var s, o, l = this._getMinMaxDate(t, "min"), u = this._getMinMaxDate(t, "max"), m = null, f = null, _ = this._get(t, "yearRange");
    return _ && (s = _.split(":"), o = (/* @__PURE__ */ new Date()).getFullYear(), m = parseInt(s[0], 10), f = parseInt(s[1], 10), s[0].match(/[+\-].*/) && (m += o), s[1].match(/[+\-].*/) && (f += o)), (!l || i.getTime() >= l.getTime()) && (!u || i.getTime() <= u.getTime()) && (!m || i.getFullYear() >= m) && (!f || i.getFullYear() <= f);
  }, _getFormatConfig: function(t) {
    var i = this._get(t, "shortYearCutoff");
    return { shortYearCutoff: i = typeof i != "string" ? i : (/* @__PURE__ */ new Date()).getFullYear() % 100 + parseInt(i, 10), dayNamesShort: this._get(t, "dayNamesShort"), dayNames: this._get(t, "dayNames"), monthNamesShort: this._get(t, "monthNamesShort"), monthNames: this._get(t, "monthNames") };
  }, _formatDate: function(t, i, s, o) {
    i || (t.currentDay = t.selectedDay, t.currentMonth = t.selectedMonth, t.currentYear = t.selectedYear);
    var l = i ? typeof i == "object" ? i : this._daylightSavingAdjust(new Date(o, s, i)) : this._daylightSavingAdjust(new Date(t.currentYear, t.currentMonth, t.currentDay));
    return this.formatDate(this._get(t, "dateFormat"), l, this._getFormatConfig(t));
  } }), r.fn.datepicker = function(t) {
    if (!this.length) return this;
    r.datepicker.initialized || (r(document).on("mousedown", r.datepicker._checkExternalClick), r.datepicker.initialized = true), r("#" + r.datepicker._mainDivId).length === 0 && r("body").append(r.datepicker.dpDiv);
    var i = Array.prototype.slice.call(arguments, 1);
    return typeof t == "string" && (t === "isDisabled" || t === "getDate" || t === "widget") || t === "option" && arguments.length == 2 && typeof arguments[1] == "string" ? r.datepicker["_" + t + "Datepicker"].apply(r.datepicker, [this[0]].concat(i)) : this.each(function() {
      typeof t == "string" ? r.datepicker["_" + t + "Datepicker"].apply(r.datepicker, [this].concat(i)) : r.datepicker._attachDatepicker(this, t);
    });
  }, r.datepicker = new z(), r.datepicker.initialized = false, r.datepicker.uuid = (/* @__PURE__ */ new Date()).getTime(), r.datepicker.version = "1.14.2", r.datepicker;
  var c = false;
  function p(t) {
    return function() {
      var i = this.element.val();
      t.apply(this, arguments), this._refresh(), i !== this.element.val() && this._trigger("change");
    };
  }
  r(document).on("mouseup", function() {
    c = false;
  }), r.widget("ui.mouse", { version: "1.14.2", options: { cancel: "input, textarea, button, select, option", distance: 1, delay: 0 }, _mouseInit: function() {
    var t = this;
    this.element.on("mousedown." + this.widgetName, function(i) {
      return t._mouseDown(i);
    }).on("click." + this.widgetName, function(i) {
      if (r.data(i.target, t.widgetName + ".preventClickEvent") === true) return r.removeData(i.target, t.widgetName + ".preventClickEvent"), i.stopImmediatePropagation(), false;
    }), this.started = false;
  }, _mouseDestroy: function() {
    this.element.off("." + this.widgetName), this._mouseMoveDelegate && this.document.off("mousemove." + this.widgetName, this._mouseMoveDelegate).off("mouseup." + this.widgetName, this._mouseUpDelegate);
  }, _mouseDown: function(t) {
    if (!c) {
      this._mouseMoved = false, this._mouseStarted && this._mouseUp(t), this._mouseDownEvent = t;
      var i = this, s = t.which === 1, o = typeof this.options.cancel == "string" && r(t.target).closest(this.options.cancel).length;
      return !(s && !o && this._mouseCapture(t)) || (this.mouseDelayMet = !this.options.delay, this.mouseDelayMet || (this._mouseDelayTimer = setTimeout(function() {
        i.mouseDelayMet = true;
      }, this.options.delay)), this._mouseDistanceMet(t) && this._mouseDelayMet(t) && (this._mouseStarted = this._mouseStart(t) !== false, !this._mouseStarted) ? t.preventDefault() : (r.data(t.target, this.widgetName + ".preventClickEvent") === true && r.removeData(t.target, this.widgetName + ".preventClickEvent"), this._mouseMoveDelegate = function(l) {
        return i._mouseMove(l);
      }, this._mouseUpDelegate = function(l) {
        return i._mouseUp(l);
      }, this.document.on("mousemove." + this.widgetName, this._mouseMoveDelegate).on("mouseup." + this.widgetName, this._mouseUpDelegate), t.preventDefault(), c = true), true);
    }
  }, _mouseMove: function(t) {
    if (this._mouseMoved && !t.which) {
      if (t.originalEvent.altKey || t.originalEvent.ctrlKey || t.originalEvent.metaKey || t.originalEvent.shiftKey) this.ignoreMissingWhich = true;
      else if (!this.ignoreMissingWhich) return this._mouseUp(t);
    }
    return (t.which || t.button) && (this._mouseMoved = true), this._mouseStarted ? (this._mouseDrag(t), t.preventDefault()) : (this._mouseDistanceMet(t) && this._mouseDelayMet(t) && (this._mouseStarted = this._mouseStart(this._mouseDownEvent, t) !== false, this._mouseStarted ? this._mouseDrag(t) : this._mouseUp(t)), !this._mouseStarted);
  }, _mouseUp: function(t) {
    this.document.off("mousemove." + this.widgetName, this._mouseMoveDelegate).off("mouseup." + this.widgetName, this._mouseUpDelegate), this._mouseStarted && (this._mouseStarted = false, t.target === this._mouseDownEvent.target && r.data(t.target, this.widgetName + ".preventClickEvent", true), this._mouseStop(t)), this._mouseDelayTimer && (clearTimeout(this._mouseDelayTimer), delete this._mouseDelayTimer), this.ignoreMissingWhich = false, c = false, t.preventDefault();
  }, _mouseDistanceMet: function(t) {
    return Math.max(Math.abs(this._mouseDownEvent.pageX - t.pageX), Math.abs(this._mouseDownEvent.pageY - t.pageY)) >= this.options.distance;
  }, _mouseDelayMet: function() {
    return this.mouseDelayMet;
  }, _mouseStart: function() {
  }, _mouseDrag: function() {
  }, _mouseStop: function() {
  }, _mouseCapture: function() {
    return true;
  } }), r.ui.plugin = { add: function(t, i, s) {
    var o, l = r.ui[t].prototype;
    for (o in s) l.plugins[o] = l.plugins[o] || [], l.plugins[o].push([i, s[o]]);
  }, call: function(t, i, s, o) {
    var l, u = t.plugins[i];
    if (u && (o || t.element[0].parentNode && t.element[0].parentNode.nodeType !== 11)) for (l = 0; l < u.length; l++) t.options[u[l][0]] && u[l][1].apply(t.element, s);
  } }, r.widget("ui.draggable", r.ui.mouse, { version: "1.14.2", widgetEventPrefix: "drag", options: { addClasses: true, appendTo: "parent", axis: false, connectToSortable: false, containment: false, cursor: "auto", cursorAt: false, grid: false, handle: false, helper: "original", iframeFix: false, opacity: false, refreshPositions: false, revert: false, revertDuration: 500, scope: "default", scroll: true, scrollSensitivity: 20, scrollSpeed: 20, snap: false, snapMode: "both", snapTolerance: 20, stack: false, zIndex: false, drag: null, start: null, stop: null }, _create: function() {
    this.options.helper === "original" && this._setPositionRelative(), this.options.addClasses && this._addClass("ui-draggable"), this._setHandleClassName(), this._mouseInit();
  }, _setOption: function(t, i) {
    this._super(t, i), t === "handle" && (this._removeHandleClassName(), this._setHandleClassName());
  }, _destroy: function() {
    if ((this.helper || this.element).is(".ui-draggable-dragging")) {
      this.destroyOnClear = true;
      return;
    }
    this._removeHandleClassName(), this._mouseDestroy();
  }, _mouseCapture: function(t) {
    var i = this.options;
    return !this.helper && !i.disabled && !(r(t.target).closest(".ui-resizable-handle").length > 0) && (this.handle = this._getHandle(t), !!this.handle && (this._blurActiveElement(t), this._blockFrames(i.iframeFix === true ? "iframe" : i.iframeFix), true));
  }, _blockFrames: function(t) {
    this.iframeBlocks = this.document.find(t).map(function() {
      var i = r(this);
      return r("<div>").css("position", "absolute").appendTo(i.parent()).outerWidth(i.outerWidth()).outerHeight(i.outerHeight()).offset(i.offset())[0];
    });
  }, _unblockFrames: function() {
    this.iframeBlocks && (this.iframeBlocks.remove(), delete this.iframeBlocks);
  }, _blurActiveElement: function(t) {
    var i = this.document[0].activeElement;
    !r(t.target).closest(i).length && r(i).trigger("blur");
  }, _mouseStart: function(t) {
    var i = this.options;
    return this.helper = this._createHelper(t), this._addClass(this.helper, "ui-draggable-dragging"), this._cacheHelperProportions(), r.ui.ddmanager && (r.ui.ddmanager.current = this), this._cacheMargins(), this.cssPosition = this.helper.css("position"), this.scrollParent = this.helper.scrollParent(true), this.offsetParent = this.helper.offsetParent(), this.hasFixedAncestor = this.helper.parents().filter(function() {
      return r(this).css("position") === "fixed";
    }).length > 0, this.positionAbs = this.element.offset(), this._refreshOffsets(t), this.originalPosition = this.position = this._generatePosition(t, false), this.originalPageX = t.pageX, this.originalPageY = t.pageY, i.cursorAt && this._adjustOffsetFromHelper(i.cursorAt), this._setContainment(), this._trigger("start", t) === false ? (this._clear(), false) : (this._cacheHelperProportions(), r.ui.ddmanager && !i.dropBehaviour && r.ui.ddmanager.prepareOffsets(this, t), this._mouseDrag(t, true), r.ui.ddmanager && r.ui.ddmanager.dragStart(this, t), true);
  }, _refreshOffsets: function(t) {
    this.offset = { top: this.positionAbs.top - this.margins.top, left: this.positionAbs.left - this.margins.left, scroll: false, parent: this._getParentOffset(), relative: this._getRelativeOffset() }, this.offset.click = { left: t.pageX - this.offset.left, top: t.pageY - this.offset.top };
  }, _mouseDrag: function(t, i) {
    if (this.hasFixedAncestor && (this.offset.parent = this._getParentOffset()), this.position = this._generatePosition(t, true), this.positionAbs = this._convertPositionTo("absolute"), !i) {
      var s = this._uiHash();
      if (this._trigger("drag", t, s) === false) return this._mouseUp(new r.Event("mouseup", t)), false;
      this.position = s.position;
    }
    return this.helper[0].style.left = this.position.left + "px", this.helper[0].style.top = this.position.top + "px", r.ui.ddmanager && r.ui.ddmanager.drag(this, t), false;
  }, _mouseStop: function(t) {
    var i = this, s = false;
    return r.ui.ddmanager && !this.options.dropBehaviour && (s = r.ui.ddmanager.drop(this, t)), this.dropped && (s = this.dropped, this.dropped = false), this.options.revert === "invalid" && !s || this.options.revert === "valid" && s || this.options.revert === true || typeof this.options.revert == "function" && this.options.revert.call(this.element, s) ? r(this.helper).animate(this.originalPosition, parseInt(this.options.revertDuration, 10), function() {
      i._trigger("stop", t) !== false && i._clear();
    }) : this._trigger("stop", t) !== false && this._clear(), false;
  }, _mouseUp: function(t) {
    return this._unblockFrames(), r.ui.ddmanager && r.ui.ddmanager.dragStop(this, t), this.handleElement.is(t.target) && this.element.trigger("focus"), r.ui.mouse.prototype._mouseUp.call(this, t);
  }, cancel: function() {
    return this.helper.is(".ui-draggable-dragging") ? this._mouseUp(new r.Event("mouseup", { target: this.element[0] })) : this._clear(), this;
  }, _getHandle: function(t) {
    return !this.options.handle || !!r(t.target).closest(this.element.find(this.options.handle)).length;
  }, _setHandleClassName: function() {
    this.handleElement = this.options.handle ? this.element.find(this.options.handle) : this.element, this._addClass(this.handleElement, "ui-draggable-handle");
  }, _removeHandleClassName: function() {
    this._removeClass(this.handleElement, "ui-draggable-handle");
  }, _createHelper: function(t) {
    var i = this.options, s = typeof i.helper == "function", o = s ? r(i.helper.apply(this.element[0], [t])) : i.helper === "clone" ? this.element.clone().removeAttr("id") : this.element;
    return o.parents("body").length || o.appendTo(i.appendTo === "parent" ? this.element[0].parentNode : i.appendTo), s && o[0] === this.element[0] && this._setPositionRelative(), o[0] === this.element[0] || /(fixed|absolute)/.test(o.css("position")) || o.css("position", "absolute"), o;
  }, _setPositionRelative: function() {
    /^(?:r|a|f)/.test(this.element.css("position")) || (this.element[0].style.position = "relative");
  }, _adjustOffsetFromHelper: function(t) {
    typeof t == "string" && (t = t.split(" ")), Array.isArray(t) && (t = { left: +t[0], top: +t[1] || 0 }), "left" in t && (this.offset.click.left = t.left + this.margins.left), "right" in t && (this.offset.click.left = this.helperProportions.width - t.right + this.margins.left), "top" in t && (this.offset.click.top = t.top + this.margins.top), "bottom" in t && (this.offset.click.top = this.helperProportions.height - t.bottom + this.margins.top);
  }, _isRootNode: function(t) {
    return /(html|body)/i.test(t.tagName) || t === this.document[0];
  }, _getParentOffset: function() {
    var t = this.offsetParent.offset(), i = this.document[0];
    return this.cssPosition === "absolute" && this.scrollParent[0] !== i && r.contains(this.scrollParent[0], this.offsetParent[0]) && (t.left += this.scrollParent.scrollLeft(), t.top += this.scrollParent.scrollTop()), this._isRootNode(this.offsetParent[0]) && (t = { top: 0, left: 0 }), { top: t.top + (parseInt(this.offsetParent.css("borderTopWidth"), 10) || 0), left: t.left + (parseInt(this.offsetParent.css("borderLeftWidth"), 10) || 0) };
  }, _getRelativeOffset: function() {
    if (this.cssPosition !== "relative") return { top: 0, left: 0 };
    var t = this.element.position(), i = this._isRootNode(this.scrollParent[0]);
    return { top: t.top - (parseInt(this.helper.css("top"), 10) || 0) + (i ? 0 : this.scrollParent.scrollTop()), left: t.left - (parseInt(this.helper.css("left"), 10) || 0) + (i ? 0 : this.scrollParent.scrollLeft()) };
  }, _cacheMargins: function() {
    this.margins = { left: parseInt(this.element.css("marginLeft"), 10) || 0, top: parseInt(this.element.css("marginTop"), 10) || 0, right: parseInt(this.element.css("marginRight"), 10) || 0, bottom: parseInt(this.element.css("marginBottom"), 10) || 0 };
  }, _cacheHelperProportions: function() {
    this.helperProportions = { width: this.helper.outerWidth(), height: this.helper.outerHeight() };
  }, _setContainment: function() {
    var t, i, s, o = this.options, l = this.document[0];
    if (this.relativeContainer = null, !o.containment) {
      this.containment = null;
      return;
    }
    if (o.containment === "window") {
      this.containment = [r(window).scrollLeft() - this.offset.relative.left - this.offset.parent.left, r(window).scrollTop() - this.offset.relative.top - this.offset.parent.top, r(window).scrollLeft() + r(window).width() - this.helperProportions.width - this.margins.left, r(window).scrollTop() + (r(window).height() || l.body.parentNode.scrollHeight) - this.helperProportions.height - this.margins.top];
      return;
    }
    if (o.containment === "document") {
      this.containment = [0, 0, r(l).width() - this.helperProportions.width - this.margins.left, (r(l).height() || l.body.parentNode.scrollHeight) - this.helperProportions.height - this.margins.top];
      return;
    }
    if (o.containment.constructor === Array) {
      this.containment = o.containment;
      return;
    }
    o.containment === "parent" && (o.containment = this.helper[0].parentNode), (s = (i = r(o.containment))[0]) && (t = /(scroll|auto)/.test(i.css("overflow")), this.containment = [(parseInt(i.css("borderLeftWidth"), 10) || 0) + (parseInt(i.css("paddingLeft"), 10) || 0), (parseInt(i.css("borderTopWidth"), 10) || 0) + (parseInt(i.css("paddingTop"), 10) || 0), (t ? Math.max(s.scrollWidth, s.offsetWidth) : s.offsetWidth) - (parseInt(i.css("borderRightWidth"), 10) || 0) - (parseInt(i.css("paddingRight"), 10) || 0) - this.helperProportions.width - this.margins.left - this.margins.right, (t ? Math.max(s.scrollHeight, s.offsetHeight) : s.offsetHeight) - (parseInt(i.css("borderBottomWidth"), 10) || 0) - (parseInt(i.css("paddingBottom"), 10) || 0) - this.helperProportions.height - this.margins.top - this.margins.bottom], this.relativeContainer = i);
  }, _convertPositionTo: function(t, i) {
    i || (i = this.position);
    var s = t === "absolute" ? 1 : -1, o = this._isRootNode(this.scrollParent[0]);
    return { top: i.top + this.offset.relative.top * s + this.offset.parent.top * s - (this.cssPosition === "fixed" ? -this.offset.scroll.top : o ? 0 : this.offset.scroll.top) * s, left: i.left + this.offset.relative.left * s + this.offset.parent.left * s - (this.cssPosition === "fixed" ? -this.offset.scroll.left : o ? 0 : this.offset.scroll.left) * s };
  }, _generatePosition: function(t, i) {
    var s, o, l, u, m = this.options, f = this._isRootNode(this.scrollParent[0]), _ = t.pageX, w = t.pageY;
    return f && this.offset.scroll || (this.offset.scroll = { top: this.scrollParent.scrollTop(), left: this.scrollParent.scrollLeft() }), i && (this.containment && (this.relativeContainer ? (o = this.relativeContainer.offset(), s = [this.containment[0] + o.left, this.containment[1] + o.top, this.containment[2] + o.left, this.containment[3] + o.top]) : s = this.containment, t.pageX - this.offset.click.left < s[0] && (_ = s[0] + this.offset.click.left), t.pageY - this.offset.click.top < s[1] && (w = s[1] + this.offset.click.top), t.pageX - this.offset.click.left > s[2] && (_ = s[2] + this.offset.click.left), t.pageY - this.offset.click.top > s[3] && (w = s[3] + this.offset.click.top)), m.grid && (l = m.grid[1] ? this.originalPageY + Math.round((w - this.originalPageY) / m.grid[1]) * m.grid[1] : this.originalPageY, w = s ? l - this.offset.click.top >= s[1] || l - this.offset.click.top > s[3] ? l : l - this.offset.click.top >= s[1] ? l - m.grid[1] : l + m.grid[1] : l, u = m.grid[0] ? this.originalPageX + Math.round((_ - this.originalPageX) / m.grid[0]) * m.grid[0] : this.originalPageX, _ = s ? u - this.offset.click.left >= s[0] || u - this.offset.click.left > s[2] ? u : u - this.offset.click.left >= s[0] ? u - m.grid[0] : u + m.grid[0] : u), m.axis === "y" && (_ = this.originalPageX), m.axis === "x" && (w = this.originalPageY)), { top: w - this.offset.click.top - this.offset.relative.top - this.offset.parent.top + (this.cssPosition === "fixed" ? -this.offset.scroll.top : f ? 0 : this.offset.scroll.top), left: _ - this.offset.click.left - this.offset.relative.left - this.offset.parent.left + (this.cssPosition === "fixed" ? -this.offset.scroll.left : f ? 0 : this.offset.scroll.left) };
  }, _clear: function() {
    this._removeClass(this.helper, "ui-draggable-dragging"), this.helper[0] === this.element[0] || this.cancelHelperRemoval || this.helper.remove(), this.helper = null, this.cancelHelperRemoval = false, this.destroyOnClear && this.destroy();
  }, _trigger: function(t, i, s) {
    return s = s || this._uiHash(), r.ui.plugin.call(this, t, [i, s, this], true), /^(drag|start|stop)/.test(t) && (this.positionAbs = this._convertPositionTo("absolute"), s.offset = this.positionAbs), r.Widget.prototype._trigger.call(this, t, i, s);
  }, plugins: {}, _uiHash: function() {
    return { helper: this.helper, position: this.position, originalPosition: this.originalPosition, offset: this.positionAbs };
  } }), r.ui.plugin.add("draggable", "connectToSortable", { start: function(t, i, s) {
    var o = r.extend({}, i, { item: s.element });
    s.sortables = [], r(s.options.connectToSortable).each(function() {
      var l = r(this).sortable("instance");
      l && !l.options.disabled && (s.sortables.push(l), l.refreshPositions(), l._trigger("activate", t, o));
    });
  }, stop: function(t, i, s) {
    var o = r.extend({}, i, { item: s.element });
    s.cancelHelperRemoval = false, r.each(s.sortables, function() {
      this.isOver ? (this.isOver = 0, s.cancelHelperRemoval = true, this.cancelHelperRemoval = false, this._storedCSS = { position: this.placeholder.css("position"), top: this.placeholder.css("top"), left: this.placeholder.css("left") }, this._mouseStop(t), this.options.helper = this.options._helper) : (this.cancelHelperRemoval = true, this._trigger("deactivate", t, o));
    });
  }, drag: function(t, i, s) {
    r.each(s.sortables, function() {
      var o = false, l = this;
      l.positionAbs = s.positionAbs, l.helperProportions = s.helperProportions, l.offset.click = s.offset.click, l._intersectsWith(l.containerCache) && (o = true, r.each(s.sortables, function() {
        return this.positionAbs = s.positionAbs, this.helperProportions = s.helperProportions, this.offset.click = s.offset.click, this !== l && this._intersectsWith(this.containerCache) && r.contains(l.element[0], this.element[0]) && (o = false), o;
      })), o ? (l.isOver || (l.isOver = 1, s._parent = i.helper.parent(), l.currentItem = i.helper.appendTo(l.element).data("ui-sortable-item", true), l.options._helper = l.options.helper, l.options.helper = function() {
        return i.helper[0];
      }, t.target = l.currentItem[0], l._mouseCapture(t, true), l._mouseStart(t, true, true), l.offset.click.top = s.offset.click.top, l.offset.click.left = s.offset.click.left, l.offset.parent.left -= s.offset.parent.left - l.offset.parent.left, l.offset.parent.top -= s.offset.parent.top - l.offset.parent.top, s._trigger("toSortable", t), s.dropped = l.element, r.each(s.sortables, function() {
        this.refreshPositions();
      }), s.currentItem = s.element, l.fromOutside = s), l.currentItem && (l._mouseDrag(t), i.position = l.position)) : l.isOver && (l.isOver = 0, l.cancelHelperRemoval = true, l.options._revert = l.options.revert, l.options.revert = false, l._trigger("out", t, l._uiHash(l)), l._mouseStop(t, true), l.options.revert = l.options._revert, l.options.helper = l.options._helper, l.placeholder && l.placeholder.remove(), i.helper.appendTo(s._parent), s._refreshOffsets(t), i.position = s._generatePosition(t, true), s._trigger("fromSortable", t), s.dropped = false, r.each(s.sortables, function() {
        this.refreshPositions();
      }));
    });
  } }), r.ui.plugin.add("draggable", "cursor", { start: function(t, i, s) {
    var o = r("body"), l = s.options;
    o.css("cursor") && (l._cursor = o.css("cursor")), o.css("cursor", l.cursor);
  }, stop: function(t, i, s) {
    var o = s.options;
    o._cursor && r("body").css("cursor", o._cursor);
  } }), r.ui.plugin.add("draggable", "opacity", { start: function(t, i, s) {
    var o = r(i.helper), l = s.options;
    o.css("opacity") && (l._opacity = o.css("opacity")), o.css("opacity", l.opacity);
  }, stop: function(t, i, s) {
    var o = s.options;
    o._opacity && r(i.helper).css("opacity", o._opacity);
  } }), r.ui.plugin.add("draggable", "scroll", { start: function(t, i, s) {
    s.scrollParentNotHidden || (s.scrollParentNotHidden = s.helper.scrollParent(false)), s.scrollParentNotHidden[0] !== s.document[0] && s.scrollParentNotHidden[0].tagName !== "HTML" && (s.overflowOffset = s.scrollParentNotHidden.offset());
  }, drag: function(t, i, s) {
    var o = s.options, l = false, u = s.scrollParentNotHidden[0], m = s.document[0];
    u !== m && u.tagName !== "HTML" ? ((!o.axis || o.axis !== "x") && (s.overflowOffset.top + u.offsetHeight - t.pageY < o.scrollSensitivity ? u.scrollTop = l = u.scrollTop + o.scrollSpeed : t.pageY - s.overflowOffset.top < o.scrollSensitivity && (u.scrollTop = l = u.scrollTop - o.scrollSpeed)), (!o.axis || o.axis !== "y") && (s.overflowOffset.left + u.offsetWidth - t.pageX < o.scrollSensitivity ? u.scrollLeft = l = u.scrollLeft + o.scrollSpeed : t.pageX - s.overflowOffset.left < o.scrollSensitivity && (u.scrollLeft = l = u.scrollLeft - o.scrollSpeed))) : ((!o.axis || o.axis !== "x") && (t.pageY - r(m).scrollTop() < o.scrollSensitivity ? l = r(m).scrollTop(r(m).scrollTop() - o.scrollSpeed) : r(window).height() - (t.pageY - r(m).scrollTop()) < o.scrollSensitivity && (l = r(m).scrollTop(r(m).scrollTop() + o.scrollSpeed))), (!o.axis || o.axis !== "y") && (t.pageX - r(m).scrollLeft() < o.scrollSensitivity ? l = r(m).scrollLeft(r(m).scrollLeft() - o.scrollSpeed) : r(window).width() - (t.pageX - r(m).scrollLeft()) < o.scrollSensitivity && (l = r(m).scrollLeft(r(m).scrollLeft() + o.scrollSpeed)))), l !== false && r.ui.ddmanager && !o.dropBehaviour && r.ui.ddmanager.prepareOffsets(s, t);
  } }), r.ui.plugin.add("draggable", "snap", { start: function(t, i, s) {
    var o = s.options;
    s.snapElements = [], r(o.snap.constructor !== String ? o.snap.items || ":data(ui-draggable)" : o.snap).each(function() {
      var l = r(this), u = l.offset();
      this !== s.element[0] && s.snapElements.push({ item: this, width: l.outerWidth(), height: l.outerHeight(), top: u.top, left: u.left });
    });
  }, drag: function(t, i, s) {
    var o, l, u, m, f, _, w, S, k, x, M = s.options, I = M.snapTolerance, F = i.offset.left, B = F + s.helperProportions.width, Z = i.offset.top, J = Z + s.helperProportions.height;
    for (k = s.snapElements.length - 1; k >= 0; k--) {
      if (_ = (f = s.snapElements[k].left - s.margins.left) + s.snapElements[k].width, S = (w = s.snapElements[k].top - s.margins.top) + s.snapElements[k].height, B < f - I || F > _ + I || J < w - I || Z > S + I || !r.contains(s.snapElements[k].item.ownerDocument, s.snapElements[k].item)) {
        s.snapElements[k].snapping && s.options.snap.release && s.options.snap.release.call(s.element, t, r.extend(s._uiHash(), { snapItem: s.snapElements[k].item })), s.snapElements[k].snapping = false;
        continue;
      }
      M.snapMode !== "inner" && (o = Math.abs(w - J) <= I, l = Math.abs(S - Z) <= I, u = Math.abs(f - B) <= I, m = Math.abs(_ - F) <= I, o && (i.position.top = s._convertPositionTo("relative", { top: w - s.helperProportions.height, left: 0 }).top), l && (i.position.top = s._convertPositionTo("relative", { top: S, left: 0 }).top), u && (i.position.left = s._convertPositionTo("relative", { top: 0, left: f - s.helperProportions.width }).left), m && (i.position.left = s._convertPositionTo("relative", { top: 0, left: _ }).left)), x = o || l || u || m, M.snapMode !== "outer" && (o = Math.abs(w - Z) <= I, l = Math.abs(S - J) <= I, u = Math.abs(f - F) <= I, m = Math.abs(_ - B) <= I, o && (i.position.top = s._convertPositionTo("relative", { top: w, left: 0 }).top), l && (i.position.top = s._convertPositionTo("relative", { top: S - s.helperProportions.height, left: 0 }).top), u && (i.position.left = s._convertPositionTo("relative", { top: 0, left: f }).left), m && (i.position.left = s._convertPositionTo("relative", { top: 0, left: _ - s.helperProportions.width }).left)), !s.snapElements[k].snapping && (o || l || u || m || x) && s.options.snap.snap && s.options.snap.snap.call(s.element, t, r.extend(s._uiHash(), { snapItem: s.snapElements[k].item })), s.snapElements[k].snapping = o || l || u || m || x;
    }
  } }), r.ui.plugin.add("draggable", "stack", { start: function(t, i, s) {
    var o, l = s.options, u = r.makeArray(r(l.stack)).sort(function(m, f) {
      return (parseInt(r(m).css("zIndex"), 10) || 0) - (parseInt(r(f).css("zIndex"), 10) || 0);
    });
    u.length && (o = parseInt(r(u[0]).css("zIndex"), 10) || 0, r(u).each(function(m) {
      r(this).css("zIndex", o + m);
    }), this.css("zIndex", o + u.length));
  } }), r.ui.plugin.add("draggable", "zIndex", { start: function(t, i, s) {
    var o = r(i.helper), l = s.options;
    o.css("zIndex") && (l._zIndex = o.css("zIndex")), o.css("zIndex", l.zIndex);
  }, stop: function(t, i, s) {
    var o = s.options;
    o._zIndex && r(i.helper).css("zIndex", o._zIndex);
  } }), r.ui.draggable, r.widget("ui.resizable", r.ui.mouse, { version: "1.14.2", widgetEventPrefix: "resize", options: { alsoResize: false, animate: false, animateDuration: "slow", animateEasing: "swing", aspectRatio: false, autoHide: false, classes: { "ui-resizable-se": "ui-icon ui-icon-gripsmall-diagonal-se" }, containment: false, ghost: false, grid: false, handles: "e,s,se", helper: false, maxHeight: null, maxWidth: null, minHeight: 10, minWidth: 10, zIndex: 90, resize: null, start: null, stop: null }, _num: function(t) {
    return parseFloat(t) || 0;
  }, _isNumber: function(t) {
    return !isNaN(parseFloat(t));
  }, _hasScroll: function(t, i) {
    var s, o = false, l = r(t).css("overflow");
    if (l === "hidden") return false;
    if (l === "scroll" || t[s = i && i === "left" ? "scrollLeft" : "scrollTop"] > 0) return true;
    try {
      t[s] = 1, o = t[s] > 0, t[s] = 0;
    } catch {
    }
    return o;
  }, _create: function() {
    var t, i = this.options, s = this;
    this._addClass("ui-resizable"), r.extend(this, { _aspectRatio: !!i.aspectRatio, aspectRatio: i.aspectRatio, originalElement: this.element, _proportionallyResizeElements: [], _helper: i.helper || i.ghost || i.animate ? i.helper || "ui-resizable-helper" : null }), this.element[0].nodeName.match(/^(canvas|textarea|input|select|button|img)$/i) && (this.element.wrap(r("<div class='ui-wrapper'></div>").css({ overflow: "hidden", position: this.element.css("position"), width: this.element.outerWidth(), height: this.element.outerHeight(), top: this.element.css("top"), left: this.element.css("left") })), this.element = this.element.parent().data("ui-resizable", this.element.resizable("instance")), this.elementIsWrapper = true, t = { marginTop: this.originalElement.css("marginTop"), marginRight: this.originalElement.css("marginRight"), marginBottom: this.originalElement.css("marginBottom"), marginLeft: this.originalElement.css("marginLeft") }, this.element.css(t), this.originalResizeStyle = this.originalElement.css("resize"), this.originalElement.css("resize", "none"), this._proportionallyResizeElements.push(this.originalElement.css({ position: "static", zoom: 1, display: "block" })), this._proportionallyResize()), this._setupHandles(), i.autoHide && r(this.element).on("mouseenter", function() {
      !i.disabled && (s._removeClass("ui-resizable-autohide"), s._handles.show());
    }).on("mouseleave", function() {
      !i.disabled && (s.resizing || (s._addClass("ui-resizable-autohide"), s._handles.hide()));
    }), this._mouseInit();
  }, _destroy: function() {
    this._mouseDestroy(), this._addedHandles.remove();
    var t, i = function(s) {
      r(s).removeData("resizable").removeData("ui-resizable").off(".resizable");
    };
    return this.elementIsWrapper && (i(this.element), t = this.element, this.originalElement.css({ position: t.css("position"), width: t.outerWidth(), height: t.outerHeight(), top: t.css("top"), left: t.css("left") }).insertAfter(t), t.remove()), this.originalElement.css("resize", this.originalResizeStyle), i(this.originalElement), this;
  }, _setOption: function(t, i) {
    switch (this._super(t, i), t) {
      case "handles":
        this._removeHandles(), this._setupHandles();
        break;
      case "aspectRatio":
        this._aspectRatio = !!i;
    }
  }, _setupHandles: function() {
    var t, i, s, o, l, u = this.options, m = this;
    if (this.handles = u.handles || (r(".ui-resizable-handle", this.element).length ? { n: ".ui-resizable-n", e: ".ui-resizable-e", s: ".ui-resizable-s", w: ".ui-resizable-w", se: ".ui-resizable-se", sw: ".ui-resizable-sw", ne: ".ui-resizable-ne", nw: ".ui-resizable-nw" } : "e,s,se"), this._handles = r(), this._addedHandles = r(), this.handles.constructor === String) for (this.handles === "all" && (this.handles = "n,e,s,w,se,sw,ne,nw"), s = this.handles.split(","), this.handles = {}, i = 0; i < s.length; i++) o = "ui-resizable-" + (t = String.prototype.trim.call(s[i])), l = r("<div>"), this._addClass(l, "ui-resizable-handle " + o), l.css({ zIndex: u.zIndex }), this.handles[t] = ".ui-resizable-" + t, this.element.children(this.handles[t]).length || (this.element.append(l), this._addedHandles = this._addedHandles.add(l));
    this._renderAxis = function(f) {
      var _, w, S, k;
      for (_ in f = f || this.element, this.handles) this.handles[_].constructor === String ? this.handles[_] = this.element.children(this.handles[_]).first().show() : (this.handles[_].jquery || this.handles[_].nodeType) && (this.handles[_] = r(this.handles[_]), this._on(this.handles[_], { mousedown: m._mouseDown })), this.elementIsWrapper && this.originalElement[0].nodeName.match(/^(textarea|input|select|button)$/i) && (w = r(this.handles[_], this.element), k = /sw|ne|nw|se|n|s/.test(_) ? w.outerHeight() : w.outerWidth(), S = ["padding", /ne|nw|n/.test(_) ? "Top" : /se|sw|s/.test(_) ? "Bottom" : /^e$/.test(_) ? "Right" : "Left"].join(""), f.css(S, k), this._proportionallyResize()), this._handles = this._handles.add(this.handles[_]);
    }, this._renderAxis(this.element), this._handles = this._handles.add(this.element.find(".ui-resizable-handle")), this._handles.disableSelection(), this._handles.on("mouseover", function() {
      m.resizing || (this.className && (l = this.className.match(/ui-resizable-(se|sw|ne|nw|n|e|s|w)/i)), m.axis = l && l[1] ? l[1] : "se");
    }), u.autoHide && (this._handles.hide(), this._addClass("ui-resizable-autohide"));
  }, _removeHandles: function() {
    this._addedHandles.remove();
  }, _mouseCapture: function(t) {
    var i, s, o = false;
    for (i in this.handles) ((s = r(this.handles[i])[0]) === t.target || r.contains(s, t.target)) && (o = true);
    return !this.options.disabled && o;
  }, _mouseStart: function(t) {
    var i, s, o, l, u = this.options, m = this.element;
    return this.resizing = true, this._renderProxy(), i = this._num(this.helper.css("left")), s = this._num(this.helper.css("top")), u.containment && (i += r(u.containment).scrollLeft() || 0, s += r(u.containment).scrollTop() || 0), this.offset = this.helper.offset(), this.position = { left: i, top: s }, this._helper || (l = this._calculateAdjustedElementDimensions(m)), this.size = this._helper ? { width: this.helper.width(), height: this.helper.height() } : { width: l.width, height: l.height }, this.originalSize = this._helper ? { width: m.outerWidth(), height: m.outerHeight() } : { width: l.width, height: l.height }, this.sizeDiff = { width: m.outerWidth() - m.width(), height: m.outerHeight() - m.height() }, this.originalPosition = { left: i, top: s }, this.originalMousePosition = { left: t.pageX, top: t.pageY }, this.aspectRatio = typeof u.aspectRatio == "number" ? u.aspectRatio : this.originalSize.width / this.originalSize.height || 1, o = r(".ui-resizable-" + this.axis).css("cursor"), r("body").css("cursor", o === "auto" ? this.axis + "-resize" : o), this._addClass("ui-resizable-resizing"), this._propagate("start", t), true;
  }, _mouseDrag: function(t) {
    var i, s, o = this.originalMousePosition, l = this.axis, u = t.pageX - o.left || 0, m = t.pageY - o.top || 0, f = this._change[l];
    return this._updatePrevProperties(), !!f && (i = f.apply(this, [t, u, m]), this._updateVirtualBoundaries(t.shiftKey), (this._aspectRatio || t.shiftKey) && (i = this._updateRatio(i, t)), i = this._respectSize(i, t), this._updateCache(i), this._propagate("resize", t), s = this._applyChanges(), !this._helper && this._proportionallyResizeElements.length && this._proportionallyResize(), r.isEmptyObject(s) || (this._updatePrevProperties(), this._trigger("resize", t, this.ui()), this._applyChanges()), false);
  }, _mouseStop: function(t) {
    this.resizing = false;
    var i, s, o, l, u, m, f, _ = this.options;
    return this._helper && (o = (s = (i = this._proportionallyResizeElements).length && /textarea/i.test(i[0].nodeName)) && this._hasScroll(i[0], "left") ? 0 : this.sizeDiff.height, l = s ? 0 : this.sizeDiff.width, u = { width: this.helper.width() - l, height: this.helper.height() - o }, m = parseFloat(this.element.css("left")) + (this.position.left - this.originalPosition.left) || null, f = parseFloat(this.element.css("top")) + (this.position.top - this.originalPosition.top) || null, _.animate || this.element.css(r.extend(u, { top: f, left: m })), this.helper.height(this.size.height), this.helper.width(this.size.width), this._helper && !_.animate && this._proportionallyResize()), r("body").css("cursor", "auto"), this._removeClass("ui-resizable-resizing"), this._propagate("stop", t), this._helper && this.helper.remove(), false;
  }, _updatePrevProperties: function() {
    this.prevPosition = { top: this.position.top, left: this.position.left }, this.prevSize = { width: this.size.width, height: this.size.height };
  }, _applyChanges: function() {
    var t = {};
    return this.position.top !== this.prevPosition.top && (t.top = this.position.top + "px"), this.position.left !== this.prevPosition.left && (t.left = this.position.left + "px"), this.helper.css(t), this.size.width !== this.prevSize.width && (t.width = this.size.width + "px", this.helper.width(t.width)), this.size.height !== this.prevSize.height && (t.height = this.size.height + "px", this.helper.height(t.height)), t;
  }, _updateVirtualBoundaries: function(t) {
    var i, s, o, l, u, m = this.options;
    u = { minWidth: this._isNumber(m.minWidth) ? m.minWidth : 0, maxWidth: this._isNumber(m.maxWidth) ? m.maxWidth : 1 / 0, minHeight: this._isNumber(m.minHeight) ? m.minHeight : 0, maxHeight: this._isNumber(m.maxHeight) ? m.maxHeight : 1 / 0 }, (this._aspectRatio || t) && (i = u.minHeight * this.aspectRatio, o = u.minWidth / this.aspectRatio, s = u.maxHeight * this.aspectRatio, l = u.maxWidth / this.aspectRatio, i > u.minWidth && (u.minWidth = i), o > u.minHeight && (u.minHeight = o), s < u.maxWidth && (u.maxWidth = s), l < u.maxHeight && (u.maxHeight = l)), this._vBoundaries = u;
  }, _updateCache: function(t) {
    this.offset = this.helper.offset(), this._isNumber(t.left) && (this.position.left = t.left), this._isNumber(t.top) && (this.position.top = t.top), this._isNumber(t.height) && (this.size.height = t.height), this._isNumber(t.width) && (this.size.width = t.width);
  }, _updateRatio: function(t) {
    var i = this.position, s = this.size, o = this.axis;
    return this._isNumber(t.height) ? t.width = t.height * this.aspectRatio : this._isNumber(t.width) && (t.height = t.width / this.aspectRatio), o === "sw" && (t.left = i.left + (s.width - t.width), t.top = null), o === "nw" && (t.top = i.top + (s.height - t.height), t.left = i.left + (s.width - t.width)), t;
  }, _respectSize: function(t) {
    var i = this._vBoundaries, s = this.axis, o = this._isNumber(t.width) && i.maxWidth && i.maxWidth < t.width, l = this._isNumber(t.height) && i.maxHeight && i.maxHeight < t.height, u = this._isNumber(t.width) && i.minWidth && i.minWidth > t.width, m = this._isNumber(t.height) && i.minHeight && i.minHeight > t.height, f = this.originalPosition.left + this.originalSize.width, _ = this.originalPosition.top + this.originalSize.height, w = /sw|nw|w/.test(s), S = /nw|ne|n/.test(s);
    return u && (t.width = i.minWidth), m && (t.height = i.minHeight), o && (t.width = i.maxWidth), l && (t.height = i.maxHeight), u && w && (t.left = f - i.minWidth), o && w && (t.left = f - i.maxWidth), m && S && (t.top = _ - i.minHeight), l && S && (t.top = _ - i.maxHeight), t.width || t.height || t.left || !t.top ? t.width || t.height || t.top || !t.left || (t.left = null) : t.top = null, t;
  }, _getPaddingPlusBorderDimensions: function(t) {
    for (var i = 0, s = [], o = [t.css("borderTopWidth"), t.css("borderRightWidth"), t.css("borderBottomWidth"), t.css("borderLeftWidth")], l = [t.css("paddingTop"), t.css("paddingRight"), t.css("paddingBottom"), t.css("paddingLeft")]; i < 4; i++) s[i] = parseFloat(o[i]) || 0, s[i] += parseFloat(l[i]) || 0;
    return { height: s[0] + s[2], width: s[1] + s[3] };
  }, _calculateAdjustedElementDimensions: function(t) {
    var i, s, o, l = t.get(0);
    return t.css("box-sizing") === "content-box" && (this._hasScroll(l) || this._hasScroll(l, "left")) ? (i = parseFloat(l.style.width), s = parseFloat(l.style.height), o = this._getPaddingPlusBorderDimensions(t), i = isNaN(i) ? this._getElementTheoreticalSize(t, o, "width") : i, { height: s = isNaN(s) ? this._getElementTheoreticalSize(t, o, "height") : s, width: i }) : { height: parseFloat(t.css("height")), width: parseFloat(t.css("width")) };
  }, _getElementTheoreticalSize: function(t, i, s) {
    return Math.max(0, Math.ceil(t.get(0)["offset" + s[0].toUpperCase() + s.slice(1)] - i[s] - 0.5)) || 0;
  }, _proportionallyResize: function() {
    if (this._proportionallyResizeElements.length) for (var t, i = 0, s = this.helper || this.element; i < this._proportionallyResizeElements.length; i++) t = this._proportionallyResizeElements[i], this.outerDimensions || (this.outerDimensions = this._getPaddingPlusBorderDimensions(t)), t.css({ height: s.height() - this.outerDimensions.height || 0, width: s.width() - this.outerDimensions.width || 0 });
  }, _renderProxy: function() {
    var t = this.element, i = this.options;
    this.elementOffset = t.offset(), this._helper ? (this.helper = this.helper || r("<div></div>").css({ overflow: "hidden" }), this._addClass(this.helper, this._helper), this.helper.css({ width: this.element.outerWidth(), height: this.element.outerHeight(), position: "absolute", left: this.elementOffset.left + "px", top: this.elementOffset.top + "px", zIndex: ++i.zIndex }), this.helper.appendTo("body").disableSelection()) : this.helper = this.element;
  }, _change: { e: function(t, i) {
    return { width: this.originalSize.width + i };
  }, w: function(t, i) {
    var s = this.originalSize;
    return { left: this.originalPosition.left + i, width: s.width - i };
  }, n: function(t, i, s) {
    var o = this.originalSize;
    return { top: this.originalPosition.top + s, height: o.height - s };
  }, s: function(t, i, s) {
    return { height: this.originalSize.height + s };
  }, se: function(t, i, s) {
    return r.extend(this._change.s.apply(this, arguments), this._change.e.apply(this, [t, i, s]));
  }, sw: function(t, i, s) {
    return r.extend(this._change.s.apply(this, arguments), this._change.w.apply(this, [t, i, s]));
  }, ne: function(t, i, s) {
    return r.extend(this._change.n.apply(this, arguments), this._change.e.apply(this, [t, i, s]));
  }, nw: function(t, i, s) {
    return r.extend(this._change.n.apply(this, arguments), this._change.w.apply(this, [t, i, s]));
  } }, _propagate: function(t, i) {
    r.ui.plugin.call(this, t, [i, this.ui()]), t !== "resize" && this._trigger(t, i, this.ui());
  }, plugins: {}, ui: function() {
    return { originalElement: this.originalElement, element: this.element, helper: this.helper, position: this.position, size: this.size, originalSize: this.originalSize, originalPosition: this.originalPosition };
  } }), r.ui.plugin.add("resizable", "animate", { stop: function(t) {
    var i = r(this).resizable("instance"), s = i.options, o = i._proportionallyResizeElements, l = o.length && /textarea/i.test(o[0].nodeName), u = l && i._hasScroll(o[0], "left") ? 0 : i.sizeDiff.height, m = l ? 0 : i.sizeDiff.width, f = { width: i.size.width - m, height: i.size.height - u }, _ = parseFloat(i.element.css("left")) + (i.position.left - i.originalPosition.left) || null, w = parseFloat(i.element.css("top")) + (i.position.top - i.originalPosition.top) || null;
    i.element.animate(r.extend(f, w && _ ? { top: w, left: _ } : {}), { duration: s.animateDuration, easing: s.animateEasing, step: function() {
      var S = { width: parseFloat(i.element.css("width")), height: parseFloat(i.element.css("height")), top: parseFloat(i.element.css("top")), left: parseFloat(i.element.css("left")) };
      o && o.length && r(o[0]).css({ width: S.width, height: S.height }), i._updateCache(S), i._propagate("resize", t);
    } });
  } }), r.ui.plugin.add("resizable", "containment", { start: function() {
    var t, i, s, o, l, u, m, f = r(this).resizable("instance"), _ = f.options, w = f.element, S = _.containment, k = S instanceof r ? S.get(0) : /parent/.test(S) ? w.parent().get(0) : S;
    k && (f.containerElement = r(k), /document/.test(S) || S === document ? (f.containerOffset = { left: 0, top: 0 }, f.containerPosition = { left: 0, top: 0 }, f.parentData = { element: r(document), left: 0, top: 0, width: r(document).width(), height: r(document).height() || document.body.parentNode.scrollHeight }) : (t = r(k), i = [], r(["Top", "Right", "Left", "Bottom"]).each(function(x, M) {
      i[x] = f._num(t.css("padding" + M));
    }), f.containerOffset = t.offset(), f.containerPosition = t.position(), f.containerSize = { height: t.innerHeight() - i[3], width: t.innerWidth() - i[1] }, s = f.containerOffset, o = f.containerSize.height, l = f.containerSize.width, u = f._hasScroll(k, "left") ? k.scrollWidth : l, m = f._hasScroll(k) ? k.scrollHeight : o, f.parentData = { element: k, left: s.left, top: s.top, width: u, height: m }));
  }, resize: function(t) {
    var i, s, o, l, u = r(this).resizable("instance"), m = u.options, f = u.containerOffset, _ = u.position, w = u._aspectRatio || t.shiftKey, S = { top: 0, left: 0 }, k = u.containerElement, x = true;
    k[0] !== document && /static/.test(k.css("position")) && (S = f), _.left < (u._helper ? f.left : 0) && (u.size.width = u.size.width + (u._helper ? u.position.left - f.left : u.position.left - S.left), w && (u.size.height = u.size.width / u.aspectRatio, x = false), u.position.left = m.helper ? f.left : 0), _.top < (u._helper ? f.top : 0) && (u.size.height = u.size.height + (u._helper ? u.position.top - f.top : u.position.top), w && (u.size.width = u.size.height * u.aspectRatio, x = false), u.position.top = u._helper ? f.top : 0), o = u.containerElement.get(0) === u.element.parent().get(0), l = /relative|absolute/.test(u.containerElement.css("position")), o && l ? (u.offset.left = u.parentData.left + u.position.left, u.offset.top = u.parentData.top + u.position.top) : (u.offset.left = u.element.offset().left, u.offset.top = u.element.offset().top), i = Math.abs(u.sizeDiff.width + (u._helper ? u.offset.left - S.left : u.offset.left - f.left)), s = Math.abs(u.sizeDiff.height + (u._helper ? u.offset.top - S.top : u.offset.top - f.top)), i + u.size.width >= u.parentData.width && (u.size.width = u.parentData.width - i, w && (u.size.height = u.size.width / u.aspectRatio, x = false)), s + u.size.height >= u.parentData.height && (u.size.height = u.parentData.height - s, w && (u.size.width = u.size.height * u.aspectRatio, x = false)), x || (u.position.left = u.prevPosition.left, u.position.top = u.prevPosition.top, u.size.width = u.prevSize.width, u.size.height = u.prevSize.height);
  }, stop: function() {
    var t = r(this).resizable("instance"), i = t.options, s = t.containerOffset, o = t.containerPosition, l = t.containerElement, u = r(t.helper), m = u.offset(), f = u.outerWidth() - t.sizeDiff.width, _ = u.outerHeight() - t.sizeDiff.height;
    t._helper && !i.animate && /relative/.test(l.css("position")) && r(this).css({ left: m.left - o.left - s.left, width: f, height: _ }), t._helper && !i.animate && /static/.test(l.css("position")) && r(this).css({ left: m.left - o.left - s.left, width: f, height: _ });
  } }), r.ui.plugin.add("resizable", "alsoResize", { start: function() {
    var t = r(this).resizable("instance");
    r(t.options.alsoResize).each(function() {
      var i = r(this), s = t._calculateAdjustedElementDimensions(i);
      i.data("ui-resizable-alsoresize", { width: s.width, height: s.height, left: parseFloat(i.css("left")), top: parseFloat(i.css("top")) });
    });
  }, resize: function(t, i) {
    var s = r(this).resizable("instance"), o = s.options, l = s.originalSize, u = s.originalPosition, m = { height: s.size.height - l.height || 0, width: s.size.width - l.width || 0, top: s.position.top - u.top || 0, left: s.position.left - u.left || 0 };
    r(o.alsoResize).each(function() {
      var f = r(this), _ = r(this).data("ui-resizable-alsoresize"), w = {}, S = f.parents(i.originalElement[0]).length ? ["width", "height"] : ["width", "height", "top", "left"];
      r.each(S, function(k, x) {
        var M = (_[x] || 0) + (m[x] || 0);
        M && M >= 0 && (w[x] = M || null);
      }), f.css(w);
    });
  }, stop: function() {
    r(this).removeData("ui-resizable-alsoresize");
  } }), r.ui.plugin.add("resizable", "ghost", { start: function() {
    var t = r(this).resizable("instance"), i = t.size;
    t.ghost = t.originalElement.clone(), t.ghost.css({ opacity: 0.25, display: "block", position: "relative", height: i.height, width: i.width, margin: 0, left: 0, top: 0 }), t._addClass(t.ghost, "ui-resizable-ghost"), r.uiBackCompat === true && typeof t.options.ghost == "string" && t.ghost.addClass(this.options.ghost), t.ghost.appendTo(t.helper);
  }, resize: function() {
    var t = r(this).resizable("instance");
    t.ghost && t.ghost.css({ position: "relative", height: t.size.height, width: t.size.width });
  }, stop: function() {
    var t = r(this).resizable("instance");
    t.ghost && t.helper && t.helper.get(0).removeChild(t.ghost.get(0));
  } }), r.ui.plugin.add("resizable", "grid", { resize: function() {
    var t, i = r(this).resizable("instance"), s = i.options, o = i.size, l = i.originalSize, u = i.originalPosition, m = i.axis, f = typeof s.grid == "number" ? [s.grid, s.grid] : s.grid, _ = f[0] || 1, w = f[1] || 1, S = Math.round((o.width - l.width) / _) * _, k = Math.round((o.height - l.height) / w) * w, x = l.width + S, M = l.height + k, I = s.maxWidth && s.maxWidth < x, F = s.maxHeight && s.maxHeight < M, B = s.minWidth && s.minWidth > x, Z = s.minHeight && s.minHeight > M;
    s.grid = f, B && (x += _), Z && (M += w), I && (x -= _), F && (M -= w), /^(se|s|e)$/.test(m) ? (i.size.width = x, i.size.height = M) : /^(ne)$/.test(m) ? (i.size.width = x, i.size.height = M, i.position.top = u.top - k) : /^(sw)$/.test(m) ? (i.size.width = x, i.size.height = M, i.position.left = u.left - S) : ((M - w <= 0 || x - _ <= 0) && (t = i._getPaddingPlusBorderDimensions(this)), M - w > 0 ? (i.size.height = M, i.position.top = u.top - k) : (M = w - t.height, i.size.height = M, i.position.top = u.top + l.height - M), x - _ > 0 ? (i.size.width = x, i.position.left = u.left - S) : (x = _ - t.width, i.size.width = x, i.position.left = u.left + l.width - x));
  } }), r.ui.resizable, r.widget("ui.dialog", { version: "1.14.2", options: { appendTo: "body", autoOpen: true, buttons: [], classes: { "ui-dialog": "ui-corner-all", "ui-dialog-titlebar": "ui-corner-all" }, closeOnEscape: true, closeText: "Close", draggable: true, hide: null, height: "auto", maxHeight: null, maxWidth: null, minHeight: 150, minWidth: 150, modal: false, position: { my: "center", at: "center", of: window, collision: "fit", using: function(t) {
    var i = r(this).css(t).offset().top;
    i < 0 && r(this).css("top", t.top - i);
  } }, resizable: true, show: null, title: null, uiDialogTitleHeadingLevel: 0, width: 300, beforeClose: null, close: null, drag: null, dragStart: null, dragStop: null, focus: null, open: null, resize: null, resizeStart: null, resizeStop: null }, sizeRelatedOptions: { buttons: true, height: true, maxHeight: true, maxWidth: true, minHeight: true, minWidth: true, width: true }, resizableRelatedOptions: { maxHeight: true, maxWidth: true, minHeight: true, minWidth: true }, _create: function() {
    this.originalCss = { display: this.element[0].style.display, width: this.element[0].style.width, minHeight: this.element[0].style.minHeight, maxHeight: this.element[0].style.maxHeight, height: this.element[0].style.height }, this.originalPosition = { parent: this.element.parent(), index: this.element.parent().children().index(this.element) }, this.originalTitle = this.element.attr("title"), this.options.title == null && this.originalTitle != null && (this.options.title = this.originalTitle), this.options.disabled && (this.options.disabled = false), this._createWrapper(), this.element.show().removeAttr("title").appendTo(this.uiDialog), this._addClass("ui-dialog-content", "ui-widget-content"), this._createTitlebar(), this._createButtonPane(), this.options.draggable && r.fn.draggable && this._makeDraggable(), this.options.resizable && r.fn.resizable && this._makeResizable(), this._isOpen = false, this._trackFocus();
  }, _init: function() {
    this.options.autoOpen && this.open();
  }, _appendTo: function() {
    var t = this.options.appendTo;
    return t && (t.jquery || t.nodeType) ? r(t) : this.document.find(t || "body").eq(0);
  }, _destroy: function() {
    var t, i = this.originalPosition;
    this._untrackInstance(), this._destroyOverlay(), this.element.removeUniqueId().css(this.originalCss).detach(), this.uiDialog.remove(), this.originalTitle && this.element.attr("title", this.originalTitle), (t = i.parent.children().eq(i.index)).length && t[0] !== this.element[0] ? t.before(this.element) : i.parent.append(this.element);
  }, widget: function() {
    return this.uiDialog;
  }, disable: r.noop, enable: r.noop, close: function(t) {
    var i = this;
    this._isOpen && this._trigger("beforeClose", t) !== false && (this._isOpen = false, this._focusedElement = null, this._destroyOverlay(), this._untrackInstance(), this.opener.filter(":focusable").trigger("focus").length || r(this.document[0].activeElement).trigger("blur"), this._hide(this.uiDialog, this.options.hide, function() {
      i._trigger("close", t);
    }));
  }, isOpen: function() {
    return this._isOpen;
  }, moveToTop: function() {
    this._moveToTop();
  }, _moveToTop: function(t, i) {
    var s = false, o = this.uiDialog.siblings(".ui-front:visible").map(function() {
      return +r(this).css("z-index");
    }).get(), l = Math.max.apply(null, o);
    return l >= +this.uiDialog.css("z-index") && (this.uiDialog.css("z-index", l + 1), s = true), s && !i && this._trigger("focus", t), s;
  }, open: function() {
    var t = this;
    if (this._isOpen) {
      this._moveToTop() && this._focusTabbable();
      return;
    }
    this._isOpen = true, this.opener = r(this.document[0].activeElement), this._size(), this._position(), this._createOverlay(), this._moveToTop(null, true), this.overlay && this.overlay.css("z-index", this.uiDialog.css("z-index") - 1), this._show(this.uiDialog, this.options.show, function() {
      t._focusTabbable(), t._trigger("focus");
    }), this._makeFocusTarget(), this._trigger("open");
  }, _focusTabbable: function() {
    var t = this._focusedElement;
    t || (t = this.element.find("[autofocus]")), t.length || (t = this.element.find(":tabbable")), t.length || (t = this.uiDialogButtonPane.find(":tabbable")), t.length || (t = this.uiDialogTitlebarClose.filter(":tabbable")), t.length || (t = this.uiDialog), t.eq(0).trigger("focus");
  }, _restoreTabbableFocus: function() {
    var t = this.document[0].activeElement;
    this.uiDialog[0] === t || r.contains(this.uiDialog[0], t) || this._focusTabbable();
  }, _keepFocus: function(t) {
    t.preventDefault(), this._restoreTabbableFocus();
  }, _createWrapper: function() {
    this.uiDialog = r("<div>").hide().attr({ tabIndex: -1, role: "dialog", "aria-modal": this.options.modal ? "true" : null }).appendTo(this._appendTo()), this._addClass(this.uiDialog, "ui-dialog", "ui-widget ui-widget-content ui-front"), this._on(this.uiDialog, { keydown: function(t) {
      if (this.options.closeOnEscape && !t.isDefaultPrevented() && t.keyCode && t.keyCode === r.ui.keyCode.ESCAPE) {
        t.preventDefault(), this.close(t);
        return;
      }
      if (!(t.keyCode !== r.ui.keyCode.TAB || t.isDefaultPrevented())) {
        var i = this.uiDialog.find(":tabbable"), s = i.first(), o = i.last();
        t.target !== o[0] && t.target !== this.uiDialog[0] || t.shiftKey ? (t.target === s[0] || t.target === this.uiDialog[0]) && t.shiftKey && (this._delay(function() {
          o.trigger("focus");
        }), t.preventDefault()) : (this._delay(function() {
          s.trigger("focus");
        }), t.preventDefault());
      }
    }, mousedown: function(t) {
      this._moveToTop(t) && this._focusTabbable();
    } }), this.element.find("[aria-describedby]").length || this.uiDialog.attr({ "aria-describedby": this.element.uniqueId().attr("id") });
  }, _createTitlebar: function() {
    var t;
    this.uiDialogTitlebar = r("<div>"), this._addClass(this.uiDialogTitlebar, "ui-dialog-titlebar", "ui-widget-header ui-helper-clearfix"), this._on(this.uiDialogTitlebar, { mousedown: function(i) {
      r(i.target).closest(".ui-dialog-titlebar-close") || this.uiDialog.trigger("focus");
    } }), this.uiDialogTitlebarClose = r("<button type='button'></button>").button({ label: r("<a>").text(this.options.closeText).html(), icon: "ui-icon-closethick", showLabel: false }).appendTo(this.uiDialogTitlebar), this._addClass(this.uiDialogTitlebarClose, "ui-dialog-titlebar-close"), this._on(this.uiDialogTitlebarClose, { click: function(i) {
      i.preventDefault(), this.close(i);
    } }), t = r("<" + (Number.isInteger(this.options.uiDialogTitleHeadingLevel) && this.options.uiDialogTitleHeadingLevel > 0 && this.options.uiDialogTitleHeadingLevel <= 6 ? "h" + this.options.uiDialogTitleHeadingLevel : "span") + ">").uniqueId().prependTo(this.uiDialogTitlebar), this._addClass(t, "ui-dialog-title"), this._title(t), this.uiDialogTitlebar.prependTo(this.uiDialog), this.uiDialog.attr({ "aria-labelledby": t.attr("id") });
  }, _title: function(t) {
    this.options.title ? t.text(this.options.title) : t.html("&#160;");
  }, _createButtonPane: function() {
    this.uiDialogButtonPane = r("<div>"), this._addClass(this.uiDialogButtonPane, "ui-dialog-buttonpane", "ui-widget-content ui-helper-clearfix"), this.uiButtonSet = r("<div>").appendTo(this.uiDialogButtonPane), this._addClass(this.uiButtonSet, "ui-dialog-buttonset"), this._createButtons();
  }, _createButtons: function() {
    var t = this, i = this.options.buttons;
    if (this.uiDialogButtonPane.remove(), this.uiButtonSet.empty(), r.isEmptyObject(i) || Array.isArray(i) && !i.length) {
      this._removeClass(this.uiDialog, "ui-dialog-buttons");
      return;
    }
    r.each(i, function(s, o) {
      var l, u;
      o = typeof o == "function" ? { click: o, text: s } : o, l = (o = r.extend({ type: "button" }, o)).click, u = { icon: o.icon, iconPosition: o.iconPosition, showLabel: o.showLabel, icons: o.icons, text: o.text }, delete o.click, delete o.icon, delete o.iconPosition, delete o.showLabel, delete o.icons, typeof o.text == "boolean" && delete o.text, r("<button></button>", o).button(u).appendTo(t.uiButtonSet).on("click", function() {
        l.apply(t.element[0], arguments);
      });
    }), this._addClass(this.uiDialog, "ui-dialog-buttons"), this.uiDialogButtonPane.appendTo(this.uiDialog);
  }, _makeDraggable: function() {
    var t = this, i = this.options;
    function s(o) {
      return { position: o.position, offset: o.offset };
    }
    this.uiDialog.draggable({ cancel: ".ui-dialog-content, .ui-dialog-titlebar-close", handle: ".ui-dialog-titlebar", containment: "document", start: function(o, l) {
      t._addClass(r(this), "ui-dialog-dragging"), t._blockFrames(), t._trigger("dragStart", o, s(l));
    }, drag: function(o, l) {
      t._trigger("drag", o, s(l));
    }, stop: function(o, l) {
      var u = l.offset.left - t.document.scrollLeft(), m = l.offset.top - t.document.scrollTop();
      i.position = { my: "left top", at: "left" + (u >= 0 ? "+" : "") + u + " top" + (m >= 0 ? "+" : "") + m, of: t.window }, t._removeClass(r(this), "ui-dialog-dragging"), t._unblockFrames(), t._trigger("dragStop", o, s(l));
    } });
  }, _makeResizable: function() {
    var t = this, i = this.options, s = i.resizable, o = this.uiDialog.css("position");
    function l(u) {
      return { originalPosition: u.originalPosition, originalSize: u.originalSize, position: u.position, size: u.size };
    }
    this.uiDialog.resizable({ cancel: ".ui-dialog-content", containment: "document", alsoResize: this.element, maxWidth: i.maxWidth, maxHeight: i.maxHeight, minWidth: i.minWidth, minHeight: this._minHeight(), handles: typeof s == "string" ? s : "n,e,s,w,se,sw,ne,nw", start: function(u, m) {
      t._addClass(r(this), "ui-dialog-resizing"), t._blockFrames(), t._trigger("resizeStart", u, l(m));
    }, resize: function(u, m) {
      t._trigger("resize", u, l(m));
    }, stop: function(u, m) {
      var f = t.uiDialog.offset(), _ = f.left - t.document.scrollLeft(), w = f.top - t.document.scrollTop();
      i.height = t.uiDialog.height(), i.width = t.uiDialog.width(), i.position = { my: "left top", at: "left" + (_ >= 0 ? "+" : "") + _ + " top" + (w >= 0 ? "+" : "") + w, of: t.window }, t._removeClass(r(this), "ui-dialog-resizing"), t._unblockFrames(), t._trigger("resizeStop", u, l(m));
    } }).css("position", o);
  }, _trackFocus: function() {
    this._on(this.widget(), { focusin: function(t) {
      this._makeFocusTarget(), this._focusedElement = r(t.target);
    } });
  }, _makeFocusTarget: function() {
    this._untrackInstance(), this._trackingInstances().unshift(this);
  }, _untrackInstance: function() {
    var t = this._trackingInstances(), i = r.inArray(this, t);
    i !== -1 && t.splice(i, 1);
  }, _trackingInstances: function() {
    var t = this.document.data("ui-dialog-instances");
    return t || (t = [], this.document.data("ui-dialog-instances", t)), t;
  }, _minHeight: function() {
    var t = this.options;
    return t.height === "auto" ? t.minHeight : Math.min(t.minHeight, t.height);
  }, _position: function() {
    var t = this.uiDialog.is(":visible");
    t || this.uiDialog.show(), this.uiDialog.position(this.options.position), t || this.uiDialog.hide();
  }, _setOptions: function(t) {
    var i = this, s = false, o = {};
    r.each(t, function(l, u) {
      i._setOption(l, u), l in i.sizeRelatedOptions && (s = true), l in i.resizableRelatedOptions && (o[l] = u);
    }), s && (this._size(), this._position()), this.uiDialog.is(":data(ui-resizable)") && this.uiDialog.resizable("option", o);
  }, _setOption: function(t, i) {
    var s, o, l = this.uiDialog;
    t !== "disabled" && (this._super(t, i), t === "appendTo" && this.uiDialog.appendTo(this._appendTo()), t === "buttons" && this._createButtons(), t === "closeText" && this.uiDialogTitlebarClose.button({ label: r("<a>").text("" + this.options.closeText).html() }), t === "draggable" && ((s = l.is(":data(ui-draggable)")) && !i && l.draggable("destroy"), !s && i && this._makeDraggable()), t === "position" && this._position(), t !== "resizable" || ((o = l.is(":data(ui-resizable)")) && !i && l.resizable("destroy"), o && typeof i == "string" && l.resizable("option", "handles", i), o || i === false || this._makeResizable()), t === "title" && this._title(this.uiDialogTitlebar.find(".ui-dialog-title")), t === "modal" && l.attr("aria-modal", i ? "true" : null));
  }, _size: function() {
    var t, i, s, o = this.options;
    this.element.show().css({ width: "auto", minHeight: 0, maxHeight: "none", height: 0 }), o.minWidth > o.width && (o.width = o.minWidth), t = this.uiDialog.css({ height: "auto", width: o.width }).outerHeight(), i = Math.max(0, o.minHeight - t), s = typeof o.maxHeight == "number" ? Math.max(0, o.maxHeight - t) : "none", o.height === "auto" ? this.element.css({ minHeight: i, maxHeight: s, height: "auto" }) : this.element.height(Math.max(0, o.height - t)), this.uiDialog.is(":data(ui-resizable)") && this.uiDialog.resizable("option", "minHeight", this._minHeight());
  }, _blockFrames: function() {
    this.iframeBlocks = this.document.find("iframe").map(function() {
      var t = r(this);
      return r("<div>").css({ position: "absolute", width: t.outerWidth(), height: t.outerHeight() }).appendTo(t.parent()).offset(t.offset())[0];
    });
  }, _unblockFrames: function() {
    this.iframeBlocks && (this.iframeBlocks.remove(), delete this.iframeBlocks);
  }, _allowInteraction: function(t) {
    return !!r(t.target).closest(".ui-dialog").length || !!r(t.target).closest(".ui-datepicker").length;
  }, _createOverlay: function() {
    if (this.options.modal) {
      var t = true;
      this._delay(function() {
        t = false;
      }), this.document.data("ui-dialog-overlays") || this.document.on("focusin.ui-dialog", function(i) {
        if (!t) {
          var s = this._trackingInstances()[0];
          s._allowInteraction(i) || (i.preventDefault(), s._focusTabbable());
        }
      }.bind(this)), this.overlay = r("<div>").appendTo(this._appendTo()), this._addClass(this.overlay, null, "ui-widget-overlay ui-front"), this._on(this.overlay, { mousedown: "_keepFocus" }), this.document.data("ui-dialog-overlays", (this.document.data("ui-dialog-overlays") || 0) + 1);
    }
  }, _destroyOverlay: function() {
    if (this.options.modal && this.overlay) {
      var t = this.document.data("ui-dialog-overlays") - 1;
      t ? this.document.data("ui-dialog-overlays", t) : (this.document.off("focusin.ui-dialog"), this.document.removeData("ui-dialog-overlays")), this.overlay.remove(), this.overlay = null;
    }
  } }), r.uiBackCompat === true && r.widget("ui.dialog", r.ui.dialog, { options: { dialogClass: "" }, _createWrapper: function() {
    this._super(), this.uiDialog.addClass(this.options.dialogClass);
  }, _setOption: function(t, i) {
    t === "dialogClass" && this.uiDialog.removeClass(this.options.dialogClass).addClass(i), this._superApply(arguments);
  } }), r.ui.dialog, r.widget("ui.droppable", { version: "1.14.2", widgetEventPrefix: "drop", options: { accept: "*", addClasses: true, greedy: false, scope: "default", tolerance: "intersect", activate: null, deactivate: null, drop: null, out: null, over: null }, _create: function() {
    var t, i = this.options, s = i.accept;
    this.isover = false, this.isout = true, this.accept = typeof s == "function" ? s : function(o) {
      return o.is(s);
    }, this.proportions = function() {
      if (!arguments.length) return t || (t = { width: this.element[0].offsetWidth, height: this.element[0].offsetHeight });
      t = arguments[0];
    }, this._addToManager(i.scope), i.addClasses && this._addClass("ui-droppable");
  }, _addToManager: function(t) {
    r.ui.ddmanager.droppables[t] = r.ui.ddmanager.droppables[t] || [], r.ui.ddmanager.droppables[t].push(this);
  }, _splice: function(t) {
    for (var i = 0; i < t.length; i++) t[i] === this && t.splice(i, 1);
  }, _destroy: function() {
    var t = r.ui.ddmanager.droppables[this.options.scope];
    this._splice(t);
  }, _setOption: function(t, i) {
    if (t === "accept") this.accept = typeof i == "function" ? i : function(o) {
      return o.is(i);
    };
    else if (t === "scope") {
      var s = r.ui.ddmanager.droppables[this.options.scope];
      this._splice(s), this._addToManager(i);
    }
    this._super(t, i);
  }, _activate: function(t) {
    var i = r.ui.ddmanager.current;
    this._addActiveClass(), i && this._trigger("activate", t, this.ui(i));
  }, _deactivate: function(t) {
    var i = r.ui.ddmanager.current;
    this._removeActiveClass(), i && this._trigger("deactivate", t, this.ui(i));
  }, _over: function(t) {
    var i = r.ui.ddmanager.current;
    i && (i.currentItem || i.element)[0] !== this.element[0] && this.accept.call(this.element[0], i.currentItem || i.element) && (this._addHoverClass(), this._trigger("over", t, this.ui(i)));
  }, _out: function(t) {
    var i = r.ui.ddmanager.current;
    i && (i.currentItem || i.element)[0] !== this.element[0] && this.accept.call(this.element[0], i.currentItem || i.element) && (this._removeHoverClass(), this._trigger("out", t, this.ui(i)));
  }, _drop: function(t, i) {
    var s = i || r.ui.ddmanager.current, o = false;
    return !!s && (s.currentItem || s.element)[0] !== this.element[0] && (this.element.find(":data(ui-droppable)").not(".ui-draggable-dragging").each(function() {
      var l = r(this).droppable("instance");
      if (l.options.greedy && !l.options.disabled && l.options.scope === s.options.scope && l.accept.call(l.element[0], s.currentItem || s.element) && r.ui.intersect(s, r.extend(l, { offset: l.element.offset() }), l.options.tolerance, t)) return o = true, false;
    }), !o && !!this.accept.call(this.element[0], s.currentItem || s.element) && (this._removeActiveClass(), this._removeHoverClass(), this._trigger("drop", t, this.ui(s)), this.element));
  }, ui: function(t) {
    return { draggable: t.currentItem || t.element, helper: t.helper, position: t.position, offset: t.positionAbs };
  }, _addHoverClass: function() {
    this._addClass("ui-droppable-hover");
  }, _removeHoverClass: function() {
    this._removeClass("ui-droppable-hover");
  }, _addActiveClass: function() {
    this._addClass("ui-droppable-active");
  }, _removeActiveClass: function() {
    this._removeClass("ui-droppable-active");
  } }), r.ui.intersect = function(t, i, s, o) {
    if (!i.offset) return false;
    var l, u, m, f, _ = (t.positionAbs || t.position.absolute).left + t.margins.left, w = (t.positionAbs || t.position.absolute).top + t.margins.top, S = _ + t.helperProportions.width, k = w + t.helperProportions.height, x = i.offset.left, M = i.offset.top, I = x + i.proportions().width, F = M + i.proportions().height;
    switch (s) {
      case "fit":
        return x <= _ && S <= I && M <= w && k <= F;
      case "intersect":
        return x < _ + t.helperProportions.width / 2 && S - t.helperProportions.width / 2 < I && M < w + t.helperProportions.height / 2 && k - t.helperProportions.height / 2 < F;
      case "pointer":
        return l = o.pageY, u = i.proportions().height, l >= M && l < M + u && (m = o.pageX, f = i.proportions().width, m >= x && m < x + f);
      case "touch":
        return (w >= M && w <= F || k >= M && k <= F || w < M && k > F) && (_ >= x && _ <= I || S >= x && S <= I || _ < x && S > I);
      default:
        return false;
    }
  }, r.ui.ddmanager = { current: null, droppables: { default: [] }, prepareOffsets: function(t, i) {
    var s, o, l = r.ui.ddmanager.droppables[t.options.scope] || [], u = i ? i.type : null, m = (t.currentItem || t.element).find(":data(ui-droppable)").addBack();
    t: for (s = 0; s < l.length; s++) if (!l[s].options.disabled && (!t || l[s].accept.call(l[s].element[0], t.currentItem || t.element))) {
      for (o = 0; o < m.length; o++) if (m[o] === l[s].element[0]) {
        l[s].proportions().height = 0;
        continue t;
      }
      l[s].visible = l[s].element.css("display") !== "none", l[s].visible && (u === "mousedown" && l[s]._activate.call(l[s], i), l[s].offset = l[s].element.offset(), l[s].proportions({ width: l[s].element[0].offsetWidth, height: l[s].element[0].offsetHeight }));
    }
  }, drop: function(t, i) {
    var s = false;
    return r.each((r.ui.ddmanager.droppables[t.options.scope] || []).slice(), function() {
      this.options && (!this.options.disabled && this.visible && r.ui.intersect(t, this, this.options.tolerance, i) && (s = this._drop.call(this, i) || s), !this.options.disabled && this.visible && this.accept.call(this.element[0], t.currentItem || t.element) && (this.isout = true, this.isover = false, this._deactivate.call(this, i)));
    }), s;
  }, dragStart: function(t, i) {
    t.element.parentsUntil("body").on("scroll.droppable", function() {
      t.options.refreshPositions || r.ui.ddmanager.prepareOffsets(t, i);
    });
  }, drag: function(t, i) {
    t.options.refreshPositions && r.ui.ddmanager.prepareOffsets(t, i), r.each(r.ui.ddmanager.droppables[t.options.scope] || [], function() {
      if (!this.options.disabled && !this.greedyChild && this.visible) {
        var s, o, l, u = r.ui.intersect(t, this, this.options.tolerance, i), m = !u && this.isover ? "isout" : u && !this.isover ? "isover" : null;
        m && (this.options.greedy && (o = this.options.scope, (l = this.element.parents(":data(ui-droppable)").filter(function() {
          return r(this).droppable("instance").options.scope === o;
        })).length && ((s = r(l[0]).droppable("instance")).greedyChild = m === "isover")), s && m === "isover" && (s.isover = false, s.isout = true, s._out.call(s, i)), this[m] = true, this[m === "isout" ? "isover" : "isout"] = false, this[m === "isover" ? "_over" : "_out"].call(this, i), s && m === "isout" && (s.isout = false, s.isover = true, s._over.call(s, i)));
      }
    });
  }, dragStop: function(t, i) {
    t.element.parentsUntil("body").off("scroll.droppable"), t.options.refreshPositions || r.ui.ddmanager.prepareOffsets(t, i);
  } }, r.uiBackCompat === true && r.widget("ui.droppable", r.ui.droppable, { options: { hoverClass: false, activeClass: false }, _addActiveClass: function() {
    this._super(), this.options.activeClass && this.element.addClass(this.options.activeClass);
  }, _removeActiveClass: function() {
    this._super(), this.options.activeClass && this.element.removeClass(this.options.activeClass);
  }, _addHoverClass: function() {
    this._super(), this.options.hoverClass && this.element.addClass(this.options.hoverClass);
  }, _removeHoverClass: function() {
    this._super(), this.options.hoverClass && this.element.removeClass(this.options.hoverClass);
  } }), r.ui.droppable, r.widget("ui.progressbar", { version: "1.14.2", options: { classes: { "ui-progressbar": "ui-corner-all", "ui-progressbar-value": "ui-corner-left", "ui-progressbar-complete": "ui-corner-right" }, max: 100, value: 0, change: null, complete: null }, min: 0, _create: function() {
    this.oldValue = this.options.value = this._constrainedValue(), this.element.attr({ role: "progressbar", "aria-valuemin": this.min }), this._addClass("ui-progressbar", "ui-widget ui-widget-content"), this.valueDiv = r("<div>").appendTo(this.element), this._addClass(this.valueDiv, "ui-progressbar-value", "ui-widget-header"), this._refreshValue();
  }, _destroy: function() {
    this.element.removeAttr("role aria-valuemin aria-valuemax aria-valuenow"), this.valueDiv.remove();
  }, value: function(t) {
    if (t === void 0) return this.options.value;
    this.options.value = this._constrainedValue(t), this._refreshValue();
  }, _constrainedValue: function(t) {
    return t === void 0 && (t = this.options.value), this.indeterminate = t === false, typeof t != "number" && (t = 0), !this.indeterminate && Math.min(this.options.max, Math.max(this.min, t));
  }, _setOptions: function(t) {
    var i = t.value;
    delete t.value, this._super(t), this.options.value = this._constrainedValue(i), this._refreshValue();
  }, _setOption: function(t, i) {
    t === "max" && (i = Math.max(this.min, i)), this._super(t, i);
  }, _setOptionDisabled: function(t) {
    this._super(t), this.element.attr("aria-disabled", t), this._toggleClass(null, "ui-state-disabled", !!t);
  }, _percentage: function() {
    return this.indeterminate ? 100 : 100 * (this.options.value - this.min) / (this.options.max - this.min);
  }, _refreshValue: function() {
    var t = this.options.value, i = this._percentage();
    this.valueDiv.toggle(this.indeterminate || t > this.min).width(i.toFixed(0) + "%"), this._toggleClass(this.valueDiv, "ui-progressbar-complete", null, t === this.options.max)._toggleClass("ui-progressbar-indeterminate", null, this.indeterminate), this.indeterminate ? (this.element.removeAttr("aria-valuenow"), this.overlayDiv || (this.overlayDiv = r("<div>").appendTo(this.valueDiv), this._addClass(this.overlayDiv, "ui-progressbar-overlay"))) : (this.element.attr({ "aria-valuemax": this.options.max, "aria-valuenow": t }), this.overlayDiv && (this.overlayDiv.remove(), this.overlayDiv = null)), this.oldValue !== t && (this.oldValue = t, this._trigger("change")), t === this.options.max && this._trigger("complete");
  } }), r.widget("ui.selectable", r.ui.mouse, { version: "1.14.2", options: { appendTo: "body", autoRefresh: true, distance: 0, filter: "*", tolerance: "touch", selected: null, selecting: null, start: null, stop: null, unselected: null, unselecting: null }, _create: function() {
    var t = this;
    this._addClass("ui-selectable"), this.dragged = false, this.refresh = function() {
      t.elementPos = r(t.element[0]).offset(), t.selectees = r(t.options.filter, t.element[0]), t._addClass(t.selectees, "ui-selectee"), t.selectees.each(function() {
        var i = r(this), s = i.offset(), o = { left: s.left - t.elementPos.left, top: s.top - t.elementPos.top };
        r.data(this, "selectable-item", { element: this, $element: i, left: o.left, top: o.top, right: o.left + i.outerWidth(), bottom: o.top + i.outerHeight(), startselected: false, selected: i.hasClass("ui-selected"), selecting: i.hasClass("ui-selecting"), unselecting: i.hasClass("ui-unselecting") });
      });
    }, this.refresh(), this._mouseInit(), this.helper = r("<div>"), this._addClass(this.helper, "ui-selectable-helper");
  }, _destroy: function() {
    this.selectees.removeData("selectable-item"), this._mouseDestroy();
  }, _mouseStart: function(t) {
    var i = this, s = this.options;
    this.opos = [t.pageX, t.pageY], this.elementPos = r(this.element[0]).offset(), !this.options.disabled && (this.selectees = r(s.filter, this.element[0]), this._trigger("start", t), r(s.appendTo).append(this.helper), this.helper.css({ left: t.pageX, top: t.pageY, width: 0, height: 0 }), s.autoRefresh && this.refresh(), this.selectees.filter(".ui-selected").each(function() {
      var o = r.data(this, "selectable-item");
      o.startselected = true, t.metaKey || t.ctrlKey || (i._removeClass(o.$element, "ui-selected"), o.selected = false, i._addClass(o.$element, "ui-unselecting"), o.unselecting = true, i._trigger("unselecting", t, { unselecting: o.element }));
    }), r(t.target).parents().addBack().each(function() {
      var o, l = r.data(this, "selectable-item");
      if (l) return o = !t.metaKey && !t.ctrlKey || !l.$element.hasClass("ui-selected"), i._removeClass(l.$element, o ? "ui-unselecting" : "ui-selected")._addClass(l.$element, o ? "ui-selecting" : "ui-unselecting"), l.unselecting = !o, l.selecting = o, l.selected = o, o ? i._trigger("selecting", t, { selecting: l.element }) : i._trigger("unselecting", t, { unselecting: l.element }), false;
    }));
  }, _mouseDrag: function(t) {
    if (this.dragged = true, !this.options.disabled) {
      var i, s = this, o = this.options, l = this.opos[0], u = this.opos[1], m = t.pageX, f = t.pageY;
      return l > m && (i = m, m = l, l = i), u > f && (i = f, f = u, u = i), this.helper.css({ left: l, top: u, width: m - l, height: f - u }), this.selectees.each(function() {
        var _ = r.data(this, "selectable-item"), w = false, S = {};
        _ && _.element !== s.element[0] && (S.left = _.left + s.elementPos.left, S.right = _.right + s.elementPos.left, S.top = _.top + s.elementPos.top, S.bottom = _.bottom + s.elementPos.top, o.tolerance === "touch" ? w = !(S.left > m || S.right < l || S.top > f || S.bottom < u) : o.tolerance === "fit" && (w = S.left > l && S.right < m && S.top > u && S.bottom < f), w ? (_.selected && (s._removeClass(_.$element, "ui-selected"), _.selected = false), _.unselecting && (s._removeClass(_.$element, "ui-unselecting"), _.unselecting = false), _.selecting || (s._addClass(_.$element, "ui-selecting"), _.selecting = true, s._trigger("selecting", t, { selecting: _.element }))) : (_.selecting && ((t.metaKey || t.ctrlKey) && _.startselected ? (s._removeClass(_.$element, "ui-selecting"), _.selecting = false, s._addClass(_.$element, "ui-selected"), _.selected = true) : (s._removeClass(_.$element, "ui-selecting"), _.selecting = false, _.startselected && (s._addClass(_.$element, "ui-unselecting"), _.unselecting = true), s._trigger("unselecting", t, { unselecting: _.element }))), !_.selected || t.metaKey || t.ctrlKey || _.startselected || (s._removeClass(_.$element, "ui-selected"), _.selected = false, s._addClass(_.$element, "ui-unselecting"), _.unselecting = true, s._trigger("unselecting", t, { unselecting: _.element }))));
      }), false;
    }
  }, _mouseStop: function(t) {
    var i = this;
    return this.dragged = false, r(".ui-unselecting", this.element[0]).each(function() {
      var s = r.data(this, "selectable-item");
      i._removeClass(s.$element, "ui-unselecting"), s.unselecting = false, s.startselected = false, i._trigger("unselected", t, { unselected: s.element });
    }), r(".ui-selecting", this.element[0]).each(function() {
      var s = r.data(this, "selectable-item");
      i._removeClass(s.$element, "ui-selecting")._addClass(s.$element, "ui-selected"), s.selecting = false, s.selected = true, s.startselected = true, i._trigger("selected", t, { selected: s.element });
    }), this._trigger("stop", t), this.helper.remove(), false;
  } }), r.widget("ui.selectmenu", [r.ui.formResetMixin, { version: "1.14.2", defaultElement: "<select>", options: { appendTo: null, classes: { "ui-selectmenu-button-open": "ui-corner-top", "ui-selectmenu-button-closed": "ui-corner-all" }, disabled: null, icons: { button: "ui-icon-triangle-1-s" }, position: { my: "left top", at: "left bottom", collision: "none" }, width: false, change: null, close: null, focus: null, open: null, select: null }, _create: function() {
    var t = this.element.uniqueId().attr("id");
    this.ids = { element: t, button: t + "-button", menu: t + "-menu" }, this._drawButton(), this._drawMenu(), this._bindFormResetHandler(), this._rendered = false, this.menuItems = r();
  }, _drawButton: function() {
    var t, i = this, s = this._parseOption(this.element.find("option:selected"), this.element[0].selectedIndex);
    this.labels = this.element.labels().attr("for", this.ids.button), this._on(this.labels, { click: function(o) {
      this.button.trigger("focus"), o.preventDefault();
    } }), this.element.hide(), this.button = r("<span>", { tabindex: this.options.disabled ? -1 : 0, id: this.ids.button, role: "combobox", "aria-expanded": "false", "aria-autocomplete": "list", "aria-owns": this.ids.menu, "aria-haspopup": "true", title: this.element.attr("title") }).insertAfter(this.element), this._addClass(this.button, "ui-selectmenu-button ui-selectmenu-button-closed", "ui-button ui-widget"), t = r("<span>").appendTo(this.button), this._addClass(t, "ui-selectmenu-icon", "ui-icon " + this.options.icons.button), this.buttonItem = this._renderButtonItem(s).appendTo(this.button), this.options.width !== false && this._resizeButton(), this._on(this.button, this._buttonEvents), this.button.one("focusin", function() {
      i._rendered || i._refreshMenu();
    });
  }, _drawMenu: function() {
    var t = this;
    this.menu = r("<ul>", { "aria-hidden": "true", "aria-labelledby": this.ids.button, id: this.ids.menu }), this.menuWrap = r("<div>").append(this.menu), this._addClass(this.menuWrap, "ui-selectmenu-menu", "ui-front"), this.menuWrap.appendTo(this._appendTo()), this.menuInstance = this.menu.menu({ classes: { "ui-menu": "ui-corner-bottom" }, role: "listbox", select: function(i, s) {
      i.preventDefault(), t._select(s.item.data("ui-selectmenu-item"), i);
    }, focus: function(i, s) {
      var o = s.item.data("ui-selectmenu-item");
      t.focusIndex == null || o.index === t.focusIndex || (t._trigger("focus", i, { item: o }), t.isOpen || t._select(o, i)), t.focusIndex = o.index, t.button.attr("aria-activedescendant", t.menuItems.eq(o.index).attr("id"));
    } }).menu("instance"), this.menuInstance._off(this.menu, "mouseleave"), this.menuInstance._closeOnDocumentClick = function() {
      return false;
    }, this.menuInstance._isDivider = function() {
      return false;
    };
  }, refresh: function() {
    this._refreshMenu(), this.buttonItem.replaceWith(this.buttonItem = this._renderButtonItem(this._getSelectedItem().data("ui-selectmenu-item") || {})), this.options.width === null && this._resizeButton();
  }, _refreshMenu: function() {
    var t, i = this.element.find("option");
    this.menu.empty(), this._parseOptions(i), this._renderMenu(this.menu, this.items), this.menuInstance.refresh(), this.menuItems = this.menu.find("li").not(".ui-selectmenu-optgroup").find(".ui-menu-item-wrapper"), this._rendered = true, i.length && (t = this._getSelectedItem(), this.menuInstance.focus(null, t), this._setAria(t.data("ui-selectmenu-item")), this._setOption("disabled", this.element.prop("disabled")));
  }, open: function(t) {
    this.options.disabled || (this._rendered ? (this._removeClass(this.menu.find(".ui-state-active"), null, "ui-state-active"), this.menuInstance.focus(null, this._getSelectedItem())) : this._refreshMenu(), this.menuItems.length && (this.isOpen = true, this._toggleAttr(), this._resizeMenu(), this._position(), this._on(this.document, this._documentClick), this._trigger("open", t)));
  }, _position: function() {
    this.menuWrap.position(r.extend({ of: this.button }, this.options.position));
  }, close: function(t) {
    this.isOpen && (this.isOpen = false, this._toggleAttr(), this.range = null, this._off(this.document), this._trigger("close", t));
  }, widget: function() {
    return this.button;
  }, menuWidget: function() {
    return this.menu;
  }, _renderButtonItem: function(t) {
    var i = r("<span>");
    return this._setText(i, t.label), this._addClass(i, "ui-selectmenu-text"), i;
  }, _renderMenu: function(t, i) {
    var s = this, o = "";
    r.each(i, function(l, u) {
      var m;
      u.optgroup !== o && (m = r("<li>", { text: u.optgroup }), s._addClass(m, "ui-selectmenu-optgroup", "ui-menu-divider" + (u.element.parent("optgroup").prop("disabled") ? " ui-state-disabled" : "")), m.appendTo(t), o = u.optgroup), s._renderItemData(t, u);
    });
  }, _renderItemData: function(t, i) {
    return this._renderItem(t, i).data("ui-selectmenu-item", i);
  }, _renderItem: function(t, i) {
    var s = r("<li>"), o = r("<div>", { title: i.element.attr("title") });
    return i.disabled && this._addClass(s, null, "ui-state-disabled"), i.hidden ? s.prop("hidden", true) : this._setText(o, i.label), s.append(o).appendTo(t);
  }, _setText: function(t, i) {
    i ? t.text(i) : t.html("&#160;");
  }, _move: function(t, i) {
    var s, o, l = ".ui-menu-item";
    this.isOpen ? s = this.menuItems.eq(this.focusIndex).parent("li") : (s = this.menuItems.eq(this.element[0].selectedIndex).parent("li"), l += ":not(.ui-state-disabled)"), (o = t === "first" || t === "last" ? s[t === "first" ? "prevAll" : "nextAll"](l).eq(-1) : s[t + "All"](l).eq(0)).length && this.menuInstance.focus(i, o);
  }, _getSelectedItem: function() {
    return this.menuItems.eq(this.element[0].selectedIndex).parent("li");
  }, _toggle: function(t) {
    this[this.isOpen ? "close" : "open"](t);
  }, _setSelection: function() {
    var t;
    this.range && ((t = window.getSelection()).removeAllRanges(), t.addRange(this.range));
  }, _documentClick: { mousedown: function(t) {
    this.isOpen && (r(t.target).closest(".ui-selectmenu-menu, #" + CSS.escape(this.ids.button)).length || this.close(t));
  } }, _buttonEvents: { mousedown: function() {
    var t = window.getSelection();
    t.rangeCount && (this.range = t.getRangeAt(0));
  }, click: function(t) {
    this._setSelection(), this._toggle(t);
  }, keydown: function(t) {
    var i = true;
    switch (t.keyCode) {
      case r.ui.keyCode.TAB:
      case r.ui.keyCode.ESCAPE:
        this.close(t), i = false;
        break;
      case r.ui.keyCode.ENTER:
        this.isOpen && this._selectFocusedItem(t);
        break;
      case r.ui.keyCode.UP:
        t.altKey ? this._toggle(t) : this._move("prev", t);
        break;
      case r.ui.keyCode.DOWN:
        t.altKey ? this._toggle(t) : this._move("next", t);
        break;
      case r.ui.keyCode.SPACE:
        this.isOpen ? this._selectFocusedItem(t) : this._toggle(t);
        break;
      case r.ui.keyCode.LEFT:
        this._move("prev", t);
        break;
      case r.ui.keyCode.RIGHT:
        this._move("next", t);
        break;
      case r.ui.keyCode.HOME:
      case r.ui.keyCode.PAGE_UP:
        this._move("first", t);
        break;
      case r.ui.keyCode.END:
      case r.ui.keyCode.PAGE_DOWN:
        this._move("last", t);
        break;
      default:
        this.menu.trigger(t), i = false;
    }
    i && t.preventDefault();
  } }, _selectFocusedItem: function(t) {
    var i = this.menuItems.eq(this.focusIndex).parent("li");
    i.hasClass("ui-state-disabled") || this._select(i.data("ui-selectmenu-item"), t);
  }, _select: function(t, i) {
    var s = this.element[0].selectedIndex;
    this.element[0].selectedIndex = t.index, this.buttonItem.replaceWith(this.buttonItem = this._renderButtonItem(t)), this._setAria(t), this._trigger("select", i, { item: t }), t.index !== s && this._trigger("change", i, { item: t }), this.close(i);
  }, _setAria: function(t) {
    var i = this.menuItems.eq(t.index).attr("id");
    this.button.attr({ "aria-labelledby": i, "aria-activedescendant": i }), this.menu.attr("aria-activedescendant", i);
  }, _setOption: function(t, i) {
    if (t === "icons") {
      var s = this.button.find("span.ui-icon");
      this._removeClass(s, null, this.options.icons.button)._addClass(s, null, i.button);
    }
    this._super(t, i), t === "appendTo" && this.menuWrap.appendTo(this._appendTo()), t === "width" && this._resizeButton();
  }, _setOptionDisabled: function(t) {
    this._super(t), this.menuInstance.option("disabled", t), this.button.attr("aria-disabled", t), this._toggleClass(this.button, null, "ui-state-disabled", t), this.element.prop("disabled", t), t ? (this.button.attr("tabindex", -1), this.close()) : this.button.attr("tabindex", 0);
  }, _appendTo: function() {
    var t = this.options.appendTo;
    return t && (t = t.jquery || t.nodeType ? r(t) : this.document.find(t).eq(0)), t && t[0] || (t = this.element.closest(".ui-front, dialog")), t.length || (t = this.document[0].body), t;
  }, _toggleAttr: function() {
    this.button.attr("aria-expanded", this.isOpen), this._removeClass(this.button, "ui-selectmenu-button-" + (this.isOpen ? "closed" : "open"))._addClass(this.button, "ui-selectmenu-button-" + (this.isOpen ? "open" : "closed"))._toggleClass(this.menuWrap, "ui-selectmenu-open", null, this.isOpen), this.menu.attr("aria-hidden", !this.isOpen);
  }, _resizeButton: function() {
    var t = this.options.width;
    if (t === false) {
      this.button.css("width", "");
      return;
    }
    t === null && (t = this.element.show().outerWidth(), this.element.hide()), this.button.outerWidth(t);
  }, _resizeMenu: function() {
    this.menu.outerWidth(Math.max(this.button.outerWidth(), this.menu.width("").outerWidth()));
  }, _getCreateOptions: function() {
    var t = this._super();
    return t.disabled = this.element.prop("disabled"), t;
  }, _parseOptions: function(t) {
    var i = this, s = [];
    t.each(function(o, l) {
      s.push(i._parseOption(r(l), o));
    }), this.items = s;
  }, _parseOption: function(t, i) {
    var s = t.parent("optgroup");
    return { element: t, index: i, value: t.val(), label: t.text(), hidden: s.prop("hidden") || t.prop("hidden"), optgroup: s.attr("label") || "", disabled: s.prop("disabled") || t.prop("disabled") };
  }, _destroy: function() {
    this._unbindFormResetHandler(), this.menuWrap.remove(), this.button.remove(), this.element.show(), this.element.removeUniqueId(), this.labels.attr("for", this.ids.element);
  } }]), r.widget("ui.slider", r.ui.mouse, { version: "1.14.2", widgetEventPrefix: "slide", options: { animate: false, classes: { "ui-slider": "ui-corner-all", "ui-slider-handle": "ui-corner-all", "ui-slider-range": "ui-corner-all ui-widget-header" }, distance: 0, max: 100, min: 0, orientation: "horizontal", range: false, step: 1, value: 0, values: null, change: null, slide: null, start: null, stop: null }, numPages: 5, _create: function() {
    this._keySliding = false, this._mouseSliding = false, this._animateOff = true, this._handleIndex = null, this._detectOrientation(), this._mouseInit(), this._calculateNewMax(), this._addClass("ui-slider ui-slider-" + this.orientation, "ui-widget ui-widget-content"), this._refresh(), this._animateOff = false;
  }, _refresh: function() {
    this._createRange(), this._createHandles(), this._setupEvents(), this._refreshValue();
  }, _createHandles: function() {
    var t, i, s = this.options, o = this.element.find(".ui-slider-handle"), l = [];
    for (i = s.values && s.values.length || 1, o.length > i && (o.slice(i).remove(), o = o.slice(0, i)), t = o.length; t < i; t++) l.push("<span tabindex='0'></span>");
    this.handles = o.add(r(l.join("")).appendTo(this.element)), this._addClass(this.handles, "ui-slider-handle", "ui-state-default"), this.handle = this.handles.eq(0), this.handles.each(function(u) {
      r(this).data("ui-slider-handle-index", u).attr("tabIndex", 0);
    });
  }, _createRange: function() {
    var t = this.options;
    t.range ? (t.range === true && (t.values ? t.values.length && t.values.length !== 2 ? t.values = [t.values[0], t.values[0]] : Array.isArray(t.values) && (t.values = t.values.slice(0)) : t.values = [this._valueMin(), this._valueMin()]), this.range && this.range.length ? (this._removeClass(this.range, "ui-slider-range-min ui-slider-range-max"), this.range.css({ left: "", bottom: "" })) : (this.range = r("<div>").appendTo(this.element), this._addClass(this.range, "ui-slider-range")), (t.range === "min" || t.range === "max") && this._addClass(this.range, "ui-slider-range-" + t.range)) : (this.range && this.range.remove(), this.range = null);
  }, _setupEvents: function() {
    this._off(this.handles), this._on(this.handles, this._handleEvents), this._hoverable(this.handles), this._focusable(this.handles);
  }, _destroy: function() {
    this.handles.remove(), this.range && this.range.remove(), this._mouseDestroy();
  }, _mouseCapture: function(t) {
    var i, s, o, l, u, m, f, _ = this, w = this.options;
    return !w.disabled && (this.elementSize = { width: this.element.outerWidth(), height: this.element.outerHeight() }, this.elementOffset = this.element.offset(), i = { x: t.pageX, y: t.pageY }, s = this._normValueFromMouse(i), o = this._valueMax() - this._valueMin() + 1, this.handles.each(function(S) {
      var k = Math.abs(s - _.values(S));
      (o > k || o === k && (S === _._lastChangedValue || _.values(S) === w.min)) && (o = k, l = r(this), u = S);
    }), this._start(t, u) !== false && (this._mouseSliding = true, this._handleIndex = u, this._addClass(l, null, "ui-state-active"), l.trigger("focus"), m = l.offset(), f = !r(t.target).parents().addBack().is(".ui-slider-handle"), this._clickOffset = f ? { left: 0, top: 0 } : { left: t.pageX - m.left - l.width() / 2, top: t.pageY - m.top - l.height() / 2 - (parseInt(l.css("borderTopWidth"), 10) || 0) - (parseInt(l.css("borderBottomWidth"), 10) || 0) + (parseInt(l.css("marginTop"), 10) || 0) }, this.handles.hasClass("ui-state-hover") || this._slide(t, u, s), this._animateOff = true, true));
  }, _mouseStart: function() {
    return true;
  }, _mouseDrag: function(t) {
    var i = { x: t.pageX, y: t.pageY }, s = this._normValueFromMouse(i);
    return this._slide(t, this._handleIndex, s), false;
  }, _mouseStop: function(t) {
    return this._removeClass(this.handles, null, "ui-state-active"), this._mouseSliding = false, this._stop(t, this._handleIndex), this._change(t, this._handleIndex), this._handleIndex = null, this._clickOffset = null, this._animateOff = false, false;
  }, _detectOrientation: function() {
    this.orientation = this.options.orientation === "vertical" ? "vertical" : "horizontal";
  }, _normValueFromMouse: function(t) {
    var i, s, o, l, u;
    return this.orientation === "horizontal" ? (i = this.elementSize.width, s = t.x - this.elementOffset.left - (this._clickOffset ? this._clickOffset.left : 0)) : (i = this.elementSize.height, s = t.y - this.elementOffset.top - (this._clickOffset ? this._clickOffset.top : 0)), (o = s / i) > 1 && (o = 1), o < 0 && (o = 0), this.orientation === "vertical" && (o = 1 - o), l = this._valueMax() - this._valueMin(), u = this._valueMin() + o * l, this._trimAlignValue(u);
  }, _uiHash: function(t, i, s) {
    var o = { handle: this.handles[t], handleIndex: t, value: i !== void 0 ? i : this.value() };
    return this._hasMultipleValues() && (o.value = i !== void 0 ? i : this.values(t), o.values = s || this.values()), o;
  }, _hasMultipleValues: function() {
    return this.options.values && this.options.values.length;
  }, _start: function(t, i) {
    return this._trigger("start", t, this._uiHash(i));
  }, _slide: function(t, i, s) {
    var o, l = this.value(), u = this.values();
    this._hasMultipleValues() && (o = this.values(+!i), l = this.values(i), this.options.values.length === 2 && this.options.range === true && (s = i === 0 ? Math.min(o, s) : Math.max(o, s)), u[i] = s), s !== l && this._trigger("slide", t, this._uiHash(i, s, u)) !== false && (this._hasMultipleValues() ? this.values(i, s) : this.value(s));
  }, _stop: function(t, i) {
    this._trigger("stop", t, this._uiHash(i));
  }, _change: function(t, i) {
    this._keySliding || this._mouseSliding || (this._lastChangedValue = i, this._trigger("change", t, this._uiHash(i)));
  }, value: function(t) {
    if (arguments.length) {
      this.options.value = this._trimAlignValue(t), this._refreshValue(), this._change(null, 0);
      return;
    }
    return this._value();
  }, values: function(t, i) {
    var s, o, l;
    if (arguments.length > 1) {
      this.options.values[t] = this._trimAlignValue(i), this._refreshValue(), this._change(null, t);
      return;
    }
    if (!arguments.length) return this._values();
    if (!Array.isArray(arguments[0])) return this._hasMultipleValues() ? this._values(t) : this.value();
    for (l = 0, s = this.options.values, o = arguments[0]; l < s.length; l += 1) s[l] = this._trimAlignValue(o[l]), this._change(null, l);
    this._refreshValue();
  }, _setOption: function(t, i) {
    var s, o = 0;
    switch (t === "range" && this.options.range === true && (i === "min" ? (this.options.value = this._values(0), this.options.values = null) : i === "max" && (this.options.value = this._values(this.options.values.length - 1), this.options.values = null)), Array.isArray(this.options.values) && (o = this.options.values.length), this._super(t, i), t) {
      case "orientation":
        this._detectOrientation(), this._removeClass("ui-slider-horizontal ui-slider-vertical")._addClass("ui-slider-" + this.orientation), this._refreshValue(), this.options.range && this._refreshRange(i), this.handles.css(i === "horizontal" ? "bottom" : "left", "");
        break;
      case "value":
        this._animateOff = true, this._refreshValue(), this._change(null, 0), this._animateOff = false;
        break;
      case "values":
        for (this._animateOff = true, this._refreshValue(), s = o - 1; s >= 0; s--) this._change(null, s);
        this._animateOff = false;
        break;
      case "step":
      case "min":
      case "max":
        this._animateOff = true, this._calculateNewMax(), this._refreshValue(), this._animateOff = false;
        break;
      case "range":
        this._animateOff = true, this._refresh(), this._animateOff = false;
    }
  }, _setOptionDisabled: function(t) {
    this._super(t), this._toggleClass(null, "ui-state-disabled", !!t);
  }, _value: function() {
    var t = this.options.value;
    return this._trimAlignValue(t);
  }, _values: function(t) {
    var i, s, o;
    if (arguments.length) return i = this.options.values[t], i = this._trimAlignValue(i);
    if (!this._hasMultipleValues()) return [];
    for (o = 0, s = this.options.values.slice(); o < s.length; o += 1) s[o] = this._trimAlignValue(s[o]);
    return s;
  }, _trimAlignValue: function(t) {
    if (t <= this._valueMin()) return this._valueMin();
    if (t >= this._valueMax()) return this._valueMax();
    var i = this.options.step > 0 ? this.options.step : 1, s = (t - this._valueMin()) % i, o = t - s;
    return 2 * Math.abs(s) >= i && (o += s > 0 ? i : -i), parseFloat(o.toFixed(5));
  }, _calculateNewMax: function() {
    var t = this.options.max, i = this._valueMin(), s = this.options.step;
    (t = Math.round((t - i) / s) * s + i) > this.options.max && (t -= s), this.max = parseFloat(t.toFixed(this._precision()));
  }, _precision: function() {
    var t = this._precisionOf(this.options.step);
    return this.options.min !== null && (t = Math.max(t, this._precisionOf(this.options.min))), t;
  }, _precisionOf: function(t) {
    var i = t.toString(), s = i.indexOf(".");
    return s === -1 ? 0 : i.length - s - 1;
  }, _valueMin: function() {
    return this.options.min;
  }, _valueMax: function() {
    return this.max;
  }, _refreshRange: function(t) {
    t === "vertical" && this.range.css({ width: "", left: "" }), t === "horizontal" && this.range.css({ height: "", bottom: "" });
  }, _refreshValue: function() {
    var t, i, s, o, l, u = this.options.range, m = this.options, f = this, _ = !this._animateOff && m.animate, w = {};
    this._hasMultipleValues() ? this.handles.each(function(S) {
      i = (f.values(S) - f._valueMin()) / (f._valueMax() - f._valueMin()) * 100, w[f.orientation === "horizontal" ? "left" : "bottom"] = i + "%", r(this).stop(1, 1)[_ ? "animate" : "css"](w, m.animate), f.options.range === true && (f.orientation === "horizontal" ? (S === 0 && f.range.stop(1, 1)[_ ? "animate" : "css"]({ left: i + "%" }, m.animate), S === 1 && f.range[_ ? "animate" : "css"]({ width: i - t + "%" }, { queue: false, duration: m.animate })) : (S === 0 && f.range.stop(1, 1)[_ ? "animate" : "css"]({ bottom: i + "%" }, m.animate), S === 1 && f.range[_ ? "animate" : "css"]({ height: i - t + "%" }, { queue: false, duration: m.animate }))), t = i;
    }) : (s = this.value(), o = this._valueMin(), i = (l = this._valueMax()) !== o ? (s - o) / (l - o) * 100 : 0, w[this.orientation === "horizontal" ? "left" : "bottom"] = i + "%", this.handle.stop(1, 1)[_ ? "animate" : "css"](w, m.animate), u === "min" && this.orientation === "horizontal" && this.range.stop(1, 1)[_ ? "animate" : "css"]({ width: i + "%" }, m.animate), u === "max" && this.orientation === "horizontal" && this.range.stop(1, 1)[_ ? "animate" : "css"]({ width: 100 - i + "%" }, m.animate), u === "min" && this.orientation === "vertical" && this.range.stop(1, 1)[_ ? "animate" : "css"]({ height: i + "%" }, m.animate), u === "max" && this.orientation === "vertical" && this.range.stop(1, 1)[_ ? "animate" : "css"]({ height: 100 - i + "%" }, m.animate));
  }, _handleEvents: { keydown: function(t) {
    var i, s, o, l = r(t.target).data("ui-slider-handle-index");
    switch (t.keyCode) {
      case r.ui.keyCode.HOME:
      case r.ui.keyCode.END:
      case r.ui.keyCode.PAGE_UP:
      case r.ui.keyCode.PAGE_DOWN:
      case r.ui.keyCode.UP:
      case r.ui.keyCode.RIGHT:
      case r.ui.keyCode.DOWN:
      case r.ui.keyCode.LEFT:
        if (t.preventDefault(), !this._keySliding && (this._keySliding = true, this._addClass(r(t.target), null, "ui-state-active"), this._start(t, l) === false)) return;
    }
    switch (o = this.options.step, i = s = this._hasMultipleValues() ? this.values(l) : this.value(), t.keyCode) {
      case r.ui.keyCode.HOME:
        s = this._valueMin();
        break;
      case r.ui.keyCode.END:
        s = this._valueMax();
        break;
      case r.ui.keyCode.PAGE_UP:
        s = this._trimAlignValue(i + (this._valueMax() - this._valueMin()) / this.numPages);
        break;
      case r.ui.keyCode.PAGE_DOWN:
        s = this._trimAlignValue(i - (this._valueMax() - this._valueMin()) / this.numPages);
        break;
      case r.ui.keyCode.UP:
      case r.ui.keyCode.RIGHT:
        if (i === this._valueMax()) return;
        s = this._trimAlignValue(i + o);
        break;
      case r.ui.keyCode.DOWN:
      case r.ui.keyCode.LEFT:
        if (i === this._valueMin()) return;
        s = this._trimAlignValue(i - o);
    }
    this._slide(t, l, s);
  }, keyup: function(t) {
    var i = r(t.target).data("ui-slider-handle-index");
    this._keySliding && (this._keySliding = false, this._stop(t, i), this._change(t, i), this._removeClass(r(t.target), null, "ui-state-active"));
  } } }), r.widget("ui.sortable", r.ui.mouse, { version: "1.14.2", widgetEventPrefix: "sort", ready: false, options: { appendTo: "parent", axis: false, connectWith: false, containment: false, cursor: "auto", cursorAt: false, dropOnEmpty: true, forcePlaceholderSize: false, forceHelperSize: false, grid: false, handle: false, helper: "original", items: "> *", opacity: false, placeholder: false, revert: false, scroll: true, scrollSensitivity: 20, scrollSpeed: 20, scope: "default", tolerance: "intersect", zIndex: 1e3, activate: null, beforeStop: null, change: null, deactivate: null, out: null, over: null, receive: null, remove: null, sort: null, start: null, stop: null, update: null }, _isOverAxis: function(t, i, s) {
    return t >= i && t < i + s;
  }, _isFloating: function(t) {
    return /left|right/.test(t.css("float")) || /inline|table-cell/.test(t.css("display"));
  }, _create: function() {
    this.containerCache = {}, this._addClass("ui-sortable"), this.refresh(), this.offset = this.element.offset(), this._mouseInit(), this._setHandleClassName(), this.ready = true;
  }, _setOption: function(t, i) {
    this._super(t, i), t === "handle" && this._setHandleClassName();
  }, _setHandleClassName: function() {
    var t = this;
    this._removeClass(this.element.find(".ui-sortable-handle"), "ui-sortable-handle"), r.each(this.items, function() {
      t._addClass(this.instance.options.handle ? this.item.find(this.instance.options.handle) : this.item, "ui-sortable-handle");
    });
  }, _destroy: function() {
    this._mouseDestroy();
    for (var t = this.items.length - 1; t >= 0; t--) this.items[t].item.removeData(this.widgetName + "-item");
    return this;
  }, _mouseCapture: function(t, i) {
    var s = null, o = false, l = this;
    return !this.reverting && !this.options.disabled && this.options.type !== "static" && (this._refreshItems(t), r(t.target).parents().each(function() {
      if (r.data(this, l.widgetName + "-item") === l) return s = r(this), false;
    }), r.data(t.target, l.widgetName + "-item") === l && (s = r(t.target)), !!s && (!this.options.handle || !!i || (r(this.options.handle, s).find("*").addBack().each(function() {
      this === t.target && (o = true);
    }), !!o)) && (this.currentItem = s, this._removeCurrentsFromItems(), true));
  }, _mouseStart: function(t, i, s) {
    var o, l, u = this.options;
    if (this.currentContainer = this, this.refreshPositions(), this.appendTo = r(u.appendTo !== "parent" ? u.appendTo : this.currentItem.parent()), this.helper = this._createHelper(t), this._cacheHelperProportions(), this._cacheMargins(), this.offset = this.currentItem.offset(), this.offset = { top: this.offset.top - this.margins.top, left: this.offset.left - this.margins.left }, r.extend(this.offset, { click: { left: t.pageX - this.offset.left, top: t.pageY - this.offset.top }, relative: this._getRelativeOffset() }), this.helper.css("position", "absolute"), this.cssPosition = this.helper.css("position"), u.cursorAt && this._adjustOffsetFromHelper(u.cursorAt), this.domPosition = { prev: this.currentItem.prev()[0], parent: this.currentItem.parent()[0] }, this.helper[0] !== this.currentItem[0] && this.currentItem.hide(), this._createPlaceholder(), this.scrollParent = this.placeholder.scrollParent(), r.extend(this.offset, { parent: this._getParentOffset() }), u.containment && this._setContainment(), u.cursor && u.cursor !== "auto" && (l = this.document.find("body"), this._storedStylesheet = r("<style>*{ cursor: " + u.cursor + " !important; }</style>").appendTo(l)), u.zIndex && (this.helper.css("zIndex") && (this._storedZIndex = this.helper.css("zIndex")), this.helper.css("zIndex", u.zIndex)), u.opacity && (this.helper.css("opacity") && (this._storedOpacity = this.helper.css("opacity")), this.helper.css("opacity", u.opacity)), this.scrollParent[0] !== this.document[0] && this.scrollParent[0].tagName !== "HTML" && (this.overflowOffset = this.scrollParent.offset()), this._trigger("start", t, this._uiHash()), this._preserveHelperProportions || this._cacheHelperProportions(), !s) for (o = this.containers.length - 1; o >= 0; o--) this.containers[o]._trigger("activate", t, this._uiHash(this));
    return r.ui.ddmanager && (r.ui.ddmanager.current = this), r.ui.ddmanager && !u.dropBehaviour && r.ui.ddmanager.prepareOffsets(this, t), this.dragging = true, this._addClass(this.helper, "ui-sortable-helper"), this.helper.parent().is(this.appendTo) || (this.helper.detach().appendTo(this.appendTo), this.offset.parent = this._getParentOffset()), this.position = this.originalPosition = this._generatePosition(t), this.originalPageX = t.pageX, this.originalPageY = t.pageY, this.lastPositionAbs = this.positionAbs = this._convertPositionTo("absolute"), this._mouseDrag(t), true;
  }, _scroll: function(t) {
    var i = this.options, s = false;
    return this.scrollParent[0] !== this.document[0] && this.scrollParent[0].tagName !== "HTML" ? (this.overflowOffset.top + this.scrollParent[0].offsetHeight - t.pageY < i.scrollSensitivity ? this.scrollParent[0].scrollTop = s = this.scrollParent[0].scrollTop + i.scrollSpeed : t.pageY - this.overflowOffset.top < i.scrollSensitivity && (this.scrollParent[0].scrollTop = s = this.scrollParent[0].scrollTop - i.scrollSpeed), this.overflowOffset.left + this.scrollParent[0].offsetWidth - t.pageX < i.scrollSensitivity ? this.scrollParent[0].scrollLeft = s = this.scrollParent[0].scrollLeft + i.scrollSpeed : t.pageX - this.overflowOffset.left < i.scrollSensitivity && (this.scrollParent[0].scrollLeft = s = this.scrollParent[0].scrollLeft - i.scrollSpeed)) : (t.pageY - this.document.scrollTop() < i.scrollSensitivity ? s = this.document.scrollTop(this.document.scrollTop() - i.scrollSpeed) : this.window.height() - (t.pageY - this.document.scrollTop()) < i.scrollSensitivity && (s = this.document.scrollTop(this.document.scrollTop() + i.scrollSpeed)), t.pageX - this.document.scrollLeft() < i.scrollSensitivity ? s = this.document.scrollLeft(this.document.scrollLeft() - i.scrollSpeed) : this.window.width() - (t.pageX - this.document.scrollLeft()) < i.scrollSensitivity && (s = this.document.scrollLeft(this.document.scrollLeft() + i.scrollSpeed))), s;
  }, _mouseDrag: function(t) {
    var i, s, o, l, u = this.options;
    for (this.position = this._generatePosition(t), this.positionAbs = this._convertPositionTo("absolute"), this.options.axis && this.options.axis === "y" || (this.helper[0].style.left = this.position.left + "px"), this.options.axis && this.options.axis === "x" || (this.helper[0].style.top = this.position.top + "px"), u.scroll && this._scroll(t) !== false && (this._refreshItemPositions(true), r.ui.ddmanager && !u.dropBehaviour && r.ui.ddmanager.prepareOffsets(this, t)), this.dragDirection = { vertical: this._getDragVerticalDirection(), horizontal: this._getDragHorizontalDirection() }, i = this.items.length - 1; i >= 0; i--) if (o = (s = this.items[i]).item[0], (l = this._intersectsWithPointer(s)) && s.instance === this.currentContainer && o !== this.currentItem[0] && this.placeholder[l === 1 ? "next" : "prev"]()[0] !== o && !r.contains(this.placeholder[0], o) && (this.options.type !== "semi-dynamic" || !r.contains(this.element[0], o))) {
      if (this.direction = l === 1 ? "down" : "up", this.options.tolerance === "pointer" || this._intersectsWithSides(s)) this._rearrange(t, s);
      else break;
      this._trigger("change", t, this._uiHash());
      break;
    }
    return this._contactContainers(t), r.ui.ddmanager && r.ui.ddmanager.drag(this, t), this._trigger("sort", t, this._uiHash()), this.lastPositionAbs = this.positionAbs, false;
  }, _mouseStop: function(t, i) {
    if (t) {
      if (r.ui.ddmanager && !this.options.dropBehaviour && r.ui.ddmanager.drop(this, t), this.options.revert) {
        var s = this, o = this.placeholder.offset(), l = this.options.axis, u = {};
        l && l !== "x" || (u.left = o.left - this.offset.parent.left - this.margins.left + (this.offsetParent[0] === this.document[0].body ? 0 : this.offsetParent[0].scrollLeft)), l && l !== "y" || (u.top = o.top - this.offset.parent.top - this.margins.top + (this.offsetParent[0] === this.document[0].body ? 0 : this.offsetParent[0].scrollTop)), this.reverting = true, r(this.helper).animate(u, parseInt(this.options.revert, 10) || 500, function() {
          s._clear(t);
        });
      } else this._clear(t, i);
      return false;
    }
  }, cancel: function() {
    if (this.dragging) {
      this._mouseUp(new r.Event("mouseup", { target: null })), this.options.helper === "original" ? (this.currentItem.css(this._storedCSS), this._removeClass(this.currentItem, "ui-sortable-helper")) : this.currentItem.show();
      for (var t = this.containers.length - 1; t >= 0; t--) this.containers[t]._trigger("deactivate", null, this._uiHash(this)), this.containers[t].containerCache.over && (this.containers[t]._trigger("out", null, this._uiHash(this)), this.containers[t].containerCache.over = 0);
    }
    return this.placeholder && (this.placeholder[0].parentNode && this.placeholder[0].parentNode.removeChild(this.placeholder[0]), this.options.helper !== "original" && this.helper && this.helper[0].parentNode && this.helper.remove(), r.extend(this, { helper: null, dragging: false, reverting: false, _noFinalSort: null }), this.domPosition.prev ? r(this.domPosition.prev).after(this.currentItem) : r(this.domPosition.parent).prepend(this.currentItem)), this;
  }, serialize: function(t) {
    var i = this._getItemsAsjQuery(t && t.connected), s = [];
    return t = t || {}, r(i).each(function() {
      var o = (r(t.item || this).attr(t.attribute || "id") || "").match(t.expression || /(.+)[\-=_](.+)/);
      o && s.push((t.key || o[1] + "[]") + "=" + (t.key && t.expression ? o[1] : o[2]));
    }), !s.length && t.key && s.push(t.key + "="), s.join("&");
  }, toArray: function(t) {
    var i = this._getItemsAsjQuery(t && t.connected), s = [];
    return t = t || {}, i.each(function() {
      s.push(r(t.item || this).attr(t.attribute || "id") || "");
    }), s;
  }, _intersectsWith: function(t) {
    var i = this.positionAbs.left, s = i + this.helperProportions.width, o = this.positionAbs.top, l = o + this.helperProportions.height, u = t.left, m = u + t.width, f = t.top, _ = f + t.height, w = this.offset.click.top, S = this.offset.click.left, k = this.options.axis === "x" || o + w > f && o + w < _, x = this.options.axis === "y" || i + S > u && i + S < m;
    return this.options.tolerance === "pointer" || this.options.forcePointerForContainers || this.options.tolerance !== "pointer" && this.helperProportions[this.floating ? "width" : "height"] > t[this.floating ? "width" : "height"] ? k && x : u < i + this.helperProportions.width / 2 && s - this.helperProportions.width / 2 < m && f < o + this.helperProportions.height / 2 && l - this.helperProportions.height / 2 < _;
  }, _intersectsWithPointer: function(t) {
    var i, s, o = this.options.axis === "x" || this._isOverAxis(this.positionAbs.top + this.offset.click.top, t.top, t.height), l = this.options.axis === "y" || this._isOverAxis(this.positionAbs.left + this.offset.click.left, t.left, t.width);
    return !!o && !!l && (i = this.dragDirection.vertical, s = this.dragDirection.horizontal, this.floating ? s === "right" || i === "down" ? 2 : 1 : i && (i === "down" ? 2 : 1));
  }, _intersectsWithSides: function(t) {
    var i = this._isOverAxis(this.positionAbs.top + this.offset.click.top, t.top + t.height / 2, t.height), s = this._isOverAxis(this.positionAbs.left + this.offset.click.left, t.left + t.width / 2, t.width), o = this.dragDirection.vertical, l = this.dragDirection.horizontal;
    return this.floating && l ? l === "right" && s || l === "left" && !s : o && (o === "down" && i || o === "up" && !i);
  }, _getDragVerticalDirection: function() {
    var t = this.positionAbs.top - this.lastPositionAbs.top;
    return t !== 0 && (t > 0 ? "down" : "up");
  }, _getDragHorizontalDirection: function() {
    var t = this.positionAbs.left - this.lastPositionAbs.left;
    return t !== 0 && (t > 0 ? "right" : "left");
  }, refresh: function(t) {
    return this._refreshItems(t), this._setHandleClassName(), this.refreshPositions(), this;
  }, _connectWith: function() {
    var t = this.options;
    return t.connectWith.constructor === String ? [t.connectWith] : t.connectWith;
  }, _getItemsAsjQuery: function(t) {
    var i, s, o, l, u = [], m = [], f = this._connectWith();
    if (f && t) for (i = f.length - 1; i >= 0; i--) for (s = (o = r(f[i], this.document[0])).length - 1; s >= 0; s--) (l = r.data(o[s], this.widgetFullName)) && l !== this && !l.options.disabled && m.push([typeof l.options.items == "function" ? l.options.items.call(l.element) : r(l.options.items, l.element).not(".ui-sortable-helper").not(".ui-sortable-placeholder"), l]);
    function _() {
      u.push(this);
    }
    for (m.push([typeof this.options.items == "function" ? this.options.items.call(this.element, null, { options: this.options, item: this.currentItem }) : r(this.options.items, this.element).not(".ui-sortable-helper").not(".ui-sortable-placeholder"), this]), i = m.length - 1; i >= 0; i--) m[i][0].each(_);
    return r(u);
  }, _removeCurrentsFromItems: function() {
    var t = this.currentItem.find(":data(" + this.widgetName + "-item)");
    this.items = r.grep(this.items, function(i) {
      for (var s = 0; s < t.length; s++) if (t[s] === i.item[0]) return false;
      return true;
    });
  }, _refreshItems: function(t) {
    this.items = [], this.containers = [this];
    var i, s, o, l, u, m, f, _, w = this.items, S = [[typeof this.options.items == "function" ? this.options.items.call(this.element[0], t, { item: this.currentItem }) : r(this.options.items, this.element), this]], k = this._connectWith();
    if (k && this.ready) for (i = k.length - 1; i >= 0; i--) for (s = (o = r(k[i], this.document[0])).length - 1; s >= 0; s--) (l = r.data(o[s], this.widgetFullName)) && l !== this && !l.options.disabled && (S.push([typeof l.options.items == "function" ? l.options.items.call(l.element[0], t, { item: this.currentItem }) : r(l.options.items, l.element), l]), this.containers.push(l));
    for (i = S.length - 1; i >= 0; i--) for (s = 0, u = S[i][1], _ = (m = S[i][0]).length; s < _; s++) (f = r(m[s])).data(this.widgetName + "-item", u), w.push({ item: f, instance: u, width: 0, height: 0, left: 0, top: 0 });
  }, _refreshItemPositions: function(t) {
    var i, s, o, l;
    for (i = this.items.length - 1; i >= 0; i--) s = this.items[i], (!this.currentContainer || s.instance === this.currentContainer || s.item[0] === this.currentItem[0]) && (o = this.options.toleranceElement ? r(this.options.toleranceElement, s.item) : s.item, t || (s.width = o.outerWidth(), s.height = o.outerHeight()), s.left = (l = o.offset()).left, s.top = l.top);
  }, refreshPositions: function(t) {
    var i, s;
    if (this.floating = !!this.items.length && (this.options.axis === "x" || this._isFloating(this.items[0].item)), this.offsetParent && this.helper && (this.offset.parent = this._getParentOffset()), this._refreshItemPositions(t), this.options.custom && this.options.custom.refreshContainers) this.options.custom.refreshContainers.call(this);
    else for (i = this.containers.length - 1; i >= 0; i--) s = this.containers[i].element.offset(), this.containers[i].containerCache.left = s.left, this.containers[i].containerCache.top = s.top, this.containers[i].containerCache.width = this.containers[i].element.outerWidth(), this.containers[i].containerCache.height = this.containers[i].element.outerHeight();
    return this;
  }, _createPlaceholder: function(t) {
    var i, s, o = (t = t || this).options;
    o.placeholder && o.placeholder.constructor !== String || (i = o.placeholder, s = t.currentItem[0].nodeName.toLowerCase(), o.placeholder = { element: function() {
      var l = r("<" + s + ">", t.document[0]);
      return t._addClass(l, "ui-sortable-placeholder", i || t.currentItem[0].className)._removeClass(l, "ui-sortable-helper"), s === "tbody" ? t._createTrPlaceholder(t.currentItem.find("tr").eq(0), r("<tr>", t.document[0]).appendTo(l)) : s === "tr" ? t._createTrPlaceholder(t.currentItem, l) : s === "img" && l.attr("src", t.currentItem.attr("src")), i || l.css("visibility", "hidden"), l;
    }, update: function(l, u) {
      (!i || o.forcePlaceholderSize) && ((!u.height() || o.forcePlaceholderSize && (s === "tbody" || s === "tr")) && u.height(t.currentItem.innerHeight() - parseInt(t.currentItem.css("paddingTop") || 0, 10) - parseInt(t.currentItem.css("paddingBottom") || 0, 10)), u.width() || u.width(t.currentItem.innerWidth() - parseInt(t.currentItem.css("paddingLeft") || 0, 10) - parseInt(t.currentItem.css("paddingRight") || 0, 10)));
    } }), t.placeholder = r(o.placeholder.element.call(t.element, t.currentItem)), t.currentItem.after(t.placeholder), o.placeholder.update(t, t.placeholder);
  }, _createTrPlaceholder: function(t, i) {
    var s = this;
    t.children().each(function() {
      r("<td>&#160;</td>", s.document[0]).attr("colspan", r(this).attr("colspan") || 1).appendTo(i);
    });
  }, _contactContainers: function(t) {
    var i, s, o, l, u, m, f, _, w, S, k = null, x = null;
    for (i = this.containers.length - 1; i >= 0; i--) if (!r.contains(this.currentItem[0], this.containers[i].element[0])) if (this._intersectsWith(this.containers[i].containerCache)) {
      if (k && r.contains(this.containers[i].element[0], k.element[0])) continue;
      k = this.containers[i], x = i;
    } else this.containers[i].containerCache.over && (this.containers[i]._trigger("out", t, this._uiHash(this)), this.containers[i].containerCache.over = 0);
    if (k) if (this.containers.length === 1) this.containers[x].containerCache.over || (this.containers[x]._trigger("over", t, this._uiHash(this)), this.containers[x].containerCache.over = 1);
    else {
      for (o = 1e4, l = null, u = (w = k.floating || this._isFloating(this.currentItem)) ? "left" : "top", m = w ? "width" : "height", S = w ? "pageX" : "pageY", s = this.items.length - 1; s >= 0; s--) r.contains(this.containers[x].element[0], this.items[s].item[0]) && this.items[s].item[0] !== this.currentItem[0] && (f = this.items[s].item.offset()[u], _ = false, t[S] - f > this.items[s][m] / 2 && (_ = true), Math.abs(t[S] - f) < o && (o = Math.abs(t[S] - f), l = this.items[s], this.direction = _ ? "up" : "down"));
      if (!l && !this.options.dropOnEmpty) return;
      if (this.currentContainer === this.containers[x]) {
        this.currentContainer.containerCache.over || (this.containers[x]._trigger("over", t, this._uiHash()), this.currentContainer.containerCache.over = 1);
        return;
      }
      l ? this._rearrange(t, l, null, true) : this._rearrange(t, null, this.containers[x].element, true), this._trigger("change", t, this._uiHash()), this.containers[x]._trigger("change", t, this._uiHash(this)), this.currentContainer = this.containers[x], this.options.placeholder.update(this.currentContainer, this.placeholder), this.scrollParent = this.placeholder.scrollParent(), this.scrollParent[0] !== this.document[0] && this.scrollParent[0].tagName !== "HTML" && (this.overflowOffset = this.scrollParent.offset()), this.containers[x]._trigger("over", t, this._uiHash(this)), this.containers[x].containerCache.over = 1;
    }
  }, _createHelper: function(t) {
    var i = this.options, s = typeof i.helper == "function" ? r(i.helper.apply(this.element[0], [t, this.currentItem])) : i.helper === "clone" ? this.currentItem.clone() : this.currentItem;
    return s.parents("body").length || this.appendTo[0].appendChild(s[0]), s[0] === this.currentItem[0] && (this._storedCSS = { width: this.currentItem[0].style.width, height: this.currentItem[0].style.height, position: this.currentItem.css("position"), top: this.currentItem.css("top"), left: this.currentItem.css("left") }), (!s[0].style.width || i.forceHelperSize) && s.width(this.currentItem.width()), (!s[0].style.height || i.forceHelperSize) && s.height(this.currentItem.height()), s;
  }, _adjustOffsetFromHelper: function(t) {
    typeof t == "string" && (t = t.split(" ")), Array.isArray(t) && (t = { left: +t[0], top: +t[1] || 0 }), "left" in t && (this.offset.click.left = t.left + this.margins.left), "right" in t && (this.offset.click.left = this.helperProportions.width - t.right + this.margins.left), "top" in t && (this.offset.click.top = t.top + this.margins.top), "bottom" in t && (this.offset.click.top = this.helperProportions.height - t.bottom + this.margins.top);
  }, _getParentOffset: function() {
    this.offsetParent = this.helper.offsetParent();
    var t = this.offsetParent.offset();
    return this.cssPosition === "absolute" && this.scrollParent[0] !== this.document[0] && r.contains(this.scrollParent[0], this.offsetParent[0]) && (t.left += this.scrollParent.scrollLeft(), t.top += this.scrollParent.scrollTop()), this.offsetParent[0] === this.document[0].body && (t = { top: 0, left: 0 }), { top: t.top + (parseInt(this.offsetParent.css("borderTopWidth"), 10) || 0), left: t.left + (parseInt(this.offsetParent.css("borderLeftWidth"), 10) || 0) };
  }, _getRelativeOffset: function() {
    if (this.cssPosition !== "relative") return { top: 0, left: 0 };
    var t = this.currentItem.position();
    return { top: t.top - (parseInt(this.helper.css("top"), 10) || 0) + this.scrollParent.scrollTop(), left: t.left - (parseInt(this.helper.css("left"), 10) || 0) + this.scrollParent.scrollLeft() };
  }, _cacheMargins: function() {
    this.margins = { left: parseInt(this.currentItem.css("marginLeft"), 10) || 0, top: parseInt(this.currentItem.css("marginTop"), 10) || 0 };
  }, _cacheHelperProportions: function() {
    this.helperProportions = { width: this.helper.outerWidth(), height: this.helper.outerHeight() };
  }, _setContainment: function() {
    var t, i, s, o = this.options;
    o.containment === "parent" && (o.containment = this.helper[0].parentNode), (o.containment === "document" || o.containment === "window") && (this.containment = [0 - this.offset.relative.left - this.offset.parent.left, 0 - this.offset.relative.top - this.offset.parent.top, o.containment === "document" ? this.document.width() : this.window.width() - this.helperProportions.width - this.margins.left, (o.containment === "document" ? this.document.height() || document.body.parentNode.scrollHeight : this.window.height() || this.document[0].body.parentNode.scrollHeight) - this.helperProportions.height - this.margins.top]), /^(document|window|parent)$/.test(o.containment) || (t = r(o.containment)[0], i = r(o.containment).offset(), s = r(t).css("overflow") !== "hidden", this.containment = [i.left + (parseInt(r(t).css("borderLeftWidth"), 10) || 0) + (parseInt(r(t).css("paddingLeft"), 10) || 0) - this.margins.left, i.top + (parseInt(r(t).css("borderTopWidth"), 10) || 0) + (parseInt(r(t).css("paddingTop"), 10) || 0) - this.margins.top, i.left + (s ? Math.max(t.scrollWidth, t.offsetWidth) : t.offsetWidth) - (parseInt(r(t).css("borderLeftWidth"), 10) || 0) - (parseInt(r(t).css("paddingRight"), 10) || 0) - this.helperProportions.width - this.margins.left, i.top + (s ? Math.max(t.scrollHeight, t.offsetHeight) : t.offsetHeight) - (parseInt(r(t).css("borderTopWidth"), 10) || 0) - (parseInt(r(t).css("paddingBottom"), 10) || 0) - this.helperProportions.height - this.margins.top]);
  }, _convertPositionTo: function(t, i) {
    i || (i = this.position);
    var s = t === "absolute" ? 1 : -1, o = this.cssPosition !== "absolute" || this.scrollParent[0] !== this.document[0] && r.contains(this.scrollParent[0], this.offsetParent[0]) ? this.scrollParent : this.offsetParent, l = /(html|body)/i.test(o[0].tagName);
    return { top: i.top + this.offset.relative.top * s + this.offset.parent.top * s - (this.cssPosition === "fixed" ? -this.scrollParent.scrollTop() : l ? 0 : o.scrollTop()) * s, left: i.left + this.offset.relative.left * s + this.offset.parent.left * s - (this.cssPosition === "fixed" ? -this.scrollParent.scrollLeft() : l ? 0 : o.scrollLeft()) * s };
  }, _generatePosition: function(t) {
    var i, s, o = this.options, l = t.pageX, u = t.pageY, m = this.cssPosition !== "absolute" || this.scrollParent[0] !== this.document[0] && r.contains(this.scrollParent[0], this.offsetParent[0]) ? this.scrollParent : this.offsetParent, f = /(html|body)/i.test(m[0].tagName);
    return this.cssPosition === "relative" && (this.scrollParent[0] === this.document[0] || this.scrollParent[0] === this.offsetParent[0]) && (this.offset.relative = this._getRelativeOffset()), this.originalPosition && (this.containment && (t.pageX - this.offset.click.left < this.containment[0] && (l = this.containment[0] + this.offset.click.left), t.pageY - this.offset.click.top < this.containment[1] && (u = this.containment[1] + this.offset.click.top), t.pageX - this.offset.click.left > this.containment[2] && (l = this.containment[2] + this.offset.click.left), t.pageY - this.offset.click.top > this.containment[3] && (u = this.containment[3] + this.offset.click.top)), o.grid && (i = this.originalPageY + Math.round((u - this.originalPageY) / o.grid[1]) * o.grid[1], u = this.containment ? i - this.offset.click.top >= this.containment[1] && i - this.offset.click.top <= this.containment[3] ? i : i - this.offset.click.top >= this.containment[1] ? i - o.grid[1] : i + o.grid[1] : i, s = this.originalPageX + Math.round((l - this.originalPageX) / o.grid[0]) * o.grid[0], l = this.containment ? s - this.offset.click.left >= this.containment[0] && s - this.offset.click.left <= this.containment[2] ? s : s - this.offset.click.left >= this.containment[0] ? s - o.grid[0] : s + o.grid[0] : s)), { top: u - this.offset.click.top - this.offset.relative.top - this.offset.parent.top + (this.cssPosition === "fixed" ? -this.scrollParent.scrollTop() : f ? 0 : m.scrollTop()), left: l - this.offset.click.left - this.offset.relative.left - this.offset.parent.left + (this.cssPosition === "fixed" ? -this.scrollParent.scrollLeft() : f ? 0 : m.scrollLeft()) };
  }, _rearrange: function(t, i, s, o) {
    s ? s[0].appendChild(this.placeholder[0]) : i.item[0].parentNode.insertBefore(this.placeholder[0], this.direction === "down" ? i.item[0] : i.item[0].nextSibling), this.counter = this.counter ? ++this.counter : 1;
    var l = this.counter;
    this._delay(function() {
      l === this.counter && this.refreshPositions(!o);
    });
  }, _clear: function(t, i) {
    this.reverting = false;
    var s, o = [];
    if (!this._noFinalSort && this.currentItem.parent().length && this.placeholder.before(this.currentItem), this._noFinalSort = null, this.helper[0] === this.currentItem[0]) {
      for (s in this._storedCSS) (this._storedCSS[s] === "auto" || this._storedCSS[s] === "static") && (this._storedCSS[s] = "");
      this.currentItem.css(this._storedCSS), this._removeClass(this.currentItem, "ui-sortable-helper");
    } else this.currentItem.show();
    function l(u, m, f) {
      return function(_) {
        f._trigger(u, _, m._uiHash(m));
      };
    }
    for (this.fromOutside && !i && o.push(function(u) {
      this._trigger("receive", u, this._uiHash(this.fromOutside));
    }), (this.fromOutside || this.domPosition.prev !== this.currentItem.prev().not(".ui-sortable-helper")[0] || this.domPosition.parent !== this.currentItem.parent()[0]) && !i && o.push(function(u) {
      this._trigger("update", u, this._uiHash());
    }), this === this.currentContainer || i || (o.push(function(u) {
      this._trigger("remove", u, this._uiHash());
    }), o.push(function(u) {
      return function(m) {
        u._trigger("receive", m, this._uiHash(this));
      };
    }.call(this, this.currentContainer)), o.push(function(u) {
      return function(m) {
        u._trigger("update", m, this._uiHash(this));
      };
    }.call(this, this.currentContainer))), s = this.containers.length - 1; s >= 0; s--) i || o.push(l("deactivate", this, this.containers[s])), this.containers[s].containerCache.over && (o.push(l("out", this, this.containers[s])), this.containers[s].containerCache.over = 0);
    if (this._storedStylesheet && (this._storedStylesheet.remove(), this._storedStylesheet = null), this._storedOpacity && this.helper.css("opacity", this._storedOpacity), this._storedZIndex && this.helper.css("zIndex", this._storedZIndex === "auto" ? "" : this._storedZIndex), this.dragging = false, i || this._trigger("beforeStop", t, this._uiHash()), this.placeholder[0].parentNode.removeChild(this.placeholder[0]), this.cancelHelperRemoval || (this.helper[0] !== this.currentItem[0] && this.helper.remove(), this.helper = null), !i) {
      for (s = 0; s < o.length; s++) o[s].call(this, t);
      this._trigger("stop", t, this._uiHash());
    }
    return this.fromOutside = false, !this.cancelHelperRemoval;
  }, _trigger: function() {
    r.Widget.prototype._trigger.apply(this, arguments) === false && this.cancel();
  }, _uiHash: function(t) {
    var i = t || this;
    return { helper: i.helper, placeholder: i.placeholder || r([]), position: i.position, originalPosition: i.originalPosition, offset: i.positionAbs, item: i.currentItem, sender: t ? t.element : null };
  } }), r.widget("ui.spinner", { version: "1.14.2", defaultElement: "<input>", widgetEventPrefix: "spin", options: { classes: { "ui-spinner": "ui-corner-all", "ui-spinner-down": "ui-corner-br", "ui-spinner-up": "ui-corner-tr" }, culture: null, icons: { down: "ui-icon-triangle-1-s", up: "ui-icon-triangle-1-n" }, incremental: true, max: null, min: null, numberFormat: null, page: 10, step: 1, change: null, spin: null, start: null, stop: null }, _create: function() {
    this._setOption("max", this.options.max), this._setOption("min", this.options.min), this._setOption("step", this.options.step), this.value() !== "" && this._value(this.element.val(), true), this._draw(), this._on(this._events), this._refresh(), this._on(this.window, { beforeunload: function() {
      this.element.removeAttr("autocomplete");
    } });
  }, _getCreateOptions: function() {
    var t = this._super(), i = this.element;
    return r.each(["min", "max", "step"], function(s, o) {
      var l = i.attr(o);
      l != null && l.length && (t[o] = l);
    }), t;
  }, _events: { keydown: function(t) {
    this._start(t) && this._keydown(t) && t.preventDefault();
  }, keyup: "_stop", focus: function() {
    this.previous = this.element.val();
  }, blur: function(t) {
    this._stop(), this._refresh(), this.previous !== this.element.val() && this._trigger("change", t);
  }, wheel: function(t) {
    var i = this.document[0].activeElement, s = this.element[0] === i, o = t.deltaY || t.originalEvent && t.originalEvent.deltaY;
    if (s && o) {
      if (!this.spinning && !this._start(t)) return false;
      this._spin((o > 0 ? -1 : 1) * this.options.step, t), clearTimeout(this.mousewheelTimer), this.mousewheelTimer = this._delay(function() {
        this.spinning && this._stop(t);
      }, 100), t.preventDefault();
    }
  }, mousewheel: function(t, i) {
    if (t.isTrigger) {
      var s = r.Event(t);
      return s.type = "wheel", i && (s.deltaY = -i), this._events.wheel.call(this, s);
    }
  }, "mousedown .ui-spinner-button": function(t) {
    var i;
    i = this.element[0] === this.document[0].activeElement ? this.previous : this.element.val(), t.preventDefault(), function() {
      this.element[0] !== this.document[0].activeElement && (this.element.trigger("focus"), this.previous = i);
    }.call(this), this._start(t) !== false && this._repeat(null, r(t.currentTarget).hasClass("ui-spinner-up") ? 1 : -1, t);
  }, "mouseup .ui-spinner-button": "_stop", "mouseenter .ui-spinner-button": function(t) {
    if (r(t.currentTarget).hasClass("ui-state-active")) {
      if (this._start(t) === false) return false;
      this._repeat(null, r(t.currentTarget).hasClass("ui-spinner-up") ? 1 : -1, t);
    }
  }, "mouseleave .ui-spinner-button": "_stop" }, _enhance: function() {
    this.uiSpinner = this.element.attr("autocomplete", "off").wrap("<span>").parent().append("<a></a><a></a>");
  }, _draw: function() {
    this._enhance(), this._addClass(this.uiSpinner, "ui-spinner", "ui-widget ui-widget-content"), this._addClass("ui-spinner-input"), this.element.attr("role", "spinbutton"), this.buttons = this.uiSpinner.children("a").attr("tabIndex", -1).attr("aria-hidden", true).button({ classes: { "ui-button": "" } }), this._removeClass(this.buttons, "ui-corner-all"), this._addClass(this.buttons.first(), "ui-spinner-button ui-spinner-up"), this._addClass(this.buttons.last(), "ui-spinner-button ui-spinner-down"), this.buttons.first().button({ icon: this.options.icons.up, showLabel: false }), this.buttons.last().button({ icon: this.options.icons.down, showLabel: false }), this.buttons.height() > Math.ceil(0.5 * this.uiSpinner.height()) && this.uiSpinner.height() > 0 && this.uiSpinner.height(this.uiSpinner.height());
  }, _keydown: function(t) {
    var i = this.options, s = r.ui.keyCode;
    switch (t.keyCode) {
      case s.UP:
        return this._repeat(null, 1, t), true;
      case s.DOWN:
        return this._repeat(null, -1, t), true;
      case s.PAGE_UP:
        return this._repeat(null, i.page, t), true;
      case s.PAGE_DOWN:
        return this._repeat(null, -i.page, t), true;
    }
    return false;
  }, _start: function(t) {
    return (!!this.spinning || this._trigger("start", t) !== false) && (this.counter || (this.counter = 1), this.spinning = true, true);
  }, _repeat: function(t, i, s) {
    t = t || 500, clearTimeout(this.timer), this.timer = this._delay(function() {
      this._repeat(40, i, s);
    }, t), this._spin(i * this.options.step, s);
  }, _spin: function(t, i) {
    var s = this.value() || 0;
    this.counter || (this.counter = 1), s = this._adjustValue(s + t * this._increment(this.counter)), (!this.spinning || this._trigger("spin", i, { value: s }) !== false) && (this._value(s), this.counter++);
  }, _increment: function(t) {
    var i = this.options.incremental;
    return i ? typeof i == "function" ? i(t) : Math.floor(t * t * t / 5e4 - t * t / 500 + 17 * t / 200 + 1) : 1;
  }, _precision: function() {
    var t = this._precisionOf(this.options.step);
    return this.options.min !== null && (t = Math.max(t, this._precisionOf(this.options.min))), t;
  }, _precisionOf: function(t) {
    var i = t.toString(), s = i.indexOf(".");
    return s === -1 ? 0 : i.length - s - 1;
  }, _adjustValue: function(t) {
    var i, s, o = this.options;
    return s = Math.round((s = t - (i = o.min !== null ? o.min : 0)) / o.step) * o.step, t = parseFloat((t = i + s).toFixed(this._precision())), o.max !== null && t > o.max ? o.max : o.min !== null && t < o.min ? o.min : t;
  }, _stop: function(t) {
    this.spinning && (clearTimeout(this.timer), clearTimeout(this.mousewheelTimer), this.counter = 0, this.spinning = false, this._trigger("stop", t));
  }, _setOption: function(t, i) {
    var s, o, l;
    if (t === "culture" || t === "numberFormat") {
      s = this._parse(this.element.val()), this.options[t] = i, this.element.val(this._format(s));
      return;
    }
    (t === "max" || t === "min" || t === "step") && typeof i == "string" && (i = this._parse(i)), t === "icons" && (o = this.buttons.first().find(".ui-icon"), this._removeClass(o, null, this.options.icons.up), this._addClass(o, null, i.up), l = this.buttons.last().find(".ui-icon"), this._removeClass(l, null, this.options.icons.down), this._addClass(l, null, i.down)), this._super(t, i);
  }, _setOptionDisabled: function(t) {
    this._super(t), this._toggleClass(this.uiSpinner, null, "ui-state-disabled", !!t), this.element.prop("disabled", !!t), this.buttons.button(t ? "disable" : "enable");
  }, _setOptions: p(function(t) {
    this._super(t);
  }), _parse: function(t) {
    return typeof t == "string" && t !== "" && (t = window.Globalize && this.options.numberFormat ? Globalize.parseFloat(t, 10, this.options.culture) : +t), t === "" || isNaN(t) ? null : t;
  }, _format: function(t) {
    return t === "" ? "" : window.Globalize && this.options.numberFormat ? Globalize.format(t, this.options.numberFormat, this.options.culture) : t;
  }, _refresh: function() {
    this.element.attr({ "aria-valuemin": this.options.min, "aria-valuemax": this.options.max, "aria-valuenow": this._parse(this.element.val()) });
  }, isValid: function() {
    var t = this.value();
    return t !== null && t === this._adjustValue(t);
  }, _value: function(t, i) {
    var s;
    t !== "" && (s = this._parse(t)) !== null && (i || (s = this._adjustValue(s)), t = this._format(s)), this.element.val(t), this._refresh();
  }, _destroy: function() {
    this.element.prop("disabled", false).removeAttr("autocomplete role aria-valuemin aria-valuemax aria-valuenow"), this.uiSpinner.replaceWith(this.element);
  }, stepUp: p(function(t) {
    this._stepUp(t);
  }), _stepUp: function(t) {
    this._start() && (this._spin((t || 1) * this.options.step), this._stop());
  }, stepDown: p(function(t) {
    this._stepDown(t);
  }), _stepDown: function(t) {
    this._start() && (this._spin(-((t || 1) * this.options.step)), this._stop());
  }, pageUp: p(function(t) {
    this._stepUp((t || 1) * this.options.page);
  }), pageDown: p(function(t) {
    this._stepDown((t || 1) * this.options.page);
  }), value: function(t) {
    if (!arguments.length) return this._parse(this.element.val());
    p(this._value).call(this, t);
  }, widget: function() {
    return this.uiSpinner;
  } }), r.uiBackCompat === true && r.widget("ui.spinner", r.ui.spinner, { _enhance: function() {
    this.uiSpinner = this.element.attr("autocomplete", "off").wrap(this._uiSpinnerHtml()).parent().append(this._buttonHtml());
  }, _uiSpinnerHtml: function() {
    return "<span>";
  }, _buttonHtml: function() {
    return "<a></a><a></a>";
  } }), r.ui.spinner, r.widget("ui.tabs", { version: "1.14.2", delay: 300, options: { active: null, classes: { "ui-tabs": "ui-corner-all", "ui-tabs-nav": "ui-corner-all", "ui-tabs-panel": "ui-corner-bottom", "ui-tabs-tab": "ui-corner-top" }, collapsible: false, event: "click", heightStyle: "content", hide: null, show: null, activate: null, beforeActivate: null, beforeLoad: null, load: null }, _isLocal: function(t) {
    var i = new URL(t.href), s = new URL(location.href);
    return t.hash.length > 1 && i.origin === s.origin && i.pathname === s.pathname && i.search === s.search;
  }, _create: function() {
    var t = this, i = this.options;
    this.running = false, this._addClass("ui-tabs", "ui-widget ui-widget-content"), this._toggleClass("ui-tabs-collapsible", null, i.collapsible), this._processTabs(), i.active = this._initialActive(), Array.isArray(i.disabled) && (i.disabled = r.uniqueSort(i.disabled.concat(r.map(this.tabs.filter(".ui-state-disabled"), function(s) {
      return t.tabs.index(s);
    }))).sort()), this.options.active !== false && this.anchors.length ? this.active = this._findActive(i.active) : this.active = r(), this._refresh(), this.active.length && this.load(i.active);
  }, _initialActive: function() {
    var t = this.options.active, i = this.options.collapsible, s = location.hash.substring(1), o = decodeURIComponent(s);
    return t === null && (s && (this.tabs.each(function(l, u) {
      if (r(u).attr("aria-controls") === s) return t = l, false;
    }), t === null && this.tabs.each(function(l, u) {
      if (r(u).attr("aria-controls") === o) return t = l, false;
    })), t === null && (t = this.tabs.index(this.tabs.filter(".ui-tabs-active"))), (t === null || t === -1) && (t = !!this.tabs.length && 0)), t !== false && (t = this.tabs.index(this.tabs.eq(t))) === -1 && (t = !i && 0), !i && t === false && this.anchors.length && (t = 0), t;
  }, _getCreateEventData: function() {
    return { tab: this.active, panel: this.active.length ? this._getPanelForTab(this.active) : r() };
  }, _tabKeydown: function(t) {
    var i = r(this.document[0].activeElement).closest("li"), s = this.tabs.index(i), o = true;
    if (!this._handlePageNav(t)) {
      switch (t.keyCode) {
        case r.ui.keyCode.RIGHT:
        case r.ui.keyCode.DOWN:
          s++;
          break;
        case r.ui.keyCode.UP:
        case r.ui.keyCode.LEFT:
          o = false, s--;
          break;
        case r.ui.keyCode.END:
          s = this.anchors.length - 1;
          break;
        case r.ui.keyCode.HOME:
          s = 0;
          break;
        case r.ui.keyCode.SPACE:
          t.preventDefault(), clearTimeout(this.activating), this._activate(s);
          return;
        case r.ui.keyCode.ENTER:
          t.preventDefault(), clearTimeout(this.activating), this._activate(s !== this.options.active && s);
          return;
        default:
          return;
      }
      t.preventDefault(), clearTimeout(this.activating), s = this._focusNextTab(s, o), t.ctrlKey || t.metaKey || (i.attr("aria-selected", "false"), this.tabs.eq(s).attr("aria-selected", "true"), this.activating = this._delay(function() {
        this.option("active", s);
      }, this.delay));
    }
  }, _panelKeydown: function(t) {
    !this._handlePageNav(t) && t.ctrlKey && t.keyCode === r.ui.keyCode.UP && (t.preventDefault(), this.active.trigger("focus"));
  }, _handlePageNav: function(t) {
    return t.altKey && t.keyCode === r.ui.keyCode.PAGE_UP ? (this._activate(this._focusNextTab(this.options.active - 1, false)), true) : t.altKey && t.keyCode === r.ui.keyCode.PAGE_DOWN ? (this._activate(this._focusNextTab(this.options.active + 1, true)), true) : void 0;
  }, _findNextTab: function(t, i) {
    for (var s = this.tabs.length - 1; r.inArray((t > s && (t = 0), t < 0 && (t = s), t), this.options.disabled) !== -1; ) t = i ? t + 1 : t - 1;
    return t;
  }, _focusNextTab: function(t, i) {
    return t = this._findNextTab(t, i), this.tabs.eq(t).trigger("focus"), t;
  }, _setOption: function(t, i) {
    if (t === "active") {
      this._activate(i);
      return;
    }
    this._super(t, i), t !== "collapsible" || (this._toggleClass("ui-tabs-collapsible", null, i), i || this.options.active !== false || this._activate(0)), t === "event" && this._setupEvents(i), t === "heightStyle" && this._setupHeightStyle(i);
  }, refresh: function() {
    var t = this.options, i = this.tablist.children(":has(a[href])");
    t.disabled = r.map(i.filter(".ui-state-disabled"), function(s) {
      return i.index(s);
    }), this._processTabs(), t.active !== false && this.anchors.length ? this.active.length && !r.contains(this.tablist[0], this.active[0]) ? this.tabs.length === t.disabled.length ? (t.active = false, this.active = r()) : this._activate(this._findNextTab(Math.max(0, t.active - 1), false)) : t.active = this.tabs.index(this.active) : (t.active = false, this.active = r()), this._refresh();
  }, _refresh: function() {
    this._setOptionDisabled(this.options.disabled), this._setupEvents(this.options.event), this._setupHeightStyle(this.options.heightStyle), this.tabs.not(this.active).attr({ "aria-selected": "false", "aria-expanded": "false", tabIndex: -1 }), this.panels.not(this._getPanelForTab(this.active)).hide().attr({ "aria-hidden": "true" }), this.active.length ? (this.active.attr({ "aria-selected": "true", "aria-expanded": "true", tabIndex: 0 }), this._addClass(this.active, "ui-tabs-active", "ui-state-active"), this._getPanelForTab(this.active).show().attr({ "aria-hidden": "false" })) : this.tabs.eq(0).attr("tabIndex", 0);
  }, _processTabs: function() {
    var t = this, i = this.tabs, s = this.anchors, o = this.panels;
    this.tablist = this._getList().attr("role", "tablist"), this._addClass(this.tablist, "ui-tabs-nav", "ui-helper-reset ui-helper-clearfix ui-widget-header"), this.tablist.on("mousedown" + this.eventNamespace, "> li", function(l) {
      r(this).is(".ui-state-disabled") && l.preventDefault();
    }), this.tabs = this.tablist.find("> li:has(a[href])").attr({ role: "tab", tabIndex: -1 }), this._addClass(this.tabs, "ui-tabs-tab", "ui-state-default"), this.anchors = this.tabs.map(function() {
      return r("a", this)[0];
    }).attr({ tabIndex: -1 }), this._addClass(this.anchors, "ui-tabs-anchor"), this.panels = r(), this.anchors.each(function(l, u) {
      var m, f, _, w = r(u).uniqueId().attr("id"), S = r(u).closest("li"), k = S.attr("aria-controls");
      t._isLocal(u) ? (_ = (m = u.hash).substring(1), (f = t.element.find("#" + CSS.escape(_))).length || (_ = decodeURIComponent(_), f = t.element.find("#" + CSS.escape(_)))) : (m = "#" + (_ = S.attr("aria-controls") || r({}).uniqueId()[0].id), (f = t.element.find(m)).length || (f = t._createPanel(_)).insertAfter(t.panels[l - 1] || t.tablist), f.attr("aria-live", "polite")), f.length && (t.panels = t.panels.add(f)), k && S.data("ui-tabs-aria-controls", k), S.attr({ "aria-controls": _, "aria-labelledby": w }), f.attr("aria-labelledby", w);
    }), this.panels.attr("role", "tabpanel"), this._addClass(this.panels, "ui-tabs-panel", "ui-widget-content"), i && (this._off(i.not(this.tabs)), this._off(s.not(this.anchors)), this._off(o.not(this.panels)));
  }, _getList: function() {
    return this.tablist || this.element.find("ol, ul").eq(0);
  }, _createPanel: function(t) {
    return r("<div>").attr("id", t).data("ui-tabs-destroy", true);
  }, _setOptionDisabled: function(t) {
    var i, s, o;
    for (Array.isArray(t) && (t.length ? t.length === this.anchors.length && (t = true) : t = false), o = 0; s = this.tabs[o]; o++) i = r(s), t === true || r.inArray(o, t) !== -1 ? (i.attr("aria-disabled", "true"), this._addClass(i, null, "ui-state-disabled")) : (i.removeAttr("aria-disabled"), this._removeClass(i, null, "ui-state-disabled"));
    this.options.disabled = t, this._toggleClass(this.widget(), this.widgetFullName + "-disabled", null, t === true);
  }, _setupEvents: function(t) {
    var i = {};
    t && r.each(t.split(" "), function(s, o) {
      i[o] = "_eventHandler";
    }), this._off(this.anchors.add(this.tabs).add(this.panels)), this._on(true, this.anchors, { click: function(s) {
      s.preventDefault();
    } }), this._on(this.anchors, i), this._on(this.tabs, { keydown: "_tabKeydown" }), this._on(this.panels, { keydown: "_panelKeydown" }), this._focusable(this.tabs), this._hoverable(this.tabs);
  }, _setupHeightStyle: function(t) {
    var i, s = this.element.parent();
    t === "fill" ? (i = s.height() - (this.element.outerHeight() - this.element.height()), this.element.siblings(":visible").each(function() {
      var o = r(this), l = o.css("position");
      l !== "absolute" && l !== "fixed" && (i -= o.outerHeight(true));
    }), this.element.children().not(this.panels).each(function() {
      i -= r(this).outerHeight(true);
    }), this.panels.each(function() {
      r(this).height(Math.max(0, i - r(this).innerHeight() + r(this).height()));
    }).css("overflow", "auto")) : t === "auto" && (i = 0, this.panels.each(function() {
      i = Math.max(i, r(this).height("").height());
    }).height(i));
  }, _eventHandler: function(t) {
    var i = this.options, s = this.active, o = r(t.currentTarget).closest("li"), l = o[0] === s[0], u = l && i.collapsible, m = u ? r() : this._getPanelForTab(o), f = s.length ? this._getPanelForTab(s) : r(), _ = { oldTab: s, oldPanel: f, newTab: u ? r() : o, newPanel: m };
    t.preventDefault(), !(o.hasClass("ui-state-disabled") || o.hasClass("ui-tabs-loading")) && !this.running && (!l || i.collapsible) && this._trigger("beforeActivate", t, _) !== false && (i.active = !u && this.tabs.index(o), this.active = l ? r() : o, this.xhr && this.xhr.abort(), f.length || m.length || r.error("jQuery UI Tabs: Mismatching fragment identifier."), m.length && this.load(this.tabs.index(o), t), this._toggle(t, _));
  }, _toggle: function(t, i) {
    var s = this, o = i.newPanel, l = i.oldPanel;
    function u() {
      s.running = false, s._trigger("activate", t, i);
    }
    function m() {
      s._addClass(i.newTab.closest("li"), "ui-tabs-active", "ui-state-active"), o.length && s.options.show ? s._show(o, s.options.show, u) : (o.show(), u());
    }
    this.running = true, l.length && this.options.hide ? this._hide(l, this.options.hide, function() {
      s._removeClass(i.oldTab.closest("li"), "ui-tabs-active", "ui-state-active"), m();
    }) : (this._removeClass(i.oldTab.closest("li"), "ui-tabs-active", "ui-state-active"), l.hide(), m()), l.attr("aria-hidden", "true"), i.oldTab.attr({ "aria-selected": "false", "aria-expanded": "false" }), o.length && l.length ? i.oldTab.attr("tabIndex", -1) : o.length && this.tabs.filter(function() {
      return r(this).attr("tabIndex") === 0;
    }).attr("tabIndex", -1), o.attr("aria-hidden", "false"), i.newTab.attr({ "aria-selected": "true", "aria-expanded": "true", tabIndex: 0 });
  }, _activate: function(t) {
    var i, s = this._findActive(t);
    s[0] !== this.active[0] && (s.length || (s = this.active), i = s.find(".ui-tabs-anchor")[0], this._eventHandler({ target: i, currentTarget: i, preventDefault: r.noop }));
  }, _findActive: function(t) {
    return t === false ? r() : this.tabs.eq(t);
  }, _getIndex: function(t) {
    return typeof t == "string" && (t = this.anchors.index(this.anchors.filter("[href$='" + CSS.escape(t) + "']"))), t;
  }, _destroy: function() {
    this.xhr && this.xhr.abort(), this.tablist.removeAttr("role").off(this.eventNamespace), this.anchors.removeAttr("role tabIndex").removeUniqueId(), this.tabs.add(this.panels).each(function() {
      r.data(this, "ui-tabs-destroy") ? r(this).remove() : r(this).removeAttr("role tabIndex aria-live aria-busy aria-selected aria-labelledby aria-hidden aria-expanded");
    }), this.tabs.each(function() {
      var t = r(this), i = t.data("ui-tabs-aria-controls");
      i ? t.attr("aria-controls", i).removeData("ui-tabs-aria-controls") : t.removeAttr("aria-controls");
    }), this.panels.show(), this.options.heightStyle !== "content" && this.panels.css("height", "");
  }, enable: function(t) {
    var i = this.options.disabled;
    i !== false && (t === void 0 ? i = false : (t = this._getIndex(t), i = Array.isArray(i) ? r.map(i, function(s) {
      return s !== t ? s : null;
    }) : r.map(this.tabs, function(s, o) {
      return o !== t ? o : null;
    })), this._setOptionDisabled(i));
  }, disable: function(t) {
    var i = this.options.disabled;
    if (i !== true) {
      if (t === void 0) i = true;
      else {
        if (t = this._getIndex(t), r.inArray(t, i) !== -1) return;
        i = Array.isArray(i) ? r.merge([t], i).sort() : [t];
      }
      this._setOptionDisabled(i);
    }
  }, load: function(t, i) {
    t = this._getIndex(t);
    var s = this, o = this.tabs.eq(t), l = o.find(".ui-tabs-anchor"), u = this._getPanelForTab(o), m = { tab: o, panel: u }, f = function(_, w) {
      w === "abort" && s.panels.stop(false, true), s._removeClass(o, "ui-tabs-loading"), u.removeAttr("aria-busy"), _ === s.xhr && delete s.xhr;
    };
    !this._isLocal(l[0]) && (this.xhr = r.ajax(this._ajaxSettings(l, i, m)), this.xhr.statusText !== "canceled" && (this._addClass(o, "ui-tabs-loading"), u.attr("aria-busy", "true"), this.xhr.done(function(_, w, S) {
      u.html(_), s._trigger("load", i, m), f(S, w);
    }).fail(function(_, w) {
      f(_, w);
    })));
  }, _ajaxSettings: function(t, i, s) {
    var o = this;
    return { url: t.attr("href"), beforeSend: function(l, u) {
      return o._trigger("beforeLoad", i, r.extend({ jqXHR: l, ajaxSettings: u }, s));
    } };
  }, _getPanelForTab: function(t) {
    var i = r(t).attr("aria-controls");
    return this.element.find("#" + CSS.escape(i));
  } }), r.uiBackCompat === true && r.widget("ui.tabs", r.ui.tabs, { _processTabs: function() {
    this._superApply(arguments), this._addClass(this.tabs, "ui-tab");
  } }), r.ui.tabs, r.widget("ui.tooltip", { version: "1.14.2", options: { classes: { "ui-tooltip": "ui-corner-all ui-widget-shadow" }, content: function() {
    var t = r(this).attr("title");
    return r("<a>").text(t).html();
  }, hide: true, items: "[title]:not([disabled])", position: { my: "left top+15", at: "left bottom", collision: "flipfit flip" }, show: true, track: false, close: null, open: null }, _addDescribedBy: function(t, i) {
    var s = (t.attr("aria-describedby") || "").split(/\s+/);
    s.push(i), t.data("ui-tooltip-id", i).attr("aria-describedby", String.prototype.trim.call(s.join(" ")));
  }, _removeDescribedBy: function(t) {
    var i = t.data("ui-tooltip-id"), s = (t.attr("aria-describedby") || "").split(/\s+/), o = r.inArray(i, s);
    o !== -1 && s.splice(o, 1), t.removeData("ui-tooltip-id"), (s = String.prototype.trim.call(s.join(" "))) ? t.attr("aria-describedby", s) : t.removeAttr("aria-describedby");
  }, _create: function() {
    this._on({ mouseover: "open", focusin: "open" }), this.tooltips = {}, this.parents = {}, this.liveRegion = r("<div>").attr({ role: "log", "aria-live": "assertive", "aria-relevant": "additions" }).appendTo(this.document[0].body), this._addClass(this.liveRegion, null, "ui-helper-hidden-accessible"), this.disabledTitles = r([]);
  }, _setOption: function(t, i) {
    var s = this;
    this._super(t, i), t === "content" && r.each(this.tooltips, function(o, l) {
      s._updateContent(l.element);
    });
  }, _setOptionDisabled: function(t) {
    this[t ? "_disable" : "_enable"]();
  }, _disable: function() {
    var t = this;
    r.each(this.tooltips, function(i, s) {
      var o = r.Event("blur");
      o.target = o.currentTarget = s.element[0], t.close(o, true);
    }), this.disabledTitles = this.disabledTitles.add(this.element.find(this.options.items).addBack().filter(function() {
      var i = r(this);
      if (i.is("[title]")) return i.data("ui-tooltip-title", i.attr("title")).removeAttr("title");
    }));
  }, _enable: function() {
    this.disabledTitles.each(function() {
      var t = r(this);
      t.data("ui-tooltip-title") && t.attr("title", t.data("ui-tooltip-title"));
    }), this.disabledTitles = r([]);
  }, open: function(t) {
    var i = this, s = r(t ? t.target : this.element).closest(this.options.items);
    !(!s.length || s.data("ui-tooltip-id")) && (s.attr("title") && s.data("ui-tooltip-title", s.attr("title")), s.data("ui-tooltip-open", true), t && t.type === "mouseover" && s.parents().each(function() {
      var o, l = r(this);
      l.data("ui-tooltip-open") && ((o = r.Event("blur")).target = o.currentTarget = this, i.close(o, true)), l.attr("title") && (l.uniqueId(), i.parents[this.id] = { element: this, title: l.attr("title") }, l.attr("title", ""));
    }), this._registerCloseHandlers(t, s), this._updateContent(s, t));
  }, _updateContent: function(t, i) {
    var s, o = this.options.content, l = this, u = i ? i.type : null;
    if (typeof o == "string" || o.nodeType || o.jquery) return this._open(i, t, o);
    (s = o.call(t[0], function(m) {
      t.data("ui-tooltip-open") && (i && (i.type = u), l._open(i, t, m));
    })) && this._open(i, t, s);
  }, _open: function(t, i, s) {
    var o, l, u, m, f = r.extend({}, this.options.position);
    if (s) {
      if (o = this._find(i)) {
        o.tooltip.find(".ui-tooltip-content").html(s);
        return;
      }
      i.is("[title]") && (t && t.type === "mouseover" ? i.attr("title", "") : i.removeAttr("title")), l = (o = this._tooltip(i)).tooltip, this._addDescribedBy(i, l.attr("id")), l.find(".ui-tooltip-content").html(s), this.liveRegion.children().hide(), (m = r("<div>").html(l.find(".ui-tooltip-content").html())).removeAttr("name").find("[name]").removeAttr("name"), m.removeAttr("id").find("[id]").removeAttr("id"), m.appendTo(this.liveRegion), this.options.track && t && /^mouse/.test(t.type) ? (this._on(this.document, { mousemove: _ }), _(t)) : l.position(r.extend({ of: i }, this.options.position)), l.hide(), this._show(l, this.options.show), this.options.track && this.options.show && this.options.show.delay && (u = this.delayedShow = setInterval(function() {
        l.is(":visible") && (_(f.of), clearInterval(u));
      }, 13)), this._trigger("open", t, { tooltip: l });
    }
    function _(w) {
      f.of = w, !l.is(":hidden") && l.position(f);
    }
  }, _registerCloseHandlers: function(t, i) {
    var s = { keyup: function(o) {
      if (o.keyCode === r.ui.keyCode.ESCAPE) {
        var l = r.Event(o);
        l.currentTarget = i[0], this.close(l, true);
      }
    } };
    i[0] !== this.element[0] && (s.remove = function() {
      var o = this._find(i);
      o && this._removeTooltip(o.tooltip);
    }), t && t.type !== "mouseover" || (s.mouseleave = "close"), t && t.type !== "focusin" || (s.focusout = "close"), this._on(true, i, s);
  }, close: function(t) {
    var i, s = this, o = r(t ? t.currentTarget : this.element), l = this._find(o);
    if (!l) {
      o.removeData("ui-tooltip-open");
      return;
    }
    i = l.tooltip, !l.closing && (clearInterval(this.delayedShow), o.data("ui-tooltip-title") && !o.attr("title") && o.attr("title", o.data("ui-tooltip-title")), this._removeDescribedBy(o), l.hiding = true, i.stop(true), this._hide(i, this.options.hide, function() {
      s._removeTooltip(r(this));
    }), o.removeData("ui-tooltip-open"), this._off(o, "mouseleave focusout keyup"), o[0] !== this.element[0] && this._off(o, "remove"), this._off(this.document, "mousemove"), t && t.type === "mouseleave" && r.each(this.parents, function(u, m) {
      r(m.element).attr("title", m.title), delete s.parents[u];
    }), l.closing = true, this._trigger("close", t, { tooltip: i }), l.hiding || (l.closing = false));
  }, _tooltip: function(t) {
    var i = r("<div>").attr("role", "tooltip"), s = r("<div>").appendTo(i), o = i.uniqueId().attr("id");
    return this._addClass(s, "ui-tooltip-content"), this._addClass(i, "ui-tooltip", "ui-widget ui-widget-content"), i.appendTo(this._appendTo(t)), this.tooltips[o] = { element: t, tooltip: i };
  }, _find: function(t) {
    var i = t.data("ui-tooltip-id");
    return i ? this.tooltips[i] : null;
  }, _removeTooltip: function(t) {
    clearInterval(this.delayedShow), t.remove(), delete this.tooltips[t.attr("id")];
  }, _appendTo: function(t) {
    var i = t.closest(".ui-front, dialog");
    return i.length || (i = this.document[0].body), i;
  }, _destroy: function() {
    var t = this;
    r.each(this.tooltips, function(i, s) {
      var o = r.Event("blur"), l = s.element;
      o.target = o.currentTarget = l[0], t.close(o, true), r("#" + i).remove(), l.data("ui-tooltip-title") && (l.attr("title") || l.attr("title", l.data("ui-tooltip-title")), l.removeData("ui-tooltip-title"));
    }), this.liveRegion.remove();
  } }), r.uiBackCompat === true && r.widget("ui.tooltip", r.ui.tooltip, { options: { tooltipClass: null }, _tooltip: function() {
    var t = this._superApply(arguments);
    return this.options.tooltipClass && t.tooltip.addClass(this.options.tooltipClass), t;
  } }), r.ui.tooltip;
});
/* @license C3.js v0.7.20 | (c) C3 Team and other contributors | http://c3js.org/ */
(function(r, ut) {
  typeof exports == "object" && typeof module < "u" ? module.exports = ut() : typeof define == "function" && define.amd ? define(ut) : (r = r || self).c3 = ut();
})(this, function() {
  "use strict";
  function r(e) {
    var n = this;
    n.d3 = window.d3 ? window.d3 : typeof require < "u" ? require("d3") : void 0, n.api = e, n.config = n.getDefaultConfig(), n.data = {}, n.cache = {}, n.axes = {};
  }
  function ut(e) {
    this.internal = new r(this), this.internal.loadConfig(e), this.internal.beforeInit(e), this.internal.init(), this.internal.afterInit(e), (function n(a, c, p) {
      Object.keys(a).forEach(function(t) {
        c[t] = a[t].bind(p), 0 < Object.keys(a[t]).length && n(a[t], c[t], p);
      });
    })(ut.prototype, this, this);
  }
  function ce(e) {
    return Math.ceil(e) + 0.5;
  }
  function me(e) {
    return 10 * Math.ceil(e / 10);
  }
  function Kt(e) {
    return e[1] - e[0];
  }
  function q(e, n, a) {
    return pe(e[n]) ? e[n] : a;
  }
  function Le(e) {
    var n = xt(e), a = [e.pathSegList.getItem(0), e.pathSegList.getItem(1)];
    return { x: a[0].x, y: Math.min(a[0].y, a[1].y), width: n.width, height: n.height };
  }
  function Ie(e) {
    return Array.isArray(e);
  }
  function oe(e) {
    return e == null || zt(e) && e.length === 0 || typeof e == "object" && Object.keys(e).length === 0;
  }
  function de(e) {
    return typeof e == "function";
  }
  function De(e) {
    return typeof e == "number";
  }
  function Ce(e) {
    return e === void 0;
  }
  function Et(e) {
    return e || e === 0;
  }
  function bt(e) {
    return !oe(e);
  }
  function Ot(e) {
    return typeof e == "string" ? e.replace(/</g, "&lt;").replace(/>/g, "&gt;") : e;
  }
  function Ft(e) {
    var n = (function(a) {
      a === void 0 && (a = window.navigator.userAgent);
      var c = a.indexOf("MSIE ");
      return 0 < c ? parseInt(a.substring(c + 5, a.indexOf(".", c)), 10) : 0 < (c = a.indexOf("Trident/")) && (c = a.indexOf("rv:"), parseInt(a.substring(c + 3, a.indexOf(".", c)), 10));
    })();
    return e === void 0 ? !!n : e === n;
  }
  var xt = function(e) {
    try {
      return e.getBBox();
    } catch {
      return { x: 0, y: 0, width: 0, height: 0 };
    }
  }, pe = function(e) {
    return e !== void 0;
  }, zt = function(e) {
    return typeof e == "string";
  };
  function jt(e, n) {
    var a = this;
    a.component = e, a.params = n || {}, a.d3 = e.d3, a.scale = a.d3.scaleLinear(), a.range, a.orient = "bottom", a.innerTickSize = 6, a.outerTickSize = this.params.withOuterTick ? 6 : 0, a.tickPadding = 3, a.tickValues = null, a.tickFormat, a.tickArguments, a.tickOffset = 0, a.tickCulling = true, a.tickCentered, a.tickTextCharSize, a.tickTextRotate = a.params.tickTextRotate, a.tickLength, a.axis = a.generateAxis();
  }
  jt.prototype.axisX = function(e, n, a) {
    e.attr("transform", function(c) {
      return "translate(" + Math.ceil(n(c) + a) + ", 0)";
    });
  }, jt.prototype.axisY = function(e, n) {
    e.attr("transform", function(a) {
      return "translate(0," + Math.ceil(n(a)) + ")";
    });
  }, jt.prototype.scaleExtent = function(e) {
    var n = e[0], a = e[e.length - 1];
    return n < a ? [n, a] : [a, n];
  }, jt.prototype.generateTicks = function(e) {
    var n, a, c = [];
    if (e.ticks) return e.ticks.apply(e, this.tickArguments);
    for (a = e.domain(), n = Math.ceil(a[0]); n < a[1]; n++) c.push(n);
    return 0 < c.length && 0 < c[0] && c.unshift(c[0] - (c[1] - c[0])), c;
  }, jt.prototype.copyScale = function() {
    var e, n = this.scale.copy();
    return this.params.isCategory && (e = this.scale.domain(), n.domain([e[0], e[1] - 1])), n;
  }, jt.prototype.textFormatted = function(e) {
    var n = this.tickFormat ? this.tickFormat(e) : e;
    return n !== void 0 ? n : "";
  }, jt.prototype.updateRange = function() {
    var e = this;
    return e.range = e.scale.rangeExtent ? e.scale.rangeExtent() : e.scaleExtent(e.scale.range()), e.range;
  }, jt.prototype.updateTickTextCharSize = function(e) {
    var n = this;
    if (n.tickTextCharSize) return n.tickTextCharSize;
    var a = { h: 11.5, w: 5.5 };
    return e.select("text").text(function(c) {
      return n.textFormatted(c);
    }).each(function(c) {
      var p = xt(this), t = n.textFormatted(c), i = p.height, s = t ? p.width / t.length : void 0;
      i && s && (a.h = i, a.w = s);
    }).text(""), n.tickTextCharSize = a;
  }, jt.prototype.isVertical = function() {
    return this.orient === "left" || this.orient === "right";
  }, jt.prototype.tspanData = function(e, n, a) {
    var c = this, p = c.params.tickMultiline ? c.splitTickText(e, a) : [].concat(c.textFormatted(e));
    return c.params.tickMultiline && 0 < c.params.tickMultilineMax && (p = c.ellipsify(p, c.params.tickMultilineMax)), p.map(function(t) {
      return { index: n, splitted: t, length: p.length };
    });
  }, jt.prototype.splitTickText = function(e, n) {
    var a, c, p, t = this, i = t.textFormatted(e), s = t.params.tickWidth;
    return Object.prototype.toString.call(i) === "[object Array]" ? i : ((!s || s <= 0) && (s = t.isVertical() ? 95 : t.params.isCategory ? Math.ceil(n(1) - n(0)) - 12 : 110), (function o(l, u) {
      c = void 0;
      for (var m = 1; m < u.length; m++) if (u.charAt(m) === " " && (c = m), a = u.substr(0, m + 1), p = t.tickTextCharSize.w * a.length, s < p) return o(l.concat(u.substr(0, c || m)), u.slice(c ? c + 1 : m));
      return l.concat(u);
    })([], i + ""));
  }, jt.prototype.ellipsify = function(e, n) {
    if (e.length <= n) return e;
    for (var a = e.slice(0, n), c = 3, p = n - 1; 0 <= p; p--) {
      var t = a[p].length;
      if (a[p] = a[p].substr(0, t - c).padEnd(t, "."), (c -= t) <= 0) break;
    }
    return a;
  }, jt.prototype.updateTickLength = function() {
    this.tickLength = Math.max(this.innerTickSize, 0) + this.tickPadding;
  }, jt.prototype.lineY2 = function(e) {
    var n = this, a = n.scale(e) + (n.tickCentered ? 0 : n.tickOffset);
    return n.range[0] < a && a < n.range[1] ? n.innerTickSize : 0;
  }, jt.prototype.textY = function() {
    var e = this.tickTextRotate;
    return e ? 11.5 - e / 15 * 2.5 * (0 < e ? 1 : -1) : this.tickLength;
  }, jt.prototype.textTransform = function() {
    var e = this.tickTextRotate;
    return e ? "rotate(" + e + ")" : "";
  }, jt.prototype.textTextAnchor = function() {
    var e = this.tickTextRotate;
    return e ? 0 < e ? "start" : "end" : "middle";
  }, jt.prototype.tspanDx = function() {
    var e = this.tickTextRotate;
    return e ? 8 * Math.sin(Math.PI * (e / 180)) : 0;
  }, jt.prototype.tspanDy = function(e, n) {
    var a = this.tickTextCharSize.h;
    return n === 0 && (a = this.isVertical() ? -((e.length - 1) * (this.tickTextCharSize.h / 2) - 3) : ".71em"), a;
  }, jt.prototype.generateAxis = function() {
    var e = this, n = e.d3, a = e.params;
    function c(p, t) {
      var i;
      return p.each(function() {
        var s, o, l, u = c.g = n.select(this), m = this.__chart__ || e.scale, f = this.__chart__ = e.copyScale(), _ = e.tickValues ? e.tickValues : e.generateTicks(f), w = u.selectAll(".tick").data(_, f), S = w.enter().insert("g", ".domain").attr("class", "tick").style("opacity", 1e-6), k = w.exit().remove(), x = w.merge(S);
        a.isCategory ? (e.tickOffset = Math.ceil((f(1) - f(0)) / 2), o = e.tickCentered ? 0 : e.tickOffset, l = e.tickCentered ? e.tickOffset : 0) : e.tickOffset = o = 0, e.updateRange(), e.updateTickLength(), e.updateTickTextCharSize(u.select(".tick"));
        var M = x.select("line").merge(S.append("line")), I = x.select("text").merge(S.append("text")), F = x.selectAll("text").selectAll("tspan").data(function(st, dt) {
          return e.tspanData(st, dt, f);
        }), B = F.enter().append("tspan").merge(F).text(function(st) {
          return st.splitted;
        });
        F.exit().remove();
        var Z, J, X = u.selectAll(".domain").data([0]), it = X.enter().append("path").merge(X).attr("class", "domain");
        switch (e.orient) {
          case "bottom":
            s = e.axisX, M.attr("x1", o).attr("x2", o).attr("y2", function(st, dt) {
              return e.lineY2(st, dt);
            }), I.attr("x", 0).attr("y", function(st, dt) {
              return e.textY(st, dt);
            }).attr("transform", function(st, dt) {
              return e.textTransform(st, dt);
            }).style("text-anchor", function(st, dt) {
              return e.textTextAnchor(st, dt);
            }), B.attr("x", 0).attr("dy", function(st, dt) {
              return e.tspanDy(st, dt);
            }).attr("dx", function(st, dt) {
              return e.tspanDx(st, dt);
            }), it.attr("d", "M" + e.range[0] + "," + e.outerTickSize + "V0H" + e.range[1] + "V" + e.outerTickSize);
            break;
          case "top":
            s = e.axisX, M.attr("x1", o).attr("x2", o).attr("y2", function(st, dt) {
              return -1 * e.lineY2(st, dt);
            }), I.attr("x", 0).attr("y", function(st, dt) {
              return -1 * e.textY(st, dt) - (a.isCategory ? 2 : e.tickLength - 2);
            }).attr("transform", function(st, dt) {
              return e.textTransform(st, dt);
            }).style("text-anchor", function(st, dt) {
              return e.textTextAnchor(st, dt);
            }), B.attr("x", 0).attr("dy", function(st, dt) {
              return e.tspanDy(st, dt);
            }).attr("dx", function(st, dt) {
              return e.tspanDx(st, dt);
            }), it.attr("d", "M" + e.range[0] + "," + -e.outerTickSize + "V0H" + e.range[1] + "V" + -e.outerTickSize);
            break;
          case "left":
            s = e.axisY, M.attr("x2", -e.innerTickSize).attr("y1", l).attr("y2", l), I.attr("x", -e.tickLength).attr("y", e.tickOffset).style("text-anchor", "end"), B.attr("x", -e.tickLength).attr("dy", function(st, dt) {
              return e.tspanDy(st, dt);
            }), it.attr("d", "M" + -e.outerTickSize + "," + e.range[0] + "H0V" + e.range[1] + "H" + -e.outerTickSize);
            break;
          case "right":
            s = e.axisY, M.attr("x2", e.innerTickSize).attr("y1", l).attr("y2", l), I.attr("x", e.tickLength).attr("y", e.tickOffset).style("text-anchor", "start"), B.attr("x", e.tickLength).attr("dy", function(st, dt) {
              return e.tspanDy(st, dt);
            }), it.attr("d", "M" + e.outerTickSize + "," + e.range[0] + "H0V" + e.range[1] + "H" + e.outerTickSize);
        }
        f.rangeBand ? (J = (Z = f).rangeBand() / 2, m = f = function(st) {
          return Z(st) + J;
        }) : m.rangeBand ? m = f : k.call(s, f, e.tickOffset), S.call(s, m, e.tickOffset), i = (t ? x.transition(t) : x).style("opacity", 1).call(s, f, e.tickOffset);
      }), i;
    }
    return c.scale = function(p) {
      return arguments.length ? (e.scale = p, c) : e.scale;
    }, c.orient = function(p) {
      return arguments.length ? (e.orient = p in { top: 1, right: 1, bottom: 1, left: 1 } ? p + "" : "bottom", c) : e.orient;
    }, c.tickFormat = function(p) {
      return arguments.length ? (e.tickFormat = p, c) : e.tickFormat;
    }, c.tickCentered = function(p) {
      return arguments.length ? (e.tickCentered = p, c) : e.tickCentered;
    }, c.tickOffset = function() {
      return e.tickOffset;
    }, c.tickInterval = function() {
      var p = a.isCategory ? 2 * e.tickOffset : (c.g.select("path.domain").node().getTotalLength() - 2 * e.outerTickSize) / c.g.selectAll("line").size();
      return p === 1 / 0 ? 0 : p;
    }, c.ticks = function() {
      return arguments.length ? (e.tickArguments = arguments, c) : e.tickArguments;
    }, c.tickCulling = function(p) {
      return arguments.length ? (e.tickCulling = p, c) : e.tickCulling;
    }, c.tickValues = function(p) {
      if (typeof p == "function") e.tickValues = function() {
        return p(e.scale.domain());
      };
      else {
        if (!arguments.length) return e.tickValues;
        e.tickValues = p;
      }
      return c;
    }, c;
  };
  var D = { target: "c3-target", chart: "c3-chart", chartLine: "c3-chart-line", chartLines: "c3-chart-lines", chartBar: "c3-chart-bar", chartBars: "c3-chart-bars", chartText: "c3-chart-text", chartTexts: "c3-chart-texts", chartArc: "c3-chart-arc", chartArcs: "c3-chart-arcs", chartArcsTitle: "c3-chart-arcs-title", chartArcsBackground: "c3-chart-arcs-background", chartArcsGaugeUnit: "c3-chart-arcs-gauge-unit", chartArcsGaugeMax: "c3-chart-arcs-gauge-max", chartArcsGaugeMin: "c3-chart-arcs-gauge-min", selectedCircle: "c3-selected-circle", selectedCircles: "c3-selected-circles", eventRect: "c3-event-rect", eventRects: "c3-event-rects", eventRectsSingle: "c3-event-rects-single", eventRectsMultiple: "c3-event-rects-multiple", zoomRect: "c3-zoom-rect", brush: "c3-brush", dragZoom: "c3-drag-zoom", focused: "c3-focused", defocused: "c3-defocused", region: "c3-region", regions: "c3-regions", title: "c3-title", tooltipContainer: "c3-tooltip-container", tooltip: "c3-tooltip", tooltipName: "c3-tooltip-name", shape: "c3-shape", shapes: "c3-shapes", line: "c3-line", lines: "c3-lines", bar: "c3-bar", bars: "c3-bars", circle: "c3-circle", circles: "c3-circles", arc: "c3-arc", arcLabelLine: "c3-arc-label-line", arcs: "c3-arcs", area: "c3-area", areas: "c3-areas", empty: "c3-empty", text: "c3-text", texts: "c3-texts", gaugeValue: "c3-gauge-value", grid: "c3-grid", gridLines: "c3-grid-lines", xgrid: "c3-xgrid", xgrids: "c3-xgrids", xgridLine: "c3-xgrid-line", xgridLines: "c3-xgrid-lines", xgridFocus: "c3-xgrid-focus", ygrid: "c3-ygrid", ygrids: "c3-ygrids", ygridLine: "c3-ygrid-line", ygridLines: "c3-ygrid-lines", colorScale: "c3-colorscale", stanfordElements: "c3-stanford-elements", stanfordLine: "c3-stanford-line", stanfordLines: "c3-stanford-lines", stanfordRegion: "c3-stanford-region", stanfordRegions: "c3-stanford-regions", stanfordText: "c3-stanford-text", stanfordTexts: "c3-stanford-texts", axis: "c3-axis", axisX: "c3-axis-x", axisXLabel: "c3-axis-x-label", axisY: "c3-axis-y", axisYLabel: "c3-axis-y-label", axisY2: "c3-axis-y2", axisY2Label: "c3-axis-y2-label", legendBackground: "c3-legend-background", legendItem: "c3-legend-item", legendItemEvent: "c3-legend-item-event", legendItemTile: "c3-legend-item-tile", legendItemHidden: "c3-legend-item-hidden", legendItemFocused: "c3-legend-item-focused", dragarea: "c3-dragarea", EXPANDED: "_expanded_", SELECTED: "_selected_", INCLUDED: "_included_" }, Qe = function(e) {
    this.owner = e, this.d3 = e.d3, this.internal = jt;
  }, y = Qe;
  y.prototype.init = function() {
    var e = this.owner, n = e.config, a = e.main;
    e.axes.x = a.append("g").attr("class", D.axis + " " + D.axisX).attr("clip-path", n.axis_x_inner ? "" : e.clipPathForXAxis).attr("transform", e.getTranslate("x")).style("visibility", n.axis_x_show ? "visible" : "hidden"), e.axes.x.append("text").attr("class", D.axisXLabel).attr("transform", n.axis_rotated ? "rotate(-90)" : "").style("text-anchor", this.textAnchorForXAxisLabel.bind(this)), e.axes.y = a.append("g").attr("class", D.axis + " " + D.axisY).attr("clip-path", n.axis_y_inner ? "" : e.clipPathForYAxis).attr("transform", e.getTranslate("y")).style("visibility", n.axis_y_show ? "visible" : "hidden"), e.axes.y.append("text").attr("class", D.axisYLabel).attr("transform", n.axis_rotated ? "" : "rotate(-90)").style("text-anchor", this.textAnchorForYAxisLabel.bind(this)), e.axes.y2 = a.append("g").attr("class", D.axis + " " + D.axisY2).attr("transform", e.getTranslate("y2")).style("visibility", n.axis_y2_show ? "visible" : "hidden"), e.axes.y2.append("text").attr("class", D.axisY2Label).attr("transform", n.axis_rotated ? "" : "rotate(-90)").style("text-anchor", this.textAnchorForY2AxisLabel.bind(this));
  }, y.prototype.getXAxis = function(e, n, a, c, p, t, i) {
    var s = this.owner, o = s.config, l = { isCategory: s.isCategorized(), withOuterTick: p, tickMultiline: o.axis_x_tick_multiline, tickMultilineMax: o.axis_x_tick_multiline ? Number(o.axis_x_tick_multilineMax) : 0, tickWidth: o.axis_x_tick_width, tickTextRotate: i ? 0 : o.axis_x_tick_rotate, withoutTransition: t }, u = new this.internal(this, l).axis.scale(e).orient(n);
    return s.isTimeSeries() && c && typeof c != "function" && (c = c.map(function(m) {
      return s.parseDate(m);
    })), u.tickFormat(a).tickValues(c), s.isCategorized() && (u.tickCentered(o.axis_x_tick_centered), oe(o.axis_x_tick_culling) && (o.axis_x_tick_culling = false)), u;
  }, y.prototype.updateXAxisTickValues = function(e, n) {
    var a, c = this.owner, p = c.config;
    return (p.axis_x_tick_fit || p.axis_x_tick_count) && (a = this.generateTickValues(c.mapTargetsToUniqueXs(e), p.axis_x_tick_count, c.isTimeSeries())), n ? n.tickValues(a) : (c.xAxis.tickValues(a), c.subXAxis.tickValues(a)), a;
  }, y.prototype.getYAxis = function(e, n, a, c, p, t, i) {
    var s = this.owner, o = s.config, l = o["axis_" + e + "_tick_format"];
    !l && s.isAxisNormalized(e) && (l = function(m) {
      return m + "%";
    });
    var u = new this.internal(this, { withOuterTick: p, withoutTransition: t, tickTextRotate: i ? 0 : o.axis_y_tick_rotate }).axis.scale(n).orient(a);
    return l && u.tickFormat(l), s.isTimeSeriesY() ? u.ticks(o.axis_y_tick_time_type, o.axis_y_tick_time_interval) : u.tickValues(c), u;
  }, y.prototype.getId = function(e) {
    var n = this.owner.config;
    return e in n.data_axes ? n.data_axes[e] : "y";
  }, y.prototype.getXAxisTickFormat = function() {
    var e = this.owner, n = e.config, a = e.isTimeSeries() ? e.defaultAxisTimeFormat : e.isCategorized() ? e.categoryName : function(c) {
      return c;
    };
    return n.axis_x_tick_format && (de(n.axis_x_tick_format) ? a = n.axis_x_tick_format : e.isTimeSeries() && (a = function(c) {
      return c ? e.axisTimeFormat(n.axis_x_tick_format)(c) : "";
    })), de(a) ? function(c) {
      return a.call(e, c);
    } : a;
  }, y.prototype.getTickValues = function(e, n) {
    return e || (n ? n.tickValues() : void 0);
  }, y.prototype.getXAxisTickValues = function() {
    return this.getTickValues(this.owner.config.axis_x_tick_values, this.owner.xAxis);
  }, y.prototype.getYAxisTickValues = function() {
    return this.getTickValues(this.owner.config.axis_y_tick_values, this.owner.yAxis);
  }, y.prototype.getY2AxisTickValues = function() {
    return this.getTickValues(this.owner.config.axis_y2_tick_values, this.owner.y2Axis);
  }, y.prototype.getLabelOptionByAxisId = function(e) {
    var n, a = this.owner.config;
    return e === "y" ? n = a.axis_y_label : e === "y2" ? n = a.axis_y2_label : e === "x" && (n = a.axis_x_label), n;
  }, y.prototype.getLabelText = function(e) {
    var n = this.getLabelOptionByAxisId(e);
    return zt(n) ? n : n ? n.text : null;
  }, y.prototype.setLabelText = function(e, n) {
    var a = this.owner.config, c = this.getLabelOptionByAxisId(e);
    zt(c) ? e === "y" ? a.axis_y_label = n : e === "y2" ? a.axis_y2_label = n : e === "x" && (a.axis_x_label = n) : c && (c.text = n);
  }, y.prototype.getLabelPosition = function(e, n) {
    var a = this.getLabelOptionByAxisId(e), c = a && typeof a == "object" && a.position ? a.position : n;
    return { isInner: 0 <= c.indexOf("inner"), isOuter: 0 <= c.indexOf("outer"), isLeft: 0 <= c.indexOf("left"), isCenter: 0 <= c.indexOf("center"), isRight: 0 <= c.indexOf("right"), isTop: 0 <= c.indexOf("top"), isMiddle: 0 <= c.indexOf("middle"), isBottom: 0 <= c.indexOf("bottom") };
  }, y.prototype.getXAxisLabelPosition = function() {
    return this.getLabelPosition("x", this.owner.config.axis_rotated ? "inner-top" : "inner-right");
  }, y.prototype.getYAxisLabelPosition = function() {
    return this.getLabelPosition("y", this.owner.config.axis_rotated ? "inner-right" : "inner-top");
  }, y.prototype.getY2AxisLabelPosition = function() {
    return this.getLabelPosition("y2", this.owner.config.axis_rotated ? "inner-right" : "inner-top");
  }, y.prototype.getLabelPositionById = function(e) {
    return e === "y2" ? this.getY2AxisLabelPosition() : e === "y" ? this.getYAxisLabelPosition() : this.getXAxisLabelPosition();
  }, y.prototype.textForXAxisLabel = function() {
    return this.getLabelText("x");
  }, y.prototype.textForYAxisLabel = function() {
    return this.getLabelText("y");
  }, y.prototype.textForY2AxisLabel = function() {
    return this.getLabelText("y2");
  }, y.prototype.xForAxisLabel = function(e, n) {
    var a = this.owner;
    return e ? n.isLeft ? 0 : n.isCenter ? a.width / 2 : a.width : n.isBottom ? -a.height : n.isMiddle ? -a.height / 2 : 0;
  }, y.prototype.dxForAxisLabel = function(e, n) {
    return e ? n.isLeft ? "0.5em" : n.isRight ? "-0.5em" : "0" : n.isTop ? "-0.5em" : n.isBottom ? "0.5em" : "0";
  }, y.prototype.textAnchorForAxisLabel = function(e, n) {
    return e ? n.isLeft ? "start" : n.isCenter ? "middle" : "end" : n.isBottom ? "start" : n.isMiddle ? "middle" : "end";
  }, y.prototype.xForXAxisLabel = function() {
    return this.xForAxisLabel(!this.owner.config.axis_rotated, this.getXAxisLabelPosition());
  }, y.prototype.xForYAxisLabel = function() {
    return this.xForAxisLabel(this.owner.config.axis_rotated, this.getYAxisLabelPosition());
  }, y.prototype.xForY2AxisLabel = function() {
    return this.xForAxisLabel(this.owner.config.axis_rotated, this.getY2AxisLabelPosition());
  }, y.prototype.dxForXAxisLabel = function() {
    return this.dxForAxisLabel(!this.owner.config.axis_rotated, this.getXAxisLabelPosition());
  }, y.prototype.dxForYAxisLabel = function() {
    return this.dxForAxisLabel(this.owner.config.axis_rotated, this.getYAxisLabelPosition());
  }, y.prototype.dxForY2AxisLabel = function() {
    return this.dxForAxisLabel(this.owner.config.axis_rotated, this.getY2AxisLabelPosition());
  }, y.prototype.dyForXAxisLabel = function() {
    var e = this.owner, n = e.config, a = this.getXAxisLabelPosition();
    return n.axis_rotated ? a.isInner ? "1.2em" : -25 - (e.config.axis_x_inner ? 0 : this.getMaxTickWidth("x")) : a.isInner ? "-0.5em" : e.getHorizontalAxisHeight("x") - 10;
  }, y.prototype.dyForYAxisLabel = function() {
    var e = this.owner, n = this.getYAxisLabelPosition();
    return e.config.axis_rotated ? n.isInner ? "-0.5em" : "3em" : n.isInner ? "1.2em" : -10 - (e.config.axis_y_inner ? 0 : this.getMaxTickWidth("y") + 10);
  }, y.prototype.dyForY2AxisLabel = function() {
    var e = this.owner, n = this.getY2AxisLabelPosition();
    return e.config.axis_rotated ? n.isInner ? "1.2em" : "-2.2em" : n.isInner ? "-0.5em" : 15 + (e.config.axis_y2_inner ? 0 : this.getMaxTickWidth("y2") + 15);
  }, y.prototype.textAnchorForXAxisLabel = function() {
    var e = this.owner;
    return this.textAnchorForAxisLabel(!e.config.axis_rotated, this.getXAxisLabelPosition());
  }, y.prototype.textAnchorForYAxisLabel = function() {
    var e = this.owner;
    return this.textAnchorForAxisLabel(e.config.axis_rotated, this.getYAxisLabelPosition());
  }, y.prototype.textAnchorForY2AxisLabel = function() {
    var e = this.owner;
    return this.textAnchorForAxisLabel(e.config.axis_rotated, this.getY2AxisLabelPosition());
  }, y.prototype.getMaxTickWidth = function(e, n) {
    var a, c, p, t, i = this.owner, s = 0;
    return n && i.currentMaxTickWidths[e] || (i.svg && (a = i.filterTargetsToShow(i.data.targets), e === "y" ? (c = i.y.copy().domain(i.getYDomain(a, "y")), p = this.getYAxis(e, c, i.yOrient, i.yAxisTickValues, false, true, true)) : e === "y2" ? (c = i.y2.copy().domain(i.getYDomain(a, "y2")), p = this.getYAxis(e, c, i.y2Orient, i.y2AxisTickValues, false, true, true)) : (c = i.x.copy().domain(i.getXDomain(a)), p = this.getXAxis(c, i.xOrient, i.xAxisTickFormat, i.xAxisTickValues, false, true, true), this.updateXAxisTickValues(a, p)), (t = i.d3.select("body").append("div").classed("c3", true)).append("svg").style("visibility", "hidden").style("position", "fixed").style("top", 0).style("left", 0).append("g").call(p).each(function() {
      i.d3.select(this).selectAll("text").each(function() {
        var o = xt(this);
        s < o.width && (s = o.width);
      }), t.remove();
    })), i.currentMaxTickWidths[e] = s <= 0 ? i.currentMaxTickWidths[e] : s), i.currentMaxTickWidths[e];
  }, y.prototype.updateLabels = function(e) {
    var n = this.owner, a = n.main.select("." + D.axisX + " ." + D.axisXLabel), c = n.main.select("." + D.axisY + " ." + D.axisYLabel), p = n.main.select("." + D.axisY2 + " ." + D.axisY2Label);
    (e ? a.transition() : a).attr("x", this.xForXAxisLabel.bind(this)).attr("dx", this.dxForXAxisLabel.bind(this)).attr("dy", this.dyForXAxisLabel.bind(this)).text(this.textForXAxisLabel.bind(this)), (e ? c.transition() : c).attr("x", this.xForYAxisLabel.bind(this)).attr("dx", this.dxForYAxisLabel.bind(this)).attr("dy", this.dyForYAxisLabel.bind(this)).text(this.textForYAxisLabel.bind(this)), (e ? p.transition() : p).attr("x", this.xForY2AxisLabel.bind(this)).attr("dx", this.dxForY2AxisLabel.bind(this)).attr("dy", this.dyForY2AxisLabel.bind(this)).text(this.textForY2AxisLabel.bind(this));
  }, y.prototype.getPadding = function(e, n, a, c) {
    var p = typeof e == "number" ? e : e[n];
    return Et(p) ? e.unit === "ratio" ? e[n] * c : this.convertPixelsToAxisPadding(p, c) : a;
  }, y.prototype.convertPixelsToAxisPadding = function(e, n) {
    var a = this.owner;
    return n * (e / (a.config.axis_rotated ? a.width : a.height));
  }, y.prototype.generateTickValues = function(e, n, a) {
    var c, p, t, i, s, o, l, u = e;
    if (n) {
      if ((c = de(n) ? n() : n) === 1) u = [e[0]];
      else if (c === 2) u = [e[0], e[e.length - 1]];
      else if (2 < c) {
        for (i = c - 2, p = e[0], s = ((t = e[e.length - 1]) - p) / (1 + i), u = [p], o = 0; o < i; o++) l = +p + s * (o + 1), u.push(a ? new Date(l) : l);
        u.push(t);
      }
    }
    return a || (u = u.sort(function(m, f) {
      return m - f;
    })), u;
  }, y.prototype.generateTransitions = function(e) {
    var n = this.owner.axes;
    return { axisX: e ? n.x.transition().duration(e) : n.x, axisY: e ? n.y.transition().duration(e) : n.y, axisY2: e ? n.y2.transition().duration(e) : n.y2, axisSubX: e ? n.subx.transition().duration(e) : n.subx };
  }, y.prototype.redraw = function(e, n) {
    var a = this.owner, c = e ? a.d3.transition().duration(e) : null;
    a.axes.x.style("opacity", n ? 0 : 1).call(a.xAxis, c), a.axes.y.style("opacity", n ? 0 : 1).call(a.yAxis, c), a.axes.y2.style("opacity", n ? 0 : 1).call(a.y2Axis, c), a.axes.subx.style("opacity", n ? 0 : 1).call(a.subXAxis, c);
  };
  var _e = { version: "0.7.20", chart: { fn: ut.prototype, internal: { fn: r.prototype, axis: { fn: Qe.prototype, internal: { fn: jt.prototype } } } }, generate: function(e) {
    return new ut(e);
  } };
  function ie(e, n, a) {
    var c = [0.01, 10];
    function p(t) {
      return a(n(t));
    }
    return n || (n = e.scaleLinear()).range(c), a || ((a = e.scaleLog()).domain(c), a.nice()), p.domain = function(t) {
      return arguments.length ? (n.domain(t), p) : n.domain();
    }, p.range = function(t) {
      return arguments.length ? (a.range(t), p) : a.range();
    }, p.ticks = function(t) {
      return (function(i, s, o) {
        var l, u, m, f;
        if (arguments.length < 3) o = 10;
        else if (o === 0) return [];
        f = (s - i) / (u = o - 1), m = i, (l = new Array(o))[0] = Math.pow(10, m);
        for (var _ = 1; _ < u; _++) m += f, l[_] = Math.pow(10, m);
        return l[u] = Math.pow(10, s), l;
      })(-2, 1, t || 10).map(function(i) {
        return n.invert(i);
      });
    }, p.copy = function() {
      return ie(e, n.copy(), a.copy());
    }, p;
  }
  function Ae(e) {
    return e / Math.pow(10, Math.ceil(Math.log(e) / Math.LN10 - 1e-12)) == 1;
  }
  r.prototype.beforeInit = function() {
  }, r.prototype.afterInit = function() {
  }, r.prototype.init = function() {
    var e = this, n = e.config;
    if (e.initParams(), n.data_url) e.convertUrlToData(n.data_url, n.data_mimeType, n.data_headers, n.data_keys, e.initWithData);
    else if (n.data_json) e.initWithData(e.convertJsonToData(n.data_json, n.data_keys));
    else if (n.data_rows) e.initWithData(e.convertRowsToData(n.data_rows));
    else {
      if (!n.data_columns) throw Error("url or json or rows or columns is required.");
      e.initWithData(e.convertColumnsToData(n.data_columns));
    }
  }, r.prototype.initParams = function() {
    var e = this, n = e.d3, a = e.config;
    e.clipId = "c3-" + (/* @__PURE__ */ new Date()).valueOf() + "-clip", e.clipIdForXAxis = e.clipId + "-xaxis", e.clipIdForYAxis = e.clipId + "-yaxis", e.clipIdForGrid = e.clipId + "-grid", e.clipIdForSubchart = e.clipId + "-subchart", e.clipPath = e.getClipPath(e.clipId), e.clipPathForXAxis = e.getClipPath(e.clipIdForXAxis), e.clipPathForYAxis = e.getClipPath(e.clipIdForYAxis), e.clipPathForGrid = e.getClipPath(e.clipIdForGrid), e.clipPathForSubchart = e.getClipPath(e.clipIdForSubchart), e.dragStart = null, e.dragging = false, e.flowing = false, e.cancelClick = false, e.mouseover = void 0, e.transiting = false, e.color = e.generateColor(), e.levelColor = e.generateLevelColor(), e.dataTimeParse = (a.data_xLocaltime ? n.timeParse : n.utcParse)(e.config.data_xFormat), e.axisTimeFormat = a.axis_x_localtime ? n.timeFormat : n.utcFormat, e.defaultAxisTimeFormat = function(c) {
      return (c.getMilliseconds() ? n.timeFormat(".%L") : c.getSeconds() ? n.timeFormat(":%S") : c.getMinutes() ? n.timeFormat("%I:%M") : c.getHours() ? n.timeFormat("%I %p") : c.getDay() && c.getDate() !== 1 || c.getDate() !== 1 || c.getMonth() ? n.timeFormat("%-m/%-d") : n.timeFormat("%Y/%-m/%-d"))(c);
    }, e.hiddenTargetIds = [], e.hiddenLegendIds = [], e.focusedTargetIds = [], e.defocusedTargetIds = [], e.xOrient = a.axis_rotated ? a.axis_x_inner ? "right" : "left" : a.axis_x_inner ? "top" : "bottom", e.yOrient = a.axis_rotated ? a.axis_y_inner ? "top" : "bottom" : a.axis_y_inner ? "right" : "left", e.y2Orient = a.axis_rotated ? a.axis_y2_inner ? "bottom" : "top" : a.axis_y2_inner ? "left" : "right", e.subXOrient = a.axis_rotated ? "left" : "bottom", e.isLegendRight = a.legend_position === "right", e.isLegendInset = a.legend_position === "inset", e.isLegendTop = a.legend_inset_anchor === "top-left" || a.legend_inset_anchor === "top-right", e.isLegendLeft = a.legend_inset_anchor === "top-left" || a.legend_inset_anchor === "bottom-left", e.legendStep = 0, e.legendItemWidth = 0, e.legendItemHeight = 0, e.currentMaxTickWidths = { x: 0, y: 0, y2: 0 }, e.rotated_padding_left = 30, e.rotated_padding_right = a.axis_rotated && !a.axis_x_show ? 0 : 30, e.rotated_padding_top = 5, e.withoutFadeIn = {}, e.intervalForObserveInserted = void 0, e.axes.subx = n.selectAll([]);
  }, r.prototype.initChartElements = function() {
    this.initBar && this.initBar(), this.initLine && this.initLine(), this.initArc && this.initArc(), this.initGauge && this.initGauge(), this.initText && this.initText();
  }, r.prototype.initWithData = function(e) {
    var n, a, c = this, p = c.d3, t = c.config, i = true;
    c.axis = new Qe(c), t.bindto ? typeof t.bindto.node == "function" ? c.selectChart = t.bindto : c.selectChart = p.select(t.bindto) : c.selectChart = p.selectAll([]), c.selectChart.empty() && (c.selectChart = p.select(document.createElement("div")).style("opacity", 0), c.observeInserted(c.selectChart), i = false), c.selectChart.html("").classed("c3", true), c.data.xs = {}, c.data.targets = c.convertDataToTargets(e), t.data_filter && (c.data.targets = c.data.targets.filter(t.data_filter)), t.data_hide && c.addHiddenTargetIds(t.data_hide === true ? c.mapToIds(c.data.targets) : t.data_hide), t.legend_hide && c.addHiddenLegendIds(t.legend_hide === true ? c.mapToIds(c.data.targets) : t.legend_hide), c.isStanfordGraphType() && c.initStanfordData(), c.updateSizes(), c.updateScales(), c.x.domain(p.extent(c.getXDomain(c.data.targets))), c.y.domain(c.getYDomain(c.data.targets, "y")), c.y2.domain(c.getYDomain(c.data.targets, "y2")), c.subX.domain(c.x.domain()), c.subY.domain(c.y.domain()), c.subY2.domain(c.y2.domain()), c.orgXDomain = c.x.domain(), c.svg = c.selectChart.append("svg").style("overflow", "hidden").on("mouseenter", function() {
      return t.onmouseover.call(c);
    }).on("mouseleave", function() {
      return t.onmouseout.call(c);
    }), c.config.svg_classname && c.svg.attr("class", c.config.svg_classname), n = c.svg.append("defs"), c.clipChart = c.appendClip(n, c.clipId), c.clipXAxis = c.appendClip(n, c.clipIdForXAxis), c.clipYAxis = c.appendClip(n, c.clipIdForYAxis), c.clipGrid = c.appendClip(n, c.clipIdForGrid), c.clipSubchart = c.appendClip(n, c.clipIdForSubchart), c.updateSvgSize(), a = c.main = c.svg.append("g").attr("transform", c.getTranslate("main")), c.initPie && c.initPie(), c.initDragZoom && c.initDragZoom(), t.subchart_show && c.initSubchart && c.initSubchart(), c.initTooltip && c.initTooltip(), c.initLegend && c.initLegend(), c.initTitle && c.initTitle(), c.initZoom && c.initZoom(), c.isStanfordGraphType() && c.drawColorScale(), t.subchart_show && c.initSubchartBrush && c.initSubchartBrush(), a.append("text").attr("class", D.text + " " + D.empty).attr("text-anchor", "middle").attr("dominant-baseline", "middle"), c.initRegion(), c.initGrid(), a.append("g").attr("clip-path", c.clipPath).attr("class", D.chart), t.grid_lines_front && c.initGridLines(), c.initStanfordElements(), c.initEventRect(), c.initChartElements(), c.axis.init(), c.updateTargets(c.data.targets), t.axis_x_selection && c.brush.selectionAsValue(c.getDefaultSelection()), i && (c.updateDimension(), c.config.oninit.call(c), c.redraw({ withTransition: false, withTransform: true, withUpdateXDomain: true, withUpdateOrgXDomain: true, withTransitionForAxis: false })), c.bindResize(), c.bindWindowFocus(), c.api.element = c.selectChart.node();
  }, r.prototype.smoothLines = function(e, n) {
    var a = this;
    n === "grid" && e.each(function() {
      var c = a.d3.select(this), p = c.attr("x1"), t = c.attr("x2"), i = c.attr("y1"), s = c.attr("y2");
      c.attr({ x1: Math.ceil(p), x2: Math.ceil(t), y1: Math.ceil(i), y2: Math.ceil(s) });
    });
  }, r.prototype.updateSizes = function() {
    var e = this, n = e.config, a = e.legend ? e.getLegendHeight() : 0, c = e.legend ? e.getLegendWidth() : 0, p = e.isLegendRight || e.isLegendInset ? 0 : a, t = e.hasArcType(), i = n.axis_rotated || t ? 0 : e.getHorizontalAxisHeight("x"), s = n.axis_rotated || t ? 0 : e.getHorizontalAxisHeight("x", true), o = n.subchart_show && !t ? n.subchart_size_height + s : 0;
    e.currentWidth = e.getCurrentWidth(), e.currentHeight = e.getCurrentHeight(), e.margin = n.axis_rotated ? { top: e.getHorizontalAxisHeight("y2") + e.getCurrentPaddingTop(), right: t ? 0 : e.getCurrentPaddingRight(), bottom: e.getHorizontalAxisHeight("y") + p + e.getCurrentPaddingBottom(), left: o + (t ? 0 : e.getCurrentPaddingLeft()) } : { top: 4 + e.getCurrentPaddingTop(), right: t ? 0 : e.getCurrentPaddingRight(), bottom: i + o + p + e.getCurrentPaddingBottom(), left: t ? 0 : e.getCurrentPaddingLeft() }, e.margin2 = n.axis_rotated ? { top: e.margin.top, right: NaN, bottom: 20 + p, left: e.rotated_padding_left } : { top: e.currentHeight - o - p, right: NaN, bottom: s + p, left: e.margin.left }, e.margin3 = { top: 0, right: NaN, bottom: 0, left: 0 }, e.updateSizeForLegend && e.updateSizeForLegend(a, c), e.width = e.currentWidth - e.margin.left - e.margin.right, e.height = e.currentHeight - e.margin.top - e.margin.bottom, e.width < 0 && (e.width = 0), e.height < 0 && (e.height = 0), e.width2 = n.axis_rotated ? e.margin.left - e.rotated_padding_left - e.rotated_padding_right : e.width, e.height2 = n.axis_rotated ? e.height : e.currentHeight - e.margin2.top - e.margin2.bottom, e.width2 < 0 && (e.width2 = 0), e.height2 < 0 && (e.height2 = 0), e.arcWidth = e.width - (e.isLegendRight ? c + 10 : 0), e.arcHeight = e.height - (e.isLegendRight ? 0 : 10), e.hasType("gauge") && !n.gauge_fullCircle && (e.arcHeight += e.height - e.getGaugeLabelHeight()), e.updateRadius && e.updateRadius(), e.isLegendRight && t && (e.margin3.left = e.arcWidth / 2 + 1.1 * e.radiusExpanded);
  }, r.prototype.updateTargets = function(e) {
    var n = this, a = n.config;
    n.updateTargetsForText(e), n.updateTargetsForBar(e), n.updateTargetsForLine(e), n.hasArcType() && n.updateTargetsForArc && n.updateTargetsForArc(e), a.subchart_show && n.updateTargetsForSubchart && n.updateTargetsForSubchart(e), n.showTargets();
  }, r.prototype.showTargets = function() {
    var e = this;
    e.svg.selectAll("." + D.target).filter(function(n) {
      return e.isTargetToShow(n.id);
    }).transition().duration(e.config.transition_duration).style("opacity", 1);
  }, r.prototype.redraw = function(e, n) {
    var a, c, p, t, i, s, o, l, u, m, f, _, w, S, k, x = this, M = x.main, I = x.d3, F = x.config, B = x.getShapeIndices(x.isAreaType), Z = x.getShapeIndices(x.isBarType), J = x.getShapeIndices(x.isLineType), X = x.hasArcType(), it = x.filterTargetsToShow(x.data.targets), st = x.xv.bind(x), dt = q(e = e || {}, "withY", true), wt = q(e, "withSubchart", true), et = q(e, "withTransition", true), Pt = q(e, "withTransform", false), ee = q(e, "withUpdateXDomain", false), vt = q(e, "withUpdateOrgXDomain", false), Gt = q(e, "withTrimXDomain", true), Vt = q(e, "withUpdateXAxis", ee), pt = q(e, "withLegend", false), Ht = q(e, "withEventRect", true), Oe = q(e, "withDimension", true), ve = q(e, "withTransitionForExit", et), Nt = q(e, "withTransitionForAxis", et), ae = et ? F.transition_duration : 0, ye = ve ? ae : 0, ke = Nt ? ae : 0;
    if (n = n || x.axis.generateTransitions(ke), pt && F.legend_show ? x.updateLegend(x.mapToIds(x.data.targets), e, n) : Oe && x.updateDimension(true), x.isCategorized() && it.length === 0 && x.x.domain([0, x.axes.x.selectAll(".tick").size()]), it.length ? (x.updateXDomain(it, ee, vt, Gt), F.axis_x_tick_values || (m = x.axis.updateXAxisTickValues(it))) : (x.xAxis.tickValues([]), x.subXAxis.tickValues([])), F.zoom_rescale && !e.flow && (w = x.x.orgDomain()), x.y.domain(x.getYDomain(it, "y", w)), x.y2.domain(x.getYDomain(it, "y2", w)), !F.axis_y_tick_values && F.axis_y_tick_count && x.yAxis.tickValues(x.axis.generateTickValues(x.y.domain(), F.axis_y_tick_count)), !F.axis_y2_tick_values && F.axis_y2_tick_count && x.y2Axis.tickValues(x.axis.generateTickValues(x.y2.domain(), F.axis_y2_tick_count)), x.axis.redraw(ke, X), x.axis.updateLabels(et), (ee || Vt) && it.length) if (F.axis_x_tick_culling && m) {
      for (f = 1; f < m.length; f++) if (m.length / f < F.axis_x_tick_culling_max) {
        _ = f;
        break;
      }
      x.svg.selectAll("." + D.axisX + " .tick text").each(function(le) {
        var Pe = m.indexOf(le);
        0 <= Pe && I.select(this).style("display", Pe % _ ? "none" : "block");
      });
    } else x.svg.selectAll("." + D.axisX + " .tick text").style("display", "block");
    a = x.generateDrawArea ? x.generateDrawArea(B, false) : void 0, c = x.generateDrawBar ? x.generateDrawBar(Z) : void 0, p = x.generateDrawLine ? x.generateDrawLine(J, false) : void 0, t = x.generateXYForText(B, Z, J, true), i = x.generateXYForText(B, Z, J, false), x.updateCircleY(), S = (x.config.axis_rotated ? x.circleY : x.circleX).bind(x), k = (x.config.axis_rotated ? x.circleX : x.circleY).bind(x), dt && (x.subY.domain(x.getYDomain(it, "y")), x.subY2.domain(x.getYDomain(it, "y2"))), x.updateXgridFocus(), M.select("text." + D.text + "." + D.empty).attr("x", x.width / 2).attr("y", x.height / 2).text(F.data_empty_label_text).transition().style("opacity", it.length ? 0 : 1), Ht && x.redrawEventRect(), x.updateGrid(ae), x.updateStanfordElements(ae), x.updateRegion(ae), x.updateBar(ye), x.updateLine(ye), x.updateArea(ye), x.updateCircle(S, k), x.hasDataLabel() && x.updateText(t, i, ye), x.redrawTitle && x.redrawTitle(), x.redrawArc && x.redrawArc(ae, ye, Pt), F.subchart_show && x.redrawSubchart && x.redrawSubchart(wt, n, ae, ye, B, Z, J), x.isStanfordGraphType() && x.drawColorScale(), M.selectAll("." + D.selectedCircles).filter(x.isBarType.bind(x)).selectAll("circle").remove(), e.flow && (l = x.generateFlow({ targets: it, flow: e.flow, duration: e.flow.duration, drawBar: c, drawLine: p, drawArea: a, cx: S, cy: k, xv: st, xForText: t, yForText: i })), ae && x.isTabVisible() ? (u = I.transition().duration(ae), s = [], [x.redrawBar(c, true, u), x.redrawLine(p, true, u), x.redrawArea(a, true, u), x.redrawCircle(S, k, true, u), x.redrawText(t, i, e.flow, true, u), x.redrawRegion(true, u), x.redrawGrid(true, u)].forEach(function(le) {
      le.forEach(function(Pe) {
        s.push(Pe);
      });
    }), o = x.generateWait(), s.forEach(function(le) {
      o.add(le);
    }), o(function() {
      l && l(), F.onrendered && F.onrendered.call(x);
    })) : (x.redrawBar(c), x.redrawLine(p), x.redrawArea(a), x.redrawCircle(S, k), x.redrawText(t, i, e.flow), x.redrawRegion(), x.redrawGrid(), l && l(), F.onrendered && F.onrendered.call(x)), x.mapToIds(x.data.targets).forEach(function(le) {
      x.withoutFadeIn[le] = true;
    });
  }, r.prototype.updateAndRedraw = function(e) {
    var n, a = this, c = a.config;
    (e = e || {}).withTransition = q(e, "withTransition", true), e.withTransform = q(e, "withTransform", false), e.withLegend = q(e, "withLegend", false), e.withUpdateXDomain = q(e, "withUpdateXDomain", true), e.withUpdateOrgXDomain = q(e, "withUpdateOrgXDomain", true), e.withTransitionForExit = false, e.withTransitionForTransform = q(e, "withTransitionForTransform", e.withTransition), a.updateSizes(), e.withLegend && c.legend_show || (n = a.axis.generateTransitions(e.withTransitionForAxis ? c.transition_duration : 0), a.updateScales(), a.updateSvgSize(), a.transformAll(e.withTransitionForTransform, n)), a.redraw(e, n);
  }, r.prototype.redrawWithoutRescale = function() {
    this.redraw({ withY: false, withSubchart: false, withEventRect: false, withTransitionForAxis: false });
  }, r.prototype.isTimeSeries = function() {
    return this.config.axis_x_type === "timeseries";
  }, r.prototype.isCategorized = function() {
    return 0 <= this.config.axis_x_type.indexOf("categor");
  }, r.prototype.isCustomX = function() {
    var e = this.config;
    return !this.isTimeSeries() && (e.data_x || bt(e.data_xs));
  }, r.prototype.isTimeSeriesY = function() {
    return this.config.axis_y_type === "timeseries";
  }, r.prototype.getTranslate = function(e) {
    var n, a, c = this, p = c.config;
    return e === "main" ? (n = ce(c.margin.left), a = ce(c.margin.top)) : e === "context" ? (n = ce(c.margin2.left), a = ce(c.margin2.top)) : e === "legend" ? (n = c.margin3.left, a = c.margin3.top) : e === "x" ? (n = 0, a = p.axis_rotated ? 0 : c.height) : e === "y" ? (n = 0, a = p.axis_rotated ? c.height : 0) : e === "y2" ? (n = p.axis_rotated ? 0 : c.width, a = p.axis_rotated ? 1 : 0) : e === "subx" ? (n = 0, a = p.axis_rotated ? 0 : c.height2) : e === "arc" && (n = c.arcWidth / 2, a = c.arcHeight / 2 - (c.hasType("gauge") ? 6 : 0)), "translate(" + n + "," + a + ")";
  }, r.prototype.initialOpacity = function(e) {
    return e.value !== null && this.withoutFadeIn[e.id] ? 1 : 0;
  }, r.prototype.initialOpacityForCircle = function(e) {
    return e.value !== null && this.withoutFadeIn[e.id] ? this.opacityForCircle(e) : 0;
  }, r.prototype.opacityForCircle = function(e) {
    var n = (de(this.config.point_show) ? this.config.point_show(e) : this.config.point_show) || this.isStanfordType(e) ? 1 : 0;
    return Et(e.value) ? this.isScatterType(e) ? 0.5 : n : 0;
  }, r.prototype.opacityForText = function() {
    return this.hasDataLabel() ? 1 : 0;
  }, r.prototype.xx = function(e) {
    return e ? this.x(e.x) : null;
  }, r.prototype.xvCustom = function(e, n) {
    var a = this, c = n ? e[n] : e.value;
    return a.isTimeSeries() ? c = a.parseDate(e.value) : a.isCategorized() && typeof e.value == "string" && (c = a.config.axis_x_categories.indexOf(e.value)), Math.ceil(a.x(c));
  }, r.prototype.yvCustom = function(e, n) {
    var a = e.axis && e.axis === "y2" ? this.y2 : this.y, c = n ? e[n] : e.value;
    return Math.ceil(a(c));
  }, r.prototype.xv = function(e) {
    var n = this, a = e.value;
    return n.isTimeSeries() ? a = n.parseDate(e.value) : n.isCategorized() && typeof e.value == "string" && (a = n.config.axis_x_categories.indexOf(e.value)), Math.ceil(n.x(a));
  }, r.prototype.yv = function(e) {
    var n = e.axis && e.axis === "y2" ? this.y2 : this.y;
    return Math.ceil(n(e.value));
  }, r.prototype.subxx = function(e) {
    return e ? this.subX(e.x) : null;
  }, r.prototype.transformMain = function(e, n) {
    var a, c, p, t = this;
    n && n.axisX ? a = n.axisX : (a = t.main.select("." + D.axisX), e && (a = a.transition())), n && n.axisY ? c = n.axisY : (c = t.main.select("." + D.axisY), e && (c = c.transition())), n && n.axisY2 ? p = n.axisY2 : (p = t.main.select("." + D.axisY2), e && (p = p.transition())), (e ? t.main.transition() : t.main).attr("transform", t.getTranslate("main")), a.attr("transform", t.getTranslate("x")), c.attr("transform", t.getTranslate("y")), p.attr("transform", t.getTranslate("y2")), t.main.select("." + D.chartArcs).attr("transform", t.getTranslate("arc"));
  }, r.prototype.transformAll = function(e, n) {
    var a = this;
    a.transformMain(e, n), a.config.subchart_show && a.transformContext(e, n), a.legend && a.transformLegend(e);
  }, r.prototype.updateSvgSize = function() {
    var e = this, n = e.svg.select("." + D.brush + " .overlay");
    e.svg.attr("width", e.currentWidth).attr("height", e.currentHeight), e.svg.selectAll(["#" + e.clipId, "#" + e.clipIdForGrid]).select("rect").attr("width", e.width).attr("height", e.height), e.svg.select("#" + e.clipIdForXAxis).select("rect").attr("x", e.getXAxisClipX.bind(e)).attr("y", e.getXAxisClipY.bind(e)).attr("width", e.getXAxisClipWidth.bind(e)).attr("height", e.getXAxisClipHeight.bind(e)), e.svg.select("#" + e.clipIdForYAxis).select("rect").attr("x", e.getYAxisClipX.bind(e)).attr("y", e.getYAxisClipY.bind(e)).attr("width", e.getYAxisClipWidth.bind(e)).attr("height", e.getYAxisClipHeight.bind(e)), e.svg.select("#" + e.clipIdForSubchart).select("rect").attr("width", e.width).attr("height", n.size() && n.attr("height") || 0), e.selectChart.style("max-height", e.currentHeight + "px");
  }, r.prototype.updateDimension = function(e) {
    var n = this;
    e || (n.config.axis_rotated ? (n.axes.x.call(n.xAxis), n.axes.subx.call(n.subXAxis)) : (n.axes.y.call(n.yAxis), n.axes.y2.call(n.y2Axis))), n.updateSizes(), n.updateScales(), n.updateSvgSize(), n.transformAll(false);
  }, r.prototype.observeInserted = function(e) {
    var n, a = this;
    typeof MutationObserver < "u" ? (n = new MutationObserver(function(c) {
      c.forEach(function(p) {
        p.type === "childList" && p.previousSibling && (n.disconnect(), a.intervalForObserveInserted = window.setInterval(function() {
          e.node().parentNode && (window.clearInterval(a.intervalForObserveInserted), a.updateDimension(), a.brush && a.brush.update(), a.config.oninit.call(a), a.redraw({ withTransform: true, withUpdateXDomain: true, withUpdateOrgXDomain: true, withTransition: false, withTransitionForTransform: false, withLegend: true }), e.transition().style("opacity", 1));
        }, 10));
      });
    })).observe(e.node(), { attributes: true, childList: true, characterData: true }) : window.console.error("MutationObserver not defined.");
  }, r.prototype.bindResize = function() {
    var e = this, n = e.config;
    e.resizeFunction = e.generateResize(), e.resizeFunction.add(function() {
      n.onresize.call(e);
    }), n.resize_auto && e.resizeFunction.add(function() {
      e.resizeTimeout !== void 0 && window.clearTimeout(e.resizeTimeout), e.resizeTimeout = window.setTimeout(function() {
        delete e.resizeTimeout, e.updateAndRedraw({ withUpdateXDomain: false, withUpdateOrgXDomain: false, withTransition: false, withTransitionForTransform: false, withLegend: true }), e.brush && e.brush.update();
      }, 100);
    }), e.resizeFunction.add(function() {
      n.onresized.call(e);
    }), e.resizeIfElementDisplayed = function() {
      e.api != null && e.api.element.offsetParent && e.resizeFunction();
    }, window.addEventListener("resize", e.resizeIfElementDisplayed, false);
  }, r.prototype.bindWindowFocus = function() {
    var e = this;
    this.windowFocusHandler || (this.windowFocusHandler = function() {
      e.redraw();
    }, window.addEventListener("focus", this.windowFocusHandler));
  }, r.prototype.unbindWindowFocus = function() {
    window.removeEventListener("focus", this.windowFocusHandler), delete this.windowFocusHandler;
  }, r.prototype.generateResize = function() {
    var e = [];
    function n() {
      e.forEach(function(a) {
        a();
      });
    }
    return n.add = function(a) {
      e.push(a);
    }, n.remove = function(a) {
      for (var c = 0; c < e.length; c++) if (e[c] === a) {
        e.splice(c, 1);
        break;
      }
    }, n;
  }, r.prototype.endall = function(e, n) {
    var a = 0;
    e.each(function() {
      ++a;
    }).on("end", function() {
      --a || n.apply(this, arguments);
    });
  }, r.prototype.generateWait = function() {
    function e(c) {
      var p = setInterval(function() {
        var t;
        n.isTabVisible() && (t = 0, a.forEach(function(i) {
          if (i.empty()) t += 1;
          else try {
            i.transition();
          } catch {
            t += 1;
          }
        }), t === a.length && (clearInterval(p), c && c()));
      }, 50);
    }
    var n = this, a = [];
    return e.add = function(c) {
      a.push(c);
    }, e;
  }, r.prototype.parseDate = function(e) {
    var n;
    return e instanceof Date ? n = e : typeof e == "string" ? n = this.dataTimeParse(e) : typeof e != "object" && (typeof e != "number" || isNaN(e)) || (n = /* @__PURE__ */ new Date(+e)), n && !isNaN(+n) || window.console.error("Failed to parse x '" + e + "' to Date object"), n;
  }, r.prototype.isTabVisible = function() {
    return !document.hidden;
  }, r.prototype.getPathBox = Le, r.prototype.CLASS = D, "SVGPathSeg" in window || (window.SVGPathSeg = function(e, n, a) {
    this.pathSegType = e, this.pathSegTypeAsLetter = n, this._owningPathSegList = a;
  }, window.SVGPathSeg.prototype.classname = "SVGPathSeg", window.SVGPathSeg.PATHSEG_UNKNOWN = 0, window.SVGPathSeg.PATHSEG_CLOSEPATH = 1, window.SVGPathSeg.PATHSEG_MOVETO_ABS = 2, window.SVGPathSeg.PATHSEG_MOVETO_REL = 3, window.SVGPathSeg.PATHSEG_LINETO_ABS = 4, window.SVGPathSeg.PATHSEG_LINETO_REL = 5, window.SVGPathSeg.PATHSEG_CURVETO_CUBIC_ABS = 6, window.SVGPathSeg.PATHSEG_CURVETO_CUBIC_REL = 7, window.SVGPathSeg.PATHSEG_CURVETO_QUADRATIC_ABS = 8, window.SVGPathSeg.PATHSEG_CURVETO_QUADRATIC_REL = 9, window.SVGPathSeg.PATHSEG_ARC_ABS = 10, window.SVGPathSeg.PATHSEG_ARC_REL = 11, window.SVGPathSeg.PATHSEG_LINETO_HORIZONTAL_ABS = 12, window.SVGPathSeg.PATHSEG_LINETO_HORIZONTAL_REL = 13, window.SVGPathSeg.PATHSEG_LINETO_VERTICAL_ABS = 14, window.SVGPathSeg.PATHSEG_LINETO_VERTICAL_REL = 15, window.SVGPathSeg.PATHSEG_CURVETO_CUBIC_SMOOTH_ABS = 16, window.SVGPathSeg.PATHSEG_CURVETO_CUBIC_SMOOTH_REL = 17, window.SVGPathSeg.PATHSEG_CURVETO_QUADRATIC_SMOOTH_ABS = 18, window.SVGPathSeg.PATHSEG_CURVETO_QUADRATIC_SMOOTH_REL = 19, window.SVGPathSeg.prototype._segmentChanged = function() {
    this._owningPathSegList && this._owningPathSegList.segmentChanged(this);
  }, window.SVGPathSegClosePath = function(e) {
    window.SVGPathSeg.call(this, window.SVGPathSeg.PATHSEG_CLOSEPATH, "z", e);
  }, window.SVGPathSegClosePath.prototype = Object.create(window.SVGPathSeg.prototype), window.SVGPathSegClosePath.prototype.toString = function() {
    return "[object SVGPathSegClosePath]";
  }, window.SVGPathSegClosePath.prototype._asPathString = function() {
    return this.pathSegTypeAsLetter;
  }, window.SVGPathSegClosePath.prototype.clone = function() {
    return new window.SVGPathSegClosePath(void 0);
  }, window.SVGPathSegMovetoAbs = function(e, n, a) {
    window.SVGPathSeg.call(this, window.SVGPathSeg.PATHSEG_MOVETO_ABS, "M", e), this._x = n, this._y = a;
  }, window.SVGPathSegMovetoAbs.prototype = Object.create(window.SVGPathSeg.prototype), window.SVGPathSegMovetoAbs.prototype.toString = function() {
    return "[object SVGPathSegMovetoAbs]";
  }, window.SVGPathSegMovetoAbs.prototype._asPathString = function() {
    return this.pathSegTypeAsLetter + " " + this._x + " " + this._y;
  }, window.SVGPathSegMovetoAbs.prototype.clone = function() {
    return new window.SVGPathSegMovetoAbs(void 0, this._x, this._y);
  }, Object.defineProperty(window.SVGPathSegMovetoAbs.prototype, "x", { get: function() {
    return this._x;
  }, set: function(e) {
    this._x = e, this._segmentChanged();
  }, enumerable: true }), Object.defineProperty(window.SVGPathSegMovetoAbs.prototype, "y", { get: function() {
    return this._y;
  }, set: function(e) {
    this._y = e, this._segmentChanged();
  }, enumerable: true }), window.SVGPathSegMovetoRel = function(e, n, a) {
    window.SVGPathSeg.call(this, window.SVGPathSeg.PATHSEG_MOVETO_REL, "m", e), this._x = n, this._y = a;
  }, window.SVGPathSegMovetoRel.prototype = Object.create(window.SVGPathSeg.prototype), window.SVGPathSegMovetoRel.prototype.toString = function() {
    return "[object SVGPathSegMovetoRel]";
  }, window.SVGPathSegMovetoRel.prototype._asPathString = function() {
    return this.pathSegTypeAsLetter + " " + this._x + " " + this._y;
  }, window.SVGPathSegMovetoRel.prototype.clone = function() {
    return new window.SVGPathSegMovetoRel(void 0, this._x, this._y);
  }, Object.defineProperty(window.SVGPathSegMovetoRel.prototype, "x", { get: function() {
    return this._x;
  }, set: function(e) {
    this._x = e, this._segmentChanged();
  }, enumerable: true }), Object.defineProperty(window.SVGPathSegMovetoRel.prototype, "y", { get: function() {
    return this._y;
  }, set: function(e) {
    this._y = e, this._segmentChanged();
  }, enumerable: true }), window.SVGPathSegLinetoAbs = function(e, n, a) {
    window.SVGPathSeg.call(this, window.SVGPathSeg.PATHSEG_LINETO_ABS, "L", e), this._x = n, this._y = a;
  }, window.SVGPathSegLinetoAbs.prototype = Object.create(window.SVGPathSeg.prototype), window.SVGPathSegLinetoAbs.prototype.toString = function() {
    return "[object SVGPathSegLinetoAbs]";
  }, window.SVGPathSegLinetoAbs.prototype._asPathString = function() {
    return this.pathSegTypeAsLetter + " " + this._x + " " + this._y;
  }, window.SVGPathSegLinetoAbs.prototype.clone = function() {
    return new window.SVGPathSegLinetoAbs(void 0, this._x, this._y);
  }, Object.defineProperty(window.SVGPathSegLinetoAbs.prototype, "x", { get: function() {
    return this._x;
  }, set: function(e) {
    this._x = e, this._segmentChanged();
  }, enumerable: true }), Object.defineProperty(window.SVGPathSegLinetoAbs.prototype, "y", { get: function() {
    return this._y;
  }, set: function(e) {
    this._y = e, this._segmentChanged();
  }, enumerable: true }), window.SVGPathSegLinetoRel = function(e, n, a) {
    window.SVGPathSeg.call(this, window.SVGPathSeg.PATHSEG_LINETO_REL, "l", e), this._x = n, this._y = a;
  }, window.SVGPathSegLinetoRel.prototype = Object.create(window.SVGPathSeg.prototype), window.SVGPathSegLinetoRel.prototype.toString = function() {
    return "[object SVGPathSegLinetoRel]";
  }, window.SVGPathSegLinetoRel.prototype._asPathString = function() {
    return this.pathSegTypeAsLetter + " " + this._x + " " + this._y;
  }, window.SVGPathSegLinetoRel.prototype.clone = function() {
    return new window.SVGPathSegLinetoRel(void 0, this._x, this._y);
  }, Object.defineProperty(window.SVGPathSegLinetoRel.prototype, "x", { get: function() {
    return this._x;
  }, set: function(e) {
    this._x = e, this._segmentChanged();
  }, enumerable: true }), Object.defineProperty(window.SVGPathSegLinetoRel.prototype, "y", { get: function() {
    return this._y;
  }, set: function(e) {
    this._y = e, this._segmentChanged();
  }, enumerable: true }), window.SVGPathSegCurvetoCubicAbs = function(e, n, a, c, p, t, i) {
    window.SVGPathSeg.call(this, window.SVGPathSeg.PATHSEG_CURVETO_CUBIC_ABS, "C", e), this._x = n, this._y = a, this._x1 = c, this._y1 = p, this._x2 = t, this._y2 = i;
  }, window.SVGPathSegCurvetoCubicAbs.prototype = Object.create(window.SVGPathSeg.prototype), window.SVGPathSegCurvetoCubicAbs.prototype.toString = function() {
    return "[object SVGPathSegCurvetoCubicAbs]";
  }, window.SVGPathSegCurvetoCubicAbs.prototype._asPathString = function() {
    return this.pathSegTypeAsLetter + " " + this._x1 + " " + this._y1 + " " + this._x2 + " " + this._y2 + " " + this._x + " " + this._y;
  }, window.SVGPathSegCurvetoCubicAbs.prototype.clone = function() {
    return new window.SVGPathSegCurvetoCubicAbs(void 0, this._x, this._y, this._x1, this._y1, this._x2, this._y2);
  }, Object.defineProperty(window.SVGPathSegCurvetoCubicAbs.prototype, "x", { get: function() {
    return this._x;
  }, set: function(e) {
    this._x = e, this._segmentChanged();
  }, enumerable: true }), Object.defineProperty(window.SVGPathSegCurvetoCubicAbs.prototype, "y", { get: function() {
    return this._y;
  }, set: function(e) {
    this._y = e, this._segmentChanged();
  }, enumerable: true }), Object.defineProperty(window.SVGPathSegCurvetoCubicAbs.prototype, "x1", { get: function() {
    return this._x1;
  }, set: function(e) {
    this._x1 = e, this._segmentChanged();
  }, enumerable: true }), Object.defineProperty(window.SVGPathSegCurvetoCubicAbs.prototype, "y1", { get: function() {
    return this._y1;
  }, set: function(e) {
    this._y1 = e, this._segmentChanged();
  }, enumerable: true }), Object.defineProperty(window.SVGPathSegCurvetoCubicAbs.prototype, "x2", { get: function() {
    return this._x2;
  }, set: function(e) {
    this._x2 = e, this._segmentChanged();
  }, enumerable: true }), Object.defineProperty(window.SVGPathSegCurvetoCubicAbs.prototype, "y2", { get: function() {
    return this._y2;
  }, set: function(e) {
    this._y2 = e, this._segmentChanged();
  }, enumerable: true }), window.SVGPathSegCurvetoCubicRel = function(e, n, a, c, p, t, i) {
    window.SVGPathSeg.call(this, window.SVGPathSeg.PATHSEG_CURVETO_CUBIC_REL, "c", e), this._x = n, this._y = a, this._x1 = c, this._y1 = p, this._x2 = t, this._y2 = i;
  }, window.SVGPathSegCurvetoCubicRel.prototype = Object.create(window.SVGPathSeg.prototype), window.SVGPathSegCurvetoCubicRel.prototype.toString = function() {
    return "[object SVGPathSegCurvetoCubicRel]";
  }, window.SVGPathSegCurvetoCubicRel.prototype._asPathString = function() {
    return this.pathSegTypeAsLetter + " " + this._x1 + " " + this._y1 + " " + this._x2 + " " + this._y2 + " " + this._x + " " + this._y;
  }, window.SVGPathSegCurvetoCubicRel.prototype.clone = function() {
    return new window.SVGPathSegCurvetoCubicRel(void 0, this._x, this._y, this._x1, this._y1, this._x2, this._y2);
  }, Object.defineProperty(window.SVGPathSegCurvetoCubicRel.prototype, "x", { get: function() {
    return this._x;
  }, set: function(e) {
    this._x = e, this._segmentChanged();
  }, enumerable: true }), Object.defineProperty(window.SVGPathSegCurvetoCubicRel.prototype, "y", { get: function() {
    return this._y;
  }, set: function(e) {
    this._y = e, this._segmentChanged();
  }, enumerable: true }), Object.defineProperty(window.SVGPathSegCurvetoCubicRel.prototype, "x1", { get: function() {
    return this._x1;
  }, set: function(e) {
    this._x1 = e, this._segmentChanged();
  }, enumerable: true }), Object.defineProperty(window.SVGPathSegCurvetoCubicRel.prototype, "y1", { get: function() {
    return this._y1;
  }, set: function(e) {
    this._y1 = e, this._segmentChanged();
  }, enumerable: true }), Object.defineProperty(window.SVGPathSegCurvetoCubicRel.prototype, "x2", { get: function() {
    return this._x2;
  }, set: function(e) {
    this._x2 = e, this._segmentChanged();
  }, enumerable: true }), Object.defineProperty(window.SVGPathSegCurvetoCubicRel.prototype, "y2", { get: function() {
    return this._y2;
  }, set: function(e) {
    this._y2 = e, this._segmentChanged();
  }, enumerable: true }), window.SVGPathSegCurvetoQuadraticAbs = function(e, n, a, c, p) {
    window.SVGPathSeg.call(this, window.SVGPathSeg.PATHSEG_CURVETO_QUADRATIC_ABS, "Q", e), this._x = n, this._y = a, this._x1 = c, this._y1 = p;
  }, window.SVGPathSegCurvetoQuadraticAbs.prototype = Object.create(window.SVGPathSeg.prototype), window.SVGPathSegCurvetoQuadraticAbs.prototype.toString = function() {
    return "[object SVGPathSegCurvetoQuadraticAbs]";
  }, window.SVGPathSegCurvetoQuadraticAbs.prototype._asPathString = function() {
    return this.pathSegTypeAsLetter + " " + this._x1 + " " + this._y1 + " " + this._x + " " + this._y;
  }, window.SVGPathSegCurvetoQuadraticAbs.prototype.clone = function() {
    return new window.SVGPathSegCurvetoQuadraticAbs(void 0, this._x, this._y, this._x1, this._y1);
  }, Object.defineProperty(window.SVGPathSegCurvetoQuadraticAbs.prototype, "x", { get: function() {
    return this._x;
  }, set: function(e) {
    this._x = e, this._segmentChanged();
  }, enumerable: true }), Object.defineProperty(window.SVGPathSegCurvetoQuadraticAbs.prototype, "y", { get: function() {
    return this._y;
  }, set: function(e) {
    this._y = e, this._segmentChanged();
  }, enumerable: true }), Object.defineProperty(window.SVGPathSegCurvetoQuadraticAbs.prototype, "x1", { get: function() {
    return this._x1;
  }, set: function(e) {
    this._x1 = e, this._segmentChanged();
  }, enumerable: true }), Object.defineProperty(window.SVGPathSegCurvetoQuadraticAbs.prototype, "y1", { get: function() {
    return this._y1;
  }, set: function(e) {
    this._y1 = e, this._segmentChanged();
  }, enumerable: true }), window.SVGPathSegCurvetoQuadraticRel = function(e, n, a, c, p) {
    window.SVGPathSeg.call(this, window.SVGPathSeg.PATHSEG_CURVETO_QUADRATIC_REL, "q", e), this._x = n, this._y = a, this._x1 = c, this._y1 = p;
  }, window.SVGPathSegCurvetoQuadraticRel.prototype = Object.create(window.SVGPathSeg.prototype), window.SVGPathSegCurvetoQuadraticRel.prototype.toString = function() {
    return "[object SVGPathSegCurvetoQuadraticRel]";
  }, window.SVGPathSegCurvetoQuadraticRel.prototype._asPathString = function() {
    return this.pathSegTypeAsLetter + " " + this._x1 + " " + this._y1 + " " + this._x + " " + this._y;
  }, window.SVGPathSegCurvetoQuadraticRel.prototype.clone = function() {
    return new window.SVGPathSegCurvetoQuadraticRel(void 0, this._x, this._y, this._x1, this._y1);
  }, Object.defineProperty(window.SVGPathSegCurvetoQuadraticRel.prototype, "x", { get: function() {
    return this._x;
  }, set: function(e) {
    this._x = e, this._segmentChanged();
  }, enumerable: true }), Object.defineProperty(window.SVGPathSegCurvetoQuadraticRel.prototype, "y", { get: function() {
    return this._y;
  }, set: function(e) {
    this._y = e, this._segmentChanged();
  }, enumerable: true }), Object.defineProperty(window.SVGPathSegCurvetoQuadraticRel.prototype, "x1", { get: function() {
    return this._x1;
  }, set: function(e) {
    this._x1 = e, this._segmentChanged();
  }, enumerable: true }), Object.defineProperty(window.SVGPathSegCurvetoQuadraticRel.prototype, "y1", { get: function() {
    return this._y1;
  }, set: function(e) {
    this._y1 = e, this._segmentChanged();
  }, enumerable: true }), window.SVGPathSegArcAbs = function(e, n, a, c, p, t, i, s) {
    window.SVGPathSeg.call(this, window.SVGPathSeg.PATHSEG_ARC_ABS, "A", e), this._x = n, this._y = a, this._r1 = c, this._r2 = p, this._angle = t, this._largeArcFlag = i, this._sweepFlag = s;
  }, window.SVGPathSegArcAbs.prototype = Object.create(window.SVGPathSeg.prototype), window.SVGPathSegArcAbs.prototype.toString = function() {
    return "[object SVGPathSegArcAbs]";
  }, window.SVGPathSegArcAbs.prototype._asPathString = function() {
    return this.pathSegTypeAsLetter + " " + this._r1 + " " + this._r2 + " " + this._angle + " " + (this._largeArcFlag ? "1" : "0") + " " + (this._sweepFlag ? "1" : "0") + " " + this._x + " " + this._y;
  }, window.SVGPathSegArcAbs.prototype.clone = function() {
    return new window.SVGPathSegArcAbs(void 0, this._x, this._y, this._r1, this._r2, this._angle, this._largeArcFlag, this._sweepFlag);
  }, Object.defineProperty(window.SVGPathSegArcAbs.prototype, "x", { get: function() {
    return this._x;
  }, set: function(e) {
    this._x = e, this._segmentChanged();
  }, enumerable: true }), Object.defineProperty(window.SVGPathSegArcAbs.prototype, "y", { get: function() {
    return this._y;
  }, set: function(e) {
    this._y = e, this._segmentChanged();
  }, enumerable: true }), Object.defineProperty(window.SVGPathSegArcAbs.prototype, "r1", { get: function() {
    return this._r1;
  }, set: function(e) {
    this._r1 = e, this._segmentChanged();
  }, enumerable: true }), Object.defineProperty(window.SVGPathSegArcAbs.prototype, "r2", { get: function() {
    return this._r2;
  }, set: function(e) {
    this._r2 = e, this._segmentChanged();
  }, enumerable: true }), Object.defineProperty(window.SVGPathSegArcAbs.prototype, "angle", { get: function() {
    return this._angle;
  }, set: function(e) {
    this._angle = e, this._segmentChanged();
  }, enumerable: true }), Object.defineProperty(window.SVGPathSegArcAbs.prototype, "largeArcFlag", { get: function() {
    return this._largeArcFlag;
  }, set: function(e) {
    this._largeArcFlag = e, this._segmentChanged();
  }, enumerable: true }), Object.defineProperty(window.SVGPathSegArcAbs.prototype, "sweepFlag", { get: function() {
    return this._sweepFlag;
  }, set: function(e) {
    this._sweepFlag = e, this._segmentChanged();
  }, enumerable: true }), window.SVGPathSegArcRel = function(e, n, a, c, p, t, i, s) {
    window.SVGPathSeg.call(this, window.SVGPathSeg.PATHSEG_ARC_REL, "a", e), this._x = n, this._y = a, this._r1 = c, this._r2 = p, this._angle = t, this._largeArcFlag = i, this._sweepFlag = s;
  }, window.SVGPathSegArcRel.prototype = Object.create(window.SVGPathSeg.prototype), window.SVGPathSegArcRel.prototype.toString = function() {
    return "[object SVGPathSegArcRel]";
  }, window.SVGPathSegArcRel.prototype._asPathString = function() {
    return this.pathSegTypeAsLetter + " " + this._r1 + " " + this._r2 + " " + this._angle + " " + (this._largeArcFlag ? "1" : "0") + " " + (this._sweepFlag ? "1" : "0") + " " + this._x + " " + this._y;
  }, window.SVGPathSegArcRel.prototype.clone = function() {
    return new window.SVGPathSegArcRel(void 0, this._x, this._y, this._r1, this._r2, this._angle, this._largeArcFlag, this._sweepFlag);
  }, Object.defineProperty(window.SVGPathSegArcRel.prototype, "x", { get: function() {
    return this._x;
  }, set: function(e) {
    this._x = e, this._segmentChanged();
  }, enumerable: true }), Object.defineProperty(window.SVGPathSegArcRel.prototype, "y", { get: function() {
    return this._y;
  }, set: function(e) {
    this._y = e, this._segmentChanged();
  }, enumerable: true }), Object.defineProperty(window.SVGPathSegArcRel.prototype, "r1", { get: function() {
    return this._r1;
  }, set: function(e) {
    this._r1 = e, this._segmentChanged();
  }, enumerable: true }), Object.defineProperty(window.SVGPathSegArcRel.prototype, "r2", { get: function() {
    return this._r2;
  }, set: function(e) {
    this._r2 = e, this._segmentChanged();
  }, enumerable: true }), Object.defineProperty(window.SVGPathSegArcRel.prototype, "angle", { get: function() {
    return this._angle;
  }, set: function(e) {
    this._angle = e, this._segmentChanged();
  }, enumerable: true }), Object.defineProperty(window.SVGPathSegArcRel.prototype, "largeArcFlag", { get: function() {
    return this._largeArcFlag;
  }, set: function(e) {
    this._largeArcFlag = e, this._segmentChanged();
  }, enumerable: true }), Object.defineProperty(window.SVGPathSegArcRel.prototype, "sweepFlag", { get: function() {
    return this._sweepFlag;
  }, set: function(e) {
    this._sweepFlag = e, this._segmentChanged();
  }, enumerable: true }), window.SVGPathSegLinetoHorizontalAbs = function(e, n) {
    window.SVGPathSeg.call(this, window.SVGPathSeg.PATHSEG_LINETO_HORIZONTAL_ABS, "H", e), this._x = n;
  }, window.SVGPathSegLinetoHorizontalAbs.prototype = Object.create(window.SVGPathSeg.prototype), window.SVGPathSegLinetoHorizontalAbs.prototype.toString = function() {
    return "[object SVGPathSegLinetoHorizontalAbs]";
  }, window.SVGPathSegLinetoHorizontalAbs.prototype._asPathString = function() {
    return this.pathSegTypeAsLetter + " " + this._x;
  }, window.SVGPathSegLinetoHorizontalAbs.prototype.clone = function() {
    return new window.SVGPathSegLinetoHorizontalAbs(void 0, this._x);
  }, Object.defineProperty(window.SVGPathSegLinetoHorizontalAbs.prototype, "x", { get: function() {
    return this._x;
  }, set: function(e) {
    this._x = e, this._segmentChanged();
  }, enumerable: true }), window.SVGPathSegLinetoHorizontalRel = function(e, n) {
    window.SVGPathSeg.call(this, window.SVGPathSeg.PATHSEG_LINETO_HORIZONTAL_REL, "h", e), this._x = n;
  }, window.SVGPathSegLinetoHorizontalRel.prototype = Object.create(window.SVGPathSeg.prototype), window.SVGPathSegLinetoHorizontalRel.prototype.toString = function() {
    return "[object SVGPathSegLinetoHorizontalRel]";
  }, window.SVGPathSegLinetoHorizontalRel.prototype._asPathString = function() {
    return this.pathSegTypeAsLetter + " " + this._x;
  }, window.SVGPathSegLinetoHorizontalRel.prototype.clone = function() {
    return new window.SVGPathSegLinetoHorizontalRel(void 0, this._x);
  }, Object.defineProperty(window.SVGPathSegLinetoHorizontalRel.prototype, "x", { get: function() {
    return this._x;
  }, set: function(e) {
    this._x = e, this._segmentChanged();
  }, enumerable: true }), window.SVGPathSegLinetoVerticalAbs = function(e, n) {
    window.SVGPathSeg.call(this, window.SVGPathSeg.PATHSEG_LINETO_VERTICAL_ABS, "V", e), this._y = n;
  }, window.SVGPathSegLinetoVerticalAbs.prototype = Object.create(window.SVGPathSeg.prototype), window.SVGPathSegLinetoVerticalAbs.prototype.toString = function() {
    return "[object SVGPathSegLinetoVerticalAbs]";
  }, window.SVGPathSegLinetoVerticalAbs.prototype._asPathString = function() {
    return this.pathSegTypeAsLetter + " " + this._y;
  }, window.SVGPathSegLinetoVerticalAbs.prototype.clone = function() {
    return new window.SVGPathSegLinetoVerticalAbs(void 0, this._y);
  }, Object.defineProperty(window.SVGPathSegLinetoVerticalAbs.prototype, "y", { get: function() {
    return this._y;
  }, set: function(e) {
    this._y = e, this._segmentChanged();
  }, enumerable: true }), window.SVGPathSegLinetoVerticalRel = function(e, n) {
    window.SVGPathSeg.call(this, window.SVGPathSeg.PATHSEG_LINETO_VERTICAL_REL, "v", e), this._y = n;
  }, window.SVGPathSegLinetoVerticalRel.prototype = Object.create(window.SVGPathSeg.prototype), window.SVGPathSegLinetoVerticalRel.prototype.toString = function() {
    return "[object SVGPathSegLinetoVerticalRel]";
  }, window.SVGPathSegLinetoVerticalRel.prototype._asPathString = function() {
    return this.pathSegTypeAsLetter + " " + this._y;
  }, window.SVGPathSegLinetoVerticalRel.prototype.clone = function() {
    return new window.SVGPathSegLinetoVerticalRel(void 0, this._y);
  }, Object.defineProperty(window.SVGPathSegLinetoVerticalRel.prototype, "y", { get: function() {
    return this._y;
  }, set: function(e) {
    this._y = e, this._segmentChanged();
  }, enumerable: true }), window.SVGPathSegCurvetoCubicSmoothAbs = function(e, n, a, c, p) {
    window.SVGPathSeg.call(this, window.SVGPathSeg.PATHSEG_CURVETO_CUBIC_SMOOTH_ABS, "S", e), this._x = n, this._y = a, this._x2 = c, this._y2 = p;
  }, window.SVGPathSegCurvetoCubicSmoothAbs.prototype = Object.create(window.SVGPathSeg.prototype), window.SVGPathSegCurvetoCubicSmoothAbs.prototype.toString = function() {
    return "[object SVGPathSegCurvetoCubicSmoothAbs]";
  }, window.SVGPathSegCurvetoCubicSmoothAbs.prototype._asPathString = function() {
    return this.pathSegTypeAsLetter + " " + this._x2 + " " + this._y2 + " " + this._x + " " + this._y;
  }, window.SVGPathSegCurvetoCubicSmoothAbs.prototype.clone = function() {
    return new window.SVGPathSegCurvetoCubicSmoothAbs(void 0, this._x, this._y, this._x2, this._y2);
  }, Object.defineProperty(window.SVGPathSegCurvetoCubicSmoothAbs.prototype, "x", { get: function() {
    return this._x;
  }, set: function(e) {
    this._x = e, this._segmentChanged();
  }, enumerable: true }), Object.defineProperty(window.SVGPathSegCurvetoCubicSmoothAbs.prototype, "y", { get: function() {
    return this._y;
  }, set: function(e) {
    this._y = e, this._segmentChanged();
  }, enumerable: true }), Object.defineProperty(window.SVGPathSegCurvetoCubicSmoothAbs.prototype, "x2", { get: function() {
    return this._x2;
  }, set: function(e) {
    this._x2 = e, this._segmentChanged();
  }, enumerable: true }), Object.defineProperty(window.SVGPathSegCurvetoCubicSmoothAbs.prototype, "y2", { get: function() {
    return this._y2;
  }, set: function(e) {
    this._y2 = e, this._segmentChanged();
  }, enumerable: true }), window.SVGPathSegCurvetoCubicSmoothRel = function(e, n, a, c, p) {
    window.SVGPathSeg.call(this, window.SVGPathSeg.PATHSEG_CURVETO_CUBIC_SMOOTH_REL, "s", e), this._x = n, this._y = a, this._x2 = c, this._y2 = p;
  }, window.SVGPathSegCurvetoCubicSmoothRel.prototype = Object.create(window.SVGPathSeg.prototype), window.SVGPathSegCurvetoCubicSmoothRel.prototype.toString = function() {
    return "[object SVGPathSegCurvetoCubicSmoothRel]";
  }, window.SVGPathSegCurvetoCubicSmoothRel.prototype._asPathString = function() {
    return this.pathSegTypeAsLetter + " " + this._x2 + " " + this._y2 + " " + this._x + " " + this._y;
  }, window.SVGPathSegCurvetoCubicSmoothRel.prototype.clone = function() {
    return new window.SVGPathSegCurvetoCubicSmoothRel(void 0, this._x, this._y, this._x2, this._y2);
  }, Object.defineProperty(window.SVGPathSegCurvetoCubicSmoothRel.prototype, "x", { get: function() {
    return this._x;
  }, set: function(e) {
    this._x = e, this._segmentChanged();
  }, enumerable: true }), Object.defineProperty(window.SVGPathSegCurvetoCubicSmoothRel.prototype, "y", { get: function() {
    return this._y;
  }, set: function(e) {
    this._y = e, this._segmentChanged();
  }, enumerable: true }), Object.defineProperty(window.SVGPathSegCurvetoCubicSmoothRel.prototype, "x2", { get: function() {
    return this._x2;
  }, set: function(e) {
    this._x2 = e, this._segmentChanged();
  }, enumerable: true }), Object.defineProperty(window.SVGPathSegCurvetoCubicSmoothRel.prototype, "y2", { get: function() {
    return this._y2;
  }, set: function(e) {
    this._y2 = e, this._segmentChanged();
  }, enumerable: true }), window.SVGPathSegCurvetoQuadraticSmoothAbs = function(e, n, a) {
    window.SVGPathSeg.call(this, window.SVGPathSeg.PATHSEG_CURVETO_QUADRATIC_SMOOTH_ABS, "T", e), this._x = n, this._y = a;
  }, window.SVGPathSegCurvetoQuadraticSmoothAbs.prototype = Object.create(window.SVGPathSeg.prototype), window.SVGPathSegCurvetoQuadraticSmoothAbs.prototype.toString = function() {
    return "[object SVGPathSegCurvetoQuadraticSmoothAbs]";
  }, window.SVGPathSegCurvetoQuadraticSmoothAbs.prototype._asPathString = function() {
    return this.pathSegTypeAsLetter + " " + this._x + " " + this._y;
  }, window.SVGPathSegCurvetoQuadraticSmoothAbs.prototype.clone = function() {
    return new window.SVGPathSegCurvetoQuadraticSmoothAbs(void 0, this._x, this._y);
  }, Object.defineProperty(window.SVGPathSegCurvetoQuadraticSmoothAbs.prototype, "x", { get: function() {
    return this._x;
  }, set: function(e) {
    this._x = e, this._segmentChanged();
  }, enumerable: true }), Object.defineProperty(window.SVGPathSegCurvetoQuadraticSmoothAbs.prototype, "y", { get: function() {
    return this._y;
  }, set: function(e) {
    this._y = e, this._segmentChanged();
  }, enumerable: true }), window.SVGPathSegCurvetoQuadraticSmoothRel = function(e, n, a) {
    window.SVGPathSeg.call(this, window.SVGPathSeg.PATHSEG_CURVETO_QUADRATIC_SMOOTH_REL, "t", e), this._x = n, this._y = a;
  }, window.SVGPathSegCurvetoQuadraticSmoothRel.prototype = Object.create(window.SVGPathSeg.prototype), window.SVGPathSegCurvetoQuadraticSmoothRel.prototype.toString = function() {
    return "[object SVGPathSegCurvetoQuadraticSmoothRel]";
  }, window.SVGPathSegCurvetoQuadraticSmoothRel.prototype._asPathString = function() {
    return this.pathSegTypeAsLetter + " " + this._x + " " + this._y;
  }, window.SVGPathSegCurvetoQuadraticSmoothRel.prototype.clone = function() {
    return new window.SVGPathSegCurvetoQuadraticSmoothRel(void 0, this._x, this._y);
  }, Object.defineProperty(window.SVGPathSegCurvetoQuadraticSmoothRel.prototype, "x", { get: function() {
    return this._x;
  }, set: function(e) {
    this._x = e, this._segmentChanged();
  }, enumerable: true }), Object.defineProperty(window.SVGPathSegCurvetoQuadraticSmoothRel.prototype, "y", { get: function() {
    return this._y;
  }, set: function(e) {
    this._y = e, this._segmentChanged();
  }, enumerable: true }), window.SVGPathElement.prototype.createSVGPathSegClosePath = function() {
    return new window.SVGPathSegClosePath(void 0);
  }, window.SVGPathElement.prototype.createSVGPathSegMovetoAbs = function(e, n) {
    return new window.SVGPathSegMovetoAbs(void 0, e, n);
  }, window.SVGPathElement.prototype.createSVGPathSegMovetoRel = function(e, n) {
    return new window.SVGPathSegMovetoRel(void 0, e, n);
  }, window.SVGPathElement.prototype.createSVGPathSegLinetoAbs = function(e, n) {
    return new window.SVGPathSegLinetoAbs(void 0, e, n);
  }, window.SVGPathElement.prototype.createSVGPathSegLinetoRel = function(e, n) {
    return new window.SVGPathSegLinetoRel(void 0, e, n);
  }, window.SVGPathElement.prototype.createSVGPathSegCurvetoCubicAbs = function(e, n, a, c, p, t) {
    return new window.SVGPathSegCurvetoCubicAbs(void 0, e, n, a, c, p, t);
  }, window.SVGPathElement.prototype.createSVGPathSegCurvetoCubicRel = function(e, n, a, c, p, t) {
    return new window.SVGPathSegCurvetoCubicRel(void 0, e, n, a, c, p, t);
  }, window.SVGPathElement.prototype.createSVGPathSegCurvetoQuadraticAbs = function(e, n, a, c) {
    return new window.SVGPathSegCurvetoQuadraticAbs(void 0, e, n, a, c);
  }, window.SVGPathElement.prototype.createSVGPathSegCurvetoQuadraticRel = function(e, n, a, c) {
    return new window.SVGPathSegCurvetoQuadraticRel(void 0, e, n, a, c);
  }, window.SVGPathElement.prototype.createSVGPathSegArcAbs = function(e, n, a, c, p, t, i) {
    return new window.SVGPathSegArcAbs(void 0, e, n, a, c, p, t, i);
  }, window.SVGPathElement.prototype.createSVGPathSegArcRel = function(e, n, a, c, p, t, i) {
    return new window.SVGPathSegArcRel(void 0, e, n, a, c, p, t, i);
  }, window.SVGPathElement.prototype.createSVGPathSegLinetoHorizontalAbs = function(e) {
    return new window.SVGPathSegLinetoHorizontalAbs(void 0, e);
  }, window.SVGPathElement.prototype.createSVGPathSegLinetoHorizontalRel = function(e) {
    return new window.SVGPathSegLinetoHorizontalRel(void 0, e);
  }, window.SVGPathElement.prototype.createSVGPathSegLinetoVerticalAbs = function(e) {
    return new window.SVGPathSegLinetoVerticalAbs(void 0, e);
  }, window.SVGPathElement.prototype.createSVGPathSegLinetoVerticalRel = function(e) {
    return new window.SVGPathSegLinetoVerticalRel(void 0, e);
  }, window.SVGPathElement.prototype.createSVGPathSegCurvetoCubicSmoothAbs = function(e, n, a, c) {
    return new window.SVGPathSegCurvetoCubicSmoothAbs(void 0, e, n, a, c);
  }, window.SVGPathElement.prototype.createSVGPathSegCurvetoCubicSmoothRel = function(e, n, a, c) {
    return new window.SVGPathSegCurvetoCubicSmoothRel(void 0, e, n, a, c);
  }, window.SVGPathElement.prototype.createSVGPathSegCurvetoQuadraticSmoothAbs = function(e, n) {
    return new window.SVGPathSegCurvetoQuadraticSmoothAbs(void 0, e, n);
  }, window.SVGPathElement.prototype.createSVGPathSegCurvetoQuadraticSmoothRel = function(e, n) {
    return new window.SVGPathSegCurvetoQuadraticSmoothRel(void 0, e, n);
  }, "getPathSegAtLength" in window.SVGPathElement.prototype || (window.SVGPathElement.prototype.getPathSegAtLength = function(e) {
    if (e === void 0 || !isFinite(e)) throw "Invalid arguments.";
    var n = document.createElementNS("http://www.w3.org/2000/svg", "path");
    n.setAttribute("d", this.getAttribute("d"));
    var a = n.pathSegList.numberOfItems - 1;
    if (a <= 0) return 0;
    do {
      if (n.pathSegList.removeItem(a), e > n.getTotalLength()) break;
      a--;
    } while (0 < a);
    return a;
  })), "SVGPathSegList" in window || (window.SVGPathSegList = function(e) {
    this._pathElement = e, this._list = this._parsePath(this._pathElement.getAttribute("d")), this._mutationObserverConfig = { attributes: true, attributeFilter: ["d"] }, this._pathElementMutationObserver = new MutationObserver(this._updateListFromPathMutations.bind(this)), this._pathElementMutationObserver.observe(this._pathElement, this._mutationObserverConfig);
  }, window.SVGPathSegList.prototype.classname = "SVGPathSegList", Object.defineProperty(window.SVGPathSegList.prototype, "numberOfItems", { get: function() {
    return this._checkPathSynchronizedToList(), this._list.length;
  }, enumerable: true }), Object.defineProperty(window.SVGPathElement.prototype, "pathSegList", { get: function() {
    return this._pathSegList || (this._pathSegList = new window.SVGPathSegList(this)), this._pathSegList;
  }, enumerable: true }), Object.defineProperty(window.SVGPathElement.prototype, "normalizedPathSegList", { get: function() {
    return this.pathSegList;
  }, enumerable: true }), Object.defineProperty(window.SVGPathElement.prototype, "animatedPathSegList", { get: function() {
    return this.pathSegList;
  }, enumerable: true }), Object.defineProperty(window.SVGPathElement.prototype, "animatedNormalizedPathSegList", { get: function() {
    return this.pathSegList;
  }, enumerable: true }), window.SVGPathSegList.prototype._checkPathSynchronizedToList = function() {
    this._updateListFromPathMutations(this._pathElementMutationObserver.takeRecords());
  }, window.SVGPathSegList.prototype._updateListFromPathMutations = function(e) {
    var n;
    this._pathElement && (n = false, e.forEach(function(a) {
      a.attributeName == "d" && (n = true);
    }), n && (this._list = this._parsePath(this._pathElement.getAttribute("d"))));
  }, window.SVGPathSegList.prototype._writeListToPath = function() {
    this._pathElementMutationObserver.disconnect(), this._pathElement.setAttribute("d", window.SVGPathSegList._pathSegArrayAsString(this._list)), this._pathElementMutationObserver.observe(this._pathElement, this._mutationObserverConfig);
  }, window.SVGPathSegList.prototype.segmentChanged = function(e) {
    this._writeListToPath();
  }, window.SVGPathSegList.prototype.clear = function() {
    this._checkPathSynchronizedToList(), this._list.forEach(function(e) {
      e._owningPathSegList = null;
    }), this._list = [], this._writeListToPath();
  }, window.SVGPathSegList.prototype.initialize = function(e) {
    return this._checkPathSynchronizedToList(), this._list = [e], (e._owningPathSegList = this)._writeListToPath(), e;
  }, window.SVGPathSegList.prototype._checkValidIndex = function(e) {
    if (isNaN(e) || e < 0 || e >= this.numberOfItems) throw "INDEX_SIZE_ERR";
  }, window.SVGPathSegList.prototype.getItem = function(e) {
    return this._checkPathSynchronizedToList(), this._checkValidIndex(e), this._list[e];
  }, window.SVGPathSegList.prototype.insertItemBefore = function(e, n) {
    return this._checkPathSynchronizedToList(), n > this.numberOfItems && (n = this.numberOfItems), e._owningPathSegList && (e = e.clone()), this._list.splice(n, 0, e), (e._owningPathSegList = this)._writeListToPath(), e;
  }, window.SVGPathSegList.prototype.replaceItem = function(e, n) {
    return this._checkPathSynchronizedToList(), e._owningPathSegList && (e = e.clone()), this._checkValidIndex(n), ((this._list[n] = e)._owningPathSegList = this)._writeListToPath(), e;
  }, window.SVGPathSegList.prototype.removeItem = function(e) {
    this._checkPathSynchronizedToList(), this._checkValidIndex(e);
    var n = this._list[e];
    return this._list.splice(e, 1), this._writeListToPath(), n;
  }, window.SVGPathSegList.prototype.appendItem = function(e) {
    return this._checkPathSynchronizedToList(), e._owningPathSegList && (e = e.clone()), this._list.push(e), (e._owningPathSegList = this)._writeListToPath(), e;
  }, window.SVGPathSegList._pathSegArrayAsString = function(e) {
    var n = "", a = true;
    return e.forEach(function(c) {
      a ? (a = false, n += c._asPathString()) : n += " " + c._asPathString();
    }), n;
  }, window.SVGPathSegList.prototype._parsePath = function(e) {
    if (!e || e.length == 0) return [];
    function n() {
      this.pathSegList = [];
    }
    var a = this;
    n.prototype.appendSegment = function(s) {
      this.pathSegList.push(s);
    };
    function c(s) {
      this._string = s, this._currentIndex = 0, this._endIndex = this._string.length, this._previousCommand = window.SVGPathSeg.PATHSEG_UNKNOWN, this._skipOptionalSpaces();
    }
    c.prototype._isCurrentSpace = function() {
      var s = this._string[this._currentIndex];
      return s <= " " && (s == " " || s == `
` || s == "	" || s == "\r" || s == "\f");
    }, c.prototype._skipOptionalSpaces = function() {
      for (; this._currentIndex < this._endIndex && this._isCurrentSpace(); ) this._currentIndex++;
      return this._currentIndex < this._endIndex;
    }, c.prototype._skipOptionalSpacesOrDelimiter = function() {
      return !(this._currentIndex < this._endIndex && !this._isCurrentSpace() && this._string.charAt(this._currentIndex) != ",") && (this._skipOptionalSpaces() && this._currentIndex < this._endIndex && this._string.charAt(this._currentIndex) == "," && (this._currentIndex++, this._skipOptionalSpaces()), this._currentIndex < this._endIndex);
    }, c.prototype.hasMoreData = function() {
      return this._currentIndex < this._endIndex;
    }, c.prototype.peekSegmentType = function() {
      var s = this._string[this._currentIndex];
      return this._pathSegTypeFromChar(s);
    }, c.prototype._pathSegTypeFromChar = function(s) {
      switch (s) {
        case "Z":
        case "z":
          return window.SVGPathSeg.PATHSEG_CLOSEPATH;
        case "M":
          return window.SVGPathSeg.PATHSEG_MOVETO_ABS;
        case "m":
          return window.SVGPathSeg.PATHSEG_MOVETO_REL;
        case "L":
          return window.SVGPathSeg.PATHSEG_LINETO_ABS;
        case "l":
          return window.SVGPathSeg.PATHSEG_LINETO_REL;
        case "C":
          return window.SVGPathSeg.PATHSEG_CURVETO_CUBIC_ABS;
        case "c":
          return window.SVGPathSeg.PATHSEG_CURVETO_CUBIC_REL;
        case "Q":
          return window.SVGPathSeg.PATHSEG_CURVETO_QUADRATIC_ABS;
        case "q":
          return window.SVGPathSeg.PATHSEG_CURVETO_QUADRATIC_REL;
        case "A":
          return window.SVGPathSeg.PATHSEG_ARC_ABS;
        case "a":
          return window.SVGPathSeg.PATHSEG_ARC_REL;
        case "H":
          return window.SVGPathSeg.PATHSEG_LINETO_HORIZONTAL_ABS;
        case "h":
          return window.SVGPathSeg.PATHSEG_LINETO_HORIZONTAL_REL;
        case "V":
          return window.SVGPathSeg.PATHSEG_LINETO_VERTICAL_ABS;
        case "v":
          return window.SVGPathSeg.PATHSEG_LINETO_VERTICAL_REL;
        case "S":
          return window.SVGPathSeg.PATHSEG_CURVETO_CUBIC_SMOOTH_ABS;
        case "s":
          return window.SVGPathSeg.PATHSEG_CURVETO_CUBIC_SMOOTH_REL;
        case "T":
          return window.SVGPathSeg.PATHSEG_CURVETO_QUADRATIC_SMOOTH_ABS;
        case "t":
          return window.SVGPathSeg.PATHSEG_CURVETO_QUADRATIC_SMOOTH_REL;
        default:
          return window.SVGPathSeg.PATHSEG_UNKNOWN;
      }
    }, c.prototype._nextCommandHelper = function(s, o) {
      return (s == "+" || s == "-" || s == "." || "0" <= s && s <= "9") && o != window.SVGPathSeg.PATHSEG_CLOSEPATH ? o == window.SVGPathSeg.PATHSEG_MOVETO_ABS ? window.SVGPathSeg.PATHSEG_LINETO_ABS : o == window.SVGPathSeg.PATHSEG_MOVETO_REL ? window.SVGPathSeg.PATHSEG_LINETO_REL : o : window.SVGPathSeg.PATHSEG_UNKNOWN;
    }, c.prototype.initialCommandIsMoveTo = function() {
      if (!this.hasMoreData()) return true;
      var s = this.peekSegmentType();
      return s == window.SVGPathSeg.PATHSEG_MOVETO_ABS || s == window.SVGPathSeg.PATHSEG_MOVETO_REL;
    }, c.prototype._parseNumber = function() {
      var s = 0, o = 0, l = 1, u = 0, m = 1, f = 1, _ = this._currentIndex;
      if (this._skipOptionalSpaces(), this._currentIndex < this._endIndex && this._string.charAt(this._currentIndex) == "+" ? this._currentIndex++ : this._currentIndex < this._endIndex && this._string.charAt(this._currentIndex) == "-" && (this._currentIndex++, m = -1), !(this._currentIndex == this._endIndex || (this._string.charAt(this._currentIndex) < "0" || "9" < this._string.charAt(this._currentIndex)) && this._string.charAt(this._currentIndex) != ".")) {
        for (var w = this._currentIndex; this._currentIndex < this._endIndex && "0" <= this._string.charAt(this._currentIndex) && this._string.charAt(this._currentIndex) <= "9"; ) this._currentIndex++;
        if (this._currentIndex != w) for (var S = this._currentIndex - 1, k = 1; w <= S; ) o += k * (this._string.charAt(S--) - "0"), k *= 10;
        if (this._currentIndex < this._endIndex && this._string.charAt(this._currentIndex) == ".") {
          if (this._currentIndex++, this._currentIndex >= this._endIndex || this._string.charAt(this._currentIndex) < "0" || "9" < this._string.charAt(this._currentIndex)) return;
          for (; this._currentIndex < this._endIndex && "0" <= this._string.charAt(this._currentIndex) && this._string.charAt(this._currentIndex) <= "9"; ) l *= 10, u += (this._string.charAt(this._currentIndex) - "0") / l, this._currentIndex += 1;
        }
        if (this._currentIndex != _ && this._currentIndex + 1 < this._endIndex && (this._string.charAt(this._currentIndex) == "e" || this._string.charAt(this._currentIndex) == "E") && this._string.charAt(this._currentIndex + 1) != "x" && this._string.charAt(this._currentIndex + 1) != "m") {
          if (this._currentIndex++, this._string.charAt(this._currentIndex) == "+" ? this._currentIndex++ : this._string.charAt(this._currentIndex) == "-" && (this._currentIndex++, f = -1), this._currentIndex >= this._endIndex || this._string.charAt(this._currentIndex) < "0" || "9" < this._string.charAt(this._currentIndex)) return;
          for (; this._currentIndex < this._endIndex && "0" <= this._string.charAt(this._currentIndex) && this._string.charAt(this._currentIndex) <= "9"; ) s *= 10, s += this._string.charAt(this._currentIndex) - "0", this._currentIndex++;
        }
        var x = o + u;
        if (x *= m, s && (x *= Math.pow(10, f * s)), _ != this._currentIndex) return this._skipOptionalSpacesOrDelimiter(), x;
      }
    }, c.prototype._parseArcFlag = function() {
      if (!(this._currentIndex >= this._endIndex)) {
        var s = false, o = this._string.charAt(this._currentIndex++);
        if (o == "0") s = false;
        else {
          if (o != "1") return;
          s = true;
        }
        return this._skipOptionalSpacesOrDelimiter(), s;
      }
    }, c.prototype.parseSegment = function() {
      var s = this._string[this._currentIndex], o = this._pathSegTypeFromChar(s);
      if (o == window.SVGPathSeg.PATHSEG_UNKNOWN) {
        if (this._previousCommand == window.SVGPathSeg.PATHSEG_UNKNOWN || (o = this._nextCommandHelper(s, this._previousCommand)) == window.SVGPathSeg.PATHSEG_UNKNOWN) return null;
      } else this._currentIndex++;
      switch (this._previousCommand = o) {
        case window.SVGPathSeg.PATHSEG_MOVETO_REL:
          return new window.SVGPathSegMovetoRel(a, this._parseNumber(), this._parseNumber());
        case window.SVGPathSeg.PATHSEG_MOVETO_ABS:
          return new window.SVGPathSegMovetoAbs(a, this._parseNumber(), this._parseNumber());
        case window.SVGPathSeg.PATHSEG_LINETO_REL:
          return new window.SVGPathSegLinetoRel(a, this._parseNumber(), this._parseNumber());
        case window.SVGPathSeg.PATHSEG_LINETO_ABS:
          return new window.SVGPathSegLinetoAbs(a, this._parseNumber(), this._parseNumber());
        case window.SVGPathSeg.PATHSEG_LINETO_HORIZONTAL_REL:
          return new window.SVGPathSegLinetoHorizontalRel(a, this._parseNumber());
        case window.SVGPathSeg.PATHSEG_LINETO_HORIZONTAL_ABS:
          return new window.SVGPathSegLinetoHorizontalAbs(a, this._parseNumber());
        case window.SVGPathSeg.PATHSEG_LINETO_VERTICAL_REL:
          return new window.SVGPathSegLinetoVerticalRel(a, this._parseNumber());
        case window.SVGPathSeg.PATHSEG_LINETO_VERTICAL_ABS:
          return new window.SVGPathSegLinetoVerticalAbs(a, this._parseNumber());
        case window.SVGPathSeg.PATHSEG_CLOSEPATH:
          return this._skipOptionalSpaces(), new window.SVGPathSegClosePath(a);
        case window.SVGPathSeg.PATHSEG_CURVETO_CUBIC_REL:
          var l = { x1: this._parseNumber(), y1: this._parseNumber(), x2: this._parseNumber(), y2: this._parseNumber(), x: this._parseNumber(), y: this._parseNumber() };
          return new window.SVGPathSegCurvetoCubicRel(a, l.x, l.y, l.x1, l.y1, l.x2, l.y2);
        case window.SVGPathSeg.PATHSEG_CURVETO_CUBIC_ABS:
          return l = { x1: this._parseNumber(), y1: this._parseNumber(), x2: this._parseNumber(), y2: this._parseNumber(), x: this._parseNumber(), y: this._parseNumber() }, new window.SVGPathSegCurvetoCubicAbs(a, l.x, l.y, l.x1, l.y1, l.x2, l.y2);
        case window.SVGPathSeg.PATHSEG_CURVETO_CUBIC_SMOOTH_REL:
          return l = { x2: this._parseNumber(), y2: this._parseNumber(), x: this._parseNumber(), y: this._parseNumber() }, new window.SVGPathSegCurvetoCubicSmoothRel(a, l.x, l.y, l.x2, l.y2);
        case window.SVGPathSeg.PATHSEG_CURVETO_CUBIC_SMOOTH_ABS:
          return l = { x2: this._parseNumber(), y2: this._parseNumber(), x: this._parseNumber(), y: this._parseNumber() }, new window.SVGPathSegCurvetoCubicSmoothAbs(a, l.x, l.y, l.x2, l.y2);
        case window.SVGPathSeg.PATHSEG_CURVETO_QUADRATIC_REL:
          return l = { x1: this._parseNumber(), y1: this._parseNumber(), x: this._parseNumber(), y: this._parseNumber() }, new window.SVGPathSegCurvetoQuadraticRel(a, l.x, l.y, l.x1, l.y1);
        case window.SVGPathSeg.PATHSEG_CURVETO_QUADRATIC_ABS:
          return l = { x1: this._parseNumber(), y1: this._parseNumber(), x: this._parseNumber(), y: this._parseNumber() }, new window.SVGPathSegCurvetoQuadraticAbs(a, l.x, l.y, l.x1, l.y1);
        case window.SVGPathSeg.PATHSEG_CURVETO_QUADRATIC_SMOOTH_REL:
          return new window.SVGPathSegCurvetoQuadraticSmoothRel(a, this._parseNumber(), this._parseNumber());
        case window.SVGPathSeg.PATHSEG_CURVETO_QUADRATIC_SMOOTH_ABS:
          return new window.SVGPathSegCurvetoQuadraticSmoothAbs(a, this._parseNumber(), this._parseNumber());
        case window.SVGPathSeg.PATHSEG_ARC_REL:
          return l = { x1: this._parseNumber(), y1: this._parseNumber(), arcAngle: this._parseNumber(), arcLarge: this._parseArcFlag(), arcSweep: this._parseArcFlag(), x: this._parseNumber(), y: this._parseNumber() }, new window.SVGPathSegArcRel(a, l.x, l.y, l.x1, l.y1, l.arcAngle, l.arcLarge, l.arcSweep);
        case window.SVGPathSeg.PATHSEG_ARC_ABS:
          return l = { x1: this._parseNumber(), y1: this._parseNumber(), arcAngle: this._parseNumber(), arcLarge: this._parseArcFlag(), arcSweep: this._parseArcFlag(), x: this._parseNumber(), y: this._parseNumber() }, new window.SVGPathSegArcAbs(a, l.x, l.y, l.x1, l.y1, l.arcAngle, l.arcLarge, l.arcSweep);
        default:
          throw "Unknown path seg type.";
      }
    };
    var p = new n(), t = new c(e);
    if (!t.initialCommandIsMoveTo()) return [];
    for (; t.hasMoreData(); ) {
      var i = t.parseSegment();
      if (!i) return [];
      p.appendSegment(i);
    }
    return p.pathSegList;
  }), String.prototype.padEnd || (String.prototype.padEnd = function(e, n) {
    return e >>= 0, n = String(n !== void 0 ? n : " "), this.length > e ? String(this) : ((e -= this.length) > n.length && (n += n.repeat(e / n.length)), String(this) + n.slice(0, e));
  }), typeof Object.assign != "function" && Object.defineProperty(Object, "assign", { value: function(e, n) {
    if (e == null) throw new TypeError("Cannot convert undefined or null to object");
    for (var a = Object(e), c = 1; c < arguments.length; c++) {
      var p = arguments[c];
      if (p != null) for (var t in p) Object.prototype.hasOwnProperty.call(p, t) && (a[t] = p[t]);
    }
    return a;
  }, writable: true, configurable: true }), (ut.prototype.axis = function() {
  }).labels = function(e) {
    var n = this.internal;
    arguments.length && (Object.keys(e).forEach(function(a) {
      n.axis.setLabelText(a, e[a]);
    }), n.axis.updateLabels());
  }, ut.prototype.axis.max = function(e) {
    var n = this.internal, a = n.config;
    if (!arguments.length) return { x: a.axis_x_max, y: a.axis_y_max, y2: a.axis_y2_max };
    typeof e == "object" ? (Et(e.x) && (a.axis_x_max = e.x), Et(e.y) && (a.axis_y_max = e.y), Et(e.y2) && (a.axis_y2_max = e.y2)) : a.axis_y_max = a.axis_y2_max = e, n.redraw({ withUpdateOrgXDomain: true, withUpdateXDomain: true });
  }, ut.prototype.axis.min = function(e) {
    var n = this.internal, a = n.config;
    if (!arguments.length) return { x: a.axis_x_min, y: a.axis_y_min, y2: a.axis_y2_min };
    typeof e == "object" ? (Et(e.x) && (a.axis_x_min = e.x), Et(e.y) && (a.axis_y_min = e.y), Et(e.y2) && (a.axis_y2_min = e.y2)) : a.axis_y_min = a.axis_y2_min = e, n.redraw({ withUpdateOrgXDomain: true, withUpdateXDomain: true });
  }, ut.prototype.axis.range = function(e) {
    if (!arguments.length) return { max: this.axis.max(), min: this.axis.min() };
    pe(e.max) && this.axis.max(e.max), pe(e.min) && this.axis.min(e.min);
  }, ut.prototype.axis.types = function(e) {
    var n = this.internal;
    if (e === void 0) return { y: n.config.axis_y_type, y2: n.config.axis_y2_type };
    pe(e.y) && (n.config.axis_y_type = e.y), pe(e.y2) && (n.config.axis_y2_type = e.y2), n.updateScales(), n.redraw();
  }, ut.prototype.category = function(e, n) {
    var a = this.internal, c = a.config;
    return 1 < arguments.length && (c.axis_x_categories[e] = n, a.redraw()), c.axis_x_categories[e];
  }, ut.prototype.categories = function(e) {
    var n = this.internal, a = n.config;
    return arguments.length && (a.axis_x_categories = e, n.redraw()), a.axis_x_categories;
  }, ut.prototype.resize = function(e) {
    var n = this.internal.config;
    n.size_width = e ? e.width : null, n.size_height = e ? e.height : null, this.flush();
  }, ut.prototype.flush = function() {
    this.internal.updateAndRedraw({ withLegend: true, withTransition: false, withTransitionForTransform: false });
  }, ut.prototype.destroy = function() {
    var e = this.internal;
    return window.clearInterval(e.intervalForObserveInserted), e.resizeTimeout !== void 0 && window.clearTimeout(e.resizeTimeout), window.removeEventListener("resize", e.resizeIfElementDisplayed), e.resizeFunction.remove(), e.unbindWindowFocus(), e.selectChart.classed("c3", false).html(""), Object.keys(e).forEach(function(n) {
      e[n] = null;
    }), null;
  }, ut.prototype.color = function(e) {
    return this.internal.color(e);
  }, (ut.prototype.data = function(e) {
    var n = this.internal.data.targets;
    return e === void 0 ? n : n.filter(function(a) {
      return 0 <= [].concat(e).indexOf(a.id);
    });
  }).shown = function(e) {
    return this.internal.filterTargetsToShow(this.data(e));
  }, ut.prototype.data.values = function(e, n) {
    n === void 0 && (n = true);
    var a, c = null;
    return !e || (a = this.data(e)) && Ie(a) && (c = a.reduce(function(p, t) {
      var i = t.values.map(function(s) {
        return s.value;
      });
      return n ? p = p.concat(i) : p.push(i), p;
    }, [])), c;
  }, ut.prototype.data.names = function(e) {
    return this.internal.clearLegendItemTextBoxCache(), this.internal.updateDataAttributes("names", e);
  }, ut.prototype.data.colors = function(e) {
    return this.internal.updateDataAttributes("colors", e);
  }, ut.prototype.data.axes = function(e) {
    return this.internal.updateDataAttributes("axes", e);
  }, ut.prototype.data.stackNormalized = function(e) {
    if (e === void 0) return this.internal.isStackNormalized();
    this.internal.config.data_stack_normalize = !!e, this.internal.redraw();
  }, (ut.prototype.donut = function() {
  }).padAngle = function(e) {
    if (e === void 0) return this.internal.config.donut_padAngle;
    this.internal.config.donut_padAngle = e, this.flush();
  }, ut.prototype.flow = function(e) {
    var n, a, c, p, t, i, s, o = this.internal, l = [], u = o.getMaxDataCount(), m = 0, f = 0;
    if (e.json) a = o.convertJsonToData(e.json, e.keys);
    else if (e.rows) a = o.convertRowsToData(e.rows);
    else {
      if (!e.columns) return;
      a = o.convertColumnsToData(e.columns);
    }
    n = o.convertDataToTargets(a, true), o.data.targets.forEach(function(_) {
      for (var w, S = false, k = 0; k < n.length; k++) if (_.id === n[k].id) {
        for (S = true, _.values[_.values.length - 1] && (f = _.values[_.values.length - 1].index + 1), m = n[k].values.length, w = 0; w < m; w++) n[k].values[w].index = f + w, o.isTimeSeries() || (n[k].values[w].x = f + w);
        _.values = _.values.concat(n[k].values), n.splice(k, 1);
        break;
      }
      S || l.push(_.id);
    }), o.data.targets.forEach(function(_) {
      for (var w, S = 0; S < l.length; S++) if (_.id === l[S]) for (f = _.values[_.values.length - 1].index + 1, w = 0; w < m; w++) _.values.push({ id: _.id, index: f + w, x: o.isTimeSeries() ? o.getOtherTargetX(f + w) : f + w, value: null });
    }), o.data.targets.length && n.forEach(function(_) {
      for (var w = [], S = o.data.targets[0].values[0].index; S < f; S++) w.push({ id: _.id, index: S, x: o.isTimeSeries() ? o.getOtherTargetX(S) : S, value: null });
      _.values.forEach(function(k) {
        k.index += f, o.isTimeSeries() || (k.x += f);
      }), _.values = w.concat(_.values);
    }), o.data.targets = o.data.targets.concat(n), o.getMaxDataCount(), t = (p = o.data.targets[0]).values[0], pe(e.to) ? (m = 0, s = o.isTimeSeries() ? o.parseDate(e.to) : e.to, p.values.forEach(function(_) {
      _.x < s && m++;
    })) : pe(e.length) && (m = e.length), u ? u === 1 && o.isTimeSeries() && (i = (p.values[p.values.length - 1].x - t.x) / 2, c = [new Date(t.x - i), new Date(+t.x + i)], o.updateXDomain(null, true, true, false, c)) : (i = o.isTimeSeries() ? 1 < p.values.length ? p.values[p.values.length - 1].x - t.x : t.x - o.getXDomain(o.data.targets)[0] : 1, c = [t.x - i, t.x], o.updateXDomain(null, true, true, false, c)), o.updateTargets(o.data.targets), o.redraw({ flow: { index: t.index, length: m, duration: Et(e.duration) ? e.duration : o.config.transition_duration, done: e.done, orgDataCount: u }, withLegend: true, withTransition: 1 < u, withTrimXDomain: false, withUpdateXAxis: true });
  }, r.prototype.generateFlow = function(e) {
    var n = this, a = n.config, c = n.d3;
    return function() {
      var p, t, i, s, o, l, u, m, f, _, w = e.targets, S = e.flow, k = e.drawBar, x = e.drawLine, M = e.drawArea, I = e.cx, F = e.cy, B = e.xv, Z = e.xForText, J = e.yForText, X = e.duration, it = S.index, st = S.length, dt = n.getValueOnIndex(n.data.targets[0].values, it), wt = n.getValueOnIndex(n.data.targets[0].values, it + st), et = n.x.domain(), Pt = S.duration || X, ee = S.done || function() {
      }, vt = n.generateWait();
      n.flowing = true, n.data.targets.forEach(function(Vt) {
        Vt.values.splice(0, st);
      }), t = n.updateXDomain(w, true, true), n.updateXGrid && n.updateXGrid(true), i = n.xgrid || c.selectAll([]), s = n.xgridLines || c.selectAll([]), o = n.mainRegion || c.selectAll([]), l = n.mainText || c.selectAll([]), u = n.mainBar || c.selectAll([]), m = n.mainLine || c.selectAll([]), f = n.mainArea || c.selectAll([]), _ = n.mainCircle || c.selectAll([]), p = "translate(" + (S.orgDataCount ? S.orgDataCount === 1 || (dt && dt.x) === (wt && wt.x) || n.isTimeSeries() ? n.x(et[0]) - n.x(t[0]) : n.x(dt.x) - n.x(wt.x) : n.data.targets[0].values.length !== 1 ? n.x(et[0]) - n.x(t[0]) : n.isTimeSeries() ? (dt = n.getValueOnIndex(n.data.targets[0].values, 0), wt = n.getValueOnIndex(n.data.targets[0].values, n.data.targets[0].values.length - 1), n.x(dt.x) - n.x(wt.x)) : Kt(t) / 2) + ",0) scale(" + Kt(et) / Kt(t) + ",1)", n.hideXGridFocus();
      var Gt = c.transition().ease(c.easeLinear).duration(Pt);
      vt.add(n.xAxis(n.axes.x, Gt)), vt.add(u.transition(Gt).attr("transform", p)), vt.add(m.transition(Gt).attr("transform", p)), vt.add(f.transition(Gt).attr("transform", p)), vt.add(_.transition(Gt).attr("transform", p)), vt.add(l.transition(Gt).attr("transform", p)), vt.add(o.filter(n.isRegionOnX).transition(Gt).attr("transform", p)), vt.add(i.transition(Gt).attr("transform", p)), vt.add(s.transition(Gt).attr("transform", p)), vt(function() {
        var Vt, pt = [], Ht = [];
        if (st) {
          for (Vt = 0; Vt < st; Vt++) pt.push("." + D.shape + "-" + (it + Vt)), Ht.push("." + D.text + "-" + (it + Vt));
          n.svg.selectAll("." + D.shapes).selectAll(pt).remove(), n.svg.selectAll("." + D.texts).selectAll(Ht).remove(), n.svg.select("." + D.xgrid).remove();
        }
        i.attr("transform", null).attr("x1", n.xgridAttr.x1).attr("x2", n.xgridAttr.x2).attr("y1", n.xgridAttr.y1).attr("y2", n.xgridAttr.y2).style("opacity", n.xgridAttr.opacity), s.attr("transform", null), s.select("line").attr("x1", a.axis_rotated ? 0 : B).attr("x2", a.axis_rotated ? n.width : B), s.select("text").attr("x", a.axis_rotated ? n.width : 0).attr("y", B), u.attr("transform", null).attr("d", k), m.attr("transform", null).attr("d", x), f.attr("transform", null).attr("d", M), _.attr("transform", null).attr("cx", I).attr("cy", F), l.attr("transform", null).attr("x", Z).attr("y", J).style("fill-opacity", n.opacityForText.bind(n)), o.attr("transform", null), o.filter(n.isRegionOnX).attr("x", n.regionX.bind(n)).attr("width", n.regionWidth.bind(n)), ee(), n.flowing = false;
      });
    };
  }, ut.prototype.focus = function(e) {
    var n, a = this.internal;
    e = a.mapToTargetIds(e), n = a.svg.selectAll(a.selectorTargets(e.filter(a.isTargetToShow, a))), this.revert(), this.defocus(), n.classed(D.focused, true).classed(D.defocused, false), a.hasArcType() && a.expandArc(e), a.toggleFocusLegend(e, true), a.focusedTargetIds = e, a.defocusedTargetIds = a.defocusedTargetIds.filter(function(c) {
      return e.indexOf(c) < 0;
    });
  }, ut.prototype.defocus = function(e) {
    var n = this.internal;
    e = n.mapToTargetIds(e), n.svg.selectAll(n.selectorTargets(e.filter(n.isTargetToShow, n))).classed(D.focused, false).classed(D.defocused, true), n.hasArcType() && n.unexpandArc(e), n.toggleFocusLegend(e, false), n.focusedTargetIds = n.focusedTargetIds.filter(function(a) {
      return e.indexOf(a) < 0;
    }), n.defocusedTargetIds = e;
  }, ut.prototype.revert = function(e) {
    var n = this.internal;
    e = n.mapToTargetIds(e), n.svg.selectAll(n.selectorTargets(e)).classed(D.focused, false).classed(D.defocused, false), n.hasArcType() && n.unexpandArc(e), n.config.legend_show && (n.showLegend(e.filter(n.isLegendToShow.bind(n))), n.legend.selectAll(n.selectorLegends(e)).filter(function() {
      return n.d3.select(this).classed(D.legendItemFocused);
    }).classed(D.legendItemFocused, false)), n.focusedTargetIds = [], n.defocusedTargetIds = [];
  }, (ut.prototype.xgrids = function(e) {
    var n = this.internal, a = n.config;
    return e && (a.grid_x_lines = e, n.redrawWithoutRescale()), a.grid_x_lines;
  }).add = function(e) {
    var n = this.internal;
    return this.xgrids(n.config.grid_x_lines.concat(e || []));
  }, ut.prototype.xgrids.remove = function(e) {
    this.internal.removeGridLines(e, true);
  }, (ut.prototype.ygrids = function(e) {
    var n = this.internal, a = n.config;
    return e && (a.grid_y_lines = e, n.redrawWithoutRescale()), a.grid_y_lines;
  }).add = function(e) {
    var n = this.internal;
    return this.ygrids(n.config.grid_y_lines.concat(e || []));
  }, ut.prototype.ygrids.remove = function(e) {
    this.internal.removeGridLines(e, false);
  }, ut.prototype.groups = function(e) {
    var n = this.internal, a = n.config;
    return Ce(e) || (a.data_groups = e, n.redraw()), a.data_groups;
  }, (ut.prototype.legend = function() {
  }).show = function(e) {
    var n = this.internal;
    n.showLegend(n.mapToTargetIds(e)), n.updateAndRedraw({ withLegend: true });
  }, ut.prototype.legend.hide = function(e) {
    var n = this.internal;
    n.hideLegend(n.mapToTargetIds(e)), n.updateAndRedraw({ withLegend: false });
  }, ut.prototype.load = function(e) {
    var n = this.internal, a = n.config;
    e.xs && n.addXs(e.xs), "names" in e && ut.prototype.data.names.bind(this)(e.names), "classes" in e && Object.keys(e.classes).forEach(function(c) {
      a.data_classes[c] = e.classes[c];
    }), "categories" in e && n.isCategorized() && (a.axis_x_categories = e.categories), "axes" in e && Object.keys(e.axes).forEach(function(c) {
      a.data_axes[c] = e.axes[c];
    }), "colors" in e && Object.keys(e.colors).forEach(function(c) {
      a.data_colors[c] = e.colors[c];
    }), "cacheIds" in e && n.hasCaches(e.cacheIds) ? n.load(n.getCaches(e.cacheIds), e.done) : e.unload ? n.unload(n.mapToTargetIds(e.unload === true ? null : e.unload), function() {
      n.loadFromArgs(e);
    }) : n.loadFromArgs(e);
  }, ut.prototype.unload = function(e) {
    var n = this.internal;
    (e = e || {}) instanceof Array ? e = { ids: e } : typeof e == "string" && (e = { ids: [e] }), n.unload(n.mapToTargetIds(e.ids), function() {
      n.redraw({ withUpdateOrgXDomain: true, withUpdateXDomain: true, withLegend: true }), e.done && e.done();
    });
  }, (ut.prototype.pie = function() {
  }).padAngle = function(e) {
    if (e === void 0) return this.internal.config.pie_padAngle;
    this.internal.config.pie_padAngle = e, this.flush();
  }, (ut.prototype.regions = function(e) {
    var n = this.internal, a = n.config;
    return e && (a.regions = e, n.redrawWithoutRescale()), a.regions;
  }).add = function(e) {
    var n = this.internal, a = n.config;
    return e && (a.regions = a.regions.concat(e), n.redrawWithoutRescale()), a.regions;
  }, ut.prototype.regions.remove = function(e) {
    var n = this.internal, a = n.config, c = q(e = e || {}, "duration", a.transition_duration), p = q(e, "classes", [D.region]), t = n.main.select("." + D.regions).selectAll(p.map(function(i) {
      return "." + i;
    }));
    return (c ? t.transition().duration(c) : t).style("opacity", 0).remove(), a.regions = a.regions.filter(function(i) {
      var s = false;
      return !i.class || (i.class.split(" ").forEach(function(o) {
        0 <= p.indexOf(o) && (s = true);
      }), !s);
    }), a.regions;
  }, ut.prototype.selected = function(e) {
    var n = this.internal, a = n.d3;
    return n.main.selectAll("." + D.shapes + n.getTargetSelectorSuffix(e)).selectAll("." + D.shape).filter(function() {
      return a.select(this).classed(D.SELECTED);
    }).nodes().map(function(c) {
      var p = c.__data__;
      return p.data ? p.data : p;
    });
  }, ut.prototype.select = function(e, n, a) {
    var c = this.internal, p = c.d3, t = c.config;
    t.data_selection_enabled && c.main.selectAll("." + D.shapes).selectAll("." + D.shape).each(function(i, s) {
      var o = p.select(this), l = i.data ? i.data.id : i.id, u = c.getToggle(this, i).bind(c), m = t.data_selection_grouped || !e || 0 <= e.indexOf(l), f = !n || 0 <= n.indexOf(s), _ = o.classed(D.SELECTED);
      o.classed(D.line) || o.classed(D.area) || (m && f ? t.data_selection_isselectable(i) && !_ && u(true, o.classed(D.SELECTED, true), i, s) : pe(a) && a && _ && u(false, o.classed(D.SELECTED, false), i, s));
    });
  }, ut.prototype.unselect = function(e, n) {
    var a = this.internal, c = a.d3, p = a.config;
    p.data_selection_enabled && a.main.selectAll("." + D.shapes).selectAll("." + D.shape).each(function(t, i) {
      var s = c.select(this), o = t.data ? t.data.id : t.id, l = a.getToggle(this, t).bind(a), u = p.data_selection_grouped || !e || 0 <= e.indexOf(o), m = !n || 0 <= n.indexOf(i), f = s.classed(D.SELECTED);
      s.classed(D.line) || s.classed(D.area) || u && m && p.data_selection_isselectable(t) && f && l(false, s.classed(D.SELECTED, false), t, i);
    });
  }, ut.prototype.show = function(e, n) {
    var a, c = this.internal;
    e = c.mapToTargetIds(e), n = n || {}, c.removeHiddenTargetIds(e), (a = c.svg.selectAll(c.selectorTargets(e))).transition().style("display", Ft() ? "block" : "initial", "important").style("opacity", 1, "important").call(c.endall, function() {
      a.style("opacity", null).style("opacity", 1);
    }), n.withLegend && c.showLegend(e), c.redraw({ withUpdateOrgXDomain: true, withUpdateXDomain: true, withLegend: true });
  }, ut.prototype.hide = function(e, n) {
    var a, c = this.internal;
    e = c.mapToTargetIds(e), n = n || {}, c.addHiddenTargetIds(e), (a = c.svg.selectAll(c.selectorTargets(e))).transition().style("opacity", 0, "important").call(c.endall, function() {
      a.style("opacity", null).style("opacity", 0), a.style("display", "none");
    }), n.withLegend && c.hideLegend(e), c.redraw({ withUpdateOrgXDomain: true, withUpdateXDomain: true, withLegend: true });
  }, ut.prototype.toggle = function(e, n) {
    var a = this, c = this.internal;
    c.mapToTargetIds(e).forEach(function(p) {
      c.isTargetToShow(p) ? a.hide(p, n) : a.show(p, n);
    });
  }, (ut.prototype.subchart = function() {
  }).isShown = function() {
    return this.internal.config.subchart_show;
  }, ut.prototype.subchart.show = function() {
    var e = this.internal;
    e.config.subchart_show || (e.config.subchart_show = true, e.initSubchart(), e.updateDimension(), e.initSubchartBrush(), e.updateTargetsForSubchart(e.getTargets()), e.mapToIds(e.data.targets).forEach(function(n) {
      e.withoutFadeIn[n] = false;
    }), e.updateAndRedraw(), e.showTargets());
  }, ut.prototype.subchart.hide = function() {
    var e = this.internal;
    e.config.subchart_show && (e.config.subchart_show = false, e.removeSubchart(), e.redraw());
  }, (ut.prototype.tooltip = function() {
  }).show = function(e) {
    var n, a, c = this.internal, p = {}, p = e.mouse ? e.mouse : (e.data ? a = e.data : e.x !== void 0 && (n = e.id ? c.data.targets.filter(function(t) {
      return t.id === e.id;
    }) : c.data.targets, a = c.filterByX(n, e.x).slice(0, 1)[0]), a ? c.getMousePosition(a) : null);
    c.dispatchEvent("mousemove", p), c.config.tooltip_onshow.call(c, a);
  }, ut.prototype.tooltip.hide = function() {
    this.internal.dispatchEvent("mouseout", 0), this.internal.config.tooltip_onhide.call(this);
  }, ut.prototype.transform = function(e, n) {
    var a = this.internal, c = 0 <= ["pie", "donut"].indexOf(e) ? { withTransform: true } : null;
    a.transformTo(n, e, c);
  }, r.prototype.transformTo = function(e, n, a) {
    var c = this, p = !c.hasArcType(), t = a || { withTransitionForAxis: p };
    t.withTransitionForTransform = false, c.transiting = false, c.setTargetType(e, n), c.updateTargets(c.data.targets), c.updateAndRedraw(t);
  }, ut.prototype.x = function(e) {
    var n = this.internal;
    return arguments.length && (n.updateTargetX(n.data.targets, e), n.redraw({ withUpdateOrgXDomain: true, withUpdateXDomain: true })), n.data.xs;
  }, ut.prototype.xs = function(e) {
    var n = this.internal;
    return arguments.length && (n.updateTargetXs(n.data.targets, e), n.redraw({ withUpdateOrgXDomain: true, withUpdateXDomain: true })), n.data.xs;
  }, (ut.prototype.zoom = function(e) {
    var n = this.internal;
    return e ? (n.isTimeSeries() && (e = e.map(function(a) {
      return n.parseDate(a);
    })), n.config.subchart_show ? n.brush.selectionAsValue(e, true) : (n.updateXDomain(null, true, false, false, e), n.redraw({ withY: n.config.zoom_rescale, withSubchart: false })), n.config.zoom_onzoom.call(this, n.x.orgDomain()), e) : n.x.domain();
  }).enable = function(e) {
    var n = this.internal;
    n.config.zoom_enabled = e, n.updateAndRedraw();
  }, ut.prototype.unzoom = function() {
    var e = this.internal;
    e.config.subchart_show ? e.brush.clear() : (e.updateXDomain(null, true, false, false, e.subX.domain()), e.redraw({ withY: e.config.zoom_rescale, withSubchart: false }));
  }, ut.prototype.zoom.max = function(e) {
    var n = this.internal, a = n.config, c = n.d3;
    if (e !== 0 && !e) return a.zoom_x_max;
    a.zoom_x_max = c.max([n.orgXDomain[1], e]);
  }, ut.prototype.zoom.min = function(e) {
    var n = this.internal, a = n.config, c = n.d3;
    if (e !== 0 && !e) return a.zoom_x_min;
    a.zoom_x_min = c.min([n.orgXDomain[0], e]);
  }, ut.prototype.zoom.range = function(e) {
    if (!arguments.length) return { max: this.domain.max(), min: this.domain.min() };
    pe(e.max) && this.domain.max(e.max), pe(e.min) && this.domain.min(e.min);
  }, r.prototype.initPie = function() {
    var e = this, n = e.d3;
    e.pie = n.pie().padAngle(this.getPadAngle.bind(this)).value(function(p) {
      return p.values.reduce(function(t, i) {
        return t + i.value;
      }, 0);
    });
    var a, c = e.getOrderFunction();
    c && (e.isOrderAsc() || e.isOrderDesc()) && (a = c, c = function(p, t) {
      return -1 * a(p, t);
    }), e.pie.sort(c || null);
  }, r.prototype.updateRadius = function() {
    var e = this, n = e.config, a = n.gauge_width || n.donut_width, c = e.filterTargetsToShow(e.data.targets).length * e.config.gauge_arcs_minWidth;
    e.radiusExpanded = Math.min(e.arcWidth, e.arcHeight) / 2 * (e.hasType("gauge") ? 0.85 : 1), e.radius = 0.95 * e.radiusExpanded, e.innerRadiusRatio = a ? (e.radius - a) / e.radius : 0.6, e.innerRadius = e.hasType("donut") || e.hasType("gauge") ? e.radius * e.innerRadiusRatio : 0, e.gaugeArcWidth = a || (c <= e.radius - e.innerRadius ? e.radius - e.innerRadius : c <= e.radius ? c : e.radius);
  }, r.prototype.getPadAngle = function() {
    return this.hasType("pie") ? this.config.pie_padAngle || 0 : this.hasType("donut") && this.config.donut_padAngle || 0;
  }, r.prototype.updateArc = function() {
    var e = this;
    e.svgArc = e.getSvgArc(), e.svgArcExpanded = e.getSvgArcExpanded(), e.svgArcExpandedSub = e.getSvgArcExpanded(0.98);
  }, r.prototype.updateAngle = function(e) {
    var n, a, c, p, t = this, i = t.config, s = false, o = 0;
    return i ? (t.pie(t.filterTargetsToShow(t.data.targets)).forEach(function(l) {
      s || l.data.id !== e.data.id || (s = true, (e = l).index = o), o++;
    }), isNaN(e.startAngle) && (e.startAngle = 0), isNaN(e.endAngle) && (e.endAngle = e.startAngle), t.isGaugeType(e.data) && (n = i.gauge_min, a = i.gauge_max, c = Math.PI * (i.gauge_fullCircle ? 2 : 1) / (a - n), p = e.value < n ? 0 : e.value < a ? e.value - n : a - n, e.startAngle = i.gauge_startingAngle, e.endAngle = e.startAngle + c * p), s ? e : null) : null;
  }, r.prototype.getSvgArc = function() {
    function e(t, i) {
      var s;
      return i ? p(t) : (s = n.updateAngle(t)) ? p(s) : "M 0 0";
    }
    var n = this, a = n.hasType("gauge"), c = n.gaugeArcWidth / n.filterTargetsToShow(n.data.targets).length, p = n.d3.arc().outerRadius(function(t) {
      return a ? n.radius - c * t.index : n.radius;
    }).innerRadius(function(t) {
      return a ? n.radius - c * (t.index + 1) : n.innerRadius;
    });
    return e.centroid = p.centroid, e;
  }, r.prototype.getSvgArcExpanded = function(e) {
    e = e || 1;
    var n = this, a = n.hasType("gauge"), c = n.gaugeArcWidth / n.filterTargetsToShow(n.data.targets).length, p = Math.min(n.radiusExpanded * e - n.radius, 0.8 * c - 100 * (1 - e)), t = n.d3.arc().outerRadius(function(i) {
      return a ? n.radius - c * i.index + p : n.radiusExpanded * e;
    }).innerRadius(function(i) {
      return a ? n.radius - c * (i.index + 1) : n.innerRadius;
    });
    return function(i) {
      var s = n.updateAngle(i);
      return s ? t(s) : "M 0 0";
    };
  }, r.prototype.getArc = function(e, n, a) {
    return a || this.isArcType(e.data) ? this.svgArc(e, n) : "M 0 0";
  }, r.prototype.transformForArcLabel = function(e) {
    var n, a, c, p, t, i, s = this, o = s.config, l = s.updateAngle(e), u = "", m = s.hasType("gauge");
    return l && !m ? (n = this.svgArc.centroid(l), t = isNaN(n[0]) ? 0 : n[0], i = isNaN(n[1]) ? 0 : n[1], a = Math.sqrt(t * t + i * i), u = "translate(" + t * (c = s.hasType("donut") && o.donut_label_ratio ? de(o.donut_label_ratio) ? o.donut_label_ratio(e, s.radius, a) : o.donut_label_ratio : s.hasType("pie") && o.pie_label_ratio ? de(o.pie_label_ratio) ? o.pie_label_ratio(e, s.radius, a) : o.pie_label_ratio : s.radius && a ? (0.375 < 36 / s.radius ? 1.175 - 36 / s.radius : 0.8) * s.radius / a : 0) + "," + i * c + ")") : l && m && 1 < s.filterTargetsToShow(s.data.targets).length && (p = Math.sin(l.endAngle - Math.PI / 2), u = "translate(" + (t = Math.cos(l.endAngle - Math.PI / 2) * (s.radiusExpanded + 25)) + "," + (i = p * (s.radiusExpanded + 15 - Math.abs(10 * p)) + 3) + ")"), u;
  }, r.prototype.getArcRatio = function(e) {
    return this.getRatio("arc", e);
  }, r.prototype.convertToArcData = function(e) {
    return this.addName({ id: e.data.id, value: e.value, ratio: this.getRatio("arc", e), index: e.index });
  }, r.prototype.textForArcLabel = function(e) {
    var n, a, c, p, t, i = this;
    return i.shouldShowArcLabel() ? (a = (n = i.updateAngle(e)) ? n.value : null, c = i.getRatio("arc", n), p = e.data.id, i.hasType("gauge") || i.meetsArcLabelThreshold(c) ? (t = i.getArcLabelFormat()) ? t(a, c, p) : i.defaultArcValueFormat(a, c) : "") : "";
  }, r.prototype.textForGaugeMinMax = function(e, n) {
    var a = this.getGaugeLabelExtents();
    return a ? a(e, n) : e;
  }, r.prototype.expandArc = function(e) {
    var n, a = this;
    a.transiting ? n = window.setInterval(function() {
      a.transiting || (window.clearInterval(n), 0 < a.legend.selectAll(".c3-legend-item-focused").size() && a.expandArc(e));
    }, 10) : (e = a.mapToTargetIds(e), a.svg.selectAll(a.selectorTargets(e, "." + D.chartArc)).each(function(c) {
      a.shouldExpand(c.data.id) && a.d3.select(this).selectAll("path").transition().duration(a.expandDuration(c.data.id)).attr("d", a.svgArcExpanded).transition().duration(2 * a.expandDuration(c.data.id)).attr("d", a.svgArcExpandedSub).each(function(p) {
        a.isDonutType(p.data);
      });
    }));
  }, r.prototype.unexpandArc = function(e) {
    var n = this;
    n.transiting || (e = n.mapToTargetIds(e), n.svg.selectAll(n.selectorTargets(e, "." + D.chartArc)).selectAll("path").transition().duration(function(a) {
      return n.expandDuration(a.data.id);
    }).attr("d", n.svgArc), n.svg.selectAll("." + D.arc));
  }, r.prototype.expandDuration = function(e) {
    var n = this.config;
    return this.isDonutType(e) ? n.donut_expand_duration : this.isGaugeType(e) ? n.gauge_expand_duration : this.isPieType(e) ? n.pie_expand_duration : 50;
  }, r.prototype.shouldExpand = function(e) {
    var n = this.config;
    return this.isDonutType(e) && n.donut_expand || this.isGaugeType(e) && n.gauge_expand || this.isPieType(e) && n.pie_expand;
  }, r.prototype.shouldShowArcLabel = function() {
    var e = this.config, n = true;
    return this.hasType("donut") ? n = e.donut_label_show : this.hasType("pie") && (n = e.pie_label_show), n;
  }, r.prototype.meetsArcLabelThreshold = function(e) {
    var n = this.config;
    return (this.hasType("donut") ? n.donut_label_threshold : n.pie_label_threshold) <= e;
  }, r.prototype.getArcLabelFormat = function() {
    var e = this.config, n = e.pie_label_format;
    return this.hasType("gauge") ? n = e.gauge_label_format : this.hasType("donut") && (n = e.donut_label_format), n;
  }, r.prototype.getGaugeLabelExtents = function() {
    return this.config.gauge_label_extents;
  }, r.prototype.getArcTitle = function() {
    return this.hasType("donut") ? this.config.donut_title : "";
  }, r.prototype.updateTargetsForArc = function(e) {
    var n = this, a = n.main, c = n.classChartArc.bind(n), p = n.classArcs.bind(n), t = n.classFocus.bind(n), i = a.select("." + D.chartArcs).selectAll("." + D.chartArc).data(n.pie(e)).attr("class", function(s) {
      return c(s) + t(s.data);
    }).enter().append("g").attr("class", c);
    i.append("g").attr("class", p), i.append("text").attr("dy", n.hasType("gauge") ? "-.1em" : ".35em").style("opacity", 0).style("text-anchor", "middle").style("pointer-events", "none");
  }, r.prototype.initArc = function() {
    var e = this;
    e.arcs = e.main.select("." + D.chart).append("g").attr("class", D.chartArcs).attr("transform", e.getTranslate("arc")), e.arcs.append("text").attr("class", D.chartArcsTitle).style("text-anchor", "middle").text(e.getArcTitle());
  }, r.prototype.redrawArc = function(e, n, a) {
    var c, p, t, i, s = this, o = s.d3, l = s.config, u = s.main, m = s.hasType("gauge"), f = u.selectAll("." + D.arcs).selectAll("." + D.arc).data(s.arcData.bind(s)), _ = f.enter().append("path").attr("class", s.classArc.bind(s)).style("fill", function(w) {
      return s.color(w.data);
    }).style("cursor", function(w) {
      return l.interaction_enabled && l.data_selection_isselectable(w) ? "pointer" : null;
    }).each(function(w) {
      s.isGaugeType(w.data) && (w.startAngle = w.endAngle = l.gauge_startingAngle), this._current = w;
    }).merge(f);
    m && (p = (c = u.selectAll("." + D.arcs).selectAll("." + D.arcLabelLine).data(s.arcData.bind(s))).enter().append("rect").attr("class", function(w) {
      return D.arcLabelLine + " " + D.target + " " + D.target + "-" + w.data.id;
    }).merge(c), s.filterTargetsToShow(s.data.targets).length === 1 ? p.style("display", "none") : p.style("fill", function(w) {
      return s.levelColor ? s.levelColor(w.data.values.reduce(function(S, k) {
        return S + k.value;
      }, 0)) : s.color(w.data);
    }).style("display", l.gauge_labelLine_show ? "" : "none").each(function(w) {
      var S, k, x, M, I, F = 0, B = 0, Z = 0, J = "";
      s.hiddenTargetIds.indexOf(w.data.id) < 0 && (S = s.updateAngle(w), k = s.gaugeArcWidth / s.filterTargetsToShow(s.data.targets).length * (S.index + 1), I = (x = S.endAngle - Math.PI / 2) - ((M = s.radius - k) == 0 ? 0 : 1 / M), F = s.radiusExpanded - s.radius + k, B = Math.cos(I) * M, Z = Math.sin(I) * M, J = "rotate(" + 180 * x / Math.PI + ", " + B + ", " + Z + ")"), o.select(this).attr("x", B).attr("y", Z).attr("width", F).attr("height", 2).attr("transform", J).style("stroke-dasharray", "0, " + (F + 2) + ", 0");
    })), _.attr("transform", function(w) {
      return !s.isGaugeType(w.data) && a ? "scale(0)" : "";
    }).on("mouseover", l.interaction_enabled ? function(w) {
      var S, k;
      s.transiting || (S = s.updateAngle(w)) && (k = s.convertToArcData(S), s.expandArc(S.data.id), s.api.focus(S.data.id), s.toggleFocusLegend(S.data.id, true), s.config.data_onmouseover(k, this));
    } : null).on("mousemove", l.interaction_enabled ? function(w) {
      var S, k = s.updateAngle(w);
      k && (S = [s.convertToArcData(k)], s.showTooltip(S, this));
    } : null).on("mouseout", l.interaction_enabled ? function(w) {
      var S, k;
      s.transiting || (S = s.updateAngle(w)) && (k = s.convertToArcData(S), s.unexpandArc(S.data.id), s.api.revert(), s.revertLegend(), s.hideTooltip(), s.config.data_onmouseout(k, this));
    } : null).on("click", l.interaction_enabled ? function(w, S) {
      var k, x = s.updateAngle(w);
      x && (k = s.convertToArcData(x), s.toggleShape && s.toggleShape(this, k, S), s.config.data_onclick.call(s.api, k, this));
    } : null).each(function() {
      s.transiting = true;
    }).transition().duration(e).attrTween("d", function(w) {
      var S, k = s.updateAngle(w);
      return k ? (isNaN(this._current.startAngle) && (this._current.startAngle = 0), isNaN(this._current.endAngle) && (this._current.endAngle = this._current.startAngle), S = o.interpolate(this._current, k), this._current = S(0), function(x) {
        if (s.config === null) return "M 0 0";
        var M = S(x);
        return M.data = w.data, s.getArc(M, true);
      }) : function() {
        return "M 0 0";
      };
    }).attr("transform", a ? "scale(1)" : "").style("fill", function(w) {
      return s.levelColor ? s.levelColor(w.data.values.reduce(function(S, k) {
        return S + k.value;
      }, 0)) : s.color(w.data.id);
    }).call(s.endall, function() {
      s.transiting = false;
    }), f.exit().transition().duration(n).style("opacity", 0).remove(), u.selectAll("." + D.chartArc).select("text").style("opacity", 0).attr("class", function(w) {
      return s.isGaugeType(w.data) ? D.gaugeValue : "";
    }).text(s.textForArcLabel.bind(s)).attr("transform", s.transformForArcLabel.bind(s)).style("font-size", function(w) {
      return s.isGaugeType(w.data) && s.filterTargetsToShow(s.data.targets).length === 1 ? Math.round(s.radius / 5) + "px" : "";
    }).transition().duration(e).style("opacity", function(w) {
      return s.isTargetToShow(w.data.id) && s.isArcType(w.data) ? 1 : 0;
    }), u.select("." + D.chartArcsTitle).style("opacity", s.hasType("donut") || m ? 1 : 0), m && (t = 0, (i = s.arcs.select("g." + D.chartArcsBackground).selectAll("path." + D.chartArcsBackground).data(s.data.targets)).enter().append("path").attr("class", function(w, S) {
      return D.chartArcsBackground + " " + D.chartArcsBackground + "-" + S;
    }).merge(i).attr("d", function(w) {
      if (0 <= s.hiddenTargetIds.indexOf(w.id)) return "M 0 0";
      var S = { data: [{ value: l.gauge_max }], startAngle: l.gauge_startingAngle, endAngle: -1 * l.gauge_startingAngle * (l.gauge_fullCircle ? Math.PI : 1), index: t++ };
      return s.getArc(S, true, true);
    }), i.exit().remove(), s.arcs.select("." + D.chartArcsGaugeUnit).attr("dy", ".75em").text(l.gauge_label_show ? l.gauge_units : ""), s.arcs.select("." + D.chartArcsGaugeMin).attr("dx", -1 * (s.innerRadius + (s.radius - s.innerRadius) / (l.gauge_fullCircle ? 1 : 2)) + "px").attr("dy", "1.2em").text(l.gauge_label_show ? s.textForGaugeMinMax(l.gauge_min, false) : ""), s.arcs.select("." + D.chartArcsGaugeMax).attr("dx", s.innerRadius + (s.radius - s.innerRadius) / (l.gauge_fullCircle ? 1 : 2) + "px").attr("dy", "1.2em").text(l.gauge_label_show ? s.textForGaugeMinMax(l.gauge_max, true) : ""));
  }, r.prototype.initGauge = function() {
    var e = this.arcs;
    this.hasType("gauge") && (e.append("g").attr("class", D.chartArcsBackground), e.append("text").attr("class", D.chartArcsGaugeUnit).style("text-anchor", "middle").style("pointer-events", "none"), e.append("text").attr("class", D.chartArcsGaugeMin).style("text-anchor", "middle").style("pointer-events", "none"), e.append("text").attr("class", D.chartArcsGaugeMax).style("text-anchor", "middle").style("pointer-events", "none"));
  }, r.prototype.getGaugeLabelHeight = function() {
    return this.config.gauge_label_show ? 20 : 0;
  }, r.prototype.addToCache = function(e, n) {
    this.cache["$" + e] = n;
  }, r.prototype.getFromCache = function(e) {
    return this.cache["$" + e];
  }, r.prototype.resetCache = function() {
    var e = this;
    Object.keys(this.cache).filter(function(n) {
      return /^\$/.test(n);
    }).forEach(function(n) {
      delete e.cache[n];
    });
  }, r.prototype.hasCaches = function(e) {
    for (var n = 0; n < e.length; n++) if (!(e[n] in this.cache)) return false;
    return true;
  }, r.prototype.addCache = function(e, n) {
    this.cache[e] = this.cloneTarget(n);
  }, r.prototype.getCaches = function(e) {
    for (var n = [], a = 0; a < e.length; a++) e[a] in this.cache && n.push(this.cloneTarget(this.cache[e[a]]));
    return n;
  }, r.prototype.categoryName = function(e) {
    var n = this.config;
    return e < n.axis_x_categories.length ? n.axis_x_categories[e] : e;
  }, r.prototype.generateTargetClass = function(e) {
    return e || e === 0 ? ("-" + e).replace(/\s/g, "-") : "";
  }, r.prototype.generateClass = function(e, n) {
    return " " + e + " " + e + this.generateTargetClass(n);
  }, r.prototype.classText = function(e) {
    return this.generateClass(D.text, e.index);
  }, r.prototype.classTexts = function(e) {
    return this.generateClass(D.texts, e.id);
  }, r.prototype.classShape = function(e) {
    return this.generateClass(D.shape, e.index);
  }, r.prototype.classShapes = function(e) {
    return this.generateClass(D.shapes, e.id);
  }, r.prototype.classLine = function(e) {
    return this.classShape(e) + this.generateClass(D.line, e.id);
  }, r.prototype.classLines = function(e) {
    return this.classShapes(e) + this.generateClass(D.lines, e.id);
  }, r.prototype.classCircle = function(e) {
    return this.classShape(e) + this.generateClass(D.circle, e.index);
  }, r.prototype.classCircles = function(e) {
    return this.classShapes(e) + this.generateClass(D.circles, e.id);
  }, r.prototype.classBar = function(e) {
    return this.classShape(e) + this.generateClass(D.bar, e.index);
  }, r.prototype.classBars = function(e) {
    return this.classShapes(e) + this.generateClass(D.bars, e.id);
  }, r.prototype.classArc = function(e) {
    return this.classShape(e.data) + this.generateClass(D.arc, e.data.id);
  }, r.prototype.classArcs = function(e) {
    return this.classShapes(e.data) + this.generateClass(D.arcs, e.data.id);
  }, r.prototype.classArea = function(e) {
    return this.classShape(e) + this.generateClass(D.area, e.id);
  }, r.prototype.classAreas = function(e) {
    return this.classShapes(e) + this.generateClass(D.areas, e.id);
  }, r.prototype.classRegion = function(e, n) {
    return this.generateClass(D.region, n) + " " + ("class" in e ? e.class : "");
  }, r.prototype.classEvent = function(e) {
    return this.generateClass(D.eventRect, e.index);
  }, r.prototype.classTarget = function(e) {
    var n = this.config.data_classes[e], a = n ? " " + D.target + "-" + n : "";
    return this.generateClass(D.target, e) + a;
  }, r.prototype.classFocus = function(e) {
    return this.classFocused(e) + this.classDefocused(e);
  }, r.prototype.classFocused = function(e) {
    return " " + (0 <= this.focusedTargetIds.indexOf(e.id) ? D.focused : "");
  }, r.prototype.classDefocused = function(e) {
    return " " + (0 <= this.defocusedTargetIds.indexOf(e.id) ? D.defocused : "");
  }, r.prototype.classChartText = function(e) {
    return D.chartText + this.classTarget(e.id);
  }, r.prototype.classChartLine = function(e) {
    return D.chartLine + this.classTarget(e.id);
  }, r.prototype.classChartBar = function(e) {
    return D.chartBar + this.classTarget(e.id);
  }, r.prototype.classChartArc = function(e) {
    return D.chartArc + this.classTarget(e.data.id);
  }, r.prototype.getTargetSelectorSuffix = function(e) {
    var n = this.generateTargetClass(e);
    return window.CSS && window.CSS.escape ? window.CSS.escape(n) : n.replace(/([?!@#$%^&*()=+,.<>'":;\[\]\/|~`{}\\])/g, "\\$1");
  }, r.prototype.selectorTarget = function(e, n) {
    return (n || "") + "." + D.target + this.getTargetSelectorSuffix(e);
  }, r.prototype.selectorTargets = function(e, n) {
    var a = this;
    return (e = e || []).length ? e.map(function(c) {
      return a.selectorTarget(c, n);
    }) : null;
  }, r.prototype.selectorLegend = function(e) {
    return "." + D.legendItem + this.getTargetSelectorSuffix(e);
  }, r.prototype.selectorLegends = function(e) {
    var n = this;
    return e && e.length ? e.map(function(a) {
      return n.selectorLegend(a);
    }) : null;
  }, r.prototype.getClipPath = function(e) {
    return "url(" + (Ft(9) ? "" : document.URL.split("#")[0]) + "#" + e + ")";
  }, r.prototype.appendClip = function(e, n) {
    return e.append("clipPath").attr("id", n).append("rect");
  }, r.prototype.getAxisClipX = function(e) {
    var n = Math.max(30, this.margin.left);
    return e ? -(1 + n) : -(n - 1);
  }, r.prototype.getAxisClipY = function(e) {
    return e ? -20 : -this.margin.top;
  }, r.prototype.getXAxisClipX = function() {
    return this.getAxisClipX(!this.config.axis_rotated);
  }, r.prototype.getXAxisClipY = function() {
    return this.getAxisClipY(!this.config.axis_rotated);
  }, r.prototype.getYAxisClipX = function() {
    return this.config.axis_y_inner ? -1 : this.getAxisClipX(this.config.axis_rotated);
  }, r.prototype.getYAxisClipY = function() {
    return this.getAxisClipY(this.config.axis_rotated);
  }, r.prototype.getAxisClipWidth = function(e) {
    var n = Math.max(30, this.margin.left), a = Math.max(30, this.margin.right);
    return e ? this.width + 2 + n + a : this.margin.left + 20;
  }, r.prototype.getAxisClipHeight = function(e) {
    return (e ? this.margin.bottom : this.margin.top + this.height) + 20;
  }, r.prototype.getXAxisClipWidth = function() {
    return this.getAxisClipWidth(!this.config.axis_rotated);
  }, r.prototype.getXAxisClipHeight = function() {
    return this.getAxisClipHeight(!this.config.axis_rotated);
  }, r.prototype.getYAxisClipWidth = function() {
    return this.getAxisClipWidth(this.config.axis_rotated) + (this.config.axis_y_inner ? 20 : 0);
  }, r.prototype.getYAxisClipHeight = function() {
    return this.getAxisClipHeight(this.config.axis_rotated);
  }, r.prototype.generateColor = function() {
    var e = this.config, n = this.d3, a = e.data_colors, c = bt(e.color_pattern) ? e.color_pattern : n.schemeCategory10, p = e.data_color, t = [];
    return function(i) {
      var s, o = i.id || i.data && i.data.id || i;
      return a[o] instanceof Function ? s = a[o](i) : a[o] ? s = a[o] : (t.indexOf(o) < 0 && t.push(o), s = c[t.indexOf(o) % c.length], a[o] = s), p instanceof Function ? p(s, i) : s;
    };
  }, r.prototype.generateLevelColor = function() {
    var e = this.config, n = e.color_pattern, a = e.color_threshold, c = a.unit === "value", p = a.values && a.values.length ? a.values : [], t = a.max || 100;
    return bt(a) && bt(n) ? function(i) {
      for (var s = n[n.length - 1], o = 0; o < p.length; o++) if ((c ? i : 100 * i / t) < p[o]) {
        s = n[o];
        break;
      }
      return s;
    } : null;
  }, r.prototype.getDefaultConfig = function() {
    var e = { bindto: "#chart", svg_classname: void 0, size_width: void 0, size_height: void 0, padding_left: void 0, padding_right: void 0, padding_top: void 0, padding_bottom: void 0, resize_auto: true, zoom_enabled: false, zoom_initialRange: void 0, zoom_type: "scroll", zoom_disableDefaultBehavior: false, zoom_privileged: false, zoom_rescale: false, zoom_onzoom: function() {
    }, zoom_onzoomstart: function() {
    }, zoom_onzoomend: function() {
    }, zoom_x_min: void 0, zoom_x_max: void 0, interaction_brighten: true, interaction_enabled: true, onmouseover: function() {
    }, onmouseout: function() {
    }, onresize: function() {
    }, onresized: function() {
    }, oninit: function() {
    }, onrendered: function() {
    }, transition_duration: 350, data_epochs: "epochs", data_x: void 0, data_xs: {}, data_xFormat: "%Y-%m-%d", data_xLocaltime: true, data_xSort: true, data_idConverter: function(n) {
      return n;
    }, data_names: {}, data_classes: {}, data_groups: [], data_axes: {}, data_type: void 0, data_types: {}, data_labels: {}, data_order: "desc", data_regions: {}, data_color: void 0, data_colors: {}, data_hide: false, data_filter: void 0, data_selection_enabled: false, data_selection_grouped: false, data_selection_isselectable: function() {
      return true;
    }, data_selection_multiple: true, data_selection_draggable: false, data_stack_normalize: false, data_onclick: function() {
    }, data_onmouseover: function() {
    }, data_onmouseout: function() {
    }, data_onselected: function() {
    }, data_onunselected: function() {
    }, data_url: void 0, data_headers: void 0, data_json: void 0, data_rows: void 0, data_columns: void 0, data_mimeType: void 0, data_keys: void 0, data_empty_label_text: "", subchart_show: false, subchart_size_height: 60, subchart_axis_x_show: true, subchart_onbrush: function() {
    }, color_pattern: [], color_threshold: {}, legend_show: true, legend_hide: false, legend_position: "bottom", legend_inset_anchor: "top-left", legend_inset_x: 10, legend_inset_y: 0, legend_inset_step: void 0, legend_item_onclick: void 0, legend_item_onmouseover: void 0, legend_item_onmouseout: void 0, legend_equally: false, legend_padding: 0, legend_item_tile_width: 10, legend_item_tile_height: 10, axis_rotated: false, axis_x_show: true, axis_x_type: "indexed", axis_x_localtime: true, axis_x_categories: [], axis_x_tick_centered: false, axis_x_tick_format: void 0, axis_x_tick_culling: {}, axis_x_tick_culling_max: 10, axis_x_tick_count: void 0, axis_x_tick_fit: true, axis_x_tick_values: null, axis_x_tick_rotate: 0, axis_x_tick_outer: true, axis_x_tick_multiline: true, axis_x_tick_multilineMax: 0, axis_x_tick_width: null, axis_x_max: void 0, axis_x_min: void 0, axis_x_padding: {}, axis_x_height: void 0, axis_x_selection: void 0, axis_x_label: {}, axis_x_inner: void 0, axis_y_show: true, axis_y_type: "linear", axis_y_max: void 0, axis_y_min: void 0, axis_y_inverted: false, axis_y_center: void 0, axis_y_inner: void 0, axis_y_label: {}, axis_y_tick_format: void 0, axis_y_tick_outer: true, axis_y_tick_values: null, axis_y_tick_rotate: 0, axis_y_tick_count: void 0, axis_y_tick_time_type: void 0, axis_y_tick_time_interval: void 0, axis_y_padding: {}, axis_y_default: void 0, axis_y2_show: false, axis_y2_type: "linear", axis_y2_max: void 0, axis_y2_min: void 0, axis_y2_inverted: false, axis_y2_center: void 0, axis_y2_inner: void 0, axis_y2_label: {}, axis_y2_tick_format: void 0, axis_y2_tick_outer: true, axis_y2_tick_values: null, axis_y2_tick_count: void 0, axis_y2_padding: {}, axis_y2_default: void 0, grid_x_show: false, grid_x_type: "tick", grid_x_lines: [], grid_y_show: false, grid_y_lines: [], grid_y_ticks: 10, grid_focus_show: true, grid_lines_front: true, point_show: true, point_r: 2.5, point_sensitivity: 10, point_focus_expand_enabled: true, point_focus_expand_r: void 0, point_select_r: void 0, line_connectNull: false, line_step_type: "step", bar_width: void 0, bar_width_ratio: 0.6, bar_width_max: void 0, bar_zerobased: true, bar_space: 0, area_zerobased: true, area_above: false, pie_label_show: true, pie_label_format: void 0, pie_label_threshold: 0.05, pie_label_ratio: void 0, pie_expand: {}, pie_expand_duration: 50, pie_padAngle: 0, gauge_fullCircle: false, gauge_label_show: true, gauge_labelLine_show: true, gauge_label_format: void 0, gauge_min: 0, gauge_max: 100, gauge_startingAngle: -1 * Math.PI / 2, gauge_label_extents: void 0, gauge_units: void 0, gauge_width: void 0, gauge_arcs_minWidth: 5, gauge_expand: {}, gauge_expand_duration: 50, donut_label_show: true, donut_label_format: void 0, donut_label_threshold: 0.05, donut_label_ratio: void 0, donut_width: void 0, donut_title: "", donut_expand: {}, donut_expand_duration: 50, donut_padAngle: 0, spline_interpolation_type: "cardinal", stanford_lines: [], stanford_regions: [], stanford_texts: [], stanford_scaleMin: void 0, stanford_scaleMax: void 0, stanford_scaleWidth: void 0, stanford_scaleFormat: void 0, stanford_scaleValues: void 0, stanford_colors: void 0, stanford_padding: { top: 0, right: 0, bottom: 0, left: 0 }, regions: [], tooltip_show: true, tooltip_grouped: true, tooltip_order: void 0, tooltip_format_title: void 0, tooltip_format_name: void 0, tooltip_format_value: void 0, tooltip_horizontal: void 0, tooltip_position: void 0, tooltip_contents: function(n, a, c, p) {
      return this.getTooltipContent ? this.getTooltipContent(n, a, c, p) : "";
    }, tooltip_init_show: false, tooltip_init_x: 0, tooltip_init_position: { top: "0px", left: "50px" }, tooltip_onshow: function() {
    }, tooltip_onhide: function() {
    }, title_text: void 0, title_padding: { top: 0, right: 0, bottom: 0, left: 0 }, title_position: "top-center" };
    return Object.keys(this.additionalConfig).forEach(function(n) {
      e[n] = this.additionalConfig[n];
    }, this), e;
  }, r.prototype.additionalConfig = {}, r.prototype.loadConfig = function(e) {
    var n, a, c, p = this.config;
    Object.keys(p).forEach(function(t) {
      n = e, a = t.split("_"), c = (function i() {
        var s = a.shift();
        return s && n && typeof n == "object" && s in n ? (n = n[s], i()) : s ? void 0 : n;
      })(), pe(c) && (p[t] = c);
    });
  }, r.prototype.convertUrlToData = function(e, n, a, c, p) {
    var t, i = this, s = n || "csv", o = s === "json" ? (t = i.d3.json, i.convertJsonToData) : (t = s === "tsv" ? i.d3.tsv : i.d3.csv, i.convertXsvToData);
    t(e, a).then(function(l) {
      p.call(i, o.call(i, l, c));
    }).catch(function(l) {
      throw l;
    });
  }, r.prototype.convertXsvToData = function(e) {
    var n = e.columns;
    return e.length === 0 ? { keys: n, rows: [n.reduce(function(a, c) {
      var p;
      return Object.assign(a, ((p = {})[c] = null, p));
    }, {})] } : { keys: n, rows: [].concat(e) };
  }, r.prototype.convertJsonToData = function(e, n) {
    var a, c = this, p = [], t = n ? (n.x ? (a = n.value.concat(n.x), c.config.data_x = n.x) : a = n.value, p.push(a), e.forEach(function(i) {
      var s = [];
      a.forEach(function(o) {
        var l = c.findValueInJson(i, o);
        Ce(l) && (l = null), s.push(l);
      }), p.push(s);
    }), c.convertRowsToData(p)) : (Object.keys(e).forEach(function(i) {
      p.push([i].concat(e[i]));
    }), c.convertColumnsToData(p));
    return t;
  }, r.prototype.findValueInJson = function(e, n) {
    if (n in e) return e[n];
    for (var a = (n = (n = n.replace(/\[(\w+)\]/g, ".$1")).replace(/^\./, "")).split("."), c = 0; c < a.length; ++c) {
      var p = a[c];
      if (!(p in e)) return;
      e = e[p];
    }
    return e;
  }, r.prototype.convertRowsToData = function(e) {
    for (var n = [], a = e[0], c = 1; c < e.length; c++) {
      for (var p = {}, t = 0; t < e[c].length; t++) {
        if (Ce(e[c][t])) throw new Error("Source data is missing a component at (" + c + "," + t + ")!");
        p[a[t]] = e[c][t];
      }
      n.push(p);
    }
    return { keys: a, rows: n };
  }, r.prototype.convertColumnsToData = function(e) {
    for (var n = [], a = [], c = 0; c < e.length; c++) {
      for (var p = e[c][0], t = 1; t < e[c].length; t++) {
        if (Ce(n[t - 1]) && (n[t - 1] = {}), Ce(e[c][t])) throw new Error("Source data is missing a component at (" + c + "," + t + ")!");
        n[t - 1][p] = e[c][t];
      }
      a.push(p);
    }
    return { keys: a, rows: n };
  }, r.prototype.convertDataToTargets = function(e, n) {
    var a, c, p, t, i, s = this, o = s.config;
    if (Ie(e) ? t = Object.keys(e[0]) : (t = e.keys, e = e.rows), p = t.filter(s.isX, s), s.isStanfordGraphType()) {
      if (i = t.filter(s.isEpochs, s), c = t.filter(s.isNotXAndNotEpochs, s), p.length !== 1 || i.length !== 1 || c.length !== 1) throw new Error("You must define the 'x' key name and the 'epochs' for Stanford Diagrams");
    } else c = t.filter(s.isNotX, s);
    return c.forEach(function(l) {
      var u = s.getXKey(l);
      s.isCustomX() || s.isTimeSeries() ? 0 <= p.indexOf(u) ? s.data.xs[l] = (n && s.data.xs[l] ? s.data.xs[l] : []).concat(e.map(function(m) {
        return m[u];
      }).filter(Et).map(function(m, f) {
        return s.generateTargetX(m, l, f);
      })) : o.data_x ? s.data.xs[l] = s.getOtherTargetXs() : bt(o.data_xs) && (s.data.xs[l] = s.getXValuesOfXKey(u, s.data.targets)) : s.data.xs[l] = e.map(function(m, f) {
        return f;
      });
    }), c.forEach(function(l) {
      if (!s.data.xs[l]) throw new Error('x is not defined for id = "' + l + '".');
    }), (a = c.map(function(l, u) {
      var m = o.data_idConverter(l);
      return { id: m, id_org: l, values: e.map(function(f, _) {
        var w, S, k = f[s.getXKey(l)], x = f[l] === null || isNaN(f[l]) ? null : +f[l];
        return s.isCustomX() && s.isCategorized() && !Ce(k) ? (u === 0 && _ === 0 && (o.axis_x_categories = []), (w = o.axis_x_categories.indexOf(k)) === -1 && (w = o.axis_x_categories.length, o.axis_x_categories.push(k))) : w = s.generateTargetX(k, l, _), (Ce(f[l]) || s.data.xs[l].length <= _) && (w = void 0), S = { x: w, value: x, id: m }, s.isStanfordGraphType() && (S.epochs = f[i]), S;
      }).filter(function(f) {
        return pe(f.x);
      }) };
    })).forEach(function(l) {
      var u;
      o.data_xSort && (l.values = l.values.sort(function(m, f) {
        return (m.x || m.x === 0 ? m.x : 1 / 0) - (f.x || f.x === 0 ? f.x : 1 / 0);
      })), u = 0, l.values.forEach(function(m) {
        m.index = u++;
      }), s.data.xs[l.id].sort(function(m, f) {
        return m - f;
      });
    }), s.hasNegativeValue = s.hasNegativeValueInTargets(a), s.hasPositiveValue = s.hasPositiveValueInTargets(a), o.data_type && s.setTargetType(s.mapToIds(a).filter(function(l) {
      return !(l in o.data_types);
    }), o.data_type), a.forEach(function(l) {
      s.addCache(l.id_org, l);
    }), a;
  }, r.prototype.isEpochs = function(e) {
    var n = this.config;
    return n.data_epochs && e === n.data_epochs;
  }, r.prototype.isX = function(e) {
    var n, a, c, p = this.config;
    return p.data_x && e === p.data_x || bt(p.data_xs) && (n = p.data_xs, a = e, c = false, Object.keys(n).forEach(function(t) {
      n[t] === a && (c = true);
    }), c);
  }, r.prototype.isNotX = function(e) {
    return !this.isX(e);
  }, r.prototype.isNotXAndNotEpochs = function(e) {
    return !this.isX(e) && !this.isEpochs(e);
  }, r.prototype.isStackNormalized = function() {
    return this.config.data_stack_normalize && 0 < this.config.data_groups.length;
  }, r.prototype.isAxisNormalized = function(e) {
    var n = this;
    return !!n.isStackNormalized() && n.data.targets.filter(function(a) {
      return n.axis.getId(a.id) === e;
    }).some(function(a) {
      return n.isTargetNormalized(a.id);
    });
  }, r.prototype.isTargetNormalized = function(e) {
    return this.isStackNormalized() && this.config.data_groups.some(function(n) {
      return n.includes(e);
    });
  }, r.prototype.getXKey = function(e) {
    var n = this.config;
    return n.data_x ? n.data_x : bt(n.data_xs) ? n.data_xs[e] : null;
  }, r.prototype.getTotalPerIndex = function(e) {
    var n = this;
    if (!n.isStackNormalized()) return null;
    var a = n.getFromCache("getTotalPerIndex");
    if (a !== void 0) return a[e];
    var c = { y: [], y2: [] };
    return n.data.targets.filter(function(p) {
      return n.isTargetNormalized(p.id);
    }).filter(function(p) {
      return n.isTargetToShow(p.id);
    }).forEach(function(p) {
      var t = c[n.axis.getId(p.id)];
      p.values.forEach(function(i, s) {
        t[s] || (t[s] = 0), t[s] += De(i.value) ? i.value : 0;
      });
    }), n.addToCache("getTotalPerIndex", c), c[e];
  }, r.prototype.getTotalDataSum = function() {
    var e = this, n = e.getFromCache("getTotalDataSum");
    if (n !== void 0) return n;
    var a, c = (a = e.data.targets.filter(function(p) {
      return e.isTargetToShow(p.id);
    }).map(function(p) {
      return p.values;
    }), (Array.isArray(a) ? [].concat.apply([], a) : []).map(function(p) {
      return p.value;
    }).reduce(function(p, t) {
      return p + t;
    }, 0));
    return e.addToCache("getTotalDataSum", c), c;
  }, r.prototype.getXValuesOfXKey = function(e, n) {
    var a, c = this;
    return (n && bt(n) ? c.mapToIds(n) : []).forEach(function(p) {
      c.getXKey(p) === e && (a = c.data.xs[p]);
    }), a;
  }, r.prototype.getXValue = function(e, n) {
    return e in this.data.xs && this.data.xs[e] && Et(this.data.xs[e][n]) ? this.data.xs[e][n] : n;
  }, r.prototype.getOtherTargetXs = function() {
    var e = Object.keys(this.data.xs);
    return e.length ? this.data.xs[e[0]] : null;
  }, r.prototype.getOtherTargetX = function(e) {
    var n = this.getOtherTargetXs();
    return n && e < n.length ? n[e] : null;
  }, r.prototype.addXs = function(e) {
    var n = this;
    Object.keys(e).forEach(function(a) {
      n.config.data_xs[a] = e[a];
    });
  }, r.prototype.addName = function(e) {
    var n;
    return e && (n = this.config.data_names[e.id], e.name = n !== void 0 ? n : e.id), e;
  }, r.prototype.getValueOnIndex = function(e, n) {
    var a = e.filter(function(c) {
      return c.index === n;
    });
    return a.length ? a[0] : null;
  }, r.prototype.updateTargetX = function(e, n) {
    var a = this;
    e.forEach(function(c) {
      c.values.forEach(function(p, t) {
        p.x = a.generateTargetX(n[t], c.id, t);
      }), a.data.xs[c.id] = n;
    });
  }, r.prototype.updateTargetXs = function(e, n) {
    var a = this;
    e.forEach(function(c) {
      n[c.id] && a.updateTargetX([c], n[c.id]);
    });
  }, r.prototype.generateTargetX = function(e, n, a) {
    var c = this, p = c.isTimeSeries() ? e ? c.parseDate(e) : c.parseDate(c.getXValue(n, a)) : c.isCustomX() && !c.isCategorized() ? Et(e) ? +e : c.getXValue(n, a) : a;
    return p;
  }, r.prototype.cloneTarget = function(e) {
    return { id: e.id, id_org: e.id_org, values: e.values.map(function(n) {
      return { x: n.x, value: n.value, id: n.id };
    }) };
  }, r.prototype.getMaxDataCount = function() {
    return this.d3.max(this.data.targets, function(e) {
      return e.values.length;
    });
  }, r.prototype.mapToIds = function(e) {
    return e.map(function(n) {
      return n.id;
    });
  }, r.prototype.mapToTargetIds = function(e) {
    return e ? [].concat(e) : this.mapToIds(this.data.targets);
  }, r.prototype.hasTarget = function(e, n) {
    for (var a = this.mapToIds(e), c = 0; c < a.length; c++) if (a[c] === n) return true;
    return false;
  }, r.prototype.isTargetToShow = function(e) {
    return this.hiddenTargetIds.indexOf(e) < 0;
  }, r.prototype.isLegendToShow = function(e) {
    return this.hiddenLegendIds.indexOf(e) < 0;
  }, r.prototype.getTargetsToShow = function() {
    return this.filterTargetsToShow(this.data.targets);
  }, r.prototype.filterTargetsToShow = function(e) {
    var n = this;
    return e.filter(function(a) {
      return n.isTargetToShow(a.id);
    });
  }, r.prototype.getTargets = function() {
    return this.data.targets;
  }, r.prototype.mapTargetsToUniqueXs = function(e) {
    var n = this.d3.set(this.d3.merge(e.map(function(a) {
      return a.values.map(function(c) {
        return +c.x;
      });
    }))).values();
    return (n = this.isTimeSeries() ? n.map(function(a) {
      return /* @__PURE__ */ new Date(+a);
    }) : n.map(function(a) {
      return +a;
    })).sort(function(a, c) {
      return a < c ? -1 : c < a ? 1 : c <= a ? 0 : NaN;
    });
  }, r.prototype.addHiddenTargetIds = function(e) {
    e = e instanceof Array ? e : new Array(e);
    for (var n = 0; n < e.length; n++) this.hiddenTargetIds.indexOf(e[n]) < 0 && (this.hiddenTargetIds = this.hiddenTargetIds.concat(e[n]));
    this.resetCache();
  }, r.prototype.removeHiddenTargetIds = function(e) {
    this.hiddenTargetIds = this.hiddenTargetIds.filter(function(n) {
      return e.indexOf(n) < 0;
    }), this.resetCache();
  }, r.prototype.addHiddenLegendIds = function(e) {
    e = e instanceof Array ? e : new Array(e);
    for (var n = 0; n < e.length; n++) this.hiddenLegendIds.indexOf(e[n]) < 0 && (this.hiddenLegendIds = this.hiddenLegendIds.concat(e[n]));
  }, r.prototype.removeHiddenLegendIds = function(e) {
    this.hiddenLegendIds = this.hiddenLegendIds.filter(function(n) {
      return e.indexOf(n) < 0;
    });
  }, r.prototype.getValuesAsIdKeyed = function(e) {
    var n = {};
    return e.forEach(function(a) {
      n[a.id] = [], a.values.forEach(function(c) {
        n[a.id].push(c.value);
      });
    }), n;
  }, r.prototype.checkValueInTargets = function(e, n) {
    for (var a, c, p = Object.keys(e), t = 0; t < p.length; t++) for (c = e[p[t]].values, a = 0; a < c.length; a++) if (n(c[a].value)) return true;
    return false;
  }, r.prototype.hasNegativeValueInTargets = function(e) {
    return this.checkValueInTargets(e, function(n) {
      return n < 0;
    });
  }, r.prototype.hasPositiveValueInTargets = function(e) {
    return this.checkValueInTargets(e, function(n) {
      return 0 < n;
    });
  }, r.prototype.isOrderDesc = function() {
    var e = this.config;
    return typeof e.data_order == "string" && e.data_order.toLowerCase() === "desc";
  }, r.prototype.isOrderAsc = function() {
    var e = this.config;
    return typeof e.data_order == "string" && e.data_order.toLowerCase() === "asc";
  }, r.prototype.getOrderFunction = function() {
    var e = this.config, n = this.isOrderAsc(), a = this.isOrderDesc();
    if (n || a) {
      var c = function(t, i) {
        return t + Math.abs(i.value);
      };
      return function(t, i) {
        var s = t.values.reduce(c, 0), o = i.values.reduce(c, 0);
        return n ? o - s : s - o;
      };
    }
    if (de(e.data_order)) return e.data_order;
    if (Ie(e.data_order)) {
      var p = e.data_order;
      return function(t, i) {
        return p.indexOf(t.id) - p.indexOf(i.id);
      };
    }
  }, r.prototype.orderTargets = function(e) {
    var n = this.getOrderFunction();
    return n && e.sort(n), e;
  }, r.prototype.filterByIndex = function(e, n) {
    return this.d3.merge(e.map(function(a) {
      return a.values.filter(function(c) {
        return c.index === n;
      });
    }));
  }, r.prototype.filterByX = function(e, n) {
    return this.d3.merge(e.map(function(a) {
      return a.values;
    })).filter(function(a) {
      return a.x - n == 0;
    });
  }, r.prototype.filterRemoveNull = function(e) {
    return e.filter(function(n) {
      return Et(n.value);
    });
  }, r.prototype.filterByXDomain = function(e, n) {
    return e.map(function(a) {
      return { id: a.id, id_org: a.id_org, values: a.values.filter(function(c) {
        return n[0] <= c.x && c.x <= n[1];
      }) };
    });
  }, r.prototype.hasDataLabel = function() {
    var e = this.config;
    return !(typeof e.data_labels != "boolean" || !e.data_labels) || !(typeof e.data_labels != "object" || !bt(e.data_labels));
  }, r.prototype.getDataLabelLength = function(e, n, a) {
    var c = this, p = [0, 0];
    return c.selectChart.select("svg").selectAll(".dummy").data([e, n]).enter().append("text").text(function(t) {
      return c.dataLabelFormat(t.id)(t);
    }).each(function(t, i) {
      p[i] = 1.3 * xt(this)[a];
    }).remove(), p;
  }, r.prototype.isNoneArc = function(e) {
    return this.hasTarget(this.data.targets, e.id);
  }, r.prototype.isArc = function(e) {
    return "data" in e && this.hasTarget(this.data.targets, e.data.id);
  }, r.prototype.findClosestFromTargets = function(e, n) {
    var a = this, c = e.map(function(p) {
      return a.findClosest(p.values, n, a.config.tooltip_horizontal ? a.horizontalDistance.bind(a) : a.dist.bind(a), a.config.point_sensitivity);
    }).filter(function(p) {
      return p;
    });
    return c.length === 0 ? void 0 : c.length === 1 ? c[0] : a.findClosest(c, n, a.dist.bind(a));
  }, r.prototype.findClosestFromTargetsByX = function(e, n) {
    var a, c;
    return e.forEach(function(p) {
      p.values.forEach(function(t) {
        var i = Math.abs(n - t.x);
        (c === void 0 || i < c) && (a = t, c = i);
      });
    }), a;
  }, r.prototype.findClosest = function(e, n, a, c) {
    c === void 0 && (c = 1 / 0);
    var p, t = this;
    return e.filter(function(i) {
      return i && t.isBarType(i.id);
    }).forEach(function(i) {
      var s;
      p || (s = t.main.select("." + D.bars + t.getTargetSelectorSuffix(i.id) + " ." + D.bar + "-" + i.index).node(), t.isWithinBar(n, s) && (p = i));
    }), e.filter(function(i) {
      return i && !t.isBarType(i.id);
    }).forEach(function(i) {
      var s = a(i, n);
      s < c && (c = s, p = i);
    }), p;
  }, r.prototype.dist = function(e, n) {
    var a = this.config, c = a.axis_rotated ? 1 : 0, p = a.axis_rotated ? 0 : 1, t = this.circleY(e, e.index), i = this.x(e.x);
    return Math.sqrt(Math.pow(i - n[c], 2) + Math.pow(t - n[p], 2));
  }, r.prototype.horizontalDistance = function(e, n) {
    var a = this.config.axis_rotated ? 1 : 0, c = this.x(e.x);
    return Math.abs(c - n[a]);
  }, r.prototype.convertValuesToStep = function(e) {
    var n, a = [].concat(e);
    if (!this.isCategorized()) return e;
    for (n = e.length + 1; 0 < n; n--) a[n] = a[n - 1];
    return a[0] = { x: a[0].x - 1, value: a[0].value, id: a[0].id }, a[e.length + 1] = { x: a[e.length].x + 1, value: a[e.length].value, id: a[e.length].id }, a;
  }, r.prototype.getRatio = function(e, n, a) {
    a === void 0 && (a = false);
    var c, p = this, t = p.api, i = 0;
    return n && t.data.shown.call(t).length && (i = n.ratio || n.value, e === "arc" ? i = p.hasType("gauge") ? (n.endAngle - n.startAngle) / (Math.PI * (p.config.gauge_fullCircle ? 2 : 1)) : (c = p.getTotalDataSum(), n.value / c) : e === "index" && (c = p.getTotalPerIndex(p.axis.getId(n.id)), n.ratio = De(n.value) && c && 0 < c[n.index] ? n.value / c[n.index] : 0, i = n.ratio)), a && i ? 100 * i : i;
  }, r.prototype.updateDataAttributes = function(e, n) {
    var a = this.config["data_" + e];
    return n === void 0 || (Object.keys(n).forEach(function(c) {
      a[c] = n[c];
    }), this.redraw({ withLegend: true })), a;
  }, r.prototype.load = function(e, n) {
    var a = this;
    e && (n.filter && (e = e.filter(n.filter)), (n.type || n.types) && e.forEach(function(c) {
      var p = n.types && n.types[c.id] ? n.types[c.id] : n.type;
      a.setTargetType(c.id, p);
    }), a.data.targets.forEach(function(c) {
      for (var p = 0; p < e.length; p++) if (c.id === e[p].id) {
        c.values = e[p].values, e.splice(p, 1);
        break;
      }
    }), a.data.targets = a.data.targets.concat(e)), a.updateTargets(a.data.targets), a.redraw({ withUpdateOrgXDomain: true, withUpdateXDomain: true, withLegend: true }), n.done && n.done();
  }, r.prototype.loadFromArgs = function(e) {
    var n = this;
    n.resetCache(), e.data ? n.load(n.convertDataToTargets(e.data), e) : e.url ? n.convertUrlToData(e.url, e.mimeType, e.headers, e.keys, function(a) {
      n.load(n.convertDataToTargets(a), e);
    }) : e.json ? n.load(n.convertDataToTargets(n.convertJsonToData(e.json, e.keys)), e) : e.rows ? n.load(n.convertDataToTargets(n.convertRowsToData(e.rows)), e) : e.columns ? n.load(n.convertDataToTargets(n.convertColumnsToData(e.columns)), e) : n.load(null, e);
  }, r.prototype.unload = function(e, n) {
    var a = this;
    a.resetCache(), n = n || function() {
    }, (e = e.filter(function(c) {
      return a.hasTarget(a.data.targets, c);
    })) && e.length !== 0 ? (a.svg.selectAll(e.map(function(c) {
      return a.selectorTarget(c);
    })).transition().style("opacity", 0).remove().call(a.endall, n), e.forEach(function(c) {
      a.withoutFadeIn[c] = false, a.legend && a.legend.selectAll("." + D.legendItem + a.getTargetSelectorSuffix(c)).remove(), a.data.targets = a.data.targets.filter(function(p) {
        return p.id !== c;
      });
    })) : n();
  }, r.prototype.getYDomainMin = function(e) {
    var n, a, c, p, t, i, s = this, o = s.config, l = s.mapToIds(e), u = s.getValuesAsIdKeyed(e);
    if (0 < o.data_groups.length) {
      for (i = s.hasNegativeValueInTargets(e), n = 0; n < o.data_groups.length; n++) if ((p = o.data_groups[n].filter(function(m) {
        return 0 <= l.indexOf(m);
      })).length !== 0) for (c = p[0], i && u[c] && u[c].forEach(function(m, f) {
        u[c][f] = m < 0 ? m : 0;
      }), a = 1; a < p.length; a++) t = p[a], u[t] && u[t].forEach(function(m, f) {
        s.axis.getId(t) !== s.axis.getId(c) || !u[c] || i && 0 < +m || (u[c][f] += +m);
      });
    }
    return s.d3.min(Object.keys(u).map(function(m) {
      return s.d3.min(u[m]);
    }));
  }, r.prototype.getYDomainMax = function(e) {
    var n, a, c, p, t, i, s = this, o = s.config, l = s.mapToIds(e), u = s.getValuesAsIdKeyed(e);
    if (0 < o.data_groups.length) {
      for (i = s.hasPositiveValueInTargets(e), n = 0; n < o.data_groups.length; n++) if ((p = o.data_groups[n].filter(function(m) {
        return 0 <= l.indexOf(m);
      })).length !== 0) for (c = p[0], i && u[c] && u[c].forEach(function(m, f) {
        u[c][f] = 0 < m ? m : 0;
      }), a = 1; a < p.length; a++) t = p[a], u[t] && u[t].forEach(function(m, f) {
        s.axis.getId(t) !== s.axis.getId(c) || !u[c] || i && +m < 0 || (u[c][f] += +m);
      });
    }
    return s.d3.max(Object.keys(u).map(function(m) {
      return s.d3.max(u[m]);
    }));
  }, r.prototype.getYDomain = function(e, n, a) {
    var c = this, p = c.config;
    if (c.isAxisNormalized(n)) return [0, 100];
    var t, i, s, o, l, u, m, f, _, w, S, k = e.filter(function(dt) {
      return c.axis.getId(dt.id) === n;
    }), x = a ? c.filterByXDomain(k, a) : k, M = n === "y2" ? p.axis_y2_min : p.axis_y_min, I = n === "y2" ? p.axis_y2_max : p.axis_y_max, it = c.getYDomainMin(x), st = c.getYDomainMax(x), F = n === "y2" ? p.axis_y2_center : p.axis_y_center, B = c.hasType("bar", x) && p.bar_zerobased || c.hasType("area", x) && p.area_zerobased, Z = n === "y2" ? p.axis_y2_inverted : p.axis_y_inverted, J = c.hasDataLabel() && p.axis_rotated, X = c.hasDataLabel() && !p.axis_rotated, it = Et(M) ? M : !Et(I) || it < I ? it : I - 10, st = Et(I) ? I : !Et(M) || M < st ? st : M + 10;
    return x.length === 0 ? n === "y2" ? c.y2.domain() : c.y.domain() : (isNaN(it) && (it = 0), isNaN(st) && (st = it), it === st && (it < 0 ? st = 0 : it = 0), _ = 0 <= it && 0 <= st, w = it <= 0 && st <= 0, (Et(M) && _ || Et(I) && w) && (B = false), B && (_ && (it = 0), w && (st = 0)), s = o = 0.1 * (i = Math.abs(st - it)), F !== void 0 && (st = F + (l = Math.max(Math.abs(it), Math.abs(st))), it = F - l), J ? (u = c.getDataLabelLength(it, st, "width"), m = Kt(c.y.range()), s += i * ((f = [u[0] / m, u[1] / m])[1] / (1 - f[0] - f[1])), o += i * (f[0] / (1 - f[0] - f[1]))) : X && (u = c.getDataLabelLength(it, st, "height"), s += (S = c.getY(p["axis_" + n + "_type"], [0, p.axis_rotated ? c.width : c.height], [0, i]))(u[1]), o += S(u[0])), n === "y" && bt(p.axis_y_padding) && (s = c.axis.getPadding(p.axis_y_padding, "top", s, i), o = c.axis.getPadding(p.axis_y_padding, "bottom", o, i)), n === "y2" && bt(p.axis_y2_padding) && (s = c.axis.getPadding(p.axis_y2_padding, "top", s, i), o = c.axis.getPadding(p.axis_y2_padding, "bottom", o, i)), B && (_ && (o = it), w && (s = -st)), t = [it - o, st + s], Z ? t.reverse() : t);
  }, r.prototype.getXDomainMin = function(e) {
    var n = this, a = n.config;
    return pe(a.axis_x_min) ? n.isTimeSeries() ? this.parseDate(a.axis_x_min) : a.axis_x_min : n.d3.min(e, function(c) {
      return n.d3.min(c.values, function(p) {
        return p.x;
      });
    });
  }, r.prototype.getXDomainMax = function(e) {
    var n = this, a = n.config;
    return pe(a.axis_x_max) ? n.isTimeSeries() ? this.parseDate(a.axis_x_max) : a.axis_x_max : n.d3.max(e, function(c) {
      return n.d3.max(c.values, function(p) {
        return p.x;
      });
    });
  }, r.prototype.getXDomainPadding = function(e) {
    var n, a, c, p = this.config, t = e[1] - e[0], i = this.isCategorized() ? 0 : this.hasType("bar") ? 1 < (n = this.getMaxDataCount()) ? t / (n - 1) / 2 : 0.5 : 0.01 * t;
    return typeof p.axis_x_padding == "object" && bt(p.axis_x_padding) ? (a = Et(p.axis_x_padding.left) ? p.axis_x_padding.left : i, c = Et(p.axis_x_padding.right) ? p.axis_x_padding.right : i) : a = c = typeof p.axis_x_padding == "number" ? p.axis_x_padding : i, { left: a, right: c };
  }, r.prototype.getXDomain = function(e) {
    var n = this, a = [n.getXDomainMin(e), n.getXDomainMax(e)], c = a[0], p = a[1], t = n.getXDomainPadding(a), i = 0, s = 0;
    return c - p != 0 || n.isCategorized() || (p = n.isTimeSeries() ? (c = new Date(0.5 * c.getTime()), new Date(1.5 * p.getTime())) : (c = c === 0 ? 1 : 0.5 * c, p === 0 ? -1 : 1.5 * p)), !c && c !== 0 || (i = n.isTimeSeries() ? new Date(c.getTime() - t.left) : c - t.left), !p && p !== 0 || (s = n.isTimeSeries() ? new Date(p.getTime() + t.right) : p + t.right), [i, s];
  }, r.prototype.updateXDomain = function(e, n, a, c, p) {
    var t = this, i = t.config;
    return a && (t.x.domain(p || t.d3.extent(t.getXDomain(e))), t.orgXDomain = t.x.domain(), i.zoom_enabled && t.zoom.update(), t.subX.domain(t.x.domain()), t.brush && t.brush.updateScale(t.subX)), n && t.x.domain(p || (!t.brush || t.brush.empty() ? t.orgXDomain : t.brush.selectionAsValue())), c && t.x.domain(t.trimXDomain(t.x.orgDomain())), t.x.domain();
  }, r.prototype.trimXDomain = function(e) {
    var n = this.getZoomDomain(), a = n[0], c = n[1];
    return e[0] <= a && (e[1] = +e[1] + (a - e[0]), e[0] = a), c <= e[1] && (e[0] = e[0] - (e[1] - c), e[1] = c), e;
  }, r.prototype.drag = function(e) {
    var n, a, c, p, t, i, s, o, l = this, u = l.config, m = l.main, f = l.d3;
    l.hasArcType() || u.data_selection_enabled && u.data_selection_multiple && (n = l.dragStart[0], a = l.dragStart[1], c = e[0], p = e[1], t = Math.min(n, c), i = Math.max(n, c), s = u.data_selection_grouped ? l.margin.top : Math.min(a, p), o = u.data_selection_grouped ? l.height : Math.max(a, p), m.select("." + D.dragarea).attr("x", t).attr("y", s).attr("width", i - t).attr("height", o - s), m.selectAll("." + D.shapes).selectAll("." + D.shape).each(function(_, w) {
      if (u.data_selection_isselectable(_)) {
        var S, k, x, M, I, F, B = f.select(this), Z = B.classed(D.SELECTED), J = B.classed(D.INCLUDED), X = false;
        if (B.classed(D.circle)) S = +B.attr("cx"), k = +B.attr("cy"), I = l.togglePoint, X = t < S && S < i && s < k && k < o;
        else {
          if (!B.classed(D.bar)) return;
          S = (F = Le(this)).x, k = F.y, x = F.width, M = F.height, I = l.togglePath, X = !(i < S || S + x < t || o < k || k + M < s);
        }
        X ^ J && (B.classed(D.INCLUDED, !J), B.classed(D.SELECTED, !Z), I.call(l, !Z, B, _, w));
      }
    }));
  }, r.prototype.dragstart = function(e) {
    var n = this, a = n.config;
    n.hasArcType() || a.data_selection_enabled && (n.dragStart = e, n.main.select("." + D.chart).append("rect").attr("class", D.dragarea).style("opacity", 0.1), n.dragging = true);
  }, r.prototype.dragend = function() {
    var e = this, n = e.config;
    e.hasArcType() || n.data_selection_enabled && (e.main.select("." + D.dragarea).transition().duration(100).style("opacity", 0).remove(), e.main.selectAll("." + D.shape).classed(D.INCLUDED, false), e.dragging = false);
  }, r.prototype.getYFormat = function(e) {
    var n = this, a = e && !n.hasType("gauge") ? n.defaultArcValueFormat : n.yFormat, c = e && !n.hasType("gauge") ? n.defaultArcValueFormat : n.y2Format;
    return function(p, t, i) {
      return (n.axis.getId(i) === "y2" ? c : a).call(n, p, t);
    };
  }, r.prototype.yFormat = function(e) {
    var n = this.config;
    return (n.axis_y_tick_format ? n.axis_y_tick_format : this.defaultValueFormat)(e);
  }, r.prototype.y2Format = function(e) {
    var n = this.config;
    return (n.axis_y2_tick_format ? n.axis_y2_tick_format : this.defaultValueFormat)(e);
  }, r.prototype.defaultValueFormat = function(e) {
    return Et(e) ? +e : "";
  }, r.prototype.defaultArcValueFormat = function(e, n) {
    return (100 * n).toFixed(1) + "%";
  }, r.prototype.dataLabelFormat = function(e) {
    function n(p) {
      return Et(p) ? +p : "";
    }
    var a = this.config.data_labels, c = typeof a.format == "function" ? a.format : typeof a.format == "object" ? a.format[e] ? a.format[e] === true ? n : a.format[e] : function() {
      return "";
    } : n;
    return c;
  }, r.prototype.initGrid = function() {
    var e = this, n = e.config, a = e.d3;
    e.grid = e.main.append("g").attr("clip-path", e.clipPathForGrid).attr("class", D.grid), n.grid_x_show && e.grid.append("g").attr("class", D.xgrids), n.grid_y_show && e.grid.append("g").attr("class", D.ygrids), n.grid_focus_show && e.grid.append("g").attr("class", D.xgridFocus).append("line").attr("class", D.xgridFocus), e.xgrid = a.selectAll([]), n.grid_lines_front || e.initGridLines();
  }, r.prototype.initGridLines = function() {
    var e = this, n = e.d3;
    e.gridLines = e.main.append("g").attr("clip-path", e.clipPathForGrid).attr("class", D.grid + " " + D.gridLines), e.gridLines.append("g").attr("class", D.xgridLines), e.gridLines.append("g").attr("class", D.ygridLines), e.xgridLines = n.selectAll([]);
  }, r.prototype.updateXGrid = function(e) {
    var n = this, a = n.config, c = n.d3, p = n.generateGridData(a.grid_x_type, n.x), t = n.isCategorized() ? n.xAxis.tickOffset() : 0;
    n.xgridAttr = a.axis_rotated ? { x1: 0, x2: n.width, y1: function(o) {
      return n.x(o) - t;
    }, y2: function(o) {
      return n.x(o) - t;
    } } : { x1: function(o) {
      return n.x(o) + t;
    }, x2: function(o) {
      return n.x(o) + t;
    }, y1: 0, y2: n.height }, n.xgridAttr.opacity = function() {
      return +c.select(this).attr(a.axis_rotated ? "y1" : "x1") === (a.axis_rotated ? n.height : 0) ? 0 : 1;
    };
    var i = n.main.select("." + D.xgrids).selectAll("." + D.xgrid).data(p), s = i.enter().append("line").attr("class", D.xgrid).attr("x1", n.xgridAttr.x1).attr("x2", n.xgridAttr.x2).attr("y1", n.xgridAttr.y1).attr("y2", n.xgridAttr.y2).style("opacity", 0);
    n.xgrid = s.merge(i), e || n.xgrid.attr("x1", n.xgridAttr.x1).attr("x2", n.xgridAttr.x2).attr("y1", n.xgridAttr.y1).attr("y2", n.xgridAttr.y2).style("opacity", n.xgridAttr.opacity), i.exit().remove();
  }, r.prototype.updateYGrid = function() {
    var e = this, n = e.config, a = e.yAxis.tickValues() || e.y.ticks(n.grid_y_ticks), c = e.main.select("." + D.ygrids).selectAll("." + D.ygrid).data(a), p = c.enter().append("line").attr("class", D.ygrid);
    e.ygrid = p.merge(c), e.ygrid.attr("x1", n.axis_rotated ? e.y : 0).attr("x2", n.axis_rotated ? e.y : e.width).attr("y1", n.axis_rotated ? 0 : e.y).attr("y2", n.axis_rotated ? e.height : e.y), c.exit().remove(), e.smoothLines(e.ygrid, "grid");
  }, r.prototype.gridTextAnchor = function(e) {
    return e.position ? e.position : "end";
  }, r.prototype.gridTextDx = function(e) {
    return e.position === "start" ? 4 : e.position === "middle" ? 0 : -4;
  }, r.prototype.xGridTextX = function(e) {
    return e.position === "start" ? -this.height : e.position === "middle" ? -this.height / 2 : 0;
  }, r.prototype.yGridTextX = function(e) {
    return e.position === "start" ? 0 : e.position === "middle" ? this.width / 2 : this.width;
  }, r.prototype.updateGrid = function(e) {
    var n, a, c, p, t = this, i = t.main, s = t.config, o = t.xv.bind(t), l = t.yv.bind(t), u = t.xGridTextX.bind(t), m = t.yGridTextX.bind(t);
    t.grid.style("visibility", t.hasArcType() ? "hidden" : "visible"), i.select("line." + D.xgridFocus).style("visibility", "hidden"), s.grid_x_show && t.updateXGrid(), (a = (n = i.select("." + D.xgridLines).selectAll("." + D.xgridLine).data(s.grid_x_lines)).enter().append("g").attr("class", function(f) {
      return D.xgridLine + (f.class ? " " + f.class : "");
    })).append("line").attr("x1", s.axis_rotated ? 0 : o).attr("x2", s.axis_rotated ? t.width : o).attr("y1", s.axis_rotated ? o : 0).attr("y2", s.axis_rotated ? o : t.height).style("opacity", 0), a.append("text").attr("text-anchor", t.gridTextAnchor).attr("transform", s.axis_rotated ? "" : "rotate(-90)").attr("x", s.axis_rotated ? m : u).attr("y", o).attr("dx", t.gridTextDx).attr("dy", -5).style("opacity", 0), t.xgridLines = a.merge(n), n.exit().transition().duration(e).style("opacity", 0).remove(), s.grid_y_show && t.updateYGrid(), (p = (c = i.select("." + D.ygridLines).selectAll("." + D.ygridLine).data(s.grid_y_lines)).enter().append("g").attr("class", function(f) {
      return D.ygridLine + (f.class ? " " + f.class : "");
    })).append("line").attr("x1", s.axis_rotated ? l : 0).attr("x2", s.axis_rotated ? l : t.width).attr("y1", s.axis_rotated ? 0 : l).attr("y2", s.axis_rotated ? t.height : l).style("opacity", 0), p.append("text").attr("text-anchor", t.gridTextAnchor).attr("transform", s.axis_rotated ? "rotate(-90)" : "").attr("x", s.axis_rotated ? u : m).attr("y", l).attr("dx", t.gridTextDx).attr("dy", -5).style("opacity", 0), t.ygridLines = p.merge(c), t.ygridLines.select("line").transition().duration(e).attr("x1", s.axis_rotated ? l : 0).attr("x2", s.axis_rotated ? l : t.width).attr("y1", s.axis_rotated ? 0 : l).attr("y2", s.axis_rotated ? t.height : l).style("opacity", 1), t.ygridLines.select("text").transition().duration(e).attr("x", s.axis_rotated ? t.xGridTextX.bind(t) : t.yGridTextX.bind(t)).attr("y", l).text(function(f) {
      return f.text;
    }).style("opacity", 1), c.exit().transition().duration(e).style("opacity", 0).remove();
  }, r.prototype.redrawGrid = function(e, n) {
    var a = this, c = a.config, p = a.xv.bind(a), t = a.xgridLines.select("line"), i = a.xgridLines.select("text");
    return [(e ? t.transition(n) : t).attr("x1", c.axis_rotated ? 0 : p).attr("x2", c.axis_rotated ? a.width : p).attr("y1", c.axis_rotated ? p : 0).attr("y2", c.axis_rotated ? p : a.height).style("opacity", 1), (e ? i.transition(n) : i).attr("x", c.axis_rotated ? a.yGridTextX.bind(a) : a.xGridTextX.bind(a)).attr("y", p).text(function(s) {
      return s.text;
    }).style("opacity", 1)];
  }, r.prototype.showXGridFocus = function(e) {
    var n = this, a = n.config, c = e.filter(function(i) {
      return i && Et(i.value);
    }), p = n.main.selectAll("line." + D.xgridFocus), t = n.xx.bind(n);
    a.tooltip_show && (n.hasType("stanford") || n.hasArcType() || (p.style("visibility", "visible").data([c[0]]).attr(a.axis_rotated ? "y1" : "x1", t).attr(a.axis_rotated ? "y2" : "x2", t), n.smoothLines(p, "grid")));
  }, r.prototype.hideXGridFocus = function() {
    this.main.select("line." + D.xgridFocus).style("visibility", "hidden");
  }, r.prototype.updateXgridFocus = function() {
    var e = this.config;
    this.main.select("line." + D.xgridFocus).attr("x1", e.axis_rotated ? 0 : -10).attr("x2", e.axis_rotated ? this.width : -10).attr("y1", e.axis_rotated ? -10 : 0).attr("y2", e.axis_rotated ? -10 : this.height);
  }, r.prototype.generateGridData = function(e, n) {
    var a, c, p, t, i = [], s = this.main.select("." + D.axisX).selectAll(".tick").size();
    if (e === "year") for (c = (a = this.getXDomain())[0].getFullYear(), p = a[1].getFullYear(), t = c; t <= p; t++) i.push(/* @__PURE__ */ new Date(t + "-01-01 00:00:00"));
    else (i = n.ticks(10)).length > s && (i = i.filter(function(o) {
      return ("" + o).indexOf(".") < 0;
    }));
    return i;
  }, r.prototype.getGridFilterToRemove = function(e) {
    return e ? function(n) {
      var a = false;
      return [].concat(e).forEach(function(c) {
        ("value" in c && n.value === c.value || "class" in c && n.class === c.class) && (a = true);
      }), a;
    } : function() {
      return true;
    };
  }, r.prototype.removeGridLines = function(e, n) {
    function a(s) {
      return !p(s);
    }
    var c = this.config, p = this.getGridFilterToRemove(e), t = n ? D.xgridLines : D.ygridLines, i = n ? D.xgridLine : D.ygridLine;
    this.main.select("." + t).selectAll("." + i).filter(p).transition().duration(c.transition_duration).style("opacity", 0).remove(), n ? c.grid_x_lines = c.grid_x_lines.filter(a) : c.grid_y_lines = c.grid_y_lines.filter(a);
  }, r.prototype.initEventRect = function() {
    var e = this, n = e.config;
    e.main.select("." + D.chart).append("g").attr("class", D.eventRects).style("fill-opacity", 0), e.eventRect = e.main.select("." + D.eventRects).append("rect").attr("class", D.eventRect), n.zoom_enabled && e.zoom && (e.eventRect.call(e.zoom).on("dblclick.zoom", null), n.zoom_initialRange && e.eventRect.transition().duration(0).call(e.zoom.transform, e.zoomTransform(n.zoom_initialRange)));
  }, r.prototype.redrawEventRect = function() {
    var e = this, n = e.d3, a = e.config;
    function c() {
      e.svg.select("." + D.eventRect).style("cursor", null), e.hideXGridFocus(), e.hideTooltip(), e.unexpandCircles(), e.unexpandBars();
    }
    function p(i, s) {
      return s && (e.isBarType(s.id) || e.dist(s, i) < a.point_sensitivity);
    }
    function t(i) {
      return i ? e.addName(Object.assign({}, i)) : null;
    }
    e.main.select("." + D.eventRects).style("cursor", a.zoom_enabled ? a.axis_rotated ? "ns-resize" : "ew-resize" : null), e.eventRect.attr("x", 0).attr("y", 0).attr("width", e.width).attr("height", e.height).on("mouseout", a.interaction_enabled ? function() {
      a && (e.hasArcType() || (e.mouseover && (a.data_onmouseout.call(e.api, e.mouseover), e.mouseover = void 0), c()));
    } : null).on("mousemove", a.interaction_enabled ? function() {
      if (!e.dragging) {
        var i = e.getTargetsToShow();
        if (!e.hasArcType(i)) {
          var s, o, l, u = n.mouse(this), m = t(e.findClosestFromTargets(i, u)), f = p(u, m);
          if (!e.mouseover || m && m.id === e.mouseover.id && m.index === e.mouseover.index || (a.data_onmouseout.call(e.api, e.mouseover), e.mouseover = void 0), m && !e.mouseover && (a.data_onmouseover.call(e.api, m), e.mouseover = m), e.svg.select("." + D.eventRect).style("cursor", f ? "pointer" : null), !a.tooltip_grouped || e.hasType("stanford", i) ? m && (s = [m]) : (l = void 0, (l = m || (o = a.axis_rotated ? u[1] : u[0], e.findClosestFromTargetsByX(i, e.x.invert(o)))) && (s = e.filterByX(i, l.x))), !s || s.length === 0) return c();
          s = s.map(t), e.showTooltip(s, this), a.point_focus_expand_enabled && (e.unexpandCircles(), s.forEach(function(_) {
            e.expandCircles(_.index, _.id, false);
          })), e.unexpandBars(), s.forEach(function(_) {
            e.expandBars(_.index, _.id, false);
          }), e.showXGridFocus(s);
        }
      }
    } : null).on("click", a.interaction_enabled ? function() {
      var i, s, o, l = e.getTargetsToShow();
      e.hasArcType(l) || (i = n.mouse(this), s = t(e.findClosestFromTargets(l, i)), p(i, s) && ((!a.data_selection_grouped || e.isStanfordType(s) ? [s] : e.filterByX(l, s.x)).forEach(function(u) {
        e.main.selectAll("." + D.shapes + e.getTargetSelectorSuffix(u.id)).selectAll("." + D.shape + "-" + u.index).each(function() {
          (a.data_selection_grouped || e.isWithinShape(this, u)) && e.toggleShape(this, u, u.index);
        });
      }), s && (o = e.main.selectAll("." + D.shapes + e.getTargetSelectorSuffix(s.id)).select("." + D.shape + "-" + s.index), a.data_onclick.call(e.api, s, o.node()))));
    } : null).call(a.interaction_enabled && a.data_selection_draggable && e.drag ? n.drag().on("drag", function() {
      e.drag(n.mouse(this));
    }).on("start", function() {
      e.dragstart(n.mouse(this));
    }).on("end", function() {
      e.dragend();
    }) : function() {
    });
  }, r.prototype.getMousePosition = function(e) {
    return [this.x(e.x), this.getYScale(e.id)(e.value)];
  }, r.prototype.dispatchEvent = function(e, n) {
    var a = "." + D.eventRect, c = this.main.select(a).node(), p = c.getBoundingClientRect(), t = p.left + (n ? n[0] : 0), i = p.top + (n ? n[1] : 0), s = document.createEvent("MouseEvents");
    s.initMouseEvent(e, true, true, window, 0, t, i, t, i, false, false, false, false, 0, null), c.dispatchEvent(s);
  }, r.prototype.initLegend = function() {
    var e = this;
    if (e.legendItemTextBox = {}, e.legendHasRendered = false, e.legend = e.svg.append("g").attr("transform", e.getTranslate("legend")), !e.config.legend_show) return e.legend.style("visibility", "hidden"), void (e.hiddenLegendIds = e.mapToIds(e.data.targets));
    e.updateLegendWithDefaults();
  }, r.prototype.updateLegendWithDefaults = function() {
    this.updateLegend(this.mapToIds(this.data.targets), { withTransform: false, withTransitionForTransform: false, withTransition: false });
  }, r.prototype.updateSizeForLegend = function(e, n) {
    var a = this, c = a.config, p = { top: a.isLegendTop ? a.getCurrentPaddingTop() + c.legend_inset_y + 5.5 : a.currentHeight - e - a.getCurrentPaddingBottom() - c.legend_inset_y, left: a.isLegendLeft ? a.getCurrentPaddingLeft() + c.legend_inset_x + 0.5 : a.currentWidth - n - a.getCurrentPaddingRight() - c.legend_inset_x + 0.5 };
    a.margin3 = { top: a.isLegendRight ? 0 : a.isLegendInset ? p.top : a.currentHeight - e, right: NaN, bottom: 0, left: a.isLegendRight ? a.currentWidth - n : a.isLegendInset ? p.left : 0 };
  }, r.prototype.transformLegend = function(e) {
    (e ? this.legend.transition() : this.legend).attr("transform", this.getTranslate("legend"));
  }, r.prototype.updateLegendStep = function(e) {
    this.legendStep = e;
  }, r.prototype.updateLegendItemWidth = function(e) {
    this.legendItemWidth = e;
  }, r.prototype.updateLegendItemHeight = function(e) {
    this.legendItemHeight = e;
  }, r.prototype.getLegendWidth = function() {
    var e = this;
    return e.config.legend_show ? e.isLegendRight || e.isLegendInset ? e.legendItemWidth * (e.legendStep + 1) : e.currentWidth : 0;
  }, r.prototype.getLegendHeight = function() {
    var e = this, n = 0;
    return e.config.legend_show && (n = e.isLegendRight ? e.currentHeight : Math.max(20, e.legendItemHeight) * (e.legendStep + 1)), n;
  }, r.prototype.opacityForLegend = function(e) {
    return e.classed(D.legendItemHidden) ? null : 1;
  }, r.prototype.opacityForUnfocusedLegend = function(e) {
    return e.classed(D.legendItemHidden) ? null : 0.3;
  }, r.prototype.toggleFocusLegend = function(e, n) {
    var a = this;
    e = a.mapToTargetIds(e), a.legend.selectAll("." + D.legendItem).filter(function(c) {
      return 0 <= e.indexOf(c);
    }).classed(D.legendItemFocused, n).transition().duration(100).style("opacity", function() {
      return (n ? a.opacityForLegend : a.opacityForUnfocusedLegend).call(a, a.d3.select(this));
    });
  }, r.prototype.revertLegend = function() {
    var e = this, n = e.d3;
    e.legend.selectAll("." + D.legendItem).classed(D.legendItemFocused, false).transition().duration(100).style("opacity", function() {
      return e.opacityForLegend(n.select(this));
    });
  }, r.prototype.showLegend = function(e) {
    var n = this, a = n.config;
    a.legend_show || (a.legend_show = true, n.legend.style("visibility", "visible"), n.legendHasRendered || n.updateLegendWithDefaults()), n.removeHiddenLegendIds(e), n.legend.selectAll(n.selectorLegends(e)).style("visibility", "visible").transition().style("opacity", function() {
      return n.opacityForLegend(n.d3.select(this));
    });
  }, r.prototype.hideLegend = function(e) {
    var n = this, a = n.config;
    a.legend_show && oe(e) && (a.legend_show = false, n.legend.style("visibility", "hidden")), n.addHiddenLegendIds(e), n.legend.selectAll(n.selectorLegends(e)).style("opacity", 0).style("visibility", "hidden");
  }, r.prototype.clearLegendItemTextBoxCache = function() {
    this.legendItemTextBox = {};
  }, r.prototype.updateLegend = function(e, n, a) {
    var c, p, t, i, s, o, l, u, m, f, _, w, S, k, x, M, I = this, F = I.config, B = 4, Z = 10, J = 0, X = 0, it = 10, st = F.legend_item_tile_width + 5, dt = 0, wt = {}, et = {}, Pt = {}, ee = [0], vt = {}, Gt = 0;
    function Vt(pt, Ht, Oe) {
      var ve, Nt, ae, ye, ke = Oe === 0, le = Oe === e.length - 1, Pe = (ae = pt, ye = Ht, I.legendItemTextBox[ye] || (I.legendItemTextBox[ye] = I.getTextRect(ae.textContent, D.legendItem, ae)), I.legendItemTextBox[ye]), He = Pe.width + st + (!le || I.isLegendRight || I.isLegendInset ? Z : 0) + F.legend_padding, ue = Pe.height + B, L = I.isLegendRight || I.isLegendInset ? ue : He, O = I.isLegendRight || I.isLegendInset ? I.getLegendHeight() : I.getLegendWidth();
      function G($, ct) {
        ct || (ve = (O - dt - L) / 2) < it && (ve = (O - L) / 2, dt = 0, Gt++), vt[$] = Gt, ee[Gt] = I.isLegendInset ? 10 : ve, wt[$] = dt, dt += L;
      }
      ke && (X = J = Gt = dt = 0), !F.legend_show || I.isLegendToShow(Ht) ? (et[Ht] = He, Pt[Ht] = ue, (!J || J <= He) && (J = He), (!X || X <= ue) && (X = ue), Nt = I.isLegendRight || I.isLegendInset ? X : J, F.legend_equally ? (Object.keys(et).forEach(function($) {
        et[$] = J;
      }), Object.keys(Pt).forEach(function($) {
        Pt[$] = X;
      }), (ve = (O - Nt * e.length) / 2) < it ? (Gt = dt = 0, e.forEach(function($) {
        G($);
      })) : G(Ht, true)) : G(Ht)) : et[Ht] = Pt[Ht] = vt[Ht] = wt[Ht] = 0;
    }
    e = e.filter(function(pt) {
      return !pe(F.data_names[pt]) || F.data_names[pt] !== null;
    }), _ = q(n = n || {}, "withTransition", true), w = q(n, "withTransitionForTransform", true), I.isLegendInset && (Gt = F.legend_inset_step ? F.legend_inset_step : e.length, I.updateLegendStep(Gt)), i = I.isLegendRight ? (c = function(pt) {
      return J * vt[pt];
    }, function(pt) {
      return ee[vt[pt]] + wt[pt];
    }) : I.isLegendInset ? (c = function(pt) {
      return J * vt[pt] + 10;
    }, function(pt) {
      return ee[vt[pt]] + wt[pt];
    }) : (c = function(pt) {
      return ee[vt[pt]] + wt[pt];
    }, function(pt) {
      return X * vt[pt];
    }), p = function(pt, Ht) {
      return c(pt, Ht) + 4 + F.legend_item_tile_width;
    }, s = function(pt, Ht) {
      return i(pt, Ht) + 9;
    }, t = function(pt, Ht) {
      return c(pt, Ht);
    }, o = function(pt, Ht) {
      return i(pt, Ht) - 5;
    }, l = function(pt, Ht) {
      return c(pt, Ht) - 2;
    }, u = function(pt, Ht) {
      return c(pt, Ht) - 2 + F.legend_item_tile_width;
    }, m = function(pt, Ht) {
      return i(pt, Ht) + 4;
    }, (f = I.legend.selectAll("." + D.legendItem).data(e).enter().append("g").attr("class", function(pt) {
      return I.generateClass(D.legendItem, pt);
    }).style("visibility", function(pt) {
      return I.isLegendToShow(pt) ? "visible" : "hidden";
    }).style("cursor", function() {
      return F.interaction_enabled ? "pointer" : "auto";
    }).on("click", F.interaction_enabled ? function(pt) {
      F.legend_item_onclick ? F.legend_item_onclick.call(I, pt) : I.d3.event.altKey ? (I.api.hide(), I.api.show(pt)) : (I.api.toggle(pt), I.isTargetToShow(pt) ? I.api.focus(pt) : I.api.revert());
    } : null).on("mouseover", F.interaction_enabled ? function(pt) {
      F.legend_item_onmouseover ? F.legend_item_onmouseover.call(I, pt) : (I.d3.select(this).classed(D.legendItemFocused, true), !I.transiting && I.isTargetToShow(pt) && I.api.focus(pt));
    } : null).on("mouseout", F.interaction_enabled ? function(pt) {
      F.legend_item_onmouseout ? F.legend_item_onmouseout.call(I, pt) : (I.d3.select(this).classed(D.legendItemFocused, false), I.api.revert());
    } : null)).append("text").text(function(pt) {
      return pe(F.data_names[pt]) ? F.data_names[pt] : pt;
    }).each(function(pt, Ht) {
      Vt(this, pt, Ht);
    }).style("pointer-events", "none").attr("x", I.isLegendRight || I.isLegendInset ? p : -200).attr("y", I.isLegendRight || I.isLegendInset ? -200 : s), f.append("rect").attr("class", D.legendItemEvent).style("fill-opacity", 0).attr("x", I.isLegendRight || I.isLegendInset ? t : -200).attr("y", I.isLegendRight || I.isLegendInset ? -200 : o), f.append("line").attr("class", D.legendItemTile).style("stroke", I.color).style("pointer-events", "none").attr("x1", I.isLegendRight || I.isLegendInset ? l : -200).attr("y1", I.isLegendRight || I.isLegendInset ? -200 : m).attr("x2", I.isLegendRight || I.isLegendInset ? u : -200).attr("y2", I.isLegendRight || I.isLegendInset ? -200 : m).attr("stroke-width", F.legend_item_tile_height), M = I.legend.select("." + D.legendBackground + " rect"), I.isLegendInset && 0 < J && M.size() === 0 && (M = I.legend.insert("g", "." + D.legendItem).attr("class", D.legendBackground).append("rect")), S = I.legend.selectAll("text").data(e).text(function(pt) {
      return pe(F.data_names[pt]) ? F.data_names[pt] : pt;
    }).each(function(pt, Ht) {
      Vt(this, pt, Ht);
    }), (_ ? S.transition() : S).attr("x", p).attr("y", s), k = I.legend.selectAll("rect." + D.legendItemEvent).data(e), (_ ? k.transition() : k).attr("width", function(pt) {
      return et[pt];
    }).attr("height", function(pt) {
      return Pt[pt];
    }).attr("x", t).attr("y", o), x = I.legend.selectAll("line." + D.legendItemTile).data(e), (_ ? x.transition() : x).style("stroke", I.levelColor ? function(pt) {
      return I.levelColor(I.cache[pt].values.reduce(function(Ht, Oe) {
        return Ht + Oe.value;
      }, 0));
    } : I.color).attr("x1", l).attr("y1", m).attr("x2", u).attr("y2", m), M && (_ ? M.transition() : M).attr("height", I.getLegendHeight() - 12).attr("width", J * (Gt + 1) + 10), I.legend.selectAll("." + D.legendItem).classed(D.legendItemHidden, function(pt) {
      return !I.isTargetToShow(pt);
    }), I.updateLegendItemWidth(J), I.updateLegendItemHeight(X), I.updateLegendStep(Gt), I.updateSizes(), I.updateScales(), I.updateSvgSize(), I.transformAll(w, a), I.legendHasRendered = true;
  }, r.prototype.initRegion = function() {
    this.region = this.main.append("g").attr("clip-path", this.clipPath).attr("class", D.regions);
  }, r.prototype.updateRegion = function(e) {
    var n = this, a = n.config;
    n.region.style("visibility", n.hasArcType() ? "hidden" : "visible");
    var c = n.main.select("." + D.regions).selectAll("." + D.region).data(a.regions), p = c.enter().append("g");
    p.append("rect").attr("x", n.regionX.bind(n)).attr("y", n.regionY.bind(n)).attr("width", n.regionWidth.bind(n)).attr("height", n.regionHeight.bind(n)).style("fill-opacity", function(t) {
      return Et(t.opacity) ? t.opacity : 0.1;
    }), p.append("text").text(n.labelRegion.bind(n)), n.mainRegion = p.merge(c).attr("class", n.classRegion.bind(n)), c.exit().transition().duration(e).style("opacity", 0).remove();
  }, r.prototype.redrawRegion = function(e, n) {
    var a = this, c = a.mainRegion, p = a.mainRegion.selectAll("text");
    return [(e ? c.transition(n) : c).attr("x", a.regionX.bind(a)).attr("y", a.regionY.bind(a)).attr("width", a.regionWidth.bind(a)).attr("height", a.regionHeight.bind(a)).style("fill-opacity", function(t) {
      return Et(t.opacity) ? t.opacity : 0.1;
    }), (e ? p.transition(n) : p).attr("x", a.labelOffsetX.bind(a)).attr("y", a.labelOffsetY.bind(a)).attr("transform", a.labelTransform.bind(a)).attr("style", "text-anchor: left;")];
  }, r.prototype.regionX = function(e) {
    var n = this, a = n.config, c = e.axis === "y" ? n.y : n.y2, p = e.axis === "y" || e.axis === "y2" ? a.axis_rotated && "start" in e ? c(e.start) : 0 : !a.axis_rotated && "start" in e ? n.x(n.isTimeSeries() ? n.parseDate(e.start) : e.start) : 0;
    return p;
  }, r.prototype.regionY = function(e) {
    var n = this, a = n.config, c = e.axis === "y" ? n.y : n.y2, p = e.axis === "y" || e.axis === "y2" ? !a.axis_rotated && "end" in e ? c(e.end) : 0 : a.axis_rotated && "start" in e ? n.x(n.isTimeSeries() ? n.parseDate(e.start) : e.start) : 0;
    return p;
  }, r.prototype.regionWidth = function(e) {
    var n = this, a = n.config, c = n.regionX(e), p = e.axis === "y" ? n.y : n.y2, t = e.axis === "y" || e.axis === "y2" ? a.axis_rotated && "end" in e ? p(e.end) : n.width : !a.axis_rotated && "end" in e ? n.x(n.isTimeSeries() ? n.parseDate(e.end) : e.end) : n.width;
    return t < c ? 0 : t - c;
  }, r.prototype.regionHeight = function(e) {
    var n = this, a = n.config, c = this.regionY(e), p = e.axis === "y" ? n.y : n.y2, t = e.axis === "y" || e.axis === "y2" ? !a.axis_rotated && "start" in e ? p(e.start) : n.height : a.axis_rotated && "end" in e ? n.x(n.isTimeSeries() ? n.parseDate(e.end) : e.end) : n.height;
    return t < c ? 0 : t - c;
  }, r.prototype.isRegionOnX = function(e) {
    return !e.axis || e.axis === "x";
  }, r.prototype.labelRegion = function(e) {
    return "label" in e ? e.label : "";
  }, r.prototype.labelTransform = function(e) {
    return "vertical" in e && e.vertical ? "rotate(90)" : "";
  }, r.prototype.labelOffsetX = function(e) {
    var n = "paddingX" in e ? e.paddingX : 3, a = "paddingY" in e ? e.paddingY : 3;
    return "vertical" in e && e.vertical ? this.regionY(e) + a : this.regionX(e) + n;
  }, r.prototype.labelOffsetY = function(e) {
    var n = "paddingX" in e ? e.paddingX : 3, a = "paddingY" in e ? e.paddingY : 3;
    return "vertical" in e && e.vertical ? -(this.regionX(e) + n) : this.regionY(e) + 10 + a;
  }, r.prototype.getScale = function(e, n, a) {
    return (a ? this.d3.scaleTime() : this.d3.scaleLinear()).range([e, n]);
  }, r.prototype.getX = function(e, n, a, c) {
    var p, i = this.getScale(e, n, this.isTimeSeries()), t = a ? i.domain(a) : i, i = this.isCategorized() ? (c = c || function() {
      return 0;
    }, function(s, o) {
      var l = t(s) + c(s);
      return o ? l : Math.ceil(l);
    }) : function(s, o) {
      var l = t(s);
      return o ? l : Math.ceil(l);
    };
    for (p in t) i[p] = t[p];
    return i.orgDomain = function() {
      return t.domain();
    }, this.isCategorized() && (i.domain = function(s) {
      return arguments.length ? (t.domain(s), i) : [(s = this.orgDomain())[0], s[1] + 1];
    }), i;
  }, r.prototype.getY = function(e, n, a) {
    var c;
    if (e === "timeseries" || e === "time") c = this.d3.scaleTime();
    else if (e === "log") c = ie(this.d3);
    else {
      if (e !== "linear" && e !== void 0) throw new Error('Invalid Y axis type: "' + e + '"');
      c = this.d3.scaleLinear();
    }
    return n && c.domain(n), a && c.range(a), c;
  }, r.prototype.getYScale = function(e) {
    return this.axis.getId(e) === "y2" ? this.y2 : this.y;
  }, r.prototype.getSubYScale = function(e) {
    return this.axis.getId(e) === "y2" ? this.subY2 : this.subY;
  }, r.prototype.updateScales = function() {
    var e = this, n = e.config, a = !e.x;
    e.xMin = n.axis_rotated ? 1 : 0, e.xMax = n.axis_rotated ? e.height : e.width, e.yMin = n.axis_rotated ? 0 : e.height, e.yMax = n.axis_rotated ? e.width : 1, e.subXMin = e.xMin, e.subXMax = e.xMax, e.subYMin = n.axis_rotated ? 0 : e.height2, e.subYMax = n.axis_rotated ? e.width2 : 1, e.x = e.getX(e.xMin, e.xMax, a ? void 0 : e.x.orgDomain(), function() {
      return e.xAxis.tickOffset();
    }), e.y = e.getY(n.axis_y_type, a ? n.axis_y_default : e.y.domain(), [e.yMin, e.yMax]), e.y2 = e.getY(n.axis_y2_type, a ? n.axis_y2_default : e.y2.domain(), [e.yMin, e.yMax]), e.subX = e.getX(e.xMin, e.xMax, e.orgXDomain, function(c) {
      return c % 1 ? 0 : e.subXAxis.tickOffset();
    }), e.subY = e.getY(n.axis_y_type, a ? n.axis_y_default : e.subY.domain(), [e.subYMin, e.subYMax]), e.subY2 = e.getY(n.axis_y2_type, a ? n.axis_y2_default : e.subY2.domain(), [e.subYMin, e.subYMax]), e.xAxisTickFormat = e.axis.getXAxisTickFormat(), e.xAxisTickValues = e.axis.getXAxisTickValues(), e.yAxisTickValues = e.axis.getYAxisTickValues(), e.y2AxisTickValues = e.axis.getY2AxisTickValues(), e.xAxis = e.axis.getXAxis(e.x, e.xOrient, e.xAxisTickFormat, e.xAxisTickValues, n.axis_x_tick_outer), e.subXAxis = e.axis.getXAxis(e.subX, e.subXOrient, e.xAxisTickFormat, e.xAxisTickValues, n.axis_x_tick_outer), e.yAxis = e.axis.getYAxis("y", e.y, e.yOrient, e.yAxisTickValues, n.axis_y_tick_outer), e.y2Axis = e.axis.getYAxis("y2", e.y2, e.y2Orient, e.y2AxisTickValues, n.axis_y2_tick_outer), a || e.brush && e.brush.updateScale(e.subX), e.updateArc && e.updateArc();
  }, r.prototype.selectPoint = function(e, n, a) {
    var c = this, p = c.config, t = (p.axis_rotated ? c.circleY : c.circleX).bind(c), i = (p.axis_rotated ? c.circleX : c.circleY).bind(c), s = c.pointSelectR.bind(c);
    p.data_onselected.call(c.api, n, e.node()), c.main.select("." + D.selectedCircles + c.getTargetSelectorSuffix(n.id)).selectAll("." + D.selectedCircle + "-" + a).data([n]).enter().append("circle").attr("class", function() {
      return c.generateClass(D.selectedCircle, a);
    }).attr("cx", t).attr("cy", i).attr("stroke", function() {
      return c.color(n);
    }).attr("r", function(o) {
      return 1.4 * c.pointSelectR(o);
    }).transition().duration(100).attr("r", s);
  }, r.prototype.unselectPoint = function(e, n, a) {
    this.config.data_onunselected.call(this.api, n, e.node()), this.main.select("." + D.selectedCircles + this.getTargetSelectorSuffix(n.id)).selectAll("." + D.selectedCircle + "-" + a).transition().duration(100).attr("r", 0).remove();
  }, r.prototype.togglePoint = function(e, n, a, c) {
    e ? this.selectPoint(n, a, c) : this.unselectPoint(n, a, c);
  }, r.prototype.selectPath = function(e, n) {
    var a = this;
    a.config.data_onselected.call(a, n, e.node()), a.config.interaction_brighten && e.transition().duration(100).style("fill", function() {
      return a.d3.rgb(a.color(n)).brighter(0.75);
    });
  }, r.prototype.unselectPath = function(e, n) {
    var a = this;
    a.config.data_onunselected.call(a, n, e.node()), a.config.interaction_brighten && e.transition().duration(100).style("fill", function() {
      return a.color(n);
    });
  }, r.prototype.togglePath = function(e, n, a, c) {
    e ? this.selectPath(n, a, c) : this.unselectPath(n, a, c);
  }, r.prototype.getToggle = function(e, n) {
    var a;
    return e.nodeName === "circle" ? a = this.isStepType(n) ? function() {
    } : this.togglePoint : e.nodeName === "path" && (a = this.togglePath), a;
  }, r.prototype.toggleShape = function(e, n, a) {
    var c = this, p = c.d3, t = c.config, i = p.select(e), s = i.classed(D.SELECTED), o = c.getToggle(e, n).bind(c);
    t.data_selection_enabled && t.data_selection_isselectable(n) && (t.data_selection_multiple || c.main.selectAll("." + D.shapes + (t.data_selection_grouped ? c.getTargetSelectorSuffix(n.id) : "")).selectAll("." + D.shape).each(function(l, u) {
      var m = p.select(this);
      m.classed(D.SELECTED) && o(false, m.classed(D.SELECTED, false), l, u);
    }), i.classed(D.SELECTED, !s), o(!s, i, n, a));
  }, r.prototype.initBar = function() {
    this.main.select("." + D.chart).append("g").attr("class", D.chartBars);
  }, r.prototype.updateTargetsForBar = function(e) {
    var n = this, a = n.config, c = n.classChartBar.bind(n), p = n.classBars.bind(n), t = n.classFocus.bind(n);
    n.main.select("." + D.chartBars).selectAll("." + D.chartBar).data(e).attr("class", function(i) {
      return c(i) + t(i);
    }).enter().append("g").attr("class", c).style("pointer-events", "none").append("g").attr("class", p).style("cursor", function(i) {
      return a.data_selection_isselectable(i) ? "pointer" : null;
    });
  }, r.prototype.updateBar = function(e) {
    function n(o) {
      return a.color(o.id);
    }
    var a = this, c = a.barData.bind(a), p = a.classBar.bind(a), t = a.initialOpacity.bind(a), i = a.main.selectAll("." + D.bars).selectAll("." + D.bar).data(c), s = i.enter().append("path").attr("class", p).style("stroke", n).style("fill", n);
    a.mainBar = s.merge(i).style("opacity", t), i.exit().transition().duration(e).style("opacity", 0);
  }, r.prototype.redrawBar = function(e, n, a) {
    var c = this;
    return [(n ? this.mainBar.transition(a) : this.mainBar).attr("d", e).style("stroke", this.color).style("fill", this.color).style("opacity", function(p) {
      return c.isTargetToShow(p.id) ? 1 : 0;
    })];
  }, r.prototype.getBarW = function(e, n) {
    var a = this.config, c = typeof a.bar_width == "number" ? a.bar_width : n ? e.tickInterval() * a.bar_width_ratio / n : 0;
    return a.bar_width_max && c > a.bar_width_max ? a.bar_width_max : c;
  }, r.prototype.getBars = function(e, n) {
    return (n ? this.main.selectAll("." + D.bars + this.getTargetSelectorSuffix(n)) : this.main).selectAll("." + D.bar + (Et(e) ? "-" + e : ""));
  }, r.prototype.expandBars = function(e, n, a) {
    a && this.unexpandBars(), this.getBars(e, n).classed(D.EXPANDED, true);
  }, r.prototype.unexpandBars = function(e) {
    this.getBars(e).classed(D.EXPANDED, false);
  }, r.prototype.generateDrawBar = function(e, n) {
    var a = this.config, c = this.generateGetBarPoints(e, n);
    return function(p, t) {
      var i = c(p, t), s = a.axis_rotated ? 1 : 0, o = a.axis_rotated ? 0 : 1;
      return "M " + i[0][s] + "," + i[0][o] + " L" + i[1][s] + "," + i[1][o] + " L" + i[2][s] + "," + i[2][o] + " L" + i[3][s] + "," + i[3][o] + " z";
    };
  }, r.prototype.generateGetBarPoints = function(e, n) {
    var a = this, c = n ? a.subXAxis : a.xAxis, p = e.__max__ + 1, t = a.getBarW(c, p), i = a.getShapeX(t, p, e, !!n), s = a.getShapeY(!!n), o = a.getShapeOffset(a.isBarType, e, !!n), l = t * (a.config.bar_space / 2), u = n ? a.getSubYScale : a.getYScale;
    return function(m, f) {
      var _ = u.call(a, m.id)(0), w = o(m, f) || _, S = i(m), k = s(m);
      return a.config.axis_rotated && (0 < m.value && k < _ || m.value < 0 && _ < k) && (k = _), [[S + l, w], [S + l, k -= _ - w], [S + t - l, k], [S + t - l, w]];
    };
  }, r.prototype.isWithinBar = function(e, n) {
    return (function(a, c, p) {
      p === void 0 && (p = 0);
      var t = c.x - p, i = c.x + c.width + p, s = c.y + c.height + p, o = c.y - p;
      return t < a[0] && a[0] < i && o < a[1] && a[1] < s;
    })(e, xt(n), 2);
  }, r.prototype.getShapeIndices = function(e) {
    var n, a, c = this.config, p = {}, t = 0;
    return this.filterTargetsToShow(this.data.targets.filter(e, this)).forEach(function(i) {
      for (n = 0; n < c.data_groups.length; n++) if (!(c.data_groups[n].indexOf(i.id) < 0)) {
        for (a = 0; a < c.data_groups[n].length; a++) if (c.data_groups[n][a] in p) {
          p[i.id] = p[c.data_groups[n][a]];
          break;
        }
      }
      Ce(p[i.id]) && (p[i.id] = t++);
    }), p.__max__ = t - 1, p;
  }, r.prototype.getShapeX = function(e, n, a, c) {
    var p = c ? this.subX : this.x;
    return function(t) {
      var i = t.id in a ? a[t.id] : 0;
      return t.x || t.x === 0 ? p(t.x) - e * (n / 2 - i) : 0;
    };
  }, r.prototype.getShapeY = function(e) {
    var n = this;
    return function(a) {
      return (e ? n.getSubYScale(a.id) : n.getYScale(a.id))(n.isTargetNormalized(a.id) ? n.getRatio("index", a, true) : a.value);
    };
  }, r.prototype.getShapeOffset = function(e, n, a) {
    var c = this, p = c.orderTargets(c.filterTargetsToShow(c.data.targets.filter(e, c))), t = p.map(function(i) {
      return i.id;
    });
    return function(i, s) {
      var o = a ? c.getSubYScale(i.id) : c.getYScale(i.id), l = o(0), u = l;
      return p.forEach(function(m) {
        var f = c.isStepType(i) ? c.convertValuesToStep(m.values) : m.values, _ = c.isTargetNormalized(i.id), w = f.map(function(S) {
          return _ ? c.getRatio("index", S, true) : S.value;
        });
        m.id !== i.id && n[m.id] === n[i.id] && t.indexOf(m.id) < t.indexOf(i.id) && (!Ce(f[s]) && +f[s].x == +i.x || (s = -1, f.forEach(function(S, k) {
          (S.x.constructor === Date ? +S.x : S.x) === (i.x.constructor === Date ? +i.x : i.x) && (s = k);
        })), s in f && 0 <= f[s].value * i.value && (u += o(w[s]) - l));
      }), u;
    };
  }, r.prototype.isWithinShape = function(e, n) {
    var a, c = this, p = c.d3.select(e);
    return c.isTargetToShow(n.id) ? e.nodeName === "circle" ? a = c.isStepType(n) ? c.isWithinStep(e, c.getYScale(n.id)(n.value)) : c.isWithinCircle(e, 1.5 * c.pointSelectR(n)) : e.nodeName === "path" && (a = !p.classed(D.bar) || c.isWithinBar(c.d3.mouse(e), e)) : a = false, a;
  }, r.prototype.getInterpolate = function(e) {
    var n = this, a = n.d3, c = { linear: a.curveLinear, "linear-closed": a.curveLinearClosed, basis: a.curveBasis, "basis-open": a.curveBasisOpen, "basis-closed": a.curveBasisClosed, bundle: a.curveBundle, cardinal: a.curveCardinal, "cardinal-open": a.curveCardinalOpen, "cardinal-closed": a.curveCardinalClosed, monotone: a.curveMonotoneX, step: a.curveStep, "step-before": a.curveStepBefore, "step-after": a.curveStepAfter }, p = n.isSplineType(e) ? c[n.config.spline_interpolation_type] || c.cardinal : n.isStepType(e) ? c[n.config.line_step_type] : c.linear;
    return p;
  }, r.prototype.initLine = function() {
    this.main.select("." + D.chart).append("g").attr("class", D.chartLines);
  }, r.prototype.updateTargetsForLine = function(e) {
    var n = this, a = n.config, c = n.classChartLine.bind(n), p = n.classLines.bind(n), t = n.classAreas.bind(n), i = n.classCircles.bind(n), s = n.classFocus.bind(n), o = n.main.select("." + D.chartLines).selectAll("." + D.chartLine).data(e).attr("class", function(l) {
      return c(l) + s(l);
    }).enter().append("g").attr("class", c).style("opacity", 0).style("pointer-events", "none");
    o.append("g").attr("class", p), o.append("g").attr("class", t), o.append("g").attr("class", function(l) {
      return n.generateClass(D.selectedCircles, l.id);
    }), o.append("g").attr("class", i).style("cursor", function(l) {
      return a.data_selection_isselectable(l) ? "pointer" : null;
    }), e.forEach(function(l) {
      n.main.selectAll("." + D.selectedCircles + n.getTargetSelectorSuffix(l.id)).selectAll("." + D.selectedCircle).each(function(u) {
        u.value = l.values[u.index].value;
      });
    });
  }, r.prototype.updateLine = function(e) {
    var n = this, a = n.main.selectAll("." + D.lines).selectAll("." + D.line).data(n.lineData.bind(n)), c = a.enter().append("path").attr("class", n.classLine.bind(n)).style("stroke", n.color);
    n.mainLine = c.merge(a).style("opacity", n.initialOpacity.bind(n)).style("shape-rendering", function(p) {
      return n.isStepType(p) ? "crispEdges" : "";
    }).attr("transform", null), a.exit().transition().duration(e).style("opacity", 0);
  }, r.prototype.redrawLine = function(e, n, a) {
    return [(n ? this.mainLine.transition(a) : this.mainLine).attr("d", e).style("stroke", this.color).style("opacity", 1)];
  }, r.prototype.generateDrawLine = function(e, n) {
    function a(l) {
      return (n ? p.subxx : p.xx).call(p, l);
    }
    function c(l, u) {
      return 0 < t.data_groups.length ? i(l, u)[0][1] : s.call(p, l.id)(l.value);
    }
    var p = this, t = p.config, o = p.d3.line(), i = p.generateGetLinePoints(e, n), s = n ? p.getSubYScale : p.getYScale, o = t.axis_rotated ? o.x(c).y(a) : o.x(a).y(c);
    return t.line_connectNull || (o = o.defined(function(l) {
      return l.value != null;
    })), function(l) {
      var u = t.line_connectNull ? p.filterRemoveNull(l.values) : l.values, m = n ? p.subX : p.x, f = s.call(p, l.id), _ = 0, w = 0, S = p.isLineType(l) ? t.data_regions[l.id] ? p.lineWithRegions(u, m, f, t.data_regions[l.id]) : (p.isStepType(l) && (u = p.convertValuesToStep(u)), o.curve(p.getInterpolate(l))(u)) : (u[0] && (_ = m(u[0].x), w = f(u[0].value)), t.axis_rotated ? "M " + w + " " + _ : "M " + _ + " " + w);
      return S || "M 0 0";
    };
  }, r.prototype.generateGetLinePoints = function(e, n) {
    var a = this, c = a.config, p = e.__max__ + 1, t = a.getShapeX(0, p, e, !!n), i = a.getShapeY(!!n), s = a.getShapeOffset(a.isLineType, e, !!n), o = n ? a.getSubYScale : a.getYScale;
    return function(l, u) {
      var m = o.call(a, l.id)(0), f = s(l, u) || m, _ = t(l), w = i(l);
      return c.axis_rotated && (0 < l.value && w < m || l.value < 0 && m < w) && (w = m), [[_, w - (m - f)], [_, w - (m - f)], [_, w - (m - f)], [_, w - (m - f)]];
    };
  }, r.prototype.lineWithRegions = function(e, n, a, c) {
    var p, t, i, s, o, l, u, m, f, _, w, S = this, k = S.config, x = "M", M = S.isCategorized() ? 0.5 : 0, I = [];
    if (pe(c)) for (p = 0; p < c.length; p++) I[p] = {}, Ce(c[p].start) ? I[p].start = e[0].x : I[p].start = S.isTimeSeries() ? S.parseDate(c[p].start) : c[p].start, Ce(c[p].end) ? I[p].end = e[e.length - 1].x : I[p].end = S.isTimeSeries() ? S.parseDate(c[p].end) : c[p].end;
    function F(B) {
      return "M" + B[0][0] + " " + B[0][1] + " " + B[1][0] + " " + B[1][1];
    }
    for (_ = k.axis_rotated ? function(B) {
      return a(B.value);
    } : function(B) {
      return n(B.x);
    }, w = k.axis_rotated ? function(B) {
      return n(B.x);
    } : function(B) {
      return a(B.value);
    }, i = S.isTimeSeries() ? function(B, Z, J, X) {
      var it = B.x.getTime(), st = Z.x - B.x, dt = new Date(it + st * J), wt = new Date(it + st * (J + X)), et = k.axis_rotated ? [[a(o(J)), n(dt)], [a(o(J + X)), n(wt)]] : [[n(dt), a(o(J))], [n(wt), a(o(J + X))]];
      return F(et);
    } : function(B, Z, J, X) {
      var it = k.axis_rotated ? [[a(o(J), true), n(s(J))], [a(o(J + X), true), n(s(J + X))]] : [[n(s(J), true), a(o(J))], [n(s(J + X), true), a(o(J + X))]];
      return F(it);
    }, p = 0; p < e.length; p++) {
      if (Ce(I) || !(function(B, Z) {
        for (var J = 0; J < Z.length; J++) if (Z[J].start < B && B <= Z[J].end) return 1;
      })(e[p].x, I)) x += " " + _(e[p]) + " " + w(e[p]);
      else for (s = S.getScale(e[p - 1].x + M, e[p].x + M, S.isTimeSeries()), o = S.getScale(e[p - 1].value, e[p].value), l = n(e[p].x) - n(e[p - 1].x), u = a(e[p].value) - a(e[p - 1].value), f = 2 * (m = 2 / Math.sqrt(Math.pow(l, 2) + Math.pow(u, 2))), t = m; t <= 1; t += f) x += i(e[p - 1], e[p], t, m);
      e[p].x;
    }
    return x;
  }, r.prototype.updateArea = function(e) {
    var n = this, a = n.d3, c = n.main.selectAll("." + D.areas).selectAll("." + D.area).data(n.lineData.bind(n)), p = c.enter().append("path").attr("class", n.classArea.bind(n)).style("fill", n.color).style("opacity", function() {
      return n.orgAreaOpacity = +a.select(this).style("opacity"), 0;
    });
    n.mainArea = p.merge(c).style("opacity", n.orgAreaOpacity), c.exit().transition().duration(e).style("opacity", 0);
  }, r.prototype.redrawArea = function(e, n, a) {
    return [(n ? this.mainArea.transition(a) : this.mainArea).attr("d", e).style("fill", this.color).style("opacity", this.orgAreaOpacity)];
  }, r.prototype.generateDrawArea = function(e, n) {
    function a(u) {
      return (n ? t.subxx : t.xx).call(t, u);
    }
    function c(u, m) {
      return 0 < i.data_groups.length ? s(u, m)[0][1] : o.call(t, u.id)(t.getAreaBaseValue(u.id));
    }
    function p(u, m) {
      return 0 < i.data_groups.length ? s(u, m)[1][1] : o.call(t, u.id)(u.value);
    }
    var t = this, i = t.config, l = t.d3.area(), s = t.generateGetAreaPoints(e, n), o = n ? t.getSubYScale : t.getYScale, l = i.axis_rotated ? l.x0(c).x1(p).y(a) : l.x(a).y0(i.area_above ? 0 : c).y1(p);
    return i.line_connectNull || (l = l.defined(function(u) {
      return u.value !== null;
    })), function(u) {
      var m = i.line_connectNull ? t.filterRemoveNull(u.values) : u.values, f = 0, _ = 0, w = t.isAreaType(u) ? (t.isStepType(u) && (m = t.convertValuesToStep(m)), l.curve(t.getInterpolate(u))(m)) : (m[0] && (f = t.x(m[0].x), _ = t.getYScale(u.id)(m[0].value)), i.axis_rotated ? "M " + _ + " " + f : "M " + f + " " + _);
      return w || "M 0 0";
    };
  }, r.prototype.getAreaBaseValue = function() {
    return 0;
  }, r.prototype.generateGetAreaPoints = function(e, n) {
    var a = this, c = a.config, p = e.__max__ + 1, t = a.getShapeX(0, p, e, !!n), i = a.getShapeY(!!n), s = a.getShapeOffset(a.isAreaType, e, !!n), o = n ? a.getSubYScale : a.getYScale;
    return function(l, u) {
      var m = o.call(a, l.id)(0), f = s(l, u) || m, _ = t(l), w = i(l);
      return c.axis_rotated && (0 < l.value && w < m || l.value < 0 && m < w) && (w = m), [[_, f], [_, w - (m - f)], [_, w - (m - f)], [_, f]];
    };
  }, r.prototype.updateCircle = function(e, n) {
    var a = this, c = a.main.selectAll("." + D.circles).selectAll("." + D.circle).data(a.lineOrScatterOrStanfordData.bind(a)), p = c.enter().append("circle").attr("shape-rendering", a.isStanfordGraphType() ? "crispEdges" : "").attr("class", a.classCircle.bind(a)).attr("cx", e).attr("cy", n).attr("r", a.pointR.bind(a)).style("color", a.isStanfordGraphType() ? a.getStanfordPointColor.bind(a) : a.color);
    a.mainCircle = p.merge(c).style("opacity", a.isStanfordGraphType() ? 1 : a.initialOpacityForCircle.bind(a)), c.exit().style("opacity", 0);
  }, r.prototype.redrawCircle = function(e, n, a, c) {
    var p = this, t = p.main.selectAll("." + D.selectedCircle);
    return [(a ? p.mainCircle.transition(c) : p.mainCircle).style("opacity", this.opacityForCircle.bind(p)).style("color", p.isStanfordGraphType() ? p.getStanfordPointColor.bind(p) : p.color).attr("cx", e).attr("cy", n), (a ? t.transition(c) : t).attr("cx", e).attr("cy", n)];
  }, r.prototype.circleX = function(e) {
    return e.x || e.x === 0 ? this.x(e.x) : null;
  }, r.prototype.updateCircleY = function() {
    var e, n, a = this;
    0 < a.config.data_groups.length ? (e = a.getShapeIndices(a.isLineType), n = a.generateGetLinePoints(e), a.circleY = function(c, p) {
      return n(c, p)[0][1];
    }) : a.circleY = function(c) {
      return a.getYScale(c.id)(c.value);
    };
  }, r.prototype.getCircles = function(e, n) {
    return (n ? this.main.selectAll("." + D.circles + this.getTargetSelectorSuffix(n)) : this.main).selectAll("." + D.circle + (Et(e) ? "-" + e : ""));
  }, r.prototype.expandCircles = function(e, n, a) {
    var c = this.pointExpandedR.bind(this);
    a && this.unexpandCircles(), this.getCircles(e, n).classed(D.EXPANDED, true).attr("r", c);
  }, r.prototype.unexpandCircles = function(e) {
    var n = this, a = n.pointR.bind(n);
    n.getCircles(e).filter(function() {
      return n.d3.select(this).classed(D.EXPANDED);
    }).classed(D.EXPANDED, false).attr("r", a);
  }, r.prototype.pointR = function(e) {
    var n = this.config;
    return this.isStepType(e) ? 0 : de(n.point_r) ? n.point_r(e) : n.point_r;
  }, r.prototype.pointExpandedR = function(e) {
    var n = this.config;
    return n.point_focus_expand_enabled ? de(n.point_focus_expand_r) ? n.point_focus_expand_r(e) : n.point_focus_expand_r ? n.point_focus_expand_r : 1.75 * this.pointR(e) : this.pointR(e);
  }, r.prototype.pointSelectR = function(e) {
    var n = this.config;
    return de(n.point_select_r) ? n.point_select_r(e) : n.point_select_r ? n.point_select_r : 4 * this.pointR(e);
  }, r.prototype.isWithinCircle = function(e, n) {
    var a = this.d3, c = a.mouse(e), p = a.select(e), t = +p.attr("cx"), i = +p.attr("cy");
    return Math.sqrt(Math.pow(t - c[0], 2) + Math.pow(i - c[1], 2)) < n;
  }, r.prototype.isWithinStep = function(e, n) {
    return Math.abs(n - this.d3.mouse(e)[1]) < 30;
  }, r.prototype.getCurrentWidth = function() {
    var e = this.config;
    return e.size_width ? e.size_width : this.getParentWidth();
  }, r.prototype.getCurrentHeight = function() {
    var e = this.config, n = e.size_height ? e.size_height : this.getParentHeight();
    return 0 < n ? n : 320 / (this.hasType("gauge") && !e.gauge_fullCircle ? 2 : 1);
  }, r.prototype.getCurrentPaddingTop = function() {
    var e = this.config, n = Et(e.padding_top) ? e.padding_top : 0;
    return this.title && this.title.node() && (n += this.getTitlePadding()), n;
  }, r.prototype.getCurrentPaddingBottom = function() {
    var e = this.config;
    return Et(e.padding_bottom) ? e.padding_bottom : 0;
  }, r.prototype.getCurrentPaddingLeft = function(e) {
    var n = this.config;
    return Et(n.padding_left) ? n.padding_left : n.axis_rotated ? !n.axis_x_show || n.axis_x_inner ? 1 : Math.max(me(this.getAxisWidthByAxisId("x", e)), 40) : !n.axis_y_show || n.axis_y_inner ? this.axis.getYAxisLabelPosition().isOuter ? 30 : 1 : me(this.getAxisWidthByAxisId("y", e));
  }, r.prototype.getCurrentPaddingRight = function() {
    var e = this, n = e.config, c = 0, a = e.isLegendRight ? e.getLegendWidth() + 20 : 0, c = Et(n.padding_right) ? n.padding_right + 1 : n.axis_rotated ? 10 + a : !n.axis_y2_show || n.axis_y2_inner ? 2 + a + (e.axis.getY2AxisLabelPosition().isOuter ? 20 : 0) : me(e.getAxisWidthByAxisId("y2")) + a;
    return e.colorScale && e.colorScale.node() && (c += e.getColorScalePadding()), c;
  }, r.prototype.getParentRectValue = function(e) {
    for (var n, a = this.selectChart.node(); a && a.tagName !== "BODY"; ) {
      try {
        n = a.getBoundingClientRect()[e];
      } catch {
        e === "width" && (n = a.offsetWidth);
      }
      if (n) break;
      a = a.parentNode;
    }
    return n;
  }, r.prototype.getParentWidth = function() {
    return this.getParentRectValue("width");
  }, r.prototype.getParentHeight = function() {
    var e = this.selectChart.style("height");
    return 0 < e.indexOf("px") ? +e.replace("px", "") : 0;
  }, r.prototype.getSvgLeft = function(e) {
    var n = this, a = n.config, c = a.axis_rotated || !a.axis_rotated && !a.axis_y_inner, p = a.axis_rotated ? D.axisX : D.axisY, t = n.main.select("." + p).node(), i = t && c ? t.getBoundingClientRect() : { right: 0 }, s = n.selectChart.node().getBoundingClientRect(), o = n.hasArcType(), l = i.right - s.left - (o ? 0 : n.getCurrentPaddingLeft(e));
    return 0 < l ? l : 0;
  }, r.prototype.getAxisWidthByAxisId = function(e, n) {
    var a = this.axis.getLabelPositionById(e);
    return this.axis.getMaxTickWidth(e, n) + (a.isInner ? 20 : 40);
  }, r.prototype.getHorizontalAxisHeight = function(e, n) {
    var a = this, c = a.config, p = 30;
    return e !== "x" || (pe(n) && n ? c.subchart_axis_x_show : c.axis_x_show) ? e === "x" && c.axis_x_height ? c.axis_x_height : e !== "y" || c.axis_y_show ? e !== "y2" || c.axis_y2_show ? (e === "x" && !c.axis_rotated && c.axis_x_tick_rotate && (p = 30 + a.axis.getMaxTickWidth(e) * Math.cos(Math.PI * (90 - Math.abs(c.axis_x_tick_rotate)) / 180)), e === "y" && c.axis_rotated && c.axis_y_tick_rotate && (p = 30 + a.axis.getMaxTickWidth(e) * Math.cos(Math.PI * (90 - Math.abs(c.axis_y_tick_rotate)) / 180)), p + (a.axis.getLabelPositionById(e).isInner ? 0 : 10) + (e === "y2" ? -10 : 0)) : a.rotated_padding_top : !c.legend_show || a.isLegendRight || a.isLegendInset ? 1 : 10 : 8;
  }, r.prototype.initBrush = function(e) {
    var n = this, a = n.d3;
    return n.brush = (n.config.axis_rotated ? a.brushY() : a.brushX()).on("brush", function() {
      var c = a.event.sourceEvent;
      c && c.type === "zoom" || n.redrawForBrush();
    }).on("end", function() {
      var c = a.event.sourceEvent;
      c && c.type === "zoom" || n.brush.empty() && c && c.type !== "end" && n.brush.clear();
    }), n.brush.updateExtent = function() {
      var c = this.scale.range(), p = n.config.axis_rotated ? [[0, c[0]], [n.width2, c[1]]] : [[c[0], 0], [c[1], n.height2]];
      return this.extent(p), this;
    }, n.brush.updateScale = function(c) {
      return this.scale = c, this;
    }, n.brush.update = function(c) {
      this.updateScale(c || n.subX).updateExtent(), n.context.select("." + D.brush).call(this);
    }, n.brush.clear = function() {
      n.context.select("." + D.brush).call(n.brush.move, null);
    }, n.brush.selection = function() {
      return a.brushSelection(n.context.select("." + D.brush).node());
    }, n.brush.selectionAsValue = function(c, p) {
      var t, i;
      return c ? (n.context && (t = [this.scale(c[0]), this.scale(c[1])], i = n.context.select("." + D.brush), p && (i = i.transition()), n.brush.move(i, t)), []) : (t = n.brush.selection() || [0, 0], [this.scale.invert(t[0]), this.scale.invert(t[1])]);
    }, n.brush.empty = function() {
      var c = n.brush.selection();
      return !c || c[0] === c[1];
    }, n.brush.updateScale(e);
  }, r.prototype.initSubchart = function() {
    var e = this, n = e.config, a = e.context = e.svg.append("g").attr("transform", e.getTranslate("context"));
    a.style("visibility", "visible"), a.append("g").attr("clip-path", e.clipPathForSubchart).attr("class", D.chart), a.select("." + D.chart).append("g").attr("class", D.chartBars), a.select("." + D.chart).append("g").attr("class", D.chartLines), a.append("g").attr("clip-path", e.clipPath).attr("class", D.brush), e.axes.subx = a.append("g").attr("class", D.axisX).attr("transform", e.getTranslate("subx")).attr("clip-path", n.axis_rotated ? "" : e.clipPathForXAxis).style("visibility", n.subchart_axis_x_show ? "visible" : "hidden");
  }, r.prototype.initSubchartBrush = function() {
    this.initBrush(this.subX).updateExtent(), this.context.select("." + D.brush).call(this.brush);
  }, r.prototype.updateTargetsForSubchart = function(e) {
    var n, a, c = this, p = c.context, t = c.config, i = c.classChartBar.bind(c), s = c.classBars.bind(c), o = c.classChartLine.bind(c), l = c.classLines.bind(c), u = c.classAreas.bind(c), m = p.select("." + D.chartBars).selectAll("." + D.chartBar).data(e), f = m.enter().append("g").style("opacity", 0);
    f.merge(m).attr("class", i), f.append("g").attr("class", s), (n = (a = p.select("." + D.chartLines).selectAll("." + D.chartLine).data(e)).enter().append("g").style("opacity", 0)).merge(a).attr("class", o), n.append("g").attr("class", l), n.append("g").attr("class", u), p.selectAll("." + D.brush + " rect").attr(t.axis_rotated ? "width" : "height", t.axis_rotated ? c.width2 : c.height2);
  }, r.prototype.updateBarForSubchart = function(e) {
    var n = this, a = n.context.selectAll("." + D.bars).selectAll("." + D.bar).data(n.barData.bind(n)), c = a.enter().append("path").attr("class", n.classBar.bind(n)).style("stroke", "none").style("fill", n.color);
    a.exit().transition().duration(e).style("opacity", 0).remove(), n.contextBar = c.merge(a).style("opacity", n.initialOpacity.bind(n));
  }, r.prototype.redrawBarForSubchart = function(e, n, a) {
    (n ? this.contextBar.transition(Math.random().toString()).duration(a) : this.contextBar).attr("d", e).style("opacity", 1);
  }, r.prototype.updateLineForSubchart = function(e) {
    var n = this, a = n.context.selectAll("." + D.lines).selectAll("." + D.line).data(n.lineData.bind(n)), c = a.enter().append("path").attr("class", n.classLine.bind(n)).style("stroke", n.color);
    a.exit().transition().duration(e).style("opacity", 0).remove(), n.contextLine = c.merge(a).style("opacity", n.initialOpacity.bind(n));
  }, r.prototype.redrawLineForSubchart = function(e, n, a) {
    (n ? this.contextLine.transition(Math.random().toString()).duration(a) : this.contextLine).attr("d", e).style("opacity", 1);
  }, r.prototype.updateAreaForSubchart = function(e) {
    var n = this, a = n.d3, c = n.context.selectAll("." + D.areas).selectAll("." + D.area).data(n.lineData.bind(n)), p = c.enter().append("path").attr("class", n.classArea.bind(n)).style("fill", n.color).style("opacity", function() {
      return n.orgAreaOpacity = +a.select(this).style("opacity"), 0;
    });
    c.exit().transition().duration(e).style("opacity", 0).remove(), n.contextArea = p.merge(c).style("opacity", 0);
  }, r.prototype.redrawAreaForSubchart = function(e, n, a) {
    (n ? this.contextArea.transition(Math.random().toString()).duration(a) : this.contextArea).attr("d", e).style("fill", this.color).style("opacity", this.orgAreaOpacity);
  }, r.prototype.redrawSubchart = function(e, n, a, c, p, t, i) {
    var s, o, l, u = this, m = u.d3;
    m.event && m.event.type === "zoom" && u.brush.selectionAsValue(u.x.orgDomain()), e && (u.brush.empty() || u.brush.selectionAsValue(u.x.orgDomain()), s = u.generateDrawArea(p, true), o = u.generateDrawBar(t, true), l = u.generateDrawLine(i, true), u.updateBarForSubchart(a), u.updateLineForSubchart(a), u.updateAreaForSubchart(a), u.redrawBarForSubchart(o, a, a), u.redrawLineForSubchart(l, a, a), u.redrawAreaForSubchart(s, a, a));
  }, r.prototype.redrawForBrush = function() {
    var e, n = this, a = n.x, c = n.d3;
    n.redraw({ withTransition: false, withY: n.config.zoom_rescale, withSubchart: false, withUpdateXDomain: true, withEventRect: false, withDimension: false }), e = c.event.selection || n.brush.scale.range(), n.main.select("." + D.eventRect).call(n.zoom.transform, c.zoomIdentity.scale(n.width / (e[1] - e[0])).translate(-e[0], 0)), n.config.subchart_onbrush.call(n.api, a.orgDomain());
  }, r.prototype.transformContext = function(e, n) {
    var a;
    n && n.axisSubX ? a = n.axisSubX : (a = this.context.select("." + D.axisX), e && (a = a.transition())), this.context.attr("transform", this.getTranslate("context")), a.attr("transform", this.getTranslate("subx"));
  }, r.prototype.getDefaultSelection = function() {
    var e = this, n = e.config, a = de(n.axis_x_selection) ? n.axis_x_selection(e.getXDomain(e.data.targets)) : n.axis_x_selection;
    return e.isTimeSeries() && (a = [e.parseDate(a[0]), e.parseDate(a[1])]), a;
  }, r.prototype.removeSubchart = function() {
    this.brush = null, this.context.remove(), this.context = null;
  }, r.prototype.initText = function() {
    this.main.select("." + D.chart).append("g").attr("class", D.chartTexts), this.mainText = this.d3.selectAll([]);
  }, r.prototype.updateTargetsForText = function(e) {
    var n = this, a = n.classChartText.bind(n), c = n.classTexts.bind(n), p = n.classFocus.bind(n), t = n.main.select("." + D.chartTexts).selectAll("." + D.chartText).data(e), i = t.enter().append("g").attr("class", a).style("opacity", 0).style("pointer-events", "none");
    i.append("g").attr("class", c), i.merge(t).attr("class", function(s) {
      return a(s) + p(s);
    });
  }, r.prototype.updateText = function(e, n, a) {
    var c = this, p = c.config, t = c.barOrLineData.bind(c), i = c.classText.bind(c), s = c.main.selectAll("." + D.texts).selectAll("." + D.text).data(t), o = s.enter().append("text").attr("class", i).attr("text-anchor", function(l) {
      return p.axis_rotated ? l.value < 0 ? "end" : "start" : "middle";
    }).style("stroke", "none").attr("x", e).attr("y", n).style("fill", function(l) {
      return c.color(l);
    }).style("fill-opacity", 0);
    c.mainText = o.merge(s).text(function(l, u, m) {
      return c.dataLabelFormat(l.id)(l.value, l.id, u, m);
    }), s.exit().transition().duration(a).style("fill-opacity", 0).remove();
  }, r.prototype.redrawText = function(e, n, a, c, p) {
    return [(c ? this.mainText.transition(p) : this.mainText).attr("x", e).attr("y", n).style("fill", this.color).style("fill-opacity", a ? 0 : this.opacityForText.bind(this))];
  }, r.prototype.getTextRect = function(e, n, a) {
    var c, p = this.d3.select("body").append("div").classed("c3", true), t = p.append("svg").style("visibility", "hidden").style("position", "fixed").style("top", 0).style("left", 0), i = this.d3.select(a).style("font");
    return t.selectAll(".dummy").data([e]).enter().append("text").classed(n || "", true).style("font", i).text(e).each(function() {
      c = xt(this);
    }), p.remove(), c;
  }, r.prototype.generateXYForText = function(e, n, a, c) {
    var p = this, t = p.generateGetAreaPoints(e, false), i = p.generateGetBarPoints(n, false), s = p.generateGetLinePoints(a, false), o = c ? p.getXForText : p.getYForText;
    return function(l, u) {
      var m = p.isAreaType(l) ? t : p.isBarType(l) ? i : s;
      return o.call(p, m(l, u), l, this);
    };
  }, r.prototype.getXForText = function(e, n, a) {
    var c, p = this, t = xt(a), i = p.config.axis_rotated ? (c = p.isBarType(n) ? 4 : 6, e[2][1] + c * (n.value < 0 ? -1 : 1)) : p.hasType("bar") ? (e[2][0] + e[0][0]) / 2 : e[0][0];
    return n.value === null && (i > p.width ? i = p.width - t.width : i < 0 && (i = 4)), i;
  }, r.prototype.getYForText = function(e, n, a) {
    var c, p = this, t = xt(a);
    return p.config.axis_rotated ? c = (e[0][0] + e[2][0] + 0.6 * t.height) / 2 : (c = e[2][1], n.value < 0 || n.value === 0 && !p.hasPositiveValue ? (c += t.height, p.isBarType(n) && p.isSafari() ? c -= 3 : !p.isBarType(n) && p.isChrome() && (c += 3)) : c += p.isBarType(n) ? -3 : -6), n.value !== null || p.config.axis_rotated || (c < t.height ? c = t.height : c > this.height && (c = this.height - 4)), c;
  }, r.prototype.initTitle = function() {
    this.title = this.svg.append("text").text(this.config.title_text).attr("class", this.CLASS.title);
  }, r.prototype.redrawTitle = function() {
    var e = this;
    e.title.attr("x", e.xForTitle.bind(e)).attr("y", e.yForTitle.bind(e));
  }, r.prototype.xForTitle = function() {
    var e = this, n = e.config, a = n.title_position || "left", c = 0 <= a.indexOf("right") ? e.currentWidth - e.getTextRect(e.title.node().textContent, e.CLASS.title, e.title.node()).width - n.title_padding.right : 0 <= a.indexOf("center") ? Math.max((e.currentWidth - e.getTextRect(e.title.node().textContent, e.CLASS.title, e.title.node()).width) / 2, 0) : n.title_padding.left;
    return c;
  }, r.prototype.yForTitle = function() {
    var e = this;
    return e.config.title_padding.top + e.getTextRect(e.title.node().textContent, e.CLASS.title, e.title.node()).height;
  }, r.prototype.getTitlePadding = function() {
    return this.yForTitle() + this.config.title_padding.bottom;
  }, r.prototype.drawColorScale = function() {
    var e, n, a, c, p, t, i = this, s = i.d3, o = i.config, l = i.data.targets[0], u = isNaN(o.stanford_scaleWidth) ? 20 : o.stanford_scaleWidth;
    if (u < 0) throw Error("Colorscale's barheight and barwidth must be greater than 0.");
    t = i.height - o.stanford_padding.bottom - o.stanford_padding.top, n = s.range(o.stanford_padding.bottom, t, 5), p = s.scaleSequential(l.colors).domain([n[n.length - 1], n[0]]), i.colorScale && i.colorScale.remove(), i.colorScale = i.svg.append("g").attr("width", 50).attr("height", t).attr("class", D.colorScale), i.colorScale.append("g").attr("transform", "translate(0, " + o.stanford_padding.top + ")").selectAll("bars").data(n).enter().append("rect").attr("y", function(m, f) {
      return 5 * f;
    }).attr("x", 0).attr("width", u).attr("height", 5).attr("fill", function(m) {
      return p(m);
    }), c = s.scaleLog().domain([l.minEpochs, l.maxEpochs]).range([n[0] + o.stanford_padding.top + n[n.length - 1] + 5 - 1, n[0] + o.stanford_padding.top]), a = s.axisRight(c), o.stanford_scaleFormat === "pow10" ? a.tickValues([1, 10, 100, 1e3, 1e4, 1e5, 1e6, 1e7]) : de(o.stanford_scaleFormat) ? a.tickFormat(o.stanford_scaleFormat) : a.tickFormat(s.format("d")), de(o.stanford_scaleValues) && a.tickValues(o.stanford_scaleValues(l.minEpochs, l.maxEpochs)), e = i.colorScale.append("g").attr("class", "legend axis").attr("transform", "translate(" + u + ",0)").call(a), o.stanford_scaleFormat === "pow10" && e.selectAll(".tick text").text(null).filter(Ae).text(10).append("tspan").attr("dy", "-.7em").text(function(m) {
      return Math.round(Math.log(m) / Math.LN10);
    }), i.colorScale.attr("transform", "translate(" + (i.currentWidth - i.xForColorScale()) + ", 0)");
  }, r.prototype.xForColorScale = function() {
    return this.config.stanford_padding.right + xt(this.colorScale.node()).width;
  }, r.prototype.getColorScalePadding = function() {
    return this.xForColorScale() + this.config.stanford_padding.left + 20;
  }, r.prototype.isStanfordGraphType = function() {
    return this.config.data_type === "stanford";
  }, r.prototype.initStanfordData = function() {
    var e, n, a, c = this.d3, p = this.config, t = this.data.targets[0];
    if (t.values.sort(z), e = t.values.map(function(i) {
      return i.epochs;
    }), a = isNaN(p.stanford_scaleMin) ? c.min(e) : p.stanford_scaleMin, (n = isNaN(p.stanford_scaleMax) ? c.max(e) : p.stanford_scaleMax) < a) throw Error("Number of minEpochs has to be smaller than maxEpochs");
    t.colors = de(p.stanford_colors) ? p.stanford_colors : c.interpolateHslLong(c.hsl(250, 1, 0.5), c.hsl(0, 1, 0.5)), t.colorscale = c.scaleSequentialLog(t.colors).domain([a, n]), t.minEpochs = a, t.maxEpochs = n;
  }, r.prototype.getStanfordPointColor = function(e) {
    return this.data.targets[0].colorscale(e.epochs);
  }, r.prototype.getCentroid = function(e) {
    for (var n, a, c, p = Ne(e), t = 0, i = 0, s = 0, o = e.length - 1; s < e.length; o = s, s += 1) a = e[s], c = e[o], n = a.x * c.y - c.x * a.y, t += (a.x + c.x) * n, i += (a.y + c.y) * n;
    return { x: t / (n = 6 * p), y: i / n };
  }, r.prototype.getStanfordTooltipTitle = function(e) {
    var n = this.axis.getLabelText("x"), a = this.axis.getLabelText("y");
    return `
      <tr><th>` + (n ? Ot(n) : "x") + "</th><th class='value'>" + e.x + `</th></tr>
      <tr><th>` + (a ? Ot(a) : "y") + "</th><th class='value'>" + e.value + `</th></tr>
    `;
  }, r.prototype.countEpochsInRegion = function(e) {
    var n = this.data.targets[0], a = n.values.reduce(function(p, t) {
      return p + Number(t.epochs);
    }, 0), c = n.values.reduce(function(p, t) {
      return Y(t, e) ? p + Number(t.epochs) : p;
    }, 0);
    return { value: c, percentage: c !== 0 ? (c / a * 100).toFixed(1) : 0 };
  };
  var Ne = function(e) {
    for (var n, a, c = 0, p = 0, t = e.length - 1; p < e.length; t = p, p += 1) n = e[p], a = e[t], c += n.x * a.y, c -= n.y * a.x;
    return c /= 2;
  }, Y = function(e, n) {
    for (var a, c, p, t, i = e.x, s = e.value, o = false, l = 0, u = n.length - 1; l < n.length; u = l++) a = n[l].x, c = n[l].y, t = n[u].x, s < c != s < (p = n[u].y) && i < (t - a) * (s - c) / (p - c) + a && (o = !o);
    return o;
  }, z = function(e, n) {
    return e.epochs < n.epochs ? -1 : e.epochs > n.epochs ? 1 : 0;
  };
  return r.prototype.initStanfordElements = function() {
    var e = this;
    e.stanfordElements = e.main.select("." + D.chart).append("g").attr("class", D.stanfordElements), e.stanfordElements.append("g").attr("class", D.stanfordLines), e.stanfordElements.append("g").attr("class", D.stanfordTexts), e.stanfordElements.append("g").attr("class", D.stanfordRegions);
  }, r.prototype.updateStanfordElements = function(e) {
    var n, a, c, p, t = this, i = t.main, s = t.config, o = t.xvCustom.bind(t), l = t.yvCustom.bind(t), u = t.countEpochsInRegion.bind(t), m = i.select("." + D.stanfordLines).style("shape-rendering", "geometricprecision").selectAll("." + D.stanfordLine).data(s.stanford_lines), f = m.enter().append("g").attr("class", function(_) {
      return D.stanfordLine + (_.class ? " " + _.class : "");
    });
    f.append("line").attr("x1", function(_) {
      return s.axis_rotated ? l(_, "value_y1") : o(_, "value_x1");
    }).attr("x2", function(_) {
      return s.axis_rotated ? l(_, "value_y2") : o(_, "value_x2");
    }).attr("y1", function(_) {
      return s.axis_rotated ? o(_, "value_x1") : l(_, "value_y1");
    }).attr("y2", function(_) {
      return s.axis_rotated ? o(_, "value_x2") : l(_, "value_y2");
    }).style("opacity", 0), t.stanfordLines = f.merge(m), t.stanfordLines.select("line").transition().duration(e).attr("x1", function(_) {
      return s.axis_rotated ? l(_, "value_y1") : o(_, "value_x1");
    }).attr("x2", function(_) {
      return s.axis_rotated ? l(_, "value_y2") : o(_, "value_x2");
    }).attr("y1", function(_) {
      return s.axis_rotated ? o(_, "value_x1") : l(_, "value_y1");
    }).attr("y2", function(_) {
      return s.axis_rotated ? o(_, "value_x2") : l(_, "value_y2");
    }).style("opacity", 1), m.exit().transition().duration(e).style("opacity", 0).remove(), (p = (c = i.select("." + D.stanfordTexts).selectAll("." + D.stanfordText).data(s.stanford_texts)).enter().append("g").attr("class", function(_) {
      return D.stanfordText + (_.class ? " " + _.class : "");
    })).append("text").attr("x", function(_) {
      return s.axis_rotated ? l(_, "y") : o(_, "x");
    }).attr("y", function(_) {
      return s.axis_rotated ? o(_, "x") : l(_, "y");
    }).style("opacity", 0), t.stanfordTexts = p.merge(c), t.stanfordTexts.select("text").transition().duration(e).attr("x", function(_) {
      return s.axis_rotated ? l(_, "y") : o(_, "x");
    }).attr("y", function(_) {
      return s.axis_rotated ? o(_, "x") : l(_, "y");
    }).text(function(_) {
      return _.content;
    }).style("opacity", 1), c.exit().transition().duration(e).style("opacity", 0).remove(), (a = (n = i.select("." + D.stanfordRegions).selectAll("." + D.stanfordRegion).data(s.stanford_regions)).enter().append("g").attr("class", function(_) {
      return D.stanfordRegion + (_.class ? " " + _.class : "");
    })).append("polygon").attr("points", function(_) {
      return _.points.map(function(w) {
        return [s.axis_rotated ? l(w, "y") : o(w, "x"), s.axis_rotated ? o(w, "x") : l(w, "y")].join(",");
      }).join(" ");
    }).style("opacity", 0), a.append("text").attr("x", function(_) {
      return t.getCentroid(_.points).x;
    }).attr("y", function(_) {
      return t.getCentroid(_.points).y;
    }).style("opacity", 0), t.stanfordRegions = a.merge(n), t.stanfordRegions.select("polygon").transition().duration(e).attr("points", function(_) {
      return _.points.map(function(w) {
        return [s.axis_rotated ? l(w, "y") : o(w, "x"), s.axis_rotated ? o(w, "x") : l(w, "y")].join(",");
      }).join(" ");
    }).style("opacity", function(_) {
      return _.opacity ? _.opacity : 0.2;
    }), t.stanfordRegions.select("text").transition().duration(e).attr("x", function(_) {
      return s.axis_rotated ? l(t.getCentroid(_.points), "y") : o(t.getCentroid(_.points), "x");
    }).attr("y", function(_) {
      return s.axis_rotated ? o(t.getCentroid(_.points), "x") : l(t.getCentroid(_.points), "y");
    }).text(function(_) {
      var w, S, k;
      return _.text ? (t.isStanfordGraphType() && (w = (k = u(_.points)).value, S = k.percentage), _.text(w, S)) : "";
    }).attr("text-anchor", "middle").attr("dominant-baseline", "middle").style("opacity", 1), n.exit().transition().duration(e).style("opacity", 0).remove();
  }, r.prototype.initTooltip = function() {
    var e, n = this, a = n.config;
    if (n.tooltip = n.selectChart.style("position", "relative").append("div").attr("class", D.tooltipContainer).style("position", "absolute").style("pointer-events", "none").style("display", "none"), a.tooltip_init_show) {
      if (n.isTimeSeries() && zt(a.tooltip_init_x)) {
        for (a.tooltip_init_x = n.parseDate(a.tooltip_init_x), e = 0; e < n.data.targets[0].values.length && n.data.targets[0].values[e].x - a.tooltip_init_x != 0; e++) ;
        a.tooltip_init_x = e;
      }
      n.tooltip.html(a.tooltip_contents.call(n, n.data.targets.map(function(c) {
        return n.addName(c.values[a.tooltip_init_x]);
      }), n.axis.getXAxisTickFormat(), n.getYFormat(n.hasArcType()), n.color)), n.tooltip.style("top", a.tooltip_init_position.top).style("left", a.tooltip_init_position.left).style("display", "block");
    }
  }, r.prototype.getTooltipSortFunction = function() {
    var e = this, n = e.config;
    if (n.data_groups.length !== 0 && n.tooltip_order === void 0) {
      var a = e.orderTargets(e.data.targets).map(function(i) {
        return i.id;
      });
      return (e.isOrderAsc() || e.isOrderDesc()) && (a = a.reverse()), function(i, s) {
        return a.indexOf(i.id) - a.indexOf(s.id);
      };
    }
    var c = n.tooltip_order;
    c === void 0 && (c = n.data_order);
    function p(i) {
      return i ? i.value : null;
    }
    if (zt(c) && c.toLowerCase() === "asc") return function(i, s) {
      return p(i) - p(s);
    };
    if (zt(c) && c.toLowerCase() === "desc") return function(i, s) {
      return p(s) - p(i);
    };
    if (de(c)) {
      var t = c;
      return n.tooltip_order === void 0 && (t = function(i, s) {
        return c(i ? { id: i.id, values: [i] } : null, s ? { id: s.id, values: [s] } : null);
      }), t;
    }
    return Ie(c) ? function(i, s) {
      return c.indexOf(i.id) - c.indexOf(s.id);
    } : void 0;
  }, r.prototype.getTooltipContent = function(e, n, a, c) {
    var p, t, i, s, o, l, u = this, m = u.config, f = m.tooltip_format_title || n, _ = m.tooltip_format_name || function(k) {
      return k;
    }, w = (w = m.tooltip_format_value) || (u.isTargetNormalized(e.id) ? function(k, x) {
      return (100 * x).toFixed(2) + "%";
    } : a), S = this.getTooltipSortFunction();
    for (S && e.sort(S), t = 0; t < e.length; t++) if (e[t] && (e[t].value || e[t].value === 0)) {
      if (u.isStanfordGraphType()) p || (i = u.getStanfordTooltipTitle(e[t]), p = "<table class='" + u.CLASS.tooltip + "'>" + i), l = u.getStanfordPointColor(e[t]), o = Ot(m.data_epochs), s = e[t].epochs;
      else if (p || (i = Ot(f ? f(e[t].x, e[t].index) : e[t].x), p = "<table class='" + u.CLASS.tooltip + "'>" + (i || i === 0 ? "<tr><th colspan='2'>" + i + "</th></tr>" : "")), (s = Ot(w(e[t].value, e[t].ratio, e[t].id, e[t].index, e))) !== void 0) {
        if (e[t].name === null) continue;
        o = Ot(_(e[t].name, e[t].ratio, e[t].id, e[t].index)), l = u.levelColor ? u.levelColor(e[t].value) : c(e[t].id);
      }
      s !== void 0 && (p += "<tr class='" + u.CLASS.tooltipName + "-" + u.getTargetSelectorSuffix(e[t].id) + "'>", p += "<td class='name'><span style='background-color:" + l + "'></span>" + o + "</td>", p += "<td class='value'>" + s + "</td>", p += "</tr>");
    }
    return p + "</table>";
  }, r.prototype.tooltipPosition = function(e, n, a, c) {
    var p, t, i, s, o, l = this, u = l.config, m = l.d3, f = l.hasArcType(), _ = m.mouse(c);
    return f ? (t = (l.width - (l.isLegendRight ? l.getLegendWidth() : 0)) / 2 + _[0], s = (l.hasType("gauge") ? l.height : l.height / 2) + _[1] + 20) : (p = l.getSvgLeft(true), s = u.axis_rotated ? (i = (t = p + _[0] + 100) + n, o = l.currentWidth - l.getCurrentPaddingRight(), l.x(e[0].x) + 20) : (i = (t = p + l.getCurrentPaddingLeft(true) + l.x(e[0].x) + 20) + n, o = p + l.currentWidth - l.getCurrentPaddingRight(), _[1] + 15), o < i && (t -= i - o + 20), s + a > l.currentHeight && (s -= a + 30)), s < 0 && (s = 0), { top: s, left: t };
  }, r.prototype.showTooltip = function(e, n) {
    var a, c, p, t = this, i = t.config, s = t.hasArcType(), o = e.filter(function(u) {
      return u && Et(u.value);
    }), l = i.tooltip_position || r.prototype.tooltipPosition;
    o.length !== 0 && i.tooltip_show ? (t.tooltip.html(i.tooltip_contents.call(t, e, t.axis.getXAxisTickFormat(), t.getYFormat(s), t.color)).style("display", "block"), a = t.tooltip.property("offsetWidth"), c = t.tooltip.property("offsetHeight"), p = l.call(this, o, a, c, n), t.tooltip.style("top", p.top + "px").style("left", p.left + "px")) : t.hideTooltip();
  }, r.prototype.hideTooltip = function() {
    this.tooltip.style("display", "none");
  }, r.prototype.setTargetType = function(e, n) {
    var a = this, c = a.config;
    a.mapToTargetIds(e).forEach(function(p) {
      a.withoutFadeIn[p] = n === c.data_types[p], c.data_types[p] = n;
    }), e || (c.data_type = n);
  }, r.prototype.hasType = function(e, n) {
    var a = this.config.data_types, c = false;
    return (n = n || this.data.targets) && n.length ? n.forEach(function(p) {
      var t = a[p.id];
      (t && 0 <= t.indexOf(e) || !t && e === "line") && (c = true);
    }) : Object.keys(a).length ? Object.keys(a).forEach(function(p) {
      a[p] === e && (c = true);
    }) : c = this.config.data_type === e, c;
  }, r.prototype.hasArcType = function(e) {
    return this.hasType("pie", e) || this.hasType("donut", e) || this.hasType("gauge", e);
  }, r.prototype.isLineType = function(e) {
    var n = this.config, a = zt(e) ? e : e.id;
    return !n.data_types[a] || 0 <= ["line", "spline", "area", "area-spline", "step", "area-step"].indexOf(n.data_types[a]);
  }, r.prototype.isStepType = function(e) {
    var n = zt(e) ? e : e.id;
    return 0 <= ["step", "area-step"].indexOf(this.config.data_types[n]);
  }, r.prototype.isSplineType = function(e) {
    var n = zt(e) ? e : e.id;
    return 0 <= ["spline", "area-spline"].indexOf(this.config.data_types[n]);
  }, r.prototype.isAreaType = function(e) {
    var n = zt(e) ? e : e.id;
    return 0 <= ["area", "area-spline", "area-step"].indexOf(this.config.data_types[n]);
  }, r.prototype.isBarType = function(e) {
    var n = zt(e) ? e : e.id;
    return this.config.data_types[n] === "bar";
  }, r.prototype.isScatterType = function(e) {
    var n = zt(e) ? e : e.id;
    return this.config.data_types[n] === "scatter";
  }, r.prototype.isStanfordType = function(e) {
    var n = zt(e) ? e : e.id;
    return this.config.data_types[n] === "stanford";
  }, r.prototype.isPieType = function(e) {
    var n = zt(e) ? e : e.id;
    return this.config.data_types[n] === "pie";
  }, r.prototype.isGaugeType = function(e) {
    var n = zt(e) ? e : e.id;
    return this.config.data_types[n] === "gauge";
  }, r.prototype.isDonutType = function(e) {
    var n = zt(e) ? e : e.id;
    return this.config.data_types[n] === "donut";
  }, r.prototype.isArcType = function(e) {
    return this.isPieType(e) || this.isDonutType(e) || this.isGaugeType(e);
  }, r.prototype.lineData = function(e) {
    return this.isLineType(e) ? [e] : [];
  }, r.prototype.arcData = function(e) {
    return this.isArcType(e.data) ? [e] : [];
  }, r.prototype.barData = function(e) {
    return this.isBarType(e) ? e.values : [];
  }, r.prototype.lineOrScatterOrStanfordData = function(e) {
    return this.isLineType(e) || this.isScatterType(e) || this.isStanfordType(e) ? e.values : [];
  }, r.prototype.barOrLineData = function(e) {
    return this.isBarType(e) || this.isLineType(e) ? e.values : [];
  }, r.prototype.isSafari = function() {
    var e = window.navigator.userAgent;
    return 0 <= e.indexOf("Safari") && e.indexOf("Chrome") < 0;
  }, r.prototype.isChrome = function() {
    return 0 <= window.navigator.userAgent.indexOf("Chrome");
  }, r.prototype.initZoom = function() {
    var e, n = this, a = n.d3, c = n.config;
    return n.zoom = a.zoom().on("start", function() {
      var p;
      c.zoom_type === "scroll" && ((p = a.event.sourceEvent) && p.type === "brush" || (e = p, c.zoom_onzoomstart.call(n.api, p)));
    }).on("zoom", function() {
      var p;
      c.zoom_type === "scroll" && ((p = a.event.sourceEvent) && p.type === "brush" || (n.redrawForZoom(), c.zoom_onzoom.call(n.api, n.x.orgDomain())));
    }).on("end", function() {
      var p;
      c.zoom_type === "scroll" && ((p = a.event.sourceEvent) && p.type === "brush" || p && e.clientX === p.clientX && e.clientY === p.clientY || c.zoom_onzoomend.call(n.api, n.x.orgDomain()));
    }), n.zoom.updateDomain = function() {
      return a.event && a.event.transform && (c.axis_rotated && c.zoom_type === "scroll" && a.event.sourceEvent.type === "mousemove" ? n.x.domain(a.event.transform.rescaleY(n.subX).domain()) : n.x.domain(a.event.transform.rescaleX(n.subX).domain())), this;
    }, n.zoom.updateExtent = function() {
      return this.scaleExtent([1, 1 / 0]).translateExtent([[0, 0], [n.width, n.height]]).extent([[0, 0], [n.width, n.height]]), this;
    }, n.zoom.update = function() {
      return this.updateExtent().updateDomain();
    }, n.zoom.updateExtent();
  }, r.prototype.zoomTransform = function(e) {
    var n = [this.x(e[0]), this.x(e[1])];
    return this.d3.zoomIdentity.scale(this.width / (n[1] - n[0])).translate(-n[0], 0);
  }, r.prototype.initDragZoom = function() {
    var e, n, a = this, c = a.d3, p = a.config, t = a.context = a.svg, i = a.margin.left + 20.5, s = a.margin.top + 0.5;
    p.zoom_type === "drag" && p.zoom_enabled && (e = function(o) {
      return o && o.map(function(l) {
        return a.x.invert(l);
      });
    }, n = a.dragZoomBrush = c.brushX().on("start", function() {
      a.api.unzoom(), a.svg.select("." + D.dragZoom).classed("disabled", false), p.zoom_onzoomstart.call(a.api, c.event.sourceEvent);
    }).on("brush", function() {
      p.zoom_onzoom.call(a.api, e(c.event.selection));
    }).on("end", function() {
      var o;
      c.event.selection != null && (o = e(c.event.selection), p.zoom_disableDefaultBehavior || a.api.zoom(o), a.svg.select("." + D.dragZoom).classed("disabled", true), p.zoom_onzoomend.call(a.api, o));
    }), t.append("g").classed(D.dragZoom, true).attr("clip-path", a.clipPath).attr("transform", "translate(" + i + "," + s + ")").call(n));
  }, r.prototype.getZoomDomain = function() {
    var e = this.config, n = this.d3;
    return [n.min([this.orgXDomain[0], e.zoom_x_min]), n.max([this.orgXDomain[1], e.zoom_x_max])];
  }, r.prototype.redrawForZoom = function() {
    var e = this, n = e.d3, a = e.config, c = e.zoom, p = e.x;
    a.zoom_enabled && e.filterTargetsToShow(e.data.targets).length !== 0 && (c.update(), a.zoom_disableDefaultBehavior || (e.isCategorized() && p.orgDomain()[0] === e.orgXDomain[0] && p.domain([e.orgXDomain[0] - 1e-10, p.orgDomain()[1]]), e.redraw({ withTransition: false, withY: a.zoom_rescale, withSubchart: false, withEventRect: false, withDimension: false }), n.event.sourceEvent && n.event.sourceEvent.type === "mousemove" && (e.cancelClick = true)));
  }, _e;
}), (function(r, ut) {
  typeof exports == "object" && typeof module < "u" ? ut(exports) : typeof define == "function" && define.amd ? define(["exports"], ut) : ut((r = typeof globalThis < "u" ? globalThis : r || self).Popper = {});
})(this, function(r) {
  "use strict";
  function ut(L) {
    if (L == null) return window;
    if (L.toString() !== "[object Window]") {
      var O = L.ownerDocument;
      return O && O.defaultView || window;
    }
    return L;
  }
  function ce(L) {
    return L instanceof ut(L).Element || L instanceof Element;
  }
  function me(L) {
    return L instanceof ut(L).HTMLElement || L instanceof HTMLElement;
  }
  function Kt(L) {
    return typeof ShadowRoot < "u" && (L instanceof ut(L).ShadowRoot || L instanceof ShadowRoot);
  }
  var q = Math.max, Le = Math.min, Ie = Math.round;
  function oe() {
    var L = navigator.userAgentData;
    return L != null && L.brands && Array.isArray(L.brands) ? L.brands.map(function(O) {
      return O.brand + "/" + O.version;
    }).join(" ") : navigator.userAgent;
  }
  function de() {
    return !/^((?!chrome|android).)*safari/i.test(oe());
  }
  function De(L, O, G) {
    O === void 0 && (O = false), G === void 0 && (G = false);
    var $ = L.getBoundingClientRect(), ct = 1, rt = 1;
    O && me(L) && (ct = L.offsetWidth > 0 && Ie($.width) / L.offsetWidth || 1, rt = L.offsetHeight > 0 && Ie($.height) / L.offsetHeight || 1);
    var _t = (ce(L) ? ut(L) : window).visualViewport, ft = !de() && G, gt = ($.left + (ft && _t ? _t.offsetLeft : 0)) / ct, yt = ($.top + (ft && _t ? _t.offsetTop : 0)) / rt, mt = $.width / ct, ht = $.height / rt;
    return { width: mt, height: ht, top: yt, right: gt + mt, bottom: yt + ht, left: gt, x: gt, y: yt };
  }
  function Ce(L) {
    var O = ut(L);
    return { scrollLeft: O.pageXOffset, scrollTop: O.pageYOffset };
  }
  function Et(L) {
    return L ? (L.nodeName || "").toLowerCase() : null;
  }
  function bt(L) {
    return ((ce(L) ? L.ownerDocument : L.document) || window.document).documentElement;
  }
  function Ot(L) {
    return De(bt(L)).left + Ce(L).scrollLeft;
  }
  function Ft(L) {
    return ut(L).getComputedStyle(L);
  }
  function xt(L) {
    var O = Ft(L), G = O.overflow, $ = O.overflowX, ct = O.overflowY;
    return /auto|scroll|overlay|hidden/.test(G + ct + $);
  }
  function pe(L, O, G) {
    G === void 0 && (G = false);
    var $, ct, rt = me(O), _t = me(O) && (function(ht) {
      var Dt = ht.getBoundingClientRect(), Qt = Ie(Dt.width) / ht.offsetWidth || 1, Ut = Ie(Dt.height) / ht.offsetHeight || 1;
      return Qt !== 1 || Ut !== 1;
    })(O), ft = bt(O), gt = De(L, _t, G), yt = { scrollLeft: 0, scrollTop: 0 }, mt = { x: 0, y: 0 };
    return (rt || !rt && !G) && ((Et(O) !== "body" || xt(ft)) && (yt = ($ = O) !== ut($) && me($) ? { scrollLeft: (ct = $).scrollLeft, scrollTop: ct.scrollTop } : Ce($)), me(O) ? ((mt = De(O, true)).x += O.clientLeft, mt.y += O.clientTop) : ft && (mt.x = Ot(ft))), { x: gt.left + yt.scrollLeft - mt.x, y: gt.top + yt.scrollTop - mt.y, width: gt.width, height: gt.height };
  }
  function zt(L) {
    var O = De(L), G = L.offsetWidth, $ = L.offsetHeight;
    return Math.abs(O.width - G) <= 1 && (G = O.width), Math.abs(O.height - $) <= 1 && ($ = O.height), { x: L.offsetLeft, y: L.offsetTop, width: G, height: $ };
  }
  function jt(L) {
    return Et(L) === "html" ? L : L.assignedSlot || L.parentNode || (Kt(L) ? L.host : null) || bt(L);
  }
  function D(L) {
    return ["html", "body", "#document"].indexOf(Et(L)) >= 0 ? L.ownerDocument.body : me(L) && xt(L) ? L : D(jt(L));
  }
  function Qe(L, O) {
    var G;
    O === void 0 && (O = []);
    var $ = D(L), ct = $ === ((G = L.ownerDocument) == null ? void 0 : G.body), rt = ut($), _t = ct ? [rt].concat(rt.visualViewport || [], xt($) ? $ : []) : $, ft = O.concat(_t);
    return ct ? ft : ft.concat(Qe(jt(_t)));
  }
  function y(L) {
    return ["table", "td", "th"].indexOf(Et(L)) >= 0;
  }
  function _e(L) {
    return me(L) && Ft(L).position !== "fixed" ? L.offsetParent : null;
  }
  function ie(L) {
    for (var O = ut(L), G = _e(L); G && y(G) && Ft(G).position === "static"; ) G = _e(G);
    return G && (Et(G) === "html" || Et(G) === "body" && Ft(G).position === "static") ? O : G || (function($) {
      var ct = /firefox/i.test(oe());
      if (/Trident/i.test(oe()) && me($) && Ft($).position === "fixed") return null;
      var rt = jt($);
      for (Kt(rt) && (rt = rt.host); me(rt) && ["html", "body"].indexOf(Et(rt)) < 0; ) {
        var _t = Ft(rt);
        if (_t.transform !== "none" || _t.perspective !== "none" || _t.contain === "paint" || ["transform", "perspective"].indexOf(_t.willChange) !== -1 || ct && _t.willChange === "filter" || ct && _t.filter && _t.filter !== "none") return rt;
        rt = rt.parentNode;
      }
      return null;
    })(L) || O;
  }
  var Ae = "top", Ne = "bottom", Y = "right", z = "left", e = "auto", n = [Ae, Ne, Y, z], a = "start", c = "end", p = "viewport", t = "popper", i = n.reduce(function(L, O) {
    return L.concat([O + "-" + a, O + "-" + c]);
  }, []), s = [].concat(n, [e]).reduce(function(L, O) {
    return L.concat([O, O + "-" + a, O + "-" + c]);
  }, []), o = ["beforeRead", "read", "afterRead", "beforeMain", "main", "afterMain", "beforeWrite", "write", "afterWrite"];
  function l(L) {
    var O = /* @__PURE__ */ new Map(), G = /* @__PURE__ */ new Set(), $ = [];
    function ct(rt) {
      G.add(rt.name), [].concat(rt.requires || [], rt.requiresIfExists || []).forEach(function(_t) {
        if (!G.has(_t)) {
          var ft = O.get(_t);
          ft && ct(ft);
        }
      }), $.push(rt);
    }
    return L.forEach(function(rt) {
      O.set(rt.name, rt);
    }), L.forEach(function(rt) {
      G.has(rt.name) || ct(rt);
    }), $;
  }
  function u(L, O) {
    var G = O.getRootNode && O.getRootNode();
    if (L.contains(O)) return true;
    if (G && Kt(G)) {
      var $ = O;
      do {
        if ($ && L.isSameNode($)) return true;
        $ = $.parentNode || $.host;
      } while ($);
    }
    return false;
  }
  function m(L) {
    return Object.assign({}, L, { left: L.x, top: L.y, right: L.x + L.width, bottom: L.y + L.height });
  }
  function f(L, O, G) {
    return O === p ? m((function($, ct) {
      var rt = ut($), _t = bt($), ft = rt.visualViewport, gt = _t.clientWidth, yt = _t.clientHeight, mt = 0, ht = 0;
      if (ft) {
        gt = ft.width, yt = ft.height;
        var Dt = de();
        (Dt || !Dt && ct === "fixed") && (mt = ft.offsetLeft, ht = ft.offsetTop);
      }
      return { width: gt, height: yt, x: mt + Ot($), y: ht };
    })(L, G)) : ce(O) ? (function($, ct) {
      var rt = De($, false, ct === "fixed");
      return rt.top = rt.top + $.clientTop, rt.left = rt.left + $.clientLeft, rt.bottom = rt.top + $.clientHeight, rt.right = rt.left + $.clientWidth, rt.width = $.clientWidth, rt.height = $.clientHeight, rt.x = rt.left, rt.y = rt.top, rt;
    })(O, G) : m((function($) {
      var ct, rt = bt($), _t = Ce($), ft = (ct = $.ownerDocument) == null ? void 0 : ct.body, gt = q(rt.scrollWidth, rt.clientWidth, ft ? ft.scrollWidth : 0, ft ? ft.clientWidth : 0), yt = q(rt.scrollHeight, rt.clientHeight, ft ? ft.scrollHeight : 0, ft ? ft.clientHeight : 0), mt = -_t.scrollLeft + Ot($), ht = -_t.scrollTop;
      return Ft(ft || rt).direction === "rtl" && (mt += q(rt.clientWidth, ft ? ft.clientWidth : 0) - gt), { width: gt, height: yt, x: mt, y: ht };
    })(bt(L)));
  }
  function _(L, O, G, $) {
    var ct = O === "clippingParents" ? (function(gt) {
      var yt = Qe(jt(gt)), mt = ["absolute", "fixed"].indexOf(Ft(gt).position) >= 0 && me(gt) ? ie(gt) : gt;
      return ce(mt) ? yt.filter(function(ht) {
        return ce(ht) && u(ht, mt) && Et(ht) !== "body";
      }) : [];
    })(L) : [].concat(O), rt = [].concat(ct, [G]), _t = rt[0], ft = rt.reduce(function(gt, yt) {
      var mt = f(L, yt, $);
      return gt.top = q(mt.top, gt.top), gt.right = Le(mt.right, gt.right), gt.bottom = Le(mt.bottom, gt.bottom), gt.left = q(mt.left, gt.left), gt;
    }, f(L, _t, $));
    return ft.width = ft.right - ft.left, ft.height = ft.bottom - ft.top, ft.x = ft.left, ft.y = ft.top, ft;
  }
  function w(L) {
    return L.split("-")[0];
  }
  function S(L) {
    return L.split("-")[1];
  }
  function k(L) {
    return ["top", "bottom"].indexOf(L) >= 0 ? "x" : "y";
  }
  function x(L) {
    var O, G = L.reference, $ = L.element, ct = L.placement, rt = ct ? w(ct) : null, _t = ct ? S(ct) : null, ft = G.x + G.width / 2 - $.width / 2, gt = G.y + G.height / 2 - $.height / 2;
    switch (rt) {
      case Ae:
        O = { x: ft, y: G.y - $.height };
        break;
      case Ne:
        O = { x: ft, y: G.y + G.height };
        break;
      case Y:
        O = { x: G.x + G.width, y: gt };
        break;
      case z:
        O = { x: G.x - $.width, y: gt };
        break;
      default:
        O = { x: G.x, y: G.y };
    }
    var yt = rt ? k(rt) : null;
    if (yt != null) {
      var mt = yt === "y" ? "height" : "width";
      switch (_t) {
        case a:
          O[yt] = O[yt] - (G[mt] / 2 - $[mt] / 2);
          break;
        case c:
          O[yt] = O[yt] + (G[mt] / 2 - $[mt] / 2);
      }
    }
    return O;
  }
  function M(L) {
    return Object.assign({}, { top: 0, right: 0, bottom: 0, left: 0 }, L);
  }
  function I(L, O) {
    return O.reduce(function(G, $) {
      return G[$] = L, G;
    }, {});
  }
  function F(L, O) {
    O === void 0 && (O = {});
    var G = O, $ = G.placement, ct = $ === void 0 ? L.placement : $, rt = G.strategy, _t = rt === void 0 ? L.strategy : rt, ft = G.boundary, gt = ft === void 0 ? "clippingParents" : ft, yt = G.rootBoundary, mt = yt === void 0 ? p : yt, ht = G.elementContext, Dt = ht === void 0 ? t : ht, Qt = G.altBoundary, Ut = Qt !== void 0 && Qt, Mt = G.padding, Yt = Mt === void 0 ? 0 : Mt, Se = M(typeof Yt != "number" ? Yt : I(Yt, n)), Xt = Dt === t ? "reference" : t, qt = L.rects.popper, ne = L.elements[Ut ? Xt : Dt], Wt = _(ce(ne) ? ne : ne.contextElement || bt(L.elements.popper), gt, mt, _t), Rt = De(L.elements.reference), re = x({ reference: Rt, element: qt, strategy: "absolute", placement: ct }), be = m(Object.assign({}, qt, re)), he = Dt === t ? be : Rt, Te = { top: Wt.top - he.top + Se.top, bottom: he.bottom - Wt.bottom + Se.bottom, left: Wt.left - he.left + Se.left, right: he.right - Wt.right + Se.right }, Re = L.modifiersData.offset;
    if (Dt === t && Re) {
      var ei = Re[ct];
      Object.keys(Te).forEach(function(ri) {
        var ui = [Y, Ne].indexOf(ri) >= 0 ? 1 : -1, oi = [Ae, Ne].indexOf(ri) >= 0 ? "y" : "x";
        Te[ri] += ei[oi] * ui;
      });
    }
    return Te;
  }
  var B = { placement: "bottom", modifiers: [], strategy: "absolute" };
  function Z() {
    for (var L = arguments.length, O = new Array(L), G = 0; G < L; G++) O[G] = arguments[G];
    return !O.some(function($) {
      return !($ && typeof $.getBoundingClientRect == "function");
    });
  }
  function J(L) {
    L === void 0 && (L = {});
    var O = L, G = O.defaultModifiers, $ = G === void 0 ? [] : G, ct = O.defaultOptions, rt = ct === void 0 ? B : ct;
    return function(_t, ft, gt) {
      gt === void 0 && (gt = rt);
      var yt, mt, ht = { placement: "bottom", orderedModifiers: [], options: Object.assign({}, B, rt), modifiersData: {}, elements: { reference: _t, popper: ft }, attributes: {}, styles: {} }, Dt = [], Qt = false, Ut = { state: ht, setOptions: function(Yt) {
        var Se = typeof Yt == "function" ? Yt(ht.options) : Yt;
        Mt(), ht.options = Object.assign({}, rt, ht.options, Se), ht.scrollParents = { reference: ce(_t) ? Qe(_t) : _t.contextElement ? Qe(_t.contextElement) : [], popper: Qe(ft) };
        var Xt, qt, ne = (function(Wt) {
          var Rt = l(Wt);
          return o.reduce(function(re, be) {
            return re.concat(Rt.filter(function(he) {
              return he.phase === be;
            }));
          }, []);
        })((Xt = [].concat($, ht.options.modifiers), qt = Xt.reduce(function(Wt, Rt) {
          var re = Wt[Rt.name];
          return Wt[Rt.name] = re ? Object.assign({}, re, Rt, { options: Object.assign({}, re.options, Rt.options), data: Object.assign({}, re.data, Rt.data) }) : Rt, Wt;
        }, {}), Object.keys(qt).map(function(Wt) {
          return qt[Wt];
        })));
        return ht.orderedModifiers = ne.filter(function(Wt) {
          return Wt.enabled;
        }), ht.orderedModifiers.forEach(function(Wt) {
          var Rt = Wt.name, re = Wt.options, be = re === void 0 ? {} : re, he = Wt.effect;
          if (typeof he == "function") {
            var Te = he({ state: ht, name: Rt, instance: Ut, options: be }), Re = function() {
            };
            Dt.push(Te || Re);
          }
        }), Ut.update();
      }, forceUpdate: function() {
        if (!Qt) {
          var Yt = ht.elements, Se = Yt.reference, Xt = Yt.popper;
          if (Z(Se, Xt)) {
            ht.rects = { reference: pe(Se, ie(Xt), ht.options.strategy === "fixed"), popper: zt(Xt) }, ht.reset = false, ht.placement = ht.options.placement, ht.orderedModifiers.forEach(function(he) {
              return ht.modifiersData[he.name] = Object.assign({}, he.data);
            });
            for (var qt = 0; qt < ht.orderedModifiers.length; qt++) if (ht.reset !== true) {
              var ne = ht.orderedModifiers[qt], Wt = ne.fn, Rt = ne.options, re = Rt === void 0 ? {} : Rt, be = ne.name;
              typeof Wt == "function" && (ht = Wt({ state: ht, options: re, name: be, instance: Ut }) || ht);
            } else ht.reset = false, qt = -1;
          }
        }
      }, update: (yt = function() {
        return new Promise(function(Yt) {
          Ut.forceUpdate(), Yt(ht);
        });
      }, function() {
        return mt || (mt = new Promise(function(Yt) {
          Promise.resolve().then(function() {
            mt = void 0, Yt(yt());
          });
        })), mt;
      }), destroy: function() {
        Mt(), Qt = true;
      } };
      if (!Z(_t, ft)) return Ut;
      function Mt() {
        Dt.forEach(function(Yt) {
          return Yt();
        }), Dt = [];
      }
      return Ut.setOptions(gt).then(function(Yt) {
        !Qt && gt.onFirstUpdate && gt.onFirstUpdate(Yt);
      }), Ut;
    };
  }
  var X = { passive: true }, it = { name: "eventListeners", enabled: true, phase: "write", fn: function() {
  }, effect: function(L) {
    var O = L.state, G = L.instance, $ = L.options, ct = $.scroll, rt = ct === void 0 || ct, _t = $.resize, ft = _t === void 0 || _t, gt = ut(O.elements.popper), yt = [].concat(O.scrollParents.reference, O.scrollParents.popper);
    return rt && yt.forEach(function(mt) {
      mt.addEventListener("scroll", G.update, X);
    }), ft && gt.addEventListener("resize", G.update, X), function() {
      rt && yt.forEach(function(mt) {
        mt.removeEventListener("scroll", G.update, X);
      }), ft && gt.removeEventListener("resize", G.update, X);
    };
  }, data: {} }, st = { name: "popperOffsets", enabled: true, phase: "read", fn: function(L) {
    var O = L.state, G = L.name;
    O.modifiersData[G] = x({ reference: O.rects.reference, element: O.rects.popper, strategy: "absolute", placement: O.placement });
  }, data: {} }, dt = { top: "auto", right: "auto", bottom: "auto", left: "auto" };
  function wt(L) {
    var O, G = L.popper, $ = L.popperRect, ct = L.placement, rt = L.variation, _t = L.offsets, ft = L.position, gt = L.gpuAcceleration, yt = L.adaptive, mt = L.roundOffsets, ht = L.isFixed, Dt = _t.x, Qt = Dt === void 0 ? 0 : Dt, Ut = _t.y, Mt = Ut === void 0 ? 0 : Ut, Yt = typeof mt == "function" ? mt({ x: Qt, y: Mt }) : { x: Qt, y: Mt };
    Qt = Yt.x, Mt = Yt.y;
    var Se = _t.hasOwnProperty("x"), Xt = _t.hasOwnProperty("y"), qt = z, ne = Ae, Wt = window;
    if (yt) {
      var Rt = ie(G), re = "clientHeight", be = "clientWidth";
      Rt === ut(G) && Ft(Rt = bt(G)).position !== "static" && ft === "absolute" && (re = "scrollHeight", be = "scrollWidth"), Rt = Rt, (ct === Ae || (ct === z || ct === Y) && rt === c) && (ne = Ne, Mt -= (ht && Rt === Wt && Wt.visualViewport ? Wt.visualViewport.height : Rt[re]) - $.height, Mt *= gt ? 1 : -1), (ct === z || (ct === Ae || ct === Ne) && rt === c) && (qt = Y, Qt -= (ht && Rt === Wt && Wt.visualViewport ? Wt.visualViewport.width : Rt[be]) - $.width, Qt *= gt ? 1 : -1);
    }
    var he, Te = Object.assign({ position: ft }, yt && dt), Re = mt === true ? (function(ei, ri) {
      var ui = ei.x, oi = ei.y, We = ri.devicePixelRatio || 1;
      return { x: Ie(ui * We) / We || 0, y: Ie(oi * We) / We || 0 };
    })({ x: Qt, y: Mt }, ut(G)) : { x: Qt, y: Mt };
    return Qt = Re.x, Mt = Re.y, gt ? Object.assign({}, Te, ((he = {})[ne] = Xt ? "0" : "", he[qt] = Se ? "0" : "", he.transform = (Wt.devicePixelRatio || 1) <= 1 ? "translate(" + Qt + "px, " + Mt + "px)" : "translate3d(" + Qt + "px, " + Mt + "px, 0)", he)) : Object.assign({}, Te, ((O = {})[ne] = Xt ? Mt + "px" : "", O[qt] = Se ? Qt + "px" : "", O.transform = "", O));
  }
  var et = { name: "computeStyles", enabled: true, phase: "beforeWrite", fn: function(L) {
    var O = L.state, G = L.options, $ = G.gpuAcceleration, ct = $ === void 0 || $, rt = G.adaptive, _t = rt === void 0 || rt, ft = G.roundOffsets, gt = ft === void 0 || ft, yt = { placement: w(O.placement), variation: S(O.placement), popper: O.elements.popper, popperRect: O.rects.popper, gpuAcceleration: ct, isFixed: O.options.strategy === "fixed" };
    O.modifiersData.popperOffsets != null && (O.styles.popper = Object.assign({}, O.styles.popper, wt(Object.assign({}, yt, { offsets: O.modifiersData.popperOffsets, position: O.options.strategy, adaptive: _t, roundOffsets: gt })))), O.modifiersData.arrow != null && (O.styles.arrow = Object.assign({}, O.styles.arrow, wt(Object.assign({}, yt, { offsets: O.modifiersData.arrow, position: "absolute", adaptive: false, roundOffsets: gt })))), O.attributes.popper = Object.assign({}, O.attributes.popper, { "data-popper-placement": O.placement });
  }, data: {} }, Pt = { name: "applyStyles", enabled: true, phase: "write", fn: function(L) {
    var O = L.state;
    Object.keys(O.elements).forEach(function(G) {
      var $ = O.styles[G] || {}, ct = O.attributes[G] || {}, rt = O.elements[G];
      me(rt) && Et(rt) && (Object.assign(rt.style, $), Object.keys(ct).forEach(function(_t) {
        var ft = ct[_t];
        ft === false ? rt.removeAttribute(_t) : rt.setAttribute(_t, ft === true ? "" : ft);
      }));
    });
  }, effect: function(L) {
    var O = L.state, G = { popper: { position: O.options.strategy, left: "0", top: "0", margin: "0" }, arrow: { position: "absolute" }, reference: {} };
    return Object.assign(O.elements.popper.style, G.popper), O.styles = G, O.elements.arrow && Object.assign(O.elements.arrow.style, G.arrow), function() {
      Object.keys(O.elements).forEach(function($) {
        var ct = O.elements[$], rt = O.attributes[$] || {}, _t = Object.keys(O.styles.hasOwnProperty($) ? O.styles[$] : G[$]).reduce(function(ft, gt) {
          return ft[gt] = "", ft;
        }, {});
        me(ct) && Et(ct) && (Object.assign(ct.style, _t), Object.keys(rt).forEach(function(ft) {
          ct.removeAttribute(ft);
        }));
      });
    };
  }, requires: ["computeStyles"] }, ee = { name: "offset", enabled: true, phase: "main", requires: ["popperOffsets"], fn: function(L) {
    var O = L.state, G = L.options, $ = L.name, ct = G.offset, rt = ct === void 0 ? [0, 0] : ct, _t = s.reduce(function(mt, ht) {
      return mt[ht] = (function(Dt, Qt, Ut) {
        var Mt = w(Dt), Yt = [z, Ae].indexOf(Mt) >= 0 ? -1 : 1, Se = typeof Ut == "function" ? Ut(Object.assign({}, Qt, { placement: Dt })) : Ut, Xt = Se[0], qt = Se[1];
        return Xt = Xt || 0, qt = (qt || 0) * Yt, [z, Y].indexOf(Mt) >= 0 ? { x: qt, y: Xt } : { x: Xt, y: qt };
      })(ht, O.rects, rt), mt;
    }, {}), ft = _t[O.placement], gt = ft.x, yt = ft.y;
    O.modifiersData.popperOffsets != null && (O.modifiersData.popperOffsets.x += gt, O.modifiersData.popperOffsets.y += yt), O.modifiersData[$] = _t;
  } }, vt = { left: "right", right: "left", bottom: "top", top: "bottom" };
  function Gt(L) {
    return L.replace(/left|right|bottom|top/g, function(O) {
      return vt[O];
    });
  }
  var Vt = { start: "end", end: "start" };
  function pt(L) {
    return L.replace(/start|end/g, function(O) {
      return Vt[O];
    });
  }
  function Ht(L, O) {
    O === void 0 && (O = {});
    var G = O, $ = G.placement, ct = G.boundary, rt = G.rootBoundary, _t = G.padding, ft = G.flipVariations, gt = G.allowedAutoPlacements, yt = gt === void 0 ? s : gt, mt = S($), ht = mt ? ft ? i : i.filter(function(Ut) {
      return S(Ut) === mt;
    }) : n, Dt = ht.filter(function(Ut) {
      return yt.indexOf(Ut) >= 0;
    });
    Dt.length === 0 && (Dt = ht);
    var Qt = Dt.reduce(function(Ut, Mt) {
      return Ut[Mt] = F(L, { placement: Mt, boundary: ct, rootBoundary: rt, padding: _t })[w(Mt)], Ut;
    }, {});
    return Object.keys(Qt).sort(function(Ut, Mt) {
      return Qt[Ut] - Qt[Mt];
    });
  }
  var Oe = { name: "flip", enabled: true, phase: "main", fn: function(L) {
    var O = L.state, G = L.options, $ = L.name;
    if (!O.modifiersData[$]._skip) {
      for (var ct = G.mainAxis, rt = ct === void 0 || ct, _t = G.altAxis, ft = _t === void 0 || _t, gt = G.fallbackPlacements, yt = G.padding, mt = G.boundary, ht = G.rootBoundary, Dt = G.altBoundary, Qt = G.flipVariations, Ut = Qt === void 0 || Qt, Mt = G.allowedAutoPlacements, Yt = O.options.placement, Se = w(Yt), Xt = gt || (Se === Yt || !Ut ? [Gt(Yt)] : (function(ai) {
        if (w(ai) === e) return [];
        var Me = Gt(ai);
        return [pt(ai), Me, pt(Me)];
      })(Yt)), qt = [Yt].concat(Xt).reduce(function(ai, Me) {
        return ai.concat(w(Me) === e ? Ht(O, { placement: Me, boundary: mt, rootBoundary: ht, padding: yt, flipVariations: Ut, allowedAutoPlacements: Mt }) : Me);
      }, []), ne = O.rects.reference, Wt = O.rects.popper, Rt = /* @__PURE__ */ new Map(), re = true, be = qt[0], he = 0; he < qt.length; he++) {
        var Te = qt[he], Re = w(Te), ei = S(Te) === a, ri = [Ae, Ne].indexOf(Re) >= 0, ui = ri ? "width" : "height", oi = F(O, { placement: Te, boundary: mt, rootBoundary: ht, altBoundary: Dt, padding: yt }), We = ri ? ei ? Y : z : ei ? Ne : Ae;
        ne[ui] > Wt[ui] && (We = Gt(We));
        var Si = Gt(We), Ti = [];
        if (rt && Ti.push(oi[Re] <= 0), ft && Ti.push(oi[We] <= 0, oi[Si] <= 0), Ti.every(function(ai) {
          return ai;
        })) {
          be = Te, re = false;
          break;
        }
        Rt.set(Te, Ti);
      }
      if (re) for (var Fi = function(ai) {
        var Me = qt.find(function(ti) {
          var Di = Rt.get(ti);
          if (Di) return Di.slice(0, ai).every(function(li) {
            return li;
          });
        });
        if (Me) return be = Me, "break";
      }, vi = Ut ? 3 : 1; vi > 0 && Fi(vi) !== "break"; vi--) ;
      O.placement !== be && (O.modifiersData[$]._skip = true, O.placement = be, O.reset = true);
    }
  }, requiresIfExists: ["offset"], data: { _skip: false } };
  function ve(L, O, G) {
    return q(L, Le(O, G));
  }
  var Nt = { name: "preventOverflow", enabled: true, phase: "main", fn: function(L) {
    var O = L.state, G = L.options, $ = L.name, ct = G.mainAxis, rt = ct === void 0 || ct, _t = G.altAxis, ft = _t !== void 0 && _t, gt = G.boundary, yt = G.rootBoundary, mt = G.altBoundary, ht = G.padding, Dt = G.tether, Qt = Dt === void 0 || Dt, Ut = G.tetherOffset, Mt = Ut === void 0 ? 0 : Ut, Yt = F(O, { boundary: gt, rootBoundary: yt, padding: ht, altBoundary: mt }), Se = w(O.placement), Xt = S(O.placement), qt = !Xt, ne = k(Se), Wt = ne === "x" ? "y" : "x", Rt = O.modifiersData.popperOffsets, re = O.rects.reference, be = O.rects.popper, he = typeof Mt == "function" ? Mt(Object.assign({}, O.rects, { placement: O.placement })) : Mt, Te = typeof he == "number" ? { mainAxis: he, altAxis: he } : Object.assign({ mainAxis: 0, altAxis: 0 }, he), Re = O.modifiersData.offset ? O.modifiersData.offset[O.placement] : null, ei = { x: 0, y: 0 };
    if (Rt) {
      if (rt) {
        var ri, ui = ne === "y" ? Ae : z, oi = ne === "y" ? Ne : Y, We = ne === "y" ? "height" : "width", Si = Rt[ne], Ti = Si + Yt[ui], Fi = Si - Yt[oi], vi = Qt ? -be[We] / 2 : 0, ai = Xt === a ? re[We] : be[We], Me = Xt === a ? -be[We] : -re[We], ti = O.elements.arrow, Di = Qt && ti ? zt(ti) : { width: 0, height: 0 }, li = O.modifiersData["arrow#persistent"] ? O.modifiersData["arrow#persistent"].padding : { top: 0, right: 0, bottom: 0, left: 0 }, on = li[ui], _n = li[oi], nn = ve(0, re[We], Di[We]), an = qt ? re[We] / 2 - vi - nn - on - Te.mainAxis : ai - nn - on - Te.mainAxis, vn = qt ? -re[We] / 2 + vi + nn + _n + Te.mainAxis : Me + nn + _n + Te.mainAxis, zi = O.elements.arrow && ie(O.elements.arrow), yn = zi ? ne === "y" ? zi.clientTop || 0 : zi.clientLeft || 0 : 0, ci = (ri = Re?.[ne]) != null ? ri : 0, hi = Si + vn - ci, Ei = ve(Qt ? Le(Ti, Si + an - ci - yn) : Ti, Si, Qt ? q(Fi, hi) : Fi);
        Rt[ne] = Ei, ei[ne] = Ei - Si;
      }
      if (ft) {
        var ln, bn = ne === "x" ? Ae : z, Li = ne === "x" ? Ne : Y, ni = Rt[Wt], Ii = Wt === "y" ? "height" : "width", qi = ni + Yt[bn], Gi = ni - Yt[Li], sn = [Ae, z].indexOf(Se) !== -1, Ui = (ln = Re?.[Wt]) != null ? ln : 0, cn = sn ? qi : ni - re[Ii] - be[Ii] - Ui + Te.altAxis, hn = sn ? ni + re[Ii] + be[Ii] - Ui - Te.altAxis : Gi, un = Qt && sn ? (function(dn, xn, ji) {
          var $i = ve(dn, xn, ji);
          return $i > ji ? ji : $i;
        })(cn, ni, hn) : ve(Qt ? cn : qi, ni, Qt ? hn : Gi);
        Rt[Wt] = un, ei[Wt] = un - ni;
      }
      O.modifiersData[$] = ei;
    }
  }, requiresIfExists: ["offset"] }, ae = { name: "arrow", enabled: true, phase: "main", fn: function(L) {
    var O, G = L.state, $ = L.name, ct = L.options, rt = G.elements.arrow, _t = G.modifiersData.popperOffsets, ft = w(G.placement), gt = k(ft), yt = [z, Y].indexOf(ft) >= 0 ? "height" : "width";
    if (rt && _t) {
      var mt = (function(be, he) {
        return M(typeof (be = typeof be == "function" ? be(Object.assign({}, he.rects, { placement: he.placement })) : be) != "number" ? be : I(be, n));
      })(ct.padding, G), ht = zt(rt), Dt = gt === "y" ? Ae : z, Qt = gt === "y" ? Ne : Y, Ut = G.rects.reference[yt] + G.rects.reference[gt] - _t[gt] - G.rects.popper[yt], Mt = _t[gt] - G.rects.reference[gt], Yt = ie(rt), Se = Yt ? gt === "y" ? Yt.clientHeight || 0 : Yt.clientWidth || 0 : 0, Xt = Ut / 2 - Mt / 2, qt = mt[Dt], ne = Se - ht[yt] - mt[Qt], Wt = Se / 2 - ht[yt] / 2 + Xt, Rt = ve(qt, Wt, ne), re = gt;
      G.modifiersData[$] = ((O = {})[re] = Rt, O.centerOffset = Rt - Wt, O);
    }
  }, effect: function(L) {
    var O = L.state, G = L.options.element, $ = G === void 0 ? "[data-popper-arrow]" : G;
    $ != null && (typeof $ != "string" || ($ = O.elements.popper.querySelector($))) && u(O.elements.popper, $) && (O.elements.arrow = $);
  }, requires: ["popperOffsets"], requiresIfExists: ["preventOverflow"] };
  function ye(L, O, G) {
    return G === void 0 && (G = { x: 0, y: 0 }), { top: L.top - O.height - G.y, right: L.right - O.width + G.x, bottom: L.bottom - O.height + G.y, left: L.left - O.width - G.x };
  }
  function ke(L) {
    return [Ae, Y, Ne, z].some(function(O) {
      return L[O] >= 0;
    });
  }
  var le = { name: "hide", enabled: true, phase: "main", requiresIfExists: ["preventOverflow"], fn: function(L) {
    var O = L.state, G = L.name, $ = O.rects.reference, ct = O.rects.popper, rt = O.modifiersData.preventOverflow, _t = F(O, { elementContext: "reference" }), ft = F(O, { altBoundary: true }), gt = ye(_t, $), yt = ye(ft, ct, rt), mt = ke(gt), ht = ke(yt);
    O.modifiersData[G] = { referenceClippingOffsets: gt, popperEscapeOffsets: yt, isReferenceHidden: mt, hasPopperEscaped: ht }, O.attributes.popper = Object.assign({}, O.attributes.popper, { "data-popper-reference-hidden": mt, "data-popper-escaped": ht });
  } }, Pe = J({ defaultModifiers: [it, st, et, Pt] }), He = [it, st, et, Pt, ee, Oe, Nt, ae, le], ue = J({ defaultModifiers: He });
  r.applyStyles = Pt, r.arrow = ae, r.computeStyles = et, r.createPopper = ue, r.createPopperLite = Pe, r.defaultModifiers = He, r.detectOverflow = F, r.eventListeners = it, r.flip = Oe, r.hide = le, r.offset = ee, r.popperGenerator = J, r.popperOffsets = st, r.preventOverflow = Nt, Object.defineProperty(r, "__esModule", { value: true });
});
/*!
* Bootstrap v5.3.8 (https://getbootstrap.com/)
* Copyright 2011-2025 The Bootstrap Authors (https://github.com/twbs/bootstrap/graphs/contributors)
* Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
*/
(function(r, ut) {
  typeof exports == "object" && typeof module < "u" ? module.exports = ut(require("@popperjs/core")) : typeof define == "function" && define.amd ? define(["@popperjs/core"], ut) : (r = typeof globalThis < "u" ? globalThis : r || self).bootstrap = ut(r.Popper);
})(this, function(r) {
  "use strict";
  function ut(V) {
    const g = Object.create(null, { [Symbol.toStringTag]: { value: "Module" } });
    if (V) {
      for (const C in V) if (C !== "default") {
        const H = Object.getOwnPropertyDescriptor(V, C);
        Object.defineProperty(g, C, H.get ? H : { enumerable: true, get: () => V[C] });
      }
    }
    return g.default = V, Object.freeze(g);
  }
  const ce = ut(r), me = /* @__PURE__ */ new Map(), Kt = { set(V, g, C) {
    me.has(V) || me.set(V, /* @__PURE__ */ new Map());
    const H = me.get(V);
    H.has(g) || H.size === 0 ? H.set(g, C) : console.error(`Bootstrap doesn't allow more than one instance per element. Bound instance: ${Array.from(H.keys())[0]}.`);
  }, get: (V, g) => me.has(V) && me.get(V).get(g) || null, remove(V, g) {
    if (!me.has(V)) return;
    const C = me.get(V);
    C.delete(g), C.size === 0 && me.delete(V);
  } }, q = "transitionend", Le = (V) => (V && window.CSS && window.CSS.escape && (V = V.replace(/#([^\s"#']+)/g, (g, C) => `#${CSS.escape(C)}`)), V), Ie = (V) => V == null ? `${V}` : Object.prototype.toString.call(V).match(/\s([a-z]+)/i)[1].toLowerCase(), oe = (V) => {
    V.dispatchEvent(new Event(q));
  }, de = (V) => !(!V || typeof V != "object") && (V.jquery !== void 0 && (V = V[0]), V.nodeType !== void 0), De = (V) => de(V) ? V.jquery ? V[0] : V : typeof V == "string" && V.length > 0 ? document.querySelector(Le(V)) : null, Ce = (V) => {
    if (!de(V) || V.getClientRects().length === 0) return false;
    const g = getComputedStyle(V).getPropertyValue("visibility") === "visible", C = V.closest("details:not([open])");
    if (!C) return g;
    if (C !== V) {
      const H = V.closest("summary");
      if (H && H.parentNode !== C || H === null) return false;
    }
    return g;
  }, Et = (V) => !V || V.nodeType !== Node.ELEMENT_NODE || !!V.classList.contains("disabled") || (V.disabled !== void 0 ? V.disabled : V.hasAttribute("disabled") && V.getAttribute("disabled") !== "false"), bt = (V) => {
    if (!document.documentElement.attachShadow) return null;
    if (typeof V.getRootNode == "function") {
      const g = V.getRootNode();
      return g instanceof ShadowRoot ? g : null;
    }
    return V instanceof ShadowRoot ? V : V.parentNode ? bt(V.parentNode) : null;
  }, Ot = () => {
  }, Ft = (V) => {
    V.offsetHeight;
  }, xt = () => window.jQuery && !document.body.hasAttribute("data-bs-no-jquery") ? window.jQuery : null, pe = [], zt = () => document.documentElement.dir === "rtl", jt = (V) => {
    var g;
    g = () => {
      const C = xt();
      if (C) {
        const H = V.NAME, ot = C.fn[H];
        C.fn[H] = V.jQueryInterface, C.fn[H].Constructor = V, C.fn[H].noConflict = () => (C.fn[H] = ot, V.jQueryInterface);
      }
    }, document.readyState === "loading" ? (pe.length || document.addEventListener("DOMContentLoaded", () => {
      for (const C of pe) C();
    }), pe.push(g)) : g();
  }, D = (V, g = [], C = V) => typeof V == "function" ? V.call(...g) : C, Qe = (V, g, C = true) => {
    if (!C) return void D(V);
    const H = ((It) => {
      if (!It) return 0;
      let { transitionDuration: Ee, transitionDelay: $e } = window.getComputedStyle(It);
      const _i = Number.parseFloat(Ee), wi = Number.parseFloat($e);
      return _i || wi ? (Ee = Ee.split(",")[0], $e = $e.split(",")[0], 1e3 * (Number.parseFloat(Ee) + Number.parseFloat($e))) : 0;
    })(g) + 5;
    let ot = false;
    const St = ({ target: It }) => {
      It === g && (ot = true, g.removeEventListener(q, St), D(V));
    };
    g.addEventListener(q, St), setTimeout(() => {
      ot || oe(g);
    }, H);
  }, y = (V, g, C, H) => {
    const ot = V.length;
    let St = V.indexOf(g);
    return St === -1 ? !C && H ? V[ot - 1] : V[0] : (St += C ? 1 : -1, H && (St = (St + ot) % ot), V[Math.max(0, Math.min(St, ot - 1))]);
  }, _e = /[^.]*(?=\..*)\.|.*/, ie = /\..*/, Ae = /::\d+$/, Ne = {};
  let Y = 1;
  const z = { mouseenter: "mouseover", mouseleave: "mouseout" }, e = /* @__PURE__ */ new Set(["click", "dblclick", "mouseup", "mousedown", "contextmenu", "mousewheel", "DOMMouseScroll", "mouseover", "mouseout", "mousemove", "selectstart", "selectend", "keydown", "keypress", "keyup", "orientationchange", "touchstart", "touchmove", "touchend", "touchcancel", "pointerdown", "pointermove", "pointerup", "pointerleave", "pointercancel", "gesturestart", "gesturechange", "gestureend", "focus", "blur", "change", "reset", "select", "submit", "focusin", "focusout", "load", "unload", "beforeunload", "resize", "move", "DOMContentLoaded", "readystatechange", "error", "abort", "scroll"]);
  function n(V, g) {
    return g && `${g}::${Y++}` || V.uidEvent || Y++;
  }
  function a(V) {
    const g = n(V);
    return V.uidEvent = g, Ne[g] = Ne[g] || {}, Ne[g];
  }
  function c(V, g, C = null) {
    return Object.values(V).find((H) => H.callable === g && H.delegationSelector === C);
  }
  function p(V, g, C) {
    const H = typeof g == "string", ot = H ? C : g || C;
    let St = o(V);
    return e.has(St) || (St = V), [H, ot, St];
  }
  function t(V, g, C, H, ot) {
    if (typeof g != "string" || !V) return;
    let [St, It, Ee] = p(g, C, H);
    g in z && (It = /* @__PURE__ */ ((gn) => function(Hi) {
      if (!Hi.relatedTarget || Hi.relatedTarget !== Hi.delegateTarget && !Hi.delegateTarget.contains(Hi.relatedTarget)) return gn.call(this, Hi);
    })(It));
    const $e = a(V), _i = $e[Ee] || ($e[Ee] = {}), wi = c(_i, It, St ? C : null);
    if (wi) return void (wi.oneOff = wi.oneOff && ot);
    const Vi = n(It, g.replace(_e, "")), tn = St ? /* @__PURE__ */ (function(en, gn, Hi) {
      return function Nn(Jn) {
        const rs = en.querySelectorAll(gn);
        for (let { target: mn } = Jn; mn && mn !== this; mn = mn.parentNode) for (const os of rs) if (os === mn) return u(Jn, { delegateTarget: mn }), Nn.oneOff && l.off(en, Jn.type, gn, Hi), Hi.apply(mn, [Jn]);
      };
    })(V, C, It) : /* @__PURE__ */ (function(en, gn) {
      return function Hi(Nn) {
        return u(Nn, { delegateTarget: en }), Hi.oneOff && l.off(en, Nn.type, gn), gn.apply(en, [Nn]);
      };
    })(V, It);
    tn.delegationSelector = St ? C : null, tn.callable = It, tn.oneOff = ot, tn.uidEvent = Vi, _i[Vi] = tn, V.addEventListener(Ee, tn, St);
  }
  function i(V, g, C, H, ot) {
    const St = c(g[C], H, ot);
    St && (V.removeEventListener(C, St, !!ot), delete g[C][St.uidEvent]);
  }
  function s(V, g, C, H) {
    const ot = g[C] || {};
    for (const [St, It] of Object.entries(ot)) St.includes(H) && i(V, g, C, It.callable, It.delegationSelector);
  }
  function o(V) {
    return V = V.replace(ie, ""), z[V] || V;
  }
  const l = { on(V, g, C, H) {
    t(V, g, C, H, false);
  }, one(V, g, C, H) {
    t(V, g, C, H, true);
  }, off(V, g, C, H) {
    if (typeof g != "string" || !V) return;
    const [ot, St, It] = p(g, C, H), Ee = It !== g, $e = a(V), _i = $e[It] || {}, wi = g.startsWith(".");
    if (St === void 0) {
      if (wi) for (const Vi of Object.keys($e)) s(V, $e, Vi, g.slice(1));
      for (const [Vi, tn] of Object.entries(_i)) {
        const en = Vi.replace(Ae, "");
        Ee && !g.includes(en) || i(V, $e, It, tn.callable, tn.delegationSelector);
      }
    } else {
      if (!Object.keys(_i).length) return;
      i(V, $e, It, St, ot ? C : null);
    }
  }, trigger(V, g, C) {
    if (typeof g != "string" || !V) return null;
    const H = xt();
    let ot = null, St = true, It = true, Ee = false;
    g !== o(g) && H && (ot = H.Event(g, C), H(V).trigger(ot), St = !ot.isPropagationStopped(), It = !ot.isImmediatePropagationStopped(), Ee = ot.isDefaultPrevented());
    const $e = u(new Event(g, { bubbles: St, cancelable: true }), C);
    return Ee && $e.preventDefault(), It && V.dispatchEvent($e), $e.defaultPrevented && ot && ot.preventDefault(), $e;
  } };
  function u(V, g = {}) {
    for (const [C, H] of Object.entries(g)) try {
      V[C] = H;
    } catch {
      Object.defineProperty(V, C, { configurable: true, get: () => H });
    }
    return V;
  }
  function m(V) {
    if (V === "true") return true;
    if (V === "false") return false;
    if (V === Number(V).toString()) return Number(V);
    if (V === "" || V === "null") return null;
    if (typeof V != "string") return V;
    try {
      return JSON.parse(decodeURIComponent(V));
    } catch {
      return V;
    }
  }
  function f(V) {
    return V.replace(/[A-Z]/g, (g) => `-${g.toLowerCase()}`);
  }
  const _ = { setDataAttribute(V, g, C) {
    V.setAttribute(`data-bs-${f(g)}`, C);
  }, removeDataAttribute(V, g) {
    V.removeAttribute(`data-bs-${f(g)}`);
  }, getDataAttributes(V) {
    if (!V) return {};
    const g = {}, C = Object.keys(V.dataset).filter((H) => H.startsWith("bs") && !H.startsWith("bsConfig"));
    for (const H of C) {
      let ot = H.replace(/^bs/, "");
      ot = ot.charAt(0).toLowerCase() + ot.slice(1), g[ot] = m(V.dataset[H]);
    }
    return g;
  }, getDataAttribute: (V, g) => m(V.getAttribute(`data-bs-${f(g)}`)) };
  class w {
    static get Default() {
      return {};
    }
    static get DefaultType() {
      return {};
    }
    static get NAME() {
      throw new Error('You have to implement the static method "NAME", for each component!');
    }
    _getConfig(g) {
      return g = this._mergeConfigObj(g), g = this._configAfterMerge(g), this._typeCheckConfig(g), g;
    }
    _configAfterMerge(g) {
      return g;
    }
    _mergeConfigObj(g, C) {
      const H = de(C) ? _.getDataAttribute(C, "config") : {};
      return { ...this.constructor.Default, ...typeof H == "object" ? H : {}, ...de(C) ? _.getDataAttributes(C) : {}, ...typeof g == "object" ? g : {} };
    }
    _typeCheckConfig(g, C = this.constructor.DefaultType) {
      for (const [H, ot] of Object.entries(C)) {
        const St = g[H], It = de(St) ? "element" : Ie(St);
        if (!new RegExp(ot).test(It)) throw new TypeError(`${this.constructor.NAME.toUpperCase()}: Option "${H}" provided type "${It}" but expected type "${ot}".`);
      }
    }
  }
  class S extends w {
    constructor(g, C) {
      super(), (g = De(g)) && (this._element = g, this._config = this._getConfig(C), Kt.set(this._element, this.constructor.DATA_KEY, this));
    }
    dispose() {
      Kt.remove(this._element, this.constructor.DATA_KEY), l.off(this._element, this.constructor.EVENT_KEY);
      for (const g of Object.getOwnPropertyNames(this)) this[g] = null;
    }
    _queueCallback(g, C, H = true) {
      Qe(g, C, H);
    }
    _getConfig(g) {
      return g = this._mergeConfigObj(g, this._element), g = this._configAfterMerge(g), this._typeCheckConfig(g), g;
    }
    static getInstance(g) {
      return Kt.get(De(g), this.DATA_KEY);
    }
    static getOrCreateInstance(g, C = {}) {
      return this.getInstance(g) || new this(g, typeof C == "object" ? C : null);
    }
    static get VERSION() {
      return "5.3.8";
    }
    static get DATA_KEY() {
      return `bs.${this.NAME}`;
    }
    static get EVENT_KEY() {
      return `.${this.DATA_KEY}`;
    }
    static eventName(g) {
      return `${g}${this.EVENT_KEY}`;
    }
  }
  const k = (V) => {
    let g = V.getAttribute("data-bs-target");
    if (!g || g === "#") {
      let C = V.getAttribute("href");
      if (!C || !C.includes("#") && !C.startsWith(".")) return null;
      C.includes("#") && !C.startsWith("#") && (C = `#${C.split("#")[1]}`), g = C && C !== "#" ? C.trim() : null;
    }
    return g ? g.split(",").map((C) => Le(C)).join(",") : null;
  }, x = { find: (V, g = document.documentElement) => [].concat(...Element.prototype.querySelectorAll.call(g, V)), findOne: (V, g = document.documentElement) => Element.prototype.querySelector.call(g, V), children: (V, g) => [].concat(...V.children).filter((C) => C.matches(g)), parents(V, g) {
    const C = [];
    let H = V.parentNode.closest(g);
    for (; H; ) C.push(H), H = H.parentNode.closest(g);
    return C;
  }, prev(V, g) {
    let C = V.previousElementSibling;
    for (; C; ) {
      if (C.matches(g)) return [C];
      C = C.previousElementSibling;
    }
    return [];
  }, next(V, g) {
    let C = V.nextElementSibling;
    for (; C; ) {
      if (C.matches(g)) return [C];
      C = C.nextElementSibling;
    }
    return [];
  }, focusableChildren(V) {
    const g = ["a", "button", "input", "textarea", "select", "details", "[tabindex]", '[contenteditable="true"]'].map((C) => `${C}:not([tabindex^="-"])`).join(",");
    return this.find(g, V).filter((C) => !Et(C) && Ce(C));
  }, getSelectorFromElement(V) {
    const g = k(V);
    return g && x.findOne(g) ? g : null;
  }, getElementFromSelector(V) {
    const g = k(V);
    return g ? x.findOne(g) : null;
  }, getMultipleElementsFromSelector(V) {
    const g = k(V);
    return g ? x.find(g) : [];
  } }, M = (V, g = "hide") => {
    const C = `click.dismiss${V.EVENT_KEY}`, H = V.NAME;
    l.on(document, C, `[data-bs-dismiss="${H}"]`, function(ot) {
      if (["A", "AREA"].includes(this.tagName) && ot.preventDefault(), Et(this)) return;
      const St = x.getElementFromSelector(this) || this.closest(`.${H}`);
      V.getOrCreateInstance(St)[g]();
    });
  }, I = ".bs.alert", F = `close${I}`, B = `closed${I}`;
  class Z extends S {
    static get NAME() {
      return "alert";
    }
    close() {
      if (l.trigger(this._element, F).defaultPrevented) return;
      this._element.classList.remove("show");
      const g = this._element.classList.contains("fade");
      this._queueCallback(() => this._destroyElement(), this._element, g);
    }
    _destroyElement() {
      this._element.remove(), l.trigger(this._element, B), this.dispose();
    }
    static jQueryInterface(g) {
      return this.each(function() {
        const C = Z.getOrCreateInstance(this);
        if (typeof g == "string") {
          if (C[g] === void 0 || g.startsWith("_") || g === "constructor") throw new TypeError(`No method named "${g}"`);
          C[g](this);
        }
      });
    }
  }
  M(Z, "close"), jt(Z);
  const J = '[data-bs-toggle="button"]';
  class X extends S {
    static get NAME() {
      return "button";
    }
    toggle() {
      this._element.setAttribute("aria-pressed", this._element.classList.toggle("active"));
    }
    static jQueryInterface(g) {
      return this.each(function() {
        const C = X.getOrCreateInstance(this);
        g === "toggle" && C[g]();
      });
    }
  }
  l.on(document, "click.bs.button.data-api", J, (V) => {
    V.preventDefault();
    const g = V.target.closest(J);
    X.getOrCreateInstance(g).toggle();
  }), jt(X);
  const it = ".bs.swipe", st = `touchstart${it}`, dt = `touchmove${it}`, wt = `touchend${it}`, et = `pointerdown${it}`, Pt = `pointerup${it}`, ee = { endCallback: null, leftCallback: null, rightCallback: null }, vt = { endCallback: "(function|null)", leftCallback: "(function|null)", rightCallback: "(function|null)" };
  class Gt extends w {
    constructor(g, C) {
      super(), this._element = g, g && Gt.isSupported() && (this._config = this._getConfig(C), this._deltaX = 0, this._supportPointerEvents = !!window.PointerEvent, this._initEvents());
    }
    static get Default() {
      return ee;
    }
    static get DefaultType() {
      return vt;
    }
    static get NAME() {
      return "swipe";
    }
    dispose() {
      l.off(this._element, it);
    }
    _start(g) {
      this._supportPointerEvents ? this._eventIsPointerPenTouch(g) && (this._deltaX = g.clientX) : this._deltaX = g.touches[0].clientX;
    }
    _end(g) {
      this._eventIsPointerPenTouch(g) && (this._deltaX = g.clientX - this._deltaX), this._handleSwipe(), D(this._config.endCallback);
    }
    _move(g) {
      this._deltaX = g.touches && g.touches.length > 1 ? 0 : g.touches[0].clientX - this._deltaX;
    }
    _handleSwipe() {
      const g = Math.abs(this._deltaX);
      if (g <= 40) return;
      const C = g / this._deltaX;
      this._deltaX = 0, C && D(C > 0 ? this._config.rightCallback : this._config.leftCallback);
    }
    _initEvents() {
      this._supportPointerEvents ? (l.on(this._element, et, (g) => this._start(g)), l.on(this._element, Pt, (g) => this._end(g)), this._element.classList.add("pointer-event")) : (l.on(this._element, st, (g) => this._start(g)), l.on(this._element, dt, (g) => this._move(g)), l.on(this._element, wt, (g) => this._end(g)));
    }
    _eventIsPointerPenTouch(g) {
      return this._supportPointerEvents && (g.pointerType === "pen" || g.pointerType === "touch");
    }
    static isSupported() {
      return "ontouchstart" in document.documentElement || navigator.maxTouchPoints > 0;
    }
  }
  const Vt = ".bs.carousel", pt = ".data-api", Ht = "ArrowLeft", Oe = "ArrowRight", ve = "next", Nt = "prev", ae = "left", ye = "right", ke = `slide${Vt}`, le = `slid${Vt}`, Pe = `keydown${Vt}`, He = `mouseenter${Vt}`, ue = `mouseleave${Vt}`, L = `dragstart${Vt}`, O = `load${Vt}${pt}`, G = `click${Vt}${pt}`, $ = "carousel", ct = "active", rt = ".active", _t = ".carousel-item", ft = rt + _t, gt = { [Ht]: ye, [Oe]: ae }, yt = { interval: 5e3, keyboard: true, pause: "hover", ride: false, touch: true, wrap: true }, mt = { interval: "(number|boolean)", keyboard: "boolean", pause: "(string|boolean)", ride: "(boolean|string)", touch: "boolean", wrap: "boolean" };
  class ht extends S {
    constructor(g, C) {
      super(g, C), this._interval = null, this._activeElement = null, this._isSliding = false, this.touchTimeout = null, this._swipeHelper = null, this._indicatorsElement = x.findOne(".carousel-indicators", this._element), this._addEventListeners(), this._config.ride === $ && this.cycle();
    }
    static get Default() {
      return yt;
    }
    static get DefaultType() {
      return mt;
    }
    static get NAME() {
      return "carousel";
    }
    next() {
      this._slide(ve);
    }
    nextWhenVisible() {
      !document.hidden && Ce(this._element) && this.next();
    }
    prev() {
      this._slide(Nt);
    }
    pause() {
      this._isSliding && oe(this._element), this._clearInterval();
    }
    cycle() {
      this._clearInterval(), this._updateInterval(), this._interval = setInterval(() => this.nextWhenVisible(), this._config.interval);
    }
    _maybeEnableCycle() {
      this._config.ride && (this._isSliding ? l.one(this._element, le, () => this.cycle()) : this.cycle());
    }
    to(g) {
      const C = this._getItems();
      if (g > C.length - 1 || g < 0) return;
      if (this._isSliding) return void l.one(this._element, le, () => this.to(g));
      const H = this._getItemIndex(this._getActive());
      if (H === g) return;
      const ot = g > H ? ve : Nt;
      this._slide(ot, C[g]);
    }
    dispose() {
      this._swipeHelper && this._swipeHelper.dispose(), super.dispose();
    }
    _configAfterMerge(g) {
      return g.defaultInterval = g.interval, g;
    }
    _addEventListeners() {
      this._config.keyboard && l.on(this._element, Pe, (g) => this._keydown(g)), this._config.pause === "hover" && (l.on(this._element, He, () => this.pause()), l.on(this._element, ue, () => this._maybeEnableCycle())), this._config.touch && Gt.isSupported() && this._addTouchEventListeners();
    }
    _addTouchEventListeners() {
      for (const C of x.find(".carousel-item img", this._element)) l.on(C, L, (H) => H.preventDefault());
      const g = { leftCallback: () => this._slide(this._directionToOrder(ae)), rightCallback: () => this._slide(this._directionToOrder(ye)), endCallback: () => {
        this._config.pause === "hover" && (this.pause(), this.touchTimeout && clearTimeout(this.touchTimeout), this.touchTimeout = setTimeout(() => this._maybeEnableCycle(), 500 + this._config.interval));
      } };
      this._swipeHelper = new Gt(this._element, g);
    }
    _keydown(g) {
      if (/input|textarea/i.test(g.target.tagName)) return;
      const C = gt[g.key];
      C && (g.preventDefault(), this._slide(this._directionToOrder(C)));
    }
    _getItemIndex(g) {
      return this._getItems().indexOf(g);
    }
    _setActiveIndicatorElement(g) {
      if (!this._indicatorsElement) return;
      const C = x.findOne(rt, this._indicatorsElement);
      C.classList.remove(ct), C.removeAttribute("aria-current");
      const H = x.findOne(`[data-bs-slide-to="${g}"]`, this._indicatorsElement);
      H && (H.classList.add(ct), H.setAttribute("aria-current", "true"));
    }
    _updateInterval() {
      const g = this._activeElement || this._getActive();
      if (!g) return;
      const C = Number.parseInt(g.getAttribute("data-bs-interval"), 10);
      this._config.interval = C || this._config.defaultInterval;
    }
    _slide(g, C = null) {
      if (this._isSliding) return;
      const H = this._getActive(), ot = g === ve, St = C || y(this._getItems(), H, ot, this._config.wrap);
      if (St === H) return;
      const It = this._getItemIndex(St), Ee = (Vi) => l.trigger(this._element, Vi, { relatedTarget: St, direction: this._orderToDirection(g), from: this._getItemIndex(H), to: It });
      if (Ee(ke).defaultPrevented || !H || !St) return;
      const $e = !!this._interval;
      this.pause(), this._isSliding = true, this._setActiveIndicatorElement(It), this._activeElement = St;
      const _i = ot ? "carousel-item-start" : "carousel-item-end", wi = ot ? "carousel-item-next" : "carousel-item-prev";
      St.classList.add(wi), Ft(St), H.classList.add(_i), St.classList.add(_i), this._queueCallback(() => {
        St.classList.remove(_i, wi), St.classList.add(ct), H.classList.remove(ct, wi, _i), this._isSliding = false, Ee(le);
      }, H, this._isAnimated()), $e && this.cycle();
    }
    _isAnimated() {
      return this._element.classList.contains("slide");
    }
    _getActive() {
      return x.findOne(ft, this._element);
    }
    _getItems() {
      return x.find(_t, this._element);
    }
    _clearInterval() {
      this._interval && (clearInterval(this._interval), this._interval = null);
    }
    _directionToOrder(g) {
      return zt() ? g === ae ? Nt : ve : g === ae ? ve : Nt;
    }
    _orderToDirection(g) {
      return zt() ? g === Nt ? ae : ye : g === Nt ? ye : ae;
    }
    static jQueryInterface(g) {
      return this.each(function() {
        const C = ht.getOrCreateInstance(this, g);
        if (typeof g != "number") {
          if (typeof g == "string") {
            if (C[g] === void 0 || g.startsWith("_") || g === "constructor") throw new TypeError(`No method named "${g}"`);
            C[g]();
          }
        } else C.to(g);
      });
    }
  }
  l.on(document, G, "[data-bs-slide], [data-bs-slide-to]", function(V) {
    const g = x.getElementFromSelector(this);
    if (!g || !g.classList.contains($)) return;
    V.preventDefault();
    const C = ht.getOrCreateInstance(g), H = this.getAttribute("data-bs-slide-to");
    return H ? (C.to(H), void C._maybeEnableCycle()) : _.getDataAttribute(this, "slide") === "next" ? (C.next(), void C._maybeEnableCycle()) : (C.prev(), void C._maybeEnableCycle());
  }), l.on(window, O, () => {
    const V = x.find('[data-bs-ride="carousel"]');
    for (const g of V) ht.getOrCreateInstance(g);
  }), jt(ht);
  const Dt = ".bs.collapse", Qt = `show${Dt}`, Ut = `shown${Dt}`, Mt = `hide${Dt}`, Yt = `hidden${Dt}`, Se = `click${Dt}.data-api`, Xt = "show", qt = "collapse", ne = "collapsing", Wt = `:scope .${qt} .${qt}`, Rt = '[data-bs-toggle="collapse"]', re = { parent: null, toggle: true }, be = { parent: "(null|element)", toggle: "boolean" };
  class he extends S {
    constructor(g, C) {
      super(g, C), this._isTransitioning = false, this._triggerArray = [];
      const H = x.find(Rt);
      for (const ot of H) {
        const St = x.getSelectorFromElement(ot), It = x.find(St).filter((Ee) => Ee === this._element);
        St !== null && It.length && this._triggerArray.push(ot);
      }
      this._initializeChildren(), this._config.parent || this._addAriaAndCollapsedClass(this._triggerArray, this._isShown()), this._config.toggle && this.toggle();
    }
    static get Default() {
      return re;
    }
    static get DefaultType() {
      return be;
    }
    static get NAME() {
      return "collapse";
    }
    toggle() {
      this._isShown() ? this.hide() : this.show();
    }
    show() {
      if (this._isTransitioning || this._isShown()) return;
      let g = [];
      if (this._config.parent && (g = this._getFirstLevelChildren(".collapse.show, .collapse.collapsing").filter((ot) => ot !== this._element).map((ot) => he.getOrCreateInstance(ot, { toggle: false }))), g.length && g[0]._isTransitioning || l.trigger(this._element, Qt).defaultPrevented) return;
      for (const ot of g) ot.hide();
      const C = this._getDimension();
      this._element.classList.remove(qt), this._element.classList.add(ne), this._element.style[C] = 0, this._addAriaAndCollapsedClass(this._triggerArray, true), this._isTransitioning = true;
      const H = `scroll${C[0].toUpperCase() + C.slice(1)}`;
      this._queueCallback(() => {
        this._isTransitioning = false, this._element.classList.remove(ne), this._element.classList.add(qt, Xt), this._element.style[C] = "", l.trigger(this._element, Ut);
      }, this._element, true), this._element.style[C] = `${this._element[H]}px`;
    }
    hide() {
      if (this._isTransitioning || !this._isShown() || l.trigger(this._element, Mt).defaultPrevented) return;
      const g = this._getDimension();
      this._element.style[g] = `${this._element.getBoundingClientRect()[g]}px`, Ft(this._element), this._element.classList.add(ne), this._element.classList.remove(qt, Xt);
      for (const C of this._triggerArray) {
        const H = x.getElementFromSelector(C);
        H && !this._isShown(H) && this._addAriaAndCollapsedClass([C], false);
      }
      this._isTransitioning = true, this._element.style[g] = "", this._queueCallback(() => {
        this._isTransitioning = false, this._element.classList.remove(ne), this._element.classList.add(qt), l.trigger(this._element, Yt);
      }, this._element, true);
    }
    _isShown(g = this._element) {
      return g.classList.contains(Xt);
    }
    _configAfterMerge(g) {
      return g.toggle = !!g.toggle, g.parent = De(g.parent), g;
    }
    _getDimension() {
      return this._element.classList.contains("collapse-horizontal") ? "width" : "height";
    }
    _initializeChildren() {
      if (!this._config.parent) return;
      const g = this._getFirstLevelChildren(Rt);
      for (const C of g) {
        const H = x.getElementFromSelector(C);
        H && this._addAriaAndCollapsedClass([C], this._isShown(H));
      }
    }
    _getFirstLevelChildren(g) {
      const C = x.find(Wt, this._config.parent);
      return x.find(g, this._config.parent).filter((H) => !C.includes(H));
    }
    _addAriaAndCollapsedClass(g, C) {
      if (g.length) for (const H of g) H.classList.toggle("collapsed", !C), H.setAttribute("aria-expanded", C);
    }
    static jQueryInterface(g) {
      const C = {};
      return typeof g == "string" && /show|hide/.test(g) && (C.toggle = false), this.each(function() {
        const H = he.getOrCreateInstance(this, C);
        if (typeof g == "string") {
          if (H[g] === void 0) throw new TypeError(`No method named "${g}"`);
          H[g]();
        }
      });
    }
  }
  l.on(document, Se, Rt, function(V) {
    (V.target.tagName === "A" || V.delegateTarget && V.delegateTarget.tagName === "A") && V.preventDefault();
    for (const g of x.getMultipleElementsFromSelector(this)) he.getOrCreateInstance(g, { toggle: false }).toggle();
  }), jt(he);
  const Te = "dropdown", Re = ".bs.dropdown", ei = ".data-api", ri = "ArrowUp", ui = "ArrowDown", oi = `hide${Re}`, We = `hidden${Re}`, Si = `show${Re}`, Ti = `shown${Re}`, Fi = `click${Re}${ei}`, vi = `keydown${Re}${ei}`, ai = `keyup${Re}${ei}`, Me = "show", ti = '[data-bs-toggle="dropdown"]:not(.disabled):not(:disabled)', Di = `${ti}.${Me}`, li = ".dropdown-menu", on = zt() ? "top-end" : "top-start", _n = zt() ? "top-start" : "top-end", nn = zt() ? "bottom-end" : "bottom-start", an = zt() ? "bottom-start" : "bottom-end", vn = zt() ? "left-start" : "right-start", zi = zt() ? "right-start" : "left-start", yn = { autoClose: true, boundary: "clippingParents", display: "dynamic", offset: [0, 2], popperConfig: null, reference: "toggle" }, ci = { autoClose: "(boolean|string)", boundary: "(string|element)", display: "string", offset: "(array|string|function)", popperConfig: "(null|object|function)", reference: "(string|element|object)" };
  class hi extends S {
    constructor(g, C) {
      super(g, C), this._popper = null, this._parent = this._element.parentNode, this._menu = x.next(this._element, li)[0] || x.prev(this._element, li)[0] || x.findOne(li, this._parent), this._inNavbar = this._detectNavbar();
    }
    static get Default() {
      return yn;
    }
    static get DefaultType() {
      return ci;
    }
    static get NAME() {
      return Te;
    }
    toggle() {
      return this._isShown() ? this.hide() : this.show();
    }
    show() {
      if (Et(this._element) || this._isShown()) return;
      const g = { relatedTarget: this._element };
      if (!l.trigger(this._element, Si, g).defaultPrevented) {
        if (this._createPopper(), "ontouchstart" in document.documentElement && !this._parent.closest(".navbar-nav")) for (const C of [].concat(...document.body.children)) l.on(C, "mouseover", Ot);
        this._element.focus(), this._element.setAttribute("aria-expanded", true), this._menu.classList.add(Me), this._element.classList.add(Me), l.trigger(this._element, Ti, g);
      }
    }
    hide() {
      if (Et(this._element) || !this._isShown()) return;
      const g = { relatedTarget: this._element };
      this._completeHide(g);
    }
    dispose() {
      this._popper && this._popper.destroy(), super.dispose();
    }
    update() {
      this._inNavbar = this._detectNavbar(), this._popper && this._popper.update();
    }
    _completeHide(g) {
      if (!l.trigger(this._element, oi, g).defaultPrevented) {
        if ("ontouchstart" in document.documentElement) for (const C of [].concat(...document.body.children)) l.off(C, "mouseover", Ot);
        this._popper && this._popper.destroy(), this._menu.classList.remove(Me), this._element.classList.remove(Me), this._element.setAttribute("aria-expanded", "false"), _.removeDataAttribute(this._menu, "popper"), l.trigger(this._element, We, g);
      }
    }
    _getConfig(g) {
      if (typeof (g = super._getConfig(g)).reference == "object" && !de(g.reference) && typeof g.reference.getBoundingClientRect != "function") throw new TypeError(`${Te.toUpperCase()}: Option "reference" provided type "object" without a required "getBoundingClientRect" method.`);
      return g;
    }
    _createPopper() {
      if (ce === void 0) throw new TypeError("Bootstrap's dropdowns require Popper (https://popper.js.org/docs/v2/)");
      let g = this._element;
      this._config.reference === "parent" ? g = this._parent : de(this._config.reference) ? g = De(this._config.reference) : typeof this._config.reference == "object" && (g = this._config.reference);
      const C = this._getPopperConfig();
      this._popper = ce.createPopper(g, this._menu, C);
    }
    _isShown() {
      return this._menu.classList.contains(Me);
    }
    _getPlacement() {
      const g = this._parent;
      if (g.classList.contains("dropend")) return vn;
      if (g.classList.contains("dropstart")) return zi;
      if (g.classList.contains("dropup-center")) return "top";
      if (g.classList.contains("dropdown-center")) return "bottom";
      const C = getComputedStyle(this._menu).getPropertyValue("--bs-position").trim() === "end";
      return g.classList.contains("dropup") ? C ? _n : on : C ? an : nn;
    }
    _detectNavbar() {
      return this._element.closest(".navbar") !== null;
    }
    _getOffset() {
      const { offset: g } = this._config;
      return typeof g == "string" ? g.split(",").map((C) => Number.parseInt(C, 10)) : typeof g == "function" ? (C) => g(C, this._element) : g;
    }
    _getPopperConfig() {
      const g = { placement: this._getPlacement(), modifiers: [{ name: "preventOverflow", options: { boundary: this._config.boundary } }, { name: "offset", options: { offset: this._getOffset() } }] };
      return (this._inNavbar || this._config.display === "static") && (_.setDataAttribute(this._menu, "popper", "static"), g.modifiers = [{ name: "applyStyles", enabled: false }]), { ...g, ...D(this._config.popperConfig, [void 0, g]) };
    }
    _selectMenuItem({ key: g, target: C }) {
      const H = x.find(".dropdown-menu .dropdown-item:not(.disabled):not(:disabled)", this._menu).filter((ot) => Ce(ot));
      H.length && y(H, C, g === ui, !H.includes(C)).focus();
    }
    static jQueryInterface(g) {
      return this.each(function() {
        const C = hi.getOrCreateInstance(this, g);
        if (typeof g == "string") {
          if (C[g] === void 0) throw new TypeError(`No method named "${g}"`);
          C[g]();
        }
      });
    }
    static clearMenus(g) {
      if (g.button === 2 || g.type === "keyup" && g.key !== "Tab") return;
      const C = x.find(Di);
      for (const H of C) {
        const ot = hi.getInstance(H);
        if (!ot || ot._config.autoClose === false) continue;
        const St = g.composedPath(), It = St.includes(ot._menu);
        if (St.includes(ot._element) || ot._config.autoClose === "inside" && !It || ot._config.autoClose === "outside" && It || ot._menu.contains(g.target) && (g.type === "keyup" && g.key === "Tab" || /input|select|option|textarea|form/i.test(g.target.tagName))) continue;
        const Ee = { relatedTarget: ot._element };
        g.type === "click" && (Ee.clickEvent = g), ot._completeHide(Ee);
      }
    }
    static dataApiKeydownHandler(g) {
      const C = /input|textarea/i.test(g.target.tagName), H = g.key === "Escape", ot = [ri, ui].includes(g.key);
      if (!ot && !H || C && !H) return;
      g.preventDefault();
      const St = this.matches(ti) ? this : x.prev(this, ti)[0] || x.next(this, ti)[0] || x.findOne(ti, g.delegateTarget.parentNode), It = hi.getOrCreateInstance(St);
      if (ot) return g.stopPropagation(), It.show(), void It._selectMenuItem(g);
      It._isShown() && (g.stopPropagation(), It.hide(), St.focus());
    }
  }
  l.on(document, vi, ti, hi.dataApiKeydownHandler), l.on(document, vi, li, hi.dataApiKeydownHandler), l.on(document, Fi, hi.clearMenus), l.on(document, ai, hi.clearMenus), l.on(document, Fi, ti, function(V) {
    V.preventDefault(), hi.getOrCreateInstance(this).toggle();
  }), jt(hi);
  const Ei = "backdrop", ln = "show", bn = `mousedown.bs.${Ei}`, Li = { className: "modal-backdrop", clickCallback: null, isAnimated: false, isVisible: true, rootElement: "body" }, ni = { className: "string", clickCallback: "(function|null)", isAnimated: "boolean", isVisible: "boolean", rootElement: "(element|string)" };
  class Ii extends w {
    constructor(g) {
      super(), this._config = this._getConfig(g), this._isAppended = false, this._element = null;
    }
    static get Default() {
      return Li;
    }
    static get DefaultType() {
      return ni;
    }
    static get NAME() {
      return Ei;
    }
    show(g) {
      if (!this._config.isVisible) return void D(g);
      this._append();
      const C = this._getElement();
      this._config.isAnimated && Ft(C), C.classList.add(ln), this._emulateAnimation(() => {
        D(g);
      });
    }
    hide(g) {
      this._config.isVisible ? (this._getElement().classList.remove(ln), this._emulateAnimation(() => {
        this.dispose(), D(g);
      })) : D(g);
    }
    dispose() {
      this._isAppended && (l.off(this._element, bn), this._element.remove(), this._isAppended = false);
    }
    _getElement() {
      if (!this._element) {
        const g = document.createElement("div");
        g.className = this._config.className, this._config.isAnimated && g.classList.add("fade"), this._element = g;
      }
      return this._element;
    }
    _configAfterMerge(g) {
      return g.rootElement = De(g.rootElement), g;
    }
    _append() {
      if (this._isAppended) return;
      const g = this._getElement();
      this._config.rootElement.append(g), l.on(g, bn, () => {
        D(this._config.clickCallback);
      }), this._isAppended = true;
    }
    _emulateAnimation(g) {
      Qe(g, this._getElement(), this._config.isAnimated);
    }
  }
  const qi = ".bs.focustrap", Gi = `focusin${qi}`, sn = `keydown.tab${qi}`, Ui = "backward", cn = { autofocus: true, trapElement: null }, hn = { autofocus: "boolean", trapElement: "element" };
  class un extends w {
    constructor(g) {
      super(), this._config = this._getConfig(g), this._isActive = false, this._lastTabNavDirection = null;
    }
    static get Default() {
      return cn;
    }
    static get DefaultType() {
      return hn;
    }
    static get NAME() {
      return "focustrap";
    }
    activate() {
      this._isActive || (this._config.autofocus && this._config.trapElement.focus(), l.off(document, qi), l.on(document, Gi, (g) => this._handleFocusin(g)), l.on(document, sn, (g) => this._handleKeydown(g)), this._isActive = true);
    }
    deactivate() {
      this._isActive && (this._isActive = false, l.off(document, qi));
    }
    _handleFocusin(g) {
      const { trapElement: C } = this._config;
      if (g.target === document || g.target === C || C.contains(g.target)) return;
      const H = x.focusableChildren(C);
      H.length === 0 ? C.focus() : this._lastTabNavDirection === Ui ? H[H.length - 1].focus() : H[0].focus();
    }
    _handleKeydown(g) {
      g.key === "Tab" && (this._lastTabNavDirection = g.shiftKey ? Ui : "forward");
    }
  }
  const dn = ".fixed-top, .fixed-bottom, .is-fixed, .sticky-top", xn = ".sticky-top", ji = "padding-right", $i = "margin-right";
  class kn {
    constructor() {
      this._element = document.body;
    }
    getWidth() {
      const g = document.documentElement.clientWidth;
      return Math.abs(window.innerWidth - g);
    }
    hide() {
      const g = this.getWidth();
      this._disableOverFlow(), this._setElementAttributes(this._element, ji, (C) => C + g), this._setElementAttributes(dn, ji, (C) => C + g), this._setElementAttributes(xn, $i, (C) => C - g);
    }
    reset() {
      this._resetElementAttributes(this._element, "overflow"), this._resetElementAttributes(this._element, ji), this._resetElementAttributes(dn, ji), this._resetElementAttributes(xn, $i);
    }
    isOverflowing() {
      return this.getWidth() > 0;
    }
    _disableOverFlow() {
      this._saveInitialAttribute(this._element, "overflow"), this._element.style.overflow = "hidden";
    }
    _setElementAttributes(g, C, H) {
      const ot = this.getWidth();
      this._applyManipulationCallback(g, (St) => {
        if (St !== this._element && window.innerWidth > St.clientWidth + ot) return;
        this._saveInitialAttribute(St, C);
        const It = window.getComputedStyle(St).getPropertyValue(C);
        St.style.setProperty(C, `${H(Number.parseFloat(It))}px`);
      });
    }
    _saveInitialAttribute(g, C) {
      const H = g.style.getPropertyValue(C);
      H && _.setDataAttribute(g, C, H);
    }
    _resetElementAttributes(g, C) {
      this._applyManipulationCallback(g, (H) => {
        const ot = _.getDataAttribute(H, C);
        ot !== null ? (_.removeDataAttribute(H, C), H.style.setProperty(C, ot)) : H.style.removeProperty(C);
      });
    }
    _applyManipulationCallback(g, C) {
      if (de(g)) C(g);
      else for (const H of x.find(g, this._element)) C(H);
    }
  }
  const fi = ".bs.modal", ts = `hide${fi}`, es = `hidePrevented${fi}`, Rn = `hidden${fi}`, Vn = `show${fi}`, Hn = `shown${fi}`, Pn = `resize${fi}`, Fn = `click.dismiss${fi}`, Dn = `mousedown.dismiss${fi}`, zn = `keydown.dismiss${fi}`, Gn = `click${fi}.data-api`, wn = "modal-open", jn = "show", Ki = "modal-static", Wn = { backdrop: true, focus: true, keyboard: true }, Bn = { backdrop: "(boolean|string)", focus: "boolean", keyboard: "boolean" };
  class Oi extends S {
    constructor(g, C) {
      super(g, C), this._dialog = x.findOne(".modal-dialog", this._element), this._backdrop = this._initializeBackDrop(), this._focustrap = this._initializeFocusTrap(), this._isShown = false, this._isTransitioning = false, this._scrollBar = new kn(), this._addEventListeners();
    }
    static get Default() {
      return Wn;
    }
    static get DefaultType() {
      return Bn;
    }
    static get NAME() {
      return "modal";
    }
    toggle(g) {
      return this._isShown ? this.hide() : this.show(g);
    }
    show(g) {
      this._isShown || this._isTransitioning || l.trigger(this._element, Vn, { relatedTarget: g }).defaultPrevented || (this._isShown = true, this._isTransitioning = true, this._scrollBar.hide(), document.body.classList.add(wn), this._adjustDialog(), this._backdrop.show(() => this._showElement(g)));
    }
    hide() {
      this._isShown && !this._isTransitioning && (l.trigger(this._element, ts).defaultPrevented || (this._isShown = false, this._isTransitioning = true, this._focustrap.deactivate(), this._element.classList.remove(jn), this._queueCallback(() => this._hideModal(), this._element, this._isAnimated())));
    }
    dispose() {
      l.off(window, fi), l.off(this._dialog, fi), this._backdrop.dispose(), this._focustrap.deactivate(), super.dispose();
    }
    handleUpdate() {
      this._adjustDialog();
    }
    _initializeBackDrop() {
      return new Ii({ isVisible: !!this._config.backdrop, isAnimated: this._isAnimated() });
    }
    _initializeFocusTrap() {
      return new un({ trapElement: this._element });
    }
    _showElement(g) {
      document.body.contains(this._element) || document.body.append(this._element), this._element.style.display = "block", this._element.removeAttribute("aria-hidden"), this._element.setAttribute("aria-modal", true), this._element.setAttribute("role", "dialog"), this._element.scrollTop = 0;
      const C = x.findOne(".modal-body", this._dialog);
      C && (C.scrollTop = 0), Ft(this._element), this._element.classList.add(jn), this._queueCallback(() => {
        this._config.focus && this._focustrap.activate(), this._isTransitioning = false, l.trigger(this._element, Hn, { relatedTarget: g });
      }, this._dialog, this._isAnimated());
    }
    _addEventListeners() {
      l.on(this._element, zn, (g) => {
        g.key === "Escape" && (this._config.keyboard ? this.hide() : this._triggerBackdropTransition());
      }), l.on(window, Pn, () => {
        this._isShown && !this._isTransitioning && this._adjustDialog();
      }), l.on(this._element, Dn, (g) => {
        l.one(this._element, Fn, (C) => {
          this._element === g.target && this._element === C.target && (this._config.backdrop !== "static" ? this._config.backdrop && this.hide() : this._triggerBackdropTransition());
        });
      });
    }
    _hideModal() {
      this._element.style.display = "none", this._element.setAttribute("aria-hidden", true), this._element.removeAttribute("aria-modal"), this._element.removeAttribute("role"), this._isTransitioning = false, this._backdrop.hide(() => {
        document.body.classList.remove(wn), this._resetAdjustments(), this._scrollBar.reset(), l.trigger(this._element, Rn);
      });
    }
    _isAnimated() {
      return this._element.classList.contains("fade");
    }
    _triggerBackdropTransition() {
      if (l.trigger(this._element, es).defaultPrevented) return;
      const g = this._element.scrollHeight > document.documentElement.clientHeight, C = this._element.style.overflowY;
      C === "hidden" || this._element.classList.contains(Ki) || (g || (this._element.style.overflowY = "hidden"), this._element.classList.add(Ki), this._queueCallback(() => {
        this._element.classList.remove(Ki), this._queueCallback(() => {
          this._element.style.overflowY = C;
        }, this._dialog);
      }, this._dialog), this._element.focus());
    }
    _adjustDialog() {
      const g = this._element.scrollHeight > document.documentElement.clientHeight, C = this._scrollBar.getWidth(), H = C > 0;
      if (H && !g) {
        const ot = zt() ? "paddingLeft" : "paddingRight";
        this._element.style[ot] = `${C}px`;
      }
      if (!H && g) {
        const ot = zt() ? "paddingRight" : "paddingLeft";
        this._element.style[ot] = `${C}px`;
      }
    }
    _resetAdjustments() {
      this._element.style.paddingLeft = "", this._element.style.paddingRight = "";
    }
    static jQueryInterface(g, C) {
      return this.each(function() {
        const H = Oi.getOrCreateInstance(this, g);
        if (typeof g == "string") {
          if (H[g] === void 0) throw new TypeError(`No method named "${g}"`);
          H[g](C);
        }
      });
    }
  }
  l.on(document, Gn, '[data-bs-toggle="modal"]', function(V) {
    const g = x.getElementFromSelector(this);
    ["A", "AREA"].includes(this.tagName) && V.preventDefault(), l.one(g, Vn, (H) => {
      H.defaultPrevented || l.one(g, Rn, () => {
        Ce(this) && this.focus();
      });
    });
    const C = x.findOne(".modal.show");
    C && Oi.getInstance(C).hide(), Oi.getOrCreateInstance(g).toggle(this);
  }), M(Oi), jt(Oi);
  const Mi = ".bs.offcanvas", Yn = ".data-api", is = `load${Mi}${Yn}`, h = "show", d = "showing", v = "hiding", b = ".offcanvas.show", T = `show${Mi}`, A = `shown${Mi}`, P = `hide${Mi}`, R = `hidePrevented${Mi}`, N = `hidden${Mi}`, W = `resize${Mi}`, Q = `click${Mi}${Yn}`, nt = `keydown.dismiss${Mi}`, U = { backdrop: true, keyboard: true, scroll: false }, lt = { backdrop: "(boolean|string)", keyboard: "boolean", scroll: "boolean" };
  class kt extends S {
    constructor(g, C) {
      super(g, C), this._isShown = false, this._backdrop = this._initializeBackDrop(), this._focustrap = this._initializeFocusTrap(), this._addEventListeners();
    }
    static get Default() {
      return U;
    }
    static get DefaultType() {
      return lt;
    }
    static get NAME() {
      return "offcanvas";
    }
    toggle(g) {
      return this._isShown ? this.hide() : this.show(g);
    }
    show(g) {
      this._isShown || l.trigger(this._element, T, { relatedTarget: g }).defaultPrevented || (this._isShown = true, this._backdrop.show(), this._config.scroll || new kn().hide(), this._element.setAttribute("aria-modal", true), this._element.setAttribute("role", "dialog"), this._element.classList.add(d), this._queueCallback(() => {
        this._config.scroll && !this._config.backdrop || this._focustrap.activate(), this._element.classList.add(h), this._element.classList.remove(d), l.trigger(this._element, A, { relatedTarget: g });
      }, this._element, true));
    }
    hide() {
      this._isShown && (l.trigger(this._element, P).defaultPrevented || (this._focustrap.deactivate(), this._element.blur(), this._isShown = false, this._element.classList.add(v), this._backdrop.hide(), this._queueCallback(() => {
        this._element.classList.remove(h, v), this._element.removeAttribute("aria-modal"), this._element.removeAttribute("role"), this._config.scroll || new kn().reset(), l.trigger(this._element, N);
      }, this._element, true)));
    }
    dispose() {
      this._backdrop.dispose(), this._focustrap.deactivate(), super.dispose();
    }
    _initializeBackDrop() {
      const g = !!this._config.backdrop;
      return new Ii({ className: "offcanvas-backdrop", isVisible: g, isAnimated: true, rootElement: this._element.parentNode, clickCallback: g ? () => {
        this._config.backdrop !== "static" ? this.hide() : l.trigger(this._element, R);
      } : null });
    }
    _initializeFocusTrap() {
      return new un({ trapElement: this._element });
    }
    _addEventListeners() {
      l.on(this._element, nt, (g) => {
        g.key === "Escape" && (this._config.keyboard ? this.hide() : l.trigger(this._element, R));
      });
    }
    static jQueryInterface(g) {
      return this.each(function() {
        const C = kt.getOrCreateInstance(this, g);
        if (typeof g == "string") {
          if (C[g] === void 0 || g.startsWith("_") || g === "constructor") throw new TypeError(`No method named "${g}"`);
          C[g](this);
        }
      });
    }
  }
  l.on(document, Q, '[data-bs-toggle="offcanvas"]', function(V) {
    const g = x.getElementFromSelector(this);
    if (["A", "AREA"].includes(this.tagName) && V.preventDefault(), Et(this)) return;
    l.one(g, N, () => {
      Ce(this) && this.focus();
    });
    const C = x.findOne(b);
    C && C !== g && kt.getInstance(C).hide(), kt.getOrCreateInstance(g).toggle(this);
  }), l.on(window, is, () => {
    for (const V of x.find(b)) kt.getOrCreateInstance(V).show();
  }), l.on(window, W, () => {
    for (const V of x.find("[aria-modal][class*=show][class*=offcanvas-]")) getComputedStyle(V).position !== "fixed" && kt.getOrCreateInstance(V).hide();
  }), M(kt), jt(kt);
  const Zt = { "*": ["class", "dir", "id", "lang", "role", /^aria-[\w-]*$/i], a: ["target", "href", "title", "rel"], area: [], b: [], br: [], col: [], code: [], dd: [], div: [], dl: [], dt: [], em: [], hr: [], h1: [], h2: [], h3: [], h4: [], h5: [], h6: [], i: [], img: ["src", "srcset", "alt", "title", "width", "height"], li: [], ol: [], p: [], pre: [], s: [], small: [], span: [], sub: [], sup: [], strong: [], u: [], ul: [] }, Jt = /* @__PURE__ */ new Set(["background", "cite", "href", "itemtype", "longdesc", "poster", "src", "xlink:href"]), Be = /^(?!javascript:)(?:[a-z0-9+.-]+:|[^&:/?#]*(?:[/?#]|$))/i, Ze = (V, g) => {
    const C = V.nodeName.toLowerCase();
    return g.includes(C) ? !Jt.has(C) || !!Be.test(V.nodeValue) : g.filter((H) => H instanceof RegExp).some((H) => H.test(C));
  }, Ci = { allowList: Zt, content: {}, extraClass: "", html: false, sanitize: true, sanitizeFn: null, template: "<div></div>" }, Ai = { allowList: "object", content: "object", extraClass: "(string|function)", html: "boolean", sanitize: "boolean", sanitizeFn: "(null|function)", template: "string" }, fe = { entry: "(string|element|function|null)", selector: "(string|element)" };
  class Qi extends w {
    constructor(g) {
      super(), this._config = this._getConfig(g);
    }
    static get Default() {
      return Ci;
    }
    static get DefaultType() {
      return Ai;
    }
    static get NAME() {
      return "TemplateFactory";
    }
    getContent() {
      return Object.values(this._config.content).map((g) => this._resolvePossibleFunction(g)).filter(Boolean);
    }
    hasContent() {
      return this.getContent().length > 0;
    }
    changeContent(g) {
      return this._checkContent(g), this._config.content = { ...this._config.content, ...g }, this;
    }
    toHtml() {
      const g = document.createElement("div");
      g.innerHTML = this._maybeSanitize(this._config.template);
      for (const [ot, St] of Object.entries(this._config.content)) this._setContent(g, St, ot);
      const C = g.children[0], H = this._resolvePossibleFunction(this._config.extraClass);
      return H && C.classList.add(...H.split(" ")), C;
    }
    _typeCheckConfig(g) {
      super._typeCheckConfig(g), this._checkContent(g.content);
    }
    _checkContent(g) {
      for (const [C, H] of Object.entries(g)) super._typeCheckConfig({ selector: C, entry: H }, fe);
    }
    _setContent(g, C, H) {
      const ot = x.findOne(H, g);
      ot && ((C = this._resolvePossibleFunction(C)) ? de(C) ? this._putElementInTemplate(De(C), ot) : this._config.html ? ot.innerHTML = this._maybeSanitize(C) : ot.textContent = C : ot.remove());
    }
    _maybeSanitize(g) {
      return this._config.sanitize ? (function(C, H, ot) {
        if (!C.length) return C;
        if (ot && typeof ot == "function") return ot(C);
        const St = new window.DOMParser().parseFromString(C, "text/html"), It = [].concat(...St.body.querySelectorAll("*"));
        for (const Ee of It) {
          const $e = Ee.nodeName.toLowerCase();
          if (!Object.keys(H).includes($e)) {
            Ee.remove();
            continue;
          }
          const _i = [].concat(...Ee.attributes), wi = [].concat(H["*"] || [], H[$e] || []);
          for (const Vi of _i) Ze(Vi, wi) || Ee.removeAttribute(Vi.nodeName);
        }
        return St.body.innerHTML;
      })(g, this._config.allowList, this._config.sanitizeFn) : g;
    }
    _resolvePossibleFunction(g) {
      return D(g, [void 0, this]);
    }
    _putElementInTemplate(g, C) {
      if (this._config.html) return C.innerHTML = "", void C.append(g);
      C.textContent = g.textContent;
    }
  }
  const xe = /* @__PURE__ */ new Set(["sanitize", "allowList", "sanitizeFn"]), ze = "fade", Wi = "show", En = ".tooltip-inner", yi = ".modal", rn = "hide.bs.modal", di = "hover", ki = "focus", Bi = "click", gi = { AUTO: "auto", TOP: "top", RIGHT: zt() ? "left" : "right", BOTTOM: "bottom", LEFT: zt() ? "right" : "left" }, Je = { allowList: Zt, animation: true, boundary: "clippingParents", container: false, customClass: "", delay: 0, fallbackPlacements: ["top", "right", "bottom", "left"], html: false, offset: [0, 6], placement: "top", popperConfig: null, sanitize: true, sanitizeFn: null, selector: false, template: '<div class="tooltip" role="tooltip"><div class="tooltip-arrow"></div><div class="tooltip-inner"></div></div>', title: "", trigger: "hover focus" }, Ke = { allowList: "object", animation: "boolean", boundary: "(string|element)", container: "(string|element|boolean)", customClass: "(string|function)", delay: "(number|object)", fallbackPlacements: "array", html: "boolean", offset: "(array|string|function)", placement: "(string|function)", popperConfig: "(null|object|function)", sanitize: "boolean", sanitizeFn: "(null|function)", selector: "(string|boolean)", template: "string", title: "(string|element|function)", trigger: "string" };
  class Ye extends S {
    constructor(g, C) {
      if (ce === void 0) throw new TypeError("Bootstrap's tooltips require Popper (https://popper.js.org/docs/v2/)");
      super(g, C), this._isEnabled = true, this._timeout = 0, this._isHovered = null, this._activeTrigger = {}, this._popper = null, this._templateFactory = null, this._newContent = null, this.tip = null, this._setListeners(), this._config.selector || this._fixTitle();
    }
    static get Default() {
      return Je;
    }
    static get DefaultType() {
      return Ke;
    }
    static get NAME() {
      return "tooltip";
    }
    enable() {
      this._isEnabled = true;
    }
    disable() {
      this._isEnabled = false;
    }
    toggleEnabled() {
      this._isEnabled = !this._isEnabled;
    }
    toggle() {
      this._isEnabled && (this._isShown() ? this._leave() : this._enter());
    }
    dispose() {
      clearTimeout(this._timeout), l.off(this._element.closest(yi), rn, this._hideModalHandler), this._element.getAttribute("data-bs-original-title") && this._element.setAttribute("title", this._element.getAttribute("data-bs-original-title")), this._disposePopper(), super.dispose();
    }
    show() {
      if (this._element.style.display === "none") throw new Error("Please use show on visible elements");
      if (!this._isWithContent() || !this._isEnabled) return;
      const g = l.trigger(this._element, this.constructor.eventName("show")), C = (bt(this._element) || this._element.ownerDocument.documentElement).contains(this._element);
      if (g.defaultPrevented || !C) return;
      this._disposePopper();
      const H = this._getTipElement();
      this._element.setAttribute("aria-describedby", H.getAttribute("id"));
      const { container: ot } = this._config;
      if (this._element.ownerDocument.documentElement.contains(this.tip) || (ot.append(H), l.trigger(this._element, this.constructor.eventName("inserted"))), this._popper = this._createPopper(H), H.classList.add(Wi), "ontouchstart" in document.documentElement) for (const St of [].concat(...document.body.children)) l.on(St, "mouseover", Ot);
      this._queueCallback(() => {
        l.trigger(this._element, this.constructor.eventName("shown")), this._isHovered === false && this._leave(), this._isHovered = false;
      }, this.tip, this._isAnimated());
    }
    hide() {
      if (this._isShown() && !l.trigger(this._element, this.constructor.eventName("hide")).defaultPrevented) {
        if (this._getTipElement().classList.remove(Wi), "ontouchstart" in document.documentElement) for (const g of [].concat(...document.body.children)) l.off(g, "mouseover", Ot);
        this._activeTrigger[Bi] = false, this._activeTrigger[ki] = false, this._activeTrigger[di] = false, this._isHovered = null, this._queueCallback(() => {
          this._isWithActiveTrigger() || (this._isHovered || this._disposePopper(), this._element.removeAttribute("aria-describedby"), l.trigger(this._element, this.constructor.eventName("hidden")));
        }, this.tip, this._isAnimated());
      }
    }
    update() {
      this._popper && this._popper.update();
    }
    _isWithContent() {
      return !!this._getTitle();
    }
    _getTipElement() {
      return this.tip || (this.tip = this._createTipElement(this._newContent || this._getContentForTemplate())), this.tip;
    }
    _createTipElement(g) {
      const C = this._getTemplateFactory(g).toHtml();
      if (!C) return null;
      C.classList.remove(ze, Wi), C.classList.add(`bs-${this.constructor.NAME}-auto`);
      const H = ((ot) => {
        do
          ot += Math.floor(1e6 * Math.random());
        while (document.getElementById(ot));
        return ot;
      })(this.constructor.NAME).toString();
      return C.setAttribute("id", H), this._isAnimated() && C.classList.add(ze), C;
    }
    setContent(g) {
      this._newContent = g, this._isShown() && (this._disposePopper(), this.show());
    }
    _getTemplateFactory(g) {
      return this._templateFactory ? this._templateFactory.changeContent(g) : this._templateFactory = new Qi({ ...this._config, content: g, extraClass: this._resolvePossibleFunction(this._config.customClass) }), this._templateFactory;
    }
    _getContentForTemplate() {
      return { [En]: this._getTitle() };
    }
    _getTitle() {
      return this._resolvePossibleFunction(this._config.title) || this._element.getAttribute("data-bs-original-title");
    }
    _initializeOnDelegatedTarget(g) {
      return this.constructor.getOrCreateInstance(g.delegateTarget, this._getDelegateConfig());
    }
    _isAnimated() {
      return this._config.animation || this.tip && this.tip.classList.contains(ze);
    }
    _isShown() {
      return this.tip && this.tip.classList.contains(Wi);
    }
    _createPopper(g) {
      const C = D(this._config.placement, [this, g, this._element]), H = gi[C.toUpperCase()];
      return ce.createPopper(this._element, g, this._getPopperConfig(H));
    }
    _getOffset() {
      const { offset: g } = this._config;
      return typeof g == "string" ? g.split(",").map((C) => Number.parseInt(C, 10)) : typeof g == "function" ? (C) => g(C, this._element) : g;
    }
    _resolvePossibleFunction(g) {
      return D(g, [this._element, this._element]);
    }
    _getPopperConfig(g) {
      const C = { placement: g, modifiers: [{ name: "flip", options: { fallbackPlacements: this._config.fallbackPlacements } }, { name: "offset", options: { offset: this._getOffset() } }, { name: "preventOverflow", options: { boundary: this._config.boundary } }, { name: "arrow", options: { element: `.${this.constructor.NAME}-arrow` } }, { name: "preSetPlacement", enabled: true, phase: "beforeMain", fn: (H) => {
        this._getTipElement().setAttribute("data-popper-placement", H.state.placement);
      } }] };
      return { ...C, ...D(this._config.popperConfig, [void 0, C]) };
    }
    _setListeners() {
      const g = this._config.trigger.split(" ");
      for (const C of g) if (C === "click") l.on(this._element, this.constructor.eventName("click"), this._config.selector, (H) => {
        const ot = this._initializeOnDelegatedTarget(H);
        ot._activeTrigger[Bi] = !(ot._isShown() && ot._activeTrigger[Bi]), ot.toggle();
      });
      else if (C !== "manual") {
        const H = C === di ? this.constructor.eventName("mouseenter") : this.constructor.eventName("focusin"), ot = C === di ? this.constructor.eventName("mouseleave") : this.constructor.eventName("focusout");
        l.on(this._element, H, this._config.selector, (St) => {
          const It = this._initializeOnDelegatedTarget(St);
          It._activeTrigger[St.type === "focusin" ? ki : di] = true, It._enter();
        }), l.on(this._element, ot, this._config.selector, (St) => {
          const It = this._initializeOnDelegatedTarget(St);
          It._activeTrigger[St.type === "focusout" ? ki : di] = It._element.contains(St.relatedTarget), It._leave();
        });
      }
      this._hideModalHandler = () => {
        this._element && this.hide();
      }, l.on(this._element.closest(yi), rn, this._hideModalHandler);
    }
    _fixTitle() {
      const g = this._element.getAttribute("title");
      g && (this._element.getAttribute("aria-label") || this._element.textContent.trim() || this._element.setAttribute("aria-label", g), this._element.setAttribute("data-bs-original-title", g), this._element.removeAttribute("title"));
    }
    _enter() {
      this._isShown() || this._isHovered ? this._isHovered = true : (this._isHovered = true, this._setTimeout(() => {
        this._isHovered && this.show();
      }, this._config.delay.show));
    }
    _leave() {
      this._isWithActiveTrigger() || (this._isHovered = false, this._setTimeout(() => {
        this._isHovered || this.hide();
      }, this._config.delay.hide));
    }
    _setTimeout(g, C) {
      clearTimeout(this._timeout), this._timeout = setTimeout(g, C);
    }
    _isWithActiveTrigger() {
      return Object.values(this._activeTrigger).includes(true);
    }
    _getConfig(g) {
      const C = _.getDataAttributes(this._element);
      for (const H of Object.keys(C)) xe.has(H) && delete C[H];
      return g = { ...C, ...typeof g == "object" && g ? g : {} }, g = this._mergeConfigObj(g), g = this._configAfterMerge(g), this._typeCheckConfig(g), g;
    }
    _configAfterMerge(g) {
      return g.container = g.container === false ? document.body : De(g.container), typeof g.delay == "number" && (g.delay = { show: g.delay, hide: g.delay }), typeof g.title == "number" && (g.title = g.title.toString()), typeof g.content == "number" && (g.content = g.content.toString()), g;
    }
    _getDelegateConfig() {
      const g = {};
      for (const [C, H] of Object.entries(this._config)) this.constructor.Default[C] !== H && (g[C] = H);
      return g.selector = false, g.trigger = "manual", g;
    }
    _disposePopper() {
      this._popper && (this._popper.destroy(), this._popper = null), this.tip && (this.tip.remove(), this.tip = null);
    }
    static jQueryInterface(g) {
      return this.each(function() {
        const C = Ye.getOrCreateInstance(this, g);
        if (typeof g == "string") {
          if (C[g] === void 0) throw new TypeError(`No method named "${g}"`);
          C[g]();
        }
      });
    }
  }
  jt(Ye);
  const Yi = ".popover-header", si = ".popover-body", Bt = { ...Ye.Default, content: "", offset: [0, 8], placement: "right", template: '<div class="popover" role="tooltip"><div class="popover-arrow"></div><h3 class="popover-header"></h3><div class="popover-body"></div></div>', trigger: "click" }, Xe = { ...Ye.DefaultType, content: "(null|string|element|function)" };
  class Ge extends Ye {
    static get Default() {
      return Bt;
    }
    static get DefaultType() {
      return Xe;
    }
    static get NAME() {
      return "popover";
    }
    _isWithContent() {
      return this._getTitle() || this._getContent();
    }
    _getContentForTemplate() {
      return { [Yi]: this._getTitle(), [si]: this._getContent() };
    }
    _getContent() {
      return this._resolvePossibleFunction(this._config.content);
    }
    static jQueryInterface(g) {
      return this.each(function() {
        const C = Ge.getOrCreateInstance(this, g);
        if (typeof g == "string") {
          if (C[g] === void 0) throw new TypeError(`No method named "${g}"`);
          C[g]();
        }
      });
    }
  }
  jt(Ge);
  const Ve = ".bs.scrollspy", Pi = `activate${Ve}`, Zi = `click${Ve}`, Sn = `load${Ve}.data-api`, mi = "active", pn = "[href]", Ni = ".nav-link", Xn = `${Ni}, .nav-item > ${Ni}, .list-group-item`, fn = { offset: null, rootMargin: "0px 0px -25%", smoothScroll: false, target: null, threshold: [0.1, 0.5, 1] }, Tn = { offset: "(number|null)", rootMargin: "string", smoothScroll: "boolean", target: "element", threshold: "array" };
  class Xi extends S {
    constructor(g, C) {
      super(g, C), this._targetLinks = /* @__PURE__ */ new Map(), this._observableSections = /* @__PURE__ */ new Map(), this._rootElement = getComputedStyle(this._element).overflowY === "visible" ? null : this._element, this._activeTarget = null, this._observer = null, this._previousScrollData = { visibleEntryTop: 0, parentScrollTop: 0 }, this.refresh();
    }
    static get Default() {
      return fn;
    }
    static get DefaultType() {
      return Tn;
    }
    static get NAME() {
      return "scrollspy";
    }
    refresh() {
      this._initializeTargetsAndObservables(), this._maybeEnableSmoothScroll(), this._observer ? this._observer.disconnect() : this._observer = this._getNewObserver();
      for (const g of this._observableSections.values()) this._observer.observe(g);
    }
    dispose() {
      this._observer.disconnect(), super.dispose();
    }
    _configAfterMerge(g) {
      return g.target = De(g.target) || document.body, g.rootMargin = g.offset ? `${g.offset}px 0px -30%` : g.rootMargin, typeof g.threshold == "string" && (g.threshold = g.threshold.split(",").map((C) => Number.parseFloat(C))), g;
    }
    _maybeEnableSmoothScroll() {
      this._config.smoothScroll && (l.off(this._config.target, Zi), l.on(this._config.target, Zi, pn, (g) => {
        const C = this._observableSections.get(g.target.hash);
        if (C) {
          g.preventDefault();
          const H = this._rootElement || window, ot = C.offsetTop - this._element.offsetTop;
          if (H.scrollTo) return void H.scrollTo({ top: ot, behavior: "smooth" });
          H.scrollTop = ot;
        }
      }));
    }
    _getNewObserver() {
      const g = { root: this._rootElement, threshold: this._config.threshold, rootMargin: this._config.rootMargin };
      return new IntersectionObserver((C) => this._observerCallback(C), g);
    }
    _observerCallback(g) {
      const C = (It) => this._targetLinks.get(`#${It.target.id}`), H = (It) => {
        this._previousScrollData.visibleEntryTop = It.target.offsetTop, this._process(C(It));
      }, ot = (this._rootElement || document.documentElement).scrollTop, St = ot >= this._previousScrollData.parentScrollTop;
      this._previousScrollData.parentScrollTop = ot;
      for (const It of g) {
        if (!It.isIntersecting) {
          this._activeTarget = null, this._clearActiveClass(C(It));
          continue;
        }
        const Ee = It.target.offsetTop >= this._previousScrollData.visibleEntryTop;
        if (St && Ee) {
          if (H(It), !ot) return;
        } else St || Ee || H(It);
      }
    }
    _initializeTargetsAndObservables() {
      this._targetLinks = /* @__PURE__ */ new Map(), this._observableSections = /* @__PURE__ */ new Map();
      const g = x.find(pn, this._config.target);
      for (const C of g) {
        if (!C.hash || Et(C)) continue;
        const H = x.findOne(decodeURI(C.hash), this._element);
        Ce(H) && (this._targetLinks.set(decodeURI(C.hash), C), this._observableSections.set(C.hash, H));
      }
    }
    _process(g) {
      this._activeTarget !== g && (this._clearActiveClass(this._config.target), this._activeTarget = g, g.classList.add(mi), this._activateParents(g), l.trigger(this._element, Pi, { relatedTarget: g }));
    }
    _activateParents(g) {
      if (g.classList.contains("dropdown-item")) x.findOne(".dropdown-toggle", g.closest(".dropdown")).classList.add(mi);
      else for (const C of x.parents(g, ".nav, .list-group")) for (const H of x.prev(C, Xn)) H.classList.add(mi);
    }
    _clearActiveClass(g) {
      g.classList.remove(mi);
      const C = x.find(`${pn}.${mi}`, g);
      for (const H of C) H.classList.remove(mi);
    }
    static jQueryInterface(g) {
      return this.each(function() {
        const C = Xi.getOrCreateInstance(this, g);
        if (typeof g == "string") {
          if (C[g] === void 0 || g.startsWith("_") || g === "constructor") throw new TypeError(`No method named "${g}"`);
          C[g]();
        }
      });
    }
  }
  l.on(window, Sn, () => {
    for (const V of x.find('[data-bs-spy="scroll"]')) Xi.getOrCreateInstance(V);
  }), jt(Xi);
  const Ri = ".bs.tab", Cn = `hide${Ri}`, Ln = `hidden${Ri}`, In = `show${Ri}`, On = `shown${Ri}`, qn = `click${Ri}`, E = `keydown${Ri}`, j = `load${Ri}`, K = "ArrowLeft", tt = "ArrowRight", at = "ArrowUp", At = "ArrowDown", Ct = "Home", Lt = "End", Tt = "active", we = "fade", te = "show", se = ".dropdown-toggle", ge = `:not(${se})`, $t = '[data-bs-toggle="tab"], [data-bs-toggle="pill"], [data-bs-toggle="list"]', qe = `.nav-link${ge}, .list-group-item${ge}, [role="tab"]${ge}, ${$t}`, ii = `.${Tt}[data-bs-toggle="tab"], .${Tt}[data-bs-toggle="pill"], .${Tt}[data-bs-toggle="list"]`;
  class je extends S {
    constructor(g) {
      super(g), this._parent = this._element.closest('.list-group, .nav, [role="tablist"]'), this._parent && (this._setInitialAttributes(this._parent, this._getChildren()), l.on(this._element, E, (C) => this._keydown(C)));
    }
    static get NAME() {
      return "tab";
    }
    show() {
      const g = this._element;
      if (this._elemIsActive(g)) return;
      const C = this._getActiveElem(), H = C ? l.trigger(C, Cn, { relatedTarget: g }) : null;
      l.trigger(g, In, { relatedTarget: C }).defaultPrevented || H && H.defaultPrevented || (this._deactivate(C, g), this._activate(g, C));
    }
    _activate(g, C) {
      g && (g.classList.add(Tt), this._activate(x.getElementFromSelector(g)), this._queueCallback(() => {
        g.getAttribute("role") === "tab" ? (g.removeAttribute("tabindex"), g.setAttribute("aria-selected", true), this._toggleDropDown(g, true), l.trigger(g, On, { relatedTarget: C })) : g.classList.add(te);
      }, g, g.classList.contains(we)));
    }
    _deactivate(g, C) {
      g && (g.classList.remove(Tt), g.blur(), this._deactivate(x.getElementFromSelector(g)), this._queueCallback(() => {
        g.getAttribute("role") === "tab" ? (g.setAttribute("aria-selected", false), g.setAttribute("tabindex", "-1"), this._toggleDropDown(g, false), l.trigger(g, Ln, { relatedTarget: C })) : g.classList.remove(te);
      }, g, g.classList.contains(we)));
    }
    _keydown(g) {
      if (![K, tt, at, At, Ct, Lt].includes(g.key)) return;
      g.stopPropagation(), g.preventDefault();
      const C = this._getChildren().filter((ot) => !Et(ot));
      let H;
      if ([Ct, Lt].includes(g.key)) H = C[g.key === Ct ? 0 : C.length - 1];
      else {
        const ot = [tt, At].includes(g.key);
        H = y(C, g.target, ot, true);
      }
      H && (H.focus({ preventScroll: true }), je.getOrCreateInstance(H).show());
    }
    _getChildren() {
      return x.find(qe, this._parent);
    }
    _getActiveElem() {
      return this._getChildren().find((g) => this._elemIsActive(g)) || null;
    }
    _setInitialAttributes(g, C) {
      this._setAttributeIfNotExists(g, "role", "tablist");
      for (const H of C) this._setInitialAttributesOnChild(H);
    }
    _setInitialAttributesOnChild(g) {
      g = this._getInnerElement(g);
      const C = this._elemIsActive(g), H = this._getOuterElement(g);
      g.setAttribute("aria-selected", C), H !== g && this._setAttributeIfNotExists(H, "role", "presentation"), C || g.setAttribute("tabindex", "-1"), this._setAttributeIfNotExists(g, "role", "tab"), this._setInitialAttributesOnTargetPanel(g);
    }
    _setInitialAttributesOnTargetPanel(g) {
      const C = x.getElementFromSelector(g);
      C && (this._setAttributeIfNotExists(C, "role", "tabpanel"), g.id && this._setAttributeIfNotExists(C, "aria-labelledby", `${g.id}`));
    }
    _toggleDropDown(g, C) {
      const H = this._getOuterElement(g);
      if (!H.classList.contains("dropdown")) return;
      const ot = (St, It) => {
        const Ee = x.findOne(St, H);
        Ee && Ee.classList.toggle(It, C);
      };
      ot(se, Tt), ot(".dropdown-menu", te), H.setAttribute("aria-expanded", C);
    }
    _setAttributeIfNotExists(g, C, H) {
      g.hasAttribute(C) || g.setAttribute(C, H);
    }
    _elemIsActive(g) {
      return g.classList.contains(Tt);
    }
    _getInnerElement(g) {
      return g.matches(qe) ? g : x.findOne(qe, g);
    }
    _getOuterElement(g) {
      return g.closest(".nav-item, .list-group-item") || g;
    }
    static jQueryInterface(g) {
      return this.each(function() {
        const C = je.getOrCreateInstance(this);
        if (typeof g == "string") {
          if (C[g] === void 0 || g.startsWith("_") || g === "constructor") throw new TypeError(`No method named "${g}"`);
          C[g]();
        }
      });
    }
  }
  l.on(document, qn, $t, function(V) {
    ["A", "AREA"].includes(this.tagName) && V.preventDefault(), Et(this) || je.getOrCreateInstance(this).show();
  }), l.on(window, j, () => {
    for (const V of x.find(ii)) je.getOrCreateInstance(V);
  }), jt(je);
  const Ue = ".bs.toast", pi = `mouseover${Ue}`, bi = `mouseout${Ue}`, Fe = `focusin${Ue}`, Ji = `focusout${Ue}`, xi = `hide${Ue}`, An = `hidden${Ue}`, Un = `show${Ue}`, $n = `shown${Ue}`, Kn = "hide", Qn = "show", Zn = "showing", ns = { animation: "boolean", autohide: "boolean", delay: "number" }, ss = { animation: true, autohide: true, delay: 5e3 };
  class Mn extends S {
    constructor(g, C) {
      super(g, C), this._timeout = null, this._hasMouseInteraction = false, this._hasKeyboardInteraction = false, this._setListeners();
    }
    static get Default() {
      return ss;
    }
    static get DefaultType() {
      return ns;
    }
    static get NAME() {
      return "toast";
    }
    show() {
      l.trigger(this._element, Un).defaultPrevented || (this._clearTimeout(), this._config.animation && this._element.classList.add("fade"), this._element.classList.remove(Kn), Ft(this._element), this._element.classList.add(Qn, Zn), this._queueCallback(() => {
        this._element.classList.remove(Zn), l.trigger(this._element, $n), this._maybeScheduleHide();
      }, this._element, this._config.animation));
    }
    hide() {
      this.isShown() && (l.trigger(this._element, xi).defaultPrevented || (this._element.classList.add(Zn), this._queueCallback(() => {
        this._element.classList.add(Kn), this._element.classList.remove(Zn, Qn), l.trigger(this._element, An);
      }, this._element, this._config.animation)));
    }
    dispose() {
      this._clearTimeout(), this.isShown() && this._element.classList.remove(Qn), super.dispose();
    }
    isShown() {
      return this._element.classList.contains(Qn);
    }
    _maybeScheduleHide() {
      this._config.autohide && (this._hasMouseInteraction || this._hasKeyboardInteraction || (this._timeout = setTimeout(() => {
        this.hide();
      }, this._config.delay)));
    }
    _onInteraction(g, C) {
      switch (g.type) {
        case "mouseover":
        case "mouseout":
          this._hasMouseInteraction = C;
          break;
        case "focusin":
        case "focusout":
          this._hasKeyboardInteraction = C;
      }
      if (C) return void this._clearTimeout();
      const H = g.relatedTarget;
      this._element === H || this._element.contains(H) || this._maybeScheduleHide();
    }
    _setListeners() {
      l.on(this._element, pi, (g) => this._onInteraction(g, true)), l.on(this._element, bi, (g) => this._onInteraction(g, false)), l.on(this._element, Fe, (g) => this._onInteraction(g, true)), l.on(this._element, Ji, (g) => this._onInteraction(g, false));
    }
    _clearTimeout() {
      clearTimeout(this._timeout), this._timeout = null;
    }
    static jQueryInterface(g) {
      return this.each(function() {
        const C = Mn.getOrCreateInstance(this, g);
        if (typeof g == "string") {
          if (C[g] === void 0) throw new TypeError(`No method named "${g}"`);
          C[g](this);
        }
      });
    }
  }
  return M(Mn), jt(Mn), { Alert: Z, Button: X, Carousel: ht, Collapse: he, Dropdown: hi, Modal: Oi, Offcanvas: kt, Popover: Ge, ScrollSpy: Xi, Tab: je, Toast: Mn, Tooltip: Ye };
});
