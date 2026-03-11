# User Journey Maps: IT Company Intranet
**Project:** IT Company Intranet Redesign
**Document type:** UX Research — User Journey Maps
**Research lead:** UX Research Team
**Date:** 2026-03-11
**Status:** Draft v1.0
**Derived from:** 01-research-plan.md, 03-stakeholder-insights.md

---

## How to Read These Maps

Each journey map follows the same structure:

- **Phase** — The named stage of the journey
- **Actions** — Concrete steps the user takes
- **Touchpoints** — Intranet features or pages they interact with
- **Thoughts** — What is going through their mind (representative inner monologue)
- **Emotions** — Emotional state on a five-point scale: 😤 Frustrated → 😟 Anxious → 😐 Neutral → 🙂 Hopeful → 😊 Satisfied
- **Pain Points** — Problems or friction encountered at this phase
- **Opportunities** — Design interventions that would improve the experience

---

---

## Journey Map 1: "First Day at the Company"

**Persona:** "Sam" — Mid-level Full-Stack Developer, newly hired, joining the Consumer Products team. Technically confident but unfamiliar with internal tools, org structure, and company norms. Has never met most colleagues in person.

**Scenario:** Sam's first working day and the following week. The journey covers everything from receiving the welcome email before Day 1 through to the end-of-week check-in.

---

### Phase 1: Before Day 1

| Element | Detail |
|---|---|
| **Actions** | Receives a welcome email from HR. Tries to find out what to expect on Day 1. Googles the company. Reads the employment contract. May attempt to access any links in the welcome email. |
| **Touchpoints** | Welcome email (HR-sent), any pre-boarding portal link if provided, company website (public) |
| **Thoughts** | *"Am I supposed to do anything before I arrive? What time do I show up? Who do I ask? Will my laptop be ready? I don't want to look unprepared."* |
| **Emotions** | 😟 Anxious — excited but uncertain; no structured pre-boarding experience exists |
| **Pain Points** | No pre-boarding intranet access; welcome email is generic and does not specify what to expect; no list of what IT will have ready; no introduction to the buddy or line manager beforehand |
| **Opportunities** | Send a pre-boarding "Day 1 Readiness" page (accessible without full SSO) covering: who to contact on arrival, what equipment to expect, a brief team introduction, and a 30/60/90-day outline |

---

### Phase 2: Arrival and First Login

| Element | Detail |
|---|---|
| **Actions** | Arrives at office or logs in remotely. Receives laptop. Attempts to log in to intranet via SSO. Lands on the homepage for the first time. Looks for something that says "start here". |
| **Touchpoints** | Intranet homepage, SSO login screen, IT provisioning confirmation, welcome banner (if present) |
| **Thoughts** | *"OK, I'm in. Now what? This looks like a normal homepage — is there anything for new people? I don't want to interrupt someone just to ask where the onboarding guide is."* |
| **Emotions** | 😐 Neutral — relief at getting in, but immediately unsure of what to do next |
| **Pain Points** | Homepage designed for existing employees, not new joiners; no "Welcome, Sam — here's where to start" moment; onboarding checklist not surfaced automatically; SSO may fail if provisioning is incomplete |
| **Opportunities** | Trigger a personalised "New Joiner" dashboard for all accounts in their first 90 days — surfaced automatically on first login. Include: checklist of Day 1 tasks, IT setup status, link to the team page, buddy contact, and HR handbook |

---

### Phase 3: Finding Team Information

| Element | Detail |
|---|---|
| **Actions** | Searches for their team name. Looks for an org chart. Tries to find out who their colleagues are, what projects they are on, and who to go to for what. |
| **Touchpoints** | People directory, org chart, team pages, search bar |
| **Thoughts** | *"Who is in my team again? I met a few people in the interview but I don't remember everyone's names. What is the team actually working on right now? Who do I report bugs or blockers to?"* |
| **Emotions** | 😟 Anxious → 😐 Neutral — depends on whether the org chart and team page are up to date |
| **Pain Points** | Org chart is a static PNG from 2023 (per Sam's interview); team pages may not exist or may be stale; no indication of who is available vs on leave; no "areas of expertise" tags to know who to approach for what |
| **Opportunities** | Live org chart synced with HR system; team pages with current members, active sprint/project, and "who owns what" roles; availability indicators; expertise/skill tags on people profiles |

---

### Phase 4: Setting Up Tools

| Element | Detail |
|---|---|
| **Actions** | Looks for the list of tools Sam should have access to. Tries to find setup guides for the development environment, GitHub, Jira, and Slack. Follows any IT setup documentation. Raises an access request if something is missing. |
| **Touchpoints** | IT self-service portal, software access request form, knowledge base (IT setup guides), new joiner checklist |
| **Thoughts** | *"My Jira access isn't working. Is there a form to fill in or do I email someone? I don't even know who to email. The guide linked from the onboarding doc 404s."* |
| **Emotions** | 😤 Frustrated — broken links and manual processes slow down what should be a smooth setup |
| **Pain Points** | Onboarding checklists reference outdated tools or broken links; access requests require emailing IT rather than a self-service form; no status tracker showing which provisioning tasks are complete vs pending; IT has no visibility of start dates to prepare in advance |
| **Opportunities** | IT onboarding tasks automated via workflow engine (triggered by HR system start date); self-service access request portal with status tracking; living setup guides with last-reviewed dates; new joiner checklist items ticked off automatically when provisioning completes |

---

### Phase 5: Finding Policies and the Employee Handbook

| Element | Detail |
|---|---|
| **Actions** | Searches for the employee handbook, leave policy, expense process, and code of conduct. Tries various search terms. Asks a colleague when search fails. |
| **Touchpoints** | Search bar, HR hub / policy library, employee handbook page |
| **Thoughts** | *"How many days of holiday do I get? How do I actually book leave — is there a system? What's the expense policy? I don't want to look clueless but I can't find anything."* |
| **Emotions** | 😟 Anxious → 😤 Frustrated — important information that new employees need most is the hardest to find |
| **Pain Points** | Policies stored in SharePoint with no intranet surfacing; search returns multiple conflicting versions of the same document; no "last updated" date visible; no acknowledgement mechanism to confirm Sam has read required policies |
| **Opportunities** | Centralised HR policy library with search, clear last-updated dates, and version history; compliance acknowledgement tracking; top 5 "new joiner must-reads" surfaced on the onboarding dashboard; HR hub with FAQ answers to the most common new hire questions |

---

### Phase 6: End of First Week Check-in

| Element | Detail |
|---|---|
| **Actions** | Reflects on the week. Looks for any missed tasks on the onboarding checklist. Completes a short pulse survey if prompted. Bookmarks pages Sam has been using most. |
| **Touchpoints** | Onboarding checklist, intranet homepage, bookmarks / saved pages, pulse survey widget |
| **Thoughts** | *"That was a lot. I still don't fully understand the product roadmap or how my work connects to the bigger picture. I've got most tools working. I wish I knew what I was supposed to know by now."* |
| **Emotions** | 😐 Neutral → 🙂 Hopeful — end of a tiring week; beginning to feel oriented |
| **Pain Points** | No mechanism to check progress against expected 30-day milestones; no way to flag onboarding gaps; line manager has not been prompted to do a structured check-in; product roadmap not visible to engineers |
| **Opportunities** | Structured 30/60/90-day milestone tracker visible to both new hire and manager; automated end-of-week check-in prompt with 2–3 questions; product roadmap page visible to all staff; "things to explore in week 2" content suggestions to keep momentum |

---

**Journey 1 summary emotional arc:**

```
Before Day 1     Login        Team Info    Tools Setup   Policies     Week 1 End
   😟 ─────────── 😐 ─────── 😟 ──────── 😤 ─────────── 😤 ──────── 😐 → 🙂
```

---

---

## Journey Map 2: "Raising and Resolving an IT Issue"

**Persona:** "Claire" — HR Business Partner, 8 years at company. Non-technical, confident with standard office software. Her laptop screen has gone black intermittently for two days.

**Scenario:** Claire experiences a hardware problem and needs to get it diagnosed and resolved through IT support. She is busy and cannot afford to lose her laptop for long.

---

### Phase 1: Problem Occurs

| Element | Detail |
|---|---|
| **Actions** | Notices the issue has become consistent enough to act on. Tries restarting the laptop. Issue persists. Decides to contact IT. |
| **Touchpoints** | No intranet interaction yet; issue is in the physical world |
| **Thoughts** | *"This has happened twice today. I can't keep working like this. How do I even contact IT? Do I email someone? Is there a number? I hope I don't lose anything."* |
| **Emotions** | 😤 Frustrated — time pressure, uncertainty about how to get help, worry about data loss |
| **Pain Points** | No clear "IT Help" shortcut on homepage or in browser bookmarks; how to contact IT is not obvious unless you already know; no proactive status page to check if this is a known issue |
| **Opportunities** | Prominent "Get IT Help" entry point on the intranet homepage and in the nav; service status banner for known issues that might match common symptoms; "Is this a known issue?" check before submitting a ticket |

---

### Phase 2: Searching for Help

| Element | Detail |
|---|---|
| **Actions** | Navigates to the intranet. Looks for an IT section. Tries searching "screen flickering" or "display problem". Reads any knowledge base article that looks relevant. Attempts the suggested self-fix steps. |
| **Touchpoints** | Intranet homepage nav, IT support hub, search bar, knowledge base articles |
| **Thoughts** | *"Is there a self-help guide? I'd rather try fixing it myself than wait for someone. But I don't want to make it worse. These instructions look out of date — does this apply to my laptop model?"* |
| **Emotions** | 😐 Neutral — willing to self-serve but quickly loses confidence if articles feel stale or irrelevant |
| **Pain Points** | Knowledge base articles lack last-reviewed dates so Claire cannot tell if they are current; articles describe outdated software versions; search returns too many loosely relevant results with no quality signal; no indication of which articles have been verified by IT |
| **Opportunities** | Knowledge base articles display last-reviewed date, content owner, and a "Was this helpful?" rating; search results surfaced with relevance indicators; articles tagged by hardware model or OS version for filtering; clear escalation prompt at the bottom of every article ("Still stuck? Raise a ticket") |

---

### Phase 3: Submitting a Ticket

| Element | Detail |
|---|---|
| **Actions** | Decides the self-help article did not resolve the issue. Navigates to the ticket submission form. Fills in the form: description, category, urgency, device details. Submits and receives a confirmation. |
| **Touchpoints** | IT self-service portal, ticket submission form, confirmation screen / email |
| **Thoughts** | *"OK, I'll just raise a ticket. I hope I'm filling this in correctly. 'Priority' — is this urgent or not? My screen keeps going black, that's urgent to me. What category is this even? Display? Hardware? Laptop?"* |
| **Emotions** | 😟 Anxious → 😐 Neutral — form completion feels like a test she might fail; confirmation brings mild relief |
| **Pain Points** | Priority and category fields require knowledge of IT taxonomy that non-technical users do not have; form asks for asset tag number — Claire does not know where to find this; no estimated response time shown at submission; confirmation email is a generic auto-response with no SLA information |
| **Opportunities** | Smart form with plain-language category options ("My screen / display", "Laptop won't start", "Can't access software"); auto-populate device details from the asset register using the user's SSO identity; SLA estimate shown at submission confirmation ("You'll hear from us within 4 working hours"); ticket reference number easy to copy and share |

---

### Phase 4: Waiting and Tracking

| Element | Detail |
|---|---|
| **Actions** | Returns to work on another device or tolerates the issue. Checks for an update the following morning. Navigates back to the IT portal to find the ticket. Tries to find where ticket status is shown. |
| **Touchpoints** | IT self-service portal, ticket tracker / "My Tickets" view, email notifications |
| **Thoughts** | *"Has anyone looked at this? It's been a day. I don't want to chase them but I also need my laptop working. Where do I find my ticket? I can't find the confirmation email."* |
| **Emotions** | 😟 Anxious → 😤 Frustrated — silence from IT creates uncertainty; finding the ticket status requires effort |
| **Pain Points** | No proactive status update sent when ticket is picked up; "My Tickets" view is buried in the IT portal; ticket status labels ("Open", "In Progress") are not meaningful to non-technical users; no indication of whether IT needs more information from Claire |
| **Opportunities** | Proactive notifications at key status transitions (ticket assigned, diagnosis complete, solution proposed); plain-language status labels ("We've received your request", "An engineer is working on this", "We need more info from you"); "My Tickets" widget on the intranet homepage for quick access; two-way messaging within the ticket |

---

### Phase 5: Issue Resolved

| Element | Detail |
|---|---|
| **Actions** | Receives a notification that the ticket has been resolved or that IT has diagnosed the issue. Follows the remediation steps (e.g., settings change, hardware replacement booked). Confirms the issue is fixed. Ticket is closed. |
| **Touchpoints** | Email or intranet notification, ticket detail page, knowledge base (if resolution steps are linked), IT booking system (if repair is needed) |
| **Thoughts** | *"Oh good, it's a known driver issue — they've sent a fix. Wait, these steps say to go into Device Manager. I don't know how to do that. Can I just call them?"* |
| **Emotions** | 🙂 Hopeful → 😐 Neutral — relief that help arrived, but resolution steps may still require technical literacy |
| **Pain Points** | Resolution instructions assume technical knowledge; no escalation to in-person or phone support if remote fix fails; ticket closed before Claire has confirmed the fix actually worked; no record of the resolution in Claire's profile for future reference |
| **Opportunities** | Resolution instructions written for non-technical users with screenshots; option to escalate to in-person visit within the ticket; "Did this fix your issue?" confirmation step before auto-closing; resolved tickets stored in "My IT History" for reference if the issue recurs |

---

### Phase 6: Post-Resolution Feedback

| Element | Detail |
|---|---|
| **Actions** | Receives a short satisfaction survey. Optionally rates the support experience. May or may not respond. Returns to normal work. |
| **Touchpoints** | Satisfaction survey (email or intranet notification), IT support hub |
| **Thoughts** | *"It was fine in the end. A bit slow but they fixed it. I'll skip the survey — I don't have time. Although it would have been quicker if the self-help article had actually worked."* |
| **Emotions** | 😐 Neutral → 🙂 Hopeful — issue resolved; feedback opportunity missed if survey is too long or poorly timed |
| **Pain Points** | Feedback surveys are often emailed separately and ignored; no mechanism to capture the experience of the self-service phase (only the ticket phase); IT team has no visibility into how many users attempted self-help before submitting |
| **Opportunities** | Single-question satisfaction prompt embedded in the ticket closure confirmation (not a separate email); separate lightweight feedback on knowledge base articles ("Was this article helpful?"); IT dashboard showing self-service attempt rate and deflection metrics |

---

**Journey 2 summary emotional arc:**

```
Problem Occurs   Search Help   Submit Ticket   Waiting       Resolved     Feedback
   😤 ─────────── 😐 ─────── 😟 ──────────── 😤 ───────── 🙂 ──────── 😐
```

---

---

## Journey Map 3: "Staying Informed and Contributing Content"

**Persona:** "Marcus" — Senior Project Manager, 5 years at company. Manages four concurrent projects. Wants to share a project milestone update so that stakeholders and interested teams stay informed without requiring Marcus to send individual Slack messages or emails.

**Scenario:** Marcus's team has just hit a significant delivery milestone and he wants to publish an update on the intranet. He also wants to monitor whether people actually read it.

---

### Phase 1: Deciding to Share

| Element | Detail |
|---|---|
| **Actions** | Milestone hit. Marcus considers the best way to share the news broadly. Weighs up Slack, email, or intranet. Decides the intranet is the right channel for a lasting, findable update. |
| **Touchpoints** | No intranet interaction yet; decision happens in Marcus's head and/or in conversation with his team |
| **Thoughts** | *"I could post this in Slack but it'll be buried by tomorrow. I could email the whole company but that feels like noise. I want this to be findable — especially for anyone who joins the project later. Isn't there a news or updates section on the intranet?"* |
| **Emotions** | 🙂 Hopeful — positive news to share; mild uncertainty about whether the intranet is the right channel |
| **Pain Points** | No clear guidance on which type of content goes where on the intranet; no "post an update" call-to-action visible to ordinary staff; content creation feels like it belongs to a content team rather than individual employees |
| **Opportunities** | Visible "Share an Update" or "Post to your Team page" button available to all authenticated users; content type guidance ("Is this a project update, a news article, or a policy change?"); lightweight templates to reduce blank-page anxiety |

---

### Phase 2: Finding Where to Post

| Element | Detail |
|---|---|
| **Actions** | Logs into the intranet. Navigates to the project's team or project page (if one exists). Looks for an "add post" or "edit page" option. May not find it. Falls back to searching for guidance on how to publish content. |
| **Touchpoints** | Intranet homepage, project/team page, navigation menus, search bar, CMS editor (if found) |
| **Thoughts** | *"Is there a project page for this already? I think someone set one up. Can I add to it, or do I need to ask the content team? There's no 'edit' button that I can see. I don't want to create a duplicate page by accident."* |
| **Emotions** | 😟 Anxious → 😤 Frustrated — the ability to contribute content is not discoverable; Marcus is not sure if he has permission |
| **Pain Points** | No clear content publishing entry point for non-admin users; project pages may not exist yet or may be owned by someone else; permission model is opaque — users do not know what they can and cannot edit; no "create a project page" wizard for new projects |
| **Opportunities** | Role-based publishing: all employees can post updates to their team or project pages without needing admin access; "Create a project page" guided flow linked from the projects directory; clear ownership model showing who can edit what; "Suggest an edit" mechanism for pages Marcus does not own |

---

### Phase 3: Creating Content

| Element | Detail |
|---|---|
| **Actions** | Opens the editor. Writes the update: milestone summary, what was delivered, what comes next, acknowledgements. Adds a link to the Jira board. Selects relevant tags (project name, team, delivery). Previews before publishing. |
| **Touchpoints** | CMS / page editor, tag selector, media uploader, preview mode, link insertion tool |
| **Thoughts** | *"I just want to write this like I'd write a Slack message, but with a bit more structure. Do I need to choose a template? What tags should I use? I want engineers from other teams to find this if they're working on something related."* |
| **Emotions** | 😐 Neutral → 🙂 Hopeful — writing the content itself is satisfying; friction comes from the tooling around it |
| **Pain Points** | Rich text editor may be over-engineered or under-featured; tagging taxonomy not explained (wrong tags mean the post is not discoverable); no project update template to guide structure; inserting a live Jira link requires copying a URL manually rather than using an integration |
| **Opportunities** | A "Project Update" template with suggested sections (What we delivered, What's next, Who to contact); intelligent tag suggestions based on page content; Jira/project tool integration for embedded live status; autosave and draft mode so work is not lost; estimated read time shown in preview |

---

### Phase 4: Publishing

| Element | Detail |
|---|---|
| **Actions** | Clicks Publish. Optionally sends a notification to followers of the project page. Optionally cross-posts a summary to a Slack channel via an intranet integration. Shares the link in an email to key stakeholders. |
| **Touchpoints** | Publish button, notification settings, Slack integration, share link / copy URL function |
| **Thoughts** | *"Published. Now how do people find it? Does it appear on the homepage? Do my project followers get notified? I'll copy the link and send it to the steering committee anyway."* |
| **Emotions** | 😊 Satisfied — the act of publishing feels good; uncertainty remains about whether the right people will see it |
| **Pain Points** | No confirmation of who will be notified and how; no mechanism to push to a relevant audience without spamming everyone; Slack and email remain the primary distribution channels because intranet notification reach is unknown |
| **Opportunities** | At-publish notification preview: "This will notify X followers of the Project Alpha page"; opt-in cross-post to linked Slack channels; "Notify specific people" option for targeted stakeholder communication; post automatically appears in relevant team feeds and the news digest |

---

### Phase 5: Monitoring Engagement

| Element | Detail |
|---|---|
| **Actions** | Returns to the post over the next day or two. Checks whether anyone has viewed, commented, or reacted to it. Responds to a comment from an engineer on another team. |
| **Touchpoints** | Post detail page, comments section, analytics/views count, notification feed |
| **Thoughts** | *"Has anyone read this? The view count says 12 — who are those people? One comment from the infrastructure team, that's useful. Did the steering committee see it or do I still need to send them a deck?"* |
| **Emotions** | 😐 Neutral → 🙂 Hopeful — engagement validates the decision to post; lack of engagement causes doubt |
| **Pain Points** | View counts without context (12 views — is that good? who?); no breakdown of which teams or roles engaged; comment notifications may be missed if Marcus does not return to the page; no mechanism to know if key stakeholders specifically read the post |
| **Opportunities** | Basic engagement analytics visible to post authors: views, unique readers (anonymised by default), reactions, comments; notification when someone comments or reacts; "Mark as read" or acknowledgement option for posts flagged as important; integration with stakeholder distribution lists so Marcus can confirm delivery |

---

### Phase 6: Being Discovered by Others

| Element | Detail |
|---|---|
| **Actions** | A developer on a different team, searching for information about the payments integration, finds Marcus's update via search. They read it, find a useful contact, and leave a comment or reach out to Marcus directly. |
| **Touchpoints** | Search results page, post detail page, people directory (to find Marcus), comments or internal messaging |
| **Thoughts** | *"I searched for 'payments API delivery timeline' and this came up. This is exactly what I was looking for — and it was posted last week so it's current. I'll leave a comment."* |
| **Emotions** | 😊 Satisfied — the content successfully served a secondary audience that Marcus did not anticipate |
| **Pain Points** | This positive outcome only happens if search is cross-indexed and the post was tagged correctly; without good metadata, the post is invisible to people who were not directly notified; no mechanism for Marcus to know he was discovered organically |
| **Opportunities** | Search result snippets that show the post date, author, and team so readers can quickly assess relevance; "Related content" suggestions on project pages; search analytics for content authors showing how their pages are being discovered; @mention in comments triggers notification to the mentioned person |

---

**Journey 3 summary emotional arc:**

```
Deciding       Finding Where   Creating      Publishing    Monitoring    Discovered
to Share       to Post         Content
  🙂 ─────────── 😤 ─────── 😐 → 🙂 ──────── 😊 ──────── 😐 → 🙂 ──── 😊
```

---

---

## Cross-Journey Insights

The following patterns and critical moments appear across all three journeys. These represent the highest-priority design and content strategy decisions for the intranet, because fixing them has compounding benefit across multiple user types and scenarios.

---

### Pattern 1: The "Start Here" Problem

All three journeys begin with a user who does not know where to go. Sam cannot find the onboarding dashboard. Claire cannot find IT Help. Marcus cannot find where to post a project update. In each case, the homepage and navigation fail to provide a clear, role-aware entry point.

**Critical moment:** First intranet visit for each persona.

**Cross-journey design opportunity:** A homepage that adapts to context — surfacing an onboarding dashboard for new hires, an "IT Help" shortcut for employees with open tickets, and a "Post an Update" button for employees on team or project pages. Role and task awareness at the homepage level is the single highest-leverage design decision.

---

### Pattern 2: Search Failure as the Default Experience

Sam gives up searching for the employee handbook and asks a colleague. Claire finds a knowledge base article but cannot tell if it is still valid. The developer in Journey 3 only finds Marcus's post because the tags happened to be correct. Across all three journeys, search either fails entirely or requires lucky metadata to succeed.

**Critical moment:** Any attempt to find information without already knowing where it lives.

**Cross-journey design opportunity:** Cross-system, relevance-ranked search with trust signals (last updated, content owner, team) displayed in results. Search must surface people as well as documents. A failed search should suggest alternatives rather than returning a dead end.

---

### Pattern 3: Invisible Status and Silent Systems

Claire does not know whether IT has seen her ticket. Sam does not know whether his provisioning tasks are complete. Marcus does not know whether his post reached the steering committee. In each case, the user has taken an action and received no meaningful feedback about its outcome.

**Critical moment:** Any point where a user submits something (a ticket, an onboarding task, a piece of content) and must wait for a response.

**Cross-journey design opportunity:** Proactive status updates at all key transitions. "We received your request." "Your access has been provisioned." "Your post has been seen by 4 members of the steering committee." The intranet should reduce anxiety through transparency, not generate it through silence.

---

### Pattern 4: Stale Content Erodes Trust

The onboarding wiki is two years out of date. The IT knowledge base describes software that no longer exists. The org chart is a static PNG from 2023. In every journey, trust in intranet content collapses because there is no visible evidence that it has been maintained.

**Critical moment:** Any time a user reads a document and cannot tell if it is current.

**Cross-journey design opportunity:** Every content page must display last-reviewed date, content owner, and a clear review cycle. Content governance (expiry flags, owner prompts, audit tooling) is not a back-office concern — it is a front-of-product trust signal. Stale content actively drives users away from the intranet and toward asking colleagues, defeating the platform's primary purpose.

---

### Pattern 5: Workflows That Span People and Systems Have No Home

Sam's onboarding requires IT, HR, and his manager to each complete tasks — but there is no shared coordination tool. Claire's ticket resolution requires back-and-forth between her and the IT analyst with no two-way channel inside the ticket. Marcus's project update needs to reach multiple audiences via multiple channels, but the intranet has no orchestration layer.

**Critical moment:** Any handoff between two people or two systems.

**Cross-journey design opportunity:** The intranet must support multi-party workflows, not just single-user information retrieval. This means: shared checklists with assigned owners (onboarding), two-way communication within tickets (IT support), and audience-targeted publishing with delivery confirmation (content). Workflow capability is what separates a useful intranet from a static document library.

---

### Pattern 6: No Persistent Record of What Happened

Sam cannot find the record of what tools he should have been given. Claire cannot find her previous IT ticket if the issue recurs. Marcus cannot know whether past project decisions are documented anywhere. The intranet has no memory function — information is broadcast but not stored accessibly.

**Critical moment:** Any time a user needs to reference something that happened in the past.

**Cross-journey design opportunity:** "My History" views for each user: past IT tickets, past onboarding milestones, past content published. At the organisational level: a decision log on project pages, an announcement archive, and a version history on all documents. The intranet's long-term value compounds only if it accumulates institutional memory rather than flushing it with every Slack scroll.

---

### Summary: Critical Moments Table

| Critical Moment | Appears in Journey | Priority |
|---|---|---|
| Homepage does not orient the user to their context | 1, 2, 3 | Critical |
| Search returns stale or irrelevant results with no trust signals | 1, 2, 3 | Critical |
| User submits an action and receives no status feedback | 1, 2, 3 | Critical |
| Content has no visible freshness signal (last updated, owner) | 1, 2, 3 | Critical |
| Multi-party workflow has no coordination tool | 1, 2 | High |
| Past interactions and history not accessible | 1, 2, 3 | High |
| Permission model is opaque — users do not know what they can edit | 3 | Medium |
| Notifications do not reach the right audience reliably | 2, 3 | Medium |

---

*Document prepared by UX Research. Journey maps are based on synthesised interview data from 03-stakeholder-insights.md and research objectives from 01-research-plan.md. Personas "Sam", "Claire", and "Marcus" are drawn from interview composites. These maps are intended as design and prioritisation artefacts for use in sprint planning and the handoff workshop.*

*Next steps: 06-information-architecture.md — validate IA structure against journey touchpoints identified here.*
