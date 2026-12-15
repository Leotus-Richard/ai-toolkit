# Installation and updates

This repository distributes skill directories you can install one at a time, and uploadable archives. It reuses Vercel's external [Skills CLI 1.7.4](https://github.com/vercel-labs/skills/tree/v1.7.4); it does not implement another installer or promise native plugin registration. The one addition is a small script that works out which skills a skill requires and passes them to that CLI.

For a named role with all its procedures, build and extract a project profile bundle or upload a role to Perplexity Computer. [Default agents and model API usage](DEFAULT-AGENTS.md)

## Requirements

- Node.js **22.20.0 or newer** for the pinned CLI and repository tooling.
- An agent supported by the CLI, such as `codex`, `claude-code`, `gemini-cli`, `cursor`, `github-copilot` or `opencode`, for coding-agent installation.
- A Perplexity plan with Computer and any required organization permission for Perplexity imports.

Installing a skill makes its instructions and supporting files available. It does not create external accounts, grant credentials, start background agents, or establish that the host can perform every operation described by a workflow. Read the selected skill's `SOURCE.md` and applicable notices.

## Discover from GitHub

Run this in the project where you want to use the skills:

```sh
npx --yes skills@1.7.4 add Leotus-Richard/ai-toolkit --list
```

`--list` discovers available source skills without installing them. The `--yes` before the package name only suppresses npm's package-download prompt; skill selection remains interactive unless you also supply the CLI's own confirmation options.

The [catalog](CATALOG.md) is the repository's browsing view. Do not confuse source discovery with `skills list`, which lists skills already installed in the current scope.

## Install for an agent

Choose a named skill and target agent explicitly:

```sh
npx --yes skills@1.7.4 add Leotus-Richard/ai-toolkit --skill agent-workflow-graphs --agent codex
```

For another supported agent, substitute `--agent claude-code` or `--agent cursor`. The CLI also accepts more than one target, for example `--agent codex claude-code`. These names select the CLI's supported agent layouts; they do not install those agents or enable an account feature.

Installation is **project-scoped by default**. Add `--global` only when you want the selected skill available across projects in your user installation:

```sh
npx --yes skills@1.7.4 add Leotus-Richard/ai-toolkit --skill grill-with-docs --agent claude-code --global
```

The CLI normally offers linked installation. Use `--copy` when independent files are preferred or symlink support is unavailable, including some Windows configurations:

```sh
npx --yes skills@1.7.4 add Leotus-Richard/ai-toolkit --skill adversarial-review --agent cursor --copy
```

Copies do not change when you edit the repository checkout; update installed skills deliberately. Avoid `--all` unless you intend to select every skill and every available agent. The external [CLI command reference](https://github.com/vercel-labs/skills/blob/v1.7.4/docs/commands.md#skills-add) defines source formats, flags, authentication, and installation methods.

## Set up memory where you use the skills

After installing a learning skill, open the project you want to learn and choose where its knowledge should live. Use a project folder for a working notebook, a path such as `docs/memory.md` in the consuming repository for team-reviewed standards, or a project-specific `memory.md` in your personal notes for private learning. Choose the destination based on who should be able to read it. Skill installation scope (`--global` or project) is independent of that choice.

Give the agent this setup prompt, filling in the project and destination:

> Set up project memory for **[project]** at **[chosen destination]/memory.md**. Read the file if it exists and preserve its structure and my notes. If it is missing, initialize it there with the project name and sections for goals, how the system works, standards and exceptions, decisions, and open questions. Add only what we can support. At the end, tell me the exact path.

For future sessions, put the chosen path in the consuming project's agent instructions or in your **personal** instructions for that project. A team instruction can point to a shared repository-relative path. Keep a pointer to personal notes in your own settings. The Skills CLI installs the skill package. The setup prompt is a separate step run by the agent in the destination you choose.

Ask the agent to read that file before a learning task, check relevant entries against current sources, and update it with newly confirmed knowledge. Give each standard its scope, evidence link or file path, and last-verified date. Label an observed convention or open question explicitly. When evidence changes, revise the affected entry and keep any useful decision history. Store only material appropriate for the destination’s readers. If the host cannot write there, it can return a proposed edit for you to save.

## Skills that require other skills

You can install any one skill by itself, and most need nothing else. A few send the agent to another skill for part of their job. They list it under `requires` in `registry/skills.json`, and the [catalog](CATALOG.md#dependencies) shows each skill's requirements with a ready-made command.

The Skills CLI installs exactly the skills you name and does not follow requirements, so name them too:

```sh
npx --yes skills@1.7.4 add Leotus-Richard/ai-toolkit --skill recon --skill grill-with-docs --agent codex
```

From a checkout, `npm run skills:install` works that out for you. It adds whatever the named skills require, at any depth, says what it added, and passes every other option to the CLI unchanged:

```sh
npm run skills:install -- --skill recon --agent codex --copy
# Also installing grill-with-docs (required by recon).
```

| Option | Effect |
| --- | --- |
| `--print` | Prints the equivalent `npx` command for GitHub and installs nothing |
| `--with-related` | Also installs the skills the named ones mention as optional |
| `--ref <tag, branch or commit>` | Installs from the GitHub repository at that revision |
| `--source <path or owner/repo>` | Installs from somewhere other than this checkout |

Skills listed under `related` are optional. The text names them as companions or alternatives, and the skill works without them, so they are not installed unless you ask. `--with-related` goes one level only: it adds the named skills' related skills, not those skills' own related skills.

A skill that was renamed keeps its former names in the registry. `npm run skills:install` accepts a former name, installs the skill under its current name and says so:

```sh
npm run skills:install -- --skill interrogate --agent codex --copy
# interrogate is now named adversarial-review.
```

The Skills CLI does not read the registry, so `npx skills add` needs the current name. The [catalog](CATALOG.md#former-names) lists both. An installed copy keeps its old folder name until you remove it and install the skill again.

An upload ZIP cannot install anything, so each ZIP carries the skills it requires under `required-skills/`, and its `SKILL.md` ends with a list of where they are.

### From another project, without a checkout

The same command runs straight from GitHub, so a project that uses these skills, such as an agent, needs no copy of this repository. Run it in that project:

```sh
npx --yes github:Leotus-Richard/ai-toolkit#<tag or commit> --skill recon --agent claude-code --copy
```

`npx` fetches this repository's install command at that tag or commit. The command works out the required skills from the registry at that revision, then has the Skills CLI install them from GitHub at the same commit. One revision decides both, so the requirements and the skill text cannot drift apart. Leave out `#<tag or commit>` to use the default branch as it is at that moment.

- To take the skill text from a different revision than the command, add `--ref <tag, branch or commit>`.
- If the command cannot tell which commit it was fetched at, it says so and installs from the default branch.
- The project's `skills-lock.json` records the repository, the commit and a content hash for each installed skill, with no local paths, so it is safe to commit.
- To move to a newer revision, run the command again with the new tag or commit.
- Every other option works as it does from a checkout, including `--print` and `--with-related`.

This needs Git and Node.js 22.20.0 or newer on the machine, as the Skills CLI does.

### With npm 12 or newer

npm 12 refuses to fetch a package from Git unless you allow it, so the `npx --yes github:...` command above stops with `EALLOWGIT`. Add `--allow-git=root` before the package:

```sh
npx --yes --allow-git=root github:Leotus-Richard/ai-toolkit#<tag or commit> --skill recon --agent claude-code --copy
```

`root` allows Git for the package you name on that command and for nothing it depends on. It applies to that one command and changes no setting.

There are two ways to install without the flag. The Skills CLI is not affected by the restriction: npm fetches it from its registry, and the CLI fetches this repository itself.

Name the required skills yourself, pinned to a tag or commit. The [catalog](CATALOG.md#dependencies) lists what each skill requires:

```sh
npx --yes skills@1.7.4 add Leotus-Richard/ai-toolkit#<tag or commit> --skill recon --skill grill-with-docs --agent claude-code --copy
```

Or have a checkout of this repository work out that command for you, then run the line it prints in your project:

```sh
npm run skills:install -- --skill recon --agent claude-code --copy --ref <tag or commit> --print
# Also installing grill-with-docs (required by recon).
# npx --yes skills@1.7.4 add Leotus-Richard/ai-toolkit#<tag or commit> --skill recon --skill grill-with-docs --agent claude-code --copy
```

The Skills CLI run directly prints no contradiction notice, so check the [catalog](CATALOG.md#contradictions) when you install skills from both sides of one.

## Skills that contradict each other

A few skills give different guidance on the same point on purpose, because each serves its own goal. One says to proceed without asking on reversible work, for example, and another runs an interview whose output is the user's answers. Both can be installed together. The pairs are recorded under `contradictions` in `registry/skills.json`, and the [catalog](CATALOG.md#contradictions) lists each one with the rule that says which guidance applies when.

Each skill in a contradiction carries that rule in its own `SKILL.md`, so an agent with both installed can tell which guidance to follow. The install command also prints the rule when one selection holds skills from both sides:

```sh
npm run skills:install -- --skill principle-never-block-on-the-human grill-with-docs --agent codex
# Contradiction (Asking the user or proceeding): principle-never-block-on-the-human and grill-with-docs give different guidance on purpose. Proceed without asking on reversible choices ...
```

The notice does not stop the install. It covers the skills named in that command and the skills they require, from a checkout or through `npx`. It cannot see skills an earlier command installed, and the Skills CLI run directly prints nothing, so check the catalog before adding a skill to a project that already has some.

## Use a local checkout

Clone the repository and install its locked development dependencies:

```sh
git clone https://github.com/Leotus-Richard/ai-toolkit.git
cd ai-toolkit
npm ci
npm run skills:list
```

The repository scripts run the pinned local CLI:

```sh
npm run skills:install -- --skill agent-workflow-graphs --agent codex --copy
npm run skills:check
npm run skills:update -- agent-workflow-graphs --project
```

`skills:install` also adds the skills the named ones require. These commands operate in the checkout's current project scope unless a scope option says otherwise. To install the checkout's skills into a different project, run the CLI from that target project and give the skill directory as a source:

```sh
npx --yes skills@1.7.4 add ../ai-toolkit/skills --skill agent-workflow-graphs --agent codex --copy
```

Adjust the source path to the actual checkout location. Keep canonical source changes under `skills/`; local agent installation directories and this repository's installation lock are ignored.

## Check and update installed skills

From the project where the skills were installed:

```sh
npx --yes skills@1.7.4 list --agent codex
npx --yes skills@1.7.4 check
npx --yes skills@1.7.4 update agent-workflow-graphs --project
```

Use `--global` for an intentionally global update. `check` is a read-only availability check; `update` changes installed skill files. Neither command regenerates this repository's catalog or updates its source skills. Review relevant upstream/source changes before relying on a changed workflow.

The GitHub shorthand follows the repository's selected default revision. For a reproducible installation, select a published tag or exact commit through a supported Git URL/tree source and record that source in your project. Do not assume that a moving branch is a release pin.

Vercel documents `DISABLE_TELEMETRY=1` or `DO_NOT_TRACK=1` to disable telemetry and security-audit requests. Use the appropriate environment-variable syntax for your shell. The [upstream troubleshooting guide](https://github.com/vercel-labs/skills/blob/v1.7.4/docs/troubleshooting.md) documents this behavior.

## Perplexity Computer upload

Build the ZIPs from a checkout with `npm run build`; releases do not attach them. Output is `dist/perplexity/<name>.zip`, with `SKILL.md` at the archive root alongside that skill's own references and notices. A skill that requires other skills carries them under `required-skills/`.

The [official Perplexity instructions](https://www.perplexity.ai/help-center/en/articles/13914413-how-to-use-computer-skills), checked 29 October 2026, accept a Markdown file directly or a ZIP containing root `SKILL.md`. The manifest must have YAML `name` and `description`; uploads and extracted ZIP contents are capped at 20 MB, with at most 100 files. A name uses 1–64 lowercase letters, digits, or hyphens, with no leading, trailing, or consecutive hyphens; descriptions are capped at 1,024 characters.

To import:

1. Open **Plugins** in Perplexity Computer.
2. Select **Add custom → Upload plugin or skill**.
3. Choose an individual `<name>.zip`.
4. Open its Installed entry and confirm the name and description.

If Plugins is not shown yet, use **Customize → Skills → Create skill → Upload skill**. Keep the individual archive zipped. Do not rename a PDF or text attachment to `.zip`.

The build also writes `dist/ai-skills-perplexity-collection.zip`, an outer bundle of every skill ZIP. **Extract it first**, then upload the individual ZIPs inside `perplexity/`. The outer archive has no root `SKILL.md` and is not a single importable skill. It also carries the catalog and manifest for browsing. Each individual ZIP is complete on its own: a skill that requires another carries it under `required-skills/`, so no sibling upload is needed.

## Verify built packages

The build writes `dist/perplexity/manifest.json` and `dist/SHA256SUMS`. Checksums use **file basenames**, so place the files listed by the checksum file in one directory before checking the complete set:

```sh
# Linux
sha256sum --check SHA256SUMS

# macOS
shasum --algorithm 256 --check SHA256SUMS
```

For a selected file in PowerShell, compute its hash and compare it with that file's line in `SHA256SUMS`:

```powershell
Get-FileHash -LiteralPath '.\recon.zip' -Algorithm SHA256
Get-Content -LiteralPath '.\SHA256SUMS'
```

The build layout nests individual ZIPs under `dist/perplexity/`, while the checksum file lists basenames. Do not run a basename-based full check from `dist/` and interpret missing nested files as corrupt. A passing checksum verifies the bytes, not the workflow's behavior in an agent.

## Packaging and releases

Run `npm run validate`, `npm run catalog:check`, `npm test`, and `npm run build` before distributing packages. `generated/catalog.json` and `docs/CATALOG.md` are generated source artifacts; `dist/` is disposable build output.

A release is source only. Pushing a `v*` tag runs the checks and then creates a GitHub release from that tag with generated notes. GitHub attaches its source code archives; no built ZIP, manifest or checksum file is attached. A manual run of the release workflow keeps the built packages as an Actions artifact for review.

To cut a release:

1. Set `version` in `package.json` and `package-lock.json` to the new version in a pull request, and merge it.
2. Tag that commit `v<version>` and push the tag. The workflow stops if the tag and the version in `package.json` differ.

Consumers install by tag, for example `npx --yes skills@1.7.4 add Leotus-Richard/ai-toolkit#<commit> --skill <name>`, naming any skills it requires as well. This automation does not install skills for consumers or certify host-specific behavior.
