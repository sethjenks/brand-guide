# dsaudit results and proposed fixes

**Date:** 2026-09-02  
**Product:** [dsaudit](https://github.com/southleft/dsaudit) (local checkout `/Users/sethjenks/dev/dsaudit`)  
**Decision:** Treat this repo as a **private Next.js brand-guide kit**, not a published component library. Do not chase library-packaging points.

This file is the working plan. Raw tool output lives in [`audit/accurate/`](../audit/accurate/). The first root-path dump is [`dsaudit-2026-09-02.md`](../dsaudit-2026-09-02.md) (components scored 0 because the auditor never saw `guide/src/components`).

Re-run:

```bash
dsaudit run --config .dsaudit.accurate.json
```

---

## Work queue

Work top to bottom. One harness feature at a time. `passing` requires the verification listed on the row.

### Now / next

- [x] **HARNESS-000** — Root walkinglabs files: `AGENTS.md`, `init.sh`, `claude-progress.md`, `feature_list.json` (+ `session-handoff.md`). Point at existing `agent.md` / `docs/agent/workflow.md` / `guide/AGENTS.md`; do not duplicate Astryx rules.
  - Verify: files on disk; `./init.sh` runs. **compile:check is currently red** (stale golden vs `positioning.fields`) — pre-existing, not caused by these files.
- [ ] **TEST-001** — Add Vitest in `guide/` and fold it into `init.sh` + CI.
  - Verify: `cd guide && npm test` passes; `compile:check` still passes.
- [ ] **A11Y-001** — `eslint-plugin-jsx-a11y` on `guide/`.
  - Verify: `npm run lint` reports jsx-a11y; zero new errors or documented exceptions.
- [ ] **TOKEN-001** — Replace the 16 hardcoded values that already match tokens (e.g. `6rem` → `var(--space-7)`, `600` → `var(--font-weight-semibold)`).
  - Verify: those literals gone; `compile` + Color / Type / Animation spot-check.
- [ ] **TOKEN-002** — Tokenize `AnimationInteractionsSection` (0% token coverage).
  - Verify: color / space / type use tokens; visual parity on Animation.
- [ ] **TOKEN-003** — Tokenize recurring hardcoded values in shared primitives. Prefer existing `--space-*` / `--font-*` / `--color-*`. Do not invent a second token pipeline.
  - Verify: worst-offender files use tokens; `cd guide && npm run compile:check`.
- [ ] **A11Y-002** — axe (jest-axe / vitest-axe / Playwright) on Define (`/`) and Create (`/create`).
  - Verify: run in CI; critical/serious = 0.
- [ ] **DOCS-001** — `CONTRIBUTING.md` for the cloneable kit (edit → compile → verification tiers, `UPSTREAM.md`).
  - Verify: file exists at repo root; points at `docs/agent/verification-tiers.md`.
- [ ] **AI-001** — `llms.txt` + editor rules that link `agent.md`, `docs/agent/workflow.md`, `brand.md`, this plan.
  - Verify: files exist; no duplicate Astryx copy.
- [ ] **DOCS-002** — Markdown for shared guide primitives (props + when-to-use). The visual guide stays the catalog — not Storybook.
  - Verify: each primitive listed in `guide/AGENTS.md` has a short doc.

### Later

- [ ] **TOKEN-004** — Alias duplicate token values. Do not merge brand `--space-*` with Astryx `--spacing-*`.
- [ ] **DOCS-003** — Kit `CHANGELOG.md` for UPSTREAM consumers (shell-breaking changes only).
- [ ] **COMP-001** — `Props` types on `SetupHeroBody` and `SectionStatusKey` (2 of 66).
- [ ] **DX-001** — Prettier. Husky only if CI formatting is insufficient. Not in the same PR as token work.

### Parked (do not implement)

- Style Dictionary (tokens already compile from `brand.md` → `tokens.json` / `tokens.generated.css`)
- Atomic design recategorization (Astryx + guide primitives is the architecture)
- Storybook as a second catalog
- Vite / Rollup / tsup as a second bundler
- React `peerDependencies`
- `package.json` `exports` / `module` / `types` / `files` / `sideEffects` (both packages are `"private": true`)
- Enabling TypeScript `strict` (`guide/tsconfig.json` already has it)

### Batches

| Batch | Items |
| --- | --- |
| 0 Install | HARNESS-000 |
| 1 Gates | TEST-001 → A11Y-001 |
| 2 Tokens | TOKEN-001 → TOKEN-002 → TOKEN-003 |
| 3 Runtime | A11Y-002 |
| 4 Docs | DOCS-001 → AI-001 → DOCS-002 |
| 5 Later | TOKEN-004, DOCS-003, COMP-001, DX-001 |

---

## Summary

dsaudit is a library-health rubric (companion tests, Storybook, npm packaging, Vite). This repo is a cloneable Next.js app with 66 guide primitives, an existing token compile pipeline, golden compile checks, and `smoke-guide.mjs`.

Pointing `projectPath` at `guide/` is required for an honest component count. `includePatterns` in `.dsaudit.json` is unused by `ComponentAuditor`. Generic recs (Style Dictionary, atomic design, Vite) are score-cutoff templates, not evidence those things are missing.

**Accurate overall: 36/100 (F).** Components 36, tokens 41, docs 47, tooling 31, performance 18, a11y 30, AI 35 (unweighted). Fix tests, a11y gates, and token usage. Do not recast the kit as an npm design-system package.

---

## Scorecard

| Category | Weight | Root scan | `guide/` scan | Grade | Call |
| --- | ---: | ---: | ---: | --- | --- |
| Component Library | 25% | 0 | **36** | F | Keep tests; reject Storybook / atomic redesign |
| Design Tokens | 20% | 41 | **41** | F | Keep usage + hardcoded replacements |
| Documentation | 20% | 60 | **47** | F | Adapt: CONTRIBUTING + primitive markdown. Root `docs/` was out of `projectPath` |
| Tooling | 12% | 35 | **31** | F | Keep Vitest. Next.js is not a credited bundler. CI lives at repo `.github/` |
| Performance | 10% | 18 | **18** | F | Reject: packaging fields on a private app |
| Accessibility | 13% | 30 | **30** | F | Keep jsx-a11y then axe |
| AI Readiness | 0% | 13 | **35** | F | Adapt: llms.txt + editor rules. `strict` already true |

Formula notes (from dsaudit source):

- **Components:** `round(20 + 0.80 × (0.45 tests% + 0.35 stories% + 0.20 props%))`. 66 files, 0 tests, 0 stories, 97% props → 36.
- **Tokens:** coverage 0–45 + hardcoded pressure 0–35 + structure 0–20. 41/209 used → 8.8/45; structure 20/20.
- **A11y:** `0.50 tooling + 0.20 eslint-jsx-a11y + 0.30 static-violation`. Zero tools, zero JSX violations → 30.
- **Performance:** library packaging 70 + heavy deps 15, renormalized when there is no `dist/`. Both package.json files are private.

---

## What the auditor measured (true)

- **66** components under `guide/src/components` (excluded `app/`, tests, stories, `index` barrels).
- **64 / 66** declare a `Props` interface/type. Missing: `SetupHeroBody`, `SectionStatusKey`.
- **0** companion `*.test.tsx` / `*.stories.tsx`.
- **209** unique tokens (104 color, 16 spacing, 65 typography). Structure is complete.
- **41 / 209** tokens referenced in source (19.6%). **16** hardcoded values already match tokens. **132** distinct hardcoded style values (243+ occurrences) across 101 files. Worst offender: `AnimationInteractionsSection` at 0%.
- **0** static JSX a11y violations (img alt, positive tabIndex, mouse-only click).
- **No** Jest/Vitest, jsx-a11y, or axe. `compile:check`, golden fixtures, and `smoke-guide.mjs` are invisible to this auditor.
- `guide/AGENTS.md` counts as agent instructions. `guide/tsconfig.json` `"strict": true` counts.

---

## What the auditor missed or mis-scored

| Behavior | Effect |
| --- | --- |
| `includePatterns` unused | First report's "add it to includePatterns" suggestion is wrong. Only `projectPath` changes discovery. |
| Hardcoded globs on `projectPath` | `guide/` finds components; then root README, `docs/agent/`, and `.github/workflows` fall out of scope. |
| Next.js / Turbopack not a bundler | 0 of 12 bundler points. TypeScript compiler earns 3. |
| `@astryxdesign/core` not in `KNOWN_DESIGN_SYSTEMS` | Hybrid weight shift never applies. Components stay 25%. |
| Performance is packaging-only | A private Next app cannot score well. Documented in `PerformanceAuditor`. |
| Tests = Jest/Vitest deps only | Node golden/smoke scripts do not count. |
| Cutoff templates | Score &lt; 60/70 always emits Style Dictionary / atomic design / Vite / npm packaging copy. |

---

## Proposed process (harness)

Use the [walkinglabs templates](https://github.com/walkinglabs/learn-harness-engineering/blob/main/docs/en/resources/templates/index.md) as a **session layer** on the existing agent OS. Do not replace `agent.md`.

Every session:

1. Read `claude-progress.md` and `feature_list.json`.
2. Run `./init.sh` (`npm install --prefix guide` then `npm run compile:check --prefix guide`; add `npm test` after TEST-001). If baseline is red, fix that first.
3. Work **one** feature. Only one `in_progress`.
4. Run that feature's verification. Record evidence. `passing` without evidence is not done.
5. Update progress, feature list, and `session-handoff.md` if the session was long.

Add later: `clean-state-checklist.md`, `evaluator-rubric.md`, `quality-document.md`. After the first coding session, score the agent against the rubric yourself — agents over-approve.

---

## Finding disposition

| Finding | Call | Fix |
| --- | --- | --- |
| No components at conventional paths (root scan) | Config | `projectPath` = `guide/` (already in `.dsaudit.accurate.json`) |
| 0 companion tests | Keep | TEST-001 |
| 0 Storybook stories | Adapt | Primitive markdown (DOCS-002), not Storybook |
| 2 missing Props types | Keep | COMP-001 |
| 19.6% token usage + matching hardcoded values | Keep | TOKEN-001…003 |
| Duplicate token values | Adapt | TOKEN-004; keep `--space-*` ≠ `--spacing-*` |
| Implement Style Dictionary | Reject | Pipeline exists |
| Missing CONTRIBUTING / CHANGELOG | Adapt | DOCS-001, DOCS-003 |
| No per-component docs / Storybook | Adapt | DOCS-002 |
| Missing Vite / ESM `type` / peerDeps | Reject | Next.js app |
| No testing framework | Keep | TEST-001 |
| Missing GitHub Actions (guide/ scan) | Reject as gap | `.github/workflows/compile-check.yml` already at repo root |
| Prettier / Husky | Adapt | DX-001 later |
| Library packaging fields | Reject | Private app |
| No a11y tooling | Keep | A11Y-001, A11Y-002 |
| No `exports` / `types` | Reject | Not a published package |
| TypeScript strict off | Reject | Already on |
| No `.cursorrules` / `llms.txt` | Adapt | AI-001 |
| Atomic design architecture | Reject | Do not recategorize |

---

## Related

- Raw accurate report: [`audit/accurate/report.md`](../audit/accurate/report.md), [`audit/accurate/results.json`](../audit/accurate/results.json)
- First (root-path) dump: [`dsaudit-2026-09-02.md`](../dsaudit-2026-09-02.md)
- Config: [`.dsaudit.accurate.json`](../.dsaudit.accurate.json)
- Agent OS: [`agent.md`](../agent.md), [`docs/agent/workflow.md`](agent/workflow.md), [`docs/agent/verification-tiers.md`](agent/verification-tiers.md)
- Token compile: [`docs/plan-dtcg-tokens.md`](plan-dtcg-tokens.md)
- Template guide: [walkinglabs/learn-harness-engineering templates](https://github.com/walkinglabs/learn-harness-engineering/blob/main/docs/en/resources/templates/index.md)
