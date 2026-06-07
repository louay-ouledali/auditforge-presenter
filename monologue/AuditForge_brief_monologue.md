# AuditForge - Full Memorization Monologue

Fresh script generated independently from the older script files in the repository.

Bracketed lines like `[Demo cue]` are stage directions. Do not say them out loud.

---

## 01 - Title

Good morning everyone, and thank you for being here.

My name is Mohamed Louay Ouled Ali, and this is the result of my 4-month internship at Ernst & Young Tunisia.

AuditForge is an Automated Configuration Review Platform that
I built end to end, from the first line to a working platform.

## 02 - Presentation Roadmap

This presentation follows a simple path.

I will first introduce the professional context, then explain what configuration review means. From there, I will show the limits of the tools used today, introduce AuditForge as my answer, then walk through the platform in details and end with a closing statement.

## 03 - Ernst & Young

a brief overview on Ernst & Young, or in short EY, is part of a bigger group of firms scattered across more than 150 countries, with 700 offices and a very large global influence.
.
.
.
.
.
as a global auditing firm EY helps organizations understand risk, verify trust, and improve the way they operate. 
.
.
.
.
.
In cybersecurity, that means helping clients see whether their systems are actually protected.

## 04 - What Is Configuration Review?

Inside cybersecurity audits, configuration review is an essential activity. It looks at the way systems are set up and checks whether those settings respect secure standards. In every system, whether it is a server, a database, a firewall, or a workstation, security is not only about closing doors. It is also about knowing which doors are open, how wide they are open, and whether they should be open at all.
;
Every system has settings: who can log in, how passwords behave, which services or ports are enabled and which permissions are allowed. 
;
A machine can be fully updated and still be unsafe, not because the software is old, but because it was configured in a weak way.
.
For example, look at the CIS benchmark rule on the screen regarding minimum password length. A server could have every single security update installed, but if the actual system configuration permits a weak, 6-character password instead of the hardened 14-character standard, that door is wide open. Configuration review is the formal process of verifying these settings against trusted global baselines like CIS, NIST, or ISO 27001.

With one rule, this is easy to understand. In a real audit, however, the same logic is repeated across hundreds or thousands of rules.  and that is why configuration review follows a structured process.

## 05 - The Configuration Review Process

An auditor works through a handful of clear stages: scoping the mission, preparing the baseline, then — once access is granted — collecting each device's real configuration and weighing it, setting by setting, against the rules. Every check becomes a finding, compliant or not, that goes back to the customer to fix before the review comes round again. It's methodical — which is why most auditors lean on an existing tool to carry it.

## 06 - The Tools Teams Rely On

Strong tools already exist — Nessus, Qualys, Nipper — mature and far faster than working by hand, so AuditForge wasn't built on the idea that they're bad. But in many internal reviews they don't cover the whole audit: they can be expensive, rigid, and more focused on producing findings than managing the full review. Studying that friction, 5 recurring gaps appeared.

## 07 - Where They Fall Short

Five gaps come up again and again. First, false positives — a scanner floods you with issues, most of them noise an expert still has to sift by hand. Second, cost — licensing that grows with every asset and scan. Third, scale — thousands of checks to keep consistent as standards and systems change. Fourth, memory — most tools file a report and forget it. And fifth, rigidity — air-gapped sites, systems that refuse inbound connections, unusual standards.

These 5 problems shaped the project: I didn't want one more scanner — I wanted a platform that follows the audit itself.

## 08 - Introducing AuditForge

AuditForge is my answer — a configuration-review platform that runs the whole audit end to end: import, generate checks, scan, store history, analyze, report, and remediate. The ambition is to be more accurate, more flexible, and more continuous — and to run in-house, so sensitive data never has to leave the building. In short: keep the auditor in control, automate the repetitive work, and turn a scattered process into one connected workflow. Let's look at the ecosystem.

## 09 - The AuditForge Ecosystem

AuditForge is built around 14 services connected as one platform. The map has 3 hubs: Benchmark Studio prepares the rules, Mission Control runs the review, and Report Studio delivers the results. At the center, Forge Sentinel orchestrates everything, while services like the CLI, Sustainer, and Gatekeeper handle automation, administration, and security.

The easiest way to read the map is to follow a real audit satrting with Benchmark Studio.

## 10 - Benchmark Studio

Benchmark Studio is the rule preparation hub. Once the auditor imports the benchmark, Benchmark Studio passes it through its three-phase process:
1. Extraction using Smart Import
2. Command Generation 
3. Validation using commandgen
Broadly speaking Benchmark Studio comes preloaded with 42 packs and 5,000 rules. It is fully editable and ready to USE AND Execute! Let's start with Smart Import.

## 11 - Smart Import

Smart Import is the agentic entry point — it takes almost any file (PDF, txt, CSV, HTML, JSON, XML) through a 3-tier fallback chain, so a format never blocks the auditor. A known framework like CIS or NIST is parsed directly; a vendor report like Nessus or Qualys is reverse-engineered into rules while keeping its findings. The breakthrough is the third tier — the unknown parser: an AI strips anything sensitive and writes a brand-new parser on the fly, so any text at all becomes a benchmark. That makes AuditForge infinitely scalable, and lets auditors migrate years of old Nessus or Qualys data straight in.

## 12 - Command Generation

Command Generation turns each rule into a working check through a decision cascade. It tries one of 16 templates first, then a cache of proven commands, and only calls the LLM for genuinely new rules — every command is then validated read-only, sanitized, and dry-run in a Docker container with self-healing. The result: over 67% of rules covered with no LLM cost.


## 13 - Forge Copilot
Forge Copilot is a fully agentic AI assistant with access to every Benchmark Studio feature, so the auditor can work in batches instead of editing rules one by one. What keeps it trustworthy is its guardrails — forced workflows, a hallucination detector, tool-name validation — so it accelerates the auditor without ever inventing a result or replacing judgment.

## 14 - Quality System

Since the checks are generated, the Quality System exists to prove they deserve trust — it inspects its own work at 3 moments: hardened at build time, self-healing at runtime, and gated before any pack ships. Every command also carries a confidence score tracing its origin, from a trusted template down to a copilot gap-fill — that's how false positives are held at bay, across the whole lifecycle rather than bolted on at the end.

At this point the rule side is ready — let me show the first demo: how a raw benchmark becomes usable audit rules.

[Demo cue - Benchmark Studio]

## Demo 1 - Benchmark Studio

In this demo, I'll show the rule-preparation workflow: importing a document, extracting structure, and producing checks that can later be used in a review.

[Run the Benchmark Studio demo.]

## 15 - Mission Control

With the rules ready, Mission Control runs the review — it manages clients, missions, targets, scans, and results as one living object instead of scattered files. That gives AuditForge memory: every audit stays traceable, comparable, and reusable. But first you have to know what's on the network — that's Forge Discovery.

## 16 - Forge Discovery

Forge Discovery builds the target inventory itself, sweeping the network in 4 layers — ARP, ICMP, 47 curated TCP ports, and 6 application protocols. The clever part is what comes next: it fingerprints each host and infers the right connector — SSH for Linux, WinRM for Windows, a direct driver for databases, Netmiko for network gear — running anywhere via nmap and a custom agent. Once the targets are known, the Scan Engine can begin.

## 17 - Scan Engine

The Scan Engine is where rules meet real systems — a rule reaches it 4 ways (live, offline export, agent, or import) and runs the same loop: connect, pick the transport, execute, self-heal, save. Every check resolves to one of 4 verdicts — pass, fail, error, or manual review — and it can even read network-device configs offline through 7 vendor parsers. For systems it can't reach from outside, AuditForge turns to Forge Connect.

## 18 - Forge Connect

When SSH or credentials fail or are refused, Forge Connect flips the connection around — instead of AuditForge reaching in, the target reaches out over an outbound WebSocket using a one-time key. That gives a secure, temporary, zero-dependency session with no credentials, collecting open ports and specs into the database before it closes when the scan ends. And since the customer always wants to know what the auditor did on their systems — that's Forge Trail.

## 19 - Forge Trail

Forge Trail records every action the auditor takes from the start of the mission to the end, and exports the full log as CSV or JSON — every footstep on record.

## 20 - Forge Lens

Forge Lens is unique — an AI cross-mission and cross-target analysis that compares a client's old and new missions, then produces a report of improvements, regressions, and AI insights.

[Demo cue - Mission Control]

## Demo 2 - Mission Control

In this demo, I'll show how the platform manages a mission, moves through its targets, and produces scan results that stay attached to the client's audit history.

[Run the Mission Control demo.]

## 21 - Forge Sentinel

At the heart of AuditForge sits Forge Sentinel, the orchestrator that removes the need to press start. On a 60-second heartbeat it checks which reviews are due, runs them, compares against the last run, and raises an alarm — in-app, by email, or to Slack — the moment a check slips from pass to fail, recovering on its own if a run crashes. With schedules you set — daily, weekly, monthly — configuration review stops being an occasional photograph and becomes a continuous pulse, all the way to report generation. The last step is delivery — Report Studio.

## 22 - Report Studio

Report Studio gives the auditor absolute control over which findings matter, how to portray them, and for which audience — executives get the big picture and business impact, engineers get remediation and system data, compliance gets evidence and traceability. It organizes findings by risk, severity, grade, and theme, then exports to PDF, self-contained HTML with filters, or raw CSV. Forge Insights strengthens that story.

## 23 - Forge Insights

Forge Insights is an AI findings interpreter — it ties each failed check to host data like open ports and OS to gauge real risk and build a risk trajectory, even flagging nearby devices that threaten the target. It also auto-groups rules by theme and impact.

## 24 - Forge Resolve

Forge Resolve is experimental — like Command Generation, but it turns findings into remediation commands so the auditor can fix misconfigurations right after a scan. It's used at your own risk, since the LLM produces commands that bypass the read-only restriction Command Generation is bound to.

[Demo cue - Report Studio]

## Demo 3 - Report Studio

In this demo, I'll show how technical findings become a readable, prioritized, client-ready report.

[Run the Report Studio demo.]

## 25 - Forge CLI

And if you'd rather skip the dashboard, the Forge CLI does everything we've covered from your terminal or CMD.

## 26 - Forge Sustainer

Forge Sustainer is the administrative backbone — it manages every LLM connection and connector, from databases to SMTP, with a model router and usage budgets for your own API keys. It handles the Postgres connection, falling back to SQLite, and lets you brand your reports. Most importantly, it guarantees customer-data isolation — stripping customer details from discoveries so nothing reaches a cloud model.

## 27 - Forge Gatekeeper

Since this is a security project, you might ask about the security of the application itself — that's Forge Gatekeeper, the security umbrella: authentication and login, API rate limits, encryption, SQL-injection protection, LLM prompt sanitization, and encrypted mission logs.

## 28 - Architecture Overview

AuditForge is a large project — about 80,000 lines of code, 290 files, and 40 technologies: React, Framer Motion and Tailwind on the front-end, FastAPI on the back-end, connectors for Ollama, Anthropic, OpenAI and Google, plus SSH, Netmiko, WinRM and Active Directory — with Postgres or SQLite storage and Alembic migrations.
## 29 - Testing & Validation

Testing ran throughout the project — automated MCP pipelines using Playwright and Puppeteer, adversarial security testing at Ernst & Young with my supervisor, and continuous manual testing.

## 30 - Deployment & Distribution

AuditForge ships in 2 editions. The Docker edition is best for controlled deployment and deep command validation, but discovery is limited on Windows or macOS, where Docker runs in a VM. The Windows installer gives accurate native discovery but no container validation pool — an honest trade-off: validation depth versus native discovery.

## 31 - Conclusion

So, 2 editions: the Docker edition with 3 containers and the auto-deployable dry-run validation pool — though on Windows it loses layer-2 MAC discovery in the VM — and the Windows installer with native nmap and true layer-2 details, but no dry-run pool. Together they support Windows, Linux and macOS, and AuditForge is open-source on GitHub today. In short: a built, ready-to-ship configuration-review platform that turns any benchmark into real audits — with full flexibility, infinite scalability, and customer-data protection.

## 32 - Thank You

That brings me to the end. Thank you for your attention, thank you to my academic and professional supervisors, and thank you to the jury for your time. I'd be glad to answer your questions.

---

## Short Closing Version If Time Is Running Late

If the demos run longer than expected, use this shorter conclusion instead of the full slide 31 text:

To conclude, AuditForge is a complete configuration review platform. It prepares the rules, runs the audit, keeps the history, explains the results, and supports remediation. It directly answers the 5 problems we started with: false positives, cost, scale, missing memory, and rigidity. Most importantly, it keeps the work under the auditor's control and can run in-house when client data must stay private. That is the value of AuditForge: configuration review made clearer, more continuous, and more practical.
