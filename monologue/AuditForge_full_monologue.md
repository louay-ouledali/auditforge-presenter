# AuditForge - Full Memorization Monologue

Fresh script generated independently from the older script files in the repository.

Bracketed lines like `[Demo cue]` are stage directions. Do not say them out loud.

---

## 01 - Title

Good morning everyone, and thank you for being here.

My name is Mohamed Louay Ouled Ali, and today I have the pleasure of presenting my end-of-studies project, completed during my four-month internship at Ernst & Young Tunisia.

This project is called AuditForge. It is an application I built end to end, from the first line to a working platform.


## 02 - Presentation Roadmap

This presentation follows a simple path.

I will first introduce the professional context, then explain what configuration review means. From there, I will show the limits of the tools used today, introduce AuditForge as my answer, then walk through the platform in details and end with a closing statement.

## 03 - Ernst & Young

a brief overview on Ernst & Young, or in short EY, it is one of the Big Four professional services networks. It operates across more than one hundred and fifty countries, with hundreds of offices and a very large global influence.

as a global auditing EY helps organizations understand risk, verify trust, and improve the way they operate. In cybersecurity, that means helping clients see whether their systems are actually protected.



## 04 - What Is Configuration Review?

Inside cybersecurity audits, configuration review is an essential activity. It looks at the way systems are set up and checks whether those settings respect secure standards. In every system, whether it is a server, a database, a firewall, or a workstation, security is not only about closing doors. It is also about knowing which doors are open, how wide they are open, and whether they should be open at all.

Every system has settings: who can log in, how passwords behave, which services or ports are enabled and which permissions are allowed. A machine can be fully updated and still be unsafe, not because the software is old, but because it was configured in a weak way.

For example, look at the CIS benchmark rule on the screen regarding minimum password length. A server could have every single security update installed, but if the actual system configuration permits a weak, six-character password instead of the hardened fourteen-character standard, that door is wide open. Configuration review is the formal process of verifying these settings against trusted global baselines like CIS, NIST, or ISO 27001.

With one rule, this is easy to understand. In a real audit, however, the same logic is repeated across hundreds or thousands of rules, across many systems, and sometimes under strict client constraints. That is where the work becomes heavy, and that is why configuration review follows a structured process.

## 05 - The Configuration Review Process

An auditor works through a handful of clear stages. It begins with scoping — agreeing what falls within the
mission — before preparing the baseline , choosing which standards apply to each kind of device. With
access granted by the customer, the real work follows: collecting and checking , drawing each device's true
configuration and weighing it, setting by setting, against the rules. Every check resolves into a finding —
compliant or not — and those findings return to the customer to repair, before the whole review comes round
again. It's methodical, and easy enough to follow — which is why most auditors lean on an existing tool to
carry it.


## 06 - The Tools Teams Rely On

There are already strong tools for this work. Nessus, Qualys, and Nipper are well known in cybersecurity. They can scan systems, detect weaknesses, and produce reports much faster than a human working manually.

So AuditForge was not built on the idea that these tools are bad. They are mature, useful, and widely trusted. The problem is that in many internal configuration reviews, they do not cover the whole reality of the audit.

They can be expensive, rigid, difficult to adapt, and sometimes too focused on producing findings rather than managing the full review from preparation to remediation. In other words, they help with part of the work, but they do not remove all the friction.

When I studied that friction more closely, five recurring gaps appeared.

## 07 - Where They Fall Short

The first gap is false positives. A scanner may raise many issues, but not every issue is truly relevant. Some results are noise, some are caused by commands that do not fit the exact system, and some still need an expert to read and confirm them. So the auditor saves time at first, but then loses part of it again in manual triage.

The second gap is cost, especially when licensing grows with assets, scans, or features. The third is scale: standards change, systems multiply, and thousands of checks must remain consistent. The fourth is memory, because many tools produce a report and leave the history scattered in files instead of keeping the audit alive over time.

The last gap is rigidity. Real clients do not always give ideal conditions. Some environments are air-gapped, some systems cannot accept inbound connections, some clients only provide exports from another tool, and some standards are internal or unusual.

These five problems shaped the project. I did not want to build one more scanner. I wanted to build a platform that follows the audit itself.

## 08 - Introducing AuditForge

AuditForge is my answer to that need.

It is a configuration review platform that takes the audit from beginning to end: importing benchmarks, generating checks, running reviews, storing history, analyzing results, producing reports, and supporting remediation.

Its ambition is to make the work more accurate, so auditors spend less time fighting false alarms; more flexible, so the platform can adapt to different standards and client environments; and more continuous, so the audit does not disappear into a report file once it is delivered.

It is also designed to run in-house. For sensitive clients, the data should not have to leave the building just to benefit from automation or AI assistance.

So the idea is simple: keep the auditor in control, automate the repetitive work, and turn configuration review from a scattered process into a connected workflow.

To understand how that workflow is organized, we can look at the ecosystem.

## 09 - The AuditForge Ecosystem

AuditForge is built around fourteen services, connected as one platform.

The ecosystem has three main hubs. Benchmark Studio prepares the rules. Mission Control runs the review. Report Studio delivers the results. At the center, Forge Sentinel orchestrates the platform, while services like the CLI, Sustainer, and Gatekeeper support automation, administration, and security.

The easiest way to understand the map is to follow the path of a real audit. Before reviewing a system, we need trustworthy rules, so we begin with Benchmark Studio.

## 10 - Benchmark Studio

Benchmark Studio is the rule preparation hub.

A standard like CIS is written for people. It explains what should be checked and why it matters, but a computer cannot simply read a paragraph and safely execute it. The rule has to become structured: a check, a command, an expected value, a remediation hint, and metadata the platform can understand.

Benchmark Studio performs that transformation. This is important because the quality of the rule determines the quality of the result. A weak rule becomes a weak scan, and a weak scan becomes false positives.

So this hub is where human security guidance becomes machine-ready audit logic. The first service in that process is Smart Import.

## 11 - Smart Import

Smart Import gets information into AuditForge without making the auditor fight with file formats.

If the document is a supported benchmark, it is parsed directly. If it is a vendor report, like a Nessus, Qualys, STIG, or OpenVAS export, the platform can reverse-engineer useful rules and findings from it. If the document is unknown, such as a PDF, internal policy, notes, or a strange vendor format, an AI-assisted fallback can still extract structure from it.

This is one of the first ways AuditForge answers rigidity. The auditor should not be blocked just because the input is not perfect. Clean input gets a clean parser, vendor exports get a migration path, and unknown documents still have a way forward.

Once the rules are imported, the next challenge is turning them into checks that can actually run.

## 12 - Command Generation

Command Generation turns a rule into a concrete audit command or procedure.

This part is delicate, because command quality has a direct effect on false positives. If the command is wrong, the finding will be wrong. For that reason, AuditForge does not use AI as the first answer to everything.

It starts with templates, because proven patterns are safer. Then it checks the cache, because a command that has already been validated should be reused. Only when the rule is genuinely new does the platform ask an AI model to generate a candidate command.

Even then, the result is not blindly trusted. It receives a confidence score and passes through validation. The principle is: reliable methods first, AI where it adds value, and validation always.

That same philosophy appears in the next service, Forge Copilot.

## 13 - Forge Copilot

Forge Copilot makes benchmark work easier to control through natural language.

The auditor can ask it to find certain rules, explain a check, summarize a benchmark, or help create a new rule. But Copilot is not treated as an oracle. It works inside the platform's boundaries, with structured data and guarded actions.

That distinction matters in cybersecurity. An assistant that sounds confident but invents information is dangerous. Copilot is there to accelerate the auditor, not replace judgment.

It makes the workflow smoother, while the platform keeps the evidence, the structure, and the validation underneath.

## 14 - Quality System

Because AuditForge can generate checks, it also has to prove that those checks deserve trust. That is the role of the Quality System.

It validates commands before they are used, observes them during execution, and tests them again through regression checks before release. If a command misbehaves because the environment is slightly different, the platform can attempt controlled correction instead of immediately producing a bad result.

This is one of the main answers to the false-positive problem. Quality is not a decoration added at the end; it is built into the lifecycle of the check.

At this point, the rule side is ready, so let me show the first demo: how a raw benchmark becomes a usable set of audit rules.

[Demo cue - Benchmark Studio]

## Demo 1 - Benchmark Studio

In this demo, I will show the rule preparation workflow: importing a document, extracting structure, and producing checks that can later be used in a review.

[Run the Benchmark Studio demo.]

## 15 - Mission Control

Once the rules are prepared, the platform moves to the operational side: Mission Control.

Mission Control manages clients, missions, targets, scans, and results. Instead of scattering the audit across folders, spreadsheets, scanner exports, and notes, it keeps the mission as one living object.

That gives AuditForge memory. The platform knows which client was reviewed, which benchmark was used, which systems were scanned, what findings were produced, and how the situation changed later.

This is important because a real audit should not vanish after the report is exported. It should remain traceable, comparable, and reusable.

Before running a review, however, the auditor must know what exists in the environment. That is the role of Forge Discovery.

## 16 - Forge Discovery

Forge Discovery helps build the target inventory.

Clients do not always have a perfect map of their own systems. Machines are added, moved, renamed, forgotten, or hidden behind network boundaries. Discovery scans the network, identifies hosts, detects services, recognizes systems where possible, and turns what it finds into review targets.

It does not replace discussion with the client, but it makes the starting point more realistic. You cannot review what you do not know exists, and Discovery helps reveal that landscape.

Once the targets are known, the Scan Engine can begin the actual evaluation.

## 17 - Scan Engine

The Scan Engine is where rules meet real systems.

It takes a target, selects the right checks, executes them through the proper method, and turns raw outputs into audit verdicts. The difficulty is that systems are not all the same. Windows, Linux, databases, and network devices each require different transports, commands, and evaluation logic.

Underneath, the engine handles that complexity. For the auditor, the result must stay clear: pass, fail, or needs review.

It can also work in different modes: live scanning, offline evaluation, or imported outputs from another tool. This flexibility matters because client environments are rarely perfect.

And when a system cannot be reached from the outside, AuditForge uses Forge Connect.

## 18 - Forge Connect

Some machines are secure precisely because they refuse incoming connections. In an audit, that creates a problem: the machine still needs to be reviewed, but opening it just for the auditor may weaken the environment.

Forge Connect solves this with an agent-based approach. A small helper runs on the target, connects outward to AuditForge, receives the checks, executes them locally, sends the result back, and can remove itself afterward.

So the platform can review closed systems without asking the client to weaken their network posture.

Once actions begin to happen across a mission, they also need to be recorded. That is where Forge Trail comes in.

## 19 - Forge Trail

Forge Trail records the story of the audit.

It keeps track of what was done, when it was done, by whom, and on which target. This matters because audit work depends on evidence. A client should not only receive a result; they should be able to understand how that result was reached.

Trail turns platform activity into traceability. It supports accountability, but also communication, because it helps answer a simple question: what exactly happened during this mission?

And once the platform has that history, it can do more than store it. It can analyze it.

## 20 - Forge Lens

Forge Lens looks across missions and across time.

It can compare the same client before and after remediation, show what improved, what remained, and what came back. That turns configuration review from a one-time snapshot into a source of learning.

Because this analysis may involve AI, the data handling is careful. The platform can work with summaries, trends, and aggregated figures instead of exposing raw client details unnecessarily.

So Lens adds intelligence, but keeps control. Now let me show the operational workflow in the second demo.

[Demo cue - Mission Control]

## Demo 2 - Mission Control

In this demo, I will show how the platform manages a mission, moves through targets, and produces scan results that remain attached to the client's audit history.

[Run the Mission Control demo.]

## 21 - Forge Sentinel

Until now, the workflow still depends on someone starting the review. Forge Sentinel adds continuity.

In many organizations, configuration review happens occasionally: before certification, during an audit, or after an incident. But configurations change all the time. A system that is safe today can become unsafe tomorrow because someone changed one setting.

Sentinel watches for that. It wakes on schedule, checks which missions are due, launches scans, compares the new results with previous ones, and sends alerts when something gets worse.

This changes the nature of the platform. The audit stops being a photograph and becomes a pulse.

After rules are prepared and reviews are executed, the final major step is delivery. That is the role of Report Studio.

## 22 - Report Studio

Report Studio turns findings into client-ready deliverables.

A strong technical review can lose its value if the report is unclear. A raw list of failures is not enough. Executives need the big picture, engineers need exact remediation details, and compliance teams need evidence and traceability.

Report Studio organizes findings by risk, severity, grade, and theme, then exports them in multiple formats. Its purpose is to make the result readable without making it shallow.

The report should tell the security story, not bury the client under raw technical noise.

Forge Insights strengthens that story.

## 23 - Forge Insights

Forge Insights adapts the explanation to the reader.

The same finding can mean different things to different people. For an engineer, weak password length is a setting to fix. For management, it is an increased risk of account compromise. For compliance, it may be a control gap.

Insights helps translate the same technical truth into the language each audience can act on. It highlights priorities, trends, and context, so the report becomes not only a document, but a decision tool.

Then comes the next natural question: after we understand the problem, how do we fix it safely?

## 24 - Forge Resolve

Forge Resolve connects findings with remediation.

Because rules and fixes are prepared together, a failed check can already carry proposed correction guidance. But remediation must be handled carefully. A command can improve security and still break a production system if applied blindly.

For that reason, Resolve groups fixes into plans, separates safer actions from risky ones, and keeps human review where it belongs. AuditForge does not remove the auditor from the decision. It removes repetitive burden while preserving control.

At this point, the platform has findings, explanations, and remediation guidance. Let me show the reporting side in the third demo.

[Demo cue - Report Studio]

## Demo 3 - Report Studio

In this demo, I will show how technical findings become a readable, prioritized, client-ready report.

[Run the Report Studio demo.]

## 25 - Forge CLI

Not every workflow needs the graphical interface.

Some teams want automation, scheduling, or integration with scripts and internal processes. Forge CLI exposes the same platform from the command line, so actions such as importing benchmarks, launching scans, and generating reports can run headlessly.

It is the same AuditForge workflow, but for teams that prefer repeatable automation.

The next service manages the platform behind the scenes.

## 26 - Forge Sustainer

Forge Sustainer is the administrative backbone.

It manages settings, model providers, budgets, and platform behavior. This is especially important because AuditForge uses AI in several places, and not every client accepts the same AI setup.

Some environments can use cloud models. Others require everything to remain private and offline. Sustainer makes that configurable, including the possibility of running with local models.

This connects directly to the trust promise of AuditForge: sensitive client data should remain under the auditor's control.

And because the platform handles sensitive audit material, it also needs its own security envelope.

## 27 - Forge Gatekeeper

Forge Gatekeeper protects the platform itself.

AuditForge may store credentials, connect to systems, read configurations, and generate remediation guidance. A platform with that responsibility must be secure by design.

Gatekeeper covers authentication, credential encryption, route protection, prompt-injection filtering, session revocation, and guarded actions. The idea is simple: AuditForge should respect the same discipline it expects from the systems it reviews.

It cannot only measure security from the outside. It has to embody it internally.

With the main services covered, let us briefly look at the architecture underneath.

## 28 - Architecture Overview

The architecture follows a modern web application model.

The frontend is built with React, TypeScript, Vite, and animation libraries. The backend is built around FastAPI, with many routers exposing the platform's capabilities. Storage can rely on PostgreSQL or SQLite depending on the deployment context.

Around that core, AuditForge uses connectors for SSH, WinRM, SQL databases, network discovery, and imported evidence. AI is integrated as a layer that supports import, command generation, explanation, and analysis, but it is not the whole system.

That distinction matters. AuditForge is not just an AI wrapper. It is a structured audit platform where AI assists controlled workflows.

The same architecture also supports restricted environments, including offline operation when needed.

## 29 - Testing & Validation

To validate the platform, I used three complementary tracks.

First, automated testing through an AI-driven agent that exercised end-to-end scenarios such as import, scan, report, remediate, and rescan. Second, security-oriented testing in the EY context, focusing on authentication, credentials, injection surfaces, and protected routes. Third, manual auditor-style testing with real benchmarks, real targets, exported reports, and generated deliverables.

Each track tested a different kind of truth. Automation tested repetition. Security testing tested resistance. Manual testing tested usefulness.

Together, they helped verify that AuditForge was not only presentable, but usable in realistic audit conditions.

## 30 - Deployment & Distribution

AuditForge can be distributed in two editions, each with a clear trade-off.

The Docker edition is stronger for controlled deployment and deep command validation, because it can use prepared containers to test generated checks. Its limitation is network discovery on Windows or macOS, where Docker often runs inside a virtualized environment.

The Windows installer is easier to run directly on the host and gives more accurate native network discovery, especially for low-level details like ARP, MAC address, and local network visibility. Its limitation is that it does not include the same container-based validation pool.

So the choice is honest: Docker gives stronger validation depth, while the installer gives stronger native discovery. Both serve the same platform, but for different operational realities.

## 31 - Conclusion

To conclude, AuditForge is not just a scanner and not just a dashboard. It is a configuration review platform built around the full audit lifecycle.

It prepares benchmarks, generates checks, reviews systems, stores history, analyzes change, produces reports, supports remediation, and can keep watching continuously.

Most importantly, it answers the problems we started with. Against false positives, it uses structured generation and validation. Against cost, it offers an open and controllable alternative. Against scale, it organizes thousands of rules and multiple technologies. Against missing memory, it keeps clients, missions, scans, evidence, and history. Against rigidity, it supports imports, offline work, agents, CLI usage, and flexible deployment.

What I delivered during this internship is therefore not a small prototype. It is a complete working product foundation, built from the needs of configuration review and shaped by the constraints of real audit work.

That is the value of AuditForge: configuration review made clearer, more continuous, and more under the auditor's control.

## 32 - Thank You

That brings me to the end of the presentation.

Thank you for your attention, thank you to my academic and professional supervisors, and thank you to the jury for your time.

I would be glad to answer your questions.

---

## Short Closing Version If Time Is Running Late

If the demos take longer than expected, use this shorter conclusion instead of the full slide 31 text:

To conclude, AuditForge is a complete configuration review platform. It prepares the rules, runs the audit, keeps the history, explains the results, and supports remediation. It directly answers the five problems we started with: false positives, cost, scale, missing memory, and rigidity. Most importantly, it keeps the work under the auditor's control and can run in-house when client data must stay private. That is the value of AuditForge: configuration review made clearer, more continuous, and more practical.
