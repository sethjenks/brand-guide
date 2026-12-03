# Progress Log

## Current Verified State

- **Repository root directory:** `/Users/sethjenks/dev/brand-guide`
- **Standard startup path:** `./init.sh` (or `npm run dev --prefix guide`)
- **Standard verification path:** `npm run verify --prefix guide` (compile:check + jsx-a11y lint + Vitest)
- **Highest priority unfinished feature:** TOKEN-001 (replace 16 hardcoded values that already match tokens)
- **Current blocker:** None. Sample Brand golden parity, compile:check, recommended jsx-a11y rules, and Vitest are green.

## Session Record

### 2026-09-02 — A11Y-001 jsx-a11y lint gate

- **Goal:** Make source-level accessibility regressions fail locally, in the session harness, and in CI.
- **Completed:** Added `eslint-plugin-jsx-a11y` 6.10.2 as a direct guide devDependency; applied its recommended rules to JSX/TSX; added lint to `verify` and the CI check job. Next’s compatibility preset already registers the plugin, so the config applies the native recommended rule map without redefining the plugin.
- **Verification run:** `npm run lint --prefix guide` (0 errors, 10 existing `no-img-element` warnings); stdin `<img />` canary failed with `jsx-a11y/alt-text`; `npm run verify --prefix guide` (pass); `./init.sh` (pass).
- **Verification tier:** 4 — compile:check + lint + unit-test gate.
- **Evidence recorded:** `feature_list.json` A11Y-001 marked passing.
- **Commits:** none (not requested).
- **Known risks:** Static lint cannot inspect rendered Astryx/Motion semantics, focus order, contrast, or screen-reader output; A11Y-002 owns axe coverage. Existing image warnings remain PERF-001.
- **Next best action:** TOKEN-001 — replace the 16 literals that already match existing tokens and spot-check Color, Type, and Animation.

### 2026-09-02 — TEST-001 Vitest + golden unblock

- **Goal:** Restore a green baseline, add a real unit-test command, and make agents and CI run it.
- **Completed:** Regenerated the Sample Brand golden from current compiler output; added Vitest 4.1.11, `vitest.config.ts`, and seven `splitList` assertions; added `test`, `test:watch`, and `verify` scripts; wired `./init.sh` and the CI check job to tests. Existing compile and smoke gates remain.
- **Verification run:** `npm run compile:check --prefix guide` (pass); `npm test --prefix guide` (1 file, 7 tests pass); deliberate bad assertion (1 failed, 6 passed, nonzero); restored suite through `./init.sh` (pass).
- **Verification tier:** 4 — compile:check + new unit-test gate.
- **Evidence recorded:** `feature_list.json` TEST-001 marked passing.
- **Commits:** none (not requested).
- **Known risks:** npm reports 5 high-severity advisories (3 production advisories via Next/PostCSS/Sharp); the available fix requires a breaking Next 16 upgrade and is outside TEST-001. Vitest reports a future native config-loader warning because `guide/package.json` does not declare ESM.
- **Next best action:** A11Y-001 — add `eslint-plugin-jsx-a11y` to the existing guide lint setup.

### 2026-09-02 — Clothesline content-column alignment (user-requested)

- **Goal:** Headlines (and other leaves using the same mistake) sit in the clothesline content column, not flush under the title.
- **Completed:** Copy leaves now use `headerContent` (content column): Headlines, Audience, We say / never, Components, And / Yet, Story, Principles, By context. Nested `ClotheslineRow` below the intro was still flush-left under the title.
- **Verification run:** Playwright at 1440px. Components, And / Yet, Story, Principles, Context: title ≈ 312px, body ≈ 675px (same as Tagline / Values).
- **Verification tier:** Shell/guide UI — browser spot-check of Language + System Components.
- **Evidence recorded:** bounding boxes; `/tmp/brand-guide-layout/components-el.png`, `andyet-el.png`.
- **Commits:** none (not requested).
- **Known risks:** Specimen/stage leaves (logo, photography, type rows) still sit below the clothesline on purpose.
- **Next best action:** Unblock `compile:check` (stale golden), then TEST-001. Point at any remaining flush-left copy leaf.

### 2026-09-02 — HARNESS-000

- **Goal:** Install the walkinglabs session harness (root AGENTS.md, init.sh, progress, feature list) without replacing `agent.md` or `guide/AGENTS.md`.
- **Completed:** Root harness files added. `projectPath` for dsaudit stays `guide/` via `.dsaudit.accurate.json`. Plan at `docs/plan-dsaudit-fixes.md`.
- **Verification run:** `./init.sh` — install ok; `compile:check` failed (golden fixture mismatch at positioning.fields).
- **Evidence recorded:** harness files on disk. HARNESS-000 marked `passing` for the files; baseline compile:check remains red (see blocker).
- **Commits:** none (not requested).
- **Known risks:** `init.sh` VERIFY_CMD does not yet include unit tests (TEST-001). dsaudit still scores this kit as a library; that is expected. Golden is stale vs `compile-brand.mjs` `fields` on positioning.
- **Next best action:** Unblock `compile:check` (update golden if the new positioning.fields shape is intentional), then TEST-001.
