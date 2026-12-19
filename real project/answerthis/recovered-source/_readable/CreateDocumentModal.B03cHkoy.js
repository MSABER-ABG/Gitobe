import { j as e, D as g, e as y, f as C, g as D, I as N, B as m, A as c, a9 as v, hg as E, dW as T } from "./index.B4KJdnIm.js";
import { r as d } from "./utils.B3KshGJL.js";
import { a as b } from "./onboardingSession.BvFeQ556.js";
import { e as w } from "./SearchableProjectList.JuYwrw7e.js";
import { u as P, a as S } from "./useProjectTree.BauNg0-I.js";
function B({ isOpen: u, onClose: a, projectId: r, onDocumentCreated: x }) {
  const [n, i] = d.useState(""), [s, o] = d.useState(false), { data: p = [] } = P(), l = r ? S(p, r)?.project_name ?? "this project" : null, h = async () => {
    if (!n.trim()) {
      c.error("Please enter a document title");
      return;
    }
    try {
      o(true);
      const t = await w(n.trim(), "", r);
      x(t), v("document_created"), c.success("Document created successfully"), i(""), a();
    } catch (t) {
      if (E(t) && a(), T(t)) return;
      const f = b.isAxiosError(t) && t.response?.data?.message ? String(t.response.data.message) : "Failed to create document";
      c.error(f);
    } finally {
      o(false);
    }
  }, j = () => {
    i(""), a();
  };
  return e.jsx(g, { open: u, onOpenChange: a, children: e.jsxs(y, { className: "sm:max-w-md", children: [e.jsx(C, { children: e.jsx(D, { children: "Create New Document" }) }), e.jsxs("div", { className: "space-y-4 py-4", children: [e.jsxs("div", { className: "space-y-2", children: [e.jsx("label", { htmlFor: "title", className: "text-sm font-medium", children: "Document Title" }), e.jsx(N, { id: "title", placeholder: "Enter document title", value: n, onChange: (t) => i(t.target.value), disabled: s }), e.jsx("p", { className: "text-xs text-[var(--text-tertiary)]", children: l ? e.jsxs(e.Fragment, { children: ["Saved in", " ", e.jsx("span", { className: "font-medium text-[var(--text-primary)]", children: l })] }) : "Not in a project. Only you can see it." })] }), e.jsxs("div", { className: "flex justify-end space-x-2", children: [e.jsx(m, { variant: "outline", onClick: j, disabled: s, children: "Cancel" }), e.jsx(m, { onClick: h, disabled: s, children: s ? "Creating..." : "Create Document" })] })] })] }) });
}
export { B as C };
