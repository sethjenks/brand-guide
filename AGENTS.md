# AGENTS.md

This repository is designed for long-running coding-agent work. The goal is not
to maximize raw code output. The goal is to leave the repo in a state where the
next session can continue without guessing.

This file is the **session harness**. It does not replace the brand constitution
or the Astryx UI rules.

- Brand / intake / chapter work: [`agent.md`](agent.md), then [`docs/agent/workflow.md`](docs/agent/workflow.md)
- Guide UI (Astryx + primitives): [`guide/AGENTS.md`](guide/AGENTS.md)
- dsaudit fix queue: [`docs/plan-dsaudit-fixes.md`](docs/plan-dsaudit-fixes.md)

This is a **private Next.js brand-guide kit**, not a published component library.
Do not add Vite, Storybook, Style Dictionary, atomic-design recategorization,
React `peerDependencies`, or npm packaging fields (`exports`, `sideEffects`,
`types`, `files`) to chase a dsaudit score.

## Startup Workflow

Before writing code:

1. Confirm the working directory with `pwd` (repo root).
2. Read `claude-progress.md` for the latest verified state and next step.
3. Read `feature_list.json` and choose the highest-priority unfinished feature
   (`not_started` or `in_progress`). Only one feature may be `in_progress`.
4. Review recent commits with `git log --oneline -5`.
5. Run `./init.sh`.
6. Follow [`agent.md`](agent.md) (intake gate, then workflow preflight). Name a
   [verification tier](docs/agent/verification-tiers.md) before editing.

If baseline verification is already failing, fix that first. Do not stack new
feature work on top of a broken starting state.

## Working Rules

- Work on one feature at a time.
- Do not mark a feature complete just because code was added.
- Keep changes within the selected feature scope unless a blocker forces a
  narrow supporting fix.
- Do not silently change verification rules during implementation.
- Prefer durable repo artifacts over chat summaries.
- Edit brand sources (`brand.md`, `rules.md`, `examples.md`, `templates.md`,
  `brand/*`). Never hand-edit `brand.json`, `tokens.json`, or generated CSS.
- UI: prefer existing guide primitives and Astryx. Name rejected primitives
  when inventing new layout shells (`primitive-before-custom-ui`).

## Required Artifacts

- `feature_list.json`: source of truth for feature state
- `claude-progress.md`: session log and current verified status
- `init.sh`: standard startup and verification path
- `session-handoff.md`: compact handoff for the next session

## Definition Of Done

A feature is done only when all of the following are true:

- the target behavior is implemented
- the required verification actually ran
- evidence is recorded in `feature_list.json` or `claude-progress.md`
- the repository remains restartable from `./init.sh`

## End Of Session

Before ending a session:

1. Update `claude-progress.md`.
2. Update `feature_list.json`.
3. Update `session-handoff.md`.
4. Record any unresolved risk or blocker.
5. Commit with a descriptive message only if the user asked to commit.
6. Leave the repo clean enough for the next session to run `./init.sh`
   immediately.
