# AI Toolkit

Build a workflow from portable skills, use a default role, or install a specialized agent into a project.

| Goal | Start here |
| --- | --- |
| Install a skill and its dependencies | [Skill catalog](docs/CATALOG.md) · [Installation](docs/INSTALLATION.md) |
| Use a role such as SRE, architect or reviewer | [Default profiles](docs/DEFAULT-AGENTS.md) |
| Install a bug fixer, performance reviewer or optimizer | [Agent catalog](agent-kit/docs/CATALOG.md) · [Agent installer](agent-kit/README.md) |

Preview a project installation from a checkout with Node.js 22.20.0 or newer.

```sh
npm ci
npm run agents:install -- --agent bug-fixer --target openai --print
npm run skills:install -- --skill recon --agent codex --print
```

This repository continues [AI-SKILLS](https://github.com/Leotus-Richard/AI-SKILLS) and [agents](https://github.com/Leotus-Richard/agents). See [migration and compatibility](docs/MIGRATION.md) for the old and new commands.

[Choose an engineering workflow](docs/WORKFLOWS.md) for examples of building an API, reviewing changes, investigating incidents and evaluating skills.

Skills live in a flat `skills/<name>/` layout. The [catalog](docs/CATALOG.md) groups them by workload and links to their instructions, references, and provenance. The [registry](registry/skills.json) records category and source metadata, the skills a skill requires or names as related, and the skills that contradict each other on purpose; descriptions stay in each `SKILL.md`. [Using skills together](docs/COMPOSITION.md) explains those links.

## Use a default agent

Choose Site Reliability Engineer (SRE) for a service incident, recovery assessment or error-budget review. Pair SRE with Spec Architect to compare availability and disaster recovery options and carry service and business measures into operation. Use the Technical Program/Project Manager (`tpm`) for charters, milestone forecasts, risks and evidence-backed status. Other roles cover rapid onboarding, project deep learning, deep review, recursive repair, Terraform and Bicep, specification design, verification, CI triage and skill evaluation. Build project profiles for Codex, Claude Code, Gemini CLI, Cursor, GitHub Copilot or OpenCode, upload a role to Perplexity Computer, or run one against a model API. [Choose and invoke an agent](docs/DEFAULT-AGENTS.md)

## Use a skill

Use the external [Vercel Skills CLI](https://github.com/vercel-labs/skills/tree/v1.7.4) to discover and install this library. Node.js **22.20.0 or newer** is required. The repository pins CLI version `1.7.4` rather than maintaining a separate installer.

```sh
# List available skills without installing
npx --yes skills@1.7.4 add Leotus-Richard/ai-toolkit --list

# Install one skill into the current project for Codex
npx --yes skills@1.7.4 add Leotus-Richard/ai-toolkit --skill agent-workflow-graphs --agent codex
```

Each skill installs on its own. A few require another skill, and this command adds whatever the named skills require. Run it in the project that will use them, pinned to a tag or commit:

```sh
npx --yes github:Leotus-Richard/ai-toolkit#<tag or commit> --skill recon --agent claude-code
```

The [catalog](docs/CATALOG.md#dependencies) lists each skill's requirements, and `npm run skills:install` does the same from a checkout.

npm 12 and newer refuse to fetch a package from Git by default, so that command stops with `EALLOWGIT` there. Add `--allow-git=root` before the package:

```sh
npx --yes --allow-git=root github:Leotus-Richard/ai-toolkit#<tag or commit> --skill recon --agent claude-code
```

[Installation](docs/INSTALLATION.md#with-npm-12-or-newer) says what the flag does and how to install without it.

The CLI also supports agents such as `claude-code` and `cursor`. Installation is project-scoped by default; `--global` selects the user scope, and `--copy` uses independent files instead of links. See [installation](docs/INSTALLATION.md) for local checkout commands, updates, Windows considerations, and Perplexity imports.

These are reusable skill files. This repository does not promise native plugin registration, a hosted tool server, or identical tool capabilities across agents. Installing instructions is separate from having the files, tools, account access, and context that a task requires.

## Perplexity Computer

Build the upload ZIPs from a checkout with `npm run build`, then upload a skill's ZIP from `dist/perplexity/` through **Plugins → Add custom → Upload plugin or skill**. Each generated ZIP has `SKILL.md` at its archive root. If the older interface is shown, use **Customize → Skills → Create skill → Upload skill**. The current [official upload requirements](https://www.perplexity.ai/help-center/en/articles/13914413-how-to-use-computer-skills) are documented in the installation guide.

A release carries the source only: the tag, its notes, and the source code archives GitHub attaches. No built ZIP is attached, because the skills are meant to be edited as source and installed by tag.

## Work on the library

```sh
npm ci
npm run validate
npm run catalog:check
npm test
npm run build
```

Run `npm run catalog` after changing skill metadata or the registry. It regenerates `generated/catalog.json` and `docs/CATALOG.md`. Build output goes to `dist/`; source skills remain the canonical files.

CI runs validation, catalog checks, tests, and packaging with Node `26.13.1` (the current LTS) on self-hosted ARM64 Linux runners only, and repeats them on Linux with Node `22.20.0`, the minimum supported version. Every skill change is also scanned by NVIDIA SkillSpector and graded by SkillEvaluator; see [skill evaluation](docs/SKILL-EVALUATION.md) for the pipeline, runner setup, and how to measure whether a skill actually helps. Tests include isolated installer checks; routine validation must not change the contributor's global skills. A pushed `v*` tag runs the same checks and then publishes a source-only GitHub release; a manually dispatched release workflow keeps the built packages as an Actions artifact for review.

Each skill is versioned on its own; see [versioning](docs/VERSIONING.md) for the bump rules and how tested models are recorded. Read [CONTRIBUTING.md](CONTRIBUTING.md) before adding or adapting a skill.

## Sources and licenses

Repository scaffolding and original contributions use [Apache-2.0](LICENSE). Imported and adapted skills retain the notices shipped in their own folders; the root license does not replace them. See [NOTICE](NOTICE), [provenance](docs/PROVENANCE.md), and each skill's `SOURCE.md` and license files.

Graph Engineering retains the user-supplied publication-attribution caveat; this repository does not assert independent verification of that publication.
