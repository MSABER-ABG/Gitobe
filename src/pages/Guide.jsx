import React from "react";
import { L } from "../i18n.js";
import Home from "./Home.jsx";
import Pipeline from "./Pipeline.jsx";
import Team from "./Team.jsx";
import Architect from "./Architect.jsx";
import Verify from "./Verify.jsx";
import Arch from "./Arch.jsx";
import Start from "./Start.jsx";

const T = (ar, en) => ({ ar, en });
// The seven reference pages that used to fill the sidebar now live as tabs of one page.
export const TABS = [
  ["about", T("نظرة عامة", "Overview"), Home],
  ["pipeline", T("المراحل والبوابات", "Phases & gates"), Pipeline],
  ["team", T("فريق الوكلاء", "Agent team"), Team],
  ["architect", T("المعماري", "Architect"), Architect],
  ["verify", T("التحقق والإثبات", "Verification"), Verify],
  ["arch", T("المعمارية والأدوات", "Architecture & tools"), Arch],
  ["start", T("ابدأ الاستخدام", "Get started"), Start],
];

export default function Guide({ tab }) {
  const cur = TABS.find((x) => x[0] === tab) || TABS[0];
  const Page = cur[2];
  return (
    <div className="guide">
      <div className="tabbar" role="tablist">
        {TABS.map(([id, name]) => (
          <a key={id} role="tab" aria-selected={id === cur[0]} href={`#/guide/${id}`} className={id === cur[0] ? "on" : ""}>{L(name)}</a>
        ))}
      </div>
      <Page />
    </div>
  );
}
