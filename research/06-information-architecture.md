# Information Architecture: IT Company Intranet
**Project:** IT Company Intranet Redesign
**Document type:** UX Research — Information Architecture
**Research lead:** UX Research Team
**Date:** 2026-03-11
**Status:** Draft v1.0
**Based on:** 01-research-plan.md, 02-competitive-analysis.md, 03-stakeholder-insights.md, 04-user-personas.md, 05-journey-maps.md

---

## 1. IA Principles

These five principles are derived directly from research findings across all five prior documents. Every structural decision in this IA can be traced to one or more of them.

---

### Principle 1 — Task-first, not tool-first

**Research basis:** All four personas (Alex, Jordan, Marcus, Claire) open the intranet to do something specific, not to browse. All eight stakeholder interviews described frustration with navigating a CMS's internal model (SharePoint hub/site/page, Confluence space hierarchies) rather than following their own mental model of the task. The competitive analysis confirmed that "navigation that requires understanding the platform's internal model" is a pattern to explicitly avoid.

**Implication for IA:** Every navigation label must be phrased as the employee's task or goal, not as a platform category. "Get IT Help" rather than "IT Services". "Find a Person" rather than "Directory Module". Structure must map to how employees think, not how the CMS stores data.

---

### Principle 2 — Personalisation is the homepage

**Research basis:** No single homepage layout serves all roles. Alex needs bookmarks and a filterable technical news feed. Jordan needs a task panel and SLA dashboard. Marcus needs portfolio status. Claire needs HR workflow prompts and content review alerts. The journey maps identified the homepage as the single most critical orientation point across all three journeys — and in all three cases, a generic homepage failed the user at the first step.

**Implication for IA:** The homepage is not a fixed page — it is a personalised dashboard. Role-based defaults are provided on first login (developer, IT support, PM, HR, and a generic fallback). Users can add, remove, and rearrange widgets within defined zones. The personalisation layer is foundational, not a phase 2 feature.

---

### Principle 3 — Every piece of content has a visible owner and a freshness signal

**Research basis:** The single most destructive user behaviour in the research was employees abandoning the intranet and defaulting to asking colleagues because they could not trust whether content was current. This appeared in all three journey maps (stale onboarding wiki, outdated IT knowledge base articles, wrong org chart), all four personas, and six of eight stakeholder interviews. The competitive analysis highlighted Confluence's status badge system and Notion's Wiki Mode as partial solutions worth adopting.

**Implication for IA:** Every content page — knowledge article, policy document, team page, news post, project page — must display: the content owner (with inline people card), last reviewed date, and a status label (Current / In Review / Outdated / Archived). These signals are rendered at the top of the page, visible to readers, not only to editors. Content without a confirmed owner is flagged system-wide.

---

### Principle 4 — Search is the primary wayfinding mechanism, not a fallback

**Research basis:** Seven of eight stakeholder interviews named broken or siloed search as a top-three pain point. Alex (developer) is a search-first navigator who evaluates a tool's trustworthiness within two failed searches. Jordan relies on shortcuts and will abandon navigation through menus when on a support call. Both the competitive analysis and the cross-journey insights document named cross-system, trustworthy search as the highest-priority capability. Confluence, SharePoint, and Notion all demonstrate what happens when search is an afterthought.

**Implication for IA:** The global search bar is persistent in the header across all pages, keyboard-accessible (Cmd/Ctrl+K shortcut), and indexes all content types — pages, people, projects, policies, knowledge articles, and linked systems (Jira, GitHub, Confluence). Search results are grouped by content type, display last-modified date and content owner, and include a freshness signal. A failed search surfaces suggested alternatives, not an empty state.

---

### Principle 5 — Multi-party workflows are first-class content, not workarounds

**Research basis:** Three of the three journey maps identified the same failure: a workflow that required coordination between multiple people (IT + HR + manager for onboarding; IT analyst + employee for ticket resolution; PM + multiple audiences for content publishing) had no shared coordination tool, forcing the coordination into email, Slack, and spreadsheets. Stakeholder interviews with Priya (IT), Claire (HR), and Marcus (PM) all described this as their highest day-to-day operational cost.

**Implication for IA:** The IA must accommodate structured workflows — onboarding journeys, support tickets, approval chains, project milestones — as proper content objects with assigned owners, visible status, and notification hooks. These are not background system features: they are surfaces that employees interact with daily and that must be findable, linkable, and navigable from the intranet's main sections.

---

---

## 2. Global Navigation Structure

The global navigation contains six top-level items. This is within the recommended 5–7 item limit established by research (competitive analysis, section 5). Each label is task-phrased per Principle 1. The navigation is persistent across all pages as a horizontal header bar on desktop and a bottom tab bar on mobile.

---

### Navigation items, rationale, and second-level content

| # | Nav Label | Rationale | Lives here (Level 2) |
|---|---|---|---|
| 1 | **Home** | The personalised dashboard; the daily start point for all roles. Research confirmed the homepage is the single highest-leverage surface in the intranet. | My Dashboard, Company Feed, Quick Actions, Onboarding Journey (new joiners only), My Bookmarks |
| 2 | **People & Teams** | Addresses Theme 5 (organisational visibility) directly. All four personas need to find colleagues, understand team structure, and identify who owns what. Combines directory + org chart + team pages into one coherent section. | Employee Directory, Org Chart, Team Pages, Skills & Expertise Finder, Availability & Working Hours |
| 3 | **IT Help** | Labelled as a task ("get IT help"), not as a department. Journey Map 2 showed Claire could not find IT Help because it was not a visible top-level entry point. IT support is used by 100% of the workforce. | Raise a Ticket, My Tickets & History, System Status, Self-Service Guides (Knowledge Base), Software & Access Requests, Asset Register |
| 4 | **Knowledge Base** | Separates IT-specific how-tos (under IT Help) from the broader organisational knowledge base covering technical docs, ADRs, coding standards, process guides, and team wikis. Addresses Alex's core need and Confluence's failure mode of undiscoverable content. | Browse by Team, Browse by Topic, Recently Updated, My Saved Articles, Create an Article |
| 5 | **News & Projects** | Merges two related information types — company announcements and project updates — into one "what's happening" section. Research confirmed decisions and announcements have no persistent home. Marcus's publishing journey lives here. | Company News, Project Updates, Announcements Archive, My Team's Updates, Publish an Update |
| 6 | **HR & Policies** | The self-service HR hub Claire identified as the primary mechanism for reducing her repeat-query workload. Addresses the "five questions every week" problem. Separated from People & Teams because HR contains policy and self-service tasks, not social/directory content. | HR Self-Service, Policy Library, Benefits & Perks, Onboarding Hub, Leave & Absence, Payslips & Expenses |

---

**Excluded from global nav and why:**

- **Tools & Integrations** — Accessible via a persistent "My Tools" shortcut in the header utility bar (next to search, notifications, and profile), not a nav section. This avoids nav bloat while keeping it one click away.
- **Search** — Always present as a persistent global search bar in the header. It is not a navigable section; it is the primary interaction layer.
- **Profile / Settings** — Accessed via avatar in the top-right header. Not a nav item — consistent with all reviewed platforms and general web conventions.

---

---

## 3. Full Site Map

The following hierarchy uses indentation to represent depth. All items are pages or named views unless marked as a **widget** (a dashboard component) or **modal** (a dialogue opened in-page).

```
INTRANET
│
├── HOME (personalised dashboard)
│   ├── My Dashboard
│   │   ├── Role-based widget grid (customisable)
│   │   ├── Quick Actions panel [widget]
│   │   │   ├── Raise an IT ticket [shortcut]
│   │   │   ├── Find a person [shortcut]
│   │   │   ├── Book leave [shortcut]
│   │   │   └── Post an update [shortcut]
│   │   ├── My Bookmarks [widget]
│   │   ├── Recently Visited [widget]
│   │   ├── My Open Tickets [widget]
│   │   ├── My Tasks & Approvals [widget]
│   │   ├── Team Activity Feed [widget]
│   │   └── Company Announcements Feed [widget]
│   └── Onboarding Dashboard (new joiners: first 90 days only)
│       ├── Welcome & Day 1 Checklist
│       ├── 30 / 60 / 90 Day Milestones
│       ├── My Team Introduction
│       ├── IT Setup Status [live provisioning tracker]
│       └── Must-Read Policies [HR-curated shortlist]
│
├── PEOPLE & TEAMS
│   ├── Employee Directory
│   │   ├── Search / Filter (name, team, location, skills)
│   │   ├── Employee Profile Page
│   │   │   ├── Contact details & working hours
│   │   │   ├── Current team & role
│   │   │   ├── Active projects
│   │   │   ├── Skills & expertise tags
│   │   │   ├── Recent activity (posts, articles published)
│   │   │   └── Edit My Profile [owner only]
│   │   └── Inline People Card [modal, available anywhere a name appears]
│   ├── Org Chart
│   │   ├── Interactive chart view (zoom, filter by dept / location)
│   │   ├── Team detail panel [slide-out]
│   │   └── Export / Print view
│   ├── Team Pages
│   │   ├── Team Page Index (browse all teams)
│   │   └── Individual Team Page
│   │       ├── Team mission & current focus
│   │       ├── Team members (with inline people cards)
│   │       ├── Active projects [embedded from Projects]
│   │       ├── Team knowledge articles [links to Knowledge Base]
│   │       ├── Team announcements feed
│   │       └── Edit Team Page [team leads only]
│   ├── Skills & Expertise Finder
│   │   ├── Browse by skill/tag
│   │   └── "Who knows about X?" search
│   └── Availability & Working Hours
│       └── Out-of-office indicators, working patterns (read from HR system)
│
├── IT HELP
│   ├── IT Help Home
│   │   ├── Service status banner [live, always visible]
│   │   ├── Quick-access: Raise a Ticket
│   │   ├── Quick-access: My Tickets
│   │   └── Quick-access: Common Requests
│   ├── Raise a Ticket
│   │   ├── Smart intake form (plain-language category selector)
│   │   ├── Auto-populated device & user details [from asset register + SSO]
│   │   ├── "Is this a known issue?" check [pre-form step]
│   │   └── Submission confirmation with SLA estimate
│   ├── My Tickets & History
│   │   ├── Open tickets (with plain-language status)
│   │   ├── Resolved tickets archive
│   │   └── Ticket detail page
│   │       ├── Ticket thread / two-way messaging
│   │       ├── Linked knowledge article [if applicable]
│   │       └── Resolution confirmation step
│   ├── System Status Page
│   │   ├── Current service health (all systems)
│   │   ├── Active incidents
│   │   ├── Planned maintenance calendar
│   │   └── Incident history / post-mortems
│   ├── Self-Service Guides (Knowledge Base — IT section)
│   │   ├── Browse by category (Hardware, Software, Access, Network, etc.)
│   │   ├── Search within IT guides
│   │   └── Knowledge Article page
│   │       ├── Content body
│   │       ├── Last reviewed date, content owner
│   │       ├── Status label (Current / In Review / Outdated)
│   │       ├── "Was this helpful?" rating
│   │       └── "Still stuck? Raise a ticket" escalation link
│   ├── Software & Access Requests
│   │   ├── Request catalogue (browse available software)
│   │   ├── Submit access request form
│   │   └── Pending approvals [manager view]
│   └── Asset Register [IT staff view]
│       ├── Search assets by user, device type, asset tag
│       └── Asset detail page (owner, spec, licence, history)
│
├── KNOWLEDGE BASE
│   ├── Knowledge Base Home
│   │   ├── Featured / pinned articles
│   │   ├── Recently updated
│   │   └── Browse by team / topic
│   ├── Browse by Team
│   │   └── [Team name] → list of articles owned by that team
│   ├── Browse by Topic
│   │   └── Topic index (Architecture, Security, Dev Practices, Processes, etc.)
│   ├── Knowledge Article page
│   │   ├── Content body (rich text, code blocks, diagrams, embeds)
│   │   ├── Table of contents (auto-generated)
│   │   ├── Content metadata: owner, team, last reviewed, status label
│   │   ├── Version history [expandable]
│   │   ├── Related articles
│   │   ├── Inline comments (collapsible)
│   │   └── "Suggest an edit" button
│   ├── My Saved Articles
│   │   └── Bookmarked articles for the current user
│   ├── Articles I Own [author view]
│   │   ├── Published articles
│   │   ├── Drafts
│   │   └── Articles due for review (flagged by system)
│   └── Create an Article
│       ├── Template selector (How-to Guide, ADR, Runbook, Process Doc, Team Wiki)
│       └── Rich text editor with autosave
│
├── NEWS & PROJECTS
│   ├── News & Projects Home
│   │   ├── Company announcements (hero / featured)
│   │   ├── Project updates feed (filterable by team/topic)
│   │   └── "For You" tab (personalised based on team and role)
│   ├── Company News
│   │   ├── All news articles (reverse chronological)
│   │   ├── Filter by category (Strategy, People, Product, Culture, Operations)
│   │   └── News article page
│   │       ├── Article content
│   │       ├── Author with inline people card
│   │       ├── Published date, last updated date
│   │       ├── Comments / reactions
│   │       └── Share / copy link
│   ├── Announcements Archive
│   │   ├── Full searchable archive (all historical announcements)
│   │   └── Filter by date range, category, author
│   ├── Projects
│   │   ├── Project Directory (all active and archived projects)
│   │   └── Project Page
│   │       ├── Project overview: status, phase, owner, team
│   │       ├── Milestones tracker
│   │       ├── Open risks & issues
│   │       ├── Decision log (owner, date, rationale)
│   │       ├── Project documents & links
│   │       ├── Live Jira board embed [integration]
│   │       ├── Project updates feed
│   │       └── Stakeholder one-pager [auto-generated summary]
│   ├── My Team's Updates
│   │   └── Filtered feed: updates from teams the current user belongs to
│   └── Publish an Update
│       ├── Select destination (Company News / Project Update / Team Update)
│       ├── Template selector
│       ├── Rich text editor
│       ├── Tag selector (topic, project, team)
│       ├── Audience preview ("This will notify X followers")
│       └── Slack cross-post option [integration]
│
├── HR & POLICIES
│   ├── HR Hub Home
│   │   ├── Top 5 quick answers (most common employee questions)
│   │   ├── Quick links: Leave, Expenses, Benefits, Referrals
│   │   └── HR contact card with inline people card for HR team
│   ├── HR Self-Service
│   │   ├── Book / view leave [integration with leave management system]
│   │   ├── Submit an expense claim [integration or embedded form]
│   │   ├── Update personal details
│   │   ├── Benefits enrolment
│   │   └── Employee referral submission
│   ├── Policy Library
│   │   ├── Policy search
│   │   ├── Browse by category (Employment, IT & Security, Finance, Health & Safety, etc.)
│   │   └── Policy document page
│   │       ├── Policy content
│   │       ├── Version history and changelog
│   │       ├── Effective date, last reviewed date, next review date
│   │       ├── Document owner (HR contact)
│   │       ├── Acknowledgement button ("I have read this policy") [compliance]
│   │       └── Related policies
│   ├── Benefits & Perks
│   │   ├── Benefits overview
│   │   ├── How to access each benefit (with deep links to provider portals)
│   │   └── Benefits FAQ
│   ├── Onboarding Hub
│   │   ├── Onboarding overview [HR admin view: all active onboarding journeys]
│   │   ├── New Joiner Journey [per-person view, shared with HR + IT + manager + new hire]
│   │   │   ├── Pre-boarding checklist (HR)
│   │   │   ├── IT provisioning tasks (IT)
│   │   │   ├── Manager introduction tasks (Manager)
│   │   │   ├── New hire tasks (New Hire)
│   │   │   └── 30/60/90-day milestone tracker
│   │   └── Onboarding templates & guides (for line managers)
│   ├── Leave & Absence
│   │   ├── Leave policy summary
│   │   ├── How to book leave (step-by-step guide)
│   │   └── Team calendar view (who is out, at a glance)
│   └── Payslips & Expenses
│       ├── Payslip access [integration with payroll system]
│       ├── Expense policy
│       └── Submit expense claim
│
├── SEARCH (global, not a nav section)
│   ├── Search bar (persistent in header, Cmd/Ctrl+K)
│   ├── Search results page
│   │   ├── Grouped by content type (People, Articles, Policies, Projects, News)
│   │   ├── Faceted filters (type, team, date range, status)
│   │   ├── Each result: title, content type, team, last updated, owner snippet
│   │   └── "No results" state with suggested alternatives
│   └── Search history (per-user, clearable)
│
├── TOOLS & INTEGRATIONS (utility bar, not a nav section)
│   ├── My Tools page (customisable list of linked tools)
│   ├── Jira [deep link]
│   ├── GitHub [deep link]
│   ├── Confluence [deep link / indexed in search]
│   ├── Slack [deep link + cross-post integration]
│   ├── HR System [deep link + data sync for org chart, leave]
│   └── Add a Tool [for users to add personal tool shortcuts]
│
└── PROFILE / SETTINGS (avatar → dropdown)
    ├── My Profile [public-facing employee profile page]
    ├── Edit Profile
    ├── Notification Preferences
    │   ├── Email digest settings
    │   ├── In-app notification rules
    │   └── Slack notification integration
    ├── My Bookmarks
    ├── My Content [articles, posts, and pages I own]
    ├── Accessibility Settings
    └── Sign Out
```

---

---

## 4. Key Page Descriptions

The ten most important pages, selected based on frequency of appearance in journey maps, breadth of persona coverage, and criticality to the success metrics defined in the research plan.

---

### Page 1 — Personalised Home Dashboard

| Field | Detail |
|---|---|
| **Page name** | Home |
| **URL slug** | `/` |
| **Purpose** | Serves as each employee's daily starting point, surfacing role-relevant tasks, updates, and shortcuts in a single personalised view. |
| **Primary users** | All four personas; role-based widget defaults differ per role |
| **Key content / components** | Role-based widget grid (customisable); Quick Actions panel (raise ticket, find a person, book leave, post update); Company Announcements feed; Team Activity feed; My Open Tickets widget; My Tasks & Approvals widget; My Bookmarks strip; Recently Visited pages; Onboarding Dashboard (replaces standard widgets for new joiners in first 90 days) |
| **Entry points** | Direct URL, browser bookmark, intranet logo click from any page, Slack/email intranet link |

---

### Page 2 — Global Search Results

| Field | Detail |
|---|---|
| **Page name** | Search Results |
| **URL slug** | `/search?q={query}` |
| **Purpose** | Returns cross-system, ranked search results grouped by content type, giving employees the fastest route to any piece of information regardless of where it was originally created. |
| **Primary users** | Alex (developer — search-first navigator), Jordan (IT support — quick lookups during tickets), all other users |
| **Key content / components** | Search input (pre-filled, editable); results grouped by content type (People, Knowledge Articles, Policies, Projects, News); each result card: title, content type badge, team, last updated, owner, status label; faceted filter rail (type, team, date, status); "Did you mean…" correction; "No results" state with alternatives; related searches |
| **Entry points** | Global search bar (persistent header), keyboard shortcut Cmd/Ctrl+K, homepage search widget |

---

### Page 3 — Employee Profile

| Field | Detail |
|---|---|
| **Page name** | Employee Profile |
| **URL slug** | `/people/{employee-slug}` |
| **Purpose** | Provides a single, trusted, always-current record of who an employee is, what they work on, how to contact them, and what they know — eliminating the need for the out-of-date static org chart and scattered contact lists. |
| **Primary users** | Alex (finding system owners), Marcus (identifying escalation contacts), new joiners (understanding team), all employees |
| **Key content / components** | Photo, name, pronouns, job title, team, reporting line; contact options (email, Slack, calendar link); current projects (pulled from project pages); skills and expertise tags (self-maintained); working hours and timezone; recent activity (posts and articles published); availability indicator (synced with HR leave calendar); "Send a message" action |
| **Entry points** | Employee Directory search, Org Chart node click, Inline People Card hover (available anywhere a name appears in the intranet), search results, team pages, project pages, news article bylines |

---

### Page 4 — IT Help Home

| Field | Detail |
|---|---|
| **Page name** | IT Help |
| **URL slug** | `/it-help` |
| **Purpose** | Acts as the single, clearly labelled entry point for all IT-related needs — combining self-service guides, ticket submission, and system status — so employees never have to know which IT tool or email address to use. |
| **Primary users** | Claire (Journey Map 2 — hardware fault), all employees (IT help affects 100% of workforce), Jordan (dashboard view of queue and status) |
| **Key content / components** | Live system status banner (prominent, colour-coded); "Is this a known issue?" prompt before ticket form; three primary actions: "Raise a Ticket", "My Tickets", "Browse Self-Help Guides"; common request shortcuts (password reset, VPN access, software request, hardware issue); planned maintenance alert strip; IT contact card |
| **Entry points** | Global nav item "IT Help", Quick Actions panel on homepage, search results (queries containing "IT", "ticket", "access", "broken"), system status banner when incident is active |

---

### Page 5 — Knowledge Article

| Field | Detail |
|---|---|
| **Page name** | Knowledge Article |
| **URL slug** | `/knowledge/{team-or-topic}/{article-slug}` |
| **Purpose** | Delivers a single, trustworthy, version-controlled piece of internal knowledge with visible ownership and freshness signals, so employees can act on it without first verifying its currency through a colleague. |
| **Primary users** | Alex (technical documentation, ADRs, runbooks), Jordan (IT self-service guides), all employees for process documentation |
| **Key content / components** | Article title and content (rich text, code blocks, diagrams, embedded media); ownership strip: author, content owner, team, last reviewed date, next review date, status label (Current / In Review / Outdated / Archived); auto-generated table of contents (for long articles); version history (expandable); related articles panel; inline comments; "Suggest an edit" button; "Was this helpful?" rating; IT articles: "Still stuck? Raise a ticket" escalation prompt |
| **Entry points** | Knowledge Base browse, search results, team pages (linked articles), IT Help self-service guides section, onboarding checklist links, other articles (related articles panel) |

---

### Page 6 — Onboarding Journey (New Joiner Dashboard)

| Field | Detail |
|---|---|
| **Page name** | My Onboarding |
| **URL slug** | `/onboarding/{employee-id}` |
| **Purpose** | Gives a new hire a single, structured view of everything they need to do, who is helping them, and what to expect in their first 90 days — while coordinating the parallel tasks of IT, HR, and the line manager in one shared workflow. |
| **Primary users** | New joiners (Sam persona), HR Manager (Claire — admin/overview view), Jordan (IT — provisioning task list), line managers |
| **Key content / components** | Welcome banner with buddy and line manager contact; IT provisioning status tracker (live — shows which accounts are ready); HR tasks checklist (benefits enrolment, policy acknowledgements); Manager tasks (introductory sessions, 30/60/90 plan); New hire tasks (setup guides, must-read policies, team introductions); 30/60/90 day milestone tracker; "Things to explore next week" suggestions; end-of-week pulse check prompt (2–3 questions) |
| **Entry points** | Automatically surfaced on first login for new joiners (replaces standard homepage for 90 days); HR admin dashboard; manager's My Tasks widget; direct link in welcome email (pre-boarding access) |

---

### Page 7 — HR Policy Library

| Field | Detail |
|---|---|
| **Page name** | Policy Library |
| **URL slug** | `/hr/policies` |
| **Purpose** | Provides a searchable, version-controlled, single source of truth for all HR and company policies — replacing the unmaintained SharePoint folder that employees have never navigated to. |
| **Primary users** | Claire (policy author and owner), all employees (self-service lookup), new joiners (must-reads during onboarding), compliance and audit stakeholders |
| **Key content / components** | Policy search bar; category browse (Employment, IT & Security, Finance, Health & Safety, Equality & Inclusion, Data & Privacy); pinned "Most Read" policies; each policy listing: title, category, last updated, effective date, next review date, status badge; Policy Document page: full content, version history and changelog, acknowledgement button ("I have read this policy"), HR owner contact card, related policies |
| **Entry points** | HR & Policies global nav, HR Hub quick links, onboarding checklist, search results, external links from Slack or email |

---

### Page 8 — Project Page

| Field | Detail |
|---|---|
| **Page name** | Project Page |
| **URL slug** | `/projects/{project-slug}` |
| **Purpose** | Provides a persistent, live record of a project's status, decisions, risks, and documents — eliminating the need for Marcus to manually assemble a portfolio view from Jira, Confluence, and email. |
| **Primary users** | Marcus (PM — primary author and consumer), Alex (developer — reading ADRs and technical decisions), senior stakeholders (viewing the one-page summary), all employees (searching for project context) |
| **Key content / components** | Project overview: name, status badge (On Track / At Risk / Delayed / Complete), phase, owner, start/end dates, team members; Milestones tracker (visual timeline with status); Open risks and issues (owner, severity, last updated); Decision log (date, decision, owner, rationale, links); Project documents (version-controlled); Live Jira board embed (integration); Project updates feed; Stakeholder one-pager (auto-generated from live data, shareable link); Followers / notification subscribe |
| **Entry points** | News & Projects nav, project directory, search results, team pages (active projects panel), My Tasks widget (if user is project owner), Jira deep-link integration |

---

### Page 9 — IT Ticket Detail

| Field | Detail |
|---|---|
| **Page name** | IT Ticket |
| **URL slug** | `/it-help/tickets/{ticket-id}` |
| **Purpose** | Gives both the employee and the IT analyst a single shared view of a support request — with two-way messaging, linked knowledge articles, and plain-language status labels — replacing the anxiety of silent ticket systems and status emails. |
| **Primary users** | Claire and all employees (ticket submitters — Journey Map 2), Jordan (IT analyst — ticket handler) |
| **Key content / components** | Ticket reference number and title; plain-language status label ("We've received your request" / "An engineer is working on this" / "We need more info from you" / "Resolved — please confirm"); submitter device auto-populated (from asset register); ticket thread / two-way messaging; linked knowledge article (if resolution found); SLA indicator (time remaining or time to resolution); "Did this fix the issue?" confirmation step before close; post-resolution: short satisfaction prompt (single question, inline); "Resolved tickets" stored in My IT History |
| **Entry points** | My Tickets & History on IT Help, My Open Tickets widget on homepage, email/notification links, IT dashboard (Jordan's view — all tickets) |

---

### Page 10 — Team Page

| Field | Detail |
|---|---|
| **Page name** | Team Page |
| **URL slug** | `/people/teams/{team-slug}` |
| **Purpose** | Gives every team a persistent, living homepage that communicates who they are, what they are working on, and how to engage with them — making it possible for anyone in the company to understand a team without asking. |
| **Primary users** | New joiners (Sam — finding team structure), Alex (linking new engineers to the team page), Marcus (cross-team visibility and contact finding), all employees |
| **Key content / components** | Team name, mission statement, and current focus area; team members (grid with inline people card on hover, availability indicators); active projects (embedded from project pages, live status); team knowledge articles (linked from Knowledge Base); team announcements and updates feed; Slack channel link(s); team lead contact with people card; "Edit Team Page" access for team leads; content freshness indicator (last updated, team lead as owner) |
| **Entry points** | People & Teams nav → Team Pages index, Employee Profile (team link), Org Chart team nodes, search results, project pages (team members), onboarding journey (my team introduction section) |

---

---

## 5. Navigation Patterns

### Global navigation (persistent header)

The global navigation bar is fixed at the top of every page at all viewport widths above the mobile breakpoint (≥ 768px). It contains:

- **Left:** Intranet logo (returns to personalised home dashboard on click)
- **Centre:** Six nav items (Home, People & Teams, IT Help, Knowledge Base, News & Projects, HR & Policies) as labelled text links with active-state highlight
- **Right utility bar:** Global search input (expands on focus), notifications bell (with unread badge), My Tools shortcut (grid icon → flyout), and user avatar (→ profile/settings dropdown)

The active section is highlighted in the nav bar. A breadcrumb trail appears below the header on pages deeper than the section root.

---

### Contextual navigation (within sections)

Each section uses a secondary left-hand sidebar for sub-section navigation when the page depth warrants it (IT Help, Knowledge Base, HR & Policies). The sidebar:

- Shows the current section's second-level pages
- Highlights the active page
- Collapses to a "hamburger" icon on tablet widths to preserve content width
- Is not shown on article/content pages (where breadcrumb + table of contents within the article body provides orientation)

On Team Pages and Project Pages, a sticky in-page tab row (Overview, Members/Team, Updates, Decisions, Documents) provides section navigation within the page without requiring a sidebar.

---

### Search behaviour and scope

| Behaviour | Detail |
|---|---|
| **Trigger** | Click on search bar OR Cmd/Ctrl+K from any page |
| **Inline suggestions** | As-you-type instant results (top 5: one person, one article, one project, one policy, one news item) appear below the search bar |
| **Full results page** | Enter or "See all results" navigates to `/search?q={query}` |
| **Scope** | Cross-system: indexes intranet pages, knowledge articles, people profiles, policies, project pages, news, and integrated systems (Confluence, GitHub — read-indexed, not editable) |
| **Result card anatomy** | Content type badge, title, team, last updated, status label, owner name, 1–2 line excerpt with query terms highlighted |
| **Filtering** | Left-hand facets on results page: Content Type, Team, Date Range, Status (Current / Archived), Author |
| **Failed search** | "No results for X" state includes: suggested spelling correction, top 3 content type sections to browse manually, link to raise an IT ticket (for IT-related queries), link to contact HR (for HR queries) |
| **Search history** | Per-user, shown as recent searches below the input on second search interaction; clearable in profile settings |

---

### Quick actions and shortcuts

The Quick Actions panel appears as a widget on the homepage dashboard and as a compact flyout from the utility bar on any page. It provides one-click access to the actions every persona performs most frequently:

| Quick Action | Target |
|---|---|
| Raise an IT ticket | `/it-help/raise` |
| Find a person | Employee Directory with search pre-focused |
| Post an update | Publish an Update form with template selector |
| Book leave | HR Self-Service → Leave booking |
| My open tickets | `/it-help/tickets` |
| My notifications | Notification centre |

On first login for new joiners, the Quick Actions panel is replaced by the Onboarding Checklist widget and surfaced prominently as the primary action area.

Users can customise which actions appear in their Quick Actions panel (up to 6) from profile settings.

---

### Mobile navigation approach

The mobile breakpoint is < 768px. At mobile width:

- The top header reduces to: logo (left), search icon (right), avatar icon (right)
- The six global nav items move to a **persistent bottom tab bar** with icon and label: Home, Search, IT Help, Knowledge, HR, More (overflow menu for People & Teams, News & Projects)
- The "More" tab opens a slide-up drawer with the remaining nav items, My Tools, and Notifications
- The left-hand contextual sidebar collapses into a "Menu" button at the top of each section page, opening a slide-in drawer
- In-page tab rows (on Team Pages, Project Pages) scroll horizontally with overflow
- Quick Actions are accessed from the home tab as a horizontal scrolling strip of action chips

**Mobile-first priority content for each section:** Reading news, looking up a colleague (profile + people card), checking HR policy, checking ticket status, and submitting a simple request — the five use cases identified in the competitive analysis as minimum mobile requirements.

---

---

## 6. Content Types

All content in the intranet is classified as one of the following defined types. Each type has a designated owner role, a review cycle, and required metadata that drives governance features and search quality.

| Content Type | Definition | Owner Role | Review Cycle | Required Metadata |
|---|---|---|---|---|
| **News Article** | A time-stamped company or team announcement intended for broad distribution. Persists in the archive after publication. | Internal Comms / HR / Department Head | N/A (historical record; can be amended with a note) | Title, author, publish date, category tag, team tag, status (Published / Archived) |
| **Project Update** | A milestone or status post associated with a specific project. Authored by a PM or team lead. Linked to the project page. | Project Owner / PM | N/A (historical record) | Title, author, project link, publish date, team tags, status (Published / Archived) |
| **Knowledge Article** | A reusable, versioned piece of procedural or reference knowledge (how-to guide, ADR, runbook, coding standard, process doc). | Named content owner (team member or lead) | 6 months (IT articles), 12 months (general technical), as needed (policies linked here) | Title, owner, team, topic tags, last reviewed date, next review date, status (Current / In Review / Outdated / Archived), version number |
| **Policy Document** | A formal HR or company policy with version control, effective date, and compliance acknowledgement tracking. | HR Manager / Department Lead | Annual (or triggered by legislation change) | Title, policy category, owner (HR contact), effective date, last reviewed date, next review date, version number, status (Current / In Review / Superseded), acknowledgement required (yes/no) |
| **IT Support Ticket** | A structured support request submitted by an employee, progressed through defined status states, with two-way messaging and linked knowledge articles. | IT Support Analyst (assignee) | N/A (resolved and archived; informed by SLA timers) | Submitter, date submitted, category (Hardware / Software / Access / Network / Other), device (auto-populated), priority, assigned analyst, status, resolution date, satisfaction rating |
| **Employee Profile** | The canonical record of an employee's identity, role, team, skills, and contact information within the intranet. | The employee themselves (self-maintained), HR (authoritative fields: name, role, team, reporting line) | Continuous (self-maintained); HR data synced from HRIS on role changes | Name, pronouns, job title, team, reporting manager, contact details, working hours, skills/expertise tags, profile photo, start date (HR-owned) |
| **Team Page** | A team's living homepage: mission, members, active projects, and links to team knowledge. | Team Lead | Quarterly review prompt (system-generated) | Team name, team lead, department, current members, Slack channel link, last updated date, active project links |
| **Project Page** | A persistent record of a project's purpose, status, decisions, milestones, risks, and documents. | Project Owner / PM | Continuous (updated as project progresses); archived on project close | Project name, status, phase, owner, start date, expected end date, team members, tags (department, product area) |
| **Announcement** | A high-priority, time-sensitive communication from leadership or HR intended for a defined audience. Distinguished from News Articles by its targeted distribution and read-confirmation mechanism. | HR / Internal Comms / C-suite | N/A (point-in-time; archived after end date) | Title, author, publish date, expiry date, target audience (all staff / department / team), acknowledgement required (yes/no), status (Active / Expired / Archived) |
| **Onboarding Task** | A discrete, assignable task that is part of a new hire's onboarding workflow. Tasks are assigned to HR, IT, the line manager, or the new hire, and have a due date and completion status. | HR (template design); individual assignees (completion) | Template reviewed annually; individual tasks are time-bound per start date | Task title, assignee role, due date (relative to start date), status (Not Started / In Progress / Complete / Blocked), notes, dependent tasks |

---

---

## 7. Prototype Scope Decision

Based on the full body of research — eight stakeholder interviews, four personas, three journey maps, competitive analysis of four platforms, and six identified cross-journey themes — the following eight screens are recommended for the Figma prototype. They are ordered by priority.

The selection criterion: each screen must either (a) cover a critical moment identified across multiple journeys, or (b) demonstrate a key architectural or interaction decision that engineering will need to understand before build. Screens that are visually straightforward or self-explanatory (e.g. a simple form) are deprioritised in favour of screens that carry high structural complexity or that unblock handoff discussions.

---

| Priority | Screen | Justification |
|---|---|---|
| 1 | **Personalised Home Dashboard (Developer role state)** | The homepage is the single most critical surface in the entire IA — it appears as a failure point in all three journey maps and is the primary focus of IA Principle 2. Prototyping one role state (developer) demonstrates the widget grid system, personalisation logic, Quick Actions panel, and onboarding dashboard variant. This screen also drives the most engineering questions about component architecture and role-based rendering. |
| 2 | **Global Search Results Page** | Search is the highest-priority feature across all personas and themes (7 of 8 stakeholder interviews, IA Principle 4, cross-journey Pattern 2). The search results page must demonstrate: grouped results by content type, result card anatomy with trust signals (status label, owner, last updated), faceted filtering, and the "no results" state. Without this screen in the prototype, the handoff workshop cannot resolve the most critical UX decision in the product. |
| 3 | **IT Help Home + Raise a Ticket flow** | Journey Map 2 (Claire's IT support journey) identified the IT Help home as a critical failure point — Claire could not find how to contact IT. This screen pair demonstrates: the service status banner, the "known issue" pre-check, the smart intake form with plain-language categories and auto-populated device details, and the SLA-confirmed submission state. Covers the most used cross-role workflow in the intranet (100% of employees interact with IT support). |
| 4 | **Knowledge Article Page** | Stale, ungoverned content was identified as the root cause of intranet abandonment across all four personas (IA Principle 3). The knowledge article page is the primary surface where content freshness signals, ownership metadata, status labels, and the escalation pattern ("Still stuck? Raise a ticket") must be demonstrated. Engineers need to see the content model and the ownership strip to plan the CMS data structure. |
| 5 | **Onboarding Dashboard (New Joiner state)** | Onboarding is the highest-impact single feature the intranet can deliver (identified in personas, stakeholder interviews, and journey maps). The new joiner dashboard demonstrates: role-based personalisation (replacing the standard homepage), the multi-party task coordination pattern (IT + HR + Manager + New Hire checklist), the provisioning status tracker, and the 30/60/90 milestone structure. Prototyping this screen forces the team to design the workflow engine that underpins onboarding — a key handoff dependency. |
| 6 | **Employee Profile Page** | The employee profile is foundational infrastructure used by all personas and referenced across all three journeys. It must demonstrate: the inline people card (hover state — a pervasive interaction pattern used throughout the intranet), the expertise tag system, current project associations, and the availability indicator. This screen is also required to demonstrate the org chart interaction model, as the profile is the destination of every org chart node click. |
| 7 | **Project Page** | Marcus's persona and Journey Map 3 both identify the project page as the PM's primary intranet surface. This screen demonstrates: the live Jira embed integration pattern, the decision log, the milestone tracker, and the stakeholder one-pager — four distinct component types that will require significant engineering discussion. Including this screen makes the handoff workshop productive for the PM and engineering lead stakeholders. |
| 8 | **HR Policy Library + Policy Document** | Claire's persona and HR stakeholder interviews identified the policy library as the highest-priority HR surface. This screen pair demonstrates: category browse, the policy document metadata strip (effective date, version, next review, acknowledgement button), and the version history — components that drive compliance and governance requirements. The acknowledgement tracking mechanism in particular requires engineering input that this prototype screen will surface. |

---

**Screens explicitly excluded from scope and why:**

| Screen | Reason for exclusion |
|---|---|
| Team Page | Architecturally similar to the Project Page; team lead tab-row pattern can be described in annotations rather than requiring a separate prototype frame |
| News Article | Content and layout are well understood from competitive analysis; no novel interaction patterns that require prototype-level fidelity |
| System Status Page | Important but low UI complexity; can be adequately described in annotation |
| Settings / Notification Preferences | Backend-facing; not a handoff-critical design decision at prototype stage |
| Mobile nav | Described in Navigation Patterns (Section 5); can be represented as a single mobile viewport variant of the homepage rather than a separate screen |

---

*End of document*

*Next steps: 07-wireframes.md — annotated wireframes for the 8 prioritised screens, built in Figma from this IA as the structural foundation.*
