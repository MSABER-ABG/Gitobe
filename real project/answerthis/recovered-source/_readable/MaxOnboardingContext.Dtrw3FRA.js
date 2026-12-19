import { a as O, aW as f, j as w } from "./index.B4KJdnIm.js";
import { r as e } from "./utils.B3KshGJL.js";
const T = { amIntroSeen: "max_am_intro_seen", welcomeSeen: "max_welcome_seen", onboardingCoachSeen: "max_onboarding_coach_seen" }, b = e.createContext(void 0), I = ({ children: t }) => {
  const { can: a } = O(), { isStepCompleted: h, isDataFetched: k, getMaxCompletedCount: _, getMaxTotal: S } = f(), [c, o] = e.useState(false), [r, l] = e.useState(null), i = e.useCallback(() => o(true), []), u = e.useCallback(() => o(false), []), x = e.useCallback(() => o((n) => !n), []), m = e.useCallback((n) => {
    o(false), l(n);
  }, []), p = e.useCallback(() => l(null), []), C = a("concierge_support") && k && !h(T.welcomeSeen), s = a("concierge_support"), d = s ? _() : 0, M = s ? S() : 0, g = e.useMemo(() => ({ applies: s, completed: d, total: M }), [s, d, M]), v = e.useMemo(() => ({ isChecklistOpen: c, openChecklist: i, closeChecklist: u, toggleChecklist: x, isWelcomePending: C, activeMaxTour: r, startMaxTour: m, stopMaxTour: p, checklistCount: g }), [c, i, u, x, C, r, m, p, g]);
  return w.jsx(b.Provider, { value: v, children: t });
}, P = () => {
  const t = e.useContext(b);
  if (t === void 0) throw new Error("useMaxOnboarding must be used within a MaxOnboardingProvider");
  return t;
};
export { T as M, I as a, P as u };
