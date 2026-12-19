const e = {}, t = /* @__PURE__ */ new Set(["Module", "__esModule", "default", "_export_sfc"]);
let n = { "./BeaconQueue": () => a("./rsa-plugins-remote-BeaconQueue.min.js").then((e2) => Object.keys(e2).every((e3) => t.has(e3)) ? () => e2.default : () => e2), "./CustomConsentManager": () => a("./rsa-plugins-remote-CustomConsentManager.min.js").then((e2) => Object.keys(e2).every((e3) => t.has(e3)) ? () => e2.default : () => e2), "./DeviceModeDestinations": () => a("./rsa-plugins-remote-DeviceModeDestinations.min.js").then((e2) => Object.keys(e2).every((e3) => t.has(e3)) ? () => e2.default : () => e2), "./DeviceModeTransformation": () => a("./rsa-plugins-remote-DeviceModeTransformation.min.js").then((e2) => Object.keys(e2).every((e3) => t.has(e3)) ? () => e2.default : () => e2), "./ExternalAnonymousId": () => a("./rsa-plugins-remote-ExternalAnonymousId.min.js").then((e2) => Object.keys(e2).every((e3) => t.has(e3)) ? () => e2.default : () => e2), "./GoogleLinker": () => a("./rsa-plugins-remote-GoogleLinker.min.js").then((e2) => Object.keys(e2).every((e3) => t.has(e3)) ? () => e2.default : () => e2), "./IubendaConsentManager": () => a("./rsa-plugins-remote-IubendaConsentManager.min.js").then((e2) => Object.keys(e2).every((e3) => t.has(e3)) ? () => e2.default : () => e2), "./KetchConsentManager": () => a("./rsa-plugins-remote-KetchConsentManager.min.js").then((e2) => Object.keys(e2).every((e3) => t.has(e3)) ? () => e2.default : () => e2), "./NativeDestinationQueue": () => a("./rsa-plugins-remote-NativeDestinationQueue.min.js").then((e2) => Object.keys(e2).every((e3) => t.has(e3)) ? () => e2.default : () => e2), "./OneTrustConsentManager": () => a("./rsa-plugins-remote-OneTrustConsentManager.min.js").then((e2) => Object.keys(e2).every((e3) => t.has(e3)) ? () => e2.default : () => e2), "./StorageEncryption": () => a("./rsa-plugins-remote-StorageEncryption.min.js").then((e2) => Object.keys(e2).every((e3) => t.has(e3)) ? () => e2.default : () => e2), "./StorageEncryptionLegacy": () => a("./rsa-plugins-remote-StorageEncryptionLegacy.min.js").then((e2) => Object.keys(e2).every((e3) => t.has(e3)) ? () => e2.default : () => e2), "./StorageMigrator": () => a("./rsa-plugins-remote-StorageMigrator.min.js").then((e2) => Object.keys(e2).every((e3) => t.has(e3)) ? () => e2.default : () => e2), "./XhrQueue": () => a("./rsa-plugins-remote-XhrQueue.min.js").then((e2) => Object.keys(e2).every((e3) => t.has(e3)) ? () => e2.default : () => e2) };
async function a(t2) {
  return e[t2] || (e[t2] = import(t2)), e[t2];
}
const o = (e2) => {
  if (!n[e2]) throw new Error("Can not find remote module " + e2);
  return n[e2]();
}, r = (e2) => {
  globalThis.__federation_shared__ = globalThis.__federation_shared__ || {}, Object.entries(e2).forEach(([e3, t2]) => {
    for (const [n2, a2] of Object.entries(t2)) {
      const t3 = a2.scope || "default";
      globalThis.__federation_shared__[t3] = globalThis.__federation_shared__[t3] || {};
      const o2 = globalThis.__federation_shared__[t3];
      (o2[e3] = o2[e3] || {})[n2] = a2;
    }
  });
};
export { o as get, r as init };
