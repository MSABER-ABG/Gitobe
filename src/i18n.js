// Tiny bilingual layer (Arabic default, English). `t(key)` reads the current language; App remounts on a switch.
import { useSyncExternalStore } from "react";
import { EXTRA } from "./i18n-extra.js";
import { UI } from "./i18n-ui.js";

const KEY = "gitobe-lang";

const STR = {
  ar: {
    copy: "نسخ", copied: "تم النسخ", close: "إغلاق",
    "nav.section": "الأقسام", "nav.home": "الرئيسية", "nav.pipeline": "المراحل والبوابات", "nav.team": "فريق الوكلاء",
    "nav.architect": "المعماري", "nav.verify": "التحقق والإثبات", "nav.start": "ابدأ الاستخدام",
    "foot.note": "للاستخدام القانوني فقط: حلّل البرامج التي تملكها أو لديك تفويض بفحصها.",
    "foot.credit": "Gitobe طبقة تنظيم وتخطيط فوق REA (رخصة MIT). مشروع مستقل وغير تابع لـ REA.",
    "hdr.progress": "{n}/{total} مراحل", "hdr.rea": "مبني على REA",
    "src.rea": "REA", "src.provider": "محرك تحليل", "src.skill": "مهارة منشورة", "src.ext": "يُضاف من الخارج",
    "legal.title": "تنبيه قانوني:",
    "legal.text": "Gitobe أداة تنظيم للهندسة العكسية فوق REA. استخدمها فقط على برامج تملكها أو لديك تفويض صريح بفحصها، للبحث والتعليم والتشغيل البيني وحفظ البرمجيات. لا تستخدم نسخاً مقرصنة من الأدوات التجارية مثل IDA وHopper.",

    "home.chip": "فريق وكلاء متخصص للهندسة العكسية",
    "home.tag": "من برنامج مغلق إلى سورس كود قابل لإعادة البناء. فريق من الوكلاء يعمل عبر مراحل علمية محددة وبوابات تحقق، حتى يثبت أن البرنامج المُعاد توليده يطابق الأصل.",
    "home.cta1": "ابدأ المراحل", "home.cta2": "تعرّف على الفريق",
    "door.pipeline.h": "المراحل العشر", "door.pipeline.d": "من التفويض القانوني حتى إثبات التطابق. لكل مرحلة خطوات ومخرجات وبوابة خروج.",
    "door.team.h": "فريق الوكلاء", "door.team.d": "معماري ومنسّق ومتخصصون، لكل واحد مهمة ومخرجات وملكية واضحة.",
    "door.architect.h": "المعماري", "door.architect.d": "يستدعي المهارات من الخارج وينشئ وكيلاً جديداً لمهمة محددة عند وجود فجوة.",
    "door.verify.h": "إثبات النجاح", "door.verify.d": "قائمة قبول موزونة تحكم: هل تمت الهندسة العكسية فعلاً وهل السورس يعيد توليد البرنامج؟",
    "stat.phases": "مراحل", "stat.agents": "وكلاء", "stat.skills": "مهارات", "stat.targets": "أنواع أهداف", "stat.checks": "معايير قبول",
    "home.how": "كيف تعمل Gitobe",
    "how.1.h": "فوّض وحدّد النطاق", "how.1.d": "مسؤول الامتثال يوثّق ملكيتك أو تفويضك والغرض المشروع قبل لمس أي ملف.",
    "how.2.h": "حلّل بالأدلة", "how.2.d": "وكلاء التحليل يفحصون الهدف عبر REA ويسجلون كل استنتاج مع دليله ودرجة ثقته.",
    "how.3.h": "أعد بناء السورس", "how.3.d": "معيد البناء وكاتب المواصفة يحوّلان الأدلة إلى سورس ومواصفة سلوك نظيفة.",
    "how.4.h": "أثبت التطابق", "how.4.d": "المولّد يعيد بناء البرنامج من المواصفة وحدها، والمتحقق يقارنه بالأصل باختبارات تفاضلية.",
    "home.team": "الفريق في لمحة", "home.allTeam": "كل الوكلاء",
    "home.principles": "مبادئ التشغيل",
    "pr.p1.h": "الدليل أولاً", "pr.p1.d": "لا استنتاج بلا مرجع (ملف أو عنوان أو طلب شبكة). عند الشك تُكتب «غير محدد».",
    "pr.p2.h": "بوابات لا تخمينات", "pr.p2.d": "لا تنتقل مرحلة إلى التالية قبل استيفاء معايير خروجها.",
    "pr.p3.h": "إعادة توليد نظيفة", "pr.p3.d": "المواصفة وحدها تكفي وكيلاً جديداً لإعادة بناء البرنامج. هذا اختبار كفاية الهندسة العكسية.",
    "pr.p4.h": "الاستخدام القانوني", "pr.p4.d": "للبحث والتعليم والتشغيل البيني والحفظ، ولبرامج تملكها أو مخوَّل بفحصها.",
    "home.targets": "الأهداف المدعومة (حسب REA)",

    "pl.title": "المراحل والبوابات", "pl.sub": "اتبع المراحل بالترتيب. لا تُفتح المرحلة التالية قبل إغلاق بوابة السابقة.",
    "pl.reset": "تصفير التقدم", "pl.resetAsk": "هل تريد تصفير التقدم؟",
    "pl.targetName": "اسم الهدف", "pl.targetPh": "مثال: برنامج المحاسبة القديم v2", "pl.targetType": "نوع الهدف",
    "pl.progress": "التقدم الكلي",
    "pl.gateHard": "بوابة صارمة", "pl.gateStd": "بوابة عادية",
    "pl.steps": "الخطوات", "pl.rea": "كيف تُستخدم REA هنا", "pl.deliv": "المخرجات",
    "pl.exit": "معايير الخروج (البوابة)", "pl.locked": "مقفلة: أغلق بوابة «{phase}» أولاً.",
    "pl.gatePassed": "عبرت البوابة.", "pl.next": "المرحلة التالية", "pl.toVerify": "إلى صفحة التحقق",
    "pl.loop": "إذا فشلت البوابة: ارجع إلى «{phase}» وافتح تذكرة عيب بالسبب.",
    "pl.owner": "المسؤول", "pl.support": "الداعمون",
    "pl.prompt": "برومبت جاهز للوكيل", "pl.promptNote": "الصقه في وكيلك الذي سجّلت فيه REA. يتغير حسب الهدف والمرحلة.", "pl.copyPrompt": "نسخ البرومبت",

    "tm.title": "فريق الوكلاء", "tm.sub": "كل وكيل متخصص في مهمة واحدة. المنسّق يوزّع العمل، والمعماري يبني الفريق ويوسّعه عند الحاجة.",
    "tm.toArchitect": "إلى المعماري",
    "tm.protocol": "بروتوكول التشغيل",
    "tm.r1": "المعماري يصمّم الفريق مرة لكل هدف: يستدعي المهارات ويضيف الوكلاء الناقصين قبل التحليل.",
    "tm.r2": "المنسّق يوزّع المهام مرحلة بمرحلة ولا يسمح بتخطي أي بوابة.",
    "tm.r3": "كل وكيل يكتب استنتاجاته في سجل الأدلة بمرجع ودرجة ثقة.",
    "tm.r4": "مراجع الأدلة يرفض أي ادعاء بلا دليل ويعيده لصاحبه.",
    "tm.r5": "عند فشل بوابة تُفتح تذكرة عيب وتعود المهمة إلى المرحلة المسؤولة.",
    "tm.r6": "مسؤول الامتثال له حق النقض في أي مرحلة إذا خرج العمل عن النطاق أو التفويض.",
    "tm.allPhases": "كل المراحل", "tm.phases": "المراحل", "tm.custom": "وكيل أنشأه المعماري",
    "tm.mission": "المهمة", "tm.owns": "المراحل", "tm.skills": "المهارات", "tm.outputs": "المخرجات", "tm.handoff": "يسلّم إلى",

    "ar.title": "المعماري", "ar.sub": "يحلّل الهدف، يستدعي المهارات المناسبة من الخارج، وينشئ وكيلاً جديداً لمهمة محددة عند وجود فجوة.",
    "ar.how1": "يحدد نوع الهدف", "ar.how2": "يستدعي المهارات والمحركات", "ar.how3": "يكتشف الفجوات", "ar.how4": "ينشئ وكيلاً ويسلّم للمنسّق",
    "ar.step1": "اختر نوع الهدف",
    "ar.recalled": "مهارات مستدعاة", "ar.addOutside": "تُضاف من الخارج عند الحاجة",
    "ar.gap": "فجوة مكتشفة", "ar.gapd": "لا يوجد وكيل مدمج متخصص في «{target}». يقترح المعماري إنشاء:",
    "ar.spawn": "إنشاء الوكيل", "ar.spawned": "تم إنشاؤه",
    "ar.custom": "الوكلاء الذين أنشأهم المعماري", "ar.none": "لا وكلاء مخصصين بعد. أنشئ المتخصص المقترح أو صمّم وكيلاً بنفسك أدناه.", "ar.delete": "حذف",
    "ar.builder": "منشئ الوكلاء",
    "ar.f.name": "اسم الوكيل", "ar.f.namePh": "مثال: محلل بروتوكول الطباعة",
    "ar.f.mission": "المهمة المحددة", "ar.f.missionPh": "مهمة واحدة واضحة يتخصص فيها الوكيل",
    "ar.f.phase": "المرحلة", "ar.f.skills": "المهارات", "ar.f.outputs": "المخرجات (سطر لكل مخرج)", "ar.f.outputsPh": "مواصفة البروتوكول\nمخطط الحالات",
    "ar.f.done": "متى تُعتبر المهمة منتهية", "ar.f.donePh": "مثال: كل رسالة مسجلة مفسَّرة",
    "ar.create": "إنشاء الوكيل", "ar.preview": "مواصفة الوكيل (YAML)",
    "ar.previewNote": "انسخ المواصفة إلى وكيلك أو إلى ملف تعريف الوكلاء الفرعيين لديك. الوكيل المُنشأ يظهر أيضاً في صفحة الفريق.",
    "ar.registry": "سجل المهارات", "ar.all": "الكل",
    "ar.registryNote": "«يُضاف من الخارج» قدرات يستدعيها المعماري من أدواتك أو من مهارات المجتمع عند الحاجة. REA والمحركات المذكورة هي ما يوثقه مستودع REA.",

    "vf.title": "التحقق والإثبات", "vf.sub": "قائمة قبول موزونة تقرر هل تمت الهندسة العكسية فعلاً، وهل السورس الناتج يعيد توليد البرنامج. البنود الإلزامية وزنها ثلاثة أضعاف.",
    "vf.v.ok": "مُعتمد", "vf.v.ok.t": "تمت الهندسة العكسية وأُثبت التطابق", "vf.v.ok.d": "كل البنود الإلزامية مستوفاة والدرجة 90% فأكثر. السورس يعيد توليد البرنامج بدليل.",
    "vf.v.partial": "جزئي", "vf.v.partial.t": "تقدم جيد لكن الإثبات غير مكتمل", "vf.v.partial.d": "أكمل البنود الإلزامية الناقصة قبل اعتماد النتيجة.",
    "vf.v.no": "غير مُثبت", "vf.v.no.t": "لا يمكن الادعاء بنجاح الهندسة العكسية بعد", "vf.v.no.d": "الأدلة غير كافية. عُد إلى المراحل وأكمل بواباتها.",
    "vf.missing": "بنود إلزامية ناقصة ({n}):",
    "vf.phasesWarn": "المراحل المغلقة {n} من {total}.", "vf.openPipeline": "افتح المراحل",
    "vf.must": "إلزامي",
    "vf.rule": "الاعتماد يتطلب: كل البنود الإلزامية + درجة 90% فأكثر. التقدم محفوظ في متصفحك فقط.",

    "st.title": "ابدأ الاستخدام", "st.sub": "كيف تستخدم Gitobe مع REA خطوة بخطوة، من التثبيت حتى أول تحقيق.",
    "st.roles": "من يفعل ماذا؟",
    "st.roleG": "تخطيط وتنسيق: المراحل والبوابات وفريق الوكلاء وبرومبتات جاهزة وقائمة قبول. لا تُشغّل التحليل بنفسها.",
    "st.roleR": "المحرك: يعمل داخل وكيل البرمجة لديك (عبر MCP أو الطرفية) ويفحص الهدف على جهازك ويعيد الأدلة والقيود.",
    "st.stepsTitle": "الخطوات",
    "st.s1": "ثبّت Node.js", "st.s1d": "REA تحتاج Node.js. راجع دليل التثبيت في rea.tools.",
    "st.s2": "شغّل إعداد REA", "st.s2d": "من مجلد موثوق خارج المشروع الذي ستحلله. اختر وكيلك ووافق على خطة الإعداد؛ يأخذ نسخة احتياطية من إعداداتك أولاً.",
    "st.s3": "أعد تشغيل الوكيل", "st.s3d": "حتى تظهر أدوات REA لدى الوكيل.",
    "st.s4": "اختر محرك التحليل الأصلي (اختياري)", "st.s4d": "للثنائيات الأصلية استخدم Hopper أو Ghidra أو IDA أو Kuna. يمكن للإعداد تثبيت Hopper بعد أن يسألك. التزم بترخيص كل أداة.",
    "st.s5": "شغّل المراحل من Gitobe", "st.s5d": "افتح صفحة المراحل، اختر نوع الهدف، وانسخ برومبت كل مرحلة إلى وكيلك. لا تنتقل قبل إغلاق البوابة.",
    "st.s6": "أو استخدم الطرفية مباشرة", "st.s6d": "نفس التحليل من سطر الأوامر. مثال لتطبيق JavaScript:",
    "st.s7": "حدّث لاحقاً", "st.s7d": "أعد تشغيل الإعداد بآخر إصدار، أو اطلب من وكيلك تحديث REA.",
    "st.go": "افتح المراحل",
    "st.l1": "دليل البدء", "st.l2": "أول تحقيق", "st.l3": "الأسئلة الشائعة", "st.l4": "مستودع REA",
  },
  en: {
    copy: "Copy", copied: "Copied", close: "Close",
    "nav.section": "Sections", "nav.home": "Home", "nav.pipeline": "Pipeline & Gates", "nav.team": "Agent Team",
    "nav.architect": "Architect", "nav.verify": "Verification", "nav.start": "Get started",
    "foot.note": "Lawful use only: analyze software you own or are authorized to examine.",
    "foot.credit": "Gitobe is a planning and coordination layer on top of REA (MIT). An independent project, not affiliated with REA.",
    "hdr.progress": "{n}/{total} phases", "hdr.rea": "Powered by REA",
    "src.rea": "REA", "src.provider": "Analysis engine", "src.skill": "Published skill", "src.ext": "Added from outside",
    "legal.title": "Legal notice:",
    "legal.text": "Gitobe organizes reverse-engineering work on top of REA. Use it only on software you own or are explicitly authorized to examine, for research, education, interoperability and software preservation. Do not use cracked copies of commercial tools such as IDA and Hopper.",

    "home.chip": "A specialist agent team for reverse engineering",
    "home.tag": "From a closed program to rebuildable source code. A team of agents works through defined scientific phases and verification gates until the regenerated program is proven to match the original.",
    "home.cta1": "Start the pipeline", "home.cta2": "Meet the team",
    "door.pipeline.h": "The 10 phases", "door.pipeline.d": "From legal authorization to proof of parity. Every phase has steps, deliverables and an exit gate.",
    "door.team.h": "Agent team", "door.team.d": "An architect, a coordinator and specialists, each with a clear mission, outputs and ownership.",
    "door.architect.h": "The Architect", "door.architect.d": "Recalls skills from outside and creates a new agent for a specific task when a gap appears.",
    "door.verify.h": "Proof of success", "door.verify.d": "A weighted acceptance checklist that decides: was the program really reverse engineered, and does the source regenerate it?",
    "stat.phases": "Phases", "stat.agents": "Agents", "stat.skills": "Skills", "stat.targets": "Target types", "stat.checks": "Acceptance checks",
    "home.how": "How Gitobe works",
    "how.1.h": "Authorize & scope", "how.1.d": "The Compliance Officer records your ownership or authorization and lawful purpose before any file is touched.",
    "how.2.h": "Analyze with evidence", "how.2.d": "Analysis agents inspect the target through REA and log every conclusion with its evidence and confidence.",
    "how.3.h": "Rebuild the source", "how.3.d": "The Reconstructor and Spec Writer turn evidence into source code and a clean behaviour spec.",
    "how.4.h": "Prove parity", "how.4.d": "The Builder regenerates the program from the spec alone, and the Verifier compares it with the original in differential tests.",
    "home.team": "The team at a glance", "home.allTeam": "All agents",
    "home.principles": "Operating principles",
    "pr.p1.h": "Evidence first", "pr.p1.d": "No conclusion without a reference (file, address or network request). When unsure, write “undetermined”.",
    "pr.p2.h": "Gates, not guesses", "pr.p2.d": "No phase moves on before its exit criteria are met.",
    "pr.p3.h": "Clean regeneration", "pr.p3.d": "The spec alone must be enough for a fresh agent to rebuild the program. That is the test that the reverse engineering was sufficient.",
    "pr.p4.h": "Lawful use", "pr.p4.d": "For research, education, interoperability and preservation, on software you own or are authorized to examine.",
    "home.targets": "Supported targets (per REA)",

    "pl.title": "Pipeline & Gates", "pl.sub": "Follow the phases in order. The next phase stays locked until the previous gate is closed.",
    "pl.reset": "Reset progress", "pl.resetAsk": "Reset progress?",
    "pl.targetName": "Target name", "pl.targetPh": "e.g. Legacy accounting app v2", "pl.targetType": "Target type",
    "pl.progress": "Overall progress",
    "pl.gateHard": "Hard gate", "pl.gateStd": "Standard gate",
    "pl.steps": "Steps", "pl.rea": "How REA is used here", "pl.deliv": "Deliverables",
    "pl.exit": "Exit criteria (the gate)", "pl.locked": "Locked: close the “{phase}” gate first.",
    "pl.gatePassed": "Gate passed.", "pl.next": "Next phase", "pl.toVerify": "Go to verification",
    "pl.loop": "If the gate fails: go back to “{phase}” and open a defect ticket with the reason.",
    "pl.owner": "Owner", "pl.support": "Support",
    "pl.prompt": "Ready-made agent prompt", "pl.promptNote": "Paste it into your agent that has REA registered. It changes with the target and phase.", "pl.copyPrompt": "Copy prompt",

    "tm.title": "Agent Team", "tm.sub": "Each agent specializes in one task. The Coordinator dispatches the work; the Architect builds and extends the team when needed.",
    "tm.toArchitect": "Go to the Architect",
    "tm.protocol": "Operating protocol",
    "tm.r1": "The Architect designs the team once per target: it recalls skills and adds missing agents before analysis starts.",
    "tm.r2": "The Coordinator dispatches work phase by phase and never lets a gate be skipped.",
    "tm.r3": "Every agent writes its conclusions to the evidence ledger with a reference and a confidence level.",
    "tm.r4": "The Evidence Auditor rejects any claim without evidence and sends it back.",
    "tm.r5": "When a gate fails, a defect ticket is opened and the work returns to the responsible phase.",
    "tm.r6": "The Compliance Officer holds a veto at any phase if the work leaves the scope or authorization.",
    "tm.allPhases": "All phases", "tm.phases": "Phases", "tm.custom": "Created by the Architect",
    "tm.mission": "Mission", "tm.owns": "Phases", "tm.skills": "Skills", "tm.outputs": "Outputs", "tm.handoff": "Hands off to",

    "ar.title": "The Architect", "ar.sub": "Analyzes the target, recalls the right skills from outside, and creates a new agent for a specific task when there is a gap.",
    "ar.how1": "Identifies the target type", "ar.how2": "Recalls skills and engines", "ar.how3": "Finds the gaps", "ar.how4": "Creates an agent and hands over to the Coordinator",
    "ar.step1": "Choose the target type",
    "ar.recalled": "Recalled skills", "ar.addOutside": "Added from outside when needed",
    "ar.gap": "Gap detected", "ar.gapd": "No built-in agent specializes in “{target}”. The Architect proposes creating:",
    "ar.spawn": "Create the agent", "ar.spawned": "Created",
    "ar.custom": "Agents created by the Architect", "ar.none": "No custom agents yet. Create the proposed specialist or design your own below.", "ar.delete": "Delete",
    "ar.builder": "Agent builder",
    "ar.f.name": "Agent name", "ar.f.namePh": "e.g. Print protocol analyst",
    "ar.f.mission": "Specific mission", "ar.f.missionPh": "One clear task the agent specializes in",
    "ar.f.phase": "Phase", "ar.f.skills": "Skills", "ar.f.outputs": "Outputs (one per line)", "ar.f.outputsPh": "Protocol specification\nState diagram",
    "ar.f.done": "Done when", "ar.f.donePh": "e.g. every recorded message is explained",
    "ar.create": "Create the agent", "ar.preview": "Agent spec (YAML)",
    "ar.previewNote": "Copy the spec into your agent or your sub-agent definitions. The created agent also appears on the Team page.",
    "ar.registry": "Skill registry", "ar.all": "All",
    "ar.registryNote": "“Added from outside” are capabilities the Architect brings in from your tools or community skills when needed. REA and the engines listed are those documented by the REA repository.",

    "vf.title": "Verification & Proof", "vf.sub": "A weighted acceptance checklist that decides whether the program was really reverse engineered and whether the resulting source regenerates it. Mandatory items weigh three times as much.",
    "vf.v.ok": "Verified", "vf.v.ok.t": "Reverse engineered, and parity is proven", "vf.v.ok.d": "All mandatory items are met and the score is 90% or higher. The source regenerates the program, with evidence.",
    "vf.v.partial": "Partial", "vf.v.partial.t": "Good progress, but the proof is incomplete", "vf.v.partial.d": "Finish the missing mandatory items before accepting the result.",
    "vf.v.no": "Not proven", "vf.v.no.t": "You cannot claim success yet", "vf.v.no.d": "The evidence is not enough. Go back to the phases and close their gates.",
    "vf.missing": "Missing mandatory items ({n}):",
    "vf.phasesWarn": "{n} of {total} phases closed.", "vf.openPipeline": "Open the pipeline",
    "vf.must": "mandatory",
    "vf.rule": "Acceptance requires all mandatory items plus a score of 90% or higher. Progress is saved in your browser only.",

    "st.title": "Get started", "st.sub": "How to use Gitobe with REA, step by step, from installation to your first investigation.",
    "st.roles": "Who does what?",
    "st.roleG": "Planning and coordination: phases, gates, the agent team, ready-made prompts and an acceptance checklist. It does not run the analysis itself.",
    "st.roleR": "The engine: runs inside your coding agent (via MCP or the terminal), inspects the target on your machine and returns evidence and limitations.",
    "st.stepsTitle": "Steps",
    "st.s1": "Install Node.js", "st.s1d": "REA needs Node.js. See the install guide on rea.tools.",
    "st.s2": "Run REA setup", "st.s2d": "From a trusted folder outside the project you will analyze. Choose your agent and approve the setup plan; it backs up your existing configuration first.",
    "st.s3": "Restart your agent", "st.s3d": "So the REA tools show up in the agent.",
    "st.s4": "Pick a native analysis engine (optional)", "st.s4d": "For native binaries use Hopper, Ghidra, IDA or Kuna. Setup can install Hopper after asking you. Respect each tool's licence.",
    "st.s5": "Run the phases from Gitobe", "st.s5d": "Open the Pipeline page, choose the target type and copy each phase's prompt into your agent. Do not move on before the gate is closed.",
    "st.s6": "Or use the terminal directly", "st.s6d": "The same analysis from the command line. Example for a JavaScript app:",
    "st.s7": "Update later", "st.s7d": "Run setup again with the latest version, or ask your agent to update REA.",
    "st.go": "Open the pipeline",
    "st.l1": "Setup guide", "st.l2": "First investigation", "st.l3": "FAQ", "st.l4": "REA repository",
  },
};

Object.assign(STR.ar, EXTRA.ar);
Object.assign(STR.en, EXTRA.en);
Object.assign(STR.ar, UI.ar);
Object.assign(STR.en, UI.en);

let lang = "ar";
try { lang = localStorage.getItem(KEY) === "en" ? "en" : "ar"; } catch { /* ignore */ }
const subs = new Set();

function apply() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
}
apply();

export const getLang = () => lang;
export function setLang(next) {
  if (next === lang) return;
  lang = next;
  try { localStorage.setItem(KEY, next); } catch { /* ignore */ }
  apply();
  subs.forEach((f) => f());
}
export function useLang() {
  return useSyncExternalStore((cb) => { subs.add(cb); return () => subs.delete(cb); }, getLang);
}

export function t(key, vars) {
  let s = STR[lang][key] ?? STR.en[key] ?? key;
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.replaceAll(`{${k}}`, String(v));
  return s;
}

// Pick the current language out of a { ar, en } pair (or pass a plain string through).
export const L = (o) => (o == null ? "" : typeof o === "string" ? o : o[lang] ?? o.en ?? "");
