import { gW as ye, gX as Ye, b_ as Bn, gY as Kn, a as Vn, ca as zn, ar as Qn, m as Xn, u as Zn, aB as er, aC as tr, A as ge, cJ as Je, gZ as nr, b2 as q, j as sn } from "./index.B4KJdnIm.js";
import { r as a } from "./utils.B3KshGJL.js";
import { u as rr } from "./MaxOnboardingContext.Dtrw3FRA.js";
import { u as or } from "./useIsMobile.DBACiKZV.js";
import { S as sr, U as ar } from "./upgrade.CEBFf6io.js";
import { f as an, s as ir, r as cn, a as cr, b as dr } from "./onboardingApi.BzZXV_4N.js";
const O = (e) => `[data-onboarding="${e}"]`, En = (e) => {
  const n = e.getBoundingClientRect();
  return n.width > 0 || n.height > 0;
}, N = (e, n = false, r = false) => {
  const i = Array.from(document.querySelectorAll(e)).filter((g) => En(g) && !g.closest("[inert]")), u = r ? i.filter(Ln) : [], c = u.length ? u : i;
  return (n ? c[c.length - 1] : c[0]) ?? null;
}, C = (e) => N(O(e));
function Ln(e) {
  const n = e.getBoundingClientRect();
  let r = 0, i = window.innerHeight;
  for (let u = e.parentElement; u; u = u.parentElement) {
    if (!/auto|scroll|hidden/.test(getComputedStyle(u).overflowY)) continue;
    const c = u.getBoundingClientRect();
    r = Math.max(r, c.top), i = Math.min(i, c.bottom);
  }
  return n.bottom > r && n.top < i;
}
const dt = "/ask-answerthis?tab=library&view=papers", dn = "/documents", un = "/slr/new", Re = (e) => e.answer, yt = (e) => e.seen.question_sent ? void 0 : e.answer, mt = '[data-onboarding-turn="latest"][data-onboarding-settled]', ur = '[data-onboarding-turn="latest"]:not([data-onboarding-settled])', V = (e) => () => !!C(e), gt = (e, n = "") => !!e.home && Xe(n, e.home) && !!document.querySelector(mt), ut = (e, n = "it's") => e.replay ? "" : ` This ticks off by itself when ${n} ready.`, lr = () => C("documents_list")?.dataset.onboardingDoc, ln = (e) => {
  const n = e.seen.question_sent, r = typeof n == "object" ? n?.skill : void 0;
  return r && r !== "research-answer" && r !== "create-skill" && r !== "my-skill" ? `Your ${sr[r].label.toLowerCase()}` : void 0;
}, te = (e) => `[data-onboarding-turn="latest"] ${O(e)}`, lt = (e) => () => !!document.querySelector('[data-onboarding-turn="latest"][data-onboarding-settled]') && !N(te(e)), Ke = (e) => () => {
  const n = C(e);
  return !!n && !n.matches(':disabled, [aria-disabled="true"]');
}, fn = () => {
  const e = C("followup_composer")?.querySelector('textarea, [contenteditable="true"]');
  return !!(e instanceof HTMLTextAreaElement ? e.value : e?.textContent)?.replace(/\u200B/g, "").trim();
}, Ee = ({ can: e }) => e("slr"), Cn = (e) => e.seen.project_created, pn = (e) => `${O("save_project_row")}[data-onboarding-project="${Cn(e)?.projectId}"]`, fr = () => {
  const e = ["source_save", "answer_save"].map((i) => `${O(i)}:not(:disabled):not([aria-disabled="true"])`).join(", "), n = N(e, false, true);
  if (n && Ln(n)) return e;
  const r = C("sources_tab");
  return r && !r.closest("[data-mobile-canvas-footer]") && Number(r.dataset.onboardingSourceCount) > 0 && r.getAttribute("aria-pressed") !== "true" ? O("sources_tab") : e;
}, ft = '[data-mobile-workspace-sheet]:has([role="tab"][aria-selected="true"][aria-controls$="-documents"])', hn = '[data-onboarding-turn="latest"] button[data-file-version$=".md"]', wn = (e, n = false) => {
  if (e.phone) {
    if (N(ft)) {
      const r = `${ft} ${O("edit_in_writer")}`;
      return n && N(r) ? r : ft;
    }
    return N(hn) ? hn : void 0;
  }
}, Ve = "The save menu closed. Press Save again.", gn = "The Add to Library dialog closed. Press Add papers again.", _n = "The Create dialog closed. Press the project chip again.", pr = "The share dialog closed. Press Share again.", On = '.workspace-right-panel[data-state="open"]', kn = `${On} ${O("doc_agent")}`, Rn = () => !document.querySelector(O("doc_agent_working")) && !C("doc_agent_change"), hr = 1500;
let _e = null;
const wr = (e, n = "") => {
  const r = Date.now();
  return !Xe(n, e.home) || !document.querySelector(O("doc_agent")) || !Rn() ? (_e = null, false) : ((!_e || r - _e.polled > 1e3) && (_e = { since: r, polled: r }), _e.polled = r, r - _e.since >= hr);
}, yn = `${O("doc_text")} .ProseMirror > p`, gr = [80, 40], _r = () => {
  const e = Array.from(document.querySelectorAll(yn)), n = (r) => (r.textContent ?? "").trim().length;
  for (const r of gr) {
    const i = e.findIndex((u) => n(u) >= r);
    if (i >= 0) return `${yn}:nth-of-type(${i + 1})`;
  }
  return O("doc_text");
}, kr = "That file couldn't be imported. Choose another.", yr = "Those files couldn't be uploaded. Choose others.", mr = "That answer didn't finish. Ask again.", br = "That review didn't finish. Ask again.", vr = "That follow-up didn't finish. Send it again.", Sr = ["How does sleep deprivation affect working memory in adults?", "What interventions reduce hospital readmissions for heart failure patients?", "How do microplastics affect freshwater ecosystems?", "Does remote work change employee productivity, and under what conditions?", "How effective are carbon taxes at reducing emissions?", "What drives vaccine hesitancy in low- and middle-income countries?"], Ir = ["Write a literature review on sleep and memory in adults, with tables and figures.", "Write a literature review on microplastics in freshwater ecosystems, with tables and figures.", "Write a literature review on remote work and employee productivity, with tables and figures."], xr = ["Summarise the main findings of this paper.", "What methods does this paper use?", "What are the limitations of this paper?"], Pr = ["Summarise this answer in two sentences.", "What are the main limitations of this evidence?", "Which of these sources is the strongest, and why?"], Er = ["Tighten the introduction", "Make the conclusion shorter and clearer", "Rewrite the first paragraph in a more formal tone"], bt = { ifMissing: "wait", lateUntil: () => !!document.querySelector('[data-onboarding-turn="latest"][data-onboarding-settled]'), working: "Finishing your answer\u2026", missingBody: "No Save control is available here. Open an answer with papers to save, then try again." }, Lr = [{ kind: "do", desktopOnly: true, ifLeft: "return", anchor: "source_save", ...bt, heading: "Save a paper", body: "Press **Save** on a paper you want to keep.", until: V("save_project_list"), doneNote: "Save menu open" }, { kind: "do", desktopOnly: true, ifMissing: "explain", ifLeft: "return", anchor: "save_project_list", heading: "Pick a project", body: "Choose the project it goes in.", until: Ke("save_confirm"), backIfGone: true, backNote: Ve, doneNote: "Project picked" }, { kind: "do", desktopOnly: true, ifMissing: "explain", ifLeft: "return", anchor: "save_confirm", heading: "Confirm the save", body: "Press **Save paper**.", waitFor: "sources_saved_from_answer", backIfGone: true, backNote: Ve, doneNote: "Paper saved" }], Cr = { kind: "do", ifMissing: "wait", ifLeft: "return", onRunPage: true, route: yt, lateUntil: () => !!document.querySelector(mt), working: "Finishing your answer\u2026", missingBody: "This answer has no citations to check.", anchor: () => te("citation"), heading: "Check any claim", body: "Click a number to see the passage it came from.", donePress: true, until: () => !!N('[data-mobile-source-detail="true"]'), doneNote: "Passage opened", afterTick: true }, ae = [{ id: "ask_question", title: "Ask a question and get a cited answer", short: "Ask a question", skipNeeds: "an answer", subtitle: "Ask in plain words, then see every source and the filters that narrow them.", steps: [{ kind: "show", ifMissing: "explain", ifLeft: "return", anchor: "home_skills", route: ye, heading: "Choose a research task", body: "Skills run bigger jobs: a **Literature review**, **Research gaps**, **Systematic review** and more. Here we will ask a plain question; try them after this tour." }, { kind: "show", ifMissing: "skip", ifLeft: "return", anchor: "composer_settings", skipIf: () => !!C("composer") && !C("composer_settings"), heading: "Choose where it looks", body: "**Settings** picks the sources and filters, such as years or minimum citations, and can search your own Library too. The defaults are a good start." }, { kind: "do", ifMissing: "explain", ifLeft: "return", anchor: "composer_box", route: ye, heading: "Ask like you would ask a colleague", body: "Type your question in full sentences, or use an example, then press Enter.", waitFor: "question_sent", example: { box: "composer", texts: Sr }, doneNote: "Question sent" }, { kind: "show", ifMissing: "wait", ifLeft: "return", anchor: "agent_activity", route: yt, newest: true, until: lt("agent_activity"), desktopOnly: true, heading: "See how it worked", body: "It searches for papers, then writes the answer with numbered citations. Each search shows up here as it runs." }, { kind: "show", ifMissing: "skip", ifLeft: "return", anchor: "answer_pause", desktopOnly: true, heading: "Pause and steer", body: "While it writes, you can **Pause**, add a note in the box, then **Continue**.", skipIf: () => !C("answer_pause"), until: () => !C("answer_pause") }, { kind: "end", ifMissing: "wait", ifLeft: "return", onRunPage: true, anchor: () => te("agent_activity"), heading: (e) => `${ln(e) ?? "Your answer"} is on its way`, body: (e) => (ln(e) ? "It can take a few minutes longer than a plain answer." : "It takes 1 to 3 minutes.") + ut(e), working: "Writing your answer\u2026", until: gt }, Cr], done: { heading: "You asked your first question", tick: { event: "question_sent", action: "Ask a question" }, recap: [{ event: "question_sent", text: "Asked your question" }] } }, { id: "follow_up", title: "Ask a follow-up", short: "Follow-up", skipNeeds: "a finished answer", subtitle: "Dig deeper in the same thread without starting over.", needsAnswer: true, steps: [{ kind: "do", ifMissing: "skip", ifLeft: "return", anchor: "followup_suggestions", route: Re, heading: "Keep going in the same thread", body: "A follow-up uses this answer's sources plus any new ones. Tap one of these to draft it, or write your own.", alternative: "Write my own", until: (e) => !!e.target && fn(), doneNote: () => fn() ? "Follow-up drafted" : "" }, { kind: "do", ifMissing: "explain", ifLeft: "return", anchor: "followup_composer", route: Re, heading: "Send your follow-up", body: "Write your follow-up, or use an example, and press send.", example: { box: "followup_composer", texts: Pr }, waitFor: "follow_up_sent", doneNote: "Follow-up sent" }, { kind: "show", ifMissing: "wait", ifLeft: "return", onRunPage: true, anchor: () => te("export_answer"), until: lt("export_answer"), working: "Working on your follow-up\u2026", clicks: "stays", heading: "Take it with you", body: "Download the answer with its citations as PDF, DOCX, LaTeX or Markdown, or the references for EndNote." }, { kind: "show", ifMissing: "wait", ifLeft: "return", onRunPage: true, anchor: () => te("edit_in_writer"), until: lt("edit_in_writer"), working: "Working on your follow-up\u2026", heading: "Turn it into a document", body: "Open the answer in AI Writer to rewrite, restructure and add to it. Its citations come with it." }, { kind: "end", ifMissing: "wait", ifLeft: "return", onRunPage: true, anchor: () => te("agent_activity"), until: gt, heading: "Your follow-up is on its way", body: (e) => ut(e).trim() || "It will be ready here soon.", working: "Working on your follow-up\u2026" }], done: { heading: "Follow-up sent", tick: { event: "follow_up_sent", action: "Send a follow-up" }, recap: [{ event: "follow_up_sent", text: "Sent a follow-up" }] } }, { id: "save_sources", title: "Save sources to your library", short: "Save sources", skipNeeds: "an answer with sources", subtitle: "Keep the papers from an answer so you can build on them later.", needsAnswer: true, phoneFinish: { heading: "Found your sources and Library" }, steps: [{ kind: "do", ifMissing: "explain", ifLeft: "return", anchor: "sources_tab", route: Re, heading: "Every source it used", body: "**Sources** lists each paper behind this answer, with its authors, year and journal. Press it.", donePress: true, doneNote: "Sources open" }, { kind: "do", ifLeft: "return", anchor: "source_row", ...bt, desktopOnly: true, heading: "Open a source", body: "Click a paper to see its abstract, citation count and the passage a claim came from. Close it when you have looked.", donePress: true, doneNote: "Source opened" }, ...Lr, { kind: "do", ifMissing: "explain", ifLeft: "return", anchor: "nav-library", open: "phone_menu", heading: "Find it again in Library", body: "Saved papers live in **Library**, in the project you picked. Press it to see yours.", donePress: true, doneNote: "Library opened" }], done: { heading: "Sources saved", tick: { event: "sources_saved_from_answer", action: "Save a paper" }, recap: [{ event: "sources_saved_from_answer", text: "Saved a paper" }] } }, { id: "upload_pdfs", title: "Upload your own PDFs", short: "Upload PDFs", skipNeeds: "a PDF in your Library", subtitle: "Add papers you already have and ask questions across them.", steps: [{ kind: "show", ifMissing: "explain", ifLeft: "return", anchor: "library_search", route: dt, heading: "Find any paper", body: "Search your Library by title, author or keyword, across everything you uploaded or saved." }, { kind: "do", ifMissing: "explain", ifLeft: "return", anchor: "library_upload", route: dt, heading: "Add your own PDFs", body: (e) => e.phone ? "Your questions can draw on papers you already have. Press the ringed **+** button to add papers." : "Your questions can draw on papers you already have. Press **Add papers**.", until: V("library_destination"), doneNote: "Add to Library open" }, { kind: "do", ifMissing: "explain", ifLeft: "return", anchor: "library_destination", heading: "Pick a folder", body: "Pick the folder they go in.", until: Ke("library_dropzone"), backIfGone: true, backNote: gn, doneNote: "Folder picked" }, { kind: "do", ifMissing: "explain", ifLeft: "return", anchor: () => O(C("library_upload_commit") ? "library_upload_commit" : "library_dropzone"), heading: "Choose your files", body: (e) => e.target?.dataset.onboarding === "library_upload_commit" ? "Your files are ready. Press the ringed **Upload** button to add them to the selected folder." : "Click here and choose your PDFs, drag them in, or use our sample.", sample: { box: "library_dropzone", label: "Use a sample PDF" }, waitFor: "library_upload_started", backIfGone: true, backNote: gn, doneNote: "Files chosen" }, { kind: "show", ifMissing: "wait", ifLeft: "return", anchor: (e) => e.seen.library_upload_started && !e.seen.library_upload_landed ? ":not(*)" : O("library_papers"), onRunPage: true, working: "Adding your papers\u2026", heading: "Your papers", body: "Everything you upload or save is listed here, ready to open and read." }, { kind: "show", ifMissing: "skip", ifLeft: "return", anchor: "library_add_column", skipIf: () => !C("library_add_column"), heading: "Pull out what you need", body: "Add a column, such as key findings, method or sample size, and it is filled in from each paper." }, { kind: "end", ifMissing: "wait", ifLeft: "return", anchor: "library_upload_progress", onRunPage: true, until: (e) => !!e.replay && !!e.seen.library_upload_started && !!e.seen.library_upload_landed && !!C("library_papers") && !C("library_upload_progress"), heading: "Your PDFs are being read", body: (e) => `It can take a few minutes.${ut(e, "they're")}`, working: "Reading your PDFs\u2026", doneNote: "PDFs read" }, { kind: "do", ifMissing: "explain", ifLeft: "return", anchor: "paper_row_check", route: dt, heading: "Pick a paper to ask about", body: "Tick this box. Questions below then use the papers you ticked.", until: () => !!N(`${O("paper_row_check")}[aria-checked="true"]`), doneNote: "Paper picked", afterTick: true }, { kind: "do", ifMissing: "explain", ifLeft: "return", anchor: "library_ask", followsPrevious: true, heading: "Ask about it", body: "Write a question about this paper, or use an example, and press send. Next time, you can also press **Chat with selected** for a separate chat.", waitFor: "question_sent", example: { box: "library_ask_box", texts: xr }, doneNote: "Question sent", afterTick: true }], done: { heading: "PDFs uploaded", tick: { event: "library_upload_started", action: "Upload a PDF" }, body: "To ask about a paper, tick it in your Library and write your question in the box at the bottom.", recap: [{ event: "library_upload_started", text: "Added your PDFs" }, { event: "question_sent", text: "Asked about a paper" }], more: { label: "Ask about a paper", step: 7 } } }, { id: "import_draft", title: "Import a draft and edit it with the agent", short: "Import a draft", skipNeeds: "a draft", parts: [{ from: 0, name: "Import a draft" }, { from: 4, name: "Tour the editor" }], subtitle: "Bring in a document you wrote. Your citations come with it.", skipInto: { step: 4, page: () => {
  const e = lr();
  return e ? `/doc/${e}` : void 0;
}, orOffer: { step: 2, open: "writer_import_draft", note: "Tour the editor needs a draft. Use our sample to carry on." } }, steps: [{ kind: "show", ifMissing: "explain", ifLeft: { continueAt: 4 }, clicks: "leaves", anchor: "documents_list", route: dn, heading: "Your documents", body: () => C("documents_list")?.textContent?.includes("No documents yet") ? "Your AI Writer documents will be listed here. Next, bring one in." : "Every AI Writer document is listed here. Click one to open it." }, { kind: "do", ifMissing: "explain", ifLeft: "return", anchor: "writer_import_draft", route: dn, heading: "Already writing? Bring it in", body: "Import a Word or PDF draft and keep working on it here. Its citations come with it. Press **Import draft**.", until: V("import_dropzone"), doneNote: "Import dialog open" }, { kind: "do", ifMissing: "explain", ifLeft: "return", anchor: "import_dropzone", heading: "Choose your draft", body: "Click here and choose your draft (PDF, Word, PowerPoint or text, up to 25 MB), or use our sample.", sample: { box: "import_dropzone", label: "Use a sample draft" }, waitFor: "draft_import_started", backIfGone: true, backNote: "The Import dialog closed. Press Import draft again.", doneNote: "Draft chosen" }, { kind: "end", ifMissing: "wait", ifLeft: "return", onRunPage: true, anchor: "import_progress", newest: true, heading: "This is your import", body: "It opens by itself when it's ready.", working: "Importing your draft\u2026", until: (e) => !!e.replay && !!C("doc_toolbar"), doneNote: "Draft opened" }, { kind: "show", ifMissing: "explain", ifLeft: "return", clicks: "stays", anchor: "doc_toolbar", heading: "Write and format", body: "Headings, bold, lists and links. **Insert** adds images, tables and citations. Type **@** to cite a paper, or **/** for more blocks.", afterTick: true, onRunPage: true }, { kind: "do", ifMissing: "explain", ifLeft: "return", anchor: "doc_left_tabs", open: "doc_left_open", desktopOnly: true, heading: "Find your way around", body: "**Outline** jumps between sections. **Sources** lists every paper you cite, where it is used, and exports the list to BibTeX, EndNote or Zotero. Press **Sources**.", donePress: '[data-tab="sources"]', doneNote: "Sources opened", afterTick: true, onRunPage: true }, { kind: "do", ifMissing: "explain", ifLeft: "return", anchor: "doc_panels", desktopOnly: true, heading: "Your side panel", body: "**AI Chat** drafts and edits with you. **Cite** adds papers from your Library or a search. **Comment** keeps the discussion next to the text. Press **Cite**.", donePress: '[data-panel="cite"]', doneNote: "Panel switched", afterTick: true, onRunPage: true }, { kind: "do", ifMissing: "explain", ifLeft: "return", anchor: () => kn, open: "doc_agent_open", desktopOnly: true, heading: "Edit it with the agent", body: "Write what you want changed, or use an example, and press send.", waitFor: "doc_agent_sent", example: { box: "doc_agent", texts: Er }, doneNote: "Sent to the agent", afterTick: true, onRunPage: true, skipIf: () => !N(kn) && !C("doc_agent_open") }, { kind: "do", ifMissing: "wait", ifLeft: "return", anchor: () => C("doc_agent_change") ? O("doc_agent_change") : `${On} ${O("doc_agent_working")}`, docked: true, desktopOnly: true, heading: "Review its changes", body: (e) => e.target?.dataset.onboarding === "doc_agent_change" ? "Press **Accept** or **Reject** on one." : "Its changes show up marked in your draft.", working: "The agent is working\u2026", appWorking: (e) => e.target?.dataset.onboarding !== "doc_agent_change", waitFor: "doc_agent_change_reviewed", until: wr, skipIf: Rn, doneNote: (e) => e.target?.dataset.onboarding === "doc_agent_change" || e.seen.doc_agent_change_reviewed ? "Change reviewed" : "No changes to review", afterTick: true, onRunPage: true }, { kind: "show", ifMissing: "explain", ifLeft: "return", anchor: "doc_review", clicks: "stays", desktopOnly: true, heading: "Review before you share", body: "**Review** proofreads, checks claims against sources and runs a peer review and plagiarism check. Accept or reject its suggestions in the text.", afterTick: true, onRunPage: true }, { kind: "do", ifMissing: "explain", ifLeft: "return", anchor: _r, docked: true, desktopOnly: true, heading: "Change just one part", body: "Select a sentence in this paragraph.", until: V("doc_selection_ask"), doneNote: "Text selected", afterTick: true, onRunPage: true }, { kind: "do", ifMissing: "explain", ifLeft: "return", anchor: "doc_selection_ask", desktopOnly: true, heading: "Ask about your selection", body: "Click this box, type what you want, such as 'make this shorter', and press Enter. Only that part changes.", waitFor: "doc_agent_sent", backIfGone: true, backNote: "The selection was cleared. Select a sentence again.", doneNote: "Sent to the agent", afterTick: true, onRunPage: true }, { kind: "show", ifMissing: "explain", ifLeft: "return", anchor: "doc_export", clicks: "stays", noDim: true, desktopOnly: true, heading: "Take it with you", body: "**Export** downloads your draft as Word or PDF, with its citations and reference list.", primary: { label: "Got it" }, afterTick: true, onRunPage: true }], done: { heading: "Draft imported", tick: { event: "draft_import_started", action: "Import a draft" }, recap: [{ event: "draft_import_started", text: "Imported a draft" }, { event: "doc_agent_sent", text: "Asked the agent for an edit" }, { event: "doc_agent_change_reviewed", text: "Reviewed a change" }], more: { label: "Show me around the editor", step: 4 } } }], vt = [{ id: "project", title: "Organise it into a project", short: "Project", skipEnds: true, subtitle: "Keep the chats, papers and drafts for one piece of work together.", needsAnswer: true, steps: [{ kind: "do", ifMissing: "explain", ifLeft: "return", anchor: "project_picker", route: ye, heading: "Keep one piece of work together", body: "A project holds the chats, papers and drafts for it. Press here.", until: V("project_new"), doneNote: "Project menu open" }, { kind: "do", ifMissing: "explain", ifLeft: "return", anchor: "project_new", heading: "Start a new project", body: "Choose **New Project**.", until: V("project_form"), backIfGone: true, backNote: "The project menu closed. Press here again.", doneNote: "Create dialog open" }, { kind: "do", ifMissing: "explain", ifLeft: "return", anchor: "project_form", heading: "Name your project", body: "Give it a name and pick a category. Both are needed.", until: Ke("project_create"), backIfGone: true, backNote: _n, doneNote: "Name and category filled" }, { kind: "do", ifMissing: "explain", ifLeft: "return", anchor: "project_create", heading: "Create it", body: "Press **Create Project**.", waitFor: "project_created", backIfGone: true, backNote: _n, doneNote: "Project created" }, { kind: "do", ifLeft: "return", desktopOnly: true, anchor: fr, preferInView: true, route: Re, ...bt, heading: "Now put a paper in it", body: "Press **Save** or **Save to Library**. If the papers are hidden, open **Sources** first.", until: V("save_project_list"), doneNote: "Save menu open" }, { kind: "do", ifMissing: "explain", ifLeft: "return", desktopOnly: true, anchor: pn, heading: "Pick your project", body: (e) => `Choose **${Cn(e)?.name}**.`, until: (e) => !!N(`${pn(e)}[aria-checked="true"]`), backIfGone: true, backNote: Ve, doneNote: "Project picked" }, { kind: "do", ifMissing: "explain", ifLeft: "return", desktopOnly: true, anchor: "save_confirm", heading: "Confirm the save", body: "Press **Save paper**.", waitFor: "project_content_added", matches: (e, n) => !!e && "projectId" in e && e.projectId === n.project_created?.projectId, backIfGone: true, backNote: Ve, doneNote: "Paper saved" }], done: { heading: "Project ready", tick: { event: "project_content_added", action: "Add a paper to a project" }, body: "Everything for it lives together.", recap: [{ event: "project_created", text: "Created a project" }, { event: "project_content_added", text: "Put a paper in it" }] } }, { id: "sharing", title: "Share it with someone", short: "Share", skipEnds: true, subtitle: "Invite people to an answer, a project or a draft.", needsAnswer: true, steps: [{ kind: "do", ifMissing: "explain", ifLeft: "return", anchor: "canvas_share", route: Re, heading: "Share this answer", body: "People you invite see every question, answer and file in it, including what you add later. Press **Share**.", until: V("share_invite"), doneNote: "Share panel open" }, { kind: "do", ifMissing: "explain", ifLeft: "return", anchor: "share_invite", placement: "right-start", heading: "Invite someone", body: "Type their email and press **Share**.", waitFor: "people_invited", backIfGone: true, backNote: pr, doneNote: "Invite sent" }], done: { heading: "Shared", tick: { event: "people_invited", action: "Invite someone" }, recap: [{ event: "people_invited", text: "Invited someone" }], body: (e) => typeof e.people_invited == "object" && e.people_invited.emailSent ? "They'll get an email invite." : void 0 } }, { id: "systematic_review", title: "Run a systematic review", short: "Systematic review", skipEnds: true, subtitle: "Criteria, search strings, screening, and the record to prove it.", steps: [{ kind: "show", ifMissing: "explain", ifLeft: "return", heading: "Systematic reviews are on paid plans", body: "Upgrade to run a review with your own criteria, search strings and a full screening record.", primary: { label: "See plans", upgrade: true }, only: (e) => !Ee(e) }, { kind: "do", ifMissing: "explain", ifLeft: "return", anchor: "nav-slr", open: "phone_menu", heading: "For the long jobs, run a review", body: "It screens papers against your criteria and keeps a record of every decision. Press it to start one.", donePress: true, doneNote: "Reviews opened", only: Ee, skipIf: V("slr_question") }, { kind: "do", ifMissing: "explain", ifLeft: "return", anchor: "slr_question", route: un, heading: "Write your question", body: "**Write your research question**, or click an example under it. The criteria and search strings are drafted from it.", until: Ke("slr_create"), only: Ee, doneNote: "Question written" }, { kind: "do", ifMissing: "explain", ifLeft: "return", anchor: "slr_create", route: un, heading: "Create your review", body: "Press **Create Review**.", waitFor: "slr_review_created", only: Ee, doneNote: "Review created" }, { kind: "show", ifMissing: "wait", ifLeft: "return", anchor: "slr_progress", open: "slr_progress_open", heading: "Your review's steps", body: "Criteria, search, screening and extraction show here, each with its status. Carry on any time from this page.", primary: { label: "Got it" }, only: Ee }], done: { heading: "Review started", tick: { event: "slr_review_created", action: "Create a review" }, body: "Screening takes a while; carry on from its page.", recap: [{ event: "slr_review_created", text: "Started a review" }] } }, { id: "literature_review", title: "Write a literature review", short: "Literature review", skipNeeds: "an answer", subtitle: "Explore your topic with tables, figures and cited sources.", steps: [{ kind: "do", ifMissing: "explain", ifLeft: "return", anchor: "literature_review", route: ye, heading: "Pick Literature review", body: "Skills run bigger jobs. Press **Literature review**.", donePress: true, doneNote: "Literature review picked" }, { kind: "do", ifMissing: "explain", ifLeft: "return", anchor: "composer_box", route: ye, heading: "Choose your topic", body: "Type your topic, or use an example, then press Enter. Ask for tables and figures if you want them.", waitFor: "question_sent", matches: (e) => !!e && "skill" in e && e.skill === "literature-review", example: { box: "composer", texts: Ir }, doneNote: "Review requested" }, { kind: "end", ifMissing: "wait", ifLeft: "return", onRunPage: true, anchor: () => te("agent_activity"), heading: "Your literature review is on its way", body: "It takes a few minutes. You can keep working while your review is written.", working: "Writing your review\u2026", until: gt, doneNote: "Review ready" }, { kind: "show", ifMissing: "wait", ifLeft: "return", onRunPage: true, route: yt, anchor: (e) => wn(e) ?? (N('[data-mobile-document-preview="true"]') ? '[data-mobile-document-preview="true"]' : '[data-onboarding-turn="latest"]'), noDim: true, phoneFreePage: true, heading: "Read your review", body: "Your review brings together the evidence, with tables, figures and citations to its sources.", afterTick: true }, { kind: "show", ifMissing: "wait", ifLeft: "return", onRunPage: true, anchor: (e) => wn(e, true) ?? (N('[data-mobile-document-preview="true"]') ? `[data-mobile-document-preview="true"] ${O("edit_in_writer")}` : te("edit_in_writer")), clicks: "stays", donePress: O("edit_in_writer"), lateUntil: () => !!document.querySelector(mt), missingBody: "This review is not available to open in AI Writer.", phoneFreePage: true, heading: "Keep working on it", body: "**Edit with AI Writer** opens your review so you can rewrite and add to it, with its citations.", afterTick: true }], done: { heading: "Literature review written", tick: { event: "question_sent", action: "Ask for a literature review" }, recap: [{ event: "question_sent", text: "Asked for a literature review" }] } }], St = [...ae, ...vt], ke = ae.map((e) => e.id), Be = vt.map((e) => e.id), Or = [...ae, ...vt].map((e) => ({ ...e, steps: e.steps.filter((n) => !n.desktopOnly), parts: void 0, ...e.phoneFinish && { done: { ...e.done, heading: e.phoneFinish.heading } } }));
function Qe(e, n = false) {
  return (n ? Or : St).find((r) => r.id === e);
}
function $(e, n) {
  return n in e.items ? e.items[n] : !!e.chapters[n];
}
function po(e, n, r, i, u) {
  const c = $(n, e.id), g = r?.id === e.id, P = g || !c && !!i[e.id], M = g ? e.steps[r.stepIndex] : void 0, U = g && !r.missing && !r.blocked && (M?.kind === "end" || !r.target || M?.appWorking?.(r)), H = g ? "Continue" : c ? "Replay" : P ? "In progress" : u && e.needsAnswer ? "Ask a question first" : "Start", ne = P ? `In progress${U && M?.working ? ` \xB7 ${M.working}` : ""}` : H;
  return { done: c, running: g, working: P, action: H, label: ne };
}
function Ce(e, n) {
  const { steps: r } = e;
  if (n >= r.length) return true;
  const i = r.findIndex((c) => c.kind === "end");
  if (i < 0) return false;
  const u = r.slice(0, i).map((c) => c.kind).lastIndexOf("do");
  return n >= i || u >= 0 && n > u;
}
const ho = (e) => e?.id === "import_draft" && Qe(e.id, e.phone).steps[e.stepIndex]?.kind === "end", mn = (e, n) => e.steps[n]?.kind === "show" && n < e.steps.findIndex((r) => r.kind === "end") && Ce(e, n);
function wo(e) {
  return ae.find((n) => !$(e, n.id));
}
const go = (e, n) => St.find((r) => r.id !== n && !$(e, r.id));
function _o(e, n, r = false, i = { completed: 0, total: 0 }) {
  const u = ae.length, c = ae.filter((M) => M.id === n || $(e, M.id)).length, g = `${c + i.completed} of ${u + i.total} done`, P = r && e.reward.granted && c === u ? `+${e.reward.questions} questions added` : Rr(e, c);
  return P ? `${g} \xB7 ${P}` : g;
}
function Rr(e, n) {
  const { eligible: r, granted: i, questions: u } = e.reward, c = ae.length - n;
  return !r || i || !c ? "" : `${c} more to get ${u} extra questions`;
}
function Ar(e, n) {
  return typeof e.open == "function" ? e.open(n) : e.open;
}
function ze(e, n) {
  return typeof e.anchor == "function" ? e.anchor(n) : e.anchor && O(e.anchor);
}
const An = (e, n) => !e.only || e.only(n);
function Tr(e, n, r, i = false) {
  const u = (g) => !An(g, r) || !(i && g.kind === "show") && !!g.skipIf?.(r);
  let c = n;
  for (; c < e.steps.length && u(e.steps[c]); ) c++;
  return c;
}
function Nr(e, n) {
  if (e[n].kind !== "show") return n;
  for (let r = n + 1; r < e.length; r++) {
    const i = e[r];
    if (i.kind === "end" || i.afterTick) break;
    if (i.waitFor) return r;
  }
  return -1;
}
const ko = (e) => {
  const { steps: n } = Qe(e.id, e.phone);
  return n[Nr(n, e.stepIndex)]?.waitFor;
};
function Mr(e, n) {
  const r = e[n.stepIndex];
  if (!r || r.kind === "end" || r.backIfGone) return;
  const i = n.shown?.[n.shown.length - 2];
  if (i === void 0) return;
  const u = (g) => g.kind === "show" || g.kind === "do" && !!g.donePress;
  return !e[i] || !u(e[i]) ? void 0 : e.slice(Math.min(i, n.stepIndex) + 1, Math.max(i, n.stepIndex)).every(u) ? i : void 0;
}
const Tn = (e, n) => !!n.replay && (e.waitFor === "question_sent" || e.waitFor === "follow_up_sent"), yo = (e, n) => e?.kind === "do" && !Tn(e, n) && !e.appWorking?.(n);
function mo(e, n) {
  const r = e.steps[n];
  return n === e.steps.length - 1 && !r.primary?.upgrade ? "Finish tour" : r.primary?.label ?? (r.kind === "end" ? "Got it" : "Next");
}
function bo(e, n, r = false) {
  if (e.steps[n]?.kind !== "end") return;
  if (r) return "You're replaying this tour. Carry on whenever you like.";
  const i = e.steps.length - 1 - n;
  return i ? `${i} more ${i === 1 ? "step" : "steps"} once it's ready.` : "That's the end of this tour. We'll let you know when it's ready.";
}
const vo = (e, n) => e.done.recap.filter(({ event: r }) => n[r]).map(({ text: r }) => r);
function So(e, n) {
  return n.phone && e.phoneFreePage || !n.target || e.kind === "end" || e.appWorking?.(n) ? "all" : e.kind === "do" || e.clicks ? "ring" : "card";
}
function Xe(e, n) {
  if (!n) return true;
  const r = new URL(e, window.location.origin), i = new URL(n, window.location.origin);
  return r.pathname === i.pathname && r.searchParams.get("tab") === i.searchParams.get("tab") && [...i.searchParams].every(([u, c]) => r.searchParams.get(u) === c);
}
function Dr(e, n) {
  const r = typeof e.route == "function" ? e.route(n) : e.route;
  if (r) return r;
  const i = e.onRunPage || e.ifMissing === "explain" && !e.afterTick;
  return n.away || i ? n.home : void 0;
}
function jr(e, n) {
  const { pathname: r } = new URL(e, window.location.origin);
  return Xe(e, n) || /\/answer\//.test(n) && /\/canvas\//.test(r);
}
function pt(e, n, r) {
  let i = n - 1;
  for (; i > 0; i--) {
    const u = e.steps[i], c = ze(u, r);
    if (!u.backIfGone || c && N(c)) break;
  }
  return Math.max(i, 0);
}
function Io(e, n, r) {
  const i = e.parts ?? [], u = [...i].reverse().find(({ from: P }) => n >= P), c = i.find(({ from: P }) => P > (u?.from ?? 0))?.from, g = e.steps.slice(u?.from ?? 0, c).filter((P) => !r || An(P, r));
  return { number: g.indexOf(e.steps[n]) + 1, total: g.length, name: u?.name ?? e.short };
}
function Oe(e, n, r) {
  const i = e.steps.slice(0, n), u = i.map((g) => g.kind).lastIndexOf("do"), c = i[u]?.waitFor;
  return !!c && !r.seen[c] && !!r.shown?.some((g) => g <= u);
}
function Fr(e, n, r) {
  const i = ze(e, n);
  if (!i || N(i)) return true;
  const u = typeof e.route == "function" ? e.route(n) : e.route;
  return u && !(r && Xe(r, u)) || e.missingBody && e.lateUntil?.(n) ? true : !!e.working && e.ifMissing === "wait" && !!document.querySelector(ur);
}
function Wr(e, n, r = false) {
  const u = r && (e.needsAnswer || e.id === "ask_question" || e.id === "literature_review") && !n.answer && !n.seen.question_sent && !document.querySelector('[data-onboarding-turn="latest"]') && e.skipNeeds ? `: it needs ${e.skipNeeds}` : "";
  return `${e.short} stopped${u}. Restart it from Getting Started.`;
}
function bn(e, n, r, i) {
  if (!e.skipEnds) for (let u = n + 1; u < e.steps.length; u++) {
    const c = e.steps[u];
    if (!(c.backIfGone || c.followsPrevious)) {
      if (c.kind === "end") {
        if (!Oe(e, u, r)) return u;
        continue;
      }
      if (Fr(c, r, i)) return u;
    }
  }
}
const Le = { cardShown: (e, n, r, i = false) => Ye.capture("onboarding_card_shown", { item: e, ...r ? { card: r } : {}, kind: n, ...i ? { replay: i } : {} }), closed: (e, n, r) => Ye.capture("onboarding_walkthrough_closed", { item: e, card: n, how: r }), finished: (e) => Ye.capture("onboarding_walkthrough_finished", { item: e }), started: (e, n, r) => Ye.capture("onboarding_item_started", { item: e, source: n, redirected: r }) }, qr = '[role="dialog"], [role="alertdialog"], [aria-modal="true"], .popup-overlay, .ReactModal__Overlay', It = "[data-radix-popper-content-wrapper]", vn = `${It}, [role="dialog"], [role="menu"], [role="listbox"]`, $r = `${It}, [data-onboarding-card]`, Ur = '[hidden], [inert], [aria-hidden="true"], [data-state="closed"]', Nn = /* @__PURE__ */ new WeakSet();
function ht() {
  const e = new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true });
  Nn.add(e), document.dispatchEvent(e);
}
const xo = (e) => Nn.has(e), Gr = () => Array.from(document.querySelectorAll(qr)).filter((e) => !e.closest($r) && !e.closest(Ur) && En(e)), Hr = (e) => Gr().some((n) => !(e === "ask_question" && window.innerWidth < 768 && n.matches('[data-mobile-workspace-sheet]:not([data-mobile-source-detail="true"])') && n.querySelector('[role="tab"][aria-selected="true"][aria-controls$="-sources"]'))), Po = (e) => Array.from(document.querySelectorAll(It)).some((n) => !n.querySelector('[role="tooltip"]') && !(e && n.contains(e)) && !(e?.dataset.onboarding && n.querySelector(`[data-onboarding-part="${e.dataset.onboarding}"]`)) && n.getBoundingClientRect().width > 0), Yr = /* @__PURE__ */ new Set(["literature_review", "search_papers"]), Jr = 3;
async function Br(e, n) {
  let r = null;
  for (let u = 1; u <= Jr; u++) {
    const { items: c, has_more: g } = await Bn({ workspaceId: e, tab: "search" }, { page: u });
    for (const P of c) if (!(!P.is_owner || !P.query_hash) && (r ??= P.query_hash, !n || (n === "literature_review" ? P.answer_style === "literature_review" : !Yr.has(P.answer_style ?? "")))) return `/answer/${P.query_hash}`;
    if (!g) break;
  }
  const i = r ?? await Kn();
  return i ? `/answer/${i}` : null;
}
const _t = "getting-started-run", Kr = 30 * 6e4;
function Vr(e) {
  if (!e || typeof e != "object") return false;
  const n = e;
  return typeof n.account == "string" && typeof n.savedAt == "number" && (n.phone === void 0 || typeof n.phone == "boolean") && St.some((r) => r.id === n.id) && Number.isInteger(n.stepIndex) && n.stepIndex >= 0 && !!n.seen && typeof n.seen == "object" && (n.answer === void 0 || typeof n.answer == "string") && (n.home === void 0 || typeof n.home == "string") && (n.replay === void 0 || n.replay === true) && (n.shown === void 0 || Array.isArray(n.shown) && n.shown.every((r) => Number.isInteger(r) && r >= 0));
}
function Sn(e, n) {
  try {
    if (!n) {
      sessionStorage.removeItem(_t);
      return;
    }
    const { id: r, stepIndex: i, seen: u, answer: c, replay: g, shown: P, home: M, phone: U } = n, H = { account: e, savedAt: Date.now(), id: r, stepIndex: i, seen: u, answer: c, ...U ? { phone: U } : {}, ...g ? { replay: g } : {}, ...P ? { shown: P } : {}, ...M ? { home: M } : {} };
    sessionStorage.setItem(_t, JSON.stringify(H));
  } catch {
  }
}
const Mn = (e, n, r) => e === n || !!r && e === r;
function zr(e, n = false, r) {
  try {
    const i = JSON.parse(sessionStorage.getItem(_t) ?? "null");
    if (!Vr(i) || !Mn(i.account, e, r) || !!i.phone !== n) return null;
    const u = Date.now() - i.savedAt;
    if (u < 0 || u > Kr) return null;
    const { id: c, stepIndex: g, seen: P, answer: M, replay: U, shown: H, home: ne } = i;
    return Qe(c, n).steps[g] ? { id: c, stepIndex: g, seen: P, answer: M, ...n ? { phone: n } : {}, ...U ? { replay: U } : {}, ...H ? { shown: H } : {}, ...ne ? { home: ne } : {} } : null;
  } catch {
    return null;
  }
}
const kt = "getting-started-watch";
function Qr(e, n) {
  try {
    Object.keys(n).length ? sessionStorage.setItem(kt, JSON.stringify({ account: e, watching: n })) : sessionStorage.removeItem(kt);
  } catch {
  }
}
function Xr(e, n) {
  try {
    const r = JSON.parse(sessionStorage.getItem(kt) ?? "null");
    if (!r || typeof r != "object") return {};
    const { account: i, watching: u } = r;
    if (!Mn(i, e, n) || !u || typeof u != "object") return {};
    const c = Date.now();
    return Object.fromEntries(Object.entries(u).filter(([g, P]) => ke.includes(g) && typeof P == "number" && P > c));
  } catch {
    return {};
  }
}
const Zr = 5e3, eo = 3 * 6e4, to = 3e4, In = 60 * 6e4, no = { sources_saved_from_answer: "sources_saved_from_answer" }, ro = ["question_sent", "pdf_upload_stored", "follow_up_sent", "project_created", "project_content_added", "slr_review_created", "people_invited"], oo = { question_sent: ["ask_question"], follow_up_sent: ["ask_question", "follow_up"], library_upload_started: ["upload_pdfs"], pdf_upload_stored: ["upload_pdfs"], draft_import_started: ["import_draft"] }, so = 300, xn = (e) => Object.fromEntries(Object.entries(e).filter(([, n]) => n === "done")), wt = (e = [], n) => e.includes(n) ? e.slice(0, e.lastIndexOf(n) + 1) : [...e, n];
function Pn(e, n) {
  const r = { ...xn(e?.journeys ?? {}), ...xn(n.journeys) };
  if (!e) return { ...n, journeys: r };
  const i = (u, c) => Object.fromEntries(Object.keys(c).map((g) => [g, !!(u[g] || c[g])]));
  return { ...n, items: i(e.items, n.items), chapters: i(e.chapters, n.chapters), journeys: r, reward: { ...n.reward, granted: e.reward.granted || n.reward.granted } };
}
const xt = a.createContext(void 0), Dn = a.createContext(null);
function Eo({ children: e }) {
  const { loggedIn: n, user: r, can: i, openUpgradePopup: u } = Vn(), c = n && r ? zn(r) : null, g = n && r ? r.email : void 0, { activeMaxTour: P, isWelcomePending: M, isChecklistOpen: U, checklistCount: H, closeChecklist: ne } = rr(), Ae = Qn().activeWorkspace?.id, re = or(), jn = Xn(), { pathname: z, search: me } = Zn(), [W, be] = a.useState(null), [Fn, Ze] = a.useState(null), ie = er(z) && tr(new URLSearchParams(me)), [Wn, Q] = a.useState(false), ve = Wn && ie;
  a.useEffect(() => {
    ie || Q(false);
  }, [ie]);
  const [Se, ce] = a.useState(null), [Pt, qn] = a.useState("tick"), [Et, $n] = a.useState({}), [Lt, de] = a.useState(null), [Y, X] = a.useState(null), [Ct, Un] = a.useState(true), [Ot, Gn] = a.useState(false), Rt = a.useRef(null), et = a.useRef(false), [tt, Te] = a.useState(false), [At, Tt] = a.useState(false), [A, Hn] = a.useState(null), [ue, Nt] = a.useState(false), nt = a.useRef(false), [B, le] = a.useState({}), Ne = a.useRef(B);
  Ne.current = B;
  const oe = a.useRef(/* @__PURE__ */ new Set()), S = a.useRef(null), rt = a.useRef(0), ot = a.useRef(false), se = a.useRef(null), b = a.useCallback((t) => {
    t && (t = { ...t, phone: t.phone ?? p.current.phone }), t && t.stepIndex !== S.current?.stepIndex && (t = { ...t, openerPressed: void 0 }), S.current = t, Hn(t), se.current && Sn(se.current, t);
  }, []), j = !!W, Mt = !!c && Fn !== c, Me = !j || !!P, Dt = { state: W, active: j, phone: re, account: c, workspaceId: Ae, location: z + me, onHome: ie, navigate: jn, can: i, openUpgradePopup: u, paused: Me, maxChecklistOpen: U }, p = a.useRef(Dt);
  p.current = Dt;
  const f = a.useCallback((t) => Qe(t, S.current?.phone ?? p.current.phone), []);
  a.useEffect(() => {
    S.current && !!S.current.phone !== re && b(null);
  }, [re, b]), a.useEffect(() => {
    if (be(null), Ze(null), de(null), Q(false), ce(null), X(null), Te(false), Tt(false), b(null), se.current = null, le({}), ot.current = false, !c) return;
    let t = false;
    return an().then((s) => {
      t || (be(Pn(null, s)), Ze(c));
    }, (s) => {
      t || (console.error("Could not load Getting Started", s), Ze(c));
    }), () => {
      t = true;
    };
  }, [c, b]);
  const Ie = a.useCallback(async (t) => {
    const { account: s, workspaceId: o } = p.current;
    nt.current = false;
    const l = await Br(o, t);
    return p.current.account === s && p.current.workspaceId === o && (nt.current = !l, Nt(!l)), l;
  }, []), fe = a.useCallback(() => {
    p.current.account && Ie().catch((t) => console.error("Could not find your newest answer", t));
  }, [Ie]);
  a.useEffect(() => {
    Nt(false), c && Ae && fe();
  }, [c, Ae, fe]);
  const st = a.useRef(0), jt = a.useCallback(async (t, s, o = false) => {
    const l = p.current.account;
    o || st.current++;
    const v = st.current;
    try {
      const _ = await t();
      if (l !== p.current.account || o && st.current !== v) return false;
      const y = p.current.state, m = Pn(y, _);
      if (y && !y.reward.granted && ke.every((I) => m.items[I])) {
        const I = ke.filter((k) => !y.items[k] && m.items[k]), d = S.current, h = d && I.find((k) => k === d.id);
        I.length && de(h ?? I[I.length - 1]);
      }
      return y && JSON.stringify(y) === JSON.stringify(m) || (p.current.state = m, be(m)), true;
    } catch (_) {
      return s && p.current.state ? ge.error(s) : console.error(s ?? "Could not refresh Getting Started", _), false;
    }
  }, []), De = a.useRef(/* @__PURE__ */ new Set()), F = a.useCallback((t, s, o = false) => {
    const l = jt(t, s, o);
    return o || (De.current.add(l), l.finally(() => De.current.delete(l))), l;
  }, [jt]), J = a.useCallback(() => F(an, void 0, true), [F]), Z = a.useCallback(() => {
    p.current.account && J();
  }, [J]);
  a.useEffect(() => {
    if (!j) return;
    const t = () => {
      document.visibilityState === "visible" && Z();
    };
    return document.addEventListener("visibilitychange", t), () => document.removeEventListener("visibilitychange", t);
  }, [j, Z]);
  const pe = a.useCallback((t) => {
    const s = p.current.state;
    if (!s || s.journeys[t] === "done") return Promise.resolve(true);
    const o = p.current.account, l = { ...s, journeys: { ...s.journeys, [t]: "done" } };
    p.current.state = l, be(l), Le.finished(t);
    const v = () => cr(t, { done: true });
    return F(v).then((_) => _ || o === p.current.account && F(v, "Could not save your progress")).then((_) => {
      const y = p.current.state;
      if (!_ && y && o === p.current.account) {
        const m = { ...y.journeys };
        delete m[t], p.current.state = { ...y, journeys: m }, be(p.current.state);
      }
      return Z(), _;
    });
  }, [Z, F]), je = a.useCallback((t, s, o = true, l = {}, v = false) => {
    const { state: _, paused: y } = p.current;
    if (!(!_ || _.hidden || y)) {
      if (S.current) {
        ge(`\u2713 ${f(t).done.heading}`);
        return;
      }
      X({ id: t, source: s, more: o, seen: l, tourOnly: v });
    }
  }, [f]), he = a.useCallback((t) => {
    const s = S.current, { state: o } = p.current;
    if (!s || s.replay) {
      b(null);
      return;
    }
    const l = f(s.id);
    !!o && $(o, s.id) || Ce(l, s.stepIndex) && !Oe(l, s.stepIndex, s) ? pe(s.id) : (Le.closed(s.id, s.stepIndex + 1, t), Je("getting_started_item_skipped", { item: s.id })), b(null);
  }, [f, pe, b]), Fe = a.useCallback((t, s) => {
    const o = Wr(f(t), s, nt.current);
    he("skip_step"), ge(o);
  }, [f, he]), K = a.useCallback((t, s) => {
    const o = S.current, l = f(t).done.more, v = !!l && o?.id === t && o.stepIndex >= l.step, _ = pe(t);
    oe.current.delete(t), le((m) => {
      if (!(t in m)) return m;
      const I = { ...m };
      return delete I[t], I;
    }), o?.id === t && b(null);
    const y = () => je(t, o?.id === t || s !== void 0 ? "tour" : "tick", !v, s ?? (o?.id === t ? o.seen : {}));
    Be.includes(t) || o?.phone && f(t).phoneFinish ? _.then((m) => m && y()) : y();
  }, [f, je, pe, b]), at = a.useCallback((t, s, o = false, l = {}) => {
    const v = () => {
      b(null), je(t, "tour", false, l, true);
    };
    if (o || Rt.current === t) {
      v();
      return;
    }
    const _ = [...f(t).steps].reverse().find((d) => d.kind === "do" && d.waitFor), y = s || !!_?.waitFor && !!l[_.waitFor], m = !!S.current?.phone && !!f(t).phoneFinish;
    if (y && Be.includes(t) || m) {
      K(t, l);
      return;
    }
    const I = S.current;
    (async () => {
      await null, await Promise.all(De.current), await J();
    })().then(() => {
      if (S.current !== I) return;
      const d = p.current.state;
      d && $(d, t) ? K(t, l) : v();
    });
  }, [f, je, J, b, K]), R = a.useCallback((t, s, o, { completed: l = false, resumed: v = false, exact: _ = false } = {}) => {
    const { state: y, can: m, location: I, navigate: d } = p.current;
    if (!y) return;
    const h = f(t), { steps: k } = h;
    let w = _ ? s : Tr(h, s, { can: m }, o.replay);
    if (w >= k.length) {
      S.current?.target?.closest(vn) && ht(), at(t, l, o.replay, o.seen);
      return;
    }
    let E = k[w], { note: x } = o;
    if (o.replay && E.kind === "end" && w === k.length - 1 && E.until?.({ id: t, stepIndex: w, target: null, ...o }, I)) {
      at(t, l, true, o.seen);
      return;
    }
    if (E.kind === "end" && Oe(h, w, o)) {
      const D = bn(h, w, { id: t, stepIndex: w, target: null, ...o }, I);
      if (D === void 0) {
        Fe(t, o);
        return;
      }
      w = D, E = k[D];
    } else if (E.kind === "end" && !o.replay && (pe(t), $(y, t) && !Be.includes(t))) {
      if (!k[w + 1]?.afterTick) {
        K(t);
        return;
      }
      const D = E.doneNote;
      x = typeof D == "string" ? { kind: "done", text: D, at: Date.now() } : void 0, w += 1, E = k[w];
    }
    const L = { id: t, stepIndex: w, target: null, ...o, note: x, shown: wt(o.shown, w) };
    b(L);
    const T = typeof E.route == "function" ? E.route(L) : E.route, ee = ze(E, L), Pe = Ar(E, L), Ge = (!T || jr(I, T)) && (v || ee && N(ee) || Pe && C(Pe)), He = !!E.afterTick && k[w - 1]?.kind === "end" && !o.replay && !!o.shown?.length && !Oe(h, w, o);
    T && !Ge && I !== T && !He && d(T);
  }, [Fe, f, pe, b, at, K]), we = a.useCallback((t, s, o = 0) => {
    const { state: l, active: v, account: _ } = p.current;
    if (!v || !l) return;
    const y = !!f(t).needsAnswer, I = ["ask_question", "follow_up", "save_sources", "project"].includes(t) ? "question" : t === "literature_review" ? "literature_review" : void 0;
    Q(false), ce(null), X(null), de(null);
    const d = p.current.workspaceId, h = ++rt.current;
    Promise.all([J(), y ? Ie(I) : (s === "replay" || t === "ask_question" || t === "literature_review") && Ie(I).catch(() => null)]).then(([, k]) => {
      const w = p.current.state;
      if (rt.current !== h || !w || !p.current.active || p.current.account !== _ || p.current.workspaceId !== d) return;
      const E = y && !k, x = E ? "ask_question" : t, L = s === "replay" && !E;
      Le.started(x, s, E), w.journeys[x] !== "done" && !L && Je("getting_started_item_started", { item: x }), Rt.current = !E && $(w, x) ? x : null, !E && !L && !o && $(w, x) ? K(x) : E ? R("ask_question", 0, { seen: {} }) : R(x, o, { seen: {}, answer: k || void 0, replay: L || void 0 });
    }, (k) => {
      rt.current === h && (console.error("Could not find your newest answer", k), ge.error("Could not open your newest answer"));
    });
  }, [f, R, Ie, J, K]), Ft = a.useCallback((t) => {
    S.current?.id === t && b(null);
    const s = p.current.state;
    we(t, s && $(s, t) ? "replay" : "checklist_row");
  }, [b, we]), Wt = a.useCallback(() => {
    const t = S.current;
    t && (Q(false), b({ ...t, parked: false, snoozed: false }));
  }, [b]);
  a.useEffect(() => {
    se.current && Qr(se.current, B);
  }, [B]), a.useEffect(() => {
    if (!j || !W || !c || se.current === c) return;
    se.current = c;
    const t = Xr(c, g), s = Object.keys(t).filter((x) => !W.items[x]);
    s.forEach((x) => oe.current.add(x)), le(Object.fromEntries(s.map((x) => [x, t[x]])));
    const o = zr(c, re, g), l = o && f(o.id).steps[o.stepIndex], v = !!l?.afterTick, _ = o && mn(f(o.id), o.stepIndex), y = l?.kind === "end" && Be.includes(o.id);
    if (!o || !o.replay && !v && !_ && !y && $(W, o.id)) {
      Sn(c, null);
      return;
    }
    const m = f(o.id), I = o.id === "upload_pdfs" && o.seen.library_upload_started && !o.seen.library_upload_landed, d = I ? m.steps.findIndex((x) => x.waitFor === "library_upload_started") : o.stepIndex, h = m.steps[d], k = { ...o.seen };
    I && delete k.library_upload_started;
    const w = { ...o, seen: k, target: null }, E = h.backIfGone;
    R(o.id, E ? pt(m, d, w) : d, { seen: k, answer: o.answer, replay: o.replay, shown: o.shown, home: o.home, note: I ? { kind: "back", text: "Reloading interrupted this upload. Some papers may already be in your Library. Press Add papers to try again.", at: Date.now() } : E && h.backNote ? { kind: "back", text: h.backNote, at: Date.now() } : void 0 }, { resumed: true, exact: true });
  }, [f, re, j, W, c, g, R]);
  const G = a.useCallback((t, s, o = t.stepIndex + 1) => {
    if (S.current !== t) return;
    const l = s ? { ...t.seen, [s.event]: s.payload ?? true } : t.seen;
    s?.event === "library_upload_started" && delete l.library_upload_landed;
    const v = f(t.id).steps[o - 1], _ = typeof v?.doneNote == "function" ? v.doneNote({ ...t, seen: l }) : v?.doneNote, y = v?.kind !== "show" && _ ? { kind: "done", text: _, at: Date.now() } : void 0, { answer: m, replay: I, shown: d, home: h } = t;
    R(t.id, o, { seen: l, answer: m, note: y, replay: I, shown: d, home: h }, { completed: !!s });
  }, [f, R]), qt = a.useCallback((t) => {
    if (S.current !== t) return;
    const s = f(t.id), o = pt(s, t.stepIndex, t), l = t.id === "upload_pdfs" && C("library_destination") ? "Pick a folder to upload into." : s.steps[t.stepIndex].backNote;
    b({ ...t, stepIndex: o, target: null, missing: false, note: t.note?.kind === "back" ? t.note : l ? { kind: "back", text: l, at: Date.now() } : void 0, shown: wt(t.shown, o) });
  }, [f, b]), We = a.useCallback(() => {
    const t = S.current;
    if (!t) return;
    const s = Mr(f(t.id).steps, t);
    if (s === void 0) return;
    const { seen: o, answer: l, replay: v, shown: _, home: y } = t;
    et.current = true, R(t.id, s, { seen: o, answer: l, replay: v, shown: _, home: y }, { exact: true });
  }, [f, R]), qe = a.useCallback(() => {
    const t = S.current;
    if (!t) return;
    const { steps: s } = f(t.id), o = s[t.stepIndex];
    if (o.kind === "end") {
      s[t.stepIndex + 1]?.afterTick ? t.replay ? G(t) : b({ ...t, parked: true }) : b(null);
      return;
    }
    if (o.kind === "do") {
      if (Tn(o, t)) {
        const { seen: l, answer: v, replay: _, shown: y, home: m } = t;
        R(t.id, t.stepIndex + 1, { seen: l, answer: v, replay: _, shown: y, home: m });
      }
      return;
    }
    if (o.primary?.upgrade) {
      p.current.openUpgradePopup(ar.GettingStarted), b(null);
      return;
    }
    G(t);
  }, [f, G, R, b]), $t = a.useCallback(() => {
    const t = S.current;
    if (!t) return;
    const s = !!t.target?.closest(vn), { skipInto: o } = f(t.id);
    if (o && t.stepIndex < o.step) {
      const { seen: _, answer: y, replay: m, shown: I, home: d } = t, h = o.page();
      if (h) {
        s && ht(), R(t.id, o.step, { seen: _, answer: y, replay: m, shown: I, home: d }, { exact: true }), p.current.navigate(h);
        return;
      }
      if (t.stepIndex < o.orOffer.step) {
        C(o.orOffer.open)?.click(), R(t.id, o.orOffer.step, { seen: _, answer: y, replay: m, shown: I, home: d, note: { kind: "back", text: o.orOffer.note, at: Date.now() } }, { exact: true });
        return;
      }
    }
    const l = f(t.id), v = bn(l, t.stepIndex, t, p.current.location);
    if (v === void 0) Fe(t.id, t);
    else {
      const { seen: _, answer: y, replay: m, shown: I, home: d } = t;
      R(t.id, v, { seen: _, answer: y, replay: m, shown: I, home: d });
    }
    s && ht();
  }, [f, R, Fe]), Ut = a.useCallback(() => {
    const t = S.current;
    t && b({ ...t, snoozed: true });
  }, [b]), Gt = a.useCallback(() => {
    const t = S.current;
    t && b({ ...t, showMe: true, offscreen: false });
  }, [b]), Ht = a.useCallback(() => {
    const t = S.current;
    if (!t) return;
    const s = Dr(f(t.id).steps[t.stepIndex], t);
    b({ ...t, away: false }), s && p.current.navigate(s);
  }, [f, b]), xe = a.useCallback(async (t) => {
    t && (Q(false), ce(null), X(null), de(null)), await F(() => ir(t), "Could not update Getting Started"), t && p.current.state?.hidden && ge("Getting started is hidden. Bring it back from your account menu \u2192 Getting started.", { action: { label: "Undo", onClick: () => void xe(false) } });
  }, [F]), $e = a.useCallback(() => {
    ne(), ce(null), X(null), de(null), p.current.onHome || p.current.navigate(nr), Q(true), ue && fe(), p.current.state?.hidden ? xe(false) : Z();
  }, [fe, ne, ue, Z, xe]);
  a.useEffect(() => {
    U && j && $e();
  }, [U, j, $e]);
  const Yt = a.useCallback(() => {
    Q(false), ce(null), X(null), de(null);
  }, []);
  a.useEffect(() => {
    if (!Y) return;
    const t = () => {
      const { state: o, paused: l, maxChecklistOpen: v } = p.current;
      return S.current || !o || o.hidden || l ? (X(null), true) : v || Hr(Y.source === "tour" ? Y.id : null) ? false : (X(null), ce(Y.id), $n(Y.seen), qn(Y.source), Un(Y.more), Gn(Y.tourOnly), Q(false), Le.cardShown(Y.id, "done"), true);
    };
    if (t()) return;
    const s = window.setInterval(t, so);
    return () => window.clearInterval(s);
  }, [Y]);
  const Ue = a.useCallback(() => {
    const t = S.current;
    if (!t) return;
    const s = f(t.id), { state: o } = p.current, l = !!o && $(o, t.id) || Ce(s, t.stepIndex) && !Oe(s, t.stepIndex, t);
    he("target_gone"), l || ge(`${s.short} stopped. You can restart it from Getting Started.`);
  }, [f, he]);
  a.useEffect(() => q("skill_left_walkthrough", () => {
    const t = S.current;
    t && !Ce(f(t.id), t.stepIndex) && Ue();
  }), [f, Ue]);
  const Jt = a.useCallback((t, s) => {
    if (S.current !== t) return;
    const { id: o, stepIndex: l, seen: v, answer: _, replay: y, shown: m, home: I } = t, d = Array.from({ length: s - l - 1 }, (h, k) => l + 1 + k);
    R(o, s, { seen: v, answer: _, replay: y, home: I, shown: [...m ?? [], ...d] });
  }, [R]), it = a.useRef(null), Bt = !!P;
  a.useEffect(() => {
    if (!A || Bt) {
      it.current = null;
      return;
    }
    const t = `${A.id}:${A.stepIndex}`;
    if (it.current !== t) {
      if (it.current = t, et.current) {
        et.current = false;
        return;
      }
      Le.cardShown(A.id, f(A.id).steps[A.stepIndex].kind, A.stepIndex + 1, A.replay);
    }
  }, [f, A, Bt]);
  const Kt = new URLSearchParams(me).get("tab"), Vt = Kt ? `${z}?tab=${Kt}` : z, zt = a.useRef(Vt);
  zt.current = Vt;
  const Qt = a.useRef(z + me);
  Qt.current = z + me;
  const Yn = a.useMemo(() => ({ journeyRef: S, pageRef: zt, locationRef: Qt, advanceJourney: G, backJourney: qt, endJourney: Ue, continueJourney: Jt, setJourney: b, journeyPrimary: qe, journeyBack: We }), [G, qt, Ue, Jt, b, qe, We]), Xt = a.useCallback((t) => {
    const s = S.current, o = t.find((l) => l === s?.id);
    if (s && o && !s.replay) {
      const { steps: l } = f(o);
      if (mn(f(o), s.stepIndex) || l[s.stepIndex]?.afterTick) return;
      l[s.stepIndex]?.kind === "end" && l[s.stepIndex + 1]?.afterTick ? G(s) : K(o);
    }
  }, [f, G, K]), Zt = a.useRef(Xt);
  Zt.current = Xt;
  const en = a.useRef(0);
  a.useEffect(() => {
    if (!j || !Object.keys(B).length) return;
    const t = window.setInterval(() => {
      const s = Math.max(...Object.values(B)), o = Date.now();
      o - (s - In) > eo && o - en.current < to || (en.current = o, J().then((v) => {
        const _ = p.current.state, y = Date.now();
        if (_) {
          const d = Ne.current, h = S.current, k = ke.filter((w) => w in d && _.items[w] && (oe.current.has(w) || w === h?.id && Ce(f(w), h.stepIndex)));
          v && (oe.current = new Set(ke.filter((w) => w in d && !_.items[w]))), k.length && Zt.current(k);
        }
        const m = S.current, I = m ? Ne.current[m.id] : void 0;
        m?.parked && I !== void 0 && y >= I && !_?.items[m.id] && b(null), le((d) => {
          const h = Object.fromEntries(Object.entries(d).filter(([k, w]) => !_?.items[k] && y < w));
          return Object.keys(h).length === Object.keys(d).length ? d : h;
        });
      }));
    }, Zr);
    return () => window.clearInterval(t);
  }, [f, j, B, J, b]), a.useEffect(() => {
    j || b(null);
  }, [j, b]), a.useEffect(() => {
    const t = Object.entries(no).map(([d, h]) => q(d, (k) => {
      const { account: w } = p.current, E = k?.account;
      !w || E !== void 0 && E !== w || F(() => dr(h), "Could not update Getting Started");
    })), s = ro.map((d) => q(d, Z)), o = q("library_upload_started", () => {
      const d = S.current;
      if (d?.id !== "upload_pdfs") return;
      const k = f(d.id).steps.findIndex((w) => w.waitFor === "library_upload_started");
      d.stepIndex > k || G(d, { event: "library_upload_started" }, k + 1);
    }), l = q("draft_import_started", (d) => {
      const h = S.current;
      if (h?.id !== "import_draft") return;
      const k = f(h.id).steps.findIndex((w) => w.waitFor === "draft_import_started");
      h.stepIndex <= k && G(h, { event: "draft_import_started", payload: d }, k + 1);
    }), v = q("draft_import_opened", () => {
      const d = S.current;
      if (d?.id !== "import_draft" || !d.seen.draft_import_started) return;
      const h = f(d.id).steps.findIndex((k) => k.afterTick);
      d.stepIndex < h && G(d, { event: "draft_import_opened" }, h);
    }), _ = q("library_upload_landed", () => {
      const d = S.current;
      d?.id === "upload_pdfs" && d.seen.library_upload_started && b({ ...d, seen: { ...d.seen, library_upload_landed: true } });
    }), y = q("library_upload_without_pdf", () => {
      const d = S.current;
      d?.id !== "upload_pdfs" || f(d.id).steps[d.stepIndex].waitFor !== "library_upload_started" || b({ ...d, note: { kind: "back", text: "This tour reads PDFs. Choose a PDF, or use the sample.", at: Date.now() } });
    }), m = [["draft_import_failed", "import_draft", "draft_import_started", kr], ["library_upload_failed", "upload_pdfs", "library_upload_started", yr], ["answer_failed", "ask_question", "question_sent", mr], ["answer_failed", "follow_up", "follow_up_sent", vr], ["answer_failed", "literature_review", "question_sent", br]].map(([d, h, k, w]) => q(d, (E) => {
      const x = S.current, L = x?.id === h && !!E && [x.home, x.answer].some((D) => D && new URL(D, window.location.origin).pathname === E.path);
      if (d === "answer_failed" && !L && !E?.live || (oe.current.delete(h), le((D) => {
        if (!(h in D)) return D;
        const on = { ...D };
        return delete on[h], on;
      }), x?.id !== h || d === "answer_failed" && !L)) return;
      const T = f(h), ee = T.steps.findIndex((D) => D.waitFor === k);
      if (x.stepIndex <= ee) {
        b({ ...x, blocked: true });
        return;
      }
      const Pe = ze(T.steps[ee], x), Ge = !T.steps[ee].backIfGone || Pe && N(Pe) ? ee : pt(T, ee, x), He = { ...x.seen };
      delete He[k], b({ ...x, seen: He, stepIndex: Ge, target: null, missing: false, parked: false, note: { kind: "back", text: w, at: Date.now() }, shown: wt(x.shown, Ge), blocked: true });
    })), I = Object.entries(oo).map(([d, h]) => q(d, () => {
      const k = p.current.state, w = h.filter((L) => k && !k.items[L]);
      if (!p.current.account || !w.length) return;
      const E = Date.now() + In, x = w.filter((L) => !(L in Ne.current));
      x.forEach((L) => oe.current.add(L)), le((L) => ({ ...L, ...Object.fromEntries(w.map((T) => [T, E])) })), (async () => {
        if (await null, await Promise.all(De.current), !await J()) return;
        const L = p.current.state;
        x.filter((T) => L?.items[T]).forEach((T) => oe.current.delete(T));
      })();
    }));
    return () => [...t, ...s, ...I, ...m, _, o, y, l, v].forEach((d) => d());
  }, [f, F, Z, J, b, G]), a.useEffect(() => {
    if (!ue) return;
    const t = ["question_sent", "answer_settled"].map((s) => q(s, fe));
    return () => t.forEach((s) => s());
  }, [ue, fe]), a.useEffect(() => q("answer_settled", () => Tt(true)), []);
  const tn = i("concierge_support");
  a.useEffect(() => {
    if (tn) {
      Te(false);
      return;
    }
    if (!(!W?.auto_welcome || Me || M || ot.current || !(At || z === ye))) {
      if (ot.current = true, A || ve) {
        F(() => cn("started"));
        return;
      }
      Te(true), Je("getting_started_welcome_shown");
    }
  }, [W?.auto_welcome, tn, Me, M, At, z, A, ve, F]);
  const nn = a.useCallback((t) => {
    Te(false), F(() => cn(t), "Could not save your choice"), t === "skipped" ? Je("getting_started_welcome_skipped") : we(ke[0], "welcome");
  }, [F, we]), rn = a.useMemo(() => Object.fromEntries(Object.keys(B).filter((t) => !W?.items[t]).map((t) => [t, true])), [B, W?.items]), ct = !P && !!A && !A.parked && !A.snoozed, Jn = a.useMemo(() => ({ state: W, active: j, loading: Mt, phone: re, isOnboardingUiActive: tt || ct || ve || !!Se, guiding: ct, onHome: ie, isBoxOpen: ve, doneItem: P ? null : Se, doneSeen: Et, doneSource: Pt, doneTourOnly: Ot, doneMore: Ct, doneReward: !!Se && Se === Lt, openChecklist: $e, closeChecklist: Yt, setHidden: xe, welcomeOpen: tt, answerWelcome: nn, journey: P ? null : A, startJourney: we, restartJourney: Ft, showHiddenRun: Wt, stopJourney: he, skipStep: $t, snoozeJourney: Ut, showOffscreenTarget: Gt, takeMeThere: Ht, maxChecklist: H, journeyPrimary: qe, journeyBack: We, inProgress: rn, needsAnswer: ue }), [W, j, Mt, re, tt, ct, ie, ve, Se, Et, Pt, Ot, Ct, Lt, $e, Yt, xe, nn, P, A, we, Ft, Wt, he, $t, Ut, Gt, Ht, H, qe, We, rn, ue]);
  return sn.jsx(xt.Provider, { value: Jn, children: sn.jsx(Dn.Provider, { value: Me ? null : Yn, children: e }) });
}
function Lo() {
  return a.useContext(Dn);
}
function Co() {
  return a.useContext(xt)?.journey ?? null;
}
function Oo() {
  const e = a.useContext(xt);
  if (!e) throw new Error("useOnboarding must be used within an OnboardingProvider");
  return e;
}
export { Tn as A, Mr as B, ke as C, yo as D, bo as E, xo as F, Lo as G, So as H, En as I, Eo as J, Co as K, ho as L, O as M, ko as N, vn as O, mt as S, vo as a, Tr as b, Ar as c, Hr as d, C as e, N as f, _o as g, ae as h, $ as i, Qe as j, wo as k, vt as l, po as m, go as n, Gr as o, Po as p, Nr as q, Rr as r, ze as s, mo as t, Oo as u, ht as v, Ln as w, Dr as x, jr as y, Io as z };
