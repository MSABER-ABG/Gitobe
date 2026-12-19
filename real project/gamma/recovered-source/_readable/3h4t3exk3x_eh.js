;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "444c0b26-3e0e-dd19-e6f2-80e33402b931");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 379601, 96686, (A) => {
  "use strict";
  var e = A.i(391398), i = A.i(969641), t = A.i(335799), a = A.i(676828), n = A.i(818315), l = A.i(775493), r = A.i(588183), o = A.i(751827), s = A.i(918228), d = A.i(887527), c = A.i(963912), g = A.i(406112), u = A.i(641295), b = A.i(358280), p = A.i(408122), x = A.i(203828), h = A.i(191788);
  A.i(185340);
  var m = A.i(727961), f = A.i(65594), I = A.i(275316), C = A.i(105725), B = A.i(103104), j = A.i(202375), E = A.i(613616), k = A.i(704077), w = A.i(575329), Q = A.i(892194), O = A.i(654656), S = A.i(428683);
  let R = { ios: { w: "52px", h: "15px" }, android: { w: "10px", h: "10px" } }, v = ({ bg: A10 }) => (0, e.jsx)(S.f, { bg: A10, borderRadius: "24%", sx: { aspectRatio: "1" } }), U = ({ labelColor: A10 }) => (0, e.jsxs)(S.f, { position: "relative", children: [(0, e.jsx)(n.f, { src: "/icons/pwa-icon-192x192.png", alt: "", w: "100%", borderRadius: "24%", boxShadow: "0 0 0 2px var(--chakra-colors-white), var(--chakra-shadows-md)" }), (0, e.jsx)(d.f, { position: "absolute", top: "100%", insetX: "-50%", mt: "5px", textAlign: "center", whiteSpace: "nowrap", fontSize: "11px", fontWeight: "bold", lineHeight: 1, color: A10, children: B.Wk })] }), D = ({ os: A10 }) => {
    let i2 = (0, Q.W)("deepocean.950", "gray.200"), t2 = (0, Q.W)("linear(to-b, deepocean.300, aurora.300)", "linear(to-b, deepocean.600, aurora.700)"), a2 = (0, Q.W)("whiteAlpha.700", "whiteAlpha.500"), n2 = (0, Q.W)("deepocean.950", "white");
    return (0, e.jsx)(E.f, { flex: "1 1 0", minH: 0, mt: 5, justify: "center", align: "center", "aria-hidden": true, "data-testid": "app-home-screen-art", children: (0, e.jsxs)(E.f, { direction: "column", h: "100%", maxH: "560px", sx: { aspectRatio: "9 / 18" }, p: "14px", pt: "34px", position: "relative", borderWidth: "5px", borderColor: i2, borderRadius: "34px", bgGradient: t2, children: [(0, e.jsx)(S.f, { position: "absolute", top: "9px", insetX: 0, mx: "auto", w: R[A10].w, h: R[A10].h, bg: i2, borderRadius: "full" }), (0, e.jsx)(S.f, { display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "24px 12px", children: Array.from({ length: 16 }, (A11, i3) => 5 === i3 ? (0, e.jsx)(U, { labelColor: n2 }, i3) : (0, e.jsx)(v, { bg: a2 }, i3)) }), (0, e.jsx)(S.f, { display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "12px", mt: "auto", p: "8px", bg: "whiteAlpha.400", borderRadius: "18px", children: Array.from({ length: 4 }, (A11, i3) => (0, e.jsx)(v, { bg: a2 }, i3)) })] }) });
  }, y = () => {
  }, V = ({ step: A10 }) => {
    let i2 = (0, h.useRef)(null), t2 = (0, e.jsx)(H, { contentRef: i2, os: A10.os, isForcedDark: A10.isForcedDark, onOpenApp: A10.openApp, onStayOnWeb: A10.stayOnWeb });
    return (0, e.jsx)(l.n, { isOpen: "open" === A10.status, onClose: y, initialFocusRef: i2, closeOnEsc: false, closeOnOverlayClick: false, size: "full", children: A10.isForcedDark ? (0, e.jsx)(j.B, { children: t2 }) : t2 });
  }, H = ({ contentRef: A10, os: t2, isForcedDark: n2, onOpenApp: l2, onStayOnWeb: o2 }) => {
    let s2 = (0, Q.W)("deepocean.50", "deepocean.950");
    return (0, e.jsx)(r.f, { ref: A10, bg: s2, h: "100dvh", minH: 0, "data-theme": n2 ? "dark" : void 0, "data-testid": "onboarding-app-step", children: (0, e.jsx)(k.f, { display: "flex", flexDirection: "column", minH: 0, px: 5, pt: 8, pb: 6, overflowX: "hidden", children: (0, e.jsxs)(E.f, { direction: "column", flex: "1 1 0", minH: 0, w: "100%", maxW: "30rem", mx: "auto", children: [(0, e.jsx)(w.f, { p: 0, px: 2, textAlign: "center", children: (0, e.jsx)(a.f, { size: "lg", sx: { textWrap: "pretty" }, children: (0, e.jsx)(b.O, { id: "sP17Nw", values: { GAMMA_ARTIFACT_PROPER_NOUN: B.rS } }) }) }), (0, e.jsx)(d.f, { pt: 2, px: 2, textAlign: "center", color: "gray.600", _dark: { color: "gray.300" }, sx: { textWrap: "pretty" }, children: (0, e.jsx)(b.O, { id: "qsWYj2" }) }), (0, e.jsx)(D, { os: t2 }), (0, e.jsxs)(O.f, { spacing: 1, align: "stretch", pt: 4, children: [(0, e.jsx)(i.f, { variant: "solid", size: "lg", w: "100%", onClick: l2, children: (0, e.jsx)(b.O, { id: "LUQaq_" }) }), (0, e.jsx)(i.f, { variant: "plain", size: "lg", w: "100%", onClick: o2, children: (0, e.jsx)(b.O, { id: "hRhvMO" }) })] })] }) }) });
  };
  var M = A.i(45652), P = A.i(370768), F = A.i(342929);
  let L = "onboardingStep";
  A.i(832019);
  var T = A.i(736386), G = A.i(443557);
  A.i(734710);
  var _ = A.i(78387), N = A.i(468738);
  A.i(615835);
  var W = A.i(25747), z = A.i(911562), J = A.i(820135);
  A.i(188970);
  var X = A.i(869557), K = A.i(256266), q = A.i(820555), Z = A.i(277395), Y = A.i(524473), $ = A.i(976154);
  let AA = { src: A.i(969828).default, width: 500, height: 500, blurWidth: 8, blurHeight: 8, blurDataURL: "data:image/webp;base64,UklGRioBAABXRUJQVlA4TB0BAAAvB8ABAM1VICICHgiADQIAAIBt9Vv1EiFCIUAAAAAAAAAAAAAAAAAAAAIAAAAAAAQAICoAqF5VvQ8AAMADAbBBAAAAOP+X56MIAgT1QiQAgBYBAAAAAAAAAAAAAACoIgAAACFRQQAAVE4h5/nzQABsEAAAAM5/+4RIHUmJS0kAAEAAAAAAAAAAAAAAAAAAAAAAAARACHFQgpLEVeuL7Pv+18oblB+AANqiGKf+3RQ2D06tOVSSMNfmtsOxLudVReKJAkbqONxOGkxXMR6l3dJr1498lmgYnGleYztmbknQAoIP+GKyq+Ds0x2p/84wcF+u1qzmKqnKuDH4OzwAPHzqnvJ9aLe2O5r67QzMmowIQZSkHooExYL4Jv0iEQEA" }, Ae = { src: A.i(230333).default, width: 500, height: 500, blurWidth: 8, blurHeight: 8, blurDataURL: "data:image/webp;base64,UklGRigBAABXRUJQVlA4TBwBAAAvB8ABAM1VICICHgiADQIAAIBtX/c/MRRAIUAAAAAAAAAAAAAAAAAAAAIAAAAAAEAAIMIBqF7l/R0AAMADAbBBAAAAOP+V81MEglCJ4CIAQA9wAAAAAAAAAAAAAADoIgAAACEXhwAAyB3FpevdAwGwQQAAADj/fb+I6JTqLogEAAAEAAAAAAAAAAAAAAAAAAAAAIAABIgHApXLed77Iud5zh/+gZUAAIAxVTg2mRt6I7nVPrKjGvuxMxNb+2Hb36KkxORH5G1x3ijbtFpPHVT9HDI+wVfLAruXVVibtJcYAZGPy0va0DUv1xZR+nSukmDGw/Gnpa1QrbhL7AaSwOG7decyHmK6piGKHqSkH7JHsIJvYQ13hptLaMsICA==" }, Ai = { src: A.i(10087).default, width: 500, height: 500, blurWidth: 8, blurHeight: 8, blurDataURL: "data:image/webp;base64,UklGRi4BAABXRUJQVlA4TCEBAAAvB8ABAM1VICICHgiADQIAAIBede93cv4KOgEEAAAAAAAAAAAAAAAAACAAAAAAABAgAJQLoLIeyV8DAADwQABsEAAAAM5/Cu9c5z8NcEigAAASAAAAAAAAAAAAAAAAIAAAQHIQgQACiM7zUqK8PBAAGwQAAIDz//4SiQcqEklBUCoAAQAAAAAAAAAAAAAAAAAAAACECIR6pwMAhXNq9cixHb9A/w8QSPITEtmCoOTaVmelbhowe1EQ05dqaNaulvAEyL6ActcTFttNjbPxsqbXxI/l2sRyKjGDmPzhZh1H7sW+5jPwPyTeSx+falDq8ZTFoZZZi7nGQmWVlCXVUWSv2BIzDKbrVd/VprWmaUzNLx8ByM3ywy0d446x3aEnpGABAA==" }, At = { src: A.i(531873).default, width: 500, height: 500, blurWidth: 8, blurHeight: 8, blurDataURL: "data:image/webp;base64,UklGRiwBAABXRUJQVlA4TB8BAAAvB8ABAM1VICICHgiADQIAAIDv/1IlPQC8dAEBAAAAAAAAAAAAAAAAAAgAAAAAACABAFECVM873N8AAAA8EAAbBAAAgPOfnBdXKAj670mhAAASAAAAAAAAAAAAAAAAKgUAAEC4CAIAEB4nkXT+PBAAGwQAAIDz3z+HnEoQUV6kEwCAAAAAAAAAAAAAAAAAAAAAAAIIAJE4hSSgSlh0i5ynLln5O0EA7AfwGPFfR2/fLCq50Hn5cYXJ1OvUjV3rXqOJsCBPCHch3BfQfqabytwe38d9xsOR9wuaVnXYNYpbSIiubCZ2KipbJqL4nnQLOkBfGW7G0mreamqHomwqDdiDkXHJ/dy4sfZDlfpCyIRbYADworxVobHUmF+YPYIDAwA=" }, Aa = { src: A.i(483002).default, width: 500, height: 500, blurWidth: 8, blurHeight: 8, blurDataURL: "data:image/webp;base64,UklGRiwBAABXRUJQVlA4TCABAAAvB8ABAM1VICICHgiADQIAAIBt/++vIuRIKgIEAAAAAAAAAAAAAAAAACAAAAAAAECAAESBAPV+pd4BAAA8EAAcRAAAgPO/Uq6UBQEMSygmRAAWAAAAAAAAAAAAAAAANCIAAACUiAABCGRGEbK3vQcCYIMAAABw/vt3iIsSFVFEFQAABAAAAAAAAAAAAAAAAAAAAAABgBMgDgQnnVS9t0eO4xQs/x2LfwAA9INAn2dn2+giP6T13IQUn57roV8asR5GxpR47DC4Fd18iKsql6u69swfcidqK+cJ1Xzu55x+W4weEH6M2qy2JfsdNze5XhWxxGlh6raoisGwsasa2b0QEfz4s+R26q3snGzDUOOakAMABp8Qj9AaE43qRvkyAgI=" }, An = { src: A.i(624042).default, width: 500, height: 500, blurWidth: 8, blurHeight: 8, blurDataURL: "data:image/webp;base64,UklGRiYBAABXRUJQVlA4TBkBAAAvB8ABEM1VICICHgiADQIAAIBJLfL6yl8IRIACIpADVxAAQBAAAAAAAAAAAACQAEgAEAIAABCAU9UBAAA8EIAcBAAAgPO/q4IQkBgJIAAAAAAAAAAAAAAAAAAAAAAAAAAAgiFBBIB6U9R+1SwPBMAGAQAA4Py3eamepDidAEEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIBSee4/y/P2PbGT9keEHAAARgAGjBQGDQ/9k/8vwwSO/Pj872LHQc6nSmJLL8Psyka2v2GN3iNxkvn2NgULvUAsvkPiS2fi1tygVKrePiF05pHui4geQA3KYDY/fRybsXOQyLao5tNlLOHecIjtIH6vK6G5rW1vXrzJarD3NY65UpMzOBgA=" }, Al = { src: A.i(647068).default, width: 500, height: 500, blurWidth: 8, blurHeight: 8, blurDataURL: "data:image/webp;base64,UklGRiQBAABXRUJQVlA4TBgBAAAvB8ABEM1VICICHgjADioAAIA7m0oWpHwoQQBghAAIAAAAAAAAAAAABAAAAABAAMAAQAAGAtoPob0HAADggQDkIAAAAJz/Xl6GAos0DAQBICgEoAiAAAgAAAEAAAASAAACQAAQAQJAIAxBENg6DwQgBwEAAOD877dqrCBRAQEIAiEAAAAAAAAAAAAAAAAAAAAAAIAEhABIpAyCtmnTR+7TJJ5UgGAEES4FgcBQmiZzZA+1Sz6DmEAVf/GoH6shXS4WCgUSZRSm+spOWhnH/v5Vbd9S25yfl+fWEVxw8MZsynttnbYufcWRCX+FwE8WMGAyv18Ggbk76sRfV5kenWxxn5W8SWeeuDd/m4e1P+YxLIPeahm2dVwB" }, Ar = { src: A.i(946616).default, width: 500, height: 500, blurWidth: 8, blurHeight: 8, blurDataURL: "data:image/webp;base64,UklGRiwBAABXRUJQVlA4TB8BAAAvB8ABEM1VICICHggADiIAAIB1Zq6diavVkACAAEEAACAAeAAAAAAAAAAAAAAAADwAAAAhpZaoQIA6AAAADwQABxEAAOD8d4cCCEDkKMMKoCkQABIAAQAAAAAAAgQAAEQADwAAIAAAANmC0k4rvXggADYIAAAA5/9T9FR66gUIAAAAAABAAAAAAAAAAAAAAAAAAACQACEARSRUpN4+f3vkb+oE2IdcCS/ABL0AV4LVtIXvDG6usGcx+H33my7tS5dmf2f8QTEiLfkBHF5FdLiFrHFbb/+/ZplX00x0G2K0CtIcMDF3LHYpISWbga4Q20d32J5uGOJ+bN1bG2lPElCbpERSf2epMVnURdTJJPP3iZQLLp+u/3Jmdaxy5OoJQgA=" }, Ao = { src: A.i(844390).default, width: 296, height: 297, blurWidth: 8, blurHeight: 8, blurDataURL: "data:image/webp;base64,UklGRmQBAABXRUJQVlA4TFcBAAAvB8ABEM1VICICHgiAESIAAIDtVk5Bd0AJGUDEJBQBAgAAAACAAAAAAAAAAAAACAQUIBBAQvgHCCUGAADggQDgIAIAAJx/w4aECoR4AESVAw4BCgEEPBgEAAAAAAgIEACAAACAAAUgiAEoKGFb2TwQABsEAACA81+jXygphAIgUAgAAAACAAAAAAAAAAAAAAAAAAAk4FSSQzl3CXRJ73UPZCMHAAAA4PyDDg8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIaDHMf2g8KnDvjS15tZgaEotEJ2zzze4edCA/ldJHOfm0w00LSPDomTRocaZj1yLayGsuPcE76OoR/ON00xKWIt8Qn+SR0ylhmq0S5yl4xZagBBPx067oRakKMEV2DZSqdMbWdhWhr/I5PVCnNO2gEp37xWVlGLm4t0TFktbo8Mkkf1HzEqnu8i0J4Akf0HAA==" }, As = { src: A.i(47365).default, width: 296, height: 297, blurWidth: 8, blurHeight: 8, blurDataURL: "data:image/webp;base64,UklGRmABAABXRUJQVlA4TFQBAAAvB8ABEM1VICICHgiADQIAAIC2X6NaVQiPJEQAgAQAAAAAAAAAAAAAEAAAAAAAAAAQQA4I1JFe6VQAAAAPBMAGAQAA4PwVlxSCQERHACAHJAAQwgCAICBAAAAAAERJAQ4CQAUIKEEBQEAkKK7PAwGGQQAAADj/oz/SpT9REQIAAAQAAAAAAAAAAAAAAAAAAAAAAKAA4MkdJOG8uPrfPJCNHAAAAIDzDzo8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYDnIs538/+Xte6v0ygPADEigxlZtLiyMJd0KPSUQoSagi0t6b+8nWdsrTGeJVD4uaGU2yqbIdcyiOR+dr5Co+VdpIcxdlViEknvIunh2QKUUGF1tecEe8J8wc4QSk/JgkSJjjZ7LAStKTg88aMlq0JjHSy2CZemZu7KP0NeWgKthOuOraOVTsxqGEnNoB" }, Ad = { src: A.i(985801).default, width: 296, height: 297, blurWidth: 8, blurHeight: 8, blurDataURL: "data:image/webp;base64,UklGRmABAABXRUJQVlA4TFQBAAAvB8ABEM1VICICHgiAESIAAIDbdds1pVIFAkBQAAAAAAAAAAAAAAAAAAAAAgAAAAAAAADgUdRKza8DAADwQABwEAEAAM7/lptyM/JoBBitAAIAAQIAAAAAAAAAAAAAAAAAAAABAPBAIYkVLHKpmgcCYIMAAABw/n9nzwWJlFIgAAAAIAAAAAAAAAAAAAAAAAAAgABAAElAdEDvUb3/f5UHspEDAAAAcP5BhwcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMNBrkP7LZL3CUzxksDBLxbNrf6tcxCcS1Hk9sT2ielivaUHa5+K8+KDmaUEtjt3QuYtQIkKnEQQHoEjPnXttSNUflwqSiGS4nOLKqlSh4ESvWo0UvuvkYyRGB7wZ8aXW+xgbkZTMkF+UXRIK/h49xYyT8FCPQEgaiSN1It1jssvg8dfmDGrT9wt2nYe" }, Ac = { src: A.i(458712).default, width: 500, height: 500, blurWidth: 8, blurHeight: 8, blurDataURL: "data:image/webp;base64,UklGRiABAABXRUJQVlA4TBQBAAAvB8ABEM1VICICHghADgIAAID+rpQfCKhWCgQQAAAAAAAAAAAAAAAAIAAAAAAAABQBEqCwFMAAWQMAAPBAAHAQAQAAzh9au2s71YXdRWm0AAEAAEAAAAABAAAAAAAAAPAAAAAA4EEIgIwEgADigQDkIAAAAJz/t2wFDBGYFBABAAAAAAAAAAAAAAAAAAAAAAAAAAAACBVY0NtE9e0vcv4tzXIp5uf2Lnc0ZCOXNfvXHke//af7eWi3WJDLfj8HIAQBkAT3AAeBAYAleNABnn7C1xohAypF86Zc2Cm5Prf52kOUBqzVkKZ1bVPkKOqsQiu95vJnJWn4uimalO1XjZfr9TQxvbNdNSwyenUSVC1qcw9VDCo=" }, Ag = { src: A.i(370418).default, width: 500, height: 500, blurWidth: 8, blurHeight: 8, blurDataURL: "data:image/webp;base64,UklGRiwBAABXRUJQVlA4TB8BAAAvB8ABEM1VICICHggADiIAAIAV42arK3SkZCYEAzB4AAAAAAAAAAAAAAAAAAB4AKAAQgBABZA0AYVMAQAAPBAAGwQAAIDz/0MlCVQBAoAcAFEBAgAACAAAAAAAAAAAEAIAJAAAAEEgWPa/cqsuygMBsEEAAAA4//79PUSdDjhCCggAAAAAAAAAAAAAAAAAAAAAAAAAAB0XgERlRTqp1iOnWT0fny/zd5uLA/v5y1nE4gn6gMofWkqZISAKRNB09dANsl10WdxeG4eSUhU7NnMihgCag0rDZsWeNGxzufsVgwkWZd+QqTv+pLltOsIjOQkTreRg6PzWTuoM61SPQ78vhV9zYX/dGzdmFIbEf+KX5eKk8iirvfXIJqGqsW7wAwA=" }, Au = { src: A.i(416538).default, width: 500, height: 500, blurWidth: 8, blurHeight: 8, blurDataURL: "data:image/webp;base64,UklGRiwBAABXRUJQVlA4TB8BAAAvB8ABAM1VICICHgjQESoAAIC31eauRASIQoAAAAAAAAAAAAAAAAAAAAQAAAAAAAAQQATg41dXqVYHAADggQDgIAIAAJz/VuVGERRESQASgAHtAcAHAAAAAAAAAAAAAKoIAABgiEQQAACZUkqxqnkgADYIAAAA57//04voSMkFcQAAgAAAAAAAAAAAAAAAAAAAAAAAAECAciBKeshLrRY51P37yE+JqAAISGMBKpyzTX3pHfpSKjmHq0t8z4YmGxeZR5sFiPXo/e0wklk002TDUJ6jsV3/3Wk844/bwCvrC8LA5JVgreK7DqNEO5nfI7LEetxv1v+iNBWqLQ/GAsiPW15tvTVuLd1edHfVojP8MZDAhbKhXzCblVuVHoIwAAA=" }, Ab = { src: A.i(104020).default, width: 500, height: 500, blurWidth: 8, blurHeight: 8, blurDataURL: "data:image/webp;base64,UklGRiwBAABXRUJQVlA4TB8BAAAvB8ABEM1VICICHghQDioAAIDX3VoXYpSBIIoAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAkPvDXZbsWAADAAwHAQQQAADj/C21CtuqWMAUCCBSEAgowQAAAAAAAAAAJIgAIgAgEAAAAAAIJBL0vWnkgADYIAAAA57+/TlJeBABAAFAIhAgFgAAAAAAAAAAAAAAAAAIAiIuSP1IAFcS5eD1FHm1TDQD8APgAyNFvKWbxNGt4zS1xZmTJVi9CKdr1JKQxP9bfYT/ZFvo8a3COcfNHQ3nExuxVstbpnPlTLnpXEoE2UhRqz11hnov3kPBOSGav4VqC0fzBcMJ324/gxUFeecq0q1Nf6VDec34tBS4alRjT098O7yFvER1UbLOpDgA=" }, Ap = { src: A.i(410101).default, width: 500, height: 500, blurWidth: 8, blurHeight: 8, blurDataURL: "data:image/webp;base64,UklGRhwBAABXRUJQVlA4TA8BAAAvB8ABEM1VICICHghADgIAAIDbrfWmECAkSA0gAAEAAAAAAAAAAAAAAAQAAAAAAACICMAAQQWk1RMAAPBAAHIQAAAAzt/vbz8lLBFQEQIgBAAAAIAAAAAEAAAAIAAAAAgBAAAIJAJAgZAIm80DAchBAAAAOP/7YGnSUEAESAISAAAAAAAAAAAAAAAAAAAAAAAAAgFQAkMTQYxN67/IeZmPzyAAhN+STMMyNEcGNsqBLkYRpK6y+9sW2eslqLaPWQ35Kg+w+bIN697ff0HuHEayPh8dj1r9jwDobxufOJ0oIiLUE4nJTIPXqrL2dXlLEgkhkKfJiYxr085TciWFrELTudDvfbvJlX1ndd0mOUUQAA==" }, Ax = { personal: { label: (0, e.jsx)(b.O, { id: "WeKah4" }), image: As }, work: { label: (0, e.jsx)(b.O, { id: "xuVPJo" }), image: Ad }, education: { label: (0, e.jsx)(b.O, { id: "tqZfiZ" }), description: (0, e.jsx)(b.O, { id: "CNRGXu" }), image: Ao } }, Ah = { consulting: { label: (0, e.jsx)(b.O, { id: "dudxBW" }), icon: Y.XB }, marketing: { label: (0, e.jsx)(b.O, { id: "OoRtc8" }), icon: Y.QL }, sales: { label: (0, e.jsx)(b.O, { id: "oyU2Ze" }), icon: Y.Tb }, customer_support: { label: (0, e.jsx)(b.O, { id: "jrpfgN" }), icon: Y.ML }, people_or_legal: { label: (0, e.jsx)(b.O, { id: "YDXd7e" }), icon: Y.VX }, leadership: { label: (0, e.jsx)(b.O, { id: "J6HnTf" }), icon: Y.c4 }, engineering_or_data: { label: (0, e.jsx)(b.O, { id: "bOqnKd" }), icon: Y.dL }, ops_and_finance: { label: (0, e.jsx)(b.O, { id: "zwO5Ie" }), icon: Y.ry }, creator: { label: (0, e.jsx)(b.O, { id: "OeXE1s" }), icon: Y.mE }, design_or_product: { label: (0, e.jsx)(b.O, { id: "xgKLDO" }), icon: Y.Hz }, other: { label: (0, e.jsx)(b.O, { id: "lZ8ztw" }), icon: Y.vm } }, Am = { education_teacher_primary: { label: (0, e.jsx)(b.O, { id: "UCEBLU" }), image: Ar }, education_teacher_university: { label: (0, e.jsx)(b.O, { id: "hZ370m" }), image: Ab }, education_teacher_professional: { label: (0, e.jsx)(b.O, { id: "1fNdMA" }), image: Al } }, Af = { education_student_secondary: { label: (0, e.jsx)(b.O, { id: "0NRYlz" }), image: Ag }, education_student_university: { label: (0, e.jsx)(b.O, { id: "oM_i2C" }), image: Ap }, education_student_graduate: { label: (0, e.jsx)(b.O, { id: "IWAi3c" }), image: Ac }, education_student_professional: { label: (0, e.jsx)(b.O, { id: "QsGQxn" }), image: An } }, AI = { work: { ...Ah }, personal: { ...Ah }, educator: { ...Am }, student: { ...Af } }, AC = { [$.oO.Size_1]: { label: (0, e.jsx)(b.O, { id: "PCNOnh" }), image: Au }, [$.oO.Size_2_10]: { label: (0, e.jsx)(b.O, { id: "isXI-H" }), image: Ae }, [$.oO.Size_11_50]: { label: (0, e.jsx)(b.O, { id: "ZsiSxJ" }), image: AA }, [$.oO.Size_51_500]: { label: (0, e.jsx)(b.O, { id: "Q7G8xB" }), image: Aa }, [$.oO.Size_501_5000]: { label: (0, e.jsx)(b.O, { id: "rpEOnC" }), image: At }, [$.oO.Size_5001Plus]: { label: (0, e.jsx)(b.O, { id: "dGYf9z" }), image: Ai } }, AB = { friend: { label: (0, e.jsx)(b.O, { id: "PJQKSU" }), icon: Y.V3 }, internet: { label: (0, e.jsx)(b.O, { id: "vz1gCS" }), icon: Y.hD }, search: { label: (0, e.jsx)(b.O, { id: "0wrvRK" }), icon: Y.CL }, tiktok: { label: (0, e.jsx)(b.O, { id: "Anh93G" }), icon: Z.L }, instagram: { label: (0, e.jsx)(b.O, { id: "a4Nex0" }), icon: Y.ut }, youtube: { label: (0, e.jsx)(b.O, { id: "eLQimx" }), icon: Z.Q }, linkedin: { label: (0, e.jsx)(b.O, { id: "9sg_ut" }), icon: Z.V }, twitter: { label: (0, e.jsx)(b.O, { id: "-QbQyd" }), icon: Z.U }, ai: { label: (0, e.jsx)(b.O, { id: "pbmMgL" }), description: (0, e.jsx)(b.O, { id: "tcvEe_" }), icon: Y.zz }, gamma_events: { label: (0, e.jsx)(b.O, { id: "iwIhxT", values: { GAMMA_PROPER_NOUN: B.Wk } }), icon: { prefix: "fas", iconName: "gamma-logo", icon: [222, 244, [], "", "M44,38.5c-16,12.9-28,29-35.6,47.8C.7,105.2-1.5,125.1,1.7,145.5c3.2,20.3,11.5,38.6,24.6,54.2,13.1,15.6,29.4,27.2,48.6,34.5,19.2,7.3,39.7,9.3,60.8,5.9l85.4-13.5-21.8-137.7-99.1,15.7,7.6,47.8,46.7-7.4,6.2,38.9-31.4,5c-11.1,1.8-22,.6-32.2-3.5-10.2-4.1-19-10.5-25.9-19-6.9-8.5-11.4-18.5-13.1-29.7-1.8-11.2-.6-22,3.3-32.3,4-10.2,10.3-19,18.8-26.1,8.5-7.1,18.4-11.5,29.5-13.3l83.8-13.3L185.4.6l-85.4,13.5c-21.1,3.3-40,11.6-56,24.4h0s0,0,0,0Z"] } }, other: { label: (0, e.jsx)(b.O, { id: "p9tP8X" }), icon: Y.vm } }, Aj = { src: A.i(617401).default, width: 500, height: 500, blurWidth: 8, blurHeight: 8, blurDataURL: "data:image/webp;base64,UklGRjABAABXRUJQVlA4TCQBAAAvB8ABEM1VICICHggADiIAAIA7q2SiqsKIlRBPCgAAAAAAAAAAAAAAgAAAAAAAABgAQIFCKKg49MU6AAAAHggADiIAAMD5p7FtXBBVUkRKMQUAvZAgAQAAAAAIAAAAAAAAAAIBqAAIEYgCGWoEiI8HAmCDAAAAcP7/y+mSquBQQkAECAAAAAAAAAAAAAAAAAAAAAAAAIAERIAvv0TpL/keObST1N/Qv88zfQUXiMbuxS+rcvVrNs/5QTVoaMUP/YOyVsLym6yvNUO8M5zHUSxTOw/NPkpaclSC1ZAZZcRuKR4hvn9sH+4wrzmpUyftBwhFTJAi0LB61oRoIkcZ5IFWCTTFmsUm2qqgG9N+aMH21dyVyx8i1/x8gsmVFB+huxznfto7" }, AE = { src: A.i(824897).default, width: 500, height: 377, blurWidth: 8, blurHeight: 6, blurDataURL: "data:image/webp;base64,UklGRvwAAABXRUJQVlA4TO8AAAAvB0ABEM1VICICHghADgIAAIC/2c8Ug5QBAGAgAAAAAAAAAAAAAAAIAAAAAACICAF7QAUiNkwQIWAAAAAPBCCFAQAA4Pz/fsuGNMtbsxcEAwCDAAAAAAAAAAAAAAAAAAAAAQAAAADAAALwECAPBCCFAQAA4PxLDAAABgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACsSz72rf/fX+TUbiICrEABqGaCyWtUdr/dw53H69t610sahKEc0g7fGCt6+RjZJbWbNWET/Lf69Vb+S/MB2f32fMnldB02m4tiK1juuccpecSCU/vxPEnwHOv1AgA=" }, Ak = { src: A.i(17313).default, width: 500, height: 500, blurWidth: 8, blurHeight: 8, blurDataURL: "data:image/webp;base64,UklGRjIBAABXRUJQVlA4TCYBAAAvB8ABEM1VICICHgiADQIAAIC1Tn/1R6ckBXgAAAAAAAAAAAAAAAABAAAAAAAAAAAAAJFUVZwrecUAAAA8EAAcRAAAgPNnJSSlUEAzgIyAnUIeCggAEAAAAAAICAEBgAAAAIBA0YQgAARQsp8kMQ8EAAcRAADg/FcmnSJpSUIAAQAQgAAAAAAAAAIIAEIAABAAASAUEAIQpiRkm+IfSowtsu9y7n3XDf6PQRmoNOo6dV+T73XGNfvFwQNIMk01lLcpm/doXBK7us93OULJ+dsLhim13H9fgb9OlH1ZDLxqHV38iQOEonBlMAkYk2j+8AGEZviuGJNP9vfl1tRn3dxtlQ9FF5/kK7ItZdhaekI6UoAyzUWExxzsnMCBTLIVIEJLrhuZxhg=" };
  var Aw = A.i(981842);
  let AQ = "/agents", AO = () => {
    let A10 = (0, x.useRouter)();
    return (0, h.useEffect)(() => {
      A10.prefetch(AQ);
    }, [A10]), async () => {
      if (!await A10.push(AQ)) throw Error("Could not open the chat");
    };
  };
  A.s(["f", 0, AO], 96686);
  var AS = A.i(134939), AR = A.i(498402);
  A.i(144786);
  var Av = A.i(484772);
  A.i(195305);
  var AU = A.i(337798), AD = A.i(867373), Ay = A.i(502813), AV = A.i(852647), AH = A.i(650914), AM = A.i(89699);
  let AP = "https://static.gamma.app/images/onboarding-prompts", AF = `${AP}/own-topic-a8928781.webp`, AL = { consulting: [{ id: "workshop_deck", image: `${AP}/consulting-workshop-deck-3c952f8d.webp`, label: (0, e.jsx)(b.O, { id: "WDjIG7" }), task: { key: "create_presentation" }, prompt: () => p.X._({ id: "xSXn_w" }) }, { id: "client_proposal", image: `${AP}/consulting-client-proposal-580e4afe.webp`, label: (0, e.jsx)(b.O, { id: "RxcSv8" }), task: { key: "create_presentation" }, prompt: () => p.X._({ id: "D_1odM" }) }, { id: "findings_report", image: `${AP}/consulting-findings-report-57d9fb0c.webp`, label: (0, e.jsx)(b.O, { id: "zTpEB3" }), task: { key: "create_document" }, prompt: () => p.X._({ id: "-NvNOH" }) }], marketing: [{ id: "launch_announcement_deck", image: `${AP}/marketing-launch-announcement-deck-09254285.webp`, label: (0, e.jsx)(b.O, { id: "7_AgwA" }), task: { key: "create_presentation" }, prompt: () => p.X._({ id: "h7e_UR" }) }, { id: "campaign_brief", image: `${AP}/marketing-campaign-brief-8e746b18.webp`, label: (0, e.jsx)(b.O, { id: "md8qAo" }), task: { key: "create_document" }, prompt: () => p.X._({ id: "hhbWXj" }) }, { id: "marketing_results_deck", image: `${AP}/marketing-marketing-results-deck-0bf98e67.webp`, label: (0, e.jsx)(b.O, { id: "zoR46C" }), task: { key: "create_presentation" }, prompt: () => p.X._({ id: "5wKnQK" }) }], creator: [{ id: "downloadable_guide", image: `${AP}/creator-downloadable-guide-9b139dc4.webp`, label: (0, e.jsx)(b.O, { id: "dSvDzF" }), task: { key: "create_document" }, prompt: () => p.X._({ id: "1CXFMU" }) }, { id: "social_carousel", image: `${AP}/creator-social-carousel-27d0cb8e.webp`, label: (0, e.jsx)(b.O, { id: "gnRlw_" }), task: { key: "create_social" }, prompt: () => p.X._({ id: "906UK1" }) }, { id: "media_kit", image: `${AP}/creator-media-kit-ea5615c1.webp`, label: (0, e.jsx)(b.O, { id: "L8oeCL" }), task: { key: "create_presentation" }, prompt: () => p.X._({ id: "yWT3yb" }) }] }, AT = (A10) => null !== A10 && Object.hasOwn(AL, A10);
  var AG = A.i(550530), A_ = A.i(541075), AN = A.i(325059);
  let AW = ({ image: A10, imageVariant: i2 }) => {
    let t2 = "string" == typeof A10 ? A10 : A10.src;
    return "thumbnail" === i2 ? (0, e.jsx)(S.f, { w: "152px", h: "92px", flexShrink: 0, rounded: "md", bg: "blue.50", border: "1px solid", borderColor: "blue.100", overflow: "hidden", children: (0, e.jsx)(n.f, { src: t2, w: "100%", h: "100%", objectFit: "contain", alt: "" }) }) : (0, e.jsx)(n.f, { src: t2, w: { base: "55px", md: "144px" }, maxW: { base: "55px", md: "144px" }, rounded: "lg" });
  }, Az = (0, h.memo)(({ isSelected: A10, onClick: i2, description: t2, label: a2, icon: n2, image: l2, layoutVariant: r2 = "tile", imageVariant: o2 = "plain" }) => {
    let c2 = "row" === r2, g2 = (0, AN.i)(), u2 = l2 ? 6 : 8;
    return (0, e.jsxs)(E.f, { as: "button", display: "flex", "data-custom-radio": true, flexDirection: "row", justifyContent: c2 ? "start" : { base: "start", md: "center" }, alignItems: c2 ? "center" : void 0, gridColumnGap: 4, bg: "white", border: "1px solid", borderColor: "blue.200", rounded: "lg", px: c2 ? void 0 : 4, py: c2 ? 2.5 : { base: 4, md: u2 }, ps: c2 ? 2.5 : void 0, pe: c2 ? 4 : void 0, w: c2 ? "100%" : { base: "100%", md: "196px" }, h: "100%", cursor: "pointer", userSelect: "none", ...A10 && { bg: "blue.200", borderColor: "blue.600" }, _hover: { bg: "blue.200" }, _active: { bg: "blue.300" }, _focusWithin: { boxShadow: "outline" }, onClick: i2, sx: { boxShadow: "0px 2px 9px rgba(200, 220, 245, 0.60), 1px 2px 1px rgba(220, 235, 253, 0.11)" }, children: [(0, e.jsxs)(s.f, { direction: c2 ? "row" : { base: "row", md: "column" }, alignItems: "center", spacing: 4, flex: c2 ? 1 : void 0, children: [n2 && (0, e.jsx)(E.f, { color: "blue.500", minW: 7, justifyContent: "center", children: (0, e.jsx)(A_.f, { icon: n2, size: "xl" }) }), l2 && (0, e.jsx)(AW, { image: l2, imageVariant: o2 }), (0, e.jsxs)(s.f, { direction: "column", spacing: 0, children: [(0, e.jsx)(d.f, { color: "blue.950", fontSize: "md", fontWeight: "600", textAlign: c2 ? "start" : { base: "start", md: "center" }, children: a2 }), t2 && (0, e.jsx)(d.f, { color: "gray.600", fontSize: "xs", children: t2 })] })] }), c2 && (0, e.jsx)(S.f, { color: "blue.800", flexShrink: 0, children: (0, e.jsx)(A_.f, { icon: g2 ? Y.eI : Y.t6 }) })] });
  });
  Az.displayName = "UserInfoModalRadioButton";
  let AJ = (0, h.memo)(({ options: A10, selectedOption: i2, onOptionClick: t2, ...a2 }) => {
    let n2 = A10.length >= 10 ? "1000px" : 4 === A10.length ? { base: "500px", xl: "1000px" } : "700px";
    return (0, e.jsx)(AG.b, { spacing: { base: 2, md: 6 }, justify: "center", width: "fit-content", ...a2, maxW: n2, children: A10.map((A11) => (0, e.jsx)(AG.Z, { width: { base: "100%", md: "auto" }, children: (0, e.jsx)(Az, { isSelected: i2 === A11.value, onClick: () => t2(A11.value), label: A11.label, description: A11.description, ...A11.icon ? { icon: A11.icon } : { image: A11.image } }) }, A11.value)) });
  });
  AJ.displayName = "UserInfoModalRadioButtonGroup";
  var AX = A.i(75495), AK = A.i(864860);
  let Aq = (0, h.memo)(({ onPreviousClick: A10, onNextClick: t2, nextButtonState: a2, isNextLoading: n2, isLastStep: l2 }) => {
    let r2 = (0, AN.i)(), o2 = r2 ? Y.t6 : Y.eI, s2 = r2 ? Y.eI : Y.t6;
    return (0, e.jsxs)(AX.f, { width: "100%", position: "sticky", bottom: 0, children: [A10 && (0, e.jsx)(i.f, { variant: "ghost", "aria-label": p.X._({ id: "DHhJ7s" }), leftIcon: (0, e.jsx)(A_.f, { icon: o2, fixedWidth: true }), onClick: A10, children: (0, e.jsx)(b.O, { id: "iH8pgl" }) }), (0, e.jsx)(AK.f, {}), t2 && "hidden" !== a2 && (0, e.jsx)(i.f, { px: 6, isDisabled: "disabled" === a2, variant: "solid", "aria-label": p.X._({ id: "hXzOVo" }), onClick: t2, isLoading: n2, ...!l2 ? { rightIcon: (0, e.jsx)(A_.f, { icon: s2, fixedWidth: true }) } : {}, children: l2 ? (0, e.jsx)(b.O, { id: "DPfwMq" }) : (0, e.jsx)(b.O, { id: "xGVfLh" }) })] });
  });
  Aq.displayName = "UserInfoStepFooter";
  let AZ = (0, h.memo)(({ heading: A10, subheading: i2, footer: t2, children: n2 }) => (0, e.jsxs)(e.Fragment, { children: [(0, e.jsxs)(s.f, { h: { base: "100%", md: "fit-content" }, maxW: "1200px", alignItems: "center", justifyContent: { base: "start", md: "center" }, spacing: 8 * !i2, minH: "0", overflow: "hidden", flex: { base: "1", md: "1" }, px: { base: 0, sm: 6, md: 0 }, children: [(0, e.jsx)(w.f, { "data-id": "user-info-modal-header", pb: 0, mb: 0, pt: { base: 4, md: 6 }, alignItems: "start", alignSelf: { base: "start", md: "center" }, flex: 0, children: A10 && (0, e.jsx)(a.f, { as: "h2", fontSize: { base: "2xl", md: "4xl" }, textAlign: { base: "start", md: "center" }, mb: 0, pb: 0, children: A10 }) }), (0, e.jsx)(k.f, { mt: 0, fontSize: "sm", overflowY: "auto", flexBasis: "auto", flexGrow: 0, children: (0, e.jsxs)(s.f, { spacing: 8, w: "100%", alignItems: { base: "start", md: "center" }, children: [i2 && (0, e.jsx)(d.f, { fontSize: "xs", color: "gray.600", w: "fit-content", children: i2 }), n2] }) })] }), t2] }));
  AZ.displayName = "UserInfoStep";
  let AY = { route: Av.i.Onboarding, generatorVersion: AH.C.Gamma5 }, A$ = "ownTopic", A0 = ({ jobFunction: A10, workspaceId: i2, onComplete: t2, onBack: a2 }) => {
    let n2 = (0, N.T)(), l2 = (() => {
      let A11 = (0, AV.h)(), e2 = (0, x.useRouter)(), i3 = AO(), { hasInitialized: t3 } = (0, I.Y)(), { planModeToggle: a3 = false, variant: n3 } = (0, AU.T)() ?? {}, l3 = (0, W.G)().user?.id;
      (0, h.useEffect)(() => {
        t3 && l3 && (0, AU.n)(l3);
      }, [t3, l3]);
      let r3 = (0, AS.K)(), o3 = (0, AR.d)(), s3 = (0, AR.p)({ storedPreset: null, defaultPreset: r3, canUseCustomPreset: false, premiumPresetAccess: o3 });
      return (0, h.useCallback)(async ({ samplePromptId: l4, task: r4, prompt: o4 }) => {
        A11.setPrompt(o4), A11.setTask(r4);
        let d3 = A11.peek(), c2 = t3 && "string" == typeof n3 && n3.length > 0 ? n3 : null, g2 = { content: { ...(0, AD.i)(d3), imageMode: null }, route: Av.i.Onboarding, modelConfig: null, draftId: d3.draftId, preset: s3, deepResearch: false, planMode: true, planModeDefault: true, planModeToggle: t3 && a3, planModeVariant: c2, samplePromptId: l4, pastedPromptHeuristic: false, destinationFolder: null };
        A11.markSubmitted(g2), (0, Av.V)((0, Ay.Q)(g2));
        try {
          await i3();
        } catch (i4) {
          A11.cancelSubmit(i4), await e2.push("/");
        }
      }, [A11, i3, t3, a3, s3, e2, n3]);
    })(), [r2, o2] = (0, h.useState)(null);
    (0, Av.I)(AY);
    let s2 = (0, h.useCallback)(async (A11, e2) => {
      if (r2) return;
      o2(A11.id);
      let a3 = A11.prompt();
      i2 && n2?.track(_.o.USER_INFO_AGENT_SUBMITTED, { choice: "prompt", promptId: A11.id, task: A11.task.key, position: e2, workspaceId: i2 }), AM.k.setItem(Aw.f, A11.id), await l2({ samplePromptId: A11.id, task: A11.task, prompt: a3 }), await t2({ skipRedirect: true });
    }, [n2, t2, r2, l2, i2]), d2 = (0, h.useCallback)(() => {
      r2 || (o2(A$), i2 && n2?.track(_.o.USER_INFO_AGENT_SUBMITTED, { choice: "ownTopic", position: AL[A10].length + 1, workspaceId: i2 }), t2());
    }, [n2, A10, t2, r2, i2]);
    return (0, e.jsx)(AZ, { heading: (0, e.jsx)(b.O, { id: "fJZdAo" }), footer: (0, e.jsx)(Aq, { onPreviousClick: a2 }), children: (0, e.jsxs)(O.f, { align: "stretch", spacing: 3, w: { base: "100%", md: "640px" }, maxW: "100%", children: [AL[A10].map((A11, i3) => (0, e.jsx)(Az, { layoutVariant: "row", imageVariant: "thumbnail", isSelected: r2 === A11.id, label: A11.label, image: A11.image, onClick: () => void s2(A11, i3 + 1) }, A11.id)), (0, e.jsx)(Az, { layoutVariant: "row", imageVariant: "thumbnail", isSelected: r2 === A$, label: (0, e.jsx)(b.O, { id: "rjPiB9" }), image: AF, onClick: d2 })] }) });
  }, A1 = Object.entries(Ax).map(([A10, e2]) => ({ label: e2.label, image: e2.image, value: A10, description: e2.description })), A8 = Object.entries(AC).map(([A10, e2]) => ({ label: e2.label, image: e2.image, value: A10 })), A5 = Object.entries(AB).map(([A10, e2]) => ({ label: e2.label, icon: e2.icon, value: A10 })), A4 = (A10) => A10.filter((A11) => "other" !== A11.value).map((A11) => [Math.random(), A11]).sort((A11, e2) => A11[0] - e2[0]).map(([, A11]) => A11).concat(A10.filter((A11) => "other" === A11.value)), A2 = A4(A5), A6 = (A10) => A10 ? Object.entries(AI[A10]).map(([A11, e2]) => ({ label: e2.label, value: A11, ...e2.icon ? { icon: e2.icon } : { image: e2.image } })) : [], A3 = A4(A6("work")), A7 = ({ onClose: A10, redirectToBestNewUserLandingSpot: l2 }) => {
    let o2 = (0, N.T)(), g2 = (0, x.useRouter)(), u2 = (0, C.$)(), { user: j2, refetch: E2, isUserLoading: k2 } = (0, W.G)(), { product: w2 } = (0, T.l)(), Q2 = (0, z.f)(j2), O2 = "team" === w2 || "business" === w2 || "enterprise" === w2, S2 = (0, X.f)(), R2 = !S2?.memberCount || S2.memberCount > 1, [v2, U2] = (0, h.useState)(O2 ? "emailOptin" : "jobFunctionCategory"), [D2, y2] = (0, h.useState)(null), [V2, H2] = (0, h.useState)(null), M2 = true === V2 && "education" !== D2, [P2, F2] = (0, h.useState)(null), [L2, Z2] = (0, h.useState)(null), [Y2, $2] = (0, h.useState)(null), AA2 = (0, h.useCallback)(({ skipRedirect: e2 = false } = {}) => {
      if (o2?.track(_.o.USER_INFO_MODAL_CLOSED), A10(), e2) return;
      let i2 = u2 && g2.pathname.startsWith("/create") && (!(0, q.Q)() || (0, q.E)(q.o));
      if (l2 || i2) {
        let A11 = u2 ? "/" : "/create";
        o2?.track(_.o.USER_INFO_REDIRECTED_ON_CLOSE, { pathname: g2.pathname, destination: A11 }), g2.push(A11);
      }
    }, [o2, u2, A10, l2, g2]), Ae2 = new URL(g2.asPath, "http://localhost"), Ai2 = "/" === Ae2.pathname && !Ae2.hash, At2 = (0, h.useCallback)((A11) => Ai2 && u2 && AT(A11) && S2?.memberCount === 1 && (0, K.b)() && !(0, q.Q)(), [Ai2, u2, S2?.memberCount]), Aa2 = (0, h.useCallback)((A11) => M2 && At2(A11) && I.h.hasInitialized && I.h.get("onboardingAgentStep"), [At2, M2]), An2 = "education" === D2 ? P2 : D2, Al2 = (0, h.useMemo)(() => "work" === An2 || "personal" === An2 ? A3 : A6(An2), [An2]), [Ar2, { loading: Ao2 }] = (0, m.U1)(), [As2] = (0, m.po)(), [Ad2] = (0, m.NK)(), [Ac2, Ag2] = (0, h.useState)(null), [Au2, Ab2] = (0, h.useState)(void 0), [Ap2, Ax2] = (0, h.useState)(false), Ah2 = !Ap2;
    (0, h.useEffect)(() => {
      k2 || Q2 || (0, G.f)().fetch().then((A11) => {
        let e2 = A11?.location?.country;
        e2 && (0, J.G)(e2) && (Ax2(true), As2({ variables: { patch: (0, J.R)({ set: { unsubscribeAnnouncementEmails: false, unsubscribeOnboardingEmails: false } }) } }));
      }).catch(() => {
      });
    }, [As2, k2, Q2, Ax2]);
    let Am2 = (0, h.useCallback)((A11) => {
      A11 && j2?.id && (o2?.track(_.o.USER_INFO_JOB_FUNCTION_SUBMITTED, { jobFunction: A11 }), Ar2({ variables: { input: { id: j2?.id, jobFunction: A11 } } }));
    }, [o2, Ar2, j2?.id]), Af2 = (0, h.useCallback)((A11) => {
      A11 && S2?.id && Ad2({ variables: { input: { id: S2.id, signupMetadata: { organizationSize: A11 } } } }).then(() => {
        o2?.track(_.o.WORKSPACE_INFO_ORG_SIZE_SUBMITTED, { orgSize: A11 });
      });
    }, [S2?.id, Ad2, o2]), AI2 = (0, h.useCallback)(() => As2({ variables: { patch: (0, J.R)({ set: { onboardingComplete: true } }) } }), [As2]), AC2 = (0, h.useRef)(false), AB2 = (0, h.useCallback)(async (A11) => {
      if (!AC2.current) {
        AC2.current = true;
        try {
          await AI2(), await E2?.();
        } catch (A12) {
          (0, f.Q)(A12 instanceof Error ? A12 : Error(String(A12)), { action: "markOnboardingComplete" });
        }
        AA2(A11);
      }
    }, [AA2, AI2, E2]);
    (0, h.useEffect)(() => {
      "agent" !== v2 || AT(L2) || ((0, f.Q)(Error("Onboarding agent step without an onboarding prompt role"), { action: "onboardingAgentStep" }), AB2());
    }, [AB2, L2, v2]);
    let Aw2 = (0, h.useCallback)(async () => {
      try {
        await AI2(), await E2?.(), AA2();
      } catch (A11) {
        (0, f.Q)(A11 instanceof Error ? A11 : Error(String(A11)), { action: "markOnboardingComplete" }), AA2();
      }
    }, [AA2, AI2, E2]), AQ2 = (0, h.useCallback)((A11) => {
      if (!j2?.id) return;
      if (!A11) {
        Ap2 && !M2 && Aw2().catch(() => {
        });
        return;
      }
      let e2 = A11?.slice(0, 50);
      Ar2({ variables: { input: { id: j2?.id, referrer: e2 } } }).then(() => {
        o2?.track(_.o.USER_INFO_REFERRER_SUBMITTED, { finalReferrer: e2 }), Ap2 && !M2 && Aw2().catch(() => {
        });
      });
    }, [Ar2, j2?.id, o2, Ap2, M2, Aw2]);
    (0, h.useEffect)(() => {
      setTimeout(() => {
        document.activeElement instanceof HTMLElement && document.activeElement?.blur();
      }, 1);
    }, [v2]);
    let AO2 = (A11 = {}) => {
      if (AC2.current) return;
      let { jobFunctionCategory: e2, educationCategory: i2, jobFunction: t2 } = { jobFunctionCategory: D2, educationCategory: P2, jobFunction: L2, ...A11 }, a2 = "student" !== ("education" === e2 ? i2 : e2) && !R2;
      ({ jobFunctionCategory: () => {
        "education" === e2 ? U2("educationCategory") : (() => {
          if (null !== V2) return V2;
          let A12 = I.h.hasInitialized && I.h.get("userInfoModalReorder");
          return H2(A12), A12;
        })() ? U2(a2 ? "orgSize" : "referrer") : U2("jobFunction");
      }, educationCategory: () => U2("jobFunction"), jobFunction: () => {
        M2 ? Aa2(t2) ? U2("agent") : AB2() : U2(a2 ? "orgSize" : "referrer");
      }, orgSize: () => U2("referrer"), referrer: () => {
        Ah2 ? U2("emailOptin") : M2 && U2("jobFunction");
      } })[v2]?.();
    }, AS2 = (A11 = {}) => {
      let { jobFunctionCategory: e2, educationCategory: i2 } = { jobFunctionCategory: D2, educationCategory: P2, ...A11 }, t2 = "education" === e2 ? i2 : e2, a2 = "student" !== t2 && !R2;
      ({ agent: () => U2("jobFunction"), emailOptin: () => U2("referrer"), educationCategory: () => U2("jobFunctionCategory"), jobFunction: () => {
        M2 ? U2(Ah2 ? "emailOptin" : "referrer") : "educator" === t2 || "student" === t2 ? U2("educationCategory") : U2("jobFunctionCategory");
      }, orgSize: () => {
        M2 ? U2("jobFunctionCategory") : U2("jobFunction");
      }, referrer: () => {
        M2 ? U2(a2 ? "orgSize" : "jobFunctionCategory") : a2 ? U2("orgSize") : U2("jobFunction");
      } })[v2]?.();
    }, AR2 = (0, h.useCallback)((A11) => {
      let e2 = !A11;
      As2({ variables: { patch: (0, J.R)({ set: { unsubscribeAnnouncementEmails: e2, unsubscribeOnboardingEmails: e2, ...!M2 ? { onboardingComplete: true } : {} } }) } }).then(() => (o2?.track(_.o.USER_INFO_EMAIL_OPTIN_SUBMITTED, { optIn: A11, ...S2?.id ? { workspaceId: S2.id } : {} }), M2) ? void U2("jobFunction") : E2?.().then(() => {
        AA2();
      })).catch(() => {
        M2 ? U2("jobFunction") : AA2();
      });
    }, [o2, E2, As2, AA2, M2, S2?.id]);
    return (0, e.jsxs)(r.f, { display: "flex", flexDirection: "column", alignItems: "center", h: { base: "100dvh", md: "90vh" }, maxW: { base: "100vw", md: "90vw" }, bg: "blue.50", rounded: { base: "none", md: "3xl" }, children: ["jobFunctionCategory" === v2 && (0, e.jsx)(AZ, { heading: (0, e.jsx)(b.O, { id: "XBbglj", values: { GAMMA_PROPER_NOUN: B.Wk } }), subheading: (0, e.jsx)(b.O, { id: "oAiaKW" }), footer: (0, e.jsx)(Aq, { onNextClick: AO2, isNextLoading: Ao2, nextButtonState: D2 ? "enabled" : "hidden" }), children: (0, e.jsx)(AJ, { options: A1, selectedOption: D2, onOptionClick: (A11) => {
      y2(A11), "education" !== A11 && F2(null), AO2({ jobFunctionCategory: A11 });
    } }) }), "educationCategory" === v2 && (0, e.jsx)(AZ, { heading: (0, e.jsx)(b.O, { id: "B7F0wA" }), footer: (0, e.jsx)(Aq, { onNextClick: AO2, onPreviousClick: AS2, isNextLoading: Ao2, nextButtonState: An2 ? "enabled" : "hidden" }), children: (0, e.jsx)(AJ, { options: [{ label: (0, e.jsx)(b.O, { id: "HKNijP" }), image: Aj, value: "educator" }, { label: (0, e.jsx)(b.O, { id: "a0qEkS" }), image: Ak, value: "student" }], selectedOption: P2, onOptionClick: (A11) => {
      F2(A11), AO2({ educationCategory: A11 });
    } }) }), "jobFunction" === v2 && (0, e.jsx)(AZ, { heading: "student" === An2 ? (0, e.jsx)(b.O, { id: "LAJAHU" }) : "educator" === An2 ? (0, e.jsx)(b.O, { id: "B7F0wA" }) : (0, e.jsx)(b.O, { id: "B-ClFT" }), footer: (0, e.jsx)(Aq, { onNextClick: AO2, isNextLoading: Ao2, nextButtonState: L2 ? "enabled" : "hidden", onPreviousClick: AS2, isLastStep: M2 && !Aa2(L2) }), children: (0, e.jsx)(AJ, { options: Al2, selectedOption: L2, onOptionClick: (A11) => {
      AC2.current || (Z2(A11), Am2(A11), AO2({ jobFunction: A11 }));
    } }) }), "orgSize" === v2 && (0, e.jsx)(AZ, { heading: (0, e.jsx)(b.O, { id: "EWEiQV" }), footer: (0, e.jsx)(Aq, { onNextClick: AO2, isNextLoading: Ao2, onPreviousClick: AS2, nextButtonState: Y2 ? "enabled" : "hidden" }), children: (0, e.jsx)(AJ, { options: A8, selectedOption: Y2, onOptionClick: (A11) => {
      $2(A11), Af2(A11), AO2({ orgSize: A11 });
    } }) }), "referrer" === v2 && (0, e.jsx)(AZ, { heading: (0, e.jsx)(b.O, { id: "bxuHg8" }), footer: (0, e.jsx)(Aq, { onNextClick: () => {
      "other" === Ac2 ? AQ2(Au2 || "other") : AQ2(Ac2), AO2();
    }, isNextLoading: Ao2, onPreviousClick: AS2, nextButtonState: Au2 ? "enabled" : "hidden", isLastStep: Ap2 && !M2 }), children: (0, e.jsxs)(s.f, { alignItems: "center", spacing: { base: 2, md: 6 }, children: [(0, e.jsx)("div", { children: (0, e.jsx)(AJ, { options: A2, selectedOption: Ac2, onOptionClick: (A11) => {
      Ag2(A11), "other" !== A11 && (AQ2(A11), AO2({ referrer: A11 }));
    } }) }), "other" === Ac2 && (0, e.jsx)(c.f, { "data-referrer-textarea": true, value: Au2, onChange: (A11) => Ab2(A11.target.value), autoFocus: true, maxLength: 50, width: { base: "100%", md: "80%", xl: "857px" }, borderColor: "blue.200", sx: { boxShadow: "0px 2px 9px rgba(200, 220, 245, 0.60), 1px 2px 1px rgba(220, 235, 253, 0.11)" }, placeholder: p.X._({ id: "gys_rB" }) })] }) }), "emailOptin" === v2 && (0, e.jsx)(AZ, { footer: (0, e.jsx)(Aq, { onPreviousClick: O2 ? void 0 : AS2 }), children: (0, e.jsxs)(s.f, { direction: { base: "column", md: "row" }, spacing: 10, alignItems: "center", children: [(0, e.jsx)(n.f, { src: AE.src, w: { base: 434, md: 300, lg: 400, xl: 434 }, rounded: "2xl" }), (0, e.jsxs)(s.f, { spacing: 6, alignItems: { base: "center", md: "start" }, justifyContent: "center", children: [(0, e.jsx)(a.f, { textAlign: "center", as: "h2", size: { base: "lg", sm: "xl", lg: "2xl" }, children: (0, e.jsx)(b.O, { id: "N8KFFr" }) }), (0, e.jsxs)(s.f, { spacing: 4, textAlign: { base: "center", md: "start" }, children: [(0, e.jsxs)(s.f, { spacing: 1, children: [(0, e.jsx)(d.f, { fontSize: "lg", children: (0, e.jsx)(b.O, { id: "3kjPC7", values: { GAMMA_PROPER_NOUN: B.Wk } }) }), (0, e.jsx)(d.f, { fontSize: "lg", children: (0, e.jsx)(b.O, { id: "To9dQz" }) })] }), (0, e.jsx)(d.f, { fontSize: "sm", children: (0, e.jsx)(b.O, { id: "_PFBVQ" }) })] }), (0, e.jsxs)(t.f, { children: [(0, e.jsx)(i.f, { px: 8, variant: "ghost", onClick: () => AR2(false), children: (0, e.jsx)(b.O, { id: "PBxg_E" }) }), (0, e.jsx)(i.f, { px: 8, variant: "solid", onClick: () => AR2(true), children: (0, e.jsx)(b.O, { id: "6O1SHN" }) })] })] })] }) }), "agent" === v2 && AT(L2) && (0, e.jsx)(A0, { jobFunction: L2, workspaceId: S2?.id, onComplete: AB2, onBack: AS2 })] });
  }, A9 = (0, h.memo)(({ onClose: A10, redirectToBestNewUserLandingSpot: i2 = false, offerAppStep: t2 = false }) => {
    let { onClose: a2, onOpen: n2, isOpen: r2 } = (0, g.f)(), s2 = () => {
      A10?.(), a2();
    }, { user: d2, isUserLoading: c2 } = (0, W.G)(), b2 = (0, z.f)(d2), p2 = (0, u.f)({ base: false, md: true }), x2 = (0, u.f)({ base: "full", md: "lg" }), { isUpsellModalOpen: m2, isProductLoading: f2 } = (0, T.l)(), I2 = !!(d2 && !c2 && !f2 && !b2 && !m2), C2 = (({ isOffered: A11, isSurveyDue: e2 }) => {
      let { canPrompt: i3, os: t3, track: a3, trackWouldShow: n3, preview: l2 } = (0, F.d)(), r3 = (0, M.Q)(), [o2, s3] = (0, h.useState)(false), d3 = "onboarding-dark" === l2, c3 = "onboarding" === l2 || d3, g2 = A11 && i3 && !l2, u2 = (0, F.I)("mobileWebToAppTest", L, e2 && r3 && g2, n3, { giveUpAfterMs: 5e3 }), b3 = A11 ? o2 ? "done" : r3 ? c3 ? "open" : g2 ? "pending" === u2.status ? "deciding" : "ready" === u2.status && "treatment" === u2.arm ? "open" : "skipped" : "skipped" : "deciding" : "skipped", p3 = "open" === b3 && !c3;
      (0, h.useEffect)(() => {
        p3 && a3("viewed", L);
      }, [p3, a3]);
      let x3 = (0, h.useCallback)((A12) => {
        c3 || a3(A12, L), s3(true);
      }, [c3, a3]), m3 = (0, h.useCallback)(() => x3("dismissed"), [x3]), f3 = (0, h.useCallback)(() => {
        x3("clicked"), window.location.href = (0, P.U)(t3, L);
      }, [x3, t3]);
      return { status: b3, os: t3, isForcedDark: d3, stayOnWeb: m3, openApp: f3 };
    })({ isOffered: t2, isSurveyDue: I2 });
    (({ appStepStatus: A11, isSurveyDue: e2, openSurvey: i3 }) => {
      let t3 = "deciding" === A11 || "open" === A11, a3 = 1e3 * ("done" !== A11);
      (0, h.useEffect)(() => {
        e2 && !t3 && setTimeout(i3, a3);
      }, [e2, t3, a3, i3]);
    })({ appStepStatus: C2.status, isSurveyDue: I2, openSurvey: n2 }), (0, N.U)((A11) => {
      r2 && A11.track(_.o.USER_INFO_MODAL_OPENED);
    }, [r2]);
    let B2 = t2 && (0, e.jsx)(V, { step: C2 });
    return !r2 || m2 ? (0, e.jsx)(e.Fragment, { children: B2 }) : (0, e.jsxs)(e.Fragment, { children: [B2, (0, e.jsxs)(l.n, { isOpen: r2, "data-id": "user-info-modal", isCentered: p2, onClose: s2, autoFocus: false, closeOnEsc: false, closeOnOverlayClick: false, size: x2, children: [(0, e.jsx)(o.f, { backdropFilter: { base: void 0, md: "blur(32px)" } }), (0, e.jsx)(A7, { onClose: s2, redirectToBestNewUserLandingSpot: i2 })] })] });
  });
  A9.displayName = "UserInfoModal", A.s(["f", 0, A9], 379601);
}]);
