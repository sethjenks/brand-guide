# Progress Log

## Current Verified State

- **Repository root directory:** `/Users/sethjenks/dev/brand-guide`
- **Standard startup path:** `./init.sh` (or `npm run dev --prefix guide`)
- **Standard verification path:** `npm run verify --prefix guide` (compile:check + jsx-a11y lint + Vitest)
- **Highest priority unfinished feature:** TOKEN-001 (replace 16 hardcoded values that already match tokens)
- **Current blocker:** None. Sample Brand golden parity, compile:check, recommended jsx-a11y rules, and Vitest are green.

## Session Record

### 2026-12-03 — Critique follow-up (CRITIQUE-001)

- **Goal:** Fix the inspired-critique findings: shell chrome, Create/setup, motion specimens, images and share cards. TOKEN-001 stayed parked.
- **Completed:** Trailing mobile hamburger; hash scroll-margin matches the mobile bar and chapter headers pull through their padding; sidebar prefs SSR from cookies; starter chapter counts hidden; skip z-index on the scale; press scale 0.97. Create wordmark goes to `/`, empty state has one action and no hairline. Copy status is visible and width-reserved. Questionnaire card is the featured setup door. Reveal/accordion use grid rows at 250ms; carousel is 250ms; tabs do not swap weight; the modal specimen speaks as a panel. Hero tagline uses `--font-size-xl`. `BrandImage` replaces raw imgs. Generated icon and OG image. Coarse-pointer hover reset for Astryx nav/icon buttons.
- **Verification run:** `npx tsc --noEmit` (pass); `npm run lint --prefix guide` (0 errors, 0 warnings). Browser: desktop rail (1024px panel) and 390px. `#color` field top equals the 48px bar. Hamburger 8px from the trailing edge. Create hrefs `/` and “Back to the guide”. `/opengraph-image` and `/icon` are `image/png`.
- **Verification tier:** Shell/guide UI — desktop panel and 390px emulation. Not a physical phone.
- **Evidence recorded:** `feature_list.json` CRITIQUE-001 passing.
- **Commits:** none (not requested).
- **Known risks:** Astryx still renders a zero-size “Close navigation” while the drawer is shut, and the toggle label stays “Open navigation”. The hover overlay was not confirmed against StyleX on hardware. Sample Brand’s Animation chapter is off, so the specimen changes were not on screen.
- **Next best action:** TOKEN-001 — replace the 16 literals that already match existing tokens.

### 2026-12-02 — Touch and accessibility (inspired-touch-and-accessibility)

- **Goal:** Keyboard, touch, and AT baseline on Define `/`, Create `/create`, and 404 — hover never required, 44px hits, hidden UI out of the tab order.
- **Completed:** Hash targets take focus (`tabIndex={-1}` + `hashchange`); collapsed motion panels `inert`; sidenav rows/chevrons and Open/Close navigation at 44px; closed mobile drawer `inert`; skip link unclips on `:focus` (StyleX specificity); archetype wheel is `role="group"` with keyboard-selectable segments; decorative photo tiles `aria-hidden`. Hover stays behind `(hover: hover) and (pointer: fine)` in guide CSS.
- **Verification run:** `npx tsc --noEmit` (pass); `npm run lint --prefix guide` (0 errors, 10 existing `no-img-element` warnings). Browser: `#strategy-audience` receives focus; collapsed LANGUAGE children `parentInert`; closed mobile drawer drops STRATEGY from the interactive tree (82 refs) and re-enters when Open navigation is expanded; hamburger 44×44; 404 “Back to the guide” 44px; Create empty state + skip.
- **Verification tier:** Shell/guide UI — desktop and ~687px drawer in the in-editor browser. Not VoiceOver or a physical phone.
- **Evidence recorded:** this log; not a `feature_list.json` item.
- **Commits:** none (not requested).
- **Known risks:** Astryx kit `:hover` remains ungated (do not fork). Skip visibility depends on real Tab/` :focus-visible` (CDP `focus()` does not match `:focus`). Copy “Copied” live region is `sr-only`; the icon change is the visible feedback.
- **Next best action:** TOKEN-001 — replace the 16 literals that already match existing tokens.

### 2026-12-02 — Prep-for-prod sweep (inspired-prep-for-prod)

- **Goal:** Full ship-check of Define `/` and Create `/create` (lanes A–I). `/` is a public shareable guide, so marketing/SEO ran.
- **Completed:** Viewport + `theme-color` `#dcdcdc` + `color-scheme: light`; skip via Astryx AppShell; collapsed SideNav `inert`; copy live regions; `error.tsx` / `not-found.tsx`; robots + sitemap; hover gated; reduced-motion opt-in; `svh` chapter/hero mins; lazy images; MotionConfig `reducedMotion="user"`.
- **Verification run:** `npx tsc --noEmit` (pass); `npm run lint` (0 errors, 10 existing `no-img-element` warnings); `npm test` (7 pass); `npm run build` (pass; `/`, `/create`, `/robots.txt`, `/sitemap.xml` static). Browser on production `next start :3002`: `/`, `/create` empty state, `/does-not-exist`, collapse hides nav from AT, sitemap 200 XML, one skip link.
- **Verification tier:** Shell/guide UI — production HTML + desktop browser. Not hardware.
- **Evidence recorded:** this log; not a `feature_list.json` item.
- **Commits:** none (not requested).
- **Known risks:** OG image and brand favicon still default; sidebar prefs still hydrate post-mount; Astryx `:hover` is ungated; `next/image` remains PERF-001. Production build invalidated the running `npm run dev` Turbopack cache — restart the dev server.
- **Next best action:** TOKEN-001 — replace the 16 literals that already match existing tokens.

### 2026-12-02 — UI polish pass (inspired-ui-polish)

- **Goal:** Tighten interaction, type, and empty-state details without changing the brand-book layout.
- **Completed:** Named chrome tokens for bold/focus/z-index/hairline; tabular numbers on copyable values; 40px copy/icon hit areas with `scale(0.96)` press; neutral focus rings; `text-wrap: balance` on display headings; Create empty state now has a headline. Decorative flourishes are inert.
- **Verification run:** `npx tsc --noEmit` (pass); `npm run lint --prefix guide` (0 errors, 10 existing image warnings); browser on `/` (hero, copy prompt, Color chapter + Ink tile) and `/create` (empty state) at desktop; Create at 390px stacked.
- **Verification tier:** Shell/guide UI — browser spot-check of Define and Create.
- **Evidence recorded:** this log; not a `feature_list.json` item.
- **Commits:** none (not requested).
- **Known risks:** Press scale and hit-area extensions are CSS-only; Astryx internal hover styles are unchanged. TOKEN-001 remains next in the harness queue.
- **Next best action:** TOKEN-001 — replace the 16 literals that already match existing tokens.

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
