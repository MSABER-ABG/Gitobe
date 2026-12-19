import { r as p } from "./utils.B3KshGJL.js";
import { b2 as f } from "./index.B4KJdnIm.js";
const u = { library_dropzone: { url: "/onboarding/sample-paper.pdf", name: "Lo et al 2014 - Nocturnal sleep and daytime napping.pdf", type: "application/pdf" }, import_dropzone: { url: "/onboarding/sample-draft.docx", name: "Sample draft - sleep and memory.docx", type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" } }, w = "Couldn't load the sample file. Choose your own instead.";
async function m(r) {
  const e = u[r];
  if (!e) throw new Error(`No sample file for ${r}`);
  const t = await fetch(e.url);
  if (!t.ok) throw new Error(`Sample file ${e.url} returned ${t.status}`);
  return new File([await t.blob()], e.name, { type: e.type });
}
function E(r, e, t, s) {
  const o = p.useRef({ ready: e, onFile: t, onError: s });
  o.current = { ready: e, onFile: t, onError: s }, p.useEffect(() => {
    let n = false, a = true;
    const i = f("sample_file_picked", (c) => {
      c.box !== r || n || !o.current.ready() || (n = true, m(r).then((l) => {
        a && o.current.ready() && o.current.onFile(l);
      }).catch((l) => {
        console.error("Error loading the sample file:", l), a && o.current.onError();
      }).finally(() => {
        n = false;
      }));
    });
    return () => {
      a = false, i();
    };
  }, [r]);
}
export { w as S, E as u };
