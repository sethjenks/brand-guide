# Session Handoff

## Verified Now

- What is currently working: Critique follow-up is in. Mobile menu is trailing, `#color` lands on the inverted field, starter chapter rows have no numerals, Create wordmark returns to `/`, copy feedback reserves width, `/opengraph-image` and `/icon` are PNGs. Lint has no `no-img-element` warnings.
- What verification actually ran: `npx tsc --noEmit`; `npm run lint --prefix guide` (0 errors, 0 warnings); browser at the desktop panel and 390px on `/`, `/#color`, `/create`; curl of the generated images.

## Changed This Session

- Code or behavior added: CRITIQUE-001 — cookie-backed sidebar prefs, chrome CSS, Create empty state, featured setup card, motion specimen timing, `BrandImage`, generated icon and OG image, coarse-pointer hover reset.
- Infrastructure or harness changes: `feature_list.json` CRITIQUE-001 passing. Define and Create pages read cookies, so those routes are dynamic.

## Broken Or Unverified

- Known defect: Astryx keeps a zero-size Close navigation control and does not rename the hamburger when the drawer is open. npm audit still reports 5 high advisories (Next 16 upgrade). Token reference coverage remains 19.6%.
- Unverified path: VoiceOver, physical iPhone, whether the Astryx hover overlay beats StyleX specificity on a coarse pointer. Animation specimens are not in the current Sample Brand nav.
- Risk for the next session: Do not add Storybook/Style Dictionary/app-bundler changes or npm packaging fields. Do not fork Astryx.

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
