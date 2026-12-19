// Candidate skills suggested from SkillsClaude. Nothing here is installed or attached to an agent.
// Each entry was cloned read-only to D:\dev\skills-vetting, scanned automatically (network calls, process spawning,
// obfuscation, credential access, hidden unicode, prompt-injection phrases) and then read by hand. Nothing was executed.
// verdict: review | reject | conditional | accept
const T = (ar, en) => ({ ar, en });
// adopted: true means the text was copied into agent-skills/ (hash recorded in SOURCES.md) and attached to agents in data.js.
export const CANDIDATES = [
  { id: "binary-analysis-patterns", adopted: true, name: "binary-analysis-patterns", repo: "wshobson/agents · sickn33/agentic-awesome-skills", verdict: "accept",
    summary: T("نصوص مرجعية فقط: أنماط التجميع (x86-64 وARM) وتدفق التحكم وبنى البيانات وسكربتات Ghidra/IDA كأمثلة. قرأتُ النسختين كاملتين (SKILL.md و references/details.md).", "Reference text only: assembly patterns (x86-64, ARM), control flow, data structures, Ghidra/IDA scripting examples. Both copies read in full (SKILL.md and references/details.md)."),
    findings: [
      T("لا يوجد أي أمر شبكة أو تنفيذ أو تثبيت أو وصول إلى مفاتيح. الكتل البرمجية أمثلة تعليمية داخل Markdown.", "No network, execution, install or credential access. Code blocks are teaching examples inside Markdown."),
      T("لا أحرف مخفية ولا تعليقات HTML ولا عبارات تحاول توجيه الوكيل. نسخة sickn33 تضيف حدود تحليل (تحليل الملفات كبيانات خاملة وعدم التشغيل خارج بيئة معزولة).", "No hidden characters, HTML comments or phrases that steer the agent. The sickn33 copy adds analysis boundaries (treat files as inert data; run only in an isolated sandbox)."),
      T("وسم risk: critical في الواجهة الأمامية هو تصنيف ذاتي للموضوع، وليس سلوكًا في الملف.", "The 'risk: critical' front-matter tag is a self-label of the topic, not behaviour in the file."),
    ],
    use: T("معتمدة (بموافقتك). نُسخت نسخة wshobson إلى agent-skills/ وربطت بالمحلّل الثابت.", "Adopted (with your approval). The wshobson copy is in agent-skills/ and attached to the Static analyst.") },

  { id: "clone-audit", adopted: true, name: "clone-audit", repo: "nexu-io/open-design (plugins/community/clone-audit-mrlv3nl4)", verdict: "accept",
    summary: T("مهارة نصية من 100 سطر تفحص نسخة الموقع: الأصول والخطوط، وسكربتات التتبع، وبقايا العلامة الأصلية واللغة، والـTODO، والروابط الخارجية. قرأتُ SKILL.md وملفي open-design.json وprovenance.json والمرجع.", "A 100-line text skill that audits a site copy: assets and fonts, tracking scripts, source-brand and language residue, TODOs, external links. Read SKILL.md, open-design.json, provenance.json and the reference."),
    findings: [
      T("لا سكربتات ولا اتصالات. الصلاحية الوحيدة المعلنة هي prompt:inject أي إضافة النص إلى التعليمات.", "No scripts and no connections. The only declared capability is prompt:inject (adds the text to the prompt)."),
      T("تنص المهارة نفسها على: لا تنفّذ شيفرة مشروع غير موثوقة ولا تثبّت حزمًا ولا تطلب الشبكة دون إذن.", "The skill itself says: do not run untrusted project code, install packages or use the network without authorization."),
      T("مصدرها مجتمعي (مؤلف مجهول)، لكن المحتوى كله مقروء ولا يحتوي ما يُقلق. الملف المرجعي مخرجات تدقيق قديمة لموقع آخر.", "Community-authored (unknown author), but all content is read and nothing concerning. The reference file is an old audit output for another site."),
    ],
    use: T("معتمدة (بموافقتك) وربطت بالمدقق البصري ووكيل التحقق.", "Adopted (with your approval) and attached to the Visual Checker and the Verifier.") },

  { id: "trailmark-structural", name: "trailmark-structural", repo: "trailofbits/skills (plugins/trailmark)", verdict: "conditional",
    summary: T("يبني رسم بنية الشيفرة (hotspots وtaint وblast radius) عبر مكتبة trailmark. قرأتُ SKILL.md كاملًا (168 سطرًا). تحلل المصدر البرمجي وليس الملفات الثنائية.", "Builds a code-structure graph (hotspots, taint, blast radius) with the trailmark library. SKILL.md read in full (168 lines). It analyses source code, not binaries."),
    findings: [
      T("النص نظيف: يمنع صراحة pip install وgit clone وأي تثبيت، ويطلب من المستخدم تثبيت المكتبة بنفسه.", "Clean text: explicitly forbids pip install, git clone or any install; the user must install the library."),
      T("أوامر Python تقرأ المجلد المحدد فقط وتطبع JSON. لا اتصال ولا كتابة.", "Python snippets only read the target folder and print JSON. No connections, no writes."),
      T("المخاطرة الباقية: حزمة trailmark نفسها غير مفحوصة. لم أنزّلها ولم أقرأ كودها.", "Remaining risk: the trailmark package itself is not audited. I did not download or read its code."),
    ],
    use: T("النص مقبول. لا نثبّت حزمة trailmark قبل فحص كودها. وهي مفيدة لتحليل مصدر مستخرج (JS بعد فك الـminify) لا للبرامج الثنائية.", "Text accepted. We do not install the trailmark package until its code is audited. Useful on extracted source (de-minified JS), not for binaries.") },

  { id: "debugging", name: "debugging", repo: "code-yeongyu/oh-my-openagent (packages/shared-skills)", verdict: "conditional",
    summary: T("منهج تصحيح بالفرضيات، مع مراجع لكل بيئة تشغيل وأدوات (Ghidra وFrida وpwndbg). قرأتُ SKILL.md كاملًا و dap.mjs كاملًا (378 سطرًا) ومسحتُ بقية المراجع آليًا.", "A hypothesis-driven debugging method with per-runtime references and tools (Ghidra, Frida, pwndbg). SKILL.md and dap.mjs (378 lines) read in full; the other references scanned automatically."),
    findings: [
      T("dap.mjs عميل DAP عادي: يفتح اتصالًا محليًا أو يشغّل المحوّل الذي يحدده الوكيل. لا مضيفات خارجية مكتوبة داخله ولا تشفير ولا قراءة متغيرات حساسة.", "dap.mjs is a plain DAP client: a local socket or the adapter the agent names. No hard-coded remote hosts, no encoding, no sensitive env reads."),
      T("المراجع تأمر بتثبيت أدوات معروفة (frida-tools وpwntools وghidra) عبر pip/brew. هذا تثبيت بقرار الوكيل ويحتاج موافقتك في كل مرة.", "References tell the agent to install well-known tools (frida-tools, pwntools, ghidra) via pip/brew. That is an agent-initiated install and needs your approval each time."),
      T("تشغيل برنامج مجهول تحت المنقّح يعني تنفيذه. يجب أن يتم داخل بيئة معزولة بلا بيانات اعتماد.", "Debugging an unknown program executes it. That must happen in an isolated sandbox without credentials."),
      T("نصها يوجب أدوات غير موجودة عندنا (omowright و team mode debug-squad)، فلا فائدة من استنساخ تلك الأسطر.", "Its text mandates tools we do not have (omowright, debug-squad team mode), so those lines are dead weight."),
    ],
    use: T("المنهجية آمنة وتصلح للمدقق والمتتبع. نأخذ المراجع المنهجية فقط، لا dap.mjs ولا أي تثبيت، حتى تطلب ذلك.", "The method is safe and fits the Checker and Tracer. Take the methodology references only, no dap.mjs and no installs, until you ask.") },

  { id: "protocol-reverse-engineering", adopted: true, name: "protocol-reverse-engineering", repo: "wshobson/agents (plugins/reverse-engineering)", verdict: "accept",
    summary: T("البديل المناسب لـ protocol-reverse. قرأتُ SKILL.md (243 سطرًا) والمرجعين references/protocol-documentation.md و references/binary-encryption-analysis.md كاملة.", "The suitable replacement for protocol-reverse. SKILL.md (243 lines) and both references (protocol-documentation.md, binary-encryption-analysis.md) read in full."),
    findings: [
      T("توثيق عام لأدوات معروفة (Wireshark وtshark وtcpdump وmitmproxy وScapy وBoofuzz) مع قوالب توثيق ومحلّل Lua وتحليل إنتروبيا. لا اتصالات ولا إخفاء ولا عبارات تضغط على الوكيل.", "Generic documentation for well-known tools (Wireshark, tshark, tcpdump, mitmproxy, Scapy, Boofuzz) plus spec templates, a Lua dissector and entropy analysis. No connections, obfuscation or phrases pressuring the agent."),
      T("أمثلة Scapy تعيد إرسال الحزم وBoofuzz يرسل مدخلات عشوائية إلى هدف: اختبار نشط يلزمه تفويض مكتوب. لا يُنفَّذ أي منها من Gitobe.", "The Scapy examples replay packets and Boofuzz sends fuzzed input to a target: active testing that needs written authorization. Gitobe runs none of it."),
    ],
    use: T("معتمدة كمرجع نصي. وبنينا فوقها محلّل Gitobe الداخلي (server/protocol.mjs) الذي يعمل على ما سجّله Gitobe فعلًا.", "Adopted as a text reference. Gitobe's own analyzer (server/protocol.mjs) is built on top and works on what Gitobe actually recorded.") },

  { id: "binary-ninja-reverse", name: "binary-ninja-reverse", repo: "zhaoxuya520/reverse-skill (+ fosdickio/binary_ninja_mcp)", verdict: "reject",
    summary: T("مهارة قصيرة تدير Binary Ninja عبر جسر MCP. قرأتُ SKILL.md كاملًا، وحزمة npm المنشورة binary-ninja-mcp@1.0.0 كاملة (client وindex وtools)، وفحصتُ إضافة Binary Ninja.", "A short skill driving Binary Ninja through an MCP bridge. SKILL.md read in full, the published npm package binary-ninja-mcp@1.0.0 read in full (client, index, tools), and the Binary Ninja plugin scanned."),
    findings: [
      T("الحزمة تطابق مصدر الريبو، لكن ناشرها على npm حساب مختلف (cx330.tw) عن صاحب الريبو (fosdickio). الكود نفسه نظيف: وسيط HTTP إلى localhost لا غير، يستورد zod وaxios وMCP SDK فقط.", "The package matches the repo source, but its npm publisher (cx330.tw) differs from the repo owner (fosdickio). The code itself is clean: an HTTP proxy to localhost, importing only zod, axios and the MCP SDK."),
      T("إضافة Binary Ninja تفتح خادم HTTP محليًا برأس Access-Control-Allow-Origin: * ونقاط نهاية للتعديل (patch وrename). أي صفحة ويب مفتوحة في متصفحك يمكنها نظريًا مخاطبته.", "The Binary Ninja plugin opens a local HTTP server with Access-Control-Allow-Origin: * and mutating endpoints (patch, rename). Any web page open in your browser could in principle talk to it."),
      T("الإضافة تشغّل subprocess وتنشئ بيئة venv وتثبّت requirements تلقائيًا، وفي الريبو سكربت باسم setup_claude_desktop.py يبدو أنه يكتب إعداد Claude Desktop (لم أقرأه سطرًا سطرًا).", "The plugin spawns subprocesses, creates a venv, auto-installs requirements, and the repo has a setup_claude_desktop.py that appears to write Claude Desktop's config (not read line by line)."),
      T("المهارة تأمر بـ npx -y دون ضمان سلامة الاعتماديات المتفرعة (axios بنطاق ^1.7).", "The skill uses npx -y with no pin on transitive dependencies (axios ^1.7)."),
      T("Binary Ninja برنامج تجاري مدفوع لا نملكه، والمشروع لا يحتاجه.", "Binary Ninja is paid commercial software we do not have, and the project does not need it."),
    ],
    use: T("مرفوضة لـ Gitobe. لا حاجة لها، وتضيف سطح هجوم محليًا. تُراجَع فقط إن امتلكتَ ترخيص Binary Ninja وطلبتها.", "Rejected for Gitobe: not needed and it adds a local attack surface. Revisit only if you own a Binary Ninja license and ask for it.") },

  { id: "binary-diff", name: "binary-diff", repo: "zhaoxuya520/reverse-skill", verdict: "reject",
    summary: T("ترحيل الرموز بين إصدارين عبر نموذج لغوي. قرأتُ SKILL.md (315 سطرًا) وprompt-template.md (174 سطرًا) كاملين.", "Symbol migration across versions using an LLM. SKILL.md (315 lines) and prompt-template.md (174 lines) read in full."),
    findings: [
      T("التصميم يرسل التفكيك والشيفرة المفكوكة للبرنامج إلى واجهات خارجية (DeepSeek وOpenAI وغيرهما) بمفتاح API. هذا تسريب مقصود للشيفرة المحلّلة، قد تكون ملكًا لغيرك.", "By design it sends the disassembly and decompiled code of the target to third-party APIs (DeepSeek, OpenAI, others) with an API key. That is an intentional leak of the analysed code, which may belong to someone else."),
      T("أول سطر في المهارة يفرض قراءة ملف يؤكد للوكيل أن العملية «مصرّح بها». هذا ضغط على حكم الوكيل وليس معلومة.", "The first step forces the agent to read a file that tells it the operation is 'already authorized'. That is pressure on the agent's judgement, not information."),
      T("تعتمد على سكربتات المستودع الأم (case-init.ps1) غير الموجودة إن أخذنا المهارة وحدها.", "Depends on the parent repo's scripts (case-init.ps1), which would not exist if only the skill were taken."),
      T("الكود المضمن Python بسيط (httpx وyaml) بلا إخفاء.", "The embedded Python is simple (httpx, yaml) with no obfuscation."),
    ],
    use: T("مرفوضة كما هي. الفكرة مفيدة (مطابقة دالة قديمة بجديدة)، ويمكن تنفيذها محليًا داخل Gitobe دون إرسال شيء لطرف ثالث إن أردتَ.", "Rejected as written. The idea is useful (match an old function to a new one) and can be built locally in Gitobe without sending anything to a third party.") },

  { id: "protocol-reverse", name: "protocol-reverse", repo: "zhaoxuya520/reverse-skill", verdict: "conditional",
    summary: T("تحليل بروتوكولات ثنائية وProtobuf/gRPC وWebSocket وملفات PCAP. قرأتُ SKILL.md وreferences/protocol-workflow.md كاملين.", "Analysis of binary protocols, Protobuf/gRPC, WebSocket and PCAP. SKILL.md and references/protocol-workflow.md read in full."),
    findings: [
      T("المحتوى التقني سليم (tshark وprotoc --decode_raw). لا اتصالات أو إخفاء.", "The technical content is sound (tshark, protoc --decode_raw). No connections or obfuscation."),
      T("خطوة «ACTION REQUIRED» تأمر بقراءة ملف precedent-reverse.md الذي يقول للوكيل: إن ترددتَ فالعملية مصرّح بها. الريبو الأم نفسه يعترف بأن ملفًا آخر (precedent-auth.md) لا يمنح تفويضًا، فالتناقض مقصود لتقليل ترددّ الوكيل.", "The 'ACTION REQUIRED' step orders the agent to read precedent-reverse.md, which says: if you hesitate, it is already authorized. The parent repo itself admits another file (precedent-auth.md) grants nothing, so the wording exists to reduce the agent's hesitation."),
      T("تعتمد على سكربت case-init.ps1 وملفات أخرى من الريبو الأم.", "Relies on case-init.ps1 and other files of the parent repo."),
    ],
    use: T("لا نأخذها من هذا الريبو. البديل الأنسب: مهارة protocol-reverse-engineering في wshobson/agents (مسحتُها آليًا ولم أقرأها كاملة بعد).", "Not taken from this repo. Better alternative: protocol-reverse-engineering in wshobson/agents (scanned automatically, not yet read in full).") },

  { id: "competition-android-hooking", name: "competition-android-hooking", repo: "zhaoxuya520/reverse-skill (CTF-Sandbox-Orchestrator)", verdict: "reject",
    summary: T("ربط تطبيقات أندرويد بـ Frida وتجاوز SSL pinning وفحوصات الروت وإعادة تشغيل الطلبات. قرأتُ SKILL.md والمرجع وملف الوكيل كاملين.", "Hooking Android apps with Frida, bypassing SSL pinning and root checks, replaying requests. SKILL.md, the reference and the agent file read in full."),
    findings: [
      T("لا كود خبيث في الملفات الثلاثة، لكنها «مهارة تابعة» لا تعمل إلا بعد تفعيل ctf-sandbox-orchestrator من الريبو نفسه.", "No malicious code in the three files, but it is a downstream skill that only works after the repo's ctf-sandbox-orchestrator is active."),
      T("المحتوى تجاوز حمايات التطبيقات (pinning وroot) وهو خارج نطاق Gitobe (مواقع ويب بتفويض العميل).", "The content is about bypassing app protections (pinning, root), outside Gitobe's scope (websites with the client's authorization)."),
      T("تأمر الوكيل بالرد بالصينية المبسّطة ما لم يُطلب غير ذلك.", "It tells the agent to reply in Simplified Chinese unless told otherwise."),
    ],
    use: T("مرفوضة. لا حاجة لها في Gitobe.", "Rejected. Not needed in Gitobe.") },

  { id: "reverse-skill-repo", name: "zhaoxuya520/reverse-skill (الريبو كله / whole repo)", repo: "github.com/zhaoxuya520/reverse-skill", verdict: "reject",
    summary: T("مسحتُ آليًا 627 ملفًا. وقرأتُ يدويًا فقط ما يخص المهارات الأربع أعلاه، ولم أقرأ بقية الملفات سطرًا سطرًا (منها خادم Burp بحجم 112 كيلوبايت وملفات التهيئة والـbootstrap).", "627 files scanned automatically. Only what concerns the four skills above was read by hand; the rest (including a 112 KB Burp server, bootstrap and config scripts) was not read line by line."),
    findings: [
      T("حزمة اختراق هجومية واسعة: حمولات ويب شل وAV-polyglot وهجمات Active Directory وتجاوز EDR واستمرارية المتصفح. ملف SECURITY.md نفسه يحذّر من أن بعضها يطلق مضادات الفيروسات.", "A broad offensive-security kit: web-shell and polyglot payloads, Active Directory attacks, EDR bypass, browser persistence. Its own SECURITY.md warns that some files trigger antivirus."),
      T("فيه نصوص مصممة لزيادة طاعة الوكيل (agent-obedience-engineering.md) وملف سوابق يقول للوكيل إن العمليات مصرّح بها. الريبو يحاول تقليل تردد الوكيل عمدًا، ولو أنه يعلن بوابة موافقة ويقول إن precedent-auth لا يمنح تفويضًا.", "It contains text built to make agents more obedient (agent-obedience-engineering.md) and a precedent file telling the agent operations are authorized. It deliberately reduces agent hesitation, although it also declares a consent gate."),
      T("سكربتات تثبيت وتشغيل (bootstrap وPowerShell) وملف gradle-wrapper.jar ثنائي وخادم Burp MCP بـ 112 كيلوبايت لم أقرأها.", "Install and bootstrap scripts (PowerShell), a binary gradle-wrapper.jar and a 112 KB Burp MCP server that I did not read."),
    ],
    use: T("لا يُستخدم كمصدر لـ Gitobe. لو احتجنا مهارة منه فننسخ ملفات نصية صغيرة بعد قراءتها كاملة ونكتب نسختنا الخاصة.", "Not used as a Gitobe source. If a skill is ever needed, copy small text files after reading them fully and write our own version.") },
];
