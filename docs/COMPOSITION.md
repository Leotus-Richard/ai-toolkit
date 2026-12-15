# Using skills together

See [ten engineering workflows](WORKFLOWS.md) for examples of how to pass work between skills and agent profiles.

Every skill installs and works by itself. Some also name other skills. The registry records three kinds of link, and the [catalog](CATALOG.md) lists them all.

| Link | Meaning | Read more |
| --- | --- | --- |
| `requires` | The skill's workflow sends the agent to the other skill, so the two install together | [Skills that require other skills](INSTALLATION.md#skills-that-require-other-skills) |
| `related` | The skill names the other as an optional companion and works without it | [Skills that require other skills](INSTALLATION.md#skills-that-require-other-skills) |
| `contradictions` | The two give different guidance on purpose, and each says which applies when both are installed | [Skills that contradict each other](INSTALLATION.md#skills-that-contradict-each-other) |

Skills with no link between them can still serve one task. What passes between them is ordinary evidence: file paths, symbols, a decision record, a check result. Keep `requires` for a real workflow prerequisite.

## Skills that overlap

Some skills cover the same ground at different depths: a short set of rules and a fuller set of patterns, or a review and the skills that do the work it calls for. Both are kept. Each names the other as a `related` skill and says when to use it, so either installs alone and `--with-related` brings its companion.

| Skill | Companion it names | What the companion adds |
| --- | --- | --- |
| [web-accessibility-rules](../skills/web-accessibility-rules/SKILL.md) | `web-ui-patterns` | The components the rules judge, with markup, CSS and test passes |
| [web-accessibility-rules](../skills/web-accessibility-rules/SKILL.md), [web-dashboard-rules](../skills/web-dashboard-rules/SKILL.md) | `web-ui-lint` | Some of the rules as ESLint checks in CI |
| [web-dashboard-rules](../skills/web-dashboard-rules/SKILL.md) | `web-ui-patterns` | Markup and CSS for tables, timelines, pricing tables and filters |
| [how-it-works](../skills/how-it-works/SKILL.md) | `deep-learning` | A knowledge graph for finding the code to read |
| [adversarial-review](../skills/adversarial-review/SKILL.md) | `personas` | Reviewer personas as a separate pass on a design document |
| [grill-with-docs](../skills/grill-with-docs/SKILL.md) | `dealing-with-ambiguity` | Question triage before the first interview round |
| [web-design-playbooks](../skills/web-design-playbooks/SKILL.md) | `web-visual-polish` | Page-level details for a marketing website |
| [web-performance](../skills/web-performance/SKILL.md), [web-ai-discoverability](../skills/web-ai-discoverability/SKILL.md) | `web-audit` | A scored review of the whole site |
| [reliability-design-review](../skills/reliability-design-review/SKILL.md) | `observability-design-review` | A full review of signal design: instrumentation, alert rules, dashboards and pipeline settings |
| [reliability-design-review](../skills/reliability-design-review/SKILL.md) | `kubernetes-autoscaling-review` | A field-by-field review of scalers, resource requests and disruption budgets |
| [enterprise-agent-architecture](../skills/enterprise-agent-architecture/SKILL.md) | `rag-pipeline-review` | A stage-by-stage review of one retrieval pipeline |
| [terraform-changes](../skills/terraform-changes/SKILL.md) | `terraform-state-layout-review`, `terraform-import-resources` | How state is split and protected, and bringing existing resources under management |

Each companion in this table already named the skill in the first column. These links run the other way.

When two skills overlap, do not move text out of one to remove the overlap unless that skill then lists the other under `requires`. A skill has to keep doing its whole job when it is installed alone.

Two skills cover commits and both are kept: `commit-workflow` and `git-commit-discipline`. They are not companions in the table above, because they disagree on purpose. `git-commit-discipline` commits at checkpoints without asking; `commit-workflow` waits for the requester's go-ahead and a confirmed identity. The pair is recorded under `contradictions` as `committing-without-asking`: with both installed, `commit-workflow` decides whether a commit may be made, and the other skill's staging, splitting, default-branch and guard rules still apply.

Two website scripts repeat a calculation for the same reason: `audit_html.py` in `web-audit` and `verify_tokens.py` in `web-brand-tokens` each work out WCAG contrast. `tests/script-agreement.test.mjs` checks that they agree.

## Route an audit, investigation or synthesis request

Choose the output the requester needs. A team can reuse the same evidence for several outputs without repeating the investigation.

| If the requester needs… | Start with | Boundary or handoff |
| --- | --- | --- |
| A map of which workflow **steps** to automate, assist or keep human | [Workflow Audit](../skills/workflow-audit/SKILL.md) | Return the classified map and pilot. A workflow can have deterministic, assisted and human steps regardless of its eventual architecture. |
| An investment or delegation decision for the **whole job** | [Work-Shape Triage](../skills/work-shape-triage/SKILL.md) | Reuse an existing workflow map. Give a shape, economics and acceptance check. An approved multi-agent design can then go to orchestration. |
| An answer to a disputed cross-system question, with prior art and remaining work where relevant | [Evidence-grounded Investigation](../skills/evidence-grounded-investigation/SKILL.md) | Start with original sources. A tracker paraphrase, a historical run, a policy and a current observation answer different questions. Return proposed corrections. |
| A pre-send exception list for an existing deck, report or spreadsheet | [Pretty-But-Wrong Detector](../skills/pretty-but-wrong-detector/SKILL.md) | Uses the investigation skill’s claim ledger, then recalculates figures, checks chart labels, records coverage and ranks errors. The original artifact stays with its author. |
| A cited knowledge-base entry and gap list | [Wiki Synthesis](../skills/wiki-synthesis/SKILL.md) | Draft for the page’s audience. Reuse verified findings. Investigate disputed claims only where needed. Separate drafting from publishing. |
| A ranked list of poorly understood code before a change | [Dark Code Audit](../skills/dark-code-audit/SKILL.md) | Rank by blast radius and obscurity. A subsystem walkthrough explains one path. A diff review investigates defects in a particular change. |
| A reusable scoring instruction for another model | [Judge Prompt Writer](../skills/judge-prompt-writer/SKILL.md) | Produce the judge and its calibration status. Running candidate/baseline trials is a subsequent job. |

The two automation skills plan scope and economics. The architecture skill governs a selected design. A human submission gate in the triage worksheet applies to its **advisory evidence packet**. Other workflows use their own explicit action authorization. A checker can be a script or a test; a separate reviewer earns its place when independent judgment or access separation serves the task.

## Example: GPUI and Deep Learning

| Skill | Use on its own | What it contributes when paired |
| --- | --- | --- |
| [GPUI](../skills/gpui-desktop-ui/SKILL.md) | Build or review native Rust UI against the GPUI source pinned by the project. Start with Cargo metadata and inspect the relevant views, entities and input handlers. | Turn source-verified file and symbol leads into a version-appropriate implementation or review. |
| [Deep Learning](../skills/deep-learning/SKILL.md) | Answer questions about a codebase, a wiki or a Figma file, explain one part, assess a change's impact, onboard readers or draw a draw.io diagram, all from an existing Understand-Anything graph. Check graph freshness and verify claims against source. | Identify candidate owners, callers and affected files before or after a GPUI change. |

For example, when changing keyboard focus in an existing GPUI app, use the graph if present to locate the view and callers, then use GPUI to check action binding and focus APIs against the pinned version. Hand off file paths, symbols, and any stale-graph findings. With no graph, locate the view and callers from source and continue the GPUI workflow. For a general codebase explanation, use Deep Learning on its own or [how-it-works](../skills/how-it-works/SKILL.md) for a source-first explanation.

From a checkout, select either name independently or use both:

```sh
npm run skills:install -- --skill gpui-desktop-ui deep-learning --agent codex
```

## Example: the website skills

Seven skills cover a website from brand tokens to audit. Each one installs by itself, and three of them bring one required skill along. Nothing else is installed unless you name it.

| Skill | Installs with it | Use it for |
| --- | --- | --- |
| [web-brand-tokens](../skills/web-brand-tokens/SKILL.md) | nothing | `BRAND.md`, `tokens.css` and a contrast check, before pages are built |
| [web-marketing-pages](../skills/web-marketing-pages/SKILL.md) | `web-brand-tokens` | Homepage and launch page copy and layout |
| [web-ui-patterns](../skills/web-ui-patterns/SKILL.md) | `web-brand-tokens` | Forms, wizards, components, dashboards and consent flows |
| [web-performance](../skills/web-performance/SKILL.md) | nothing | Images, fonts, JavaScript budgets and Core Web Vitals work |
| [web-ai-discoverability](../skills/web-ai-discoverability/SKILL.md) | `a2ui-catalog-builder` | `llms.txt`, structured data and answer-engine readiness |
| [web-visual-polish](../skills/web-visual-polish/SKILL.md) | nothing | Visual polish of a site that is already built |
| [web-audit](../skills/web-audit/SKILL.md) | nothing | A scored audit with a prioritized fix plan |

The usual order is tokens, then build or forms, then performance, answer-engine readiness and polish, then the audit. What passes between them is the project's own files: `BRAND.md`, `tokens.css`, the pages and the audit report. All seven use the token names the tokens skill defines, so CSS from one works with the others.

A skill hands work to another only when that other skill is installed. The audit skill, for example, lists a specialist skill for each kind of fix, and its report still carries complete patches when none of them is present.

```sh
# The build skill and the tokens skill it requires, and nothing else
npm run skills:install -- --skill web-marketing-pages --agent codex

# The whole set
npm run skills:install -- --skill web-marketing-pages web-ui-patterns web-performance web-ai-discoverability web-visual-polish web-audit --agent codex
```

None of the seven is in a recorded contradiction. Where one overlaps an older skill, its text says which rule holds: `web-ui-patterns` and `web-audit` meet the stricter fixed rules of `web-accessibility-rules` when it is installed, and `web-visual-polish` follows the `web-design-playbooks` playbooks when that skill is installed.

## Example: the Chief of Staff skills

Seven skills cover framing a problem, ramping up, writing design docs and writing to people. Two of them bring one required skill along, and the rest install alone.

| Skill | Installs with it | Use it for |
| --- | --- | --- |
| [dealing-with-ambiguity](../skills/dealing-with-ambiguity/SKILL.md) | nothing | Turning a vague request into a problem statement with measurable success |
| [rapid-onboarding](../skills/rapid-onboarding/SKILL.md) | nothing | Getting up to speed on a role, team, codebase or domain |
| [design-docs](../skills/design-docs/SKILL.md) | nothing | Architecture and product design review documents |
| [personas](../skills/personas/SKILL.md) | nothing | Evidence-based user personas and a reviewer panel for a design doc |
| [voice-profile](../skills/voice-profile/SKILL.md) | nothing | Capturing how the user writes and applying it to drafts |
| [email-templates](../skills/email-templates/SKILL.md) | `voice-profile` | High-stakes work emails |
| [status-updates](../skills/status-updates/SKILL.md) | `voice-profile` | Weekly, monthly and quarterly updates |

Some of them pair with older skills. Each pairing is optional and applies only when both are installed:

- `dealing-with-ambiguity` with [recon](../skills/recon/SKILL.md): its breadth survey runs as the question triage, and each kind of question goes to the matching ticket type. With [grill-with-docs](../skills/grill-with-docs/SKILL.md), the questions only the user can answer are asked through its interview.
- `rapid-onboarding` with [deep-learning](../skills/deep-learning/SKILL.md): the knowledge graph's layers, tour and key files are the source material for the facts, pointers and concept map.
- `design-docs` with `personas`: user personas feed the product template, and reviewer personas pre-review the doc. [adversarial-review](../skills/adversarial-review/SKILL.md) reviews the design itself; `design-docs` checks that the document is complete enough to review.

```sh
# The email skill and the voice skill it requires, and nothing else
npm run skills:install -- --skill email-templates --agent codex

# Problem framing with multi-session planning (recon brings grill-with-docs)
npm run skills:install -- --skill dealing-with-ambiguity recon --agent codex
```

None of the seven is in a recorded contradiction. `dealing-with-ambiguity` asks the user only for answers that decide expensive or hard-to-reverse work, which [principle-never-block-on-the-human](../skills/principle-never-block-on-the-human/SKILL.md) already leaves with the human.

