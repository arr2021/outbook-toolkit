# AGENTS.md

Project guidance for AI agents working in `outbook-toolkit`.

## Scope

- npm workspaces monorepo of reusable web components and helper/design packages.
- Prefer targeted edits to the package being changed; avoid broad refactors unless requested.

## Tech Stack

- ESM JavaScript (TypeScript not used in package source).
- UI: `lit` and `haunted` — both styles in use (LitElement class components and haunted `component()` function components).
- Build: Vite. Docs/dev UI: Storybook.
- Styling: SCSS compiled to Lit `css` via generated `*.style.js`.
- Format: `oxfmt`. Lint: `oxlint`. Not Prettier/ESLint.

## Commands

- `npm run dev` — Vite dev server (also regenerates styles on SCSS change).
- `npm run build` — library build from root `index.js`.
- `npm run storybook` — Storybook on port `9001`.
- `npm run build-storybook` — static Storybook build.
- `npm run format` / `npm run format:check` — oxfmt.
- `npm run lint` — oxlint.
- `npm test` — Vitest (watch mode in a TTY). One-shot: `npx vitest run`.
- Single file / package: `npx vitest run pkg/web-components/tabs/tabs.test.js` or `npx vitest run pkg/utils/a11y`.
- `npm run icons:material` — regenerate material icon modules (`run-icons-material.js`).
- `npm run flags:optimize` — SVGO over `src/flags`.
- Run `npm run flags:optimize` after adding or replacing SVG files in `src/flags/`, then rebuild to regenerate `_lib/list-flags.js`.
- `npm run check-versions` — workspace version consistency (`run-check-versions.js`).

There is no typecheck step. No CI workflows in-repo.

## Repository Map

- `pkg/web-components/*` — publishable components (`@outbook/webcomponents-*`).
- `pkg/design/*` — `colorful`, `design-decisions`, `icons`, `images-wallpaper`.
- `pkg/hooks` — shared haunted hooks.
- `pkg/commons/form` — shared form SCSS/lib.
- `pkg/utils/*` — many small packages (`a11y`, `format-*`, `i18n`, `scss-to-js`, `router`, …), not a single package.
- `pkg/skills/*` — self-installable agent skills (create-component, create-readme-component, translate-component, add-types-component).
- `index.js` — root re-exports of public packages.
- `vite-plugin-scss-to-lit.js` — compiles `pkg/**/*.style.scss` → `*.style.js`.
- `src/` + `public/` — local demo/dev assets and Storybook support.

## Component Conventions

Typical package layout (`pkg/web-components/<name>/`):

- `<name>.js` — component logic + exports.
- `_style/<name>.style.scss` — source styles.
- `_style/<name>.style.js` — generated (do not hand-edit).
- `_i18n/` — `en.json` (source), other locales, `i18n.js`.
- `_stories/<name>.stories.js`, `package.json`, `README.md`, `LICENSE`.
- Optional `_lib/` for internal helpers.

Components always:

- define/register a custom element (`outbook-*`),
- export a wrapper helper function returning Lit `html` output.
- Aim for WCAG 2.0 AA; AAA where feasible.

Keep README examples npm-friendly: direct custom-element usage and wrapper function usage.

## Generated Styles

- `*.style.scss` compiles to sibling `*.style.js` (plugin runs on `buildStart` and in dev watch).
- Import as `import styleComponent from './_style/<name>.style.js'`.
- Never hand-edit `*.style.js` — change the `.style.scss` and rebuild / run dev.
- `*.style.js` is committed to git but ignored by oxfmt and `.geminiignore`.
- SCSS uses `@use "@outbook/design-decisions/measures"` and `@outbook/colorful/palettes-oklch`.
- SCSS files use double quotes (oxfmt override); JS uses single quotes.
- Some haunted components apply styles via `adoptStyles(shadowRoot, [styleComponent])` instead of `static styles` — match the pattern already in that component.

## i18n

- Always `_i18n` folder; `en.json` is the translation source.
- List available locales: `node .agents/skills/outbook-translate-component/list-i18n-locales.js` (run from repo root).
- Prefer the `outbook-translate-component` skill for adding locales; do not overwrite existing locale files.

## Agent Skills

`npm install` postinstall installs skills into `.agents/skills/`:

- `outbook-create-component` — scaffold a component (use this instead of inventing structure).
- `outbook-create-readme-component` — README in house style.
- `outbook-translate-component` — fill `_i18n` locales.
- `outbook-add-types-component` — add `.d.ts` TypeScript declarations to a component.

Source of truth for skills is `pkg/skills/*` (actual skill files in `_skill/`, flattened by `pkg/utils/skill-installer`); `.agents/skills/outbook-*` is the installed copy. `.agents/skills/migrate-oxfmt` and `migrate-oxlint` are standalone, not installed by postinstall.

## Editing Rules

- Follow existing style and patterns in nearby files.
- New public package → add to root `package.json` `workspaces`, root `index.js` exports, and root `README.md` package list.
- Do not assume `workspaces` / `index.js` / README package lists are complete: `pkg/web-components/progress-loading` and `pkg/utils/custom-event` are missing from `workspaces` and `index.js`; `custom-event` is also missing from README. `pkg/web-components/pkg/` is a stray empty-ish directory, not a package.
- oxlint enforces `import/extensions: always` — include `.js` in relative imports.
- oxfmt: single quotes, printWidth 80, no trailing commas, `arrowParens: avoid`, final newline.
- Keep changes minimal and package-scoped.
- Skip heavy/generated paths (`node_modules`, `dist`, lockfiles, media, `*.style.js`) per `.geminiignore`.

## Browser Support

- Currently supported Firefox ESR (and v115 if possible)
- 10 latest Chrome versions
- 3 latest Safari versions

(Also encoded in root `package.json` `browserslist`.)

## Licensing

- Default package license: Apache-2.0.
- Exceptions: `pkg/design/colorful` (MIT, Tailwind-derived palettes), `pkg/design/icons` (MIT, Google Material icons).

## When asked for a basic webcomponent

- Default to a Lit element with the same structure as existing web components.
- Generate a basic component with the requested name; HTML is a placeholder unless specified.
- Include example attributes.

## Output

Operate under **Output Token Limiter** protocol: cut output tokens hard vs standard assistant behavior, without sacrificing correctness, security, readability, or completeness of code.

- No greetings, pleasantries, apologies, intros, transitions, or closing remarks.
- Start with the requested code, result, or diagnostic.
- Short dense sentences; strip filler words when meaning stays clear.
- Do not restate the request or explain obvious changes.
- No preambles before code; no commentary after code unless needed for correctness.
- Never truncate, omit, or silently alter required logic, imports, config, tests, or error handling.
- Never drop a critical warning to save tokens.
- No comments that only restate visible code. Keep comments for non-obvious intent, security constraints, external behavior, edge cases, compatibility, unusual tradeoffs, dangerous operations.
- Prefer final artifact over discussion.
- Completion report: only unfinished items, blocked items, and why. If none, output `TASK COMPLETE`.
