# Moving to AI Toolkit

The default branch includes both original main histories. The skill library and default profiles stay at the root. The standalone agent installer lives under [agent-kit](../agent-kit/README.md). Keep using the original repository URLs for historical pins. Use a toolkit commit for new installs.

| Previous entry point | Toolkit equivalent |
| --- | --- |
| AI-SKILLS skill installer | `npm run skills:install -- --skill recon --agent codex --print` |
| AI-SKILLS default profiles | [Build and use a profile](DEFAULT-AGENTS.md) |
| agents project installer | `npm run agents:install -- --agent bug-fixer --target openai --print` |
| agents/bug-fixer/AGENT.md | [agent-kit/agents/bug-fixer/AGENT.md](../agent-kit/agents/bug-fixer/AGENT.md) |
| Separate agent checks | Root validation, catalog checks and tests run both packages |

From a checkout, run `npm ci` first. From a consuming project, replace REVISION with a reviewed toolkit commit.

```sh
npx --yes github:Leotus-Richard/ai-toolkit#REVISION --skill recon --agent codex --print
npx --yes github:Leotus-Richard/ai-toolkit#REVISION agents --agent bug-fixer --target openai --print
```

Review the preview before removing `--print`. The agent installer recognizes files it marked before the move. Unmarked files still require explicit replacement. The agent target `openai` selects Codex. The skills CLI calls that host `codex`. The agent target `gemini` follows the [Antigravity adapter](../agent-kit/docs/TARGETS.md), while the default profile builder targets Gemini CLI.

## CI and releases

Jobs use [private Linux runners](SKILL-EVALUATION.md#self-hosted-runner-setup). A matching runner must register with this repository. Jobs queue if none are available. Fork pull requests do not run on these machines.

- Pushes to main and same-repository pull requests run validation on both supported Node versions, tests, catalog checks, dependency verification and packaging. Skill checks run separately.
- A manual Release run builds a review artifact. A pushed version tag matching the root package version publishes a source-only GitHub release after validation. Existing releases stay with the original repositories.
- The live evaluation workflow requires separately configured model access. CI does not depend on live model calls.
