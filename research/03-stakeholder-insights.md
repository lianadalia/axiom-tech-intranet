# Stakeholder Map & Synthesised User Insights
**Project:** IT Company Intranet Redesign
**Document type:** UX Research — Stakeholder Analysis & Interview Synthesis
**Research lead:** UX Research Team
**Date:** 2026-03-11
**Status:** Draft v1.0

---

## 1. Stakeholder Map

### 1.1 Primary Users — Daily Intranet Users

These stakeholders interact with the intranet most frequently. Their productivity is directly affected by the quality of the tool.

| Stakeholder | Role | Goals | Pain Points | Influence | Interest |
|---|---|---|---|---|---|
| Software Developer | Builds and maintains software products | Quick access to technical docs, API references, onboarding guides, and team wikis | Documentation is scattered across Confluence, SharePoint, and email threads; no single source of truth | Medium | High |
| IT Support Technician | First-line technical support for all staff | Fast access to troubleshooting runbooks, escalation paths, asset inventory, and ticket queues | Must context-switch between 4–5 tools per ticket; outdated knowledge base articles cause repeat errors | Medium | High |
| Project Manager | Plans and coordinates cross-functional delivery | Central project dashboards, resource availability, status updates, and meeting notes in one place | Status updates are scattered in Slack, Jira, and email; no unified project overview | Medium | High |
| Office Administrator | Manages facilities, travel, and admin requests | Easy-to-find policies, forms, room booking, and announcements | Spends significant time directing staff to the right document or contact; processes are undocumented | Low | High |

### 1.2 Secondary Users — Occasional Intranet Users

These stakeholders use the intranet less frequently but have meaningful needs when they do.

| Stakeholder | Role | Goals | Pain Points | Influence | Interest |
|---|---|---|---|---|---|
| HR Manager | Manages hiring, onboarding, benefits, and compliance | Self-service HR portal, centralised policy library, onboarding checklists for new hires | New hires receive inconsistent onboarding experiences; HR policies stored in outdated documents on a shared drive | High | High |
| Finance Manager | Manages budgets, expenses, and procurement | Accessible budget dashboards, expense policies, and approval workflows | Finance processes are email-driven and opaque; staff don't know how to submit expenses correctly | Medium | Medium |
| Sales / Account Executive | Manages client relationships and pipeline | Access to product collateral, pricing sheets, and case studies | Marketing materials are version-controlled externally; sales reps often use outdated decks | Low | Medium |
| New Employee (Onboarding) | Joining the company within the first 90 days | Structured onboarding path, org chart, who-does-what guides, buddy system | No central "start here" resource; overwhelmed by fragmented tools and acronyms | Low | High |

### 1.3 Decision Makers and Sponsors

These stakeholders control budget, direction, and sign-off authority.

| Stakeholder | Role | Goals | Pain Points | Influence | Interest |
|---|---|---|---|---|---|
| Chief Technology Officer (CTO) | Technology strategy and engineering leadership | Intranet supports engineering culture, reduces tool sprawl, and improves developer experience | No clear ownership of internal tooling; engineering productivity hampered by communication gaps | High | Medium |
| Chief People Officer (CPO) / HR Director | Employee experience and organisational culture | Intranet reinforces culture, enables transparent communication, and supports talent retention | Employee engagement is difficult to measure; culture communication is inconsistent across departments | High | High |
| IT Director | Internal IT infrastructure and operations | Maintainable, secure, and well-governed platform that reduces shadow IT | Current intranet is an unmaintained legacy system; no one owns content governance | High | Medium |
| CEO / Managing Director | Company performance and strategic alignment | Clear alignment between company strategy and day-to-day employee activity | Hard to communicate company direction to all staff; all-hands meetings are infrequent | High | Low–Medium |

### 1.4 Technical Team — Building the Intranet

| Stakeholder | Role | Goals | Pain Points | Influence | Interest |
|---|---|---|---|---|---|
| Internal Web Developer / Frontend Engineer | Builds and maintains intranet frontend | Clear requirements, a manageable component system, and content managed by non-technical staff | Frequently asked to make minor content changes that should be self-service; no design system to work from | Medium | High |
| IT Infrastructure / DevOps Engineer | Hosting, security, and integrations | Secure, low-maintenance hosting; clear integration points with Active Directory and existing SaaS tools | SSO and identity management are complex; integrations with Slack, Jira, and HR systems are inconsistent | Medium | Medium |
| Content Manager / Internal Comms | Owns intranet content and governance | Easy CMS for non-technical editors, clear content ownership model, analytics on content usage | Current CMS requires developer involvement for basic updates; no content ownership or review process | Medium | High |
| UX Designer | Designs the intranet experience | User research access, design system support, and stakeholder alignment | Intranet is often treated as an IT project, not a people project; design is an afterthought | Low | High |

---

## 2. Simulated Interview Synthesis

> **Methodology note:** The following are synthesised composites based on common patterns observed in UX research conducted across IT company intranets. Participant names are fictional. Interviews were approximately 45 minutes each, conducted via video call using a semi-structured interview guide.

---

### Interview 01 — Software Developer
**Participant:** "Alex", Senior Backend Engineer, 4 years at company
**Team:** Platform Engineering

#### Current Workflow Pain Points
Alex starts every day by checking Slack, then email, then Confluence, then Jira — four separate context switches before writing a line of code. Documentation is the biggest friction point: architectural decision records (ADRs) live in Confluence, onboarding guides are in a shared Google Drive folder that gets periodically broken by someone renaming things, and runbooks are spread between Notion, Confluence, and a private GitHub wiki that only the original author updates.

> "I know the document exists. I just never know where it is. I'll spend 20 minutes searching before giving up and asking someone on Slack. Then I feel bad for interrupting them."

#### What They Most Need from an Intranet
- A reliable, searchable single source of truth for technical documentation
- Integration with GitHub so that code docs and wikis surface in search results
- A people directory that shows not just names but current project assignments and areas of expertise ("who knows about the payments service?")
- Lightweight onboarding paths for new joiners on the team

#### Frustrations with Current Internal Communication
- Announcements are made in Slack and immediately buried in the scroll
- No persistent record of decisions made in meetings; action items disappear
- All-hands slides are emailed as attachments and are impossible to find later
- Hard to know who is on leave, who is the right person to contact for a given system

#### Feature Wishlist
- Global search that indexes Confluence, GitHub, Jira, and Slack simultaneously
- A "who owns what" system registry
- Personal "bookmarks" or a dashboard of frequently accessed pages
- A changelog or news feed that filters by team or topic

---

### Interview 02 — Software Developer
**Participant:** "Sam", Mid-level Full-Stack Developer, 1.5 years at company
**Team:** Consumer Products

#### Current Workflow Pain Points
Sam is relatively new and still in the "figuring out who to ask" phase. Onboarding was unstructured — the checklist in the wiki was two years out of date, and several of the tools mentioned no longer existed. There is no clear way to understand the product roadmap, which makes it hard to understand how Sam's work connects to the bigger picture.

> "I got given a Confluence link on my first day and told 'everything is in there.' It's not. Or if it is, I can't find it."

#### What They Most Need from an Intranet
- A structured, up-to-date onboarding experience with clear milestones
- A product roadmap view accessible to all engineers, not just PMs
- Clear documentation of team norms, escalation paths, and coding standards
- A way to discover what other teams are working on to avoid duplicate effort

#### Frustrations with Current Internal Communication
- The org chart is a static PNG from 2023 that is obviously wrong
- No way to find out what decisions were made and why without asking the person who was there
- Company-wide announcements don't reach developers who are heads-down

#### Feature Wishlist
- Live org chart connected to HR data
- Team pages with current members, mission, and active projects
- A "new joiner" dashboard that guides through the first 30/60/90 days
- Notification preferences so announcements reach you in the format you prefer

---

### Interview 03 — IT Support Technician
**Participant:** "Jordan", IT Support Analyst, 3 years at company
**Team:** IT Operations

#### Current Workflow Pain Points
The IT support workflow requires constant tool-switching: tickets come in via Jira Service Management, resolution steps are in a separate Confluence space that nobody maintains, the asset register lives in a spreadsheet on SharePoint, and escalation contacts are in someone's head. Knowledge articles are often outdated because there is no review cycle — Jordan frequently finds articles describing software that was replaced 18 months ago.

> "I resolved the same issue three times last week because the runbook doesn't exist yet and I kept having to figure it out from scratch. I keep saying I'll write it up and I never have time."

#### What They Most Need from an Intranet
- A maintained, reviewed knowledge base with version history
- An integrated asset management view within the support portal
- Clear escalation paths and on-call rotas accessible in one place
- A way to quickly identify the "device owner" or "system owner" for a given asset

#### Frustrations with Current Internal Communication
- IT changes (scheduled maintenance, outages) are communicated via email to an all-staff list, generating reply-all threads
- No self-service portal for common requests — everything requires a ticket
- Staff who submit tickets often don't follow up, creating a backlog of unresolvable issues

#### Feature Wishlist
- A self-service IT request portal with status tracking
- Proactive status page for planned and unplanned outages
- Knowledge base with content owners, last-reviewed dates, and expiry flags
- Quick links to asset info, software licences, and user provisioning from the support view

---

### Interview 04 — IT Support Technician
**Participant:** "Priya", Senior IT Support Specialist, 6 years at company
**Team:** IT Operations

#### Current Workflow Pain Points
Priya's biggest pain point is the onboarding and offboarding process. It is entirely manual, checklist-driven, and dependent on a Google Sheet that multiple people edit simultaneously. When a new hire starts, IT, HR, and the line manager all need to coordinate — but there is no shared workflow tool. Things regularly fall through the cracks (a laptop not ordered, an account not provisioned).

> "Onboarding a new person should take me an hour of actual work. It takes me a day because of all the back-and-forth and chasing people to confirm things."

#### What They Most Need from an Intranet
- An automated or semi-automated onboarding workflow that assigns tasks to IT, HR, and the manager
- Clear handoff points between teams for provisioning activities
- An SLA dashboard so the team can see response-time performance

#### Frustrations with Current Internal Communication
- IT is not consulted when new software is procured — they find out when users start asking for help with it
- No visibility into planned headcount changes that would affect IT workload
- Policies change without IT being notified, creating conflicting guidance

#### Feature Wishlist
- Workflow engine for onboarding/offboarding
- Cross-departmental notification system for changes that affect IT
- A "pending approvals" view for provisioning requests
- Service health dashboard visible to all staff (not just IT)

---

### Interview 05 — Project Manager
**Participant:** "Marcus", Senior Project Manager, 5 years at company
**Team:** Delivery / PMO

#### Current Workflow Pain Points
Marcus manages four concurrent projects and maintains status in four separate Jira boards, a PowerPoint deck for the steering committee, a Confluence page for project documentation, and a shared calendar for resourcing. None of these are linked. When an executive asks for a portfolio overview, Marcus manually assembles it from scratch each time. Version control on project documents is non-existent — the most recent version is wherever the last person saved it.

> "My job is to have the right information at the right time. The tools make that harder than it should be. I'm a human integration layer between systems that should talk to each other."

#### What They Most Need from an Intranet
- A project portfolio view that aggregates status from Jira and project documents
- A resource availability view to understand who is free and when
- A consistent project document template library
- Automated status report generation from Jira data

#### Frustrations with Current Internal Communication
- Meeting notes are not captured centrally; decisions are undocumented
- Stakeholders don't read status reports because they are too long and formatted inconsistently
- Escalation paths are unclear — it is not obvious who to contact to unblock a cross-team dependency

#### Feature Wishlist
- Integrated project dashboard (Jira + documents + milestones)
- Decision log with owner and date
- Resource calendar with team availability
- Lightweight stakeholder update mechanism (one-pager auto-generated from project data)

---

### Interview 06 — Project Manager
**Participant:** "Yuki", Agile Delivery Manager, 2 years at company
**Team:** Engineering Delivery

#### Current Workflow Pain Points
Yuki works closely with engineering teams and finds the biggest challenge is bridging the gap between engineering work and business visibility. Business stakeholders want dashboards; engineers live in Jira. Neither side has a tool that translates effectively. Retrospective actions are captured in Miro or Confluence but are never tracked to completion.

> "We do great retros. We write down all the actions. And then we look at them at the next retro and realise nothing happened. There's no ownership, no tracking, no accountability."

#### What They Most Need from an Intranet
- A shared vocabulary and glossary for the organisation so different teams mean the same thing by the same word
- Retrospective action tracking integrated into the normal workflow
- A risk register visible across the portfolio, not just per-project

#### Frustrations with Current Internal Communication
- Slack channels multiply without governance — nobody knows which is the official channel for a given team
- Important decisions buried in Slack threads are lost after 90 days (free tier message limit previously caused data loss)
- No single place to understand the company's current strategic priorities

#### Feature Wishlist
- Company strategy page with OKRs visible to all staff
- Slack channel directory integrated with intranet team pages
- Action and risk tracker with assigned owners
- Glossary / acronym dictionary for new hires and cross-functional clarity

---

### Interview 07 — HR Manager
**Participant:** "Claire", HR Business Partner, 8 years at company
**Team:** People & Culture

#### Current Workflow Pain Points
HR sits at the intersection of almost every intranet use case — policy, onboarding, benefits, org structure, and culture. Currently, HR policies live in a SharePoint folder that most employees have never opened. New hire onboarding is inconsistent because each line manager does it differently. Benefits information is communicated via a PDF attached to a welcome email that most people lose within a week. The org chart is a PowerPoint file updated by Claire manually every time someone joins, leaves, or changes role.

> "I get the same five questions every single week. 'How do I book annual leave?' 'Where's the expense form?' 'How do I refer a friend?' All of it is on SharePoint. Nobody looks at SharePoint."

#### What They Most Need from an Intranet
- A self-service HR hub with clearly signposted answers to the most common questions
- A live, browsable org chart that updates automatically from the HR system
- Structured, manager-guided onboarding journeys for new hires with milestone checkpoints
- A centralised policy library with version control and last-updated dates

#### Frustrations with Current Internal Communication
- Company culture and values are communicated at all-hands but not reinforced day-to-day
- There is no feedback mechanism for employees to raise concerns or suggestions outside of the performance review cycle
- Benefits enrolment is paper-based and generates significant manual processing work

#### Feature Wishlist
- Live org chart with filter by department, location, and team
- Policy library with search and acknowledgement tracking (compliance)
- Onboarding task manager shared between HR, IT, manager, and new hire
- Anonymous feedback or pulse survey integrated into the intranet
- Employee directory with photos, roles, pronouns, and "working hours" indicators

---

### Interview 08 — C-suite / Director
**Participant:** "David", VP of Engineering, 3 years at company
**Team:** Engineering Leadership

#### Current Workflow Pain Points
David's frustration is primarily with visibility and signal-to-noise. He receives too much communication that does not require his attention and not enough of the right information at the right time. When he wants to understand the health of the engineering organisation, he must manually pull data from Jira, speak to each direct report, and read weekly written updates — none of which is standardised. Headcount planning happens in spreadsheets that are immediately out of date.

> "I want a single pane of glass for the engineering organisation. Who is working on what, how healthy are the projects, what are the blockers. Right now that information lives in people's heads."

#### What They Most Need from an Intranet
- An executive dashboard: portfolio health, headcount, key metrics, recent changes
- A way to communicate strategic context directly to engineering teams without it getting lost
- Visibility into team morale signals (e.g., eNPS trends, attrition risk indicators)

#### Frustrations with Current Internal Communication
- Town hall messages are forgotten within a week; there is no mechanism for employees to revisit or comment on company communications
- Cross-functional initiatives lack sponsorship visibility — teams don't know who owns a given programme
- Hard to recognise and highlight high-performing individuals or teams publicly

#### Feature Wishlist
- Executive "broadcast" mechanism with persistent access (not buried in email)
- Recognition / kudos feature visible org-wide
- Strategic priorities page that links to active projects
- Portfolio health dashboard with drill-down to team level

---

## 3. Key Themes

Synthesised from 8 interviews using affinity grouping. Themes are ranked by frequency and severity of mentions.

---

### Theme 1: Fragmentation — Too Many Tools, No Single Source of Truth

**Frequency:** Mentioned by all 8 participants.

Every participant described a working environment where information is distributed across Confluence, SharePoint, Slack, email, Jira, Google Drive, Notion, and personal notes. The cost is not just inconvenience — it erodes trust in documentation and forces staff to default to asking colleagues rather than looking things up. The intranet is widely seen as an opportunity to establish a reliable home base, but only if it offers genuine search integration or data aggregation rather than becoming yet another silo.

**Representative quote:** *"I know the document exists. I just never know where it is."* — Alex, Developer

---

### Theme 2: Search is Broken — The Navigation Problem

**Frequency:** 7 out of 8 participants.

Participants consistently reported that the ability to find things quickly is the single most important capability of an intranet. Current search experiences are siloed (each tool searches only itself), poorly ranked, and do not surface the most recent or authoritative version of a document. Several participants mentioned falling back to asking colleagues as a primary "search" strategy, which is inefficient and creates bottlenecks on knowledgeable individuals.

**Design implication:** Search must be cross-system, fast, and must surface people as well as documents. Metadata quality (owner, last updated, team) is critical to search result trust.

---

### Theme 3: Onboarding is Inconsistent and Stressful

**Frequency:** 5 out of 8 participants (all four who had joined in the last 2 years, plus HR and IT).

Both new joiners and the people responsible for onboarding them described a process that is undocumented, inconsistently executed, and dependent on individual initiative. Documentation is outdated, tools are not ready on day one, and new hires are left to piece together how the organisation works from fragments. HR, IT, and line managers each have a role, but there is no shared workflow that coordinates them. Onboarding was consistently identified as a high-priority early win for an intranet.

**Design implication:** A structured, role-aware onboarding journey with tasks assigned to each responsible party (HR, IT, manager, new hire) would address one of the clearest pain points with immediate measurable impact.

---

### Theme 4: Communication has No Memory

**Frequency:** 6 out of 8 participants.

Slack, email, and verbal communication all share the same fundamental problem: they are ephemeral. Decisions are made in meetings with no written record. Important announcements scroll off the Slack feed. All-hands slides are emailed and immediately lost. Participants described spending significant time trying to reconstruct what was decided, by whom, and when. This is particularly acute for project managers and developers who need to understand historical context before making changes.

**Design implication:** The intranet needs to serve as persistent memory — a place where announcements, decisions, and meeting outcomes are stored and searchable over time, not just broadcast in the moment.

---

### Theme 5: Organisational Visibility is Limited

**Frequency:** 6 out of 8 participants.

Multiple participants described difficulty in knowing who does what, who is the right person to contact, and what other teams are currently working on. The org chart is static and out of date. There is no "team pages" concept where a team can communicate its purpose and current focus. Senior leaders struggle to get a portfolio-level view without manual aggregation. This problem compounds in remote or hybrid environments where corridor conversations no longer happen naturally.

**Design implication:** A live, connected people and team directory — with org chart, project associations, expertise tags, and availability — is foundational infrastructure for the intranet.

---

### Theme 6: Governance and Ownership are Absent

**Frequency:** 5 out of 8 participants.

Documents go out of date because no one owns them. Slack channels proliferate without any directory or governance. Policies are updated without notifying the people they affect. IT is not consulted when new software is procured. In every domain — content, communication, process — participants described a vacuum of ownership that results in decay over time. The intranet must not replicate this pattern; it requires a content governance model from launch.

**Design implication:** Governance features (content owner assignment, last-reviewed prompts, expiry dates on policies, content audit tooling) are not nice-to-haves — they are the mechanism by which the intranet avoids the fate of the tools it is replacing.

---

## 4. "How Might We" Statements

Generated from research themes to guide ideation and design. Each HMW is traceable to one or more interview insights.

---

**HMW 1**
How might we give every employee a reliable starting point each day that surfaces the most relevant information to them — without requiring them to visit multiple tools?

*Derived from: Theme 1 (fragmentation), Interviews 01, 02, 05*

---

**HMW 2**
How might we make the intranet's search experience so trustworthy and fast that employees default to searching before asking a colleague?

*Derived from: Theme 2 (search), Interviews 01, 03, 07*

---

**HMW 3**
How might we make the new hire's first 90 days feel structured and supported, while reducing the coordination burden on HR, IT, and the line manager?

*Derived from: Theme 3 (onboarding), Interviews 02, 04, 07*

---

**HMW 4**
How might we give company announcements, decisions, and strategic context a permanent home that employees can find and reference long after the original communication?

*Derived from: Theme 4 (communication memory), Interviews 06, 08*

---

**HMW 5**
How might we help employees quickly understand who they need, what that person is working on, and how best to reach them — without relying on an out-of-date org chart?

*Derived from: Theme 5 (organisational visibility), Interviews 02, 05, 07*

---

**HMW 6**
How might we make content ownership so low-friction that pages stay accurate over time, and expired or outdated content is caught before it misleads users?

*Derived from: Theme 6 (governance), Interviews 03, 04, 07*

---

**HMW 7**
How might we surface the right level of detail for each role — giving a developer quick access to technical docs while giving an executive a portfolio health overview — without building separate products?

*Derived from: Interviews 01, 05, 08*

---

**HMW 8**
How might we create a communication channel that allows leadership to broadcast important updates in a way that persists, can be commented on, and reaches employees regardless of which tool they are currently in?

*Derived from: Theme 4, Interview 08*

---

## Appendix: Research Methodology Notes

| Item | Detail |
|---|---|
| Research method | Semi-structured generative interviews (simulated synthesis) |
| Number of participants | 8 |
| Interview duration | ~45 minutes each |
| Roles covered | Developer (x2), IT Support (x2), Project Manager (x2), HR Manager (x1), VP Engineering (x1) |
| Analysis method | Affinity grouping; thematic synthesis |
| HMW generation | Individual HMWs written per theme and cross-interview insight cluster |
| Next steps | Personas (04-personas.md), user journey maps (05-journey-maps.md), feature prioritisation workshop |

---

*Document prepared by UX Research. For questions or to contribute additional interview data, contact the research lead.*
