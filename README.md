# Axiom Tech Intranet — UX Prototype

AI-assisted UX research pipeline and functional 8-screen HTML prototype for a fictional  IT company intranet, built to facilitate discussion between the UX team and technical team ahead of development.

---

## Figma Prototype

**[View in Figma →](https://www.figma.com/design/zlrXapxcOwBYF3aqQJejeT)**

8 screens captured from the live HTML prototype, covering the critical user journeys identified in research. Intended as a discussion artefact for the UX-to-dev handoff workshop, not a pixel-perfect spec.

---

## Project Overview

**Client:** Axiom Tech (internal IT company intranet)
**Team:** UX
**Stage:** Pre-development — research + prototype for stakeholder discussion

The goal is to replace a fragmented collection of internal tools (SharePoint, scattered Confluence spaces, Slack threads, email) with a single intranet that serves four primary user groups: software developers, IT support technicians, project managers, and HR staff.

The prototype covers the eight highest-priority screens identified through user research, with enough fidelity to drive meaningful technical conversation around architecture, component structure, and integration points.

---

## Running the Prototype Locally

```bash
# Requires Node.js
node server.mjs
```

Then open `http://localhost:8090/index-nav.html` for the screen index, or navigate directly to any screen:

| Screen | URL |
|---|---|
| Home Dashboard | `http://localhost:8090/index.html` |
| Global Search | `http://localhost:8090/search.html` |
| IT Help + Ticket | `http://localhost:8090/it-help.html` |
| Knowledge Article | `http://localhost:8090/knowledge-article.html` |
| Onboarding Dashboard | `http://localhost:8090/onboarding.html` |
| Employee Profile | `http://localhost:8090/profile.html` |
| Project Page | `http://localhost:8090/project.html` |
| HR Policy Library | `http://localhost:8090/hr-policies.html` |

---

## Key Features

### Personalised Home Dashboard
Role-aware homepage that adapts its widget layout based on the logged-in user's role. The developer state shows active projects with progress bars, recent docs, team status, upcoming calendar items, and a company announcements feed. A dismissible IT status banner surfaces known issues without requiring users to check a separate status page.

### Global Search
Unified search across all content types — Knowledge Base articles, Projects, People, and IT Tickets — in a single results page. Results are grouped by type, each card showing ownership metadata and a freshness status label (Up to date / Needs review / Outdated). Faceted filters allow scoping by type, section, date, and owner. Designed to be the primary navigation method for power users.

### IT Help & Ticket Submission
A self-service IT portal with a system status banner, common issues accordion, and categorised service tiles (Reset Password, VPN Setup, Hardware Request, etc.) to deflect tickets before they're raised. The smart ticket form auto-populates device details, shows dynamic SLA estimates based on selected priority, and confirms submission with a ticket reference. Designed to reduce support load while improving employee confidence.

### Knowledge Base Articles
Long-form documentation with a sticky table of contents, syntax-highlighted code blocks, and a persistent ownership strip showing the article author, last reviewed date, next review date, and a plain-language freshness status badge. A "Still stuck? Raise a ticket" escalation path is always visible. Content health is surfaced as a first-class UI element rather than hidden in metadata.

### Onboarding Dashboard
A new-joiner-specific homepage variant with a multi-party task board (IT Setup / HR & Admin / Your Actions columns), progress tracker, and 30/60/90 day milestone cards. Designed to replace ad-hoc email onboarding chains by making the status of all provisioning steps visible to the new joiner in one place.

### Employee Profile & Inline People Card
Full employee profiles with expertise tags, current project associations, org chart mini-view, and availability status. An inline people card (hover/click trigger) appears wherever a name is referenced across the intranet — showing role, status, and quick-action buttons — reducing context-switching when trying to identify a colleague.

### Project Page
A project hub integrating live Jira sprint data (via embed), a structured decision log, milestone tracker, and stakeholder one-pager. Replaces the common pattern of project status living only in Slack threads or PM tools that non-members can't access.

### HR Policy Library
Browsable policy library with category filtering and per-card acknowledgement status indicators. The expanded policy document view includes a version history, compliance metadata strip, and a mandatory acknowledgement banner with deadline. Designed to support audit requirements without requiring a separate compliance tool.

---

## Search

Search is treated as the primary navigation pattern, not a fallback. Key design decisions:

- **Unified index** — a single search bar queries across all content types simultaneously
- **Grouped results** — results are organised by type (Docs, People, Projects, Tickets) so users can scan the most relevant category first
- **Trust signals on every result** — each result card shows owner, last updated date, and a status badge so users can assess reliability before clicking
- **Scoped search** — a tab strip allows users to narrow to a specific content type when they know what they're looking for
- **"Did you mean?" and recent searches** — surface related queries and reduce dead-end searches
- **No-results state** — designed explicitly to offer next steps (suggest an edit, raise a ticket) rather than a dead end

The search results page is the second-highest priority screen in the prototype because 7 of 8 stakeholder interviews cited broken or absent search as the primary reason they abandoned previous intranets.

---

## UX Research

The prototype was built on a complete research pipeline. All documents are in `/research`.

### Research Process

```
Stakeholder Definition → Competitive Analysis → Interview Synthesis
         ↓                                              ↓
   User Personas  ←————————————————————————  Key Themes & HMW Statements
         ↓
  Journey Mapping → Cross-Journey Insights
         ↓
 Information Architecture → Prototype Scope Decision
         ↓
     HTML Prototype → Figma Capture
```

### Research Documents

| File | Contents |
|---|---|
| `01-research-plan.md` | Research goals, target user groups, methodology, success metrics |
| `02-competitive-analysis.md` | SharePoint, Confluence, Google Workspace, Notion — patterns to adopt and avoid |
| `03-stakeholder-insights.md` | Stakeholder map, 8 synthesised interviews, 6 key themes, 8 HMW statements |
| `04-user-personas.md` | 4 personas: Senior Developer, IT Support Technician, Project Manager, HR Manager |
| `05-journey-maps.md` | 3 journey maps: New Employee Onboarding, Raising an IT Ticket, Sharing a Project Update |
| `06-information-architecture.md` | IA principles, site map, 10 key page descriptions, content types, prototype scope justification |

### Key Research Findings

Six themes emerged consistently across all interviews and journey maps:

1. **Fragmentation** — employees use 6–10 tools to do their job; no single source of truth exists
2. **Search is broken** — the most cited reason for intranet abandonment across all user groups
3. **Stale content erodes trust** — ungoverned knowledge bases cause users to route around the intranet entirely
4. **Silent systems cause anxiety** — IT ticket status, provisioning progress, and document ownership are invisible
5. **Onboarding is inconsistent** — new joiners rely on ad-hoc Slack messages; no coordinated multi-party workflow exists
6. **No institutional memory** — decisions, rationale, and project history live in Slack and are lost

### Personas

| Persona | Role | Primary Need |
|---|---|---|
| Alex Chen | Senior Backend Engineer | Cross-system search, trusted documentation, team visibility |
| Jordan Rivera | IT Support Analyst | Governed knowledge base, self-service deflection, ticket workflow clarity |
| Marcus Okafor | Senior Project Manager | Portfolio overview, decision logging, cross-tool status aggregation |
| Claire Fontaine | HR Business Partner | Self-service policy library, onboarding coordination, content publishing |

---

## Key UX Decisions

### 1. Homepage is role-aware, not generic
The homepage renders a different widget layout per role. A developer's homepage prioritises projects and docs; a new joiner sees the onboarding task board; HR sees content publishing and policy acknowledgement status. This directly addresses the "context-blind homepage" pattern that appeared as a failure point in all three journey maps.

### 2. IT Help is top-level navigation
IT support was elevated to a primary nav item — not buried in a "Services" section — because it is the only intranet surface that 100% of employees need at some point, and Journey Map 2 showed that employees could not find it when they needed it most.

### 3. Content health is a UI element, not metadata
Every knowledge article and policy document displays a plain-language status badge (Up to date / Needs review / Outdated), owner name, last reviewed date, and next review date in a persistent strip. This is a direct design response to the finding that stale content is the primary driver of intranet abandonment. The status is visible before the user reads the content.

### 4. Onboarding is a homepage variant, not a section
New joiners see the onboarding dashboard as their homepage for the first 30 days — not a page they have to find. The multi-party task board surfaces the status of IT provisioning, HR admin, and the new joiner's own tasks in one view, making a previously invisible, multi-team workflow legible to the person it affects most.

### 5. Search surfaces trust signals, not just links
Competitive analysis of Confluence and SharePoint showed that search results become useless when users can't assess the reliability of what they find. Every result card in the Axiom search results page shows ownership and freshness data inline — making the decision to click informed rather than a gamble.

### 6. Escalation paths are embedded, not separate
Every self-service surface has a built-in escalation path. The IT Help home links to ticket submission. Knowledge articles have a "Still stuck? Raise a ticket" sticky banner. The onboarding dashboard links to IT Help and HR contacts. This prevents the dead-end experience that appeared in Journey Map 2, where Claire could not find a way to contact IT after the self-service FAQ failed.

### 7. Multi-party workflows are first-class content
The onboarding task board and project page both model workflows that involve multiple people and teams — a pattern that existing tools (Confluence, SharePoint) don't support natively. These screens exist specifically to surface cross-team dependencies that would otherwise be managed through Slack threads.

---

## Tech Stack (Prototype)

- Vanilla HTML/CSS/JS — no build step, no dependencies
- Shared design system via `_styles.css` (CSS custom properties)
- Shared navigation injected by `_nav.js`
- Served locally via Node.js (`server.mjs`)
- Captured to Figma via [Figma MCP](https://mcp.figma.com)
