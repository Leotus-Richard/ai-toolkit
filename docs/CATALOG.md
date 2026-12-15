# Skill catalog

Generated from canonical `skills/<name>/SKILL.md` files and `registry/skills.json`. Run `npm run catalog` after source changes.

This repository contains **100 skills**. Each Perplexity upload archive contains one skill with `SKILL.md` at its root, plus any skills it requires.

## design-and-formatting (14)

| Skill | Version | License | Description |
| --- | --- | --- | --- |
| [a2ui-catalog-builder](../skills/a2ui-catalog-builder/SKILL.md) | 2.3.0 | Apache-2.0 | Constructs and enforces client-side Agent-to-User Interface (A2UI) component catalogs, separating generative UI layout specs from raw data payloads. Use when designing generative UI pipelines, agent-driven action cards, or conversational interface surfaces. |
| [gpui-desktop-ui](../skills/gpui-desktop-ui/SKILL.md) | 2.1.0 | Apache-2.0 | Use when building, extending or reviewing a native desktop UI in Rust with GPUI, the Zed team's GPU-accelerated framework: project setup, entities and views, elements and styling, actions and key bindings, async tasks. Not for web-view apps (Tauri, Electron) or non-Rust UIs. |
| [math-in-markdown](../skills/math-in-markdown/SKILL.md) | 3.1.0 | Apache-2.0 | Format mathematical expressions for the chosen Markdown/chat renderer while preserving formula semantics. Use for inline/display math and literal LaTeX examples; not full TeX documents, package compilation or a guarantee of every host's rendering support. |
| [web-accessibility-rules](../skills/web-accessibility-rules/SKILL.md) | 3.1.0 | Apache-2.0 | Audits and enforces semantic HTML, inclusive component behavior, robust keyboard interaction, and accessible form patterns. Use when authoring or modifying UI components, forms, navigation patterns, or interactive views, or when asked for an accessibility or semantic-HTML audit. |
| [web-ai-discoverability](../skills/web-ai-discoverability/SKILL.md) | 2.1.0 | Apache-2.0 | Make websites discoverable, accurately cited, and actionable by AI agents and answer engines (ChatGPT, Claude, Perplexity, Gemini, and coding agents), and plan System 1 fast-action UX for embedded AI features. Use this skill whenever the user asks to optimize a site for AEO or GEO, get recommended or ranked in ChatGPT/Claude/Perplexity, create or validate an llms.txt or llms-full.txt file, expose clean Markdown twins, add entity-grounded JSON-LD, make pricing or comparison pages LLM-readable, expose APIs/CLIs/MCP docs for agents, set up OpenAI Business Hub or a Business Agent, run an AEO prompt evaluation battery, track dark off-platform AI traffic, or replace wall-of-text chatbot replies on a website with native components and autocomplete actions. Do NOT use for visual polish, CSS layout/alignment, copywriting from scratch, form validation, or Core Web Vitals optimization. |
| [web-audit](../skills/web-audit/SKILL.md) | 2.3.0 | Apache-2.0 | Audit websites, homepages, landing pages, sales pages, Astro/React/HTML/CSS repos, screenshots, or web copy against a 20-point full-stack rubric or a 12-point Quick Credibility & Copy rubric backed by a static HTML/CSS/tokens/llms.txt script. Use to score or diagnose cheap, generic, or AI-generated designs, conversion, launch readiness, StoryBrand copy, dark-mode WCAG contrast, forms and wizards, mobile ergonomics, Core Web Vitals, ethical/privacy UX, or AEO readiness. Also covers competitor positioning and distribution when requested in a marketing website audit. For greenfield page builds use web-marketing-pages, for post-build visual steering use web-visual-polish, and for brand tokens use web-brand-tokens. |
| [web-brand-tokens](../skills/web-brand-tokens/SKILL.md) | 2.1.0 | Apache-2.0 | Codify a web brand's visual identity into machine-readable contracts and WCAG-verified CSS tokens before or during frontend implementation. Use when the user wants to define brand tokens, create a BRAND.md spec for AI coding agents, design light/dark color palettes and typography scales in tokens.css or Tailwind v4 @theme, fix dark-mode contrast regressions, or de-slop shadcn/ui, Base UI, or Radix defaults so a site stops looking AI-generated. Also use when starting a new web project's visual foundation or checking CSS custom property contrast ratios. Do NOT use for marketing copywriting or homepage section layout (use web-marketing-pages), post-build visual steering passes (use web-visual-polish), full site audits (use web-audit), or generic Figma and design-handoff workflows. |
| [web-dashboard-rules](../skills/web-dashboard-rules/SKILL.md) | 3.1.0 | Apache-2.0 | Enforces data-driven UI layouts, tabular place-value alignment, progressive disclosure, and contextual empty states for analytics and dashboards. Use when designing or modifying metrics cards, data tables, analytics views, or operational dashboards. |
| [web-design-playbooks](../skills/web-design-playbooks/SKILL.md) | 3.1.0 | Apache-2.0 | Design, review or refine frontend interfaces using Impeccable's product-specific UX and visual craft playbooks. Use for UI hierarchy, accessibility, responsive states, typography, copy or design systems; not backend-only tasks or automatic browser overlays, hooks or publishing. |
| [web-marketing-pages](../skills/web-marketing-pages/SKILL.md) | 2.1.0 | Apache-2.0 | Plan, write, architect, and build high-credibility business websites, homepages, service pages, and launch/sales pages from scratch or for full redesigns using the 5-section StoryBrand homepage flow, $100k Launch buyer-question sequence, Voice-of-Customer mining, ethical Click! persuasion, Emotional UX reassurance microcopy, and de-slopped 3-tier UI libraries. Use when creating, rebuilding, or writing copy and layout code for a marketing site, homepage, offer page, or AI-generated site rewrite. Do NOT use for post-build visual steering/art direction only (use web-visual-polish), full 20-point site audits (use web-audit), standalone brand token creation (use web-brand-tokens), complex forms/wizards/dashboards (use web-ui-patterns), CWV/image compression (use web-performance), or AEO/llms.txt setup (use web-ai-discoverability). |
| [web-performance](../skills/web-performance/SKILL.md) | 2.1.0 | Apache-2.0 | Engineer fast websites that pass Core Web Vitals (LCP <= 2.5s, INP <= 200ms, CLS <= 0.1) with modern image pipelines, disciplined font loading, minimal-JS islands architecture, and third-party script governance. Use this skill whenever the user asks to optimize page speed or Lighthouse scores, fix LCP/CLS/INP regressions, convert or compress images to AVIF/WebP, write responsive picture-element and srcset/sizes markup, preload or prioritize hero images, replace rasterized diagrams with crisp SVGs, optimize WOFF2 webfont loading and eliminate FOIT/FOUT shifts, trim JavaScript bundles, defer third-party scripts with facades, or run a media and performance budget check. Do NOT use for copywriting, brand token creation, visual art direction, form usability, or AEO. |
| [web-ui-lint](../skills/web-ui-lint/SKILL.md) | 2.1.0 | Apache-2.0 | Adds a bundled ESLint plugin and GitHub Actions gate that mechanically enforce semantic buttons, explicit form labels, right-aligned numeric table cells and 50x50px touch targets in JSX/TSX. Use when setting up CI quality gates for UI code, especially agent-submitted pull requests. |
| [web-ui-patterns](../skills/web-ui-patterns/SKILL.md) | 2.1.0 | Apache-2.0 | Engineer accessible, ergonomic, and ethical interactive web UI patterns from scratch or during component refactoring. Use whenever the user asks to build or fix a web form, multi-step intake wizard, checkout/onboarding flow, accessible tabs, accordion, modal dialog, menu, tooltip, responsive data table, SaaS dashboard, activity timeline, pricing/comparison table, faceted filter bar, mobile bottom sheet/touch ergonomics, or GDPR/privacy cookie consent banner. Also use for ARIA keyboard maps, form validation/error summaries, dashboard data presentation, or anti-dark-pattern consent flows. Do NOT use for scored whole-site audits (use web-audit), marketing hero copywriting (use web-marketing-pages), brand token authoring (use web-brand-tokens), or Core Web Vitals image optimization (use web-performance). |
| [web-visual-polish](../skills/web-visual-polish/SKILL.md) | 2.2.0 | Apache-2.0 | Refine an existing website, landing page, or web app with visual polish, editorial art direction, or hover/menu/drawer micro-interactions. Use for AI/default-shadcn cleanup, bolder or quieter design, typography, grid rhythm, spacing, alignment or contrast, and competitor visual reference boards. Uses the steering verbs ban-ai-slop, polish, typeset, bolder, quieter, distill, delight and harden. For greenfield copy or page builds use web-marketing-pages, scored audits use web-audit, initial brand tokens use web-brand-tokens, component accessibility use web-ui-patterns, CWV or image compression use web-performance, and AEO or llms.txt use web-ai-discoverability. |

## engineering-practice (15)

| Skill | Version | License | Description |
| --- | --- | --- | --- |
| [adversarial-review](../skills/adversarial-review/SKILL.md) | 3.2.0 | MIT | Adversarially review a local design or diff with explicit criteria; independent model review is optional and must be real. |
| [bug-report](../skills/bug-report/SKILL.md) | 1.1.0 | Apache-2.0 | Use when filing, drafting or tidying a bug report or issue for a defect: write a summary of the bug, steps to reproduce it, the expected behavior, the environment, screenshots and additional notes, from what was actually observed. |
| [commit-workflow](../skills/commit-workflow/SKILL.md) | 1.5.0 | Apache-2.0 | Prepare small, tested Git commits with structured messages, confirmed requester identity and no agent credit or co-author trailers. Use for implementation checkpoints or commit policy; not permission to push, rewrite history or commit someone else's work. |
| [create-verification-skill](../skills/create-verification-skill/SKILL.md) | 3.3.0 | MIT | Generate and execute a project-local verification skill for a local app; not remote deployment or installation. |
| [decision-trail](../skills/decision-trail/SKILL.md) | 3.2.0 | MIT | Maintain one local append-only evidence-linked decision trail for a selected long task; no transcript crawling or fabricated cross-model review. |
| [deep-learning](../skills/deep-learning/SKILL.md) | 2.2.0 | MIT | Learn a codebase, a wiki knowledge base or a Figma design file in depth from an Understand-Anything knowledge graph already in the project (knowledge-graph.json under .ua/, or under the older .understand-anything/): answer questions, explain one part, assess what a change affects, write an onboarding guide, or draw the layers, the tour or a change's impact as a draw.io file, or as Mermaid on request. Formerly named understand-anything. Not for neural networks or machine-learning work, and not for building the graph: that needs the Understand-Anything plugin, which this skill does not bundle. |
| [deslop](../skills/deslop/SKILL.md) | 2.4.0 | MIT | Review an authorized local change for unnecessary generated code and redundant guards without weakening trust boundaries. |
| [git-commit-discipline](../skills/git-commit-discipline/SKILL.md) | 1.1.0 | Apache-2.0 | Stage and commit changes as small, safe, single-purpose git commits. Use when asked to commit changes, stage files, write a commit message or split mixed work into commits, and when committing at checkpoints during implementation. Covers explicit file staging (never git add -A or git add .), the user's own git identity with no agent author or AI co-author trailer, separate commits for formatting, dependency bumps, refactors and behavior changes, commit-message convention detection (CONTRIBUTING.md, then commitlint, then recent history), default-branch protection, a staged-content guard for secrets, debug code, large binaries and build output, no hook bypass or silent history rewrite, and local commits made on the agent's own initiative, with nothing pushed before the user approves it. Not for creating a pull request, resolving a merge conflict or tagging a release. |
| [how-it-works](../skills/how-it-works/SKILL.md) | 2.4.0 | MIT | Explain local subsystem behavior, ownership and runtime flow from the source code. Not for the history of why the code was written that way. |
| [maintain-verification-skill](../skills/maintain-verification-skill/SKILL.md) | 3.3.0 | MIT | Refresh an existing local verification skill and feature map against observed app behavior. |
| [negative-space-programming](../skills/negative-space-programming/SKILL.md) | 1.2.0 | Apache-2.0 | Use when code relies on optional values, loose data, state transitions, or implicit assumptions: enforce internal invariants with assertions that fail fast. Not for expected user or network errors. |
| [performance-review](../skills/performance-review/SKILL.md) | 1.0.0 | Apache-2.0 | Use when reviewing code or diffs for performance bottlenecks: separates confirmed profiler evidence from static leads with verification commands. |
| [prototype](../skills/prototype/SKILL.md) | 2.4.0 | MIT | Create a disposable local logic or UI prototype to settle a named design question; not production implementation. |
| [pull-request](../skills/pull-request/SKILL.md) | 1.1.0 | Apache-2.0 | Use when opening, drafting or updating a pull request (PR) or merge request: write its title and description from the actual change, with what changed and why, the type of change, how to test it, how to validate the outcome, a checklist ticked only for what was done, and what is left for a future change. |
| [retro](../skills/retro/SKILL.md) | 2.3.0 | MIT | Review a selected coding session for environment improvements using supplied local evidence; do not apply unrequested changes. |

## engineering-principles (24)

| Skill | Version | License | Description |
| --- | --- | --- | --- |
| [principle-attack-the-premise](../skills/principle-attack-the-premise/SKILL.md) | 2.3.0 | MIT | Apply when two or more fixes that share one premise have failed the same gate. Take a census of which actors hold the imbalance before the next fix, then question the premise instead of writing another fix that assumes it. |
| [principle-build-the-tool](../skills/principle-build-the-tool/SKILL.md) | 3.1.0 | MIT | Apply to any non-trivial work, not just bulk work: edits, migrations, analyses, checks. Build the tool that does it or proves it (codemod, script, generator, or a skill that subagents follow) instead of working by hand. The tool is the artifact a reviewer can rerun. |
| [principle-converge-on-the-target](../skills/principle-converge-on-the-target/SKILL.md) | 3.1.0 | MIT | Apply during planned rewrites and migrations with explicit phase boundaries. Converge on the target architecture; don't preserve smooth intermediate states with throwaway compatibility code. |
| [principle-encode-lessons-in-structure](../skills/principle-encode-lessons-in-structure/SKILL.md) | 2.3.0 | MIT | Apply when you catch yourself writing the same instruction a second time, or notice a recurring correction. Encode the rule as a lint, metadata flag, runtime check, or script instead of more text. |
| [principle-exhaust-the-design-space](../skills/principle-exhaust-the-design-space/SKILL.md) | 2.4.0 | MIT | Apply when facing a novel UI interaction or architectural decision with no precedent in the codebase. Build 2-3 competing prototypes and compare side by side before committing. |
| [principle-explain-the-number](../skills/principle-explain-the-number/SKILL.md) | 2.4.0 | MIT | Apply before you trust, report, or act on a number you measured: a speedup, a regression, a throughput, a latency, or an eval result. Find what limits it, and rule out that it measured anything but the work you think. |
| [principle-fix-root-causes](../skills/principle-fix-root-causes/SKILL.md) | 2.3.0 | MIT | Apply when debugging. Trace each symptom to its root cause and fix it there; reproduce first, ask why until you reach it, resist nil-check guards that silence crashes. |
| [principle-get-data-structures-right](../skills/principle-get-data-structures-right/SKILL.md) | 3.1.0 | MIT | Apply before writing logic: choosing core types and data structures, sequencing scaffold-vs-feature work, asking what concurrent actors share. Get the data structures right so downstream code becomes obvious. |
| [principle-guard-the-context-window](../skills/principle-guard-the-context-window/SKILL.md) | 2.4.0 | MIT | Apply when context is filling up: large outputs, long files, repeated reads, fan-out planning. Route bulk to subagents; keep summaries in the main thread, not raw payloads. |
| [principle-make-illegal-states-unrepresentable](../skills/principle-make-illegal-states-unrepresentable/SKILL.md) | 3.1.0 | MIT | Apply when designing types, reviewing a function signature, or writing code in any statically-typed language. Make illegal states unrepresentable, brand semantic primitives, parse external data at boundaries, refuse to lie to the compiler, exhaust variants, derive from authoritative schemas. |
| [principle-make-operations-idempotent](../skills/principle-make-operations-idempotent/SKILL.md) | 2.3.0 | MIT | Apply when designing commands, lifecycle steps, or processing loops that run amid crashes, restarts, and retries. Converge to the same end state regardless of partial prior runs. |
| [principle-make-the-smallest-change](../skills/principle-make-the-smallest-change/SKILL.md) | 3.1.0 | MIT | Apply when refactoring, evaluating diff size, or tempted to add abstractions, layers, or signal threading. Bias toward deletion and the smallest change that solves the problem. |
| [principle-migrate-callers-then-delete-legacy-apis](../skills/principle-migrate-callers-then-delete-legacy-apis/SKILL.md) | 2.3.0 | MIT | Apply when introducing a new internal API while old callers still exist. Migrate callers and delete the old API in the same wave instead of preserving compatibility layers. |
| [principle-minimize-reader-load](../skills/principle-minimize-reader-load/SKILL.md) | 2.3.0 | MIT | Apply when reviewing or shaping code that's hard to trace. Count layers between question and answer, and hidden state in the reader's head; collapse one-caller wrappers and shrink mutable scope. |
| [principle-model-the-domain](../skills/principle-model-the-domain/SKILL.md) | 2.3.0 | MIT | Apply when writing stateful logic, or when code branches a lot or repeats a shape assumption across files. |
| [principle-never-block-on-the-human](../skills/principle-never-block-on-the-human/SKILL.md) | 2.4.0 | MIT | Apply when tempted to ask 'should I do X?' on reversible work. |
| [principle-prove-it-works](../skills/principle-prove-it-works/SKILL.md) | 2.4.0 | MIT | Apply after completing a task, before declaring done. Verify against the real artifact (run the feature, read the actual value, inspect the diff), not a proxy, self-report, or 'it compiles.' |
| [principle-put-user-experience-first](../skills/principle-put-user-experience-first/SKILL.md) | 3.1.0 | MIT | Apply when product, UX, or feature-scope tradeoffs come up. Choose user delight over implementation convenience; ship fewer polished features over more rough ones. |
| [principle-redesign-from-first-principles](../skills/principle-redesign-from-first-principles/SKILL.md) | 2.4.0 | MIT | Apply when integrating a new requirement into an existing design. |
| [principle-separate-before-serializing-shared-state](../skills/principle-separate-before-serializing-shared-state/SKILL.md) | 2.3.0 | MIT | Apply when concurrent actors might write to the same file, branch, key, or state object. Eliminate the sharing first; serialize structurally only when one shared writer is a real invariant. |
| [principle-sequence-verifiable-units](../skills/principle-sequence-verifiable-units/SKILL.md) | 2.4.0 | MIT | Apply to multi-step work (sweeps, migrations, runs of similar edits) and to how you stack commits and PRs. Break work into small units that each end in a verifiable state, check each before the next, and order delivery so the sequence proves itself to a reviewer. |
| [principle-subtract-before-you-add](../skills/principle-subtract-before-you-add/SKILL.md) | 2.3.0 | MIT | Apply when sequencing an addition, refactor, or rewrite. Remove dead code, redundant validators, and stub references first, then build on the simpler base. |
| [principle-test-behavior-not-implementation](../skills/principle-test-behavior-not-implementation/SKILL.md) | 2.3.0 | MIT | Apply when you write, change, or keep a test. Call the code as its users do and assert the exact result they see. Rewrite or delete a test that would pass if every imported function returned undefined. |
| [principle-validate-at-boundaries](../skills/principle-validate-at-boundaries/SKILL.md) | 3.1.0 | MIT | Apply when wiring validation, error handling, or framework adapters. Concentrate guards at system boundaries (CLI, config, network, external APIs); trust internal types and keep business logic in pure functions. |

## workflow (47)

| Skill | Version | License | Description |
| --- | --- | --- | --- |
| [account-outreach](../skills/account-outreach/SKILL.md) | 1.0.0 | Apache-2.0 | Draft a personalized prospecting sequence for a named account or buyer. Use for cold outbound, a sales follow-up sequence, or coordinated email, social, and call drafts grounded in account evidence. |
| [account-profiles](../skills/account-profiles/SKILL.md) | 1.0.0 | Apache-2.0 | Prepare a sourced briefing on one company before an account review, discovery call, sales meeting, or partnership discussion. Resolve which organization the user means, summarize its business and recent changes, and add internal relationship context when the user supplies it or permits access. |
| [agent-workflow-graphs](../skills/agent-workflow-graphs/SKILL.md) | 2.2.0 | Apache-2.0 | Use when designing, reviewing, or refactoring AI agent workflows into explicit execution graphs: branches, parallel workers, approvals, retries, stateful handoffs, or slow and flaky agent loops. Prefer a script for simple sequential work. |
| [agile-work-hierarchy](../skills/agile-work-hierarchy/SKILL.md) | 2.0.0 | Apache-2.0 | Use when planning, creating, reviewing, or reconciling Agile work as an Epic or Milestone → Feature → User Story → Task hierarchy, with independent Bugs and separate dependencies, in Linear, GitHub Issues, Azure DevOps, or Jira. |
| [bicep-changes](../skills/bicep-changes/SKILL.md) | 1.1.0 | Apache-2.0 | Prepare or review Azure Bicep changes, build and lint modules, and interpret a what-if result at the intended deployment scope. |
| [brand-reputation](../skills/brand-reputation/SKILL.md) | 1.0.0 | Apache-2.0 | Assess how a named brand is perceived in reviews, social discussion, and press over a defined period. Use for reputation monitoring, recurring complaint themes, sentiment comparisons, or an evidence-based assessment of emerging issues. |
| [ci-failure-triage](../skills/ci-failure-triage/SKILL.md) | 1.5.0 | Apache-2.0 | Triage failed or queued CI jobs in GitHub Actions, GitLab CI/CD and Azure DevOps Pipelines (ADO), or classify a supplied CI log. Return one evidence-based JSON diagnosis with a stable deduplication key. |
| [competitive-intelligence](../skills/competitive-intelligence/SKILL.md) | 1.0.0 | Apache-2.0 | Track meaningful changes in named competitors' products, pricing, positioning, or partnerships. Use for a competitor monitoring brief, a comparison against a dated baseline, or a requested recurring competitor watch. |
| [content-creation](../skills/content-creation/SKILL.md) | 1.0.0 | Apache-2.0 | Draft external marketing content for a blog, social post, or newsletter. Use for campaign copy, headlines, email subjects, and calls to action. Target the requested channel and ground claims in product, customer, or campaign evidence. |
| [customer-demo](../skills/customer-demo/SKILL.md) | 1.0.0 | Apache-2.0 | Prepare a targeted product demonstration for a named customer or buying team. Use for a demo agenda, talk track, product scenes, discovery questions, or objection handling tied to account evidence. |
| [dark-code-audit](../skills/dark-code-audit/SKILL.md) | 1.1.0 | Apache-2.0 | Use before a refactor or risk review to rank poorly understood code by blast radius and obscurity, with evidence for ownership, coverage and unknowns. |
| [dealing-with-ambiguity](../skills/dealing-with-ambiguity/SKILL.md) | 1.2.0 | Apache-2.0 | Question-driven disambiguation for vague or underspecified requests. Use when a task has no clear success criteria, constraints, or scope ('investigate X', 'improve performance', 'make it scalable', 'look into this'), or when stakeholders want conflicting outcomes. Turns ambiguity into a defined problem statement before any solution work starts. |
| [design-docs](../skills/design-docs/SKILL.md) | 2.3.0 | Apache-2.0 | Templates for architecture design reviews (design docs, RFCs, tech specs) and product design reviews (PDRs, product specs). Use when writing, structuring, or reviewing a design document, architecture proposal, RFC, tech spec, or product spec, or when preparing for a design review meeting. Not for the short architecture decision record written after a decision is made. |
| [domain-modeling](../skills/domain-modeling/SKILL.md) | 2.3.0 | MIT | Build and sharpen a project's domain model. Use when discussing codebase terminology, writing or editing a GLOSSARY.md, or recording or editing an ADR. To stress-test a plan through an interview, use grill-with-docs. |
| [email-templates](../skills/email-templates/SKILL.md) | 2.0.0 | Apache-2.0 | Templates for high-stakes work emails: delivering bad news early, proactive status pings, making an ask, escalations, and meeting follow-ups. Use when drafting, structuring, or rewriting a work email or message to a manager, stakeholder, or partner team. Drafts in the user's voice via the voice-profile skill. |
| [enterprise-agent-architecture](../skills/enterprise-agent-architecture/SKILL.md) | 1.3.0 | Apache-2.0 | Use when designing, reviewing or documenting governed enterprise AI agents, capability contracts, tool approval gates, retrieval or framework choices. |
| [evaluate-skill](../skills/evaluate-skill/SKILL.md) | 1.2.0 | Apache-2.0 | Assess when an agent skill is selected and whether it improves task outcomes using matched baseline and candidate runs. |
| [event-prep](../skills/event-prep/SKILL.md) | 1.0.0 | Apache-2.0 | Prepare a webinar, meetup, or customer event with an event brief, registration page or RSVP specification, and invitation and reminder drafts. Use for event launch prep and optionally carry out expressly requested calendar or page publishing actions when supported. |
| [evidence-grounded-investigation](../skills/evidence-grounded-investigation/SKILL.md) | 1.1.0 | Apache-2.0 | Use to test draft claims against primary evidence across systems, reconcile conflicting sources and size new work against verified prior art. |
| [grill-with-docs](../skills/grill-with-docs/SKILL.md) | 1.4.0 | MIT | Use when asked to grill a plan, stress-test a design, or clarify and document a domain model in one session: interview in dependency-aware rounds with recommendations, keeping a domain glossary and qualifying architecture decision records. For multi-session planning, use the recon skill. |
| [judge-prompt-writer](../skills/judge-prompt-writer/SKILL.md) | 1.2.0 | Apache-2.0 | Use to write a reusable judge prompt with observable scoring criteria, anchored examples, a machine-readable verdict and a human calibration plan. |
| [keyword-generator](../skills/keyword-generator/SKILL.md) | 1.0.0 | Apache-2.0 | Build a paid-search keyword plan with intent-based ad groups, exclusions, and suitable landing pages. Use for search campaign keyword research, competitor ad observations, or prioritizing queries from a supplied keyword dataset. |
| [kubernetes-access-review](../skills/kubernetes-access-review/SKILL.md) | 1.0.0 | Apache-2.0 | Review Kubernetes RBAC roles, bindings, service accounts and API-server authentication settings for privilege-escalation paths. Returns findings ranked by blast radius, each with the smallest fix and a read-only check. Use before granting access or when auditing who can do what in a cluster. |
| [kubernetes-autoscaling-review](../skills/kubernetes-autoscaling-review/SKILL.md) | 1.0.0 | Apache-2.0 | Review a Kubernetes workload's autoscaling: requests and limits, horizontal, vertical, event-driven and node-level scalers, the disruption budget and shutdown timing. Returns findings field by field and what cannot be judged without usage data. Use before enabling or changing a scaler. |
| [market-map](../skills/market-map/SKILL.md) | 1.0.0 | Apache-2.0 | Map a market landscape by identifying companies, grouping them by how they serve buyers, and producing a sourced comparison table. Use for an industry scan, vendor landscape, ecosystem overview, or a market segmentation brief. |
| [observability-design-review](../skills/observability-design-review/SKILL.md) | 1.0.0 | Apache-2.0 | Review an instrumentation plan, alert rules, dashboards and telemetry pipeline settings. Return findings and an indicator map: each indicator's layer, purpose (page, scale or diagnose), threshold kind and owner. Use to judge whether an alerting and telemetry design is sound. Reads and reports only. |
| [orchestrate](../skills/orchestrate/SKILL.md) | 2.5.0 | Apache-2.0 | Coordinate bounded multi-repository or independent workstreams with explicit ownership, real dependencies, handoff contracts and result verification. Use for authorized fan-out or local coordination briefs; not automatic cloud sessions, PR publication, autonomous approvals or session deletion. |
| [personas](../skills/personas/SKILL.md) | 1.2.0 | Apache-2.0 | Create and apply personas for design reviews. Two kinds: user or customer personas that ground a product design review's target-user and evidence sections, and reviewer personas (security, operator, cost, exec) used to pre-review a design doc before real reviewers see it. Use when asked to create personas, define target users, identify stakeholders for a design, or run a doc past a simulated review panel. |
| [pretty-but-wrong-detector](../skills/pretty-but-wrong-detector/SKILL.md) | 1.1.0 | Apache-2.0 | Use before sending a deck, report or spreadsheet to check its numbers and factual claims against source data and rank consequential discrepancies. |
| [project-learning](../skills/project-learning/SKILL.md) | 1.1.0 | Apache-2.0 | Learn how a project works, connect its goals to delivery and code, and document existing standards, evidence and exceptions. |
| [rag-pipeline-review](../skills/rag-pipeline-review/SKILL.md) | 1.0.0 | Apache-2.0 | Review a retrieval-augmented generation (RAG) pipeline's design, configuration or code stage by stage, from ingestion to citations, and return findings with evidence, severity, fix and a confirming measurement. Use before building or changing a pipeline. Reads and reports only. |
| [rapid-onboarding](../skills/rapid-onboarding/SKILL.md) | 1.4.0 | Apache-2.0 | Framework for getting up to speed fast in a new role, team, codebase, or domain. Use when starting a new job or project, ramping up on an unfamiliar system, onboarding, or drowning in docs, meetings and acronyms without traction. Sorts incoming information into Facts, Processes, and Concepts, each learned differently, and uses a question log to measure progress. |
| [recon](../skills/recon/SKILL.md) | 3.1.0 | MIT | Use when charting a route, resolving planning decisions, or resuming a Recon map (formerly a Wayfinder map) for a large, uncertain multi-session effort. Keeps decision tickets, a destination, fog, and a resume packet. One-session decisions: use grill-with-docs. |
| [recursive-review](../skills/recursive-review/SKILL.md) | 1.2.0 | Apache-2.0 | Resolve actionable code review findings and re-review the resulting changes until verified. Use when asked to fix a findings list, address deep review feedback, or run a review-and-fix loop. Skip nits and informational comments. |
| [reliability-design-review](../skills/reliability-design-review/SKILL.md) | 1.2.0 | Apache-2.0 | Review a service design or change against its availability SLOs, disaster recovery objectives and business KPIs, including the telemetry behind an indicator and the rollout and rollback plan. Use for architecture decisions, recovery exercises and post-rollout reliability reviews. |
| [status-updates](../skills/status-updates/SKILL.md) | 2.1.0 | Apache-2.0 | Templates and rules for weekly, monthly, and quarterly status updates. Use when writing or generating a status report, weekly update, monthly review, quarterly business review (QBR), or sprint or progress summary. Fills them from the project's real work items and drafts in the user's voice via the voice-profile skill. |
| [store-performance-review](../skills/store-performance-review/SKILL.md) | 1.0.0 | Apache-2.0 | Review the performance of an online store across orders, refunds, fulfillment costs, marketing spend, and inventory. Use for a weekly ecommerce operating review, explaining a revenue or margin change, or reconciling acquisition metrics across store and ad reports. |
| [technical-program-management](../skills/technical-program-management/SKILL.md) | 1.2.0 | Apache-2.0 | Manage a technical project or multi-project program. Use for a charter, dependency-aware delivery plan, risk register, stakeholder decisions or a milestone and KPI update grounded in recorded work. |
| [terraform-changes](../skills/terraform-changes/SKILL.md) | 1.2.0 | Apache-2.0 | Prepare or review a Terraform or OpenTofu infrastructure change and summarize its plan, including the cause of each action, replacements, deletions, moved addresses and changes to permissions. |
| [terraform-import-resources](../skills/terraform-import-resources/SKILL.md) | 1.0.0 | Apache-2.0 | Bring existing cloud resources under Terraform or OpenTofu management with import blocks reviewed in a plan, stopping at a plan that shows only imports. Use for hand-made resources or ones left outside state. It proposes apply and state commands and never runs them. |
| [terraform-state-layout-review](../skills/terraform-state-layout-review/SKILL.md) | 1.0.0 | Apache-2.0 | Review how Terraform or OpenTofu state is split and protected across root modules and environments, then propose a split with migration steps. Use for a shared state file, slow plans, weak environment separation or backend access questions. It reports and proposes; it moves nothing. |
| [verify-branch-ci](../skills/verify-branch-ci/SKILL.md) | 1.2.0 | Apache-2.0 | Verify merge readiness against required branch checks on the actual revision in GitHub Actions, GitLab CI/CD or Azure Pipelines. |
| [voice-profile](../skills/voice-profile/SKILL.md) | 1.2.0 | Apache-2.0 | Captures and applies the user's personal communication style (tone, mannerisms, phrasing, greetings, formality) so drafted emails, updates, and messages sound like them, not like an AI. Use when asked to analyze tone or writing style, 'write like me' or 'sound like me', to match the user's style, or whenever drafting outbound communication (email, status update, chat message) on the user's behalf. |
| [wiki-synthesis](../skills/wiki-synthesis/SKILL.md) | 1.1.0 | Apache-2.0 | Use to turn scattered source material into a cited wiki entry for a defined audience, including canonical facts, unresolved conflicts and gaps. |
| [work-shape-triage](../skills/work-shape-triage/SKILL.md) | 1.1.0 | Apache-2.0 | Use to decide whether work belongs in chat, an agent, an agent team or a simpler process, and which recurring automation is worth building first. |
| [workflow-audit](../skills/workflow-audit/SKILL.md) | 1.1.0 | Apache-2.0 | Use before automating an existing workflow to classify each step as automate, assist or keep human and recommend a bounded pilot. |
| [workplace-evidence](../skills/workplace-evidence/SKILL.md) | 1.2.0 | Apache-2.0 | Find and cite permitted project evidence from code hosts, work trackers, email, enterprise chat, documents, meetings and supplied exports. |

## Former names

A renamed skill keeps its old name under `aliases` in `registry/skills.json`. The repository installer accepts an old name and installs the skill under its current one.

| Former name | Current name |
| --- | --- |
| `a11y-semantic-audit` | `web-accessibility-rules` |
| `agentic-design-lint` | `web-ui-lint` |
| `dashboard-data-orchestrator` | `web-dashboard-rules` |
| `design-reviews` | `design-docs` |
| `gpui` | `gpui-desktop-ui` |
| `graph-engineering` | `agent-workflow-graphs` |
| `impeccable` | `web-design-playbooks` |
| `inclusive-forms-and-ui-patterns` | `web-ui-patterns` |
| `interrogate` | `adversarial-review` |
| `latex` | `math-in-markdown` |
| `premium-web-craft-polish` | `web-visual-polish` |
| `principle-boundary-discipline` | `principle-validate-at-boundaries` |
| `principle-build-the-lever` | `principle-build-the-tool` |
| `principle-experience-first` | `principle-put-user-experience-first` |
| `principle-foundational-thinking` | `principle-get-data-structures-right` |
| `principle-laziness-protocol` | `principle-make-the-smallest-change` |
| `principle-outcome-oriented-execution` | `principle-converge-on-the-target` |
| `principle-type-system-discipline` | `principle-make-illegal-states-unrepresentable` |
| `show-me-your-work` | `decision-trail` |
| `tpm` | `technical-program-management` |
| `understand-anything` | `deep-learning` |
| `wayfinder` | `recon` |
| `web-aeo-and-agent-readiness` | `web-ai-discoverability` |
| `web-design-system-and-brand-tokens` | `web-brand-tokens` |
| `web-performance-and-media-craft` | `web-performance` |
| `website-audit-master` | `web-audit` |
| `website-build-and-polish` | `web-marketing-pages` |
| `wiki-synthesis-agent` | `wiki-synthesis` |

## Dependencies

A skill lists the skills it needs under `requires` in `registry/skills.json`, and the ones its text names as optional under `related`. `npm run skills:install` from a checkout, or `npx --yes github:Leotus-Richard/ai-toolkit --skill <name>` from any project, adds required skills automatically; see [installation](INSTALLATION.md#skills-that-require-other-skills). A skill not listed here names no other skill.

- **a2ui-catalog-builder** optionally works with `enterprise-agent-architecture`.
- **account-outreach** optionally works with `account-profiles`, `voice-profile`.
- **account-profiles** optionally works with `workplace-evidence`.
- **adversarial-review** optionally works with `personas`.
- **agile-work-hierarchy** optionally works with `agent-workflow-graphs`.
- **commit-workflow** optionally works with `agile-work-hierarchy`.
- **content-creation** optionally works with `web-marketing-pages`.
- **create-verification-skill** optionally works with `maintain-verification-skill`.
- **customer-demo** optionally works with `account-profiles`.
- **dark-code-audit** optionally works with `how-it-works`.
- **dealing-with-ambiguity** optionally works with `grill-with-docs`, `principle-never-block-on-the-human`, `recon`.
- **decision-trail** optionally works with `agile-work-hierarchy`, `commit-workflow`.
- **deep-learning** optionally works with `how-it-works`, `rapid-onboarding`.
- **design-docs** optionally works with `adversarial-review`, `dealing-with-ambiguity`, `grill-with-docs`, `personas`.
- **deslop** optionally works with `commit-workflow`.
- **domain-modeling** optionally works with `grill-with-docs`.
- **email-templates** requires `voice-profile`. Install with what it requires: `npx --yes skills@1.7.4 add Leotus-Richard/ai-toolkit --skill email-templates --skill voice-profile`
- **enterprise-agent-architecture** optionally works with `rag-pipeline-review`.
- **git-commit-discipline** optionally works with `pull-request`.
- **gpui-desktop-ui** optionally works with `web-design-playbooks`.
- **grill-with-docs** optionally works with `dealing-with-ambiguity`, `domain-modeling`, `recon`.
- **how-it-works** optionally works with `deep-learning`.
- **kubernetes-autoscaling-review** optionally works with `reliability-design-review`.
- **maintain-verification-skill** requires `create-verification-skill`; optional `commit-workflow`. Install with what it requires: `npx --yes skills@1.7.4 add Leotus-Richard/ai-toolkit --skill maintain-verification-skill --skill create-verification-skill`
- **observability-design-review** optionally works with `reliability-design-review`.
- **orchestrate** optionally works with `agent-workflow-graphs`, `agile-work-hierarchy`, `commit-workflow`, `decision-trail`.
- **performance-review** requires `adversarial-review`, `principle-explain-the-number`; optional `dark-code-audit`, `dealing-with-ambiguity`, `how-it-works`, `principle-build-the-tool`, `principle-prove-it-works`, `web-performance`. Install with what it requires: `npx --yes skills@1.7.4 add Leotus-Richard/ai-toolkit --skill performance-review --skill adversarial-review --skill principle-explain-the-number`
- **personas** optionally works with `adversarial-review`, `design-docs`.
- **pretty-but-wrong-detector** requires `evidence-grounded-investigation`. Install with what it requires: `npx --yes skills@1.7.4 add Leotus-Richard/ai-toolkit --skill pretty-but-wrong-detector --skill evidence-grounded-investigation`
- **principle-attack-the-premise** optionally works with `principle-build-the-tool`, `principle-fix-root-causes`, `principle-make-the-smallest-change`, `principle-redesign-from-first-principles`.
- **principle-build-the-tool** optionally works with `principle-encode-lessons-in-structure`, `principle-make-the-smallest-change`, `principle-prove-it-works`.
- **principle-explain-the-number** optionally works with `principle-prove-it-works`.
- **principle-make-illegal-states-unrepresentable** optionally works with `principle-encode-lessons-in-structure`, `principle-validate-at-boundaries`.
- **principle-minimize-reader-load** optionally works with `principle-guard-the-context-window`.
- **principle-prove-it-works** optionally works with `decision-trail`.
- **principle-sequence-verifiable-units** optionally works with `principle-build-the-tool`, `principle-prove-it-works`.
- **project-learning** requires `how-it-works`, `workplace-evidence`; optional `deep-learning`. Install with what it requires: `npx --yes skills@1.7.4 add Leotus-Richard/ai-toolkit --skill project-learning --skill how-it-works --skill workplace-evidence`
- **prototype** optionally works with `commit-workflow`.
- **pull-request** optionally works with `commit-workflow`.
- **rag-pipeline-review** optionally works with `enterprise-agent-architecture`.
- **rapid-onboarding** optionally works with `deep-learning`, `workplace-evidence`.
- **recon** requires `grill-with-docs`; optional `dealing-with-ambiguity`, `domain-modeling`. Install with what it requires: `npx --yes skills@1.7.4 add Leotus-Richard/ai-toolkit --skill recon --skill grill-with-docs`
- **recursive-review** requires `adversarial-review`. Install with what it requires: `npx --yes skills@1.7.4 add Leotus-Richard/ai-toolkit --skill recursive-review --skill adversarial-review`
- **reliability-design-review** optionally works with `kubernetes-autoscaling-review`, `observability-design-review`.
- **status-updates** requires `voice-profile`. Install with what it requires: `npx --yes skills@1.7.4 add Leotus-Richard/ai-toolkit --skill status-updates --skill voice-profile`
- **technical-program-management** requires `agile-work-hierarchy`, `status-updates`, `workplace-evidence`. Install with what it requires: `npx --yes skills@1.7.4 add Leotus-Richard/ai-toolkit --skill technical-program-management --skill agile-work-hierarchy --skill status-updates --skill voice-profile --skill workplace-evidence`
- **terraform-changes** optionally works with `terraform-import-resources`, `terraform-state-layout-review`.
- **terraform-import-resources** optionally works with `terraform-changes`, `terraform-state-layout-review`.
- **terraform-state-layout-review** optionally works with `terraform-changes`, `terraform-import-resources`.
- **web-accessibility-rules** optionally works with `web-ui-lint`, `web-ui-patterns`.
- **web-ai-discoverability** requires `a2ui-catalog-builder`; optional `web-audit`. Install with what it requires: `npx --yes skills@1.7.4 add Leotus-Richard/ai-toolkit --skill web-ai-discoverability --skill a2ui-catalog-builder`
- **web-audit** optionally works with `web-accessibility-rules`, `web-ai-discoverability`, `web-brand-tokens`, `web-marketing-pages`, `web-performance`, `web-ui-patterns`, `web-visual-polish`.
- **web-brand-tokens** optionally works with `web-audit`, `web-marketing-pages`, `web-ui-patterns`, `web-visual-polish`.
- **web-dashboard-rules** optionally works with `web-ui-lint`, `web-ui-patterns`.
- **web-design-playbooks** optionally works with `agile-work-hierarchy`, `commit-workflow`, `create-verification-skill`, `web-visual-polish`.
- **web-marketing-pages** requires `web-brand-tokens`; optional `web-ai-discoverability`, `web-audit`, `web-performance`, `web-ui-patterns`, `web-visual-polish`. Install with what it requires: `npx --yes skills@1.7.4 add Leotus-Richard/ai-toolkit --skill web-marketing-pages --skill web-brand-tokens`
- **web-performance** optionally works with `web-audit`.
- **web-ui-lint** optionally works with `web-accessibility-rules`, `web-dashboard-rules`.
- **web-ui-patterns** requires `web-brand-tokens`; optional `web-accessibility-rules`, `web-audit`, `web-dashboard-rules`, `web-marketing-pages`, `web-performance`, `web-visual-polish`. Install with what it requires: `npx --yes skills@1.7.4 add Leotus-Richard/ai-toolkit --skill web-ui-patterns --skill web-brand-tokens`
- **web-visual-polish** optionally works with `web-ai-discoverability`, `web-audit`, `web-brand-tokens`, `web-design-playbooks`, `web-marketing-pages`, `web-performance`, `web-ui-patterns`.
- **wiki-synthesis** optionally works with `evidence-grounded-investigation`.
- **work-shape-triage** optionally works with `enterprise-agent-architecture`, `orchestrate`, `workflow-audit`.
- **workflow-audit** optionally works with `work-shape-triage`.

## Contradictions

Some skills give different guidance on the same point on purpose, because each serves its own goal. They are recorded under `contradictions` in `registry/skills.json`. Each skill named here says in its `SKILL.md` which guidance applies when the other is also installed. `npm run skills:install` prints the rule when one command selects both sides; see [installation](INSTALLATION.md#skills-that-contradict-each-other). Skills on the same side do not contradict each other.

- **Asking the user or proceeding**: `principle-never-block-on-the-human` against `commit-workflow`, `grill-with-docs`, `recon`. Proceed without asking on reversible choices inside a task the user already authorized. Ask and wait where the user's answer or approval is the output: an interview question, a decision ticket or a commit that needs their go-ahead.
- **Broken intermediate states**: `principle-converge-on-the-target` against `commit-workflow`, `principle-sequence-verifiable-units`. Inside a migration phase declared with its verification boundary, work may be broken until that boundary. Everywhere else, each unit ends green before the next starts. Commits are green in both cases.
- **Whether an agent commits without asking first**: `git-commit-discipline` against `commit-workflow`. With both installed, commit-workflow decides: a commit waits for the requester's go-ahead and confirmed identity, and its message carries that skill's lines with no co-author line. git-commit-discipline still governs staging by path, splitting, default-branch protection, its guard and the push boundary. Installed alone, git-commit-discipline commits at checkpoints without asking.
- **Committing a failing test first**: `commit-workflow` against `principle-sequence-verifiable-units`. With commit-workflow installed, no commit is red: watch the test fail, then commit the test and the fix together and name the observed failure. Without it, the failing test may be committed first with the fix on top.
- **HTML rules on a native interface**: `web-accessibility-rules` against `gpui-desktop-ui`. The audit's HTML element and ARIA rules do not apply to GPUI code. Apply only the rules that do not depend on HTML: keyboard access to every action, persistent labels, large enough targets and undo for reversible destructive actions.
- **What a prototype is**: `recon` against `prototype`. A prototype ticket in a Recon map defaults to the cheapest example that answers the question, often not code. The prototype skill builds a runnable throwaway artifact. Use it for a ticket only when the user asks for runnable code.
- **Runtime assertions inside the system**: `negative-space-programming` against `deslop`, `principle-make-illegal-states-unrepresentable`, `principle-validate-at-boundaries`. Where the language can express the condition as a type, fix the type. Assert only what types cannot express, at the point the code relies on it. Keep input validation at the boundary, and keep assertions that state an invariant when removing redundant guards.
- **A script or subagents for bulk work**: `principle-guard-the-context-window` against `principle-build-the-tool`. When one deterministic script can process every unit, run it and keep its summary. Send to subagents only the bulk a script cannot handle, and only where the user and the host allow them.
- **Size of a change**: `principle-make-the-smallest-change` against `principle-put-user-experience-first`, `principle-redesign-from-first-principles`. Make the smallest change for a refactor or a requirement the design already fits. Redesign when a new requirement changes what the design assumes. Spend extra work where the user's experience needs it and keep the rest small.
- **Stress-testing a design**: `adversarial-review` against `grill-with-docs`. Use adversarial-review to review an existing design or diff without the user and return findings. Use grill-with-docs when the user wants to be questioned or the decisions are still theirs to make.
- **Decision tickets and work items**: `recon` against `agile-work-hierarchy`. Recon decision tickets stay outside the Epic-to-Task hierarchy, and a Recon task ticket is not an Agile Task. When the map is clear, its settled decisions become input for planning the hierarchy.
- **Fixed interface rules or the product's own design**: `web-accessibility-rules` against `web-design-playbooks`. Meet the audit's fixed rules (50 by 50 pixel targets, labels above inputs, no floating labels) in new components. In an established design, report where it falls short, name the rule behind each finding, and change the pattern only when the user asked for the audit or the fix.

## Tested with

Every live evaluation (`skill-eval.yml`) of each skill's current version, newest first, from `registry/skills.json`. A result speaks only for the models it names: the same skill can help one model and not another. Lift is the Tier 3 score with the skill minus the score without it.

- **a2ui-catalog-builder** 2.3.0: not yet tested with a model
- **account-outreach** 1.0.0: not yet tested with a model
- **account-profiles** 1.0.0: not yet tested with a model
- **adversarial-review** 3.2.0: not yet tested with a model
- **agent-workflow-graphs** 2.2.0: not yet tested with a model
- **agile-work-hierarchy** 2.0.0: not yet tested with a model
- **bicep-changes** 1.1.0: not yet tested with a model
- **brand-reputation** 1.0.0: not yet tested with a model
- **bug-report** 1.1.0: not yet tested with a model
- **ci-failure-triage** 1.5.0: not yet tested with a model
- **commit-workflow** 1.5.0: not yet tested with a model
- **competitive-intelligence** 1.0.0: not yet tested with a model
- **content-creation** 1.0.0: not yet tested with a model
- **create-verification-skill** 3.3.0: not yet tested with a model
- **customer-demo** 1.0.0: not yet tested with a model
- **dark-code-audit** 1.1.0: not yet tested with a model
- **dealing-with-ambiguity** 1.2.0: not yet tested with a model
- **decision-trail** 3.2.0: not yet tested with a model
- **deep-learning** 2.2.0: not yet tested with a model
- **design-docs** 2.3.0: not yet tested with a model
- **deslop** 2.4.0: not yet tested with a model
- **domain-modeling** 2.3.0: not yet tested with a model
- **email-templates** 2.0.0: not yet tested with a model
- **enterprise-agent-architecture** 1.3.0: not yet tested with a model
- **evaluate-skill** 1.2.0: not yet tested with a model
- **event-prep** 1.0.0: not yet tested with a model
- **evidence-grounded-investigation** 1.1.0: not yet tested with a model
- **git-commit-discipline** 1.1.0: not yet tested with a model
- **gpui-desktop-ui** 2.1.0: not yet tested with a model
- **grill-with-docs** 1.4.0: not yet tested with a model
- **how-it-works** 2.4.0: not yet tested with a model
- **judge-prompt-writer** 1.2.0: not yet tested with a model
- **keyword-generator** 1.0.0: not yet tested with a model
- **kubernetes-access-review** 1.0.0: not yet tested with a model
- **kubernetes-autoscaling-review** 1.0.0: not yet tested with a model
- **maintain-verification-skill** 3.3.0: not yet tested with a model
- **market-map** 1.0.0: not yet tested with a model
- **math-in-markdown** 3.1.0: not yet tested with a model
- **negative-space-programming** 1.2.0: not yet tested with a model
- **observability-design-review** 1.0.0: not yet tested with a model
- **orchestrate** 2.5.0: not yet tested with a model
- **performance-review** 1.0.0: not yet tested with a model
- **personas** 1.2.0: not yet tested with a model
- **pretty-but-wrong-detector** 1.1.0: not yet tested with a model
- **principle-attack-the-premise** 2.3.0: not yet tested with a model
- **principle-build-the-tool** 3.1.0: not yet tested with a model
- **principle-converge-on-the-target** 3.1.0: not yet tested with a model
- **principle-encode-lessons-in-structure** 2.3.0: not yet tested with a model
- **principle-exhaust-the-design-space** 2.4.0: not yet tested with a model
- **principle-explain-the-number** 2.4.0: not yet tested with a model
- **principle-fix-root-causes** 2.3.0: not yet tested with a model
- **principle-get-data-structures-right** 3.1.0: not yet tested with a model
- **principle-guard-the-context-window** 2.4.0: not yet tested with a model
- **principle-make-illegal-states-unrepresentable** 3.1.0: not yet tested with a model
- **principle-make-operations-idempotent** 2.3.0: not yet tested with a model
- **principle-make-the-smallest-change** 3.1.0: not yet tested with a model
- **principle-migrate-callers-then-delete-legacy-apis** 2.3.0: not yet tested with a model
- **principle-minimize-reader-load** 2.3.0: not yet tested with a model
- **principle-model-the-domain** 2.3.0: not yet tested with a model
- **principle-never-block-on-the-human** 2.4.0: not yet tested with a model
- **principle-prove-it-works** 2.4.0: not yet tested with a model
- **principle-put-user-experience-first** 3.1.0: not yet tested with a model
- **principle-redesign-from-first-principles** 2.4.0: not yet tested with a model
- **principle-separate-before-serializing-shared-state** 2.3.0: not yet tested with a model
- **principle-sequence-verifiable-units** 2.4.0: not yet tested with a model
- **principle-subtract-before-you-add** 2.3.0: not yet tested with a model
- **principle-test-behavior-not-implementation** 2.3.0: not yet tested with a model
- **principle-validate-at-boundaries** 3.1.0: not yet tested with a model
- **project-learning** 1.1.0: not yet tested with a model
- **prototype** 2.4.0: not yet tested with a model
- **pull-request** 1.1.0: not yet tested with a model
- **rag-pipeline-review** 1.0.0: not yet tested with a model
- **rapid-onboarding** 1.4.0: not yet tested with a model
- **recon** 3.1.0: not yet tested with a model
- **recursive-review** 1.2.0: not yet tested with a model
- **reliability-design-review** 1.2.0: not yet tested with a model
- **retro** 2.3.0: not yet tested with a model
- **status-updates** 2.1.0: not yet tested with a model
- **store-performance-review** 1.0.0: not yet tested with a model
- **technical-program-management** 1.2.0: not yet tested with a model
- **terraform-changes** 1.2.0: not yet tested with a model
- **terraform-import-resources** 1.0.0: not yet tested with a model
- **terraform-state-layout-review** 1.0.0: not yet tested with a model
- **verify-branch-ci** 1.2.0: not yet tested with a model
- **voice-profile** 1.2.0: not yet tested with a model
- **web-accessibility-rules** 3.1.0: not yet tested with a model
- **web-ai-discoverability** 2.1.0: not yet tested with a model
- **web-audit** 2.3.0: not yet tested with a model
- **web-brand-tokens** 2.1.0: not yet tested with a model
- **web-dashboard-rules** 3.1.0: not yet tested with a model
- **web-design-playbooks** 3.1.0: not yet tested with a model
- **web-marketing-pages** 2.1.0: not yet tested with a model
- **web-performance** 2.1.0: not yet tested with a model
- **web-ui-lint** 2.1.0: not yet tested with a model
- **web-ui-patterns** 2.1.0: not yet tested with a model
- **web-visual-polish** 2.2.0: not yet tested with a model
- **wiki-synthesis** 1.1.0: not yet tested with a model
- **work-shape-triage** 1.1.0: not yet tested with a model
- **workflow-audit** 1.1.0: not yet tested with a model
- **workplace-evidence** 1.2.0: not yet tested with a model

## Version history

Newest first. Each entry states the expected behavior of that version; see [versioning](VERSIONING.md).

### a2ui-catalog-builder

- **2.3.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **2.2.0** (2026-12-04, minor): Adds a Prerequisites section (the inputs, tools and access the skill needs) and a Troubleshooting table of symptoms, causes and solutions. Both restate what the skill already said in its steps, limits and failure rules. Trigger, steps and outputs are unchanged.
- **2.1.0** (2026-12-04, minor): Adds an Instructions section that says in what order to use the four numbered sections and what to check at the end, and an Examples section with one worked request and result. The directives themselves are unchanged.
- **2.0.0** (2026-11-30, major): States that the directives govern the product's runtime agents, not a coding agent writing the application's source. The undo buffer now applies only to actions that can be undone; an action that cannot, such as moving money or starting a deployment, keeps an explicit approval step. Existing users: an irreversible action card needs that approval step. Names enterprise-agent-architecture, now listed as related, for approval rules.
- **1.0.0** (2026-11-29, initial): When generative UI is designed, has agents emit declarative JSON that names pre-registered client components from a versioned catalog, never raw HTML, JSX or script; binds live data on the client; expands compact server-side macros into the full tree; and renders inline action cards with keyboard-accessible approval and an undo buffer.

### account-outreach

- **1.0.0** (2026-12-07, initial): Drafts a multichannel outreach sequence with evidence-based personalization, distinct follow-up purposes, and an appropriate next step.

### account-profiles

- **1.0.0** (2026-12-07, initial): Produces a single-account brief that disambiguates the company, attributes dated facts, and keeps optional relationship evidence within its permitted audience.

### adversarial-review

- **3.2.0** (2026-12-15, minor): For a diff that comes with an explanation, the review records a first verdict from the diff and the code before it reads the pull request description or a fixer's rationale, then marks each premise of that explanation confirmed, contradicted or unverified in the code. It reports as findings the checks the change itself weakens: added skips and expected-failure marks, silenced type errors, loosened tolerances, assertions that cannot fail and edits to the tests that grade the change. It still only reads and reports. The four steps, scope, grill-with-docs rule and output are unchanged.
- **3.1.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **3.0.0** (2026-12-04, major): Renamed from interrogate to adversarial-review. Existing users install adversarial-review and remove the interrogate folder; the installer still accepts the old name and prints the new one. The description, steps and outputs are unchanged.
- **2.4.0** (2026-12-04, minor): Names personas as an optional companion for a design document: its reviewer personas run as a separate pass, with findings kept apart from this skill's rubric findings, and they do not replace the correctness, design and maintainability passes. Installed alone, nothing changes.
- **2.3.0** (2026-12-04, minor): Adds a Prerequisites section (the inputs, tools and access the skill needs) and a Troubleshooting table of symptoms, causes and solutions. Both restate what the skill already said in its steps, limits and failure rules. Trigger, steps and outputs are unchanged.
- **2.2.0** (2026-12-04, minor): The Workflow section is now headed Instructions, with the same steps, and an Examples section with one worked request and result is added. Trigger, scope and outputs are unchanged.
- **2.1.0** (2026-11-30, minor): Adds a Contradictions section: with grill-with-docs installed, this skill is for reviewing an existing design or diff without the user, and grill-with-docs is for open decisions the user wants to be questioned on. The review workflow is unchanged.
- **2.0.0** (2026-11-24, major): The shared references/local-execution-contract.md is removed. The limits that govern this skill are now a short list under Scope in SKILL.md: selected task only, local files only, no installs, commits, pushes or publishing on its own initiative, ask before destructive steps, bounded retries, and no claims it did not observe. Existing users: nothing else needs reading at task start. The contract's commit rules now belong to the commit-workflow skill. The workflow is unchanged.
- **1.0.0** (2026-11-24, initial): Task-scoped and local-only. Adversarially review a local design or diff with explicit criteria; independent model review is optional and must be real.

### agent-workflow-graphs

- **2.2.0** (2026-12-15, minor): A design now states, on every agent-to-agent edge, whether control transfers or the caller resumes with the result, and what that mode must specify. A review also reports an edge that leaves the mode open, and a node that passes its own completion check while its successor fails on what it handed over; that mismatch is fixed at the edge and confirmed on the same inputs. The ten earlier rules, the description and the design deliverable are unchanged.
- **2.1.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **2.0.0** (2026-12-04, major): Renamed from graph-engineering to agent-workflow-graphs. Existing users install agent-workflow-graphs and remove the graph-engineering folder; the installer still accepts the old name and prints the new one. The description, steps and outputs are unchanged.
- **1.0.1** (2026-12-04, patch): The 'Choose the scope' section is now headed 'Usage: choose the scope'. Its content and everything else are unchanged.
- **1.0.0** (2026-11-24, initial): Turns agent workflows into explicit execution graphs (node contracts, routers, gates, bounded loops, checkpoints) or reviews existing ones, leading with ranked findings. Recommends a plain script when a graph is not needed and stays framework-neutral unless one is chosen.

### agile-work-hierarchy

- **2.0.0** (2026-12-06, major): No longer sets or changes a work item's size, estimate or impact rating. A Bug records who or what is affected and leaves the impact rating to a person, so a user who relied on the skill to rate impact or size must now set them. Existing values are kept. Adds the 'Left to a person' section: no changelog or comment on a pull request, and emails and Teams chat messages as drafts only.
- **1.2.1** (2026-12-04, patch): Names agent-workflow-graphs (formerly graph-engineering) and recon (formerly wayfinder) by their new names. Behavior is unchanged.
- **1.2.0** (2026-12-04, minor): Adds a Usage section that gives the order in which to use the existing sections. No rule, script, plan format or output changed.
- **1.1.0** (2026-11-30, minor): Adds a Contradictions section: with wayfinder installed, its decision tickets are planning records that stay outside this hierarchy, and a Wayfinder task ticket is not a Task. Names the graph-engineering skill as the source of its node, edge and gate vocabulary, now listed as related. Hierarchy rules, adapters and the validator are unchanged.
- **1.0.0** (2026-11-24, initial): Plans, reviews, or reconciles Agile work as an Epic or Milestone → Feature → User Story → Task hierarchy with independent Bugs and separate dependency edges. Drafts by default and changes a tracker only with authorization; the bundled validator checks plan structure (exit 0 valid, 1 violations, 2 usage error).

### bicep-changes

- **1.1.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **1.0.0** (2026-12-05, initial): Prepare or review Azure Bicep changes, build and lint modules, and interpret a what-if result at the intended deployment scope.

### brand-reputation

- **1.0.0** (2026-12-07, initial): Summarizes reputation using deduplicated, time-bounded evidence and distinguishes recurring themes, allegations, and coverage gaps.

### bug-report

- **1.1.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **1.0.1** (2026-12-04, patch): The Workflow section is now headed Instructions. The steps and everything else are unchanged.
- **1.0.0** (2026-11-24, initial): Writes a bug report from what was observed, using the repository's own issue template when it has one and the bundled one otherwise: a summary of the bug, numbered steps to reproduce it, the expected behavior and why, the environment with versions read from the system, screenshots, and additional notes. Writes "unknown" where a fact is missing instead of inventing it, takes secrets out of logs, says when something is a feature request, and sends a security weakness to private reporting. Files a report only when asked.

### ci-failure-triage

- **1.5.0** (2026-12-15, minor): States where a failure originates (the CI runtime, the change or the target environment) at the start of likelyCause when the evidence establishes it, and suggests a rerun only where that origin makes one reasonable. Reports a failure hidden by a tolerated step in a green job, reduces a long log by a stated rule, and returns unknown with confidence 0 when the log belongs to another run. A new reference separates the Azure DevOps states in which a run has not started. The seven-field schema, both scripts and the key format are unchanged.
- **1.4.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **1.3.0** (2026-12-05, minor): Locates failed-job evidence and diagnoses queue issues across GitHub Actions, GitLab CI/CD and Azure DevOps Pipelines. Optional provider and queue inputs distinguish incidents while preserving legacy log-only reports.
- **1.2.0** (2026-12-05, minor): Produces a deterministic seven-field CI report from local logs with stable keys, conservative handling of conflicting signals, and a manual-inspection fallback.
- **1.1.0** (2026-12-05, minor): Adds bounded head and tail signal extraction from a local log file, with fixed diagnostic classes and byte offsets so message contents stay local.
- **1.0.0** (2026-12-05, initial): Classifies sanitized CI evidence into a seven-field JSON diagnosis with a stable repository/job/error-class key and a manual fallback for inconclusive inputs.

### commit-workflow

- **1.5.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **1.4.0** (2026-12-05, minor): Names git-commit-discipline under Contradictions: when both are installed, this skill's rule holds (a commit needs the requester's go-ahead and confirmed identity, and its message lines), while the other skill's staging, splitting, default-branch and guard rules still apply. Steps and rules are unchanged.
- **1.3.1** (2026-12-04, patch): Names principle-converge-on-the-target (formerly principle-outcome-oriented-execution) by its new name. Behavior is unchanged.
- **1.3.0** (2026-12-04, minor): Adds a Prerequisites section (the inputs, tools and access the skill needs) and a Troubleshooting table of symptoms, causes and solutions. Both restate what the skill already said in its steps, limits and failure rules. Trigger, steps and outputs are unchanged.
- **1.2.0** (2026-12-04, minor): The Workflow section is now headed Instructions, with the same steps, and an Examples section with one worked request and result is added. Trigger, scope and outputs are unchanged.
- **1.1.0** (2026-11-30, minor): Adds a Contradictions section: a commit still needs its authority when principle-never-block-on-the-human is installed; no failing-test-only commit when principle-sequence-verifiable-units is installed; planned breakage from principle-outcome-oriented-execution stays in the working tree until the checks pass. Names agile-work-hierarchy as this library's work-tracking skill. The commit rules are unchanged.
- **1.0.0** (2026-11-24, initial): Prepares small, tested commits one slice at a time: a structured message with Why and the checks that actually passed, the identity the requester confirmed for both author and committer, and no co-author trailer or agent credit. Checks run on the exact staged tree before the commit and again on the commit itself. It grants no authority to commit, push or rewrite history, and it stops and asks when a repository convention conflicts with its rules.

### competitive-intelligence

- **1.0.0** (2026-12-07, initial): Produces a dated competitive baseline and evidence-linked change report, with repeatable monitoring when requested and supported.

### content-creation

- **1.0.0** (2026-12-07, initial): Drafts channel-specific external marketing copy with substantiated claims, a clear audience action and reviewable evidence gaps.

### create-verification-skill

- **3.3.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **3.2.0** (2026-12-04, minor): Adds a Prerequisites section (the inputs, tools and access the skill needs) and a Troubleshooting table of symptoms, causes and solutions. Both restate what the skill already said in its steps, limits and failure rules. Trigger, steps and outputs are unchanged.
- **3.1.0** (2026-12-04, minor): The Workflow section is now headed Instructions, with the same steps, and an Examples section with one worked request and result is added. Trigger, scope and outputs are unchanged.
- **3.0.0** (2026-11-24, major): The shared references/local-execution-contract.md is removed. The limits that govern this skill are now a short list under Scope in SKILL.md: selected task only, local files only, no installs, commits, pushes or publishing on its own initiative, ask before destructive steps, bounded retries, and no claims it did not observe. Existing users: nothing else needs reading at task start. The contract's commit rules now belong to the commit-workflow skill. The workflow is unchanged.
- **2.0.0** (2026-11-24, major): No longer carries a copy of maintain-verification-skill under references/upstream/related/; it names that skill as an optional follow-up for upkeep. Existing users who read the bundled copy should install maintain-verification-skill. control-ui and control-cli stay bundled, and generating and proving a verification skill is unchanged.
- **1.0.1** (2026-11-24, patch): Behavior unchanged. SOURCE.md now records the SHA-256 of each upstream file whose link targets were adjusted at import, so the bundled copy can be verified.
- **1.0.0** (2026-11-24, initial): Task-scoped and local-only. Generate and execute a project-local verification skill for a local app; not remote deployment or installation.

### customer-demo

- **1.0.0** (2026-12-07, initial): Produces a customer-specific demo script with timed scenes, supported capability claims, audience questions, and explicit contingencies.

### dark-code-audit

- **1.1.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **1.0.0** (2026-12-05, initial): Ranks code paths by separate blast-radius and obscurity evidence, marks coverage gaps and recommends a read-only audit handoff.

### dealing-with-ambiguity

- **1.2.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **1.1.1** (2026-12-04, patch): Names recon (formerly wayfinder) by its new name. Behavior is unchanged.
- **1.1.0** (2026-12-04, minor): Adds a Prerequisites section (the inputs, tools and access the skill needs) and a Troubleshooting table of symptoms, causes and solutions. Both restate what the skill already said in its steps, limits and failure rules. Trigger, steps and outputs are unchanged.
- **1.0.0** (2026-12-04, initial): On a vague request, lists the questions, answers what the code, documents and conversation answer, and returns three lists: known, found with sources, and still open. Asks the user only the remaining questions, batched and ranked. Proposes a problem statement with a measurable success criterion. Waits for a yes before expensive or hard-to-reverse work; otherwise states its assumptions, takes the interpretation cheapest to reverse and proceeds.

### decision-trail

- **3.2.0** (2026-12-15, minor): Adds step 6. After a new session, a handover to another agent or a compacted context, a row is read as a pointer: the evidence it names is reopened before an action that depends on it, and the re-check is appended as its own row naming the ts of the row checked and whether the claim holds, no longer holds, or the evidence was not found. A row that no longer holds is superseded. Only rows the next action depends on are re-checked. Steps 1 to 5, the scope limits, the outputs and the preserved upstream original are unchanged.
- **3.1.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **3.0.0** (2026-12-04, major): Renamed from show-me-your-work to decision-trail. Existing users install decision-trail and remove the show-me-your-work folder; the installer still accepts the old name and prints the new one. The description, steps and outputs are unchanged.
- **2.3.0** (2026-12-04, minor): Adds a Prerequisites section (the inputs, tools and access the skill needs) and a Troubleshooting table of symptoms, causes and solutions. Both restate what the skill already said in its steps, limits and failure rules. Trigger, steps and outputs are unchanged.
- **2.2.0** (2026-12-04, minor): The Workflow section is now headed Instructions, with the same steps, and an Examples section with one worked request and result is added. Trigger, scope and outputs are unchanged.
- **2.1.0** (2026-11-30, minor): Names agile-work-hierarchy as this library's work-tracking skill, now listed as related, where the text used to name a work-tracking skill that is not in this library, and refers to recorded completion evidence in plain words. The decision trail is unchanged.
- **2.0.0** (2026-11-24, major): The shared references/local-execution-contract.md is removed. The limits that govern this skill are now a short list under Scope in SKILL.md: selected task only, local files only, no installs, commits, pushes or publishing on its own initiative, ask before destructive steps, bounded retries, and no claims it did not observe. Existing users: nothing else needs reading at task start. The contract's commit rules now belong to the commit-workflow skill, used when installed. The workflow is unchanged.
- **1.0.0** (2026-11-24, initial): Task-scoped and local-only. Maintain one local append-only evidence-linked decision trail for a selected long task; no transcript crawling or fabricated cross-model review.

### deep-learning

- **2.2.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **2.1.0** (2026-12-05, minor): Can resume a learning guide in a consumer-selected project, repo or personal memory file, preserving existing entries and checking their sources.
- **2.0.0** (2026-12-05, major): Renamed from understand-anything to deep-learning; the installer still accepts the old name and prints the new one. It now also reads the wiki and Figma design graphs the plugin writes, and labels what a model inferred or what could not be checked against a source. A new diagram mode runs the bundled graph_diagram.py to draw the layers, the tour or a change's direct links as a draw.io file beside the graph, or as Mermaid on request. Questions about a codebase graph are answered as before.
- **1.3.0** (2026-12-04, minor): Adds a Prerequisites section (the inputs, tools and access the skill needs) and a Troubleshooting table of symptoms, causes and solutions. Both restate what the skill already said in its steps, limits and failure rules. Trigger, steps and outputs are unchanged.
- **1.2.0** (2026-12-04, minor): When rapid-onboarding is installed and the user is ramping up on the project, the graph's layers, tour and key files are offered as that skill's source material for facts, pointers, processes and a concept map. Without that skill nothing changes. The Workflow section is now headed Instructions, with the same steps. The modes, the freshness check and the rule to read the source before stating a fact are unchanged.
- **1.1.0** (2026-11-30, minor): With no graph, the skill now offers a source-based answer first and mentions the plugin as an option. It runs a plugin command only for a request the user made, after saying what the command does and waiting for their go-ahead. The description also names the older .understand-anything/ folder. Reading an existing graph is unchanged.
- **1.0.0** (2026-11-30, initial): Reads an existing Understand-Anything knowledge graph (.ua/knowledge-graph.json) to answer codebase questions, explain a file or function, assess what a change affects, or write an onboarding guide. Checks the graph against the working tree first and warns when it is stale. Does not build the graph, run the dashboard or install the plugin: it hands those requests to the installed plugin or reports the gap. Writes the diff overlay or a saved guide only when asked.

### design-docs

- **2.3.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **2.2.0** (2026-12-05, minor): Adds an optional Python checker that flags duplicate IDs, malformed EARS statements, and missing or unmatched acceptance criteria in the documented tables.
- **2.1.0** (2026-12-05, minor): Adds an optional EARS product specification with stable requirement IDs, observable acceptance criteria and a worked handoff to the technical design.
- **2.0.0** (2026-12-04, major): Renamed from design-reviews to design-docs. Existing users install design-docs and remove the design-reviews folder; the installer still accepts the old name and prints the new one. The description, steps and outputs are unchanged.
- **1.1.0** (2026-12-04, minor): Adds a Prerequisites section (the inputs, tools and access the skill needs) and a Troubleshooting table of symptoms, causes and solutions. Both restate what the skill already said in its steps, limits and failure rules. Trigger, steps and outputs are unchanged.
- **1.0.0** (2026-12-04, initial): Drafts an architecture or product design review from the matching template, with evidence taken from the user's material, non-goals, two or three alternatives, and missing facts as numbered open questions with owners. Leaves the decision log empty until something is decided. When reviewing a doc, reports gaps in problem clarity, non-goals, alternatives and decision log before the design, and does not edit the doc unless asked.

### deslop

- **2.4.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **2.3.0** (2026-12-04, minor): Adds a Prerequisites section (the inputs, tools and access the skill needs) and a Troubleshooting table of symptoms, causes and solutions. Both restate what the skill already said in its steps, limits and failure rules. Trigger, steps and outputs are unchanged.
- **2.2.0** (2026-12-04, minor): The Workflow section is now headed Instructions, with the same steps, and an Examples section with one worked request and result is added. Step 4 now says to run the local checks again where it said rerun. Trigger, scope and outputs are unchanged.
- **2.1.0** (2026-11-30, minor): Adds a Contradictions section: with negative-space-programming installed, a fail-fast assertion that states an internal invariant is not removed as a redundant guard. Guards that substitute a default, skip work or repeat a boundary check are still removed. Scope and workflow are unchanged.
- **2.0.0** (2026-11-24, major): The shared references/local-execution-contract.md is removed. The limits that govern this skill are now a short list under Scope in SKILL.md: selected task only, local files only, no installs, commits, pushes or publishing on its own initiative, ask before destructive steps, bounded retries, and no claims it did not observe. Existing users: nothing else needs reading at task start. The contract's commit rules now belong to the commit-workflow skill, used when installed. The workflow is unchanged.
- **1.0.0** (2026-11-24, initial): Task-scoped and local-only. Review an authorized local change for unnecessary generated code and redundant guards without weakening trust boundaries.

### domain-modeling

- **2.3.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **2.2.0** (2026-12-04, minor): Adds a Prerequisites section (the inputs, tools and access the skill needs) and a Troubleshooting table of symptoms, causes and solutions. Both restate what the skill already said in its steps, limits and failure rules. Trigger, steps and outputs are unchanged.
- **2.1.0** (2026-12-04, minor): The Workflow section is now headed Instructions, with the same steps, and an Examples section with one worked request and result is added. Trigger, scope and outputs are unchanged.
- **2.0.0** (2026-11-24, major): The shared references/local-execution-contract.md is removed. The limits that govern this skill are now a short list under Scope in SKILL.md: selected task only, local files only, no installs, commits, pushes or publishing on its own initiative, ask before destructive steps, bounded retries, and no claims it did not observe. Existing users: nothing else needs reading at task start. The contract's commit rules now belong to the commit-workflow skill. The workflow is unchanged.
- **1.0.0** (2026-11-24, initial): Task-scoped and local-only. Build and sharpen a project's domain model. Use when discussing codebase terminology, writing or editing a GLOSSARY.md, or recording or editing an ADR. To stress-test a plan through an interview, use grill-with-docs.

### email-templates

- **2.0.0** (2026-12-06, major): Never sends. The exception that let it send a draft on explicit request is removed, so a user who had it send must now send the draft. Adds the 'Left to a person' section: no changelog or comment on a pull request, emails and Teams chat messages as drafts only, and no setting or changing a work item's size or impact. Wiki documentation and comments in code stay allowed.
- **1.1.0** (2026-12-04, minor): Adds a Prerequisites section (the inputs, tools and access the skill needs) and a Troubleshooting table of symptoms, causes and solutions. Both restate what the skill already said in its steps, limits and failure rules. Trigger, steps and outputs are unchanged.
- **1.0.0** (2026-12-04, initial): Picks one of five templates by intent: bad news early, status ping, ask, blameless escalation or meeting follow-up. Fills it only from facts the user gave or pointed to and lists the rest as placeholders. Applies the user's voice profile through voice-profile, or says none was applied. Shows the draft and does not send it unless the user explicitly asks.

### enterprise-agent-architecture

- **1.3.0** (2026-12-15, minor): Reports how each claim was checked (executed, span-matched, reviewed or model-inferred) apart from its T0 to T5 tier, and never calls model-inferred material verified. Routes retrieval by question shape and logs the route. Records, per indexed source, index refresh, the embedding-model change plan and inherited sensitivity. Requires a stop-and-revoke procedure with a stated time to stop, and model ID, agent version and skills revision in the audit record. Names rag-pipeline-review for pipeline reviews. Planes, pillars, tiers, risk tiers and the 30 questions are unchanged.
- **1.2.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **1.1.0** (2026-12-05, minor): Can apply the two-plane blueprint to specialist role contracts, preserving their output schemas and distinguishing observed state, normative policy and authorization. Includes a framework comparison and regression cases for evidence, approval and audit.
- **1.0.1** (2026-12-04, patch): The 'How to work' section is now headed Instructions, and 'Example use and acceptance' is now 'Examples and acceptance'. The content of both is unchanged.
- **1.0.0** (2026-11-24, initial): Guides design and review of governed enterprise AI agents through the eight pillars, source authority tiers, hybrid retrieval and risk-tiered governance. Produces design documents or ranked reviews that separate proposed controls from implemented ones, and checks framework claims against current documentation.

### evaluate-skill

- **1.2.0** (2026-12-15, minor): Adds an evidence floor that a run must meet before any verdict on a skill: a noise run with two identical arms, at least four attempts per case with the spread reported, counterbalanced arm order, one verdict per host model, nothing-delivered counted apart from wrong, infrastructure failures set aside and reported, cost per solved task, and a revision accepted only when its gain holds on revision and held-out cases. Below the floor it gives no verdict and states what the result can and cannot support. Static checks and the matched comparison are unchanged.
- **1.1.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **1.0.0** (2026-12-05, initial): Assess when an agent skill is selected and whether it improves task outcomes using matched baseline and candidate runs.

### event-prep

- **1.0.0** (2026-12-07, initial): Produces a consistent event brief, RSVP specification and invitation drafts, with verified calendar or publishing results when requested and supported.

### evidence-grounded-investigation

- **1.1.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **1.0.0** (2026-12-05, initial): Returns a provenance-graded claim ledger, draft corrections, prior-art reuse decisions and evidenced blocking relationships while preserving scope and access gaps.

### git-commit-discipline

- **1.1.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **1.0.0** (2026-12-05, initial): Commits local work as small single-purpose commits: stages files by path, uses the user's git identity with no agent author or AI co-author line, splits formatting, dependency, refactor and behavior changes, matches the repository's commit convention, stays off the default branch, and runs the bundled guard on the staged changes. Commits without asking and never pushes without the user's approval. With commit-workflow installed, that skill decides whether a commit may be made.

### gpui-desktop-ui

- **2.1.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **2.0.0** (2026-12-04, major): Renamed from gpui to gpui-desktop-ui. Existing users install gpui-desktop-ui and remove the gpui folder; the installer still accepts the old name and prints the new one. The description, steps and outputs are unchanged.
- **1.1.1** (2026-12-04, patch): The Workflow section is now headed Instructions and Example is now Examples. The references name each other by file name instead of linking, so each one is a single link from SKILL.md. No guidance changed.
- **1.1.0** (2026-11-30, minor): Says the skill covers GPUI's mechanics and points to impeccable, now listed as related, for visual design decisions. Adds a Contradictions section: with a11y-semantic-audit installed, its HTML and ARIA rules do not apply to GPUI code, and only the rules that do not depend on HTML carry over. The GPUI workflow and references are unchanged.
- **1.0.0** (2026-11-30, initial): Finds which GPUI a Rust project builds against (published 0.2.2, a Zed git revision, or a fork) before writing code, then sets up, extends or reviews the app with that version's API: entities and views that call cx.notify, elements styled from div(), actions with key contexts and focus, and tasks that are stored or detached. Diagnoses common compile errors and runtime symptoms from its troubleshooting tables. Does not install toolchains or packages unasked, and reports what was built or run versus only read.

### grill-with-docs

- **1.4.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **1.3.1** (2026-12-04, patch): Names adversarial-review (formerly interrogate) and recon (formerly wayfinder) by their new names. Behavior is unchanged.
- **1.3.0** (2026-12-04, minor): Names dealing-with-ambiguity as an optional companion: on a request that is still vague, its question triage runs before the first round, and only the questions the material cannot answer go to the interview. Without it, the interview starts from the available evidence as before. The interview method, glossary format and decision-record rules are unchanged.
- **1.2.0** (2026-12-04, minor): Adds a four-step Usage section that orders the existing sections, and the Example heading is now Examples. The interview method, the glossary and ADR formats and the outputs are unchanged.
- **1.1.0** (2026-11-30, minor): Adds a Contradictions section: principle-never-block-on-the-human does not apply to the interview, and interrogate is the skill for reviewing an existing design or diff without the user. Names the wayfinder skill for multi-session planning, now listed as related. The interview method, glossary and ADR formats are unchanged.
- **1.0.0** (2026-11-24, initial): Interviews the user in dependency-aware rounds with recommendations to settle a plan or design in one session, maintaining a domain glossary and qualifying ADRs. Points multi-session planning to Wayfinder and does not treat the interview as authorization to implement.

### how-it-works

- **2.4.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **2.3.1** (2026-12-05, patch): The optional companion it names is now called deep-learning (formerly understand-anything). Behavior is unchanged: when that skill is installed and the project has a knowledge graph, the graph is used to find the code to read, and the explanation still comes from the source.
- **2.3.0** (2026-12-04, minor): Names understand-anything as an optional companion: when it is installed and the project has its knowledge graph, the graph is used to find the files, layers and callers of the target, and the code is then read as before. The explanation still comes from the source. Installed alone, nothing changes.
- **2.2.0** (2026-12-04, minor): Adds a Prerequisites section (the inputs, tools and access the skill needs) and a Troubleshooting table of symptoms, causes and solutions. Both restate what the skill already said in its steps, limits and failure rules. Trigger, steps and outputs are unchanged.
- **2.1.0** (2026-12-04, minor): The Workflow section is now headed Instructions, with the same steps, and an Examples section with one worked request and result is added. Step 2 now says to use the templates it tells the agent to read. Trigger, scope and outputs are unchanged.
- **2.0.1** (2026-11-30, patch): The description no longer points to a why skill, which is not in this library. It now says the skill explains behavior from the source code and is not for the history of why the code was written that way. Behavior is unchanged.
- **2.0.0** (2026-11-24, major): The shared references/local-execution-contract.md is removed. The limits that govern this skill are now a short list under Scope in SKILL.md: selected task only, local files only, no installs, commits, pushes or publishing on its own initiative, ask before destructive steps, bounded retries, and no claims it did not observe. Existing users: nothing else needs reading at task start. The contract's commit rules now belong to the commit-workflow skill. The workflow is unchanged.
- **1.0.0** (2026-11-24, initial): Task-scoped and local-only. Explain local subsystem behavior, ownership and runtime flow; use why for historical motivation.

### judge-prompt-writer

- **1.2.0** (2026-12-15, minor): The judge specification now grades the artifact and tool trace, not the candidate's own account, and calibration reports verdicts with and without the candidate's rationale shown. The insufficient-evidence verdict is a checkable statement. Embedding similarity is not a criterion for knowledge tasks. The specification records the judging model, counts an unparseable reply as no verdict and, for a guardrail, records the threshold, the fallback and the behavior on an unparseable verdict. Criteria, anchors, output fields and human calibration are unchanged.
- **1.1.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **1.0.0** (2026-12-05, initial): Produces a reusable judge prompt with score anchors, examples, an output contract and calibration status.

### keyword-generator

- **1.0.0** (2026-12-07, initial): Turns buyer intent and available planner data into prioritized ad groups, landing-page targets, and reviewed exclusions.

### kubernetes-access-review

- **1.0.0** (2026-12-15, initial): Reviews supplied RBAC objects, API-server authentication settings and an optional audit-log sample. Returns findings ranked by blast radius, each with subject, binding, grant, escalation path, evidence status, smallest fix and a read-only kubectl check, then lists what had no finding and what was not assessed. Works from manifests when there is no cluster access. Changes nothing in the cluster and gives only get, describe, auth can-i and auth whoami commands.

### kubernetes-autoscaling-review

- **1.0.0** (2026-12-15, initial): Reviews a workload's manifests, its horizontal, vertical, event-driven and node-level scalers, its disruption budget and its load shape. Returns one row per finding with object and field, value found, rule, consequence, proposed change and evidence status, then lists what had no finding, what cannot be judged without usage data and what was not supplied. Names reliability-design-review for service objectives. Works from manifests alone, changes nothing, and gives no usage-dependent number as a recommendation.

### maintain-verification-skill

- **3.3.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **3.2.0** (2026-12-04, minor): Adds a Prerequisites section (the inputs, tools and access the skill needs) and a Troubleshooting table of symptoms, causes and solutions. Both restate what the skill already said in its steps, limits and failure rules. Trigger, steps and outputs are unchanged.
- **3.1.0** (2026-12-04, minor): The Workflow section is now headed Instructions, with the same steps, and an Examples section with one worked request and result is added. Trigger, scope and outputs are unchanged.
- **3.0.0** (2026-11-24, major): The shared references/local-execution-contract.md is removed. The limits that govern this skill are now a short list under Scope in SKILL.md: selected task only, local files only, no installs, commits, pushes or publishing on its own initiative, ask before destructive steps, bounded retries, and no claims it did not observe. Existing users: nothing else needs reading at task start. The contract's commit rules now belong to the commit-workflow skill, used when installed. The workflow is unchanged.
- **2.0.0** (2026-11-24, major): Uses the create-verification-skill skill when the project does not have a verification skill yet, and no longer carries a copy of it under references/upstream/related/. Existing users: create-verification-skill must be installed too; the installer adds it and the upload ZIP includes it. The maintenance pass itself is unchanged.
- **1.0.0** (2026-11-24, initial): Task-scoped and local-only. Refresh an existing local verification skill and feature map against observed app behavior.

### market-map

- **1.0.0** (2026-12-07, initial): Builds a reproducible market map with explicit inclusion rules, deduplicated organizations, comparable segments, and dated evidence.

### math-in-markdown

- **3.1.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **3.0.0** (2026-12-04, major): Renamed from latex to math-in-markdown. Existing users install math-in-markdown and remove the latex folder; the installer still accepts the old name and prints the new one. The description, steps and outputs are unchanged.
- **2.2.0** (2026-12-04, minor): Adds a Prerequisites section (the inputs, tools and access the skill needs) and a Troubleshooting table of symptoms, causes and solutions. Both restate what the skill already said in its steps, limits and failure rules. Trigger, steps and outputs are unchanged.
- **2.1.0** (2026-12-04, minor): The Workflow section is now headed Instructions, with the same steps, and an Examples section with one worked request and result is added. Trigger, scope and outputs are unchanged.
- **2.0.0** (2026-11-24, major): No longer reads references/local-execution-contract.md, which is removed. The skill only formats math, and its own steps already cover what applied from that file. Existing users: nothing to change. The formatting rules and delimiters are unchanged.
- **1.0.0** (2026-11-24, initial): Task-scoped and local-only. Format mathematical expressions for the chosen Markdown/chat renderer while preserving formula semantics. Use for inline/display math and literal LaTeX examples; not full TeX documents, package compilation or a guarantee of every host's rendering support.

### negative-space-programming

- **1.2.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **1.1.2** (2026-12-04, patch): Names principle-make-illegal-states-unrepresentable (formerly principle-type-system-discipline), principle-validate-at-boundaries (formerly principle-boundary-discipline) by their new names. Behavior is unchanged.
- **1.1.1** (2026-12-04, patch): The Workflow section is now headed Instructions. The steps and everything else are unchanged.
- **1.1.0** (2026-11-30, minor): Adds a Contradictions section. With principle-type-system-discipline installed, fix the type first and assert only what types cannot express. With principle-boundary-discipline installed, keep input validation at the boundary and do not repeat it inside. With deslop installed, assertions that state an invariant are kept. Used alone, the workflow is unchanged.
- **1.0.0** (2026-11-24, initial): Identifies the invariant a code path relies on and enforces it with a throwing assertion placed before mutation or side effects, with a message naming the value and the expected condition. Keeps expected user and network errors in normal error handling, and never substitutes a silent default for a violated invariant.

### observability-design-review

- **1.0.0** (2026-12-15, initial): Reviews an instrumentation plan, alert rules, dashboards and telemetry pipeline settings. Returns findings labelled blocker, gap or question, then an indicator map with one row per indicator: layer, purpose (page, scale or diagnose), threshold kind and owner. Checks that pages point at user impact and an action, that each indicator has one purpose and one owner, that signals join and count correctly under sampling and aggregation, that cardinality, retention and pipeline health are stated, and that signals were seen to move. Reads and reports only.

### orchestrate

- **2.5.0** (2026-12-15, minor): A handoff names one routed skill from the skills the delegate has, or none. A delegate's report opens with found, not found or uncertain and is checked before it is joined or passed on; not found is never reported as proof of absence. On uncertain the coordinator re-delegates once with what was missing, then stops that workstream and reports it as unresolved. Work is split by piece of work, not by role, and the heaviest piece starts first when delegates run together. Scope, authorization limits and the description are unchanged.
- **2.4.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **2.3.1** (2026-12-04, patch): Names agent-workflow-graphs (formerly graph-engineering), decision-trail (formerly show-me-your-work) by their new names. Behavior is unchanged.
- **2.3.0** (2026-12-04, minor): Adds a Prerequisites section (the inputs, tools and access the skill needs) and a Troubleshooting table of symptoms, causes and solutions. Both restate what the skill already said in its steps, limits and failure rules. Trigger, steps and outputs are unchanged.
- **2.2.0** (2026-12-04, minor): The Workflow section is now headed Instructions, with the same steps, and an Examples section with one worked request and result is added. Trigger, scope and outputs are unchanged.
- **2.1.0** (2026-11-30, minor): Names agile-work-hierarchy as this library's work-tracking skill, now listed as related, where the text used to name a work-tracking skill that is not in this library. Coordination behavior is unchanged.
- **2.0.0** (2026-11-24, major): The shared references/local-execution-contract.md is removed. The limits that govern this skill are now a short list under Scope in SKILL.md: selected task only, local files only, no installs, commits, pushes or publishing on its own initiative, ask before destructive steps, bounded retries, and no claims it did not observe. Existing users: nothing else needs reading at task start. The contract's commit rules now belong to the commit-workflow skill, used when installed. The workflow is unchanged.
- **1.0.0** (2026-11-24, initial): Task-scoped and local-only. Coordinate bounded multi-repository or independent workstreams with explicit ownership, real dependencies, handoff contracts and result verification. Use for authorized fan-out or local coordination briefs; not automatic cloud sessions, PR publication, autonomous approvals or session deletion.

### performance-review

- **1.0.0** (2026-12-13, initial): Performs a read-only, evidence-grounded performance code review across algorithmic, I/O/DB, memory, concurrency, and web frontend bottlenecks, separating Confirmed profiler/benchmark evidence from Inferred static leads, vetting measurement claims via principle-explain-the-number, and leaving files, changelogs, and PR comments untouched.

### personas

- **1.2.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **1.1.1** (2026-12-04, patch): Names adversarial-review (formerly interrogate), design-docs (formerly design-reviews) by their new names. Behavior is unchanged.
- **1.1.0** (2026-12-04, minor): Adds a Prerequisites section (the inputs, tools and access the skill needs) and a Troubleshooting table of symptoms, causes and solutions. Both restate what the skill already said in its steps, limits and failure rules. Trigger, steps and outputs are unchanged.
- **1.0.0** (2026-12-04, initial): Writes a user persona from the template with a source cited for every claim, an anti-scope section and a date, and writes unsupported claims as open questions. Pre-reviews a design doc through the reviewer personas and reports findings by persona as question, what the doc says or omits, and fix, leaving out what the doc already answers. Says whether the passes were independent and does not edit the doc unless asked.

### pretty-but-wrong-detector

- **1.1.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **1.0.0** (2026-12-05, initial): Rechecks the claims and numbers of a supplied report or deck with the required claim-ledger procedure and returns consequence-ranked findings without editing it.

### principle-attack-the-premise

- **2.3.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **2.2.1** (2026-12-04, patch): Names principle-build-the-tool (formerly principle-build-the-lever), principle-make-the-smallest-change (formerly principle-laziness-protocol) by their new names. Behavior is unchanged.
- **2.2.0** (2026-12-04, minor): Adds a one-line Prerequisites section and a Troubleshooting table of the common ways the principle is misapplied, each with its correction taken from the principle's own rules. The rules, trigger and description are unchanged.
- **2.1.0** (2026-12-04, minor): Adds an Instructions heading above the principle's existing rules and an Examples section with one worked example. The rules, trigger and description are unchanged.
- **2.0.0** (2026-11-24, major): SKILL.md is now the principle itself, from upstream pstack. The toolkit hub, references/local-execution-contract.md and references/upstream/ are removed, so nothing else needs reading. Existing users: the contract's local-only limits no longer ship with this skill, so the host's and the user's own rules govern commits, pushes and other outward actions. Related principles are named, not bundled, and are optional. The trigger and description are unchanged.
- **1.0.0** (2026-11-24, initial): Applies one engineering principle to the current task only, not as a persistent mode. Trigger: Apply when two or more fixes that share one premise have failed the same gate. Take a census of which actors hold the imbalance before the next fix, then question the premise instead of writing another fix that assumes it.

### principle-build-the-tool

- **3.1.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **3.0.0** (2026-12-04, major): Renamed from principle-build-the-lever to principle-build-the-tool. Existing users install principle-build-the-tool and remove the principle-build-the-lever folder; the installer still accepts the old name and prints the new one. The title is now "Build the Tool (Build the Lever)". The description, steps and outputs are unchanged.
- **2.3.0** (2026-12-04, minor): Adds a one-line Prerequisites section and a Troubleshooting table of the common ways the principle is misapplied, each with its correction taken from the principle's own rules. The rules, trigger and description are unchanged.
- **2.2.0** (2026-12-04, minor): Adds an Instructions heading above the principle's existing rules and an Examples section with one worked example. The description now reads 'a skill that subagents follow' where it read 'a skill your subagents follow'. It triggers on the same requests, and the rules are unchanged.
- **2.1.0** (2026-11-30, minor): Adds a Contradictions paragraph: with principle-guard-the-context-window installed, build the lever before routing bulk to subagents, which are for work a script cannot handle and only where the user and the host allow them. Used alone, the principle is unchanged.
- **2.0.0** (2026-11-24, major): SKILL.md is now the principle itself, from upstream pstack. The toolkit hub, references/local-execution-contract.md and references/upstream/ are removed, so nothing else needs reading. Existing users: the contract's local-only limits no longer ship with this skill, so the host's and the user's own rules govern commits, pushes and other outward actions. Related principles are named, not bundled, and are optional. The trigger and description are unchanged.
- **1.0.0** (2026-11-24, initial): Applies one engineering principle to the current task only, not as a persistent mode. Trigger: Apply to any non-trivial work, not just bulk work: edits, migrations, analyses, checks. Build the tool that does it or proves it (codemod, script, generator, or a skill your subagents follow) instead of working by hand. The tool is the artifact a reviewer can rerun.

### principle-converge-on-the-target

- **3.1.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **3.0.0** (2026-12-04, major): Renamed from principle-outcome-oriented-execution to principle-converge-on-the-target. Existing users install principle-converge-on-the-target and remove the principle-outcome-oriented-execution folder; the installer still accepts the old name and prints the new one. The title is now "Converge on the Target (Outcome-Oriented Execution)". The description, steps and outputs are unchanged.
- **2.3.0** (2026-12-04, minor): Adds a one-line Prerequisites section and a Troubleshooting table of the common ways the principle is misapplied, each with its correction taken from the principle's own rules. The rules, trigger and description are unchanged.
- **2.2.0** (2026-12-04, minor): Adds an Instructions heading above the principle's existing rules and an Examples section with one worked example. The rules, trigger and description are unchanged.
- **2.1.0** (2026-11-30, minor): Adds a Contradictions paragraph: with principle-sequence-verifiable-units installed, planned breakage applies only inside a migration phase declared with its verification boundary; with commit-workflow installed, the breakage stays in the working tree and commits happen at that boundary. Used alone, the principle is unchanged.
- **2.0.0** (2026-11-24, major): SKILL.md is now the principle itself, from upstream pstack. The toolkit hub, references/local-execution-contract.md and references/upstream/ are removed, so nothing else needs reading. Existing users: the contract's local-only limits no longer ship with this skill, so the host's and the user's own rules govern commits, pushes and other outward actions. The trigger and description are unchanged.
- **1.0.0** (2026-11-24, initial): Applies one engineering principle to the current task only, not as a persistent mode. Trigger: Apply during planned rewrites and migrations with explicit phase boundaries. Converge on the target architecture; don't preserve smooth intermediate states with throwaway compatibility code.

### principle-encode-lessons-in-structure

- **2.3.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **2.2.0** (2026-12-04, minor): Adds a one-line Prerequisites section and a Troubleshooting table of the common ways the principle is misapplied, each with its correction taken from the principle's own rules. The rules, trigger and description are unchanged.
- **2.1.0** (2026-12-04, minor): Adds an Instructions section with three numbered steps drawn from the principle, and an Examples section with one worked example. The trigger and description are unchanged.
- **2.0.0** (2026-11-24, major): SKILL.md is now the principle itself, from upstream pstack. The toolkit hub, references/local-execution-contract.md and references/upstream/ are removed, so nothing else needs reading. Existing users: the contract's local-only limits no longer ship with this skill, so the host's and the user's own rules govern commits, pushes and other outward actions. The body now opens with the rule from the description. The trigger and description are unchanged.
- **1.0.0** (2026-11-24, initial): Applies one engineering principle to the current task only, not as a persistent mode. Trigger: Apply when you catch yourself writing the same instruction a second time, or notice a recurring correction. Encode the rule as a lint, metadata flag, runtime check, or script instead of more text.

### principle-exhaust-the-design-space

- **2.4.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **2.3.0** (2026-12-04, minor): Adds a one-line Prerequisites section and a Troubleshooting table of the common ways the principle is misapplied, each with its correction taken from the principle's own rules. The rules, trigger and description are unchanged.
- **2.2.0** (2026-12-04, minor): Adds an Instructions section with three numbered steps drawn from the principle, and an Examples section with one worked example. The trigger and description are unchanged.
- **2.1.0** (2026-11-30, minor): Adds one sentence: where another skill in this library caps design candidates at two, build two and ask before building a third. Elsewhere the principle still asks for two or three competing prototypes.
- **2.0.0** (2026-11-24, major): SKILL.md is now the principle itself, from upstream pstack. The toolkit hub, references/local-execution-contract.md and references/upstream/ are removed, so nothing else needs reading. Existing users: the contract's local-only limits no longer ship with this skill, so the host's and the user's own rules govern commits, pushes and other outward actions. The body now opens with the rule from the description. The trigger and description are unchanged.
- **1.0.0** (2026-11-24, initial): Applies one engineering principle to the current task only, not as a persistent mode. Trigger: Apply when facing a novel UI interaction or architectural decision with no precedent in the codebase. Build 2-3 competing prototypes and compare side by side before committing.

### principle-explain-the-number

- **2.4.0** (2026-12-15, minor): Adds two Troubleshooting rows and two examples in the library's own sections. A number that belongs to the best of many candidates is measured again on inputs not used to choose the winner. For a model's held-out score, the agent asks which rows every fitted step saw, and refits on training rows any step that saw evaluation rows. The upstream rules, trigger, description and bundled checklist are unchanged.
- **2.3.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **2.2.0** (2026-12-04, minor): Adds a one-line Prerequisites section and a Troubleshooting table of the common ways the principle is misapplied, each with its correction taken from the principle's own rules. The rules, trigger and description are unchanged.
- **2.1.0** (2026-12-04, minor): Adds an Instructions heading above the principle's existing rules and an Examples section with one worked example. The description now reads 'anything but the work you think' where it read 'something other than the work you think'. It triggers on the same requests, and the rules are unchanged.
- **2.0.0** (2026-11-24, major): SKILL.md is now the principle itself, from upstream pstack. The toolkit hub, references/local-execution-contract.md and references/upstream/ are removed. Existing users: the contract's local-only limits no longer ship with this skill, so the host's and the user's own rules govern commits, pushes and other outward actions. Related principles are named, not bundled, and are optional. The benchmark checklist moves to references/benchmark-checklist.md. The trigger and description are unchanged.
- **1.0.0** (2026-11-24, initial): Applies one engineering principle to the current task only, not as a persistent mode. Trigger: Apply before you trust, report, or act on a number you measured: a speedup, a regression, a throughput, a latency, or an eval result. Find what limits it, and rule out that it measured something other than the work you think.

### principle-fix-root-causes

- **2.3.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **2.2.0** (2026-12-04, minor): Adds a one-line Prerequisites section and a Troubleshooting table of the common ways the principle is misapplied, each with its correction taken from the principle's own rules. The rules, trigger and description are unchanged.
- **2.1.0** (2026-12-04, minor): Adds an Instructions heading above the principle's existing rules and an Examples section with one worked example. The rules, trigger and description are unchanged.
- **2.0.0** (2026-11-24, major): SKILL.md is now the principle itself, from upstream pstack. The toolkit hub, references/local-execution-contract.md and references/upstream/ are removed, so nothing else needs reading. Existing users: the contract's local-only limits no longer ship with this skill, so the host's and the user's own rules govern commits, pushes and other outward actions. The trigger and description are unchanged.
- **1.0.0** (2026-11-24, initial): Applies one engineering principle to the current task only, not as a persistent mode. Trigger: Apply when debugging. Trace each symptom to its root cause and fix it there; reproduce first, ask why until you reach it, resist nil-check guards that silence crashes.

### principle-get-data-structures-right

- **3.1.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **3.0.0** (2026-12-04, major): Renamed from principle-foundational-thinking to principle-get-data-structures-right. Existing users install principle-get-data-structures-right and remove the principle-foundational-thinking folder; the installer still accepts the old name and prints the new one. The title is now "Get Data Structures Right (Foundational Thinking)". The description, steps and outputs are unchanged.
- **2.2.0** (2026-12-04, minor): Adds a one-line Prerequisites section and a Troubleshooting table of the common ways the principle is misapplied, each with its correction taken from the principle's own rules. The rules, trigger and description are unchanged.
- **2.1.0** (2026-12-04, minor): Adds an Instructions heading above the principle's existing rules and an Examples section with one worked example. The rules, trigger and description are unchanged.
- **2.0.0** (2026-11-24, major): SKILL.md is now the principle itself, from upstream pstack. The toolkit hub, references/local-execution-contract.md and references/upstream/ are removed, so nothing else needs reading. Existing users: the contract's local-only limits no longer ship with this skill, so the host's and the user's own rules govern commits, pushes and other outward actions. The trigger and description are unchanged.
- **1.0.0** (2026-11-24, initial): Applies one engineering principle to the current task only, not as a persistent mode. Trigger: Apply before writing logic: choosing core types and data structures, sequencing scaffold-vs-feature work, asking what concurrent actors share. Get the data structures right so downstream code becomes obvious.

### principle-guard-the-context-window

- **2.4.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **2.3.1** (2026-12-04, patch): Names principle-build-the-tool (formerly principle-build-the-lever) by its new name. Behavior is unchanged.
- **2.3.0** (2026-12-04, minor): Adds a one-line Prerequisites section and a Troubleshooting table of the common ways the principle is misapplied, each with its correction taken from the principle's own rules. The rules, trigger and description are unchanged.
- **2.2.0** (2026-12-04, minor): Adds an Instructions heading above the principle's existing rules and an Examples section with one worked example. The rules, trigger and description are unchanged.
- **2.1.0** (2026-11-30, minor): Adds a Contradictions paragraph: with principle-build-the-lever installed, check first whether one script can process every unit; send to subagents only the bulk a script cannot handle, and only where the user and the host allow subagents. Used alone, the principle is unchanged.
- **2.0.0** (2026-11-24, major): SKILL.md is now the principle itself, from upstream pstack. The toolkit hub, references/local-execution-contract.md and references/upstream/ are removed, so nothing else needs reading. Existing users: the contract's local-only limits no longer ship with this skill, so the host's and the user's own rules govern commits, pushes and other outward actions. The body now opens with the rule from the description. The trigger and description are unchanged.
- **1.0.0** (2026-11-24, initial): Applies one engineering principle to the current task only, not as a persistent mode. Trigger: Apply when context is filling up: large outputs, long files, repeated reads, fan-out planning. Route bulk to subagents; keep summaries in the main thread, not raw payloads.

### principle-make-illegal-states-unrepresentable

- **3.1.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **3.0.0** (2026-12-04, major): Renamed from principle-type-system-discipline to principle-make-illegal-states-unrepresentable. Existing users install principle-make-illegal-states-unrepresentable and remove the principle-type-system-discipline folder; the installer still accepts the old name and prints the new one. The title is now "Make Illegal States Unrepresentable (Type System Discipline)". The description, steps and outputs are unchanged.
- **2.3.0** (2026-12-04, minor): Adds a one-line Prerequisites section and a Troubleshooting table of the common ways the principle is misapplied, each with its correction taken from the principle's own rules. The rules, trigger and description are unchanged.
- **2.2.0** (2026-12-04, minor): Adds an Instructions heading above the principle's existing rules and an Examples section with one worked example. The rules, trigger and description are unchanged.
- **2.1.0** (2026-11-30, minor): Adds a Contradictions paragraph: with negative-space-programming installed, fix the type first and keep an assertion only for what the type system cannot express or a type that cannot be changed. The pointer to a typescript-best-practices skill, which is not in this library, now says to use a TypeScript-specific skill if one is installed. The rules are unchanged.
- **2.0.0** (2026-11-24, major): SKILL.md is now the principle itself, from upstream pstack. The toolkit hub, references/local-execution-contract.md and references/upstream/ are removed, so nothing else needs reading. Existing users: the contract's local-only limits no longer ship with this skill, so the host's and the user's own rules govern commits, pushes and other outward actions. Related principles are named, not bundled, and are optional. The trigger and description are unchanged.
- **1.0.0** (2026-11-24, initial): Applies one engineering principle to the current task only, not as a persistent mode. Trigger: Apply when designing types, reviewing a function signature, or writing code in any statically-typed language. Make illegal states unrepresentable, brand semantic primitives, parse external data at boundaries, refuse to lie to the compiler, exhaust variants, derive from authoritative schemas.

### principle-make-operations-idempotent

- **2.3.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **2.2.0** (2026-12-04, minor): Adds a one-line Prerequisites section and a Troubleshooting table of the common ways the principle is misapplied, each with its correction taken from the principle's own rules. The rules, trigger and description are unchanged.
- **2.1.0** (2026-12-04, minor): Adds an Instructions heading above the principle's existing rules and an Examples section with one worked example. The rules, trigger and description are unchanged.
- **2.0.0** (2026-11-24, major): SKILL.md is now the principle itself, from upstream pstack. The toolkit hub, references/local-execution-contract.md and references/upstream/ are removed, so nothing else needs reading. Existing users: the contract's local-only limits no longer ship with this skill, so the host's and the user's own rules govern commits, pushes and other outward actions. The trigger and description are unchanged.
- **1.0.0** (2026-11-24, initial): Applies one engineering principle to the current task only, not as a persistent mode. Trigger: Apply when designing commands, lifecycle steps, or processing loops that run amid crashes, restarts, and retries. Converge to the same end state regardless of partial prior runs.

### principle-make-the-smallest-change

- **3.1.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **3.0.0** (2026-12-04, major): Renamed from principle-laziness-protocol to principle-make-the-smallest-change. Existing users install principle-make-the-smallest-change and remove the principle-laziness-protocol folder; the installer still accepts the old name and prints the new one. The title is now "Make the Smallest Change (Laziness Protocol)". The description, steps and outputs are unchanged.
- **2.3.0** (2026-12-04, minor): Adds a one-line Prerequisites section and a Troubleshooting table of the common ways the principle is misapplied, each with its correction taken from the principle's own rules. The rules, trigger and description are unchanged.
- **2.2.0** (2026-12-04, minor): Adds an Instructions heading above the principle's existing rules and an Examples section with one worked example. The rules, trigger and description are unchanged.
- **2.1.0** (2026-11-30, minor): Adds a Contradictions paragraph: with principle-redesign-from-first-principles installed, redesign when a requirement changes what the design assumes and make the smallest change otherwise; with principle-experience-first installed, do the work the user's experience needs and keep the rest small. Used alone, the principle is unchanged.
- **2.0.0** (2026-11-24, major): SKILL.md is now the principle itself, from upstream pstack. The toolkit hub, references/local-execution-contract.md and references/upstream/ are removed, so nothing else needs reading. Existing users: the contract's local-only limits no longer ship with this skill, so the host's and the user's own rules govern commits, pushes and other outward actions. The body now opens with the rule from the description. The trigger and description are unchanged.
- **1.0.0** (2026-11-24, initial): Applies one engineering principle to the current task only, not as a persistent mode. Trigger: Apply when refactoring, evaluating diff size, or tempted to add abstractions, layers, or signal threading. Bias toward deletion and the smallest change that solves the problem.

### principle-migrate-callers-then-delete-legacy-apis

- **2.3.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **2.2.0** (2026-12-04, minor): Adds a one-line Prerequisites section and a Troubleshooting table of the common ways the principle is misapplied, each with its correction taken from the principle's own rules. The rules, trigger and description are unchanged.
- **2.1.0** (2026-12-04, minor): Adds an Instructions heading above the principle's existing rules and an Examples section with one worked example. The rules, trigger and description are unchanged.
- **2.0.0** (2026-11-24, major): SKILL.md is now the principle itself, from upstream pstack. The toolkit hub, references/local-execution-contract.md and references/upstream/ are removed, so nothing else needs reading. Existing users: the contract's local-only limits no longer ship with this skill, so the host's and the user's own rules govern commits, pushes and other outward actions. The trigger and description are unchanged.
- **1.0.0** (2026-11-24, initial): Applies one engineering principle to the current task only, not as a persistent mode. Trigger: Apply when introducing a new internal API while old callers still exist. Migrate callers and delete the old API in the same wave instead of preserving compatibility layers.

### principle-minimize-reader-load

- **2.3.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **2.2.0** (2026-12-04, minor): Adds a one-line Prerequisites section and a Troubleshooting table of the common ways the principle is misapplied, each with its correction taken from the principle's own rules. The rules, trigger and description are unchanged.
- **2.1.0** (2026-12-04, minor): Adds an Instructions heading above the principle's existing rules and an Examples section with one worked example. A one-line lead-in opens the list under Instructions. The rules, trigger and description are unchanged.
- **2.0.0** (2026-11-24, major): SKILL.md is now the principle itself, from upstream pstack. The toolkit hub, references/local-execution-contract.md and references/upstream/ are removed, so nothing else needs reading. Existing users: the contract's local-only limits no longer ship with this skill, so the host's and the user's own rules govern commits, pushes and other outward actions. Related principles are named, not bundled, and are optional. The trigger and description are unchanged.
- **1.0.0** (2026-11-24, initial): Applies one engineering principle to the current task only, not as a persistent mode. Trigger: Apply when reviewing or shaping code that's hard to trace. Count layers between question and answer, and hidden state in the reader's head; collapse one-caller wrappers and shrink mutable scope.

### principle-model-the-domain

- **2.3.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **2.2.0** (2026-12-04, minor): Adds a one-line Prerequisites section and a Troubleshooting table of the common ways the principle is misapplied, each with its correction taken from the principle's own rules. The rules, trigger and description are unchanged.
- **2.1.0** (2026-12-04, minor): Adds an Instructions heading above the principle's existing rules and an Examples section with one worked example. A one-line lead-in opens the list under Instructions. The rules, trigger and description are unchanged.
- **2.0.0** (2026-11-24, major): SKILL.md is now the principle itself, from upstream pstack. The toolkit hub, references/local-execution-contract.md and references/upstream/ are removed, so nothing else needs reading. Existing users: the contract's local-only limits no longer ship with this skill, so the host's and the user's own rules govern commits, pushes and other outward actions. The trigger and description are unchanged.
- **1.0.0** (2026-11-24, initial): Applies one engineering principle to the current task only, not as a persistent mode. Trigger: Apply when writing stateful logic, or when code branches a lot or repeats a shape assumption across files.

### principle-never-block-on-the-human

- **2.4.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **2.3.1** (2026-12-04, patch): Names recon (formerly wayfinder) by its new name. Behavior is unchanged.
- **2.3.0** (2026-12-04, minor): Adds a one-line Prerequisites section and a Troubleshooting table of the common ways the principle is misapplied, each with its correction taken from the principle's own rules. The rules, trigger and description are unchanged.
- **2.2.0** (2026-12-04, minor): Adds an Instructions heading above the principle's existing rules and an Examples section with one worked example. A one-line lead-in opens the list under Instructions. The rules, trigger and description are unchanged.
- **2.1.0** (2026-11-30, minor): Adds a Contradictions paragraph. The principle covers how to carry out work the user already authorized and does not widen that authority. With grill-with-docs or wayfinder installed, ask and wait where the user's answer is the output. With commit-workflow installed, stop for commit approval, a missing identity or a failing check. Used alone, the principle is unchanged.
- **2.0.0** (2026-11-24, major): SKILL.md is now the principle itself, from upstream pstack. The toolkit hub, references/local-execution-contract.md and references/upstream/ are removed, so nothing else needs reading. Existing users: the contract's local-only limits no longer ship with this skill, so the host's and the user's own rules govern commits, pushes and other outward actions. The trigger and description are unchanged.
- **1.0.0** (2026-11-24, initial): Applies one engineering principle to the current task only, not as a persistent mode. Trigger: Apply when tempted to ask 'should I do X?' on reversible work.

### principle-prove-it-works

- **2.4.0** (2026-12-15, minor): Adds 'show the check can fail': before a passing check is reported as proof, it is run against the revision before the fix or against a defect seeded in a scratch copy. A check that passes both ways is reported as a proxy, and where neither run is possible its power is reported as unknown. The addition is the library's own subsection, with a second example, an optional prerequisite and three troubleshooting rows. The upstream rules, the trigger and the description are unchanged.
- **2.3.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **2.2.1** (2026-12-04, patch): Names decision-trail (formerly show-me-your-work) by its new name. Behavior is unchanged.
- **2.2.0** (2026-12-04, minor): Adds a one-line Prerequisites section and a Troubleshooting table of the common ways the principle is misapplied, each with its correction taken from the principle's own rules. The rules, trigger and description are unchanged.
- **2.1.0** (2026-12-04, minor): Adds an Instructions heading above the principle's existing rules and an Examples section with one worked example. The 'Script the check when you can' heading moves one level down, under Instructions. The rules, trigger and description are unchanged.
- **2.0.0** (2026-11-24, major): SKILL.md is now the principle itself, from upstream pstack. The toolkit hub, references/local-execution-contract.md and references/upstream/ are removed, so nothing else needs reading. Existing users: the contract's local-only limits no longer ship with this skill, so the host's and the user's own rules govern commits, pushes and other outward actions. The trigger and description are unchanged.
- **1.0.0** (2026-11-24, initial): Applies one engineering principle to the current task only, not as a persistent mode. Trigger: Apply after completing a task, before declaring done. Verify against the real artifact (run the feature, read the actual value, inspect the diff), not a proxy, self-report, or 'it compiles.'

### principle-put-user-experience-first

- **3.1.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **3.0.0** (2026-12-04, major): Renamed from principle-experience-first to principle-put-user-experience-first. Existing users install principle-put-user-experience-first and remove the principle-experience-first folder; the installer still accepts the old name and prints the new one. The title is now "Put User Experience First (Experience First)". The description, steps and outputs are unchanged.
- **2.3.0** (2026-12-04, minor): Adds a one-line Prerequisites section and a Troubleshooting table of the common ways the principle is misapplied, each with its correction taken from the principle's own rules. The rules, trigger and description are unchanged.
- **2.2.0** (2026-12-04, minor): Adds an Instructions heading above the principle's existing rules and an Examples section with one worked example. A one-line lead-in opens the list under Instructions. The rules, trigger and description are unchanged.
- **2.1.0** (2026-11-30, minor): Adds a Contradictions paragraph: with principle-laziness-protocol installed, the smallest-change rule applies to how the work is built, not to what the user gets. Used alone, the principle is unchanged.
- **2.0.0** (2026-11-24, major): SKILL.md is now the principle itself, from upstream pstack. The toolkit hub, references/local-execution-contract.md and references/upstream/ are removed, so nothing else needs reading. Existing users: the contract's local-only limits no longer ship with this skill, so the host's and the user's own rules govern commits, pushes and other outward actions. The trigger and description are unchanged.
- **1.0.0** (2026-11-24, initial): Applies one engineering principle to the current task only, not as a persistent mode. Trigger: Apply when product, UX, or feature-scope tradeoffs come up. Choose user delight over implementation convenience; ship fewer polished features over more rough ones.

### principle-redesign-from-first-principles

- **2.4.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **2.3.1** (2026-12-04, patch): Names principle-make-the-smallest-change (formerly principle-laziness-protocol) by its new name. Behavior is unchanged.
- **2.3.0** (2026-12-04, minor): Adds a one-line Prerequisites section and a Troubleshooting table of the common ways the principle is misapplied, each with its correction taken from the principle's own rules. The rules, trigger and description are unchanged.
- **2.2.0** (2026-12-04, minor): Adds an Instructions heading above the principle's existing rules and an Examples section with one worked example. A one-line lead-in opens the list under Instructions. The rules, trigger and description are unchanged.
- **2.1.0** (2026-11-30, minor): Adds a Contradictions paragraph: with principle-laziness-protocol installed, the smallest change is the default, and a redesign is for a requirement that changes what the design assumes. Used alone, the principle is unchanged.
- **2.0.0** (2026-11-24, major): SKILL.md is now the principle itself, from upstream pstack. The toolkit hub, references/local-execution-contract.md and references/upstream/ are removed, so nothing else needs reading. Existing users: the contract's local-only limits no longer ship with this skill, so the host's and the user's own rules govern commits, pushes and other outward actions. The trigger and description are unchanged.
- **1.0.0** (2026-11-24, initial): Applies one engineering principle to the current task only, not as a persistent mode. Trigger: Apply when integrating a new requirement into an existing design.

### principle-separate-before-serializing-shared-state

- **2.3.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **2.2.0** (2026-12-04, minor): Adds a one-line Prerequisites section and a Troubleshooting table of the common ways the principle is misapplied, each with its correction taken from the principle's own rules. The rules, trigger and description are unchanged.
- **2.1.0** (2026-12-04, minor): Adds an Instructions heading above the principle's existing rules and an Examples section with one worked example. A one-line lead-in opens the list under Instructions. The rules, trigger and description are unchanged.
- **2.0.0** (2026-11-24, major): SKILL.md is now the principle itself, from upstream pstack. The toolkit hub, references/local-execution-contract.md and references/upstream/ are removed, so nothing else needs reading. Existing users: the contract's local-only limits no longer ship with this skill, so the host's and the user's own rules govern commits, pushes and other outward actions. The trigger and description are unchanged.
- **1.0.0** (2026-11-24, initial): Applies one engineering principle to the current task only, not as a persistent mode. Trigger: Apply when concurrent actors might write to the same file, branch, key, or state object. Eliminate the sharing first; serialize structurally only when one shared writer is a real invariant.

### principle-sequence-verifiable-units

- **2.4.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **2.3.1** (2026-12-04, patch): Names principle-build-the-tool (formerly principle-build-the-lever), principle-converge-on-the-target (formerly principle-outcome-oriented-execution) by their new names. Behavior is unchanged.
- **2.3.0** (2026-12-04, minor): Adds a one-line Prerequisites section and a Troubleshooting table of the common ways the principle is misapplied, each with its correction taken from the principle's own rules. The rules, trigger and description are unchanged.
- **2.2.0** (2026-12-04, minor): Adds an Instructions heading above the principle's existing rules and an Examples section with one worked example. The rules, trigger and description are unchanged.
- **2.1.0** (2026-11-30, minor): Adds a Contradictions paragraph: inside a migration phase declared under principle-outcome-oriented-execution, the unit is the phase; with commit-workflow installed, the failing test is not committed on its own but together with its fix, with the observed failure named. Without those skills the principle is unchanged, including failing test first.
- **2.0.0** (2026-11-24, major): SKILL.md is now the principle itself, from upstream pstack. The toolkit hub, references/local-execution-contract.md and references/upstream/ are removed, so nothing else needs reading. Existing users: the contract's local-only limits no longer ship with this skill, so the host's and the user's own rules govern commits, pushes and other outward actions. Related principles are named, not bundled, and are optional. The trigger and description are unchanged.
- **1.0.0** (2026-11-24, initial): Applies one engineering principle to the current task only, not as a persistent mode. Trigger: Apply to multi-step work (sweeps, migrations, runs of similar edits) and to how you stack commits and PRs. Break work into small units that each end in a verifiable state, check each before the next, and order delivery so the sequence proves itself to a reviewer.

### principle-subtract-before-you-add

- **2.3.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **2.2.0** (2026-12-04, minor): Adds a one-line Prerequisites section and a Troubleshooting table of the common ways the principle is misapplied, each with its correction taken from the principle's own rules. The rules, trigger and description are unchanged.
- **2.1.0** (2026-12-04, minor): Adds an Instructions heading above the principle's existing rules and an Examples section with one worked example. A one-line lead-in opens the list under Instructions. The rules, trigger and description are unchanged.
- **2.0.0** (2026-11-24, major): SKILL.md is now the principle itself, from upstream pstack. The toolkit hub, references/local-execution-contract.md and references/upstream/ are removed, so nothing else needs reading. Existing users: the contract's local-only limits no longer ship with this skill, so the host's and the user's own rules govern commits, pushes and other outward actions. The trigger and description are unchanged.
- **1.0.0** (2026-11-24, initial): Applies one engineering principle to the current task only, not as a persistent mode. Trigger: Apply when sequencing an addition, refactor, or rewrite. Remove dead code, redundant validators, and stub references first, then build on the simpler base.

### principle-test-behavior-not-implementation

- **2.3.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **2.2.0** (2026-12-04, minor): Adds a one-line Prerequisites section and a Troubleshooting table of the common ways the principle is misapplied, each with its correction taken from the principle's own rules. The rules, trigger and description are unchanged.
- **2.1.0** (2026-12-04, minor): Adds an Instructions heading above the principle's existing rules and an Examples section with one worked example. The rules, trigger and description are unchanged.
- **2.0.0** (2026-11-24, major): SKILL.md is now the principle itself, from upstream pstack. The toolkit hub, references/local-execution-contract.md and references/upstream/ are removed, so nothing else needs reading. Existing users: the contract's local-only limits no longer ship with this skill, so the host's and the user's own rules govern commits, pushes and other outward actions. The trigger and description are unchanged.
- **1.0.0** (2026-11-24, initial): Applies one engineering principle to the current task only, not as a persistent mode. Trigger: Apply when you write, change, or keep a test. Call the code as its users do and assert the exact result they see. Rewrite or delete a test that would pass if every imported function returned undefined.

### principle-validate-at-boundaries

- **3.1.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **3.0.0** (2026-12-04, major): Renamed from principle-boundary-discipline to principle-validate-at-boundaries. Existing users install principle-validate-at-boundaries and remove the principle-boundary-discipline folder; the installer still accepts the old name and prints the new one. The title is now "Validate at Boundaries (Boundary Discipline)". The description, steps and outputs are unchanged.
- **2.3.0** (2026-12-04, minor): Adds a one-line Prerequisites section and a Troubleshooting table of the common ways the principle is misapplied, each with its correction taken from the principle's own rules. The rules, trigger and description are unchanged.
- **2.2.0** (2026-12-04, minor): Adds an Instructions heading above the principle's existing rules and an Examples section with one worked example. The rules, trigger and description are unchanged.
- **2.1.0** (2026-11-30, minor): Adds a Contradictions paragraph: with negative-space-programming installed, an assertion on an internal invariant is not the re-validation this principle forbids, so it stays, while boundary validation is still not repeated inside the system. Used alone, the principle is unchanged.
- **2.0.0** (2026-11-24, major): SKILL.md is now the principle itself, from upstream pstack. The toolkit hub, references/local-execution-contract.md and references/upstream/ are removed, so nothing else needs reading. Existing users: the contract's local-only limits no longer ship with this skill, so the host's and the user's own rules govern commits, pushes and other outward actions. The trigger and description are unchanged.
- **1.0.0** (2026-11-24, initial): Applies one engineering principle to the current task only, not as a persistent mode. Trigger: Apply when wiring validation, error handling, or framework adapters. Concentrate guards at system boundaries (CLI, config, network, external APIs); trust internal types and keep business logic in pure functions.

### project-learning

- **1.1.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **1.0.0** (2026-12-05, initial): Learn how a project works, connect its goals to delivery and code, and document existing standards, evidence and exceptions.

### prototype

- **2.4.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **2.3.1** (2026-12-04, patch): Names recon (formerly wayfinder) by its new name. Behavior is unchanged.
- **2.3.0** (2026-12-04, minor): Adds a Prerequisites section (the inputs, tools and access the skill needs) and a Troubleshooting table of symptoms, causes and solutions. Both restate what the skill already said in its steps, limits and failure rules. Trigger, steps and outputs are unchanged.
- **2.2.0** (2026-12-04, minor): The Workflow section is now headed Instructions, with the same steps, and an Examples section with one worked request and result is added. Trigger, scope and outputs are unchanged.
- **2.1.0** (2026-11-30, minor): Adds a Contradictions section: when the question comes from a wayfinder prototype ticket, follow that ticket's default of an outline, diagram or walkthrough unless the user asked for runnable code. Used on its own, the skill still builds a runnable throwaway artifact.
- **2.0.0** (2026-11-24, major): The shared references/local-execution-contract.md is removed. The limits that govern this skill are now a short list under Scope in SKILL.md: selected task only, local files only, no installs, commits, pushes or publishing on its own initiative, ask before destructive steps, bounded retries, and no claims it did not observe. Existing users: nothing else needs reading at task start. The contract's commit rules now belong to the commit-workflow skill, used when installed. The workflow is unchanged.
- **1.0.1** (2026-11-24, patch): Behavior unchanged. SOURCE.md now records the SHA-256 of each upstream file whose link targets were adjusted at import, so the bundled copy can be verified.
- **1.0.0** (2026-11-24, initial): Task-scoped and local-only. Create a disposable local logic or UI prototype to settle a named design question; not production implementation.

### pull-request

- **1.1.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **1.0.1** (2026-12-04, patch): The Workflow section is now headed Instructions. The steps and everything else are unchanged.
- **1.0.0** (2026-11-24, initial): Writes a pull request title and description from the actual diff, using the repository's own template when it has one and the bundled one otherwise: what changed and why, the type of change, runnable steps to test it, steps to validate the outcome with what the reviewer should see, a checklist ticked only for what was done, with a reason beside each unticked box, and notes on what is left for a future change. Flags a diff that mixes unrelated changes. Opens a pull request only when asked.

### rag-pipeline-review

- **1.0.0** (2026-12-15, initial): Reviews a retrieval pipeline's design, configuration or code across eight stages (ingestion, chunking, embedding, index, retrieval, reranking, prompt assembly, citations) without running or changing anything. Returns a stage map, a findings table (stage, check, evidence in the supplied material, severity of blocking, major or minor, proposed fix, confirming measurement), and a list of what could not be judged, such as retrieval quality without a labeled query set. Supplies no default numbers and leaves retrieval-mechanism and source-precedence decisions to enterprise-agent-architecture.

### rapid-onboarding

- **1.4.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **1.3.0** (2026-12-06, minor): Use recorded work and wiki evidence to surface decision-relevant SLIs, SLOs, KPIs, recovery objectives, milestone progress, owners and gaps in the first-week brief. Works from supplied sources alone.
- **1.2.0** (2026-12-05, minor): Can resume a learning guide in a consumer-selected project, repo or personal memory file, preserving existing entries and checking their sources.
- **1.1.1** (2026-12-05, patch): The optional companion it names is now called deep-learning (formerly understand-anything). Behavior is unchanged: when that skill is installed and the project has a knowledge graph, the graph is a source for the concept map and the pointer directory.
- **1.1.0** (2026-12-04, minor): Adds a Prerequisites section (the inputs, tools and access the skill needs) and a Troubleshooting table of symptoms, causes and solutions. Both restate what the skill already said in its steps, limits and failure rules. Trigger, steps and outputs are unchanged.
- **1.0.0** (2026-12-04, initial): Sorts onboarding material into facts to know cold, pointers to reference facts, processes to learn by doing, and a concept map with labelled relationships, and keeps a question log. In an unfamiliar codebase, pins the few core facts, runs safe local processes, states the concept map for correction and marks links it did not check. Uses the understand-anything graph as source material when that skill and a graph are present.

### recon

- **3.1.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **3.0.0** (2026-12-04, major): Renamed from wayfinder to recon, and the skill calls itself Recon. Existing users install recon and remove the wayfinder folder; the installer still accepts the old name and prints the new one. A map made under the old name is resumed as before, and the tracker labels keep their wayfinder: prefix. The steps, ticket types and outputs are unchanged.
- **2.3.0** (2026-12-04, minor): Adds a Prerequisites section (the inputs, tools and access the skill needs) and a Troubleshooting table of symptoms, causes and solutions. Both restate what the skill already said in its steps, limits and failure rules. Trigger, steps and outputs are unchanged.
- **2.2.0** (2026-12-04, minor): When dealing-with-ambiguity is installed, the breadth survey in charting a map runs as that skill's question triage: what the evidence answers is recorded as known, a fact still to find becomes a research ticket, a question only a person can answer becomes a grilling ticket, and the rest stays in Not yet specified. Without that skill, charting is unchanged. Adds a short Usage section that says which mode to use, and metadata tags. Ticket types, session rules and contradictions are unchanged.
- **2.1.0** (2026-11-30, minor): Adds a Contradictions section: HITL tickets still wait for the human when principle-never-block-on-the-human is installed; decision tickets stay outside the agile-work-hierarchy tree and a task ticket is not an Agile Task; a prototype ticket uses the prototype skill only when the user asks for runnable code. The map, ticket types and session rules are unchanged.
- **2.0.0** (2026-11-24, major): Uses the grill-with-docs skill for its interviews and glossary and ADR formats, and no longer carries a copy at references/grill-with-docs.md. Existing users: grill-with-docs must be installed too; the installer adds it and the upload ZIP includes it. The decision map, tickets, frontier, fog and resume packet are unchanged.
- **1.0.0** (2026-11-24, initial): Charts and maintains a multi-session decision map: destination, separate decision tickets, frontier, fog, and a resume packet. Plans only, never implements, and points decisions that fit one session to grill-with-docs.

### recursive-review

- **1.2.0** (2026-12-15, minor): Each stage re-checks what it was handed. A findings list that came through another stage is matched against its source, and a finding dropped, merged, weakened or downgraded with no recorded reason goes back as open. The re-review confirms each reported fix in the code. A finding is fixed and verified only with a named check that passed on the final revision. A sound handoff proceeds without repeating a review or check that already covers the current revision. Dispositions, the nit rule and the use of adversarial-review are unchanged.
- **1.1.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **1.0.0** (2026-12-05, initial): Starts from supplied findings or a deep review, fixes substantive findings, skips nits and informational notes, and re-reviews the updated diff until verified or blocked.

### reliability-design-review

- **1.2.0** (2026-12-15, minor): Also checks the telemetry behind an SLI before accepting its value (pipeline health, complete counts in place of sampled ones, joinable attributes, a metric to trace to log walk, journey scope, a signal shown to move), walks three failure scopes with a data-loss bound per data store, computes what a provider agreement permits instead of adopting it as the target, and requires a rollout plan to state its rollback path and trigger. Adds references for services on autoscaled or interruptible Kubernetes nodes and for LLM agent releases. Existing SLO, RTO, RPO and KPI behavior is unchanged.
- **1.1.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **1.0.0** (2026-12-06, initial): Assess a design against its journey-level SLIs and SLOs, RTO and RPO drill evidence, and business KPIs. Return separate findings, acceptance criteria, owners and an ongoing measurement plan to the architect.

### retro

- **2.3.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **2.2.0** (2026-12-04, minor): Adds a Prerequisites section (the inputs, tools and access the skill needs) and a Troubleshooting table of symptoms, causes and solutions. Both restate what the skill already said in its steps, limits and failure rules. Trigger, steps and outputs are unchanged.
- **2.1.0** (2026-12-04, minor): The Workflow section is now headed Instructions, with the same steps, and an Examples section with one worked request and result is added. Step 1 now says to use only the supplied session evidence, as the Scope section already required. Trigger, scope and outputs are unchanged.
- **2.0.0** (2026-11-24, major): The shared references/local-execution-contract.md is removed. The limits that govern this skill are now a short list under Scope in SKILL.md: selected task only, local files only, no installs, commits, pushes or publishing on its own initiative, ask before destructive steps, bounded retries, and no claims it did not observe. Existing users: nothing else needs reading at task start. The contract's commit rules now belong to the commit-workflow skill. The workflow is unchanged.
- **1.0.0** (2026-11-24, initial): Task-scoped and local-only. Review a selected coding session for environment improvements using supplied local evidence; do not apply unrequested changes.

### status-updates

- **2.1.0** (2026-12-15, minor): Defines on track, at risk and off track by what the cited facts show about the agreed scope, date and assigned people, and prints the definitions unless the team has its own. Does not rate when no commitment or progress is recorded, and does not copy a rating the facts contradict. Anything at risk or off track carries a recovery action with an owner and a date from the sources or the user; a missing one is flagged, not chosen. Templates, cadences, sourcing, the voice-profile requirement and the rule that the user sends the update are unchanged.
- **2.0.0** (2026-12-06, major): No longer sends an update by email or in chat, even on explicit request, so a user who had it send must now send the draft. Posting to a wiki page still needs an explicit request and an available tool. Adds the 'Left to a person' section: no changelog or comment on a pull request, emails and Teams chat messages as drafts only, and no setting or changing a work item's size or impact.
- **1.1.0** (2026-12-04, minor): Adds a Prerequisites section (the inputs, tools and access the skill needs) and a Troubleshooting table of symptoms, causes and solutions. Both restate what the skill already said in its steps, limits and failure rules. Trigger, steps and outputs are unchanged.
- **1.0.0** (2026-12-04, initial): Writes a weekly, monthly or quarterly update in the template for that cadence and states the period. Takes done, in-flight and blocked items from the tracker, repository history or pasted text without changing them. Gives every blocker a mitigation and an ask, flags gaps instead of inventing items, metrics or dates, applies the user's voice profile through voice-profile or says none was applied, and does not post the update.

### store-performance-review

- **1.0.0** (2026-12-07, initial): Reconciles ecommerce results to store records, computes auditable margin and acquisition metrics, and identifies decision-relevant data gaps.

### technical-program-management

- **1.2.0** (2026-12-15, minor): Adds two references. One decides from stated facts whether work is one project or a program, lays out a boundary table with a row per project, and says which level owns a risk. The other builds or audits a plan: every row names a requirement, gaps are listed in both directions, and each buffer is a labeled line apart from the estimates, with no standard percentage. Both report and propose; registers, plans and a work item's size or impact are not changed. Charter, reforecast, risk, stakeholder and status behavior is unchanged.
- **1.1.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **1.0.0** (2026-12-06, initial): Choose the appropriate TPM stage for a project or cross-project program. Use wiki and recorded-work evidence to trace milestones, metric outcomes, dependencies, risks, owners and decisions. Produce an audience-appropriate draft or delivery forecast.

### terraform-changes

- **1.2.0** (2026-12-15, minor): The plan summary gives every planned action a cause (the edit under review, drift, a forced replacement or a cascade), shows a moved address as a move with nothing destroyed, reports a provider, module or engine version bump as a change of its own, names who or what applies the root, and lists the risks a plan cannot show. OpenTofu is treated as an engine equal to Terraform, and a policy-as-code check on the plan, when the repository has one, is a gate before apply. Adds references/plan-review.md. Still stops at a preview; deployment needs a separate request.
- **1.1.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **1.0.0** (2026-12-05, initial): Prepare or review a Terraform infrastructure change and summarize its plan, including replacements, deletions and changes to permissions.

### terraform-import-resources

- **1.0.0** (2026-12-15, initial): Bring existing cloud resources under Terraform or OpenTofu management with import blocks and matching resource configuration, written by hand or generated and cleaned up. The work ends at a plan that shows only imports, with nothing to add, change, replace or destroy, or at a report of each difference that prevented it. It never runs apply, the import command, state mv or state rm; those are proposed for a person or an authorized pipeline.

### terraform-state-layout-review

- **1.0.0** (2026-12-15, initial): Review how Terraform or OpenTofu state is split and protected: one inventory row per state, what shares each state, how environments are separated, who can read and write the backend, locking, recovery and encryption, and references between states. Return findings with file evidence and, where a finding calls for it, a proposed split with ordered migration steps and the plan each step must show. It reports and proposes: it runs no apply, import, state or backend migration command.

### verify-branch-ci

- **1.2.0** (2026-12-15, minor): Reports a required check as not proven when it is green but contains a step or job whose failure was tolerated, and cites the step. Does not count a green run of a different pipeline, or of an earlier revision, as the required check. Reports each quality gate, such as a coverage threshold, as its own result. Still returns revisions, check identities, run references, outcomes and unmet conditions, and still only reports readiness.
- **1.1.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **1.0.0** (2026-12-05, initial): Verify merge readiness against required branch checks on the actual revision in GitHub Actions, GitLab CI/CD or Azure Pipelines.

### voice-profile

- **1.2.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **1.1.0** (2026-12-04, minor): Adds a Prerequisites section (the inputs, tools and access the skill needs) and a Troubleshooting table of symptoms, causes and solutions. Both restate what the skill already said in its steps, limits and failure rules. Trigger, steps and outputs are unchanged.
- **1.0.0** (2026-12-04, initial): Finds voice-profile.md at a path the user or agent instructions give, in the host's per-user folder, or by asking; builds it from 10 to 20 real samples with quoted phrases, per-audience differences, before/after rewrites and a date. Applies it to drafts, folds the user's edits back in with dated notes, and with no profile drafts in plain prose and says so. Reads mailboxes or chats only with consent, stores style and not content, and sends nothing.

### web-accessibility-rules

- **3.1.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **3.0.0** (2026-12-04, major): Renamed from a11y-semantic-audit to web-accessibility-rules. Existing users install web-accessibility-rules and remove the a11y-semantic-audit folder; the installer still accepts the old name and prints the new one. The description, steps and outputs are unchanged.
- **2.3.0** (2026-12-04, minor): Names two optional companions: inclusive-forms-and-ui-patterns to build the components these rules judge, and agentic-design-lint to enforce three of the rules in CI. Says that the first skill's 44 pixel touch-target floor defers to the 50 by 50 pixel rule here for new components, as that skill already states. Installed alone, the directives and the audit report are unchanged.
- **2.2.0** (2026-12-04, minor): Adds a Prerequisites section (the inputs, tools and access the skill needs) and a Troubleshooting table of symptoms, causes and solutions. Both restate what the skill already said in its steps, limits and failure rules. Trigger, steps and outputs are unchanged.
- **2.1.0** (2026-12-04, minor): Adds an Instructions section that says how to use the four numbered sections when writing a component and when auditing one, and an Examples section with one worked audit. In an audit the code is left unchanged unless the user asked for fixes. The directives themselves are unchanged.
- **2.0.0** (2026-11-30, major): The undo rule now applies only to destructive actions that can be undone. An action that cannot be undone keeps a confirmation that names the action and its consequence. Existing users: a design that relied on undo for an irreversible action no longer passes. Adds a Contradictions section: with impeccable installed, apply the fixed rules to new components and report them against an established design; with gpui installed, the HTML and ARIA rules do not apply to GPUI code.
- **1.0.0** (2026-11-29, initial): When UI components, forms or interactive views are written or changed, uses native buttons and links instead of clickable divs, persistent labels above inputs, fieldsets with legends, a linked error summary, ARIA state on toggles, disclosures and dialogs, focus trapping with Escape to close, polite live regions, 50x50px bounded targets, and undo banners instead of confirmation modals.

### web-ai-discoverability

- **2.1.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **2.0.0** (2026-12-04, major): Renamed from web-aeo-and-agent-readiness to web-ai-discoverability. Existing users install web-ai-discoverability and remove the web-aeo-and-agent-readiness folder; the installer still accepts the old name and prints the new one. The description, steps and outputs are unchanged.
- **1.3.0** (2026-12-04, minor): Names website-audit-master as an optional companion: use it for a scored review of a whole site, including AEO readiness, and this skill for the work its report calls for. The five stages, the required a2ui-catalog-builder skill and the llms.txt script are unchanged.
- **1.2.0** (2026-12-04, minor): Adds a Prerequisites section (the inputs, tools and access the skill needs) and a Troubleshooting table of symptoms, causes and solutions. Both restate what the skill already said in its steps, limits and failure rules. Trigger, steps and outputs are unchanged.
- **1.1.0** (2026-12-04, minor): Adds an Available Scripts table for scripts/generate_llms_txt.py with its arguments, and a line for hosts that provide a run_script tool. The workflow heading now starts with 'Instructions:' and Example is now Examples. The description says 'an llms.txt or llms-full.txt file' without the leading slashes and drops the word 'general'; it triggers on the same requests.
- **1.0.0** (2026-12-03, initial): Works through five stages or the one requested: a validated /llms.txt and Markdown twins, a canonical 3-tier value proposition with plain HTML pricing and comparison pages, JSON-LD that matches visible copy plus crawler policy, a 4-scenario prompt battery with scoring, and fast-action UX for embedded AI. Sends the component catalog and payload schema to a2ui-catalog-builder, which it requires. Drafts external account setup without changing accounts, and reports scores only for engines actually queried.

### web-audit

- **2.3.0** (2026-12-07, minor): Loads a bundled reference at the reporting step for the report template, triage examples, and required deliverables. Preserves both audit scoring modes and the report structure.
- **2.2.0** (2026-12-07, minor): Adds an optional sourced competitor positioning and distribution review after the action plan. The 12- and 20-point scoring rubrics stay the same.
- **2.1.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **2.0.0** (2026-12-04, major): Renamed from website-audit-master to web-audit. Existing users install web-audit and remove the website-audit-master folder; the installer still accepts the old name and prints the new one. The description, steps and outputs are unchanged.
- **1.2.1** (2026-12-04, patch): audit_html.py counts only the token pairs it graded in its pass line and adds a WARN finding that names each translucent background it did not grade. Its contrast function takes the colour behind a translucent background as white. The rubric, the report and the exit codes are unchanged.
- **1.2.0** (2026-12-04, minor): Adds a Prerequisites section (the inputs, tools and access the skill needs) and a Troubleshooting table of symptoms, causes and solutions. Both restate what the skill already said in its steps, limits and failure rules. Trigger, steps and outputs are unchanged.
- **1.1.0** (2026-12-04, minor): Adds an Available Scripts table for scripts/audit_html.py with its arguments, and a line for hosts that provide a run_script tool. The workflow heading now starts with 'Instructions:' and Example is now Examples. In the script, contrast grading moves into a helper function; its arguments, output and exit codes are unchanged.
- **1.0.0** (2026-12-03, initial): Chooses the 12-point quick mode or the 20-point full-stack mode from what was supplied and says which. Runs the bundled static script when code is available, scores each rubric point with file evidence, marks what cannot be verified as Not Visible, and returns a verdict, a scorecard and a P0/P1/P2 plan with exact rewrites and patches, messaging first. Does not edit the site during an audit. Routes fixes to a specialist skill only when it is installed, and scores against a11y-semantic-audit's fixed rules when that skill is installed.

### web-brand-tokens

- **2.1.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **2.0.0** (2026-12-04, major): Renamed from web-design-system-and-brand-tokens to web-brand-tokens. Existing users install web-brand-tokens and remove the web-design-system-and-brand-tokens folder; the installer still accepts the old name and prints the new one. The description, steps and outputs are unchanged.
- **1.2.0** (2026-12-04, minor): Adds a Prerequisites section (the inputs, tools and access the skill needs) and a Troubleshooting table of symptoms, causes and solutions. Both restate what the skill already said in its steps, limits and failure rules. Trigger, steps and outputs are unchanged.
- **1.1.0** (2026-12-04, minor): Adds an Available Scripts table for scripts/verify_tokens.py with its arguments, and a line for hosts that provide a run_script tool. The workflow heading now starts with 'Instructions:' and Example is now Examples. The workflow, the token rules and the script are unchanged.
- **1.0.0** (2026-12-03, initial): Settles five brand decisions from the request and the project, asking only for one that cannot be inferred, then writes BRAND.md, a three-tier tokens.css for the chosen themes with typography, spacing and radius scales, and a Tailwind v4 or shadcn bridge when the project uses them. Runs the bundled contrast script on the result and reports its actual output, or says it was not run. Requires no other skill and defines the token names that website-build-and-polish and inclusive-forms-and-ui-patterns use.

### web-dashboard-rules

- **3.1.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **3.0.0** (2026-12-04, major): Renamed from dashboard-data-orchestrator to web-dashboard-rules. Existing users install web-dashboard-rules and remove the dashboard-data-orchestrator folder; the installer still accepts the old name and prints the new one. The description, steps and outputs are unchanged.
- **2.3.0** (2026-12-04, minor): Names two optional companions: inclusive-forms-and-ui-patterns for the markup and CSS of dashboard tables, timelines, status chips, pricing tables and filters, and agentic-design-lint to enforce right-aligned numeric cells in CI. Installed alone, the four directives and the review output are unchanged.
- **2.2.0** (2026-12-04, minor): Adds a Prerequisites section (the inputs, tools and access the skill needs) and a Troubleshooting table of symptoms, causes and solutions. Both restate what the skill already said in its steps, limits and failure rules. Trigger, steps and outputs are unchanged.
- **2.1.0** (2026-12-04, minor): Adds an Instructions section that says in what order to use the four numbered sections, for building and for review, and an Examples section with one worked request and result. The directives themselves are unchanged.
- **2.0.0** (2026-11-30, major): Secondary actions go in action menus or contextual drawers. Hover may reveal a shortcut on pointer devices, but every action must also be reachable by keyboard and by touch. Existing users: a dashboard whose secondary actions appear only on hover no longer follows this skill. The other directives are unchanged.
- **1.0.0** (2026-11-29, initial): When dashboards, metric cards or data tables are designed or changed, right-aligns numbers with tabular figures, left-aligns text, shows event sequences as timelines, tucks secondary actions into menus or drawers, labels icon buttons and defines acronyms, uses copy chips for identifiers, explains empty states with a next step, keeps saturated color for status, and places controls by zone.

### web-design-playbooks

- **3.1.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **3.0.0** (2026-12-04, major): Renamed from impeccable to web-design-playbooks. Existing users install web-design-playbooks and remove the impeccable folder; the installer still accepts the old name and prints the new one. The title is now "Web Design Playbooks". The description, steps and outputs are unchanged.
- **2.4.1** (2026-12-04, patch): Names web-accessibility-rules (formerly a11y-semantic-audit), web-visual-polish (formerly premium-web-craft-polish) by their new names. Behavior is unchanged.
- **2.4.0** (2026-12-04, minor): Names premium-web-craft-polish as an optional companion for a marketing website and says what it adds: a kill list for generic AI-built looks, seven page-level details, compound editorial grids and micro-interaction values. The Impeccable playbook stays in charge of the chosen move and its limits. Installed alone, nothing changes.
- **2.3.0** (2026-12-04, minor): Adds a Prerequisites section (the inputs, tools and access the skill needs) and a Troubleshooting table of symptoms, causes and solutions. Both restate what the skill already said in its steps, limits and failure rules. Trigger, steps and outputs are unchanged.
- **2.2.0** (2026-12-04, minor): The Workflow section is now headed Instructions, with the same steps, and an Examples section with one worked request and result is added. One bundled playbook writes a unicode-range as U+20-7F, which is the same range as before. Trigger, scope and outputs are unchanged.
- **2.1.0** (2026-11-30, minor): Adds a Contradictions section: with a11y-semantic-audit installed, meet its stricter fixed rules in new components, and in an established design keep the identity, report the shortfall and name the rule behind each finding. Names agile-work-hierarchy as this library's work-tracking skill, now listed as related. Playbooks and workflow are unchanged.
- **2.0.0** (2026-11-24, major): The shared references/local-execution-contract.md is removed. The limits that govern this skill are now a short list under Scope in SKILL.md: selected task only, local files only, no installs, commits, pushes or publishing on its own initiative, ask before destructive steps, bounded retries, and no claims it did not observe. Existing users: nothing else needs reading at task start. The contract's commit rules now belong to the commit-workflow skill, used when installed. The workflow is unchanged.
- **1.0.0** (2026-11-24, initial): Designs, reviews or refines frontend interfaces with Impeccable 4.0.3 playbooks, routed by the bundled command table. Uses local evidence and reference files only; never runs Impeccable's native detector, live mode or hooks, and reports those as capability gaps.

### web-marketing-pages

- **2.1.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **2.0.0** (2026-12-04, major): Renamed from website-build-and-polish to web-marketing-pages. Existing users install web-marketing-pages and remove the website-build-and-polish folder; the installer still accepts the old name and prints the new one. It requires web-brand-tokens (formerly web-design-system-and-brand-tokens). The description, steps and outputs are unchanged.
- **1.1.0** (2026-12-04, minor): Adds a Prerequisites section (the inputs, tools and access the skill needs) and a Troubleshooting table of symptoms, causes and solutions. Both restate what the skill already said in its steps, limits and failure rules. Trigger, steps and outputs are unchanged.
- **1.0.1** (2026-12-04, patch): The 'When to Use & Scope Boundaries' section is now headed 'Usage & Scope Boundaries', and Example is now Examples. The content is unchanged.
- **1.0.0** (2026-12-03, initial): Locks the copy before layout: a 5-section homepage flow or a five-question launch page order, with an outcome headline, the buyer's problem in their words, a 3 to 4 step client-side plan, named proof and one primary plus one softer call to action. Adds reassurance microcopy and bans dark patterns. Builds semantic pages on the tokens from web-design-system-and-brand-tokens, which it requires, running that workflow first when the project has no tokens. Never invents testimonials, and says which launch checks were run.

### web-performance

- **2.1.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **2.0.0** (2026-12-04, major): Renamed from web-performance-and-media-craft to web-performance. Existing users install web-performance and remove the web-performance-and-media-craft folder; the installer still accepts the old name and prints the new one. The description, steps and outputs are unchanged.
- **1.3.0** (2026-12-04, minor): Names website-audit-master as an optional companion: use it for a scored review of a whole site, and this skill for the performance work its report calls for. The workflow, the Core Web Vitals thresholds and the media budget script are unchanged.
- **1.2.0** (2026-12-04, minor): Adds a Prerequisites section (the inputs, tools and access the skill needs) and a Troubleshooting table of symptoms, causes and solutions. Both restate what the skill already said in its steps, limits and failure rules. Trigger, steps and outputs are unchanged.
- **1.1.0** (2026-12-04, minor): Adds an Available Scripts table for scripts/check_media_budget.py with its arguments, and a line for hosts that provide a run_script tool. The workflow heading now starts with 'Instructions:' and Example is now Examples. The font-face example in the budgets reference writes its unicode-range as wildcard blocks. The workflow and the script are unchanged.
- **1.0.0** (2026-12-03, initial): Sets performance budgets first, then fixes the bottleneck: AVIF and WebP in picture elements with srcset and sizes, an eagerly loaded high-priority hero, explicit media dimensions, self-hosted subsetted WOFF2 with matched fallbacks, islands instead of large bundles and facades for third-party embeds. Runs the bundled media budget script and reports its output. States Core Web Vitals figures only when a tool measured them, naming the tool. Requires and names no other skill.

### web-ui-lint

- **2.1.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **2.0.0** (2026-12-04, major): Renamed from agentic-design-lint to web-ui-lint. Existing users install web-ui-lint and remove the agentic-design-lint folder; the installer still accepts the old name and prints the new one. The description, steps and outputs are unchanged.
- **1.2.0** (2026-12-04, minor): Adds a Prerequisites section (the inputs, tools and access the skill needs) and a Troubleshooting table of symptoms, causes and solutions. Both restate what the skill already said in its steps, limits and failure rules. Trigger, steps and outputs are unchanged.
- **1.1.0** (2026-12-04, minor): The Workflow section is now headed Instructions, with the same steps, and an Examples section with one worked request and result is added. Trigger, scope and outputs are unchanged.
- **1.0.1** (2026-11-30, patch): Limits now says that minimum-touch-target also passes 48px utilities and any padding class, so a pass does not show that the 50 by 50 pixel rule in a11y-semantic-audit is met. The rules and the workflow file behave as before.
- **1.0.0** (2026-11-29, initial): Installs the bundled ESLint plugin into a JSX/TSX project, registers it as agentic-design, and adds the pull request workflow only when asked. The rules flag clickable div and span elements, inputs without id or ARIA labels, numeric table cells not right-aligned, and small buttons without a 50px target class. Reports findings and says the rules are heuristics.

### web-ui-patterns

- **2.1.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **2.0.0** (2026-12-04, major): Renamed from inclusive-forms-and-ui-patterns to web-ui-patterns. Existing users install web-ui-patterns and remove the inclusive-forms-and-ui-patterns folder; the installer still accepts the old name and prints the new one. It requires web-brand-tokens (formerly web-design-system-and-brand-tokens). The description, steps and outputs are unchanged.
- **1.2.0** (2026-12-04, minor): Adds a Prerequisites section (the inputs, tools and access the skill needs) and a Troubleshooting table of symptoms, causes and solutions. Both restate what the skill already said in its steps, limits and failure rules. Trigger, steps and outputs are unchanged.
- **1.1.0** (2026-12-04, minor): Adds an Instructions section that lists Steps 1 to 4 in order, and Example is now Examples. The forms reference describes the accepted phone formats in different words; the parsing rule is the same.
- **1.0.0** (2026-12-03, initial): Routes a web form, wizard, component, dashboard, touch or consent task to one or more of four tracks and loads only that track's reference. Builds with native HTML first, labels above inputs, validation on submit with a focused, grouped error summary, full keyboard operation, 44px touch targets or the larger minimum in force, undo for reversible actions and symmetric consent. Uses the token names from web-design-system-and-brand-tokens, which it requires. Reports which of the five verification passes were run.

### web-visual-polish

- **2.2.0** (2026-12-07, minor): Adds a competitor visual reference board with sourced observations and original design directions. The existing polish and hardening workflows stay available.
- **2.1.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **2.0.0** (2026-12-04, major): Renamed from premium-web-craft-polish to web-visual-polish. Existing users install web-visual-polish and remove the premium-web-craft-polish folder; the installer still accepts the old name and prints the new one. The description, steps and outputs are unchanged.
- **1.1.0** (2026-12-04, minor): Adds a Prerequisites section (the inputs, tools and access the skill needs) and a Troubleshooting table of symptoms, causes and solutions. Both restate what the skill already said in its steps, limits and failure rules. Trigger, steps and outputs are unchanged.
- **1.0.1** (2026-12-04, patch): The 'When to Use & Scope Boundaries' section is now headed 'Usage & Scope Boundaries', and Example is now Examples. The content is unchanged.
- **1.0.0** (2026-12-03, initial): On an already built site, names one to three steering verbs from the symptom (ban-ai-slop, polish, typeset, bolder, quieter, distill, delight, harden), loads only the matching reference and applies it: the kill list for default looks, the 7 Boring Details, compound grids, calm micro-interactions and a hardening checklist. Leaves pinned brand choices alone and does not rewrite copy beyond trims. With impeccable installed, follows its playbook of the same name and its limits. Reports the verbs, the changes and what was checked in a rendered page.

### wiki-synthesis

- **1.1.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **1.0.0** (2026-12-05, initial): Drafts or updates a single cited wiki entry and gap list from deduplicated audience-appropriate sources.

### work-shape-triage

- **1.1.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **1.0.0** (2026-12-05, initial): Returns a chat, single-agent, team or don’t-build recommendation using four estimates, recurrence, value, review cost and an acceptance check.

### workflow-audit

- **1.1.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **1.0.0** (2026-12-05, initial): Maps steps and exceptions, classifies each as automate, assist or keep human, and returns a bounded pilot with a check and owner.

### workplace-evidence

- **1.2.0** (2026-12-06, minor): Adds the 'Left to a person' section. The skill refuses to write a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and does not set or change a work item's size or impact. Wiki documentation and comments in code stay allowed. Its own output is unchanged.
- **1.1.0** (2026-12-06, minor): Trace project metrics and milestones from wiki definitions to dated work and outcome evidence. Distinguish targets from observations and committed dates from forecasts and verified exits.
- **1.0.0** (2026-12-05, initial): Find and cite permitted project evidence from code hosts, work trackers, email, enterprise chat, documents, meetings and supplied exports.

## Provenance

- **a2ui-catalog-builder**: user-supplied; user-supplied source with no independently verified URL.
- **account-outreach**: original; user-supplied source with no independently verified URL.
- **account-profiles**: original; <https://www.sec.gov/search-filings>.
- **adversarial-review**: adapted-upstream; <https://github.com/cursor/plugins/blob/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack/skills/interrogate/SKILL.md>, <https://github.com/cursor/plugins/tree/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack>.
- **agent-workflow-graphs**: user-supplied; user-supplied source with no independently verified URL.
- **agile-work-hierarchy**: original; <https://github.com/Leotus-Richard/AI-SKILLS/tree/881f8a1e46a3f8b64f22ac9d6d95824f137e26ea/skills/graph-engineering>, <https://docs.github.com/en/rest/issues/sub-issues>, <https://linear.app/docs/parent-and-sub-issues>, <https://learn.microsoft.com/en-us/azure/devops/boards/backlogs/define-features-epics?view=azure-devops>, <https://support.atlassian.com/jira-cloud-administration/docs/configure-the-issue-type-hierarchy/>.
- **bicep-changes**: original; <https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/deploy-what-if>, <https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/linter>.
- **brand-reputation**: original; user-supplied source with no independently verified URL.
- **bug-report**: original; user-supplied source with no independently verified URL.
- **ci-failure-triage**: user-supplied; user-supplied source with no independently verified URL.
- **commit-workflow**: user-supplied; user-supplied source with no independently verified URL.
- **competitive-intelligence**: original; user-supplied source with no independently verified URL.
- **content-creation**: original; user-supplied source with no independently verified URL.
- **create-verification-skill**: adapted-upstream; <https://github.com/cursor/plugins/blob/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack/skills/create-verification-skill/SKILL.md>, <https://github.com/cursor/plugins/tree/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack>, <https://github.com/cursor/plugins/tree/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/cursor-team-kit/skills/control-ui>, <https://github.com/cursor/plugins/tree/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/cursor-team-kit/skills/control-cli>.
- **customer-demo**: original; user-supplied source with no independently verified URL.
- **dark-code-audit**: user-supplied; user-supplied source with no independently verified URL.
- **dealing-with-ambiguity**: adapted-upstream; <https://github.com/BittahCriminal/Chief-of-Staff/blob/a8619fe1f99f2651f3597ed17465f0543b8ba46b/skills/dealing-with-ambiguity/SKILL.md>.
- **decision-trail**: adapted-upstream; <https://github.com/cursor/plugins/blob/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack/skills/show-me-your-work/SKILL.md>, <https://github.com/cursor/plugins/tree/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack>, <https://github.com/cursor/plugins/tree/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack/skills/unslop>.
- **deep-learning**: adapted-upstream; <https://github.com/Leotus-Richard/Understand-Anything/tree/b232f356446295e4eaa05b9b285e08ce5cd5e8a0/understand-anything-plugin/skills>, <https://github.com/Egonex-AI/Understand-Anything>.
- **design-docs**: adapted-upstream; <https://github.com/BittahCriminal/Chief-of-Staff/blob/a8619fe1f99f2651f3597ed17465f0543b8ba46b/skills/design-reviews/SKILL.md>.
- **deslop**: adapted-upstream; <https://github.com/cursor/plugins/blob/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/cursor-team-kit/skills/deslop/SKILL.md>, <https://github.com/cursor/plugins/tree/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/cursor-team-kit>.
- **domain-modeling**: adapted-upstream; <https://github.com/mattpocock/skills/blob/49dd158d1076134a641b33efb035946536778336/skills/engineering/domain-modeling/SKILL.md>, <https://github.com/mattpocock/skills/tree/49dd158d1076134a641b33efb035946536778336>.
- **email-templates**: adapted-upstream; <https://github.com/BittahCriminal/Chief-of-Staff/blob/a8619fe1f99f2651f3597ed17465f0543b8ba46b/skills/email-templates/SKILL.md>.
- **enterprise-agent-architecture**: user-supplied; user-supplied source with no independently verified URL.
- **evaluate-skill**: original; <https://github.com/NVIDIA/SkillEvaluator>, <https://github.com/NVIDIA/SkillEvaluator/blob/3188a7f0b16bfbe2423a729f5580180840a43072/docs/tier3-results.mdx>, <https://github.com/NVIDIA/SkillEvaluator/blob/3188a7f0b16bfbe2423a729f5580180840a43072/docs/tier3-run-options.mdx>.
- **event-prep**: original; user-supplied source with no independently verified URL.
- **evidence-grounded-investigation**: user-supplied; user-supplied source with no independently verified URL.
- **git-commit-discipline**: user-supplied; user-supplied source with no independently verified URL.
- **gpui-desktop-ui**: original; <https://github.com/zed-industries/zed/tree/a36d4850f3c087bfef8a3552e2e15d72d97efdf4/crates/gpui>, <https://crates.io/crates/gpui/0.2.2>.
- **grill-with-docs**: adapted-upstream; <https://github.com/mattpocock/skills>, <https://github.com/mattpocock/skills/blob/a496f5513d4a4cf889bc48e189e579f4b0bdf6aa/skills/engineering/grill-with-docs/SKILL.md>, <https://github.com/mattpocock/skills/blob/a496f5513d4a4cf889bc48e189e579f4b0bdf6aa/skills/productivity/grilling/SKILL.md>, <https://github.com/mattpocock/skills/blob/a496f5513d4a4cf889bc48e189e579f4b0bdf6aa/skills/engineering/domain-modeling/SKILL.md>, <https://github.com/mattpocock/skills/blob/a496f5513d4a4cf889bc48e189e579f4b0bdf6aa/skills/engineering/domain-modeling/GLOSSARY-FORMAT.md>, <https://github.com/mattpocock/skills/blob/a496f5513d4a4cf889bc48e189e579f4b0bdf6aa/skills/engineering/domain-modeling/ADR-FORMAT.md>.
- **how-it-works**: adapted-upstream; <https://github.com/cursor/plugins/blob/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack/skills/how/SKILL.md>, <https://github.com/cursor/plugins/tree/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack>.
- **judge-prompt-writer**: user-supplied; user-supplied source with no independently verified URL.
- **keyword-generator**: original; <https://support.google.com/google-ads/answer/7337243>.
- **kubernetes-access-review**: original; <https://kubernetes.io/docs/reference/access-authn-authz/rbac/>, <https://kubernetes.io/docs/concepts/security/rbac-good-practices/>, <https://kubernetes.io/docs/reference/access-authn-authz/authorization/>, <https://kubernetes.io/docs/reference/access-authn-authz/authentication/>, <https://kubernetes.io/docs/reference/access-authn-authz/user-impersonation/>, <https://kubernetes.io/docs/reference/access-authn-authz/service-accounts-admin/>, <https://kubernetes.io/docs/reference/access-authn-authz/certificate-signing-requests/>, <https://kubernetes.io/docs/tasks/debug/debug-cluster/audit/>, <https://kubernetes.io/docs/reference/config-api/apiserver-audit.v1/>, <https://kubernetes.io/docs/reference/labels-annotations-taints/audit-annotations/>, <https://kubernetes.io/docs/reference/kubectl/generated/kubectl_auth/kubectl_auth_can-i/>, <https://kubernetes.io/docs/reference/kubectl/generated/kubectl_auth/kubectl_auth_whoami/>, <https://kubernetes.io/docs/reference/kubernetes-api/authorization-resources/self-subject-rules-review-v1/>, <https://kubernetes.io/docs/concepts/security/security-checklist/>.
- **kubernetes-autoscaling-review**: original; <https://kubernetes.io/docs/concepts/workloads/autoscaling/horizontal-pod-autoscale/>, <https://kubernetes.io/docs/reference/kubernetes-api/workload-resources/horizontal-pod-autoscaler-v2/>, <https://kubernetes.io/docs/concepts/workloads/autoscaling/vertical-pod-autoscale/>, <https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/>, <https://kubernetes.io/docs/concepts/workloads/pods/pod-qos/>, <https://kubernetes.io/docs/concepts/policy/limit-range/>, <https://kubernetes.io/docs/tasks/configure-pod-container/resize-container-resources/>, <https://kubernetes.io/docs/concepts/workloads/pods/disruptions/>, <https://kubernetes.io/docs/tasks/run-application/configure-pdb/>, <https://kubernetes.io/docs/concepts/scheduling-eviction/api-eviction/>, <https://kubernetes.io/docs/concepts/workloads/pods/pod-termination/>, <https://kubernetes.io/docs/concepts/containers/container-lifecycle-hooks/>, <https://kubernetes.io/docs/concepts/cluster-administration/node-autoscaling/>, <https://github.com/kubernetes/autoscaler/blob/master/vertical-pod-autoscaler/docs/known-limitations.md>, <https://github.com/kubernetes/autoscaler/blob/master/vertical-pod-autoscaler/docs/features.md>, <https://github.com/kubernetes/autoscaler/blob/master/vertical-pod-autoscaler/docs/api.md>, <https://github.com/kubernetes/autoscaler/blob/master/vertical-pod-autoscaler/docs/flags.md>, <https://github.com/kubernetes/autoscaler/blob/master/cluster-autoscaler/FAQ.md>, <https://keda.sh/docs/2.21/reference/scaledobject-spec/>, <https://keda.sh/docs/2.21/concepts/scaling-deployments/>, <https://keda.sh/docs/2.21/concepts/admission-webhooks/>, <https://keda.sh/docs/2.21/scalers/cpu/>, <https://karpenter.sh/docs/concepts/disruption/>, <https://karpenter.sh/docs/concepts/scheduling/>, <https://github.com/kubernetes-sigs/karpenter/blob/main/pkg/apis/v1/nodepool.go>, <https://github.com/kubernetes-sigs/karpenter/blob/main/designs/drift.md>.
- **maintain-verification-skill**: adapted-upstream; <https://github.com/cursor/plugins/blob/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack/skills/maintain-verification-skill/SKILL.md>, <https://github.com/cursor/plugins/tree/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack>.
- **market-map**: original; <https://www.sec.gov/search-filings>.
- **math-in-markdown**: user-supplied; user-supplied source with no independently verified URL.
- **negative-space-programming**: original; user-supplied source with no independently verified URL.
- **observability-design-review**: original; <https://sre.google/workbook/alerting-on-slos/>, <https://sre.google/sre-book/monitoring-distributed-systems/>, <https://opentelemetry.io/docs/specs/otel/logs/>, <https://opentelemetry.io/docs/specs/otel/logs/data-model/>, <https://opentelemetry.io/docs/specs/semconv/resource/service/>, <https://opentelemetry.io/docs/specs/semconv/resource/deployment-environment/>, <https://opentelemetry.io/docs/specs/semconv/registry/attributes/deployment/>, <https://opentelemetry.io/docs/concepts/context-propagation/>, <https://opentelemetry.io/docs/concepts/sampling/>, <https://opentelemetry.io/docs/specs/otel/trace/tracestate-probability-sampling/>, <https://opentelemetry.io/docs/collector/internal-telemetry/>, <https://prometheus.io/docs/practices/naming/>, <https://prometheus.io/docs/practices/histograms/>.
- **orchestrate**: user-supplied; user-supplied source with no independently verified URL.
- **performance-review**: original; user-supplied source with no independently verified URL.
- **personas**: adapted-upstream; <https://github.com/BittahCriminal/Chief-of-Staff/blob/a8619fe1f99f2651f3597ed17465f0543b8ba46b/skills/personas/SKILL.md>.
- **pretty-but-wrong-detector**: user-supplied; user-supplied source with no independently verified URL.
- **principle-attack-the-premise**: adapted-upstream; <https://github.com/cursor/plugins/blob/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack/skills/principle-attack-the-premise/SKILL.md>, <https://github.com/cursor/plugins/tree/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack>.
- **principle-build-the-tool**: adapted-upstream; <https://github.com/cursor/plugins/blob/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack/skills/principle-build-the-lever/SKILL.md>, <https://github.com/cursor/plugins/tree/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack>.
- **principle-converge-on-the-target**: adapted-upstream; <https://github.com/cursor/plugins/blob/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack/skills/principle-outcome-oriented-execution/SKILL.md>, <https://github.com/cursor/plugins/tree/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack>.
- **principle-encode-lessons-in-structure**: adapted-upstream; <https://github.com/cursor/plugins/blob/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack/skills/principle-encode-lessons-in-structure/SKILL.md>, <https://github.com/cursor/plugins/tree/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack>.
- **principle-exhaust-the-design-space**: adapted-upstream; <https://github.com/cursor/plugins/blob/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack/skills/principle-exhaust-the-design-space/SKILL.md>, <https://github.com/cursor/plugins/tree/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack>.
- **principle-explain-the-number**: adapted-upstream; <https://github.com/cursor/plugins/blob/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack/skills/principle-explain-the-number/SKILL.md>, <https://github.com/cursor/plugins/tree/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack>.
- **principle-fix-root-causes**: adapted-upstream; <https://github.com/cursor/plugins/blob/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack/skills/principle-fix-root-causes/SKILL.md>, <https://github.com/cursor/plugins/tree/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack>.
- **principle-get-data-structures-right**: adapted-upstream; <https://github.com/cursor/plugins/blob/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack/skills/principle-foundational-thinking/SKILL.md>, <https://github.com/cursor/plugins/tree/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack>.
- **principle-guard-the-context-window**: adapted-upstream; <https://github.com/cursor/plugins/blob/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack/skills/principle-guard-the-context-window/SKILL.md>, <https://github.com/cursor/plugins/tree/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack>.
- **principle-make-illegal-states-unrepresentable**: adapted-upstream; <https://github.com/cursor/plugins/blob/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack/skills/principle-type-system-discipline/SKILL.md>, <https://github.com/cursor/plugins/tree/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack>.
- **principle-make-operations-idempotent**: adapted-upstream; <https://github.com/cursor/plugins/blob/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack/skills/principle-make-operations-idempotent/SKILL.md>, <https://github.com/cursor/plugins/tree/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack>.
- **principle-make-the-smallest-change**: adapted-upstream; <https://github.com/cursor/plugins/blob/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack/skills/principle-laziness-protocol/SKILL.md>, <https://github.com/cursor/plugins/tree/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack>.
- **principle-migrate-callers-then-delete-legacy-apis**: adapted-upstream; <https://github.com/cursor/plugins/blob/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack/skills/principle-migrate-callers-then-delete-legacy-apis/SKILL.md>, <https://github.com/cursor/plugins/tree/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack>.
- **principle-minimize-reader-load**: adapted-upstream; <https://github.com/cursor/plugins/blob/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack/skills/principle-minimize-reader-load/SKILL.md>, <https://github.com/cursor/plugins/tree/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack>.
- **principle-model-the-domain**: adapted-upstream; <https://github.com/cursor/plugins/blob/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack/skills/principle-model-the-domain/SKILL.md>, <https://github.com/cursor/plugins/tree/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack>.
- **principle-never-block-on-the-human**: adapted-upstream; <https://github.com/cursor/plugins/blob/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack/skills/principle-never-block-on-the-human/SKILL.md>, <https://github.com/cursor/plugins/tree/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack>.
- **principle-prove-it-works**: adapted-upstream; <https://github.com/cursor/plugins/blob/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack/skills/principle-prove-it-works/SKILL.md>, <https://github.com/cursor/plugins/tree/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack>.
- **principle-put-user-experience-first**: adapted-upstream; <https://github.com/cursor/plugins/blob/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack/skills/principle-experience-first/SKILL.md>, <https://github.com/cursor/plugins/tree/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack>.
- **principle-redesign-from-first-principles**: adapted-upstream; <https://github.com/cursor/plugins/blob/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack/skills/principle-redesign-from-first-principles/SKILL.md>, <https://github.com/cursor/plugins/tree/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack>.
- **principle-separate-before-serializing-shared-state**: adapted-upstream; <https://github.com/cursor/plugins/blob/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack/skills/principle-separate-before-serializing-shared-state/SKILL.md>, <https://github.com/cursor/plugins/tree/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack>.
- **principle-sequence-verifiable-units**: adapted-upstream; <https://github.com/cursor/plugins/blob/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack/skills/principle-sequence-verifiable-units/SKILL.md>, <https://github.com/cursor/plugins/tree/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack>.
- **principle-subtract-before-you-add**: adapted-upstream; <https://github.com/cursor/plugins/blob/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack/skills/principle-subtract-before-you-add/SKILL.md>, <https://github.com/cursor/plugins/tree/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack>.
- **principle-test-behavior-not-implementation**: adapted-upstream; <https://github.com/cursor/plugins/blob/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack/skills/principle-test-behavior-not-implementation/SKILL.md>, <https://github.com/cursor/plugins/tree/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack>.
- **principle-validate-at-boundaries**: adapted-upstream; <https://github.com/cursor/plugins/blob/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack/skills/principle-boundary-discipline/SKILL.md>, <https://github.com/cursor/plugins/tree/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack>.
- **project-learning**: original; user-supplied source with no independently verified URL.
- **prototype**: adapted-upstream; <https://github.com/mattpocock/skills/blob/49dd158d1076134a641b33efb035946536778336/skills/engineering/prototype/SKILL.md>, <https://github.com/mattpocock/skills/tree/49dd158d1076134a641b33efb035946536778336>.
- **pull-request**: original; user-supplied source with no independently verified URL.
- **rag-pipeline-review**: original; <https://genai.owasp.org/llmrisk/llm01-prompt-injection/>, <https://genai.owasp.org/llmrisk/llm082025-vector-and-embedding-weaknesses/>.
- **rapid-onboarding**: adapted-upstream; <https://github.com/BittahCriminal/Chief-of-Staff/blob/a8619fe1f99f2651f3597ed17465f0543b8ba46b/skills/rapid-onboarding/SKILL.md>.
- **recon**: adapted-upstream; <https://github.com/mattpocock/skills>, <https://github.com/mattpocock/skills/blob/a496f5513d4a4cf889bc48e189e579f4b0bdf6aa/skills/engineering/wayfinder/SKILL.md>, <https://github.com/mattpocock/skills/blob/a496f5513d4a4cf889bc48e189e579f4b0bdf6aa/skills/engineering/research/SKILL.md>, <https://github.com/mattpocock/skills/blob/a496f5513d4a4cf889bc48e189e579f4b0bdf6aa/skills/engineering/prototype/SKILL.md>, <https://github.com/mattpocock/skills/blob/a496f5513d4a4cf889bc48e189e579f4b0bdf6aa/skills/engineering/setup-matt-pocock-skills/issue-tracker-local.md>, <https://github.com/mattpocock/skills/blob/a496f5513d4a4cf889bc48e189e579f4b0bdf6aa/skills/productivity/grilling/SKILL.md>, <https://github.com/mattpocock/skills/blob/a496f5513d4a4cf889bc48e189e579f4b0bdf6aa/skills/engineering/domain-modeling/SKILL.md>, <https://github.com/mattpocock/skills/blob/a496f5513d4a4cf889bc48e189e579f4b0bdf6aa/skills/engineering/domain-modeling/GLOSSARY-FORMAT.md>, <https://github.com/mattpocock/skills/blob/a496f5513d4a4cf889bc48e189e579f4b0bdf6aa/skills/engineering/domain-modeling/ADR-FORMAT.md>.
- **recursive-review**: original; user-supplied source with no independently verified URL.
- **reliability-design-review**: original; <https://sre.google/workbook/implementing-slos/>, <https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_planning_for_recovery_objective_defined_recovery.html>, <https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_planning_for_recovery_dr_tested.html>, <https://kubernetes.io/docs/concepts/workloads/pods/disruptions/>, <https://kubernetes.io/docs/tasks/run-application/configure-pdb/>, <https://kubernetes.io/docs/concepts/scheduling-eviction/api-eviction/>, <https://kubernetes.io/docs/concepts/workloads/pods/pod-termination/>, <https://kubernetes.io/docs/concepts/containers/container-lifecycle-hooks/>, <https://kubernetes.io/docs/concepts/scheduling-eviction/topology-spread-constraints/>, <https://kubernetes.io/docs/setup/best-practices/multiple-zones/>, <https://kubernetes.io/docs/concepts/cluster-administration/node-shutdown/>, <https://kubernetes.io/docs/concepts/cluster-administration/node-autoscaling/>, <https://karpenter.sh/docs/concepts/disruption/>, <https://github.com/kubernetes-sigs/cluster-autoscaler/blob/main/pkg/FAQ.md>.
- **retro**: adapted-upstream; <https://github.com/mattpocock/skills/blob/49dd158d1076134a641b33efb035946536778336/skills/engineering/retro/SKILL.md>, <https://github.com/mattpocock/skills/tree/49dd158d1076134a641b33efb035946536778336>, <https://github.com/mattpocock/skills/tree/49dd158d1076134a641b33efb035946536778336/skills/productivity/writing-for-agents>, <https://github.com/cursor/plugins/tree/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack/skills/correct>.
- **status-updates**: adapted-upstream; <https://github.com/BittahCriminal/Chief-of-Staff/blob/a8619fe1f99f2651f3597ed17465f0543b8ba46b/skills/status-updates/SKILL.md>.
- **store-performance-review**: original; <https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/finances-report>, <https://support.google.com/analytics/answer/12923437>.
- **technical-program-management**: adapted-upstream; <https://github.com/BittahCriminal/tpm-plugin/tree/cb7d3efabc807136e17d5146184f1e95ddbee5a4>.
- **terraform-changes**: original; <https://developer.hashicorp.com/terraform/cli/commands/plan>, <https://developer.hashicorp.com/terraform/cli/commands/validate>, <https://opentofu.org/docs/cli/commands/plan/>, <https://developer.hashicorp.com/terraform/cli/commands/apply>, <https://opentofu.org/docs/cli/commands/apply/>, <https://developer.hashicorp.com/terraform/internals/json-format>, <https://opentofu.org/docs/internals/json-format/>, <https://developer.hashicorp.com/terraform/language/modules/develop/refactoring>, <https://developer.hashicorp.com/terraform/language/v1.1.x/modules/develop/refactoring>, <https://developer.hashicorp.com/terraform/language/block/moved>, <https://opentofu.org/docs/language/modules/develop/refactoring/>, <https://opentofu.org/docs/v1.6/language/modules/develop/refactoring/>, <https://developer.hashicorp.com/terraform/tutorials/configuration-language/move-config>, <https://developer.hashicorp.com/terraform/cli/commands/state/mv>, <https://opentofu.org/docs/cli/commands/state/mv/>, <https://developer.hashicorp.com/terraform/cli/commands/state/rm>, <https://opentofu.org/docs/cli/commands/state/rm/>, <https://developer.hashicorp.com/terraform/language/block/removed>, <https://developer.hashicorp.com/terraform/language/v1.7.x/resources/syntax>, <https://opentofu.org/docs/language/resources/syntax/>, <https://opentofu.org/docs/v1.9/language/resources/syntax/>, <https://opentofu.org/docs/v1.7/intro/whats-new/>, <https://developer.hashicorp.com/terraform/language/v1.5.x/import>, <https://opentofu.org/docs/v1.6/language/import/>, <https://developer.hashicorp.com/terraform/language/meta-arguments/lifecycle>, <https://opentofu.org/docs/language/resources/behavior/>, <https://developer.hashicorp.com/terraform/language/files/dependency-lock>, <https://opentofu.org/docs/language/files/dependency-lock/>, <https://developer.hashicorp.com/terraform/language/modules/sources>, <https://opentofu.org/docs/language/modules/sources/>, <https://opentofu.org/docs/language/files/>, <https://developer.hashicorp.com/terraform/cloud-docs/policy-enforcement>, <https://www.openpolicyagent.org/docs/terraform>.
- **terraform-import-resources**: original; <https://developer.hashicorp.com/terraform/language/block/import>, <https://developer.hashicorp.com/terraform/language/import>, <https://developer.hashicorp.com/terraform/language/import/single-resource>, <https://developer.hashicorp.com/terraform/language/v1.5.x/import>, <https://developer.hashicorp.com/terraform/language/v1.7.x/import>, <https://developer.hashicorp.com/terraform/language/import/generating-configuration>, <https://developer.hashicorp.com/terraform/cli/commands/plan>, <https://opentofu.org/docs/language/import/>, <https://opentofu.org/docs/v1.6/language/import/>, <https://opentofu.org/docs/v1.7/intro/whats-new/>, <https://opentofu.org/docs/language/import/generating-configuration/>, <https://opentofu.org/docs/cli/commands/plan/>, <https://developer.hashicorp.com/terraform/cli/commands/import>, <https://opentofu.org/docs/cli/commands/import/>, <https://developer.hashicorp.com/terraform/internals/json-format>, <https://opentofu.org/docs/internals/json-format/>, <https://developer.hashicorp.com/terraform/language/block/moved>, <https://opentofu.org/docs/language/modules/develop/refactoring/>, <https://developer.hashicorp.com/terraform/language/meta-arguments/lifecycle>, <https://opentofu.org/docs/language/resources/behavior/>.
- **terraform-state-layout-review**: original; <https://developer.hashicorp.com/terraform/language/backend>, <https://opentofu.org/docs/language/settings/backends/configuration/>, <https://developer.hashicorp.com/terraform/cli/commands/init>, <https://opentofu.org/docs/cli/commands/init/>, <https://developer.hashicorp.com/terraform/language/state/locking>, <https://opentofu.org/docs/language/state/locking/>, <https://developer.hashicorp.com/terraform/language/backend/s3>, <https://developer.hashicorp.com/terraform/language/v1.10.x/upgrade-guides>, <https://developer.hashicorp.com/terraform/language/v1.11.x/upgrade-guides>, <https://opentofu.org/docs/language/settings/backends/s3/>, <https://opentofu.org/docs/v1.10/intro/whats-new/>, <https://developer.hashicorp.com/terraform/language/state/workspaces>, <https://developer.hashicorp.com/terraform/cli/workspaces>, <https://opentofu.org/docs/language/state/workspaces/>, <https://opentofu.org/docs/cli/workspaces/>, <https://developer.hashicorp.com/terraform/language/manage-sensitive-data>, <https://opentofu.org/docs/language/state/sensitive-data/>, <https://opentofu.org/docs/language/state/encryption/>, <https://opentofu.org/docs/v1.7/intro/whats-new/>, <https://developer.hashicorp.com/terraform/language/state/remote-state-data>, <https://opentofu.org/docs/language/state/remote-state-data/>, <https://developer.hashicorp.com/terraform/language/state/refactor>, <https://developer.hashicorp.com/terraform/language/block/removed>, <https://developer.hashicorp.com/terraform/language/state/remove>, <https://opentofu.org/docs/language/resources/syntax/>, <https://opentofu.org/docs/v1.9/language/resources/syntax/>, <https://developer.hashicorp.com/terraform/language/block/import>, <https://developer.hashicorp.com/terraform/language/v1.5.x/import>, <https://opentofu.org/docs/language/import/>, <https://opentofu.org/docs/v1.6/language/import/>, <https://developer.hashicorp.com/terraform/cli/commands/import>, <https://opentofu.org/docs/cli/commands/import/>, <https://developer.hashicorp.com/terraform/language/v1.1.x/modules/develop/refactoring>, <https://opentofu.org/docs/v1.6/language/modules/develop/refactoring/>.
- **verify-branch-ci**: original; <https://docs.github.com/en/rest/checks/runs>, <https://docs.gitlab.com/ci/pipelines/merged_results_pipelines/>, <https://learn.microsoft.com/en-us/azure/devops/repos/git/branch-policies>, <https://learn.microsoft.com/en-us/azure/devops/pipelines/process/tasks?view=azure-devops>, <https://learn.microsoft.com/en-us/azure/devops/pipelines/scripts/logging-commands?view=azure-devops>, <https://docs.github.com/en/actions/reference/workflows-and-actions/contexts>, <https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax>, <https://docs.gitlab.com/ci/yaml/#allow_failure>.
- **voice-profile**: adapted-upstream; <https://github.com/BittahCriminal/Chief-of-Staff/blob/a8619fe1f99f2651f3597ed17465f0543b8ba46b/skills/voice-profile/SKILL.md>.
- **web-accessibility-rules**: user-supplied; user-supplied source with no independently verified URL.
- **web-ai-discoverability**: user-supplied; user-supplied source with no independently verified URL.
- **web-audit**: user-supplied; user-supplied source with no independently verified URL.
- **web-brand-tokens**: user-supplied; user-supplied source with no independently verified URL.
- **web-dashboard-rules**: user-supplied; user-supplied source with no independently verified URL.
- **web-design-playbooks**: adapted-upstream; <https://github.com/pbakaus/impeccable/tree/68b1129634a1cdd9a0ba50b27376c71b4b083ae8/.github/skills/impeccable>, <https://impeccable.style>.
- **web-marketing-pages**: user-supplied; user-supplied source with no independently verified URL.
- **web-performance**: user-supplied; user-supplied source with no independently verified URL.
- **web-ui-lint**: user-supplied; user-supplied source with no independently verified URL.
- **web-ui-patterns**: user-supplied; user-supplied source with no independently verified URL.
- **web-visual-polish**: user-supplied; user-supplied source with no independently verified URL.
- **wiki-synthesis**: user-supplied; user-supplied source with no independently verified URL.
- **work-shape-triage**: user-supplied; user-supplied source with no independently verified URL.
- **workflow-audit**: user-supplied; user-supplied source with no independently verified URL.
- **workplace-evidence**: original; <https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/work-iq/mcp/tool-reference>, <https://developers.glean.com/api/client-api/search/search>.
