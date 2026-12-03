# Session Handoff

## Verified Now

- What is currently working: `./init.sh` installs guide dependencies and runs `compile:check`, recommended jsx-a11y lint, and Vitest. Sample Brand golden parity is green. Copy leaves remain in the clothesline content column.
- What verification actually ran: `npm run lint --prefix guide` (0 errors, 10 existing image warnings); stdin `<img />` canary failed with `jsx-a11y/alt-text`; `npm run verify --prefix guide` and `./init.sh` passed.

## Changed This Session

- Code or behavior added: Recommended jsx-a11y rules now check all guide JSX/TSX.
- Infrastructure or harness changes: `eslint-plugin-jsx-a11y` 6.10.2 is direct; `verify` and the CI check job run lint while retaining compile, Vitest, and smoke.

## Broken Or Unverified

- Known defect: No rendered axe; token reference coverage remains 19.6%. npm audit reports 5 high advisories; the available production fix requires a breaking Next 16 upgrade.
- Unverified path: rendered Astryx/Motion semantics, focus order, contrast, screen-reader output, token replacements, and mobile clothesline stacking.
- Risk for the next session: Static lint cannot see the `motion.div` interaction wrapper in `AppShell.tsx`; record it for A11Y-002. Vitest still prints a future native config-loader warning. Do not add Storybook/Style Dictionary/app-bundler changes or npm packaging fields.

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
- Dev server: `npm run dev --prefix guide`
- Accurate dsaudit: `dsaudit run --config .dsaudit.accurate.json`
