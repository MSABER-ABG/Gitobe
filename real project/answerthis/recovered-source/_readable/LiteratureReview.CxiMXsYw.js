import { j as e, A as t } from "./index.B4KJdnIm.js";
import { r as l, n as g, A as x } from "./utils.B3KshGJL.js";
const v = ({ onSelectPrompt: c }) => {
  const [s, i] = l.useState(""), [a, d] = l.useState(""), o = { findRelevantStudies: "Find relevant studies on", literatureReview: "Write a literature review on", quantitativeAnalysis: "Perform a quantitative analysis on", suggestQuestions: "Suggest research questions for", askFromPDFs: "Ask questions from PDFs related to", customSearch: "Custom search", researchGap: "Identify gaps in literature related to", researchOutline: "Generate a research outline on", researchProposal: "Generate a research proposal on", researchTopic: "Generate research topics on" }, u = (r) => {
    i(r);
  }, p = (r) => {
    d(r);
  }, n = () => {
    if (!s) {
      t.error("Please select a prompt first");
      return;
    }
    if (!a.trim()) {
      t.error("Please enter a research area");
      return;
    }
    const r = `${o[s]} ${a}`;
    c(r), t.success("Prompt generated successfully!");
  }, m = (r) => {
    r.key === "Enter" && n();
  };
  return e.jsxs("div", { className: "w-full", children: [e.jsx("div", { className: "w-full h-px bg-gray-200 mt-6 mb-6" }), e.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: [e.jsxs("div", { className: "space-y-2", children: [e.jsx("h3", { className: "text-sm font-semibold text-gray-900", children: "Prompt Helper" }), e.jsxs("div", { className: "relative", children: [e.jsxs("select", { value: s, onChange: (r) => u(r.target.value), className: "w-full px-3 py-2.5 pr-10 border border-gray-300 rounded-lg appearance-none focus:outline-none focus:ring-2 focus:ring-brandMaroon focus:border-brandMaroon bg-white text-gray-900 text-sm cursor-pointer", children: [e.jsx("option", { value: "", className: "text-gray-500", children: "Select a prompt" }), Object.entries(o).map(([r, h]) => e.jsx("option", { value: r, className: "text-gray-900", children: h }, r))] }), e.jsx(g, { className: "absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" })] })] }), e.jsxs("div", { className: "space-y-2", children: [e.jsx("h3", { className: "text-sm font-semibold text-gray-900", children: "Research Area" }), e.jsxs("div", { className: "relative", children: [e.jsx("input", { type: "text", placeholder: "Type your research area", value: a, onChange: (r) => p(r.target.value), onKeyPress: m, className: "w-full px-3 py-2.5 pr-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brandMaroon focus:border-brandMaroon bg-white text-gray-900 text-sm placeholder-gray-500" }), e.jsx("button", { onClick: n, className: "absolute right-3 top-1/2 transform -translate-y-1/2 p-1 text-gray-400 hover:text-brandMaroon transition-colors duration-200", title: "Generate prompt", children: e.jsx(x, { size: 18 }) })] })] })] })] });
};
export { v as P };
