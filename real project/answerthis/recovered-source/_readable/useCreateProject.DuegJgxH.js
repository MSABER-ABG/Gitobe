import { r as p } from "./utils.B3KshGJL.js";
import { aA as d, ar as g, A as o, gV as P, b3 as y } from "./index.B4KJdnIm.js";
import { a as h } from "./CreateProjectPopup.pDt9cf7k.js";
const w = () => ({ title: "", domain: "", projectId: "", otherDomain: "" });
function A({ onCreated: u, showValidationErrors: a, failureMessage: l }) {
  const { refreshProjects: m } = d(), { activeWorkspace: s } = g(), [r, c] = p.useState(null), [j, n] = p.useState(false), f = () => c(w()), i = () => c(null);
  return { form: r, creating: j, open: f, close: i, change: (t) => c((e) => ({ ...e, [t.target.name]: t.target.value })), submit: async (t) => {
    if (t.preventDefault(), !!r) {
      if (a && !r.title.trim()) return void o.error("Please enter a project title");
      if (!s?.id) {
        a && o.error("Please select a workspace first");
        return;
      }
      n(true);
      try {
        const e = await P(r.title.trim(), h(r), s.id);
        if (!e.project) throw new Error("Project creation returned no project");
        y("project_created", { projectId: e.project.id, name: e.project.project_name }), o.success("Project created successfully!"), await m(), u(e.project.id), i();
      } catch (e) {
        console.error("Error creating project:", e), o.error(l(e));
      } finally {
        n(false);
      }
    }
  } };
}
export { A as u };
