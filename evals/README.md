# Draftail skill evaluations

Three focused coding tasks derived from real integrations, evaluated with Harbor 0.23.0. These are extracted exercises, not patches against full application checkouts. The runtime matches the playground: Draftail 2.0.1, Draft.js 0.10.5, React 16.14.0. The Docker image uses its own npm lockfile in `evals/runtime` so it can install the editor dependencies independently of the website’s pnpm workspace.

| Task               | Real-world source                                               | Behavior graded                                                                         |
| ------------------ | --------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| Wagtail chooser    | `client/src/components/Draftail/sources/ModalWorkflowSource.js` | Selection-preserving links, explicit title replacement, cancellation, entity data, undo |
| Playground entity  | `src/utils/createEntity.ts`                                     | Caret insertion, forward/backward replacement, mutability, ranges, formatting, undo     |
| Playground refresh | `src/extensions/MaxLength/MaxLength.tsx`                        | Recompute every block's decorations while retaining selection and both history stacks   |

Source revisions inspected: Wagtail `ae4a16dee644638019dd508b448a5315000745f7`, playground `d16e6afeb6a532a28141a92d6b3ce4dbde7c8112`. Fixtures and solutions are newly written reductions of these workflows. Documentation comes from this repository's current `docs/`; record this repository's commit and any diff with results.

## Prepare and validate

Install Docker and Harbor (`uv tool install harbor==0.23.0`). From the repository root:

```sh
node evals/prepare.mjs
harbor run -p evals/generated/baseline -a oracle -o evals/jobs/oracle
harbor run -p evals/generated/baseline -a nop -o evals/jobs/nop
harbor run -p evals/generated/docs+skill -a oracle -o evals/jobs/docs-skill-oracle
```

Oracle should pass all three tasks; nop should fail all three. Both are necessary: a passing oracle alone does not prove the verifier rejects missing implementations. Tests execute the submitted functions against real Draft.js objects and write binary rewards, with TAP diagnostics in `tests.log`. No model judge or API key is needed for these checks.

## Measure the skill

The generator produces four variants for comparison.

- `baseline`: dependencies and task only.
- `docs`: the same, plus selected local documentation directories.
- `skill`: the same, plus the self-contained [Draftail skill](../skills/draftail/SKILL.md).
- `docs+skill`: both resources.

Every arm gets identical instructions, tools, dependencies, and AGENTS.md. Only reference files change. Tests, solutions, and this evaluation documentation are outside the Docker build context and are not provided to the solving agent. Installed library source remains available in every arm; this measures added reference value during coding, not unaided recall. Network access is not restricted by this suite, so inspect trajectories for online retrieval before interpreting this as a controlled offline comparison.

Choose an installed Harbor agent and model, keep both fixed, and repeat each arm at least three times. For example, replacing the model placeholder:

```sh
for arm in baseline docs skill docs+skill; do
  harbor run -p "evals/generated/$arm" -a claude-code -m MODEL_NAME -k 3 -o "evals/jobs/$arm"
done
```

Supply the selected agent's credentials as documented by Harbor. These commands invoke billable model runs; preparation and oracle/nop checks do not. Skills are under `/app/.agents/skills`; Harbor's `skills_dir` setting installs them for supported agents, and the shared workspace instructions also point agents there. Check trajectories to distinguish available references from references actually consulted.

Compare per-task pass rates and trial errors, not just pooled averages. Preserve Harbor result files, agent/model versions, token/cost data, and transcripts. Treat setup/timeouts/provider errors separately from assertion failures. Three tasks are a smoke benchmark, not evidence of broad skill effectiveness; add held-out tasks before tuning the skill against failures. Useful next cases include Wagtail HTML round-tripping, image block editing, controlled persistence, and browser-level chooser focus/keyboard behavior.

InspectAI is deliberately not a dependency: deterministic Harbor verifiers cover these tasks. Consider it for future rubric-based review or analysis rather than adding a second runner now. The verifier is suitable for cooperative coding evaluations, not adversarial submissions that attempt to tamper with grading.

## Maintenance

Edit `evals/tasks`, `evals/runtime`, and `skills/draftail`, then regenerate. Generated datasets and trial logs are ignored. The lockfile pins transitive packages; Docker's Node image pins a version but not a digest. Documentation arms use repository files as they stand at generation time, so regenerate after docs or skill changes. The skill is kept here as a reviewable, versioned evaluation artifact; copy `skills/draftail` to an application's `.agents/skills/draftail` to use it there.

## Harness validation

Harbor 0.23.0 with Docker completed all runs without exceptions on 2026-10-17 and again on 2026-12-23.

| Environment     | Agent  | Passed         |
| --------------- | ------ | -------------- |
| Baseline        | Oracle | 3/3            |
| Baseline        | Nop    | 0/3 (expected) |
| Docs plus skill | Oracle | 3/3            |

The skill validator and `pnpm run lint` also passed. These results validate the harness. Measuring the skill’s effectiveness requires a separate model comparison.
