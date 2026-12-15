# Skill evaluation

This library checks every skill with two NVIDIA tools, on self-hosted ARM64 Linux runners:

- **[SkillSpector](https://github.com/NVIDIA/SkillSpector)** is a security scanner for agent skills. It looks for prompt injection, data exfiltration, excessive agency, persistence, risky scripts and similar patterns.
- **[SkillEvaluator](https://github.com/NVIDIA/SkillEvaluator)** grades skills in three tiers. Tier 1 covers static quality, schema, harness compatibility and security. Tier 2 finds duplicated or overlapping guidance. Tier 3 measures **Skill Lift**: real agents attempt eval cases with and without the skill, and the difference shows whether the skill actually helps.

Tier 1 and the PR scan need no model at all. Tier 2, Tier 3 and SkillSpector's LLM analysis need one. By default that's [open-weight models in LM Studio](#local-open-weight-models-with-lm-studio) on the runner host, with no cloud calls. A cloud provider key also works.

## Pipeline

| Workflow | Trigger | Runner | Gate |
| --- | --- | --- | --- |
| `validate.yml` | PR, push to `main`, manual | Self-hosted. Fork PRs: not run | Blocking |
| `validate.yml` → Search evals (offline fixtures) | PR, push to `main`, manual | Self-hosted. Fork PRs: not run | Fails on research grading regressions in synthetic account and market cases |
| `skill-checks.yml` → SkillSpector | PR, push, manual | Self-hosted | **Blocking** on any active finding not in `.skillspector-baseline.yaml` |
| `skill-checks.yml` → SkillEvaluator Tier 1 | PR (changed skills), push and manual (all) | Self-hosted, native install | Advisory until `SKILL_TIER1_ENFORCE=true` |
| `skill-checks.yml` → PR comment | PRs from this repository | Self-hosted | Posts both results as one PR comment, updated on each push. The job that writes it never runs PR code |
| `validate.yml` → Skill versions | PRs | Self-hosted. Fork PRs: not run | **Blocking.** A changed skill needs a version bump and an expected-behavior entry ([versioning](VERSIONING.md)) |
| `skill-eval.yml` | Manual; weekly if `SKILL_EVAL_SCHEDULED=true` | Self-hosted, Docker sandboxes, LM Studio or a cloud provider | Advisory. Produces reports |
| `release.yml` | `v*` tag, manual | Self-hosted | Blocking |

Tool versions are pinned: SkillSpector `v2.13.6` by commit for the standalone scan, and SkillEvaluator `1.0.1` from PyPI. SkillEvaluator 1.0.1 runs its own pinned SkillSpector `2.13.4` and Gitleaks `8.30.0`. Because the two SkillSpector versions flag slightly different things, `.skillspector-baseline.yaml` applies to both. Update the versions deliberately, in their own commit.

**Why Tier 1 is installed natively, not run from NVIDIA's image.** NVIDIA's reviewed Tier 1 image (`ghcr.io/nvidia/skillevaluator-tier1`) is built for amd64 only, and these runners are ARM64. Running it would need QEMU emulation on the runner, which is slow and changes host kernel settings. The native install runs the same checks; only its scanner versions differ.

## Self-hosted runner setup

The workflows target the labels `["self-hosted","linux","ARM64","ai-skills"]`, which match the `ai-skills-mac-1` and `ai-skills-mac-2` runners. Labels match regardless of case. If you add runners with other labels, set the repository variable `SELF_HOSTED_RUNNER_LABELS` (a JSON array) in **Settings → Secrets and variables → Actions → Variables**.

The runners are ARM64 Linux VMs on Apple Silicon Macs. Each runner VM needs:

- `git`, `curl`, and a working `python3`. `actions/setup-python` and `actions/setup-node` download ARM64 toolchains into the runner tool cache.
- **Docker inside the VM**, usable by the runner user without `sudo` (`sudo usermod -aG docker <runner-user>`, then restart the runner service). Only Tier 3 needs it, to start agent sandboxes.
- The **GitHub CLI** (`gh`), only for `release.yml` publishing.
- Outbound access to `pypi.org` and `github.com`, which also covers the Gitleaks and SkillSpector downloads. Tier 3 also needs access to LM Studio on the Mac.
- Disk space for Tier 3 sandbox images. Prune them now and then with `docker system prune`.

**Security.** This repository is public. Self-hosted runners execute whatever the workflow checks out, so:

- Every self-hosted job runs only for pushes, manual runs, and PRs from branches in this repository. Fork PRs get no automatic checks. To check one, a maintainer reviews the change, pushes it to a branch in this repository, and the checks run there.
- In **Settings → Actions → General**, also set *Fork pull request workflows from outside collaborators* to **Require approval for all outside collaborators**.
- Use a dedicated, non-admin runner user. Consider ephemeral runners (`--ephemeral`) so each job starts clean.

## Repository settings

| Name | Kind | Purpose |
| --- | --- | --- |
| `SELF_HOSTED_RUNNER_LABELS` | Variable | JSON array of runner labels. Optional |
| `SKILL_TIER1_ENFORCE` | Variable | `true` makes Tier 1 failures block merges |
| `SKILL_MIN_SCORE` | Variable | Tier 1 minimum quality score. Default `70` |
| `SKILL_EVAL_PROVIDER` | Variable | Provider for scheduled live runs: `lmstudio` (default), `nv_build`, `anthropic` or `openai` |
| `SKILL_EVAL_SCHEDULED` | Variable | `true` enables the weekly live evaluation |
| `LOCAL_LLM_BASE_URL` | Variable | LM Studio's address as seen from Docker. Default `http://host.docker.internal:8105/v1` |
| `LOCAL_LLM_MODEL` | Variable | LM Studio model ID for the evaluator, judge and SkillSpector. Required for `lmstudio`. Recommended: `nvidia/nemotron-3.5-super-vl` |
| `LOCAL_AGENT_MODEL` | Variable | LM Studio model ID for the Tier 3 agent. Defaults to `LOCAL_LLM_MODEL`. Recommended: `qwen/qwen3.6-35b-a3b` |
| `LOCAL_EMBEDDING_MODEL` | Variable | LM Studio embedding model ID. Required for Tier 2. Use `text-embedding-nomic-embed-text-v1.5` |
| `LOCAL_LLM_ALLOW_HTTP_HOSTS` | Variable | Hosts SkillEvaluator may call over plain HTTP. Defaults to the host in `LOCAL_LLM_BASE_URL` |
| `LOCAL_N_CONCURRENT` / `LOCAL_TIMEOUT_MULTIPLIER` | Variable | Tier 3 parallel trials (default `1`) and timeout scaling for slower local inference (default `3`) |
| `LOCAL_LLM_API_KEY` | Secret | Only if you turned on authentication in LM Studio |
| `NVIDIA_API_KEY` / `ANTHROPIC_API_KEY` / `OPENAI_API_KEY` | Secret | Cloud providers only. Only the one matching the provider is needed. Anthropic has no embeddings API, so Tier 2 is skipped with it |

## Local open-weight models with LM Studio

Everything model-backed can run on LM Studio on the Mac that hosts the runners. Both tools treat LM Studio as an OpenAI-compatible server: SkillEvaluator uses its `openai-compatible` provider and SkillSpector its `openai_compatible` provider.

### Which models to use

Three roles need a model. Use different model families for the agent and the judge, so the judge isn't grading its own family's habits.

| Role | Variable | Recommended | Why | Lighter pair if memory is tight |
| --- | --- | --- | --- | --- |
| Evaluator, judge, SkillSpector | `LOCAL_LLM_MODEL` | `nvidia/nemotron-3.5-super-vl` | Same family as SkillEvaluator's own defaults. It picks Nemotron 3.5 Super-VL 120B-A12B for its heavier agent and Nemotron 3 Super as its OpenAI-compatible judge. It's the strongest model in the library, and with 12B active parameters it's still usable on Apple Silicon | `openai/gpt-oss-20b` |
| Tier 3 agent (OpenCode) | `LOCAL_AGENT_MODEL` | `qwen/qwen3.6-35b-a3b` | Reliable tool calling over Chat Completions and long context. With 3B active parameters it's fast, which matters at 60+ agent runs per skill. It's the same size class as NVIDIA's own default agent, Nemotron 3.5 Lightning 30B-A3B | `qwen/qwen3.6-35b-a3b` |
| Tier 2 embeddings | `LOCAL_EMBEDDING_MODEL` | `text-embedding-nomic-embed-text-v1.5` | The only embedding model installed | same |

Alternatives worth a comparison run: `zai-org/glm-4.7-flash` as the agent (also a fast mixture-of-experts model tuned for agents), and `bytedance/seed-oss-36b` or `google/gemma-4-31b` as the judge. Skip the small R1 distills, the 7–8B and micro models, and the vision, omni and language-specific variants. They are weak at tool use or judging. Also skip `phi-4`: its context is too short for an agent.

**Memory.** The recommended pair needs roughly 70 GB (judge, 4-bit) plus 20 GB (agent) of unified memory, plus context cache, with both loaded. If that doesn't fit, LM Studio swaps models between every agent step and judgement, which is very slow. Use the lighter pair instead (about 35 GB).

### How the pieces connect

```text
Mac (macOS)                          Docker on the Mac
┌───────────────────────┐            ┌──────────────────────────────────┐
│ LM Studio :8105       │◀── HTTP ───│ runner: evaluator, judge,        │
│                       │  host.     │         embeddings, SkillSpector │
│                       │  docker.   │ Tier 3 agent containers          │
│                       │◀─internal──│                                  │
└───────────────────────┘            └──────────────────────────────────┘
```

Inside a container, `localhost` is the container, not the Mac. Docker Desktop's `host.docker.internal` resolves to the Mac from every container, so the runner and the agent containers share one URL, and the traffic never leaves the Mac. That's the default: `http://host.docker.internal:8105/v1`. Because Docker Desktop forwards that name to the Mac's own interfaces, LM Studio doesn't need **Serve on Local Network**, which would expose it to your LAN.

Containers started inside the runner may not resolve that name even though the runner does. The workflow checks this first. When a container cannot resolve the name, the run switches to the address the runner resolves it to and says so in a notice. When a container cannot reach LM Studio at all, the run stops there and prints what the container saw.

If you later serve models from a different machine on your tailnet, set `LOCAL_LLM_BASE_URL=http://<its-100.x-IP>:<port>/v1`. Use the IP, not the MagicDNS name, since containers often can't resolve MagicDNS. Restrict the port in your Tailscale access controls.

SkillEvaluator refuses plain HTTP to hosts other than localhost unless they are allow-listed. The workflow allow-lists the host in `LOCAL_LLM_BASE_URL`. That host is either local to the Mac or a WireGuard-encrypted tailnet peer, which SkillEvaluator's docs name as the intended exception.

### Setup on the Mac

1. **Load the models with enough context.** LM Studio loads models with a short default context, which is too small for an agent that reads a skill and tool output. Load the agent and judge with at least 32k context, for example `lms load qwen/qwen3.6-35b-a3b --context-length 32768`. You can also set it in each model's load settings, or turn on just-in-time loading with that default.
2. **Set the three model variables** in the table above. Copy IDs exactly as `lms ls` prints them.
3. If you turn on API-key authentication in LM Studio, store the key as the `LOCAL_LLM_API_KEY` secret.

Before running anything, the workflow lists LM Studio's models from the runner, checks that the configured IDs exist, and checks that a throwaway container can reach the server. It fails with a specific message when any check doesn't pass.

### What to expect from local models

- Scores depend on the judge and the agent. Compare Skill Lift only between runs that use the same models; the run summary records them, and the [catalog](CATALOG.md#tested-with) lists each model's result for a skill's current version. A skill that helps a small model may matter less to a frontier model, and the reverse.
- A weak judge gives noisy verdicts. Use the strongest model you can for `LOCAL_LLM_MODEL`, even if the agent model is smaller.
- One Mac handles requests largely one at a time, so Tier 3 runs trials one by one (`LOCAL_N_CONCURRENT=1`). Ten cases × 3 attempts × 2 arms is 60 agent runs. Start with `n-attempts` 1 on one skill to check the setup works. The first run here took 1 hour 52 minutes for 12 cases at 1 attempt.
- One lost attempt costs the whole comparison: the evaluator reports no lift for a run where either side is incomplete. If attempts time out, raise `LOCAL_TIMEOUT_MULTIPLIER` before running again.
- Agent containers still need internet access to install OpenCode, but no model traffic leaves your network. Whether OpenCode's installer in Harbor's sandbox works on ARM64 Linux hasn't been checked yet. The first Tier 3 run will show it.

## How to improve a skill with these tools

Treat each imported or new skill as a candidate, not a finished asset. Work through the tiers in order, because each answers a different question.

### 1. Make it safe (SkillSpector): blocking

Run `skillspector scan skills/<name> --no-llm`. Fix real findings in the skill text. Imported skills often carry instructions that read like agent persistence, exfiltration or over-broad tool use. Accept a false positive only by adding a narrow rule to `.skillspector-baseline.yaml` with a `reason`. Rule paths are relative to the skill folder. For a deeper pass before adopting a third-party skill, run without `--no-llm` (or run `skill-eval.yml`) to add semantic analysis.

### 2. Make it load and read well (Tier 1)

Run `skillevaluator quality-check skills/<name>` and `skillevaluator harness-check skills/<name>`. Harness Check tells you whether Claude Code, Codex, Copilot CLI, OpenCode, Hermes and OpenClaw will actually load the skill. Description length, name rules and folder conventions differ between them. The quality score highlights missing structure that agents rely on: purpose, prerequisites, examples, limitations and troubleshooting.

### 3. Remove duplication (Tier 2)

Run `skill-eval.yml` with tiers `2`. Inside a skill, repeated guidance wastes context. Across the library, overlapping skills compete for the same trigger, so the agent picks the wrong one or loads both. Sharpen the `description` of overlapping skills so each states when *not* to use it, or merge them.

### 4. Prove it helps (Tier 3): the step that matters most

A skill can score 95 on static quality and still make agents worse. Tier 3 is the only check that measures impact.

1. Write an eval dataset in `evals/<name>/evals.json` (see the [agile-work-hierarchy example](../evals/agile-work-hierarchy/evals.json)). Use at least 10 cases with at least 1 negative case (`"expected_skill": null`), and outcome-based `assertions` that an agent *without* the skill could also satisfy. Never assert that the agent "used the skill". `skillevaluator tier3 create-eval-dataset --no-llm` only produces a weak starter. Write the realistic requests your users actually send, including the mistakes the skill exists to prevent.
2. Validate it locally: `node scripts/stage-evals.mjs <name>`, then `skillevaluator tier3 validate .tmp/eval-skills/<name> --strict`.
3. Run `skill-eval.yml` for that skill. Read the lift. Positive lift on the cases you care about means keep the skill. Zero or negative lift means the skill is noise or actively misleads. Look at the failing trials and change the skill text, not the evals.
4. Re-run after each edit and compare with `skillevaluator tier3 history` / `compare-versions`. `skillevaluator tier3 feedback` explains a run's failures and suggests edits.

Before reading a lift as a verdict on a skill, hold the run to the evidence floor in [`evaluate-skill`](../skills/evaluate-skill/SKILL.md): a noise run with two identical arms, at least four attempts per case, counterbalanced arm order, one verdict per host model, and infrastructure failures set aside. `skill-eval.yml` defaults to three attempts and has no noise run, so a default run is below that floor. Report it as a smoke test: it shows that the setup works and how each case went, not that the skill helps.

Eval datasets live in `evals/<skill>/`, outside `skills/`, so release ZIPs stay unchanged. `scripts/stage-evals.mjs` overlays them into a temporary copy, where SkillEvaluator expects `<skill>/evals/`.

### Adopting a skill from elsewhere

1. Copy it into `skills/<name>/` with its license and a `SOURCE.md` (see [CONTRIBUTING](../CONTRIBUTING.md)), and open a PR. SkillSpector and Tier 1 run automatically.
2. Fix or baseline security findings. Address Tier 1 structure findings.
3. Add `evals/<name>/evals.json` and run Tier 3. Adopt the skill only if it shows lift. Otherwise adapt it until it does, or drop it.
4. Run Tier 2 against the library to check that it doesn't overlap an existing skill.

## Baseline on 2026-11-23

First local run against `main` (`1ee5bc7`), using the same native SkillEvaluator 1.0.1 setup and baseline that CI uses:

| Skill | Tier 1 quality | Harness (6 agents) | SkillSpector | Tier 1 verdict |
| --- | --- | --- | --- | --- |
| agile-work-hierarchy | 86.8 (B) | all load | 2 false positives (baselined) | INCOMPLETE |
| enterprise-agent-architecture | 88.5 (B) | all load | clean | pass |
| graph-engineering (now `agent-workflow-graphs`) | 88.5 (B) | all load | clean | pass |
| grill-with-docs | 89.0 (B) | all load | clean | pass |
| wayfinder (now `recon`) | 91.5 (A) | all load | clean | pass |

The baselined false positives are both in `agile-work-hierarchy`:

- `references/execution.md`: "Read the saved state" (post-write readback) was flagged as session persistence.
- `references/github.md`: the documented `DELETE …/sub_issue` endpoint was flagged as tool misuse. Only SkillSpector 2.13.4 flags this one.

The INCOMPLETE result is a scanner coverage gap, not a vulnerability. In `agile-work-hierarchy/scripts/validate-plan.mjs`, the static parser can't fully resolve some strings built at run time (`static_parse_limit`). Tier 1 stays advisory until that's resolved, for example by restructuring the script or by a SkillSpector fix. After that, set `SKILL_TIER1_ENFORCE=true`.

NVIDIA's amd64 image, which uses a different SkillSpector build, also marked `grill-with-docs` INCOMPLETE. Lines 58 and 123 of its `SKILL.md` mention files the skill *creates* (`GLOSSARY.md`, `docs/adr/0001-slug.md`). The native setup does not flag them.

Common quality findings across all five skills: no `metadata.author` / `metadata.tags` frontmatter, descriptions longer than the 200-character recommendation (`enterprise-agent-architecture` is 853), and no Limitations or Troubleshooting sections. No skill has a Tier 3 dataset yet apart from the starter for `agile-work-hierarchy`, so **no skill's actual lift has been measured**.

## Tier 1 medium findings on 2026-12-04

A local Tier 1 run over all 65 skills, with SkillEvaluator 1.0.1 and the baseline CI uses, reported 140 medium findings in 56 skills. Most were a missing `## Instructions` or `## Examples` heading. After the fixes in that day's versions the same run reports one:

- `gpui`: "Skill name very short". The check wants five characters or more. The skill was later renamed `gpui-desktop-ui`, which is long enough; the run has not been repeated locally since.

One finding was accepted instead of reworded, with a reviewed rule in `.skillspector-baseline.yaml`: a scanner match in the upstream copy that `decision-trail` (then `show-me-your-work`) keeps byte for byte. Text the PII check read as phone numbers (CSS `unicode-range` values and sample phone formats) was rewritten, because a PII waiver expires after a year and is tied to one line.

## Tier 1 low findings closed on 2026-12-04

Three low findings from the same run were closed in that day's later versions.

**Prerequisites and Troubleshooting.** 57 skills had neither section, and each absence cost five points on the reliability score. Every skill now has both. A workflow skill lists the inputs, tools and access it needs, and a table of failures it can really hit. The 24 principle skills need nothing installed, so their Prerequisites section is one line, and their Troubleshooting table lists the common ways the principle is misapplied, each corrected from the principle's own rules. That text is this library's, not upstream's, and each `SOURCE.md` says so.

**`LICENSE.txt` and `SOURCE.md` at the skill root.** Tier 1 reported both as unexpected files in all 65 skills, and `NOTICE.md` in `web-design-playbooks` (then named `impeccable`). The layout stays as it is:

- A license at the root of a package is the common convention, and `scripts/validate.mjs`, the archive build and their tests require both files there.
- Moving them into `references/` would be a version bump for all 65 skills, would change every in-skill pointer to `LICENSE.txt`, and would place a license among the files an agent is told to read.

The Tier 1 job in `skill-checks.yml` sets `SKILLEVALUATOR_SCHEMA_ALLOWED_DIRS` to `LICENSE.txt,SOURCE.md,NOTICE.md`, which adds those names to the evaluator's list of expected entries. The variable is meant for folder names, but the check compares names only. Set the same variable for a local run to get the result CI gets:

```sh
SKILLEVALUATOR_SCHEMA_ALLOWED_DIRS=LICENSE.txt,SOURCE.md,NOTICE.md skillevaluator tier1 skills/<name> --no-llm
```

One related finding is accepted and stays visible. The Hermes harness check reports, as information, that Hermes loads only a skill's `references/`, `templates/`, `assets/` and `scripts/` folders. On that host the license and provenance notes do not travel with the skill. The notes remain in this repository and in every archive built from it.

