# Design System Audit Report

Generated: 9/3/2026, 5:00:33 PM

## Overall Score: 42/100 (F)

## Category Scores

### Component Library: 36/100 (F) — weight 25%

**High-severity issues 🔴**
- 66 of 66 components have no test file (0% coverage): icons, VoiceSpectrumTable, VoiceSpectrumSection, TypefaceSection, TypeWeightsSection, +61 more

**Other findings ⚠️**
- 66 of 66 components have no Storybook story (0% coverage): icons, VoiceSpectrumTable, VoiceSpectrumSection, TypefaceSection, TypeWeightsSection, +61 more
- 2 of 66 components do not declare a Props interface/type (97% coverage): SetupHeroBody, SectionStatusKey

### Design Tokens: 43/100 (F) — weight 20%

**High-severity issues 🔴**
- Token usage: 41/209 tokens are referenced (19.6% coverage); 168 (80.4%) are never referenced.
- 119 distinct hardcoded style values (206+ occurrences) across 102 source files; 115 have no matching token.

**Other findings ⚠️**
- 4 distinct hardcoded values match existing tokens and could be replaced with token references
- 7 sets of tokens have visually identical or duplicate values
- 1 component use more hardcoded values than tokens (< 50% coverage)
- Token inventory: 209 unique tokens (104 color, 16 spacing, 65 typography, 3 shadow, 9 border, 12 other)
- Score breakdown — coverage: 8.8/45, hardcoded-value pressure: 14.6/35, structure: 20/20

### Documentation: 47/100 (F) — weight 20%

**What's working ✅**
- README.md is structurally solid (146 words, 2 code block(s), 2 heading(s)) — `README.md`
- Package versioning in place (package.json version field)
- 1 documentation page(s) with 70% average structural completeness

**High-severity issues 🔴**
- No per-component documentation found (no markdown near components, no Storybook)

**Other findings ⚠️**
- Contributing guide is missing
- Changelog is missing
- Documentation Index (docs/README.md) not found
- API Documentation (API.md) not found
- Storybook not detected

### Tooling & Infrastructure: 41/100 (F) — weight 12%

**What's working ✅**
- React detected as the component framework
- TypeScript detected - type safety enabled
- Vitest detected - modern, Vite-native testing
- ESLint configured for code quality
- README.md found

**Other findings ⚠️**
- Scoring: Build Tools (5/25), Framework (19/25), Testing (10/25), CI/DX (7/25)
- Build Tools: Missing modern bundler (Vite, Rollup, tsup, or esbuild) (+12 pts), CSS processing (PostCSS or Sass) (+3 pts), ESM ("type": "module" in package.json) (+4 pts)
- React is not declared in peerDependencies of any package — a library should not bundle its framework
- Framework & Runtime: Consider framework in peerDependencies (+6 pts)
- Testing Setup: Consider adding E2E testing (Cypress or Playwright) (+5 pts), Storybook for component testing (+5 pts), Testing Library for component testing (+3 pts), code coverage tools (+2 pts)
- CI/DX: Consider adding CI/CD pipeline (GitHub Actions, GitLab CI, or CircleCI) (+6 pts), Prettier for code formatting (+3 pts), Husky for git hooks (+3 pts)

### Performance: 18/100 (F) — weight 10%

**Other findings ⚠️**
- Missing sideEffects declaration in package.json
- Missing exports map in package.json
- Missing ESM entry point in package.json
- Missing TypeScript types field in package.json
- Missing files allowlist in package.json
- Insufficient signal for size analysis — no dist/build/lib output found. Build the package to enable per-entry size checks.
- Neither built output nor library packaging fields (sideEffects, exports, module, types, files) were found — the performance score reflects packaging fields only and is necessarily low

### Accessibility: 65/100 (D) — weight 13%

**What's working ✅**
- Accessibility tooling detected: eslint-plugin-jsx-a11y
- jsx-a11y lint rules are enabled in the eslint configuration
- No static JSX violations found (img alt, positive tabIndex, mouse-only click handlers)

**Other findings ⚠️**
- No axe-based runtime accessibility testing detected (jest-axe, axe-core, cypress-axe, pa11y)
- Accessibility score reflects tooling adoption and static JSX checks only. Full WCAG compliance requires runtime testing (axe on rendered output, keyboard and screen-reader review, contrast measurement) that this tool does not perform.

### AI Readiness: 35/100 (F) — weight 0%

**What's working ✅**
- Agent instructions file present (CLAUDE.md / AGENTS.md)

**Other findings ⚠️**
- Scoring: Contract Quality (17/25), Discoverability (3/15), Agent Guidance (8/25), Example Density (0/20), Guardrails (7/15)
- Only 3% of props contracts use constrained union types — open string props force assistants to guess valid values
- No package.json `exports` map found — agents and tooling cannot reliably resolve public entry points
- No `types` entry in any package manifest — type declarations are the primary machine-readable API contract
- No editor agent rules (.cursorrules / .github/copilot-instructions.md) — in-editor assistants generate against defaults instead of your conventions
- No llms.txt — LLM crawlers and context loaders have no curated entry point to your documentation
- No machine-readable component metadata (custom-elements.json or *.meta.json) found
- Story coverage is 0% — stories are the usage examples AI assistants pattern-match from
- No CHANGELOG.md or changesets found — assistants cannot tell which API version their training or context matches

## Recommendations

### High Priority 🔴

#### Implement Design Token System
Create a comprehensive token system for colors, spacing, and typography
- **Effort**: medium-lift
- **Impact**: high
- **Implementation**: Use Style Dictionary or similar tool to manage design tokens

#### Adopt Accessibility Testing
Add automated accessibility verification so regressions are caught before release
- **Effort**: medium-lift
- **Impact**: high
- **Implementation**: Add eslint-plugin-jsx-a11y, jest-axe (or axe-core in Storybook), and fix reported violations

#### Establish Component Architecture
Create a consistent component structure with atomic design principles
- **Effort**: heavy-lift
- **Impact**: high
- **Implementation**: Start by categorizing existing components into atoms, molecules, and organisms

### Medium Priority 🟡

#### Improve Build and Development Tooling
Enhance build tools, testing infrastructure, and developer experience
- **Effort**: medium-lift
- **Impact**: high
- **Implementation**: Add modern bundler (Vite), testing framework, CI/CD pipeline, and linting tools

#### Optimize Library Packaging
Improve how the design system is packaged so consuming apps get small, tree-shakeable bundles
- **Effort**: medium-lift
- **Impact**: high
- **Implementation**: Add a sideEffects declaration, an exports map with ESM entries, and per-entry size tracking

#### Address issue in Component Library
66 of 66 components have no test file (0% coverage): icons, VoiceSpectrumTable, VoiceSpectrumSection, TypefaceSection, TypeWeightsSection, +61 more
- **Effort**: medium-lift
- **Impact**: medium
- **Implementation**: Add unit tests as ComponentName.test.tsx siblings or in a __tests__/ directory

#### Address issue in Design Tokens
Token usage: 41/209 tokens are referenced (19.6% coverage); 168 (80.4%) are never referenced.
- **Effort**: medium-lift
- **Impact**: medium
- **Implementation**: Most tokens are never referenced. Common causes: generated tokens that were never adopted, or components styled with hardcoded values instead of var(--token-name) references.

#### Address issue in Design Tokens
119 distinct hardcoded style values (206+ occurrences) across 102 source files; 115 have no matching token.
- **Effort**: medium-lift
- **Impact**: medium
- **Implementation**: Tokenize recurring colors, spacing, and typography values. Values with no matching token may indicate gaps in the token scale.

#### Address issue in Documentation
No per-component documentation found (no markdown near components, no Storybook)
- **Effort**: medium-lift
- **Impact**: medium
- **Implementation**: Document each component with props, usage examples, and guidelines — Storybook or markdown pages both work

#### Create Component Documentation
Document all components with props, usage examples, and guidelines
- **Effort**: medium-lift
- **Impact**: medium
- **Implementation**: Use Storybook or similar tool for interactive documentation

### Low Priority 🟢

#### Improve Documentation
Contributing guide is missing
- **Effort**: quick-win
- **Impact**: medium
- **Implementation**: Add CONTRIBUTING.md so teams know how to propose and land changes to the design system

#### Improve Documentation
Changelog is missing
- **Effort**: quick-win
- **Impact**: medium
- **Implementation**: Add CHANGELOG.md (or automate it with changesets/semantic-release) so consumers can track breaking changes

#### Improve Tooling & Infrastructure
Build Tools: Missing modern bundler (Vite, Rollup, tsup, or esbuild) (+12 pts), CSS processing (PostCSS or Sass) (+3 pts), ESM ("type": "module" in package.json) (+4 pts)
- **Effort**: quick-win
- **Impact**: medium
- **Implementation**: Add these tools to improve your build setup (currently 5/25)

#### Improve Performance
Missing sideEffects declaration in package.json
- **Effort**: quick-win
- **Impact**: medium
- **Implementation**: Declare "sideEffects": false (or an array of side-effectful files, e.g. CSS) so consumers' bundlers can tree-shake

#### Improve Performance
Missing ESM entry point in package.json
- **Effort**: quick-win
- **Impact**: medium
- **Implementation**: Ship ESM via a "module" field, "type": "module", or an "import" condition in exports — required for tree shaking

#### Improve Component Library
66 of 66 components have no Storybook story (0% coverage): icons, VoiceSpectrumTable, VoiceSpectrumSection, TypefaceSection, TypeWeightsSection, +61 more
- **Effort**: medium-lift
- **Impact**: medium
- **Implementation**: Add ComponentName.stories.tsx files to document usage and variants

#### Improve Design Tokens
4 distinct hardcoded values match existing tokens and could be replaced with token references
- **Effort**: medium-lift
- **Impact**: medium
- **Implementation**: Replace with token references, e.g.: 1.5rem → var(--space-4); 4rem → var(--space-6); 1.75rem → var(--font-size-2xl). These matches are reported as suggestions only — they are not counted as token usage.

#### Improve Design Tokens
1 component use more hardcoded values than tokens (< 50% coverage)
- **Effort**: medium-lift
- **Impact**: medium
- **Implementation**: Worst offenders: AnimationInteractionsSection (33%). Replace hardcoded colors, spacing, and typography with design token references.

#### Improve Tooling & Infrastructure
React is not declared in peerDependencies of any package — a library should not bundle its framework
- **Effort**: medium-lift
- **Impact**: medium
- **Implementation**: Move react to peerDependencies (and devDependencies for local development)

#### Improve Tooling & Infrastructure
Framework & Runtime: Consider framework in peerDependencies (+6 pts)
- **Effort**: medium-lift
- **Impact**: medium
- **Implementation**: These changes would improve your score (currently 19/25)

#### Improve Tooling & Infrastructure
Testing Setup: Consider adding E2E testing (Cypress or Playwright) (+5 pts), Storybook for component testing (+5 pts), Testing Library for component testing (+3 pts), code coverage tools (+2 pts)
- **Effort**: medium-lift
- **Impact**: medium
- **Implementation**: These additions would improve your score (currently 10/25)

#### Improve Tooling & Infrastructure
CI/DX: Consider adding CI/CD pipeline (GitHub Actions, GitLab CI, or CircleCI) (+6 pts), Prettier for code formatting (+3 pts), Husky for git hooks (+3 pts)
- **Effort**: medium-lift
- **Impact**: medium
- **Implementation**: These additions would improve your score (currently 7/25)

#### Improve Accessibility
No axe-based runtime accessibility testing detected (jest-axe, axe-core, cypress-axe, pa11y)
- **Effort**: medium-lift
- **Impact**: medium
- **Implementation**: Add jest-axe or axe-core assertions so rendered components are verified

#### Improve AI Readiness
Only 3% of props contracts use constrained union types — open string props force assistants to guess valid values
- **Effort**: medium-lift
- **Impact**: medium
- **Implementation**: Prefer constrained unions ('primary' | 'secondary') over string for variant-like props

#### Improve AI Readiness
No package.json `exports` map found — agents and tooling cannot reliably resolve public entry points
- **Effort**: medium-lift
- **Impact**: medium
- **Implementation**: Add an `exports` map with ESM entries and type declarations per entry point

#### Improve AI Readiness
No `types` entry in any package manifest — type declarations are the primary machine-readable API contract
- **Effort**: medium-lift
- **Impact**: medium
- **Implementation**: Publish .d.ts files and point to them via `types` (or per-export `types`)

#### Improve AI Readiness
No editor agent rules (.cursorrules / .github/copilot-instructions.md) — in-editor assistants generate against defaults instead of your conventions
- **Effort**: medium-lift
- **Impact**: medium
- **Implementation**: Add editor rule files mirroring your agent instructions

#### Improve AI Readiness
No llms.txt — LLM crawlers and context loaders have no curated entry point to your documentation
- **Effort**: medium-lift
- **Impact**: medium
- **Implementation**: Add llms.txt at the repo/docs root linking the docs an assistant should read first

## Audit Metadata

- **Duration**: 181ms
- **Files Scanned**: 328
- **Tools Detected**: npm, React, TypeScript, Vitest, ESLint, eslint-plugin-jsx-a11y
- **Frameworks Detected**: react 19.1.0, typescript
