# Competitive Analysis: Intranet and Internal Tool Solutions

**Project:** IT Company Intranet Prototype
**Document version:** 1.0
**Date:** 2026-03-11
**Prepared by:** UX Research Team
**Status:** Draft for stakeholder review

---

## Overview

This document analyses four widely adopted intranet and internal knowledge management platforms. The goal is to identify proven design patterns, recurring user pain points, and feature gaps that should directly inform the design decisions made in our prototype.

Platforms reviewed:
1. Microsoft SharePoint
2. Confluence (Atlassian)
3. Google Workspace (intranet-style use)
4. Notion (as internal wiki / intranet)

Each platform is evaluated on key features, strengths, weaknesses based on reported user experience, and notable design patterns. The document closes with consolidated takeaways for our own design.

---

## 1. Microsoft SharePoint

**Vendor:** Microsoft
**Category:** Enterprise intranet / document management
**Typical deployment:** Large enterprises, 500+ employees; often mandated at corporate level
**Integration ecosystem:** Microsoft 365 (Teams, Outlook, OneDrive, Azure AD)

### 1.1 Key Features

- **Team sites and communication sites** — Sites can be scoped to a department/team (team site) or broadcast to the whole organisation (communication site). The distinction maps roughly to "collaboration workspace" vs. "intranet homepage."
- **SharePoint Hub Sites** — Group related sites under a shared navigation and theme, allowing a company to build a network of interconnected department sub-sites with a consistent top-level experience.
- **Document libraries** — Versioned file storage with metadata columns, content types, and check-in/check-out workflows. Deep integration with OneDrive for desktop sync.
- **News and announcements** — Built-in "News Post" content type, surfaced on homepages and in Microsoft Teams. Supports article-style formatting, hero images, and read-confirmation tracking.
- **People directory / profile cards** — Employee profiles pulled from Azure Active Directory; surfaced inline on hover throughout the Microsoft 365 suite.
- **SharePoint Search** — Org-wide search across files, sites, news, and people; surfaces results with AI-ranked relevance using Microsoft Graph signals.
- **Web Parts** — A library of drag-and-drop page components (news feed, calendar, quick links, document library, weather, Power BI dashboards) that page authors assemble without code.
- **Permissions and governance** — Granular access control down to the individual item level; integration with Azure AD groups; compliance tooling (retention labels, DLP policies).
- **Viva Connections** — A SharePoint-powered dashboard surfaced directly inside Microsoft Teams, allowing companies to bring the intranet to where employees already work.

### 1.2 Strengths

- **Ubiquity in enterprise IT environments.** For organisations already on Microsoft 365, SharePoint comes included. There is no additional procurement step, and identity management is handled automatically through Azure AD.
- **Deep Microsoft 365 integration.** Content created in SharePoint is searchable from Teams, Outlook, and Windows Search. Document co-authoring in Word/Excel/PowerPoint happens live within the browser via SharePoint storage.
- **Governance and compliance tooling.** SharePoint offers retention policies, sensitivity labels, eDiscovery support, and audit logs — capabilities that are difficult to replicate in lighter tools. This is a meaningful differentiator for regulated industries.
- **Scalability.** Organisations with tens of thousands of employees and complex permission hierarchies can model that structure in SharePoint in ways that simpler tools cannot support.
- **Viva Connections reduces the "nobody visits the intranet" problem.** By embedding the intranet experience inside Teams — where employees already spend hours per day — SharePoint sidesteps the adoption challenge that plagues standalone intranets.

### 1.3 Weaknesses / Pain Points

- **High complexity for page authors.** Creating and maintaining SharePoint pages requires understanding web parts, page layouts, content types, and site topology. Non-technical content owners (HR staff, comms teams) frequently find the authoring experience confusing and require IT involvement for routine updates.
- **Inconsistent UI quality.** The modern SharePoint experience (post-2016) is a significant improvement, but the legacy "classic" interface still surfaces in many enterprise deployments. Employees frequently encounter jarring transitions between modern and classic pages within the same organisation.
- **Search quality is variable.** Out-of-the-box search works reasonably well for recent, actively used content, but large or poorly governed deployments accumulate stale content that pollutes results. Employees report that SharePoint search "feels random" in organisations with many years of accumulated files.
- **Slow to load / heavy.** SharePoint pages can feel sluggish compared to modern web applications, particularly on slow corporate networks or when many web parts are loaded. This contributes to employees abandoning the intranet in favour of asking colleagues directly.
- **Customisation requires development.** Meaningful departures from the built-in web part library require SharePoint Framework (SPFx) development — TypeScript, React, and deployment via App Catalog. This creates a two-speed system: fast for cookie-cutter pages, slow for anything bespoke.
- **Navigation is a persistent pain point.** SharePoint's hub/site/page hierarchy is powerful but frequently misunderstood. Employees in user research sessions commonly report getting "lost" in SharePoint, unsure whether content lives on the team site, the hub, or a separate communication site.
- **Notification overload.** When SharePoint is coupled with Teams and Outlook, the volume of automated notifications from document libraries and news posts can become overwhelming, leading employees to mute or ignore channels.

### 1.4 Design Patterns Used

- **Hub-and-spoke IA:** A central organisational home site links out to department sub-sites; each sub-site owns its own navigation. Global navigation persists at the top level.
- **Card-based content surfaces:** News posts, quick links, and people results are presented as cards with thumbnail images, title, and a brief excerpt or metadata line. Cards are the dominant content pattern on communication sites.
- **Progressive disclosure in search:** Search results show a compact card; clicking expands to a preview pane or navigates to the full item. Faceted filters (content type, site, date) appear in a left-hand rail.
- **"Hero" web part for featured content:** A large, visually prominent banner zone at the top of communication sites highlights a small number of curated articles or links — mimicking editorial homepage patterns from consumer news sites.
- **Inline people cards:** Hover over a person's name anywhere in Microsoft 365 and a compact profile card appears with contact options. This reduces friction for finding colleagues without navigating to a directory.

---

## 2. Confluence (Atlassian)

**Vendor:** Atlassian
**Category:** Team wiki / collaborative documentation / lightweight intranet
**Typical deployment:** Software development teams, startups, and mid-size tech companies; often bottom-up adoption
**Integration ecosystem:** Jira, Trello, Bitbucket, Slack, Figma, and a broad Marketplace of third-party plugins

### 2.1 Key Features

- **Spaces** — The top-level organisational unit. A Space is typically a team, project, or department. Spaces contain pages, blog posts, and attachments.
- **Pages and page trees** — Documents are organised in a hierarchical page tree within each Space. Pages support rich text, embeds (Jira tickets, macros, diagrams), and inline comments.
- **Templates** — A library of page templates for common use cases: meeting notes, project plans, product requirements, retrospectives, decision logs. Teams can create custom templates.
- **Macros** — Inline dynamic content inserted into pages: Jira issue lists, status badges, table of contents, recently updated pages, user mentions, and more.
- **Blog posts** — A time-ordered post format within a Space, distinct from versioned pages. Used for announcements, team updates, and release notes.
- **Confluence Search** — Full-text search across all Spaces the user has access to; results grouped by Space; supports CQL (Confluence Query Language) for advanced filtering.
- **@mentions and inline comments** — Collaborative review and discussion on pages without leaving the document; comments are resolved or open, creating a lightweight review workflow.
- **Analytics** — Page view counts, most popular pages, and contributor stats (available in Standard/Premium tiers).
- **Permissions** — Space-level and page-level permissions; integration with Atlassian Access for SSO and SCIM provisioning.

### 2.2 Strengths

- **Developer-centric and widely adopted in tech companies.** Confluence is deeply embedded in software development workflows through its Jira integration. Development teams organise architectural decision records (ADRs), runbooks, and sprint notes in Confluence as a matter of course.
- **Low-friction content creation.** The page editor is closer to a word processor than SharePoint's web part canvas. Most employees can create and publish a page without training or IT involvement.
- **Macros create genuinely useful dynamic content.** The Jira macro in particular means that a product requirements page can embed a live list of linked tickets — the page becomes a source of truth rather than a snapshot.
- **Strong template ecosystem.** The built-in and community-contributed template library covers a wide range of content types, reducing the blank-page problem for authors.
- **Bottom-up adoption path.** A single team can start using Confluence without a company-wide rollout decision. This makes it easy to prove value incrementally.
- **Inline comments support asynchronous review.** For distributed teams, the ability to comment on a specific sentence in a document — and resolve comments as they're addressed — reduces email threads about document feedback.

### 2.3 Weaknesses / Pain Points

- **Space sprawl is a chronic problem.** Because any team can create a Space, organisations accumulate dozens or hundreds of Spaces over time. Without active governance, it becomes unclear which Space contains the authoritative version of a given document. Employees frequently encounter multiple pages with similar titles from different eras.
- **Page tree navigation becomes unwieldy at scale.** The hierarchical page tree works well for small Spaces but becomes difficult to navigate when a Space has hundreds of nested pages. Employees report "I know it's somewhere in Confluence, I just can't find it."
- **Search quality degrades with stale content.** Confluence search returns results by recency and relevance but does not surface document health signals (last reviewed date, owner status). Outdated pages rank alongside current ones.
- **Not designed as a company homepage.** Confluence is a wiki, not an intranet portal. There is no built-in mechanism for a company-wide news feed, an employee directory, or an HR self-service hub without third-party apps.
- **The editor has improved but still frustrates.** The transition from the legacy editor to the newer "Fabric" editor introduced regressions that frustrated long-term users. Formatting behaviour — particularly around tables and code blocks — is a frequent complaint.
- **Cost at scale.** Confluence Cloud pricing is per-user and can become expensive as an organisation grows beyond a few dozen employees. Budget-conscious IT buyers often baulk at the per-seat cost when SharePoint comes "included" with Microsoft 365.
- **Mobile experience is poor.** The Confluence mobile app is widely considered a degraded experience; employees doing anything beyond reading find it frustrating. This matters in an era of hybrid and remote work.
- **Notifications are noisy.** By default, Confluence sends email notifications for page watches, @mentions, and Space activity. Without proactive notification tuning, employees quickly disengage from email-based Confluence alerts.

### 2.4 Design Patterns Used

- **Sidebar page tree navigation:** Each Space shows a persistent left-hand sidebar with the page hierarchy. Active page is highlighted; parent-child relationships are shown via indentation and expand/collapse chevrons.
- **Breadcrumb navigation:** A breadcrumb trail at the top of every page shows the path: Space > parent page > current page. Provides orientation in deep hierarchies.
- **Inline table of contents:** The "Table of Contents" macro auto-generates a linked list of headings within a page, making long documents navigable without scrolling.
- **Status badges / labels on pages:** Teams use Confluence labels and status macros to mark pages as "Draft," "In Review," "Obsolete," or "Current." This is an informal but widely used content health signal.
- **"Recently Viewed" and "My Work" on homepage:** The Confluence homepage personalises to show recently visited pages, spaces, and drafts — reducing the need to navigate from scratch each session.
- **Macro-based content embedding:** Rather than static screenshots, Confluence pages embed live content (Jira boards, roadmaps, diagrams) via macros. Pages are treated as living documents rather than static artefacts.

---

## 3. Google Workspace (Intranet-style use)

**Vendor:** Google
**Category:** Productivity suite with Sites as the intranet-building component
**Typical deployment:** Organisations with Google Workspace subscriptions; tech companies, startups, and education sectors
**Integration ecosystem:** Gmail, Calendar, Drive, Meet, Chat, Docs/Sheets/Slides, Looker Studio

### 3.1 Key Features

- **Google Sites** — A drag-and-drop website builder for creating internal pages, team homepages, and lightweight intranets. Pages embed Google Docs, Sheets, Slides, Drive folders, Forms, Maps, and Calendar.
- **Google Drive as document backbone** — Shared Drives (formerly Team Drives) provide the persistent file storage layer. Permissions are managed at the Shared Drive and folder level; files inherit Drive permissions.
- **Google Search within Workspace** — Cloud Search (now integrated as the default search experience across Workspace) provides full-text search across Drive, Gmail, Calendar, Sites, and Chat. Personalised results ranked by your activity patterns.
- **People cards in Directory** — Admin-populated employee directory surfaced in Gmail, Chat, and Calendar. Hovering over a name shows contact info, shared files, and upcoming meetings.
- **Google Chat Spaces** — Persistent threaded chat channels (not strictly intranet, but functions as the social/communication layer that complements a Sites-based intranet).
- **Looker Studio dashboards** — Embeddable data dashboards surfaced in Sites pages or standalone; used by operations and management teams for internal reporting.
- **Google Forms** — Used ad-hoc for HR intake, surveys, and request forms embedded in Sites pages.

### 3.2 Strengths

- **Exceptional real-time collaboration.** Google Docs/Sheets/Slides established the gold standard for simultaneous multi-user editing with live cursors. The collaboration model reduces the "emailing Word documents back and forth" problem decisively.
- **Familiar to employees.** Most employees arrive already knowing Gmail and Google Docs. The learning curve for a Google Sites-based intranet is lower than for SharePoint or Confluence.
- **Search is genuinely good.** Google Search applied to Workspace surfaces relevant results quickly. The semantic understanding of queries is meaningfully better than SharePoint's keyword-based search in most user studies.
- **Lightweight authoring in Sites.** Creating a simple internal page in Google Sites requires no technical knowledge. The editor is approachable, and embedding Drive content is a single click.
- **Transparent sharing model.** The "Share" button on every document, with clear "Viewer/Commenter/Editor" options and link-sharing controls, is well understood by employees. Permissions are less confusing than SharePoint's multi-level model.
- **Low administration overhead.** Google Workspace Admin Console is considered more approachable than Azure AD + SharePoint administration. Smaller IT teams can manage it without dedicated SharePoint specialists.

### 3.3 Weaknesses / Pain Points

- **Google Sites lacks intranet-grade functionality.** Sites is a page builder, not an intranet platform. There is no built-in news feed, no content versioning with approval workflows, no HR self-service module, no employee profile management beyond what Admin populates. Building a real intranet on Sites requires accepting its limitations or layering on multiple third-party tools.
- **Drive becomes disorganised at scale.** Without enforced folder conventions, Shared Drives become difficult to navigate as organisations grow. The flat-ish Drive structure does not provide the structured IA that a true intranet requires.
- **No persistent page hierarchy / navigation.** Unlike Confluence's sidebar or SharePoint's site navigation, Google Sites navigation is manually configured per site and does not automatically reflect the page structure. Authors must maintain navigation manually, which tends to fall out of sync with actual content.
- **Notifications are fragmented.** Notifications for Drive comments, Chat mentions, Calendar invites, and Sites updates arrive through different channels (email, Chat, browser notifications). There is no unified notification centre.
- **Offline access is limited and inconsistent.** While Google Docs supports offline editing for individually flagged files, the overall Workspace experience is browser-dependent. Employees on unreliable connections find this problematic.
- **Google Sites is visually generic.** Out-of-the-box Sites pages look similar regardless of what company builds them. Customisation options are more limited than SharePoint's modern pages or a custom-built solution. Brand identity is difficult to enforce consistently.
- **Data residency and compliance concerns.** For organisations in regulated industries or outside the US, questions about where Google stores data and what audit capabilities exist can complicate deployment compared to on-premises or Microsoft-hosted alternatives.
- **Product discontinuation anxiety.** Google has a history of sunsetting products (Google+, the original Google Sites, Google Wave, etc.). IT buyers in enterprise environments sometimes hesitate to build critical internal infrastructure on Google platforms due to this track record.

### 3.4 Design Patterns Used

- **Unified search bar as primary navigation.** Google's design philosophy places search front-and-centre. Cloud Search in Workspace is a persistent feature accessible from every app, reinforcing a search-first navigation model.
- **Card-based Drive file browsing:** Drive uses card and list views with thumbnail previews for documents. Files are surfaced contextually — "Suggested" files on the Drive home are personalised based on your activity and collaborators' recent edits.
- **Presence and collaboration indicators:** Live cursors in Docs, active viewer counts on Sheets, and "X people are viewing" in Sites normalise real-time awareness of who is working on what.
- **Inline embed pattern:** Sites and Chat both rely heavily on embedding content from other Google services rather than linking away. A Google Form in a Sites page, a Sheet in Chat — the goal is to keep the user in context rather than opening new tabs.
- **Consistent material design language:** Google Workspace applies Material Design (and Material You in newer iterations) across its product suite, giving employees a visual coherence they carry from personal Google products into the workplace.

---

## 4. Notion (as internal wiki / intranet)

**Vendor:** Notion Labs
**Category:** All-in-one workspace — notes, databases, wikis, lightweight project management
**Typical deployment:** Startups, scale-ups, design/product/engineering teams; often team-level adoption that expands org-wide
**Integration ecosystem:** Slack, GitHub, Figma, Jira, Zapier/Make, and a growing set of native integrations

### 4.1 Key Features

- **Pages and nested pages** — The core unit. Pages can contain rich text, embeds, databases, images, code blocks, callouts, and sub-pages. The depth is unlimited.
- **Databases** — A powerful differentiator: any collection of items can be stored as a database with typed properties. Databases can be viewed as a table, Kanban board, gallery, calendar, list, or timeline. Filters and sorts are per-view.
- **Linked Database Views** — The same database can be rendered in multiple places with different filters and views, enabling a single data source to surface contextually in different pages.
- **Notion AI** — AI-assisted writing, summarisation, Q&A over workspace content, and auto-fill on database properties. Native to the platform rather than a bolt-on.
- **Templates** — An extensive library of community and official templates for wikis, project management, HR handbooks, OKR tracking, CRM, meeting notes, and more.
- **Wiki Mode** — Designated sections of a Notion workspace can be marked as "Wiki," surfacing page owners and last-verified dates to signal document health.
- **Permissions** — Page-level permissions (can view / can comment / can edit / full access) with workspace-level and teamspace-level overrides. Guest access for external collaborators.
- **Teamspaces** — Group pages and databases into team-owned spaces with their own default members and permissions, similar in concept to Confluence Spaces.

### 4.2 Strengths

- **Extreme flexibility.** Notion can model almost any information structure: a flat wiki, a hierarchical documentation tree, a relational database of projects and people, or a combination. This makes it adaptable to very different company structures without configuration overhead.
- **Low cost of starting.** A small team can build a functional internal wiki in Notion within a day, with no IT involvement. The free tier is generous; the per-seat cost at scale is competitive.
- **Beautiful, clean design.** Notion's minimalist aesthetic is a significant factor in adoption. Employees accustomed to cluttered legacy intranets often respond positively to Notion's whitespace and typography.
- **Databases as a native feature.** The ability to store structured data (employee directory, project tracker, vendor list, interview notes) alongside prose documentation in the same tool reduces context switching and tool proliferation.
- **Notion AI adds genuine value.** The ability to ask "summarise this document" or "what does our policy say about remote work expenses?" directly within the workspace is a meaningful productivity gain, especially for onboarding.
- **Active community and template ecosystem.** The Notion community produces and shares templates prolifically. An HR team, for example, can adopt a battle-tested onboarding template in minutes.

### 4.3 Weaknesses / Pain Points

- **Flexibility is also a curse — structural chaos is common.** Because there is no enforced information architecture, workspaces frequently become inconsistent and hard to navigate as they grow. Without deliberate governance, pages are created wherever feels convenient and the hierarchy loses coherence.
- **Search is a repeated complaint.** Unlike Google's search or even Confluence's, Notion search is frequently cited as a pain point in user feedback and online discussion. It is full-text but does not rank results well; typo tolerance is limited; filtering by date or type is cumbersome. Employees report difficulty finding pages they know exist.
- **Performance degrades on large workspaces.** Pages with many embedded databases or large databases with many rows load noticeably slowly. For organisations using Notion as a primary intranet at scale, this becomes a recurring frustration.
- **Not a true intranet platform.** Like Google Sites, Notion lacks native HR self-service functionality, a proper employee directory with org chart, news publishing with distribution and read receipts, or announcement targeting. These must be built with databases and workarounds, which vary in quality.
- **Real-time collaboration is less robust than Google Docs.** Notion supports simultaneous editing, but users report occasional conflicts, slow sync, and lost edits in ways that Google Docs largely avoids. For high-traffic pages, this can be a problem.
- **Access management is confusing.** The interplay between workspace-level permissions, Teamspace defaults, page-level overrides, and guest links is a source of accidental over-sharing or under-sharing. Employees are sometimes unsure whether a page they're looking at is visible to their whole company or just their team.
- **No audit log on lower tiers.** Compliance-focused organisations find that page history and edit auditing are limited or unavailable outside the Enterprise plan.
- **Mobile app has limitations.** The mobile app is functional but does not support all database view types and can feel sluggish on complex pages.

### 4.4 Design Patterns Used

- **Breadcrumb + sidebar navigation:** The left-hand sidebar shows the full page hierarchy for the workspace; breadcrumbs at the top of each page show location. The sidebar can be collapsed for a distraction-free editing view.
- **Callout blocks for important information:** Coloured callout boxes (with emoji icons) are a Notion-native pattern widely used to surface warnings, tips, status indicators, and "last updated" notices without breaking document flow.
- **Cover image + icon per page:** Each Notion page can have a cover photograph and an emoji or custom icon. This visual branding at the page level helps employees identify sections quickly — particularly on a company wiki homepage with many linked sub-pages.
- **Toggle lists for progressive disclosure:** Long documents use toggle (accordion) lists to collapse detailed content behind a heading, keeping pages scannable without sacrificing depth.
- **Database gallery view for visual directories:** The gallery view with page cover images is widely used to create visual directories (team directories, project showcases, vendor lists) that are more scannable than a plain table.
- **Inline comments and "resolved" status:** Comments can be added to any block; resolved comments are hidden but archived. This creates a lightweight review trail embedded in the document rather than in a separate review tool.

---

## 5. Key Takeaways for Our Design

The following observations are drawn from the comparative analysis above and should directly inform decisions made in the intranet prototype.

### Patterns to adopt

**1. Persistent global navigation with clear hierarchy signals**
Every successful platform reviewed provides a persistent navigation structure (SharePoint's top nav + hub hierarchy, Confluence's sidebar page tree, Notion's sidebar). Our design should include a consistent global navigation that orients users to where they are and how to get back. Tab or sidebar navigation with active state highlighting is table stakes.

**2. Search must be prominent and genuinely useful**
Despite being a web application that people use daily, employees repeatedly cite poor search as their biggest intranet frustration (particularly SharePoint and Confluence at scale). Our design should place the search bar in a prime, persistent location and think carefully about how results are presented: grouping by content type, showing last-modified dates, and providing quick-filter options (people vs. documents vs. news).

**3. Personalised homepage reduces "so much noise" friction**
The Confluence "My Work" feed, SharePoint's Viva Connections, and Notion's recently-visited sidebar all use personalisation to reduce cognitive load on the homepage. Our prototype should demonstrate a homepage with a "for me" section — recent items, my team's activity, upcoming events relevant to me — alongside the company-wide announcements area.

**4. Inline people cards / hover profiles**
Microsoft's implementation of inline people cards (hover over a name anywhere to see contact info, role, and mutual connections) was consistently praised in user feedback. This pattern is worth adopting in our design for any place a person's name appears — news post authors, document owners, HR contact pages, org charts.

**5. Content health signals on documents**
Confluence's label/status badge system and Notion's Wiki Mode "verified by" field address the stale content problem directly. Our design should include a visual indicator on pages: last reviewed date, document owner, and a status label (e.g. "Current," "In Review," "Archived"). This reduces the cognitive cost of deciding whether to trust a document.

**6. Templates lower the barrier for content authors**
Both Confluence and Notion demonstrate that a good template library dramatically increases the quality and consistency of content created by non-technical authors. Our intranet design should include a "create from template" pattern for common content types: team homepage, meeting notes, project brief, policy document, onboarding checklist.

**7. Embed-first approach for live data**
Rather than linking away to dashboards, ticket boards, or reports, the most effective patterns (Confluence macros, Google Sites embeds, Notion linked databases) keep relevant data in context on the page. Our prototype should demonstrate at least one pattern where live content is embedded in a page — for example, a team homepage that shows the team's open Jira issues or an HR page with an embedded leave request form.

---

### Patterns to avoid

**1. Over-complicated permissions models**
SharePoint's granular permissions and Notion's multi-level access model are repeated sources of user frustration and accidental data exposure. For our intranet prototype, permissions should follow a small number of simple rules: public to all employees, team-private, and HR/admin-only. Avoid building a permission system that requires IT involvement to manage.

**2. Navigation that requires understanding the platform's internal model**
SharePoint's hub/site/page model is powerful but bewildering to end users who do not care about the CMS architecture beneath the experience. Our navigation design should map to how employees think about information (by team, by topic, by task) — not to how the platform stores it.

**3. Notification defaults that generate noise**
Every platform reviewed has a notification overload problem. Our design should default to minimal notifications and make it easy to tune them. Avoid automatic watches or subscriptions that users must actively opt out of.

**4. Flat or unstructured content organisation**
Notion and Google Drive demonstrate what happens when content organisation is left entirely to users: without enforced structure, navigation breaks down and search becomes the only viable wayfinding strategy — and search fails too. Our IA should provide enough scaffolding (named sections, content type conventions, required metadata fields for new pages) to prevent structural entropy without being so rigid that teams cannot customise.

**5. Mobile as an afterthought**
Confluence and Notion both have notable mobile shortcomings. In a hybrid work environment, employees will access the intranet from phones and tablets. Our prototype should at minimum demonstrate a responsive layout for the most common mobile use cases: reading news, looking up a colleague, checking HR policy, and submitting a simple request.

**6. Content publishing that requires technical knowledge**
SharePoint's reliance on IT for anything beyond basic page edits is a repeated pain point. Our intranet design should demonstrate a publishing model where a non-technical HR manager or team lead can create, update, and archive content independently — with a simple WYSIWYG editor, no CMS configuration required.

---

*End of document*
