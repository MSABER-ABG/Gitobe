;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "ea3d14df-0853-10ec-b1d1-8b371f0fecee");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 369003, (t) => {
  "use strict";
  var a = t.i(391398), i = t.i(545333);
  t.s(["GraphyChartExportInfo", 0, () => {
    let { yDomain: t2 } = (0, i.useChartInfo)();
    return (0, a.jsx)("span", { hidden: true, "data-gamma-chart-y-domain": JSON.stringify(t2) });
  }]);
}, 580154, function(t) {
  t.n(t.i(369003));
}]);
