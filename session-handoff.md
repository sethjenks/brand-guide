# Session Handoff

## Verified Now

- What is currently working: `./init.sh` still installs and runs compile:check, jsx-a11y lint, and Vitest. Define hash sections take keyboard focus. Closed mobile nav and collapsed chapter groups are `inert`. Nav chevrons, hamburger, and 404 back link are 44px hits. Skip unclips on real keyboard focus.
- What verification actually ran: `npx tsc --noEmit`; `npm run lint --prefix guide` (0 errors, 10 existing image warnings); browser on `/` (hash focus, drawer inert, 44px hits), `/create`, `/does-not-exist`.

## Changed This Session

- Code or behavior added: touch/a11y pass on top of uncommitted prep-for-prod + polish — hash focus, `inert` on the closed mobile drawer and collapsed motion panels, 44px sidenav/hamburger hits, skip `:focus` override, archetype wheel `role="group"`.
- Infrastructure or harness changes: none.

## Broken Or Unverified

- Known defect: Astryx kit `:hover` is still ungated (do not fork). npm audit still reports 5 high advisories (Next 16 upgrade). Token reference coverage remains 19.6%.
- Unverified path: VoiceOver, physical iPhone, skip link appearance under a real hardware Tab (CDP `focus()` does not apply `:focus`).
- Risk for the next session: Do not add Storybook/Style Dictionary/app-bundler changes or npm packaging fields. Sidebar collapse still reads `localStorage` after mount.

## Next Best Step

- Highest-priority unfinished feature: TOKEN-001 (replace hardcoded values that already match tokens).
- Why it is next: It is a low-risk mechanical pass that improves real token usage before the deeper Animation and shared-primitive token work.
- What counts as passing: the 16 audit-matched literals are gone; compile succeeds; Color, Type, and Animation are spot-checked.
- What must not change during that step: token generation pipeline, Astryx `--spacing-*`, brand markdown, lint/test/smoke behavior, dsaudit parked items.

## Commands

- Startup: `./init.sh`
- Verification: `npm run verify --prefix guide`
- Focused lint command: `npm run lint --prefix guide`
- Focused test command: `npm test --prefix guide`
- Dev server: `npm run dev --prefix guide` (restart if Turbopack ENOENT after a production build)
- Accurate dsaudit: `dsaudit run --config .dsaudit.accurate.json`
