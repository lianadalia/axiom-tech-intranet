# Research Plan: IT Company Intranet Prototype

**Project:** Internal Intranet Platform — UX-to-Dev Handoff Prototype
**Document version:** 1.0
**Date:** 2026-03-11
**Prepared by:** UX Research Team
**Status:** Draft for stakeholder review

---

## 1. Project Overview

This project involves designing and prototyping an intranet platform for a mid-sized IT company (approximately 200–800 employees). The primary purpose of the prototype is to facilitate structured UX-to-development handoff discussions — demonstrating information architecture, interaction patterns, and component decisions to engineering teams before development begins.

The intranet is intended to serve as a single unified workspace where employees can access company news, find colleagues, manage their team tools, submit HR requests, and navigate internal knowledge bases. The platform should reduce reliance on fragmented communication channels (email threads, ad-hoc Slack messages, disconnected wikis) and provide a consistent, branded internal experience.

The prototype will be used as a conversation artefact in handoff workshops, not as a deployable product at this stage.

---

## 2. Research Goals

1. **Understand current employee workflows and pain points** — Identify how employees currently find information, communicate cross-departmentally, and complete routine internal tasks, and where friction or inefficiency is highest.

2. **Define information architecture requirements** — Determine what content and tools employees need quick access to, and how they expect that content to be organised and navigated.

3. **Evaluate existing intranet/tool adoption patterns** — Understand which internal tools employees already use daily, why they prefer or avoid them, and what habits will carry over to a new platform.

4. **Establish design priorities by role** — Identify how needs and usage patterns differ across employee roles (e.g. developers versus HR versus management), so the prototype can demonstrate role-aware personalisation.

5. **Validate success criteria with stakeholders** — Align with both business stakeholders and end users on measurable outcomes that define a successful intranet, ensuring the prototype reflects genuine organisational value rather than feature completeness.

---

## 3. Research Questions

### Strategic questions (for stakeholder interviews)
- What business problems is the organisation hoping to solve with a new intranet?
- What existing tools should the intranet integrate with, replace, or link to?
- Are there compliance, accessibility, or security constraints that must be designed around from the start?
- How will success be measured at 3 months, 6 months, and 1 year post-launch?

### Employee workflow questions (for contextual inquiry and interviews)
- How do employees currently discover company news and policy updates?
- Where do people go first when they need to find a colleague's contact details or team structure?
- How do employees locate documentation or internal knowledge (onboarding guides, process docs, technical wikis)?
- What tasks do people perform repeatedly that currently require too many steps or switching between multiple tools?
- When employees are frustrated with internal tools, what do they do instead (e.g. ask a colleague directly, use personal notes, rely on email)?

### Content and navigation questions
- What sections or features would employees visit daily versus occasionally?
- How do employees prefer to navigate — search-first or browse-first?
- What constitutes "noise" on an intranet homepage (content employees skip or find irrelevant)?

### Role-specific questions
- What information do managers need at a glance that individual contributors do not?
- How do technical employees (developers, DevOps) interact differently with internal documentation than non-technical staff?
- What HR self-service tasks (leave requests, payslips, onboarding checklists) are most important to surface prominently?

---

## 4. Target User Groups

Four primary roles have been identified as representative of the IT company employee base. Research sessions will include participants from each group.

### 4.1 Software Developer / Engineer
**Estimated % of workforce:** 40–50%
**Typical intranet needs:**
- Quick access to internal wikis, technical documentation, and API references
- Awareness of team sprint boards, deployment calendars, and incident logs
- Finding colleagues in other teams (especially cross-functional squads)
- Onboarding resources for new stack members

**Key behaviours to investigate:** Whether developers use search-first navigation; preference for deep-link access over portal-style browsing; likelihood of skipping "corporate news" content.

---

### 4.2 Project Manager / Product Manager
**Estimated % of workforce:** 10–15%
**Typical intranet needs:**
- Cross-team visibility: project status, team capacity, and stakeholder contacts
- Access to company-wide announcements and strategy documents
- Scheduling and resource tooling
- Escalation paths and organisational chart navigation

**Key behaviours to investigate:** Whether PMs act as information brokers for their teams; reliance on dashboards; frequency of intranet use compared to Slack or email.

---

### 4.3 HR / People Operations Staff
**Estimated % of workforce:** 3–5%
**Typical intranet needs:**
- Managing and publishing HR policies, benefits guides, and onboarding materials
- Facilitating employee self-service (leave requests, personal data updates, expense claims)
- Broadcasting company-wide announcements and events
- Tracking onboarding completion and new hire progress

**Key behaviours to investigate:** How HR staff currently publish and update content; pain points with version control and policy distribution; employee self-service adoption rates.

---

### 4.4 IT Support / Systems Administrator
**Estimated % of workforce:** 5–8%
**Typical intranet needs:**
- Publishing and maintaining internal IT documentation and how-to guides
- Access request workflows and hardware/software inventory
- Status dashboards for internal systems
- Support ticket intake (linking intranet to helpdesk tooling)

**Key behaviours to investigate:** Whether IT support staff use the intranet as a publishing platform or primarily as consumers; how they handle repeated queries that could be deflected by better self-service content.

---

## 5. Research Methods

### Phase 1 — Discovery (Weeks 1–2)

**Stakeholder interviews** (45–60 min, semi-structured)
- Participants: 4–6 stakeholders (Head of Engineering, HR Director, IT Manager, Product Lead, a senior developer)
- Goals: Understand business drivers, existing tool landscape, constraints, and success criteria
- Format: Remote video call with note-taking and optional recording (with consent)

**Diary study prompt (lightweight)**
- Ask 8–10 employees across roles to log moments of friction with internal tools over 5 working days using a simple form
- Goals: Capture real, in-context pain points without scheduling observation sessions
- Format: Google Form or equivalent, 2–3 prompts per day (optional, async)

---

### Phase 2 — Contextual Inquiry (Weeks 2–3)

**Contextual inquiry sessions** (60 min each, 2 per role = 8 sessions total)
- Observe employees completing realistic tasks: finding a colleague's contact, locating a policy document, submitting a leave request, finding this month's company news
- Think-aloud protocol; researcher observes and asks clarifying questions without directing
- Record screen where possible; take written notes on workarounds and hesitations

---

### Phase 3 — Synthesis and Survey (Week 3–4)

**Employee survey** (distributed broadly, target n=50–80 responses)
- Closed and Likert-scale questions to quantify pain points identified in qualitative sessions
- Topics: Tool satisfaction ratings, frequency of intranet-like task types, navigation preferences (search vs. browse), top 5 content priorities (card sort prompt)
- Format: Online survey, estimated 8–12 minutes to complete

**Open card sort** (remote, unmoderated, n=20–30 participants)
- Present 30–40 content labels drawn from current internal tools
- Ask participants to group them and name their groups
- Goals: Validate or challenge proposed information architecture before prototype is built
- Tool: Optimal Workshop Maze or similar

---

### Phase 4 — Prototype Validation (Week 5–6, post-prototype)

**Usability testing on the prototype** (45 min each, 5–6 participants across roles)
- Task-based sessions: give realistic scenario prompts, observe navigation and task completion
- Measure: Task completion rate, time-on-task, error rate, subjective satisfaction (SUS or Single Ease Question)
- Goals: Identify critical blockers before the handoff workshop

---

## 6. Success Metrics for the Intranet

These metrics will be used both to define "done" for the prototype and to establish a measurement framework for the eventual live product.

### Adoption and engagement
- **Monthly Active Users (MAU):** Target ≥ 80% of all employees within 3 months of launch
- **Daily Active Users (DAU):** Target ≥ 40% of employees on any given workday
- **Homepage return rate:** Employees who visit the intranet unprompted (not via a direct link) at least 3×/week

### Task efficiency
- **Search success rate:** ≥ 85% of searches result in the employee finding the information they needed (measured via search exit behaviour and optional satisfaction prompt)
- **Time to find a document:** Benchmark average across tested scenarios; target ≤ 60 seconds for common documents (HR policy, contact lookup, team wiki page)
- **Self-service task completion:** ≥ 70% of eligible HR and IT support tasks completed without contacting a human agent

### Content health
- **Document freshness rate:** ≥ 90% of indexed pages reviewed or confirmed up-to-date within the past 12 months
- **Broken link / 404 rate:** < 2% of indexed internal links at any time

### User satisfaction
- **System Usability Scale (SUS) score:** Target ≥ 75 (above the "Good" threshold) after 3 months
- **Net Promoter Score (internal NPS):** Target ≥ +20 at the 6-month mark
- **Support ticket deflection:** Measurable reduction in IT helpdesk and HR inquiry volume for topics covered by intranet content (target: 20% reduction within 6 months)

---

## 7. Assumptions and Constraints

| Item | Detail |
|------|--------|
| Budget | Research phases to be completed within existing UX team capacity; no budget for paid participant recruitment |
| Timeline | Discovery to prototype handoff workshop: approximately 6 weeks |
| Access | Recruitment handled through HR and team leads; all sessions voluntary with informed consent |
| Tools available | Figma (prototyping), Optimal Workshop (card sort), video conferencing platform for remote sessions, shared notes in Confluence or Notion |
| Legal/privacy | Session recordings require explicit consent; no personally identifiable data stored in research artefacts |

---

## 8. Deliverables

- Research Plan (this document)
- Competitive Analysis (document 02)
- Stakeholder interview notes and synthesis
- Contextual inquiry observation notes
- Card sort results and affinity diagram
- Survey data report
- Persona set (4 roles, derived from research)
- Information architecture proposal
- Annotated wireframes / prototype (Figma)
- Usability test report
- Handoff workshop slide deck

---

*End of document*
