# User Personas: IT Company Intranet
**Project:** IT Company Intranet Redesign
**Document type:** UX Research — User Personas
**Research lead:** UX Research Team
**Date:** 2026-03-11
**Status:** Draft v1.0
**Based on:** Research Plan (01), Stakeholder Insights & Interview Synthesis (03)

---

## Overview

These four personas are derived from the stakeholder interview synthesis and role analysis conducted in document 03. They represent the primary daily user groups identified in the research plan (document 01, section 4). Each persona is grounded in specific interview findings, direct quotes, and the six key themes surfaced through affinity grouping.

---

## Persona 1 — The Senior Developer

### Alex Chen
**Age:** 34
**Job title:** Senior Backend Engineer
**Team:** Platform Engineering
**Location:** Hybrid — office 2 days/week

**Photo description:** A focused person sitting at a dual-monitor workstation, one screen showing a terminal and the other showing documentation. Wears headphones pushed back to one side. A coffee cup is next to the keyboard.

> *"I know the document exists. I just never know where it is. I'll spend 20 minutes searching before giving up and asking someone on Slack. Then I feel bad for interrupting them."*

---

### Background

Alex has been at the company for four years and is one of the most technically experienced engineers on the platform team. He came up through backend development and has accumulated deep knowledge of the company's systems — which means he is frequently interrupted by colleagues seeking answers he has already figured out. He works in focused blocks and values tools that get out of his way. He is not hostile to the intranet as a concept, but he has been burned by internal tools that promised to be the single source of truth and delivered a new silo instead.

---

### Technical Proficiency

**Level: Expert.** Comfortable with CLIs, APIs, markdown, and developer tooling. Confident with any web-based tool. Has strong opinions about information architecture and will notice poor search relevance immediately.

---

### Goals

1. Find technical documentation — ADRs, runbooks, API references, onboarding guides — in one place, without knowing which tool it was originally saved in.
2. Know who owns each system or service and who the right person is to contact for a given domain ("who knows about the payments service?").
3. Stay aware of company news and team updates without having to actively seek them out or wade through irrelevant announcements.
4. Get new team members productive quickly by pointing them to a reliable, up-to-date onboarding path rather than improvising each time.

---

### Pain Points

1. **Documentation is scattered and ungoverned.** ADRs are in Confluence, runbooks split between Notion and a private GitHub wiki, onboarding guides in a Google Drive folder that breaks whenever someone renames a folder. There is no authoritative source to trust.
2. **Search is siloed.** Each tool searches only itself. Cross-system search does not exist, which means finding anything requires remembering which tool it lives in — which defeats the purpose of search.
3. **Company communication is ephemeral.** Announcements in Slack scroll off. All-hands slides are emailed as attachments and are immediately unfindable. There is no persistent record of decisions, which forces Alex to interrupt the person who was in the meeting.
4. **Interruptions from avoidable questions.** Because documentation is unreliable, colleagues ask Alex directly. He loses flow state and resents being a human search engine for things that should be written down.

---

### Needs from the Intranet

1. **Cross-system global search** that indexes Confluence, GitHub, Jira, and the intranet itself simultaneously, surfaces the most recent version, and shows metadata (owner, last updated, team).
2. **A "who owns what" service and system registry** — a directory of internal systems with the owning team, current maintainer, and on-call contact.
3. **Personal bookmarks / dashboard** of frequently accessed pages, so that daily-use links are one click away rather than re-searched each time.
4. **A persistent, filterable news feed** of company and team announcements that can be searched by date and topic — not just the five most recent posts.

---

### Typical Day / Usage Scenario

Alex opens the intranet at 9:00 as part of his morning routine. His personalised homepage shows: a notifications panel (mentions of his team, system alerts relevant to Platform Engineering), a bookmark strip of his most-used pages, and a condensed news feed he can scroll in two minutes. When a sprint kicks off and he needs to reference an architecture decision from 18 months ago, he types a natural-language query into the global search and gets a ranked result that surfaces the Confluence ADR, a related GitHub issue, and a meeting note from the decision — all without knowing where any of them were stored. When a new engineer joins the team, Alex sends them a single intranet link: the team's page, which lists current members, the active project, onboarding tasks, and links to all relevant documentation.

---

### Preferred Devices

**Primary:** Desktop browser (widescreen, dual monitor).
**Secondary:** Occasionally checks on mobile when away from desk, but does not expect to do meaningful work on phone.

---

### Key Behaviours / Habits

- **Search-first navigator.** Rarely browses; types what he needs immediately.
- Skips corporate news unless it is technically relevant or short enough to absorb in seconds.
- Relies heavily on bookmarks and "recent pages" shortcuts.
- Will share intranet links in Slack rather than explaining something he has already documented.
- Evaluates tools quickly: if search returns irrelevant results twice, he stops trusting it.

---

### Frustrations That Would Make Him Abandon the Intranet

- Search that returns stale, out-of-date documents with no indication of their age.
- Having to navigate more than two levels of menu to reach a page he visits daily.
- A homepage that cannot be personalised and fills with news he does not care about.
- Any friction that makes asking a colleague faster than using the tool.

---

---

## Persona 2 — The IT Support Technician

### Jordan Rivera
**Age:** 29
**Job title:** IT Support Analyst
**Team:** IT Operations
**Location:** On-site 4–5 days/week

**Photo description:** A person at a service desk with a headset around their neck, working on a laptop while a second screen displays a ticket queue. Post-it notes line the edge of the monitor. The desk has a barcode scanner and a small hardware toolkit.

> *"I resolved the same issue three times last week because the runbook doesn't exist yet and I kept having to figure it out from scratch. I keep saying I'll write it up and I never have time."*

---

### Background

Jordan has been in IT support for three years, joining the company after completing a network technician certification. He handles first-line support across all 200–800 employees: password resets, hardware provisioning, software access requests, and escalations to infrastructure. He is fast, systematic, and pragmatic. His frustration is not with the work itself but with the tools that are supposed to support it — a knowledge base that nobody maintains, an asset register in a spreadsheet, and an escalation structure that lives in a senior colleague's head. He wants to do his job well, which means he wants reliable, up-to-date information at his fingertips.

---

### Technical Proficiency

**Level: High (systems and support context).** Fluent with helpdesk tooling (Jira Service Management), Active Directory, device management, and remote desktop. Comfortable with web-based tools. Writes documentation when he has time, but it is not his primary strength.

---

### Goals

1. Resolve tickets faster by accessing accurate, current troubleshooting runbooks without needing to ask a more senior colleague.
2. Reduce repeat work by publishing solutions once and making them findable, so the same issue is not diagnosed from scratch each time it recurs.
3. Give employees a self-service option for common requests so that the ticket queue focuses on issues that genuinely require human intervention.
4. See the full context of a support case in one view: the ticket, the affected user's device, their software licences, and the relevant knowledge article.

---

### Pain Points

1. **The knowledge base is ungoverned and untrustworthy.** Articles describe software that was replaced 18 months ago. There is no last-reviewed date, no ownership, no expiry flag. Using a stale runbook wastes more time than starting from scratch.
2. **Everything requires tool-switching.** A single ticket involves Jira Service Management (the ticket), Confluence (the resolution steps), SharePoint (the asset register), and a separate spreadsheet for licence tracking. Each context switch costs time and introduces the risk of error.
3. **IT changes are communicated badly.** Scheduled maintenance is emailed to an all-staff list and generates reply-all threads. There is no status page employees can check themselves, which drives unnecessary tickets during outages.
4. **Onboarding and offboarding are entirely manual.** The process is driven by a Google Sheet edited by multiple people simultaneously. Steps are regularly missed — a laptop not ordered, an account not provisioned — and Jordan must chase HR and the line manager individually to confirm each action.

---

### Needs from the Intranet

1. **A maintained knowledge base** with content ownership, last-reviewed timestamps, expiry flags, and version history — so Jordan can trust an article before acting on it.
2. **An integrated support view** that shows ticket, user profile, device, software licences, and relevant knowledge articles in one place, reducing tool-switching per ticket.
3. **A self-service IT request portal** with status tracking visible to the employee, handling common requests (password reset, software access, hardware request) without a ticket.
4. **A proactive system status page** accessible to all staff for planned maintenance and unplanned outages — so employees check status before submitting a ticket, and Jordan is not answering the same question by phone during every incident.

---

### Typical Day / Usage Scenario

Jordan starts the morning by checking the IT dashboard on the intranet: SLA performance, open ticket count, and any scheduled maintenance windows for the day. A user submits a ticket about VPN access failing. Jordan opens it and the intranet surfaces the associated knowledge article (last reviewed 3 weeks ago — still current), the user's device record, and their current software licences — all in a side panel. He resolves the issue in 12 minutes and marks the article as reviewed. Later, a new hire is starting Monday; Jordan sees the onboarding workflow on his task panel, checks off the laptop provisioning step, and the system automatically notifies HR that IT's tasks are complete, removing one manual chase email from his morning.

---

### Preferred Devices

**Primary:** Desktop on-site.
**Secondary:** Mobile when walking the floor to assist users at their desks — quick ticket lookup, status checks.

---

### Key Behaviours / Habits

- Task-driven: opens the intranet to do something specific, not to browse.
- Relies on shortcuts and quick links — will resist navigating through menus when on a call with a frustrated user.
- Writes knowledge articles when his workload allows, but only if the tool makes publishing quick and low-friction.
- Will naturally become an intranet advocate if the tool makes his job easier; will quietly stop using it if it adds steps.

---

### Frustrations That Would Make Him Abandon the Intranet

- A knowledge base with no indication of whether articles are current or stale.
- Having to leave the intranet to complete a task that logically belongs there (e.g. needing to open SharePoint for an asset record).
- A self-service portal that employees cannot find or trust, resulting in ticket volumes not dropping.
- Onboarding workflows that still require manual chasing and are not meaningfully more reliable than the current Google Sheet.

---

---

## Persona 3 — The Project Manager

### Marcus Okafor
**Age:** 41
**Job title:** Senior Project Manager
**Team:** Delivery / PMO
**Location:** Hybrid — office 3 days/week

**Photo description:** A person in a meeting room with a laptop and a tablet side by side, one showing a project timeline and the other open on a video call. A printed status report with handwritten annotations sits nearby.

> *"My job is to have the right information at the right time. The tools make that harder than it should be. I'm a human integration layer between systems that should talk to each other."*

---

### Background

Marcus has been a project manager for over a decade, the last five years at this company. He currently manages four concurrent projects spanning engineering, design, and third-party vendors. He is the person executives call when they need a portfolio overview and the person engineers call when they need a decision unblocked. He is highly organised but is spending an unsustainable proportion of his time manually assembling status information from disconnected sources — Jira, Confluence, a steering committee PowerPoint, a shared calendar — rather than delivering the actual work of project management. He is experienced enough to know that the problem is not people: it is tooling and governance.

---

### Technical Proficiency

**Level: Moderate.** Fluent with PM and productivity tools (Jira, Confluence, Miro, Slack, Google Workspace). Not a developer but comfortable with structured web applications. Understands integrations conceptually. Will not write code or edit a template — he needs the tool to do that.

---

### Goals

1. Get a consolidated portfolio view of all active projects — status, milestones, blockers, and resource allocation — without manually assembling it from four sources.
2. Ensure project decisions and meeting outcomes are documented and retrievable so that context is not lost between sprints or when team members change.
3. Give stakeholders a clear, consistent view of project progress without spending hours each week formatting status reports.
4. Identify and navigate escalation paths quickly when a cross-team dependency is blocked — knowing exactly who to contact and with what authority.

---

### Pain Points

1. **No unified project overview exists.** Four Jira boards, a steering deck, a Confluence page, and a shared calendar hold the information that should be in one place. When an executive asks for a portfolio summary, Marcus assembles it by hand every single time.
2. **Meeting decisions are undocumented.** There is no central decision log. Important choices are made verbally or buried in Slack threads, and when something is questioned later, nobody can point to when it was decided or by whom.
3. **Status reporting is inconsistent and too long.** Stakeholders do not read reports formatted inconsistently by different PMs. The effort of writing them is disproportionate to their reception.
4. **Retrospective actions are untracked.** Actions are captured in Miro or Confluence during the retro and never followed up. There is no ownership tracking, no accountability, and the same problems surface retro after retro.

---

### Needs from the Intranet

1. **An integrated project dashboard** that aggregates Jira board status, key milestones, open risks, and project documents into a single view — without requiring Marcus to manually update a separate summary page.
2. **A decision log** per project (and across the portfolio) with owner, date, rationale, and links to any associated artefacts — persistent and searchable.
3. **A resource availability calendar** showing team capacity, leave, and cross-project assignments, so Marcus can anticipate resourcing conflicts before they become blockers.
4. **Lightweight stakeholder update mechanism** — a one-page project summary auto-generated from live data that stakeholders can open from a direct link, replacing manually formatted email reports.

---

### Typical Day / Usage Scenario

Marcus arrives at his desk and opens the intranet portfolio dashboard. He can see at a glance: which of his four projects is on track (green), which has an overdue milestone (amber), and which has an unresolved risk with no owner (red). He clicks into the amber project, reads the three most recent status notes, and sees that a cross-team dependency on the infrastructure team is blocked. He uses the org chart to identify the right contact in IT, sends a message via the intranet's integrated directory, and logs a decision note that the dependency has been flagged. That afternoon, he prepares for a steering committee meeting by sharing the project's one-page dashboard link — no slide deck, no manual report — and the data is current because it was never manually entered in the first place.

---

### Preferred Devices

**Primary:** Desktop in the office; laptop when working from home.
**Secondary:** Tablet for meetings, checking dashboards, and reading updates. Occasionally mobile for quick status checks.

---

### Key Behaviours / Habits

- Dashboard-first: opens the intranet to assess state before taking action.
- Acts as an information broker — often the one who surfaces the intranet to colleagues who would not otherwise use it.
- Shares intranet links in emails and Slack to direct people to the authoritative source rather than duplicating information.
- Needs the intranet to hold persistent context that survives team member turnover.
- Will create and maintain project pages if the tool makes it easy; will default to ad-hoc Slack posts if it does not.

---

### Frustrations That Would Make Him Abandon the Intranet

- Project information that is out of date because it requires manual updating — if it takes more effort than a spreadsheet, he will go back to spreadsheets.
- No integration with Jira: if the intranet cannot surface live Jira data, it is not useful for his core job.
- An inability to share a direct link to a project dashboard with a non-technical stakeholder who is not a daily intranet user.
- A tool that records decisions in a format that cannot be searched or filtered.

---

---

## Persona 4 — The HR Manager

### Claire Fontaine
**Age:** 45
**Job title:** HR Business Partner
**Team:** People & Culture
**Location:** Hybrid — office 3 days/week

**Photo description:** A person at a clean desk with a softly lit background, looking at a laptop with a policy document visible on screen. A mug of tea is nearby. The setting feels approachable and professional — a space designed for conversations.

> *"I get the same five questions every single week. 'How do I book annual leave?' 'Where's the expense form?' 'How do I refer a friend?' All of it is on SharePoint. Nobody looks at SharePoint."*

---

### Background

Claire has been an HR professional for over 20 years and joined this company eight years ago. She is responsible for the full employee lifecycle: hiring, onboarding, performance, benefits, and offboarding. She is deeply invested in employee experience and company culture, and she is frustrated that the tools available to her make it difficult to deliver the consistent, accessible experience she knows employees deserve. She currently spends a significant portion of her week answering routine queries that the intranet should answer for her — meaning the genuinely strategic HR work gets squeezed.

---

### Technical Proficiency

**Level: Moderate.** Confident with productivity tools, HRIS platforms, and CMS-style content management. Not technical, but willing to learn tools that are well-designed. Will abandon any tool that requires developer involvement to make basic updates. Publishing content must be as straightforward as writing a Word document.

---

### Goals

1. Reduce the volume of routine HR queries by making policies, forms, and self-service tools easy for employees to find without contacting HR.
2. Deliver a consistent, well-structured onboarding experience for every new hire, regardless of which line manager or team they join.
3. Keep the policy library accurate, version-controlled, and demonstrably up to date — so that employees and auditors can trust it.
4. Communicate company culture and values in a way that persists beyond all-hands meetings and reaches employees day-to-day, not just at quarterly events.

---

### Pain Points

1. **The self-service gap.** HR policies live in a SharePoint folder that most employees have never navigated to. Benefits information was delivered in a PDF on day one that most people have since lost. Employees ask Claire the same five questions every week because the answers are not discoverable in practice — only in theory.
2. **Onboarding is inconsistent across teams.** Each line manager runs onboarding differently. There is no shared workflow that coordinates IT (provisioning), HR (documentation, benefits), and the manager (team introduction, 30/60/90 plan). New hires report feeling underprepared and overwhelmed.
3. **The org chart is a manual artefact.** Claire maintains a PowerPoint org chart that she updates by hand every time someone joins, leaves, or changes role. It is always slightly out of date, and employees who rely on it for role clarity or reporting line questions are often misled.
4. **No feedback loop between the intranet and employee sentiment.** Culture communication happens at all-hands meetings and in Slack posts that disappear. There is no mechanism for employees to respond to company news, raise suggestions, or participate in a pulse survey outside the annual performance review cycle.

---

### Needs from the Intranet

1. **A self-service HR hub** — prominently linked from the homepage — with clearly navigable answers to the most common questions (leave booking, expense process, benefits enrolment, referral scheme), structured so employees can solve them without contacting HR.
2. **A live, auto-updating org chart** connected to the HRIS, filterable by department, team, and location, with employee profiles that include photo, role, pronouns, and working hours.
3. **A structured onboarding journey** shared between HR, IT, the line manager, and the new hire — with task assignments, milestone checkpoints, and completion tracking visible to all parties.
4. **A policy library with version control, acknowledgement tracking, and expiry prompts** — so Claire can publish a policy update, know who has acknowledged it, and be alerted when it is due for review, without manual chasing.

---

### Typical Day / Usage Scenario

Claire starts the day by checking the HR dashboard on the intranet: three new hire starts this month, two with incomplete IT provisioning flagged, and one policy due for annual review. She opens the policy, updates one clause, and publishes it — the system automatically versions it and sends an acknowledgement request to all affected employees. Before lunch, she receives a notification: a new hire's 30-day milestone check-in is due. She reviews the structured onboarding task list: IT has completed provisioning, the manager has completed the introductory sessions, but the new hire has not yet completed the benefits enrolment module. She sends a prompt from within the intranet rather than drafting an email. In the afternoon, she publishes an all-staff announcement about the updated parental leave policy. The post will persist in the searchable news archive — it will not disappear from Slack after a week.

---

### Preferred Devices

**Primary:** Desktop (content publishing, policy management, reporting).
**Secondary:** Mobile for quick status checks, reviewing notifications, and reading announcements when away from her desk.

---

### Key Behaviours / Habits

- Content publisher as well as consumer — one of the few users who creates and manages intranet content rather than only reading it.
- Process-oriented: thinks in checklists and workflows; will adopt tools that make processes visible and trackable.
- Advocates for the intranet internally: if it reduces her query volume, she will actively promote it to employees and managers.
- Sensitive to tone and presentation — will notice if HR content looks neglected, inconsistently formatted, or out of date.
- Monitors adoption: will want to see analytics on which HR pages are most visited and which self-service flows are completed.

---

### Frustrations That Would Make Her Abandon the Intranet

- A CMS that requires a developer or IT ticket to publish or update content — this replicates the current SharePoint problem exactly.
- An org chart that is still manually maintained and immediately falls out of date.
- Onboarding tools that do not coordinate IT, HR, and manager tasks in one shared workflow — if the three parties are still chasing each other by email, the tool has not solved the problem.
- No analytics on HR content usage, making it impossible to measure whether self-service is working.

---

---

## Design Implications

The four personas collectively represent distinct but overlapping demands on the intranet. Taken together, they surface a clear set of design priorities.

---

### 1. Search is the single most critical feature

All four personas need to find things quickly. Alex (developer) and Jordan (IT support) need search that is cross-system, fast, and surfaces metadata about content currency. Marcus (PM) and Claire (HR) need search that makes documents and people findable by employees who do not know the system's structure. Search must be prominent, trustworthy, and capable of indexing across tools — it cannot be scoped only to the intranet's own pages. If search fails, every persona will default to asking colleagues, replicating the exact behaviour the intranet is meant to reduce.

---

### 2. The homepage must be role-aware and personalised

No single homepage layout serves all four users. Alex wants bookmarks and a filterable technical news feed; Jordan wants a task panel and SLA dashboard; Marcus wants a portfolio status view; Claire wants an HR workflow dashboard and a publishing prompt for overdue content reviews. Role-based personalisation — with a sensible default for each role and user control over widgets — is foundational, not a phase 2 enhancement.

---

### 3. Governance features are user-facing, not administrative

Three of the four personas are directly harmed by ungoverned content: Alex by stale documentation, Jordan by outdated knowledge articles, and Claire by a policy library with no version control. Content ownership, last-reviewed dates, and expiry prompts must be visible to readers, not just content administrators. Governance should feel like a natural part of the reading and publishing experience.

---

### 4. Cross-system integration determines whether the tool gets used

Marcus needs Jira data. Jordan needs asset and ticket data. Claire needs HRIS data for the org chart. Alex needs GitHub and Confluence indexed. In every case, the intranet's value depends on whether it can surface data that lives elsewhere — not on whether it is a well-designed standalone application. Integration quality is a UX decision, not purely a technical one: if integrations are absent or unreliable, users will continue to use the originating tools directly and the intranet becomes a duplicative layer.

---

### 5. The intranet must serve as persistent memory

All four personas are frustrated by ephemeral communication — Slack posts that scroll off, email attachments that are lost, decisions made verbally and never recorded. The intranet must be designed around the principle that important content is stored, searchable, and findable months after it was published. This affects information architecture (news archives, decision logs, searchable meeting notes), navigation (access to historical content, not just recents), and content modelling (structured metadata on every piece of content).

---

### 6. Content publishing must be genuinely self-service

Claire's persona represents a critical publishing user — and she will abandon any CMS that requires developer involvement for basic updates. The publishing experience needs to be as straightforward as a word processor for non-technical users, while still supporting structured content (version control, ownership, acknowledgement tracking). If the CMS is too complex, content will not be created or updated, and governance will decay — repeating the failure of the current tools.

---

### 7. Onboarding is a high-stakes, cross-persona use case

Three personas — Jordan, Claire, and implicitly Alex (as a team lead who onboards new engineers) — are directly involved in onboarding. They all feel its fragmentation acutely. A structured onboarding journey that coordinates tasks across IT, HR, the line manager, and the new hire is the highest-impact single feature the intranet can deliver. It is also a forcing function for the integration work required between HR, IT, and team pages — making it a strong candidate for a phased launch milestone.

---

*End of document*
