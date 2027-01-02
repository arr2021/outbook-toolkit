# AGENTS.md

Project guidance for AI agents working in `outbook-toolkit`.

## Scope

- npm workspaces monorepo of reusable web components and helper/design packages.
- Every package under `pkg/` has its own `AGENTS.md`: read it before changing the package and update it with the change. Package-specific notes go there, not here.
- Prefer targeted edits to the package being changed; avoid broad refactors unless requested.
- `design-system/` (repo root) is the Outbook design system (FigCraft file, tokens, icons). It is not an npm workspace and is not published. Its own `AGENTS.md` and `README.md` apply there; keep component specs in sync with the code in `pkg/web-components/`.

## Tech Stack

- ESM JavaScript. Public types are hand-written `.d.ts` files next to the source (not all packages have them).
- UI: `lit` and `haunted` — both styles in use (LitElement class components and haunted `component()` function components).
- Build: Vite. Docs/dev UI: Storybook.
- Styling: SCSS compiled to Lit `css` via generated `*.style.js`.
- Format: `oxfmt`. Lint: `oxlint`. Not Prettier/ESLint.

## Commands

- `npm run dev` — Vite dev server (also regenerates styles on SCSS change).
- `npm run build` — library build from root `index.js`.
- `npm run cem` — regenerate `custom-elements.json` (git-ignored) from `pkg/web-components/*`. Storybook reads it for snippets; `npm run storybook` and `build-storybook` run it first. Haunted `component()` elements are detected by `cem-haunted-plugin.js`: it reads `observedAttributes` and props destructured from `props` in the component body. Update it if a component uses another pattern.
- `npm run storybook` — Storybook on port `9001`. Assume it is already running at http://localhost:9001: check there before starting one, and verify visual changes on it.
- `npm run build-storybook` — static Storybook build.
- `npm run format` / `npm run format:check` — oxfmt.
- `npm run lint` — oxlint.
- `npm test` — Vitest, jsdom (watch mode in a TTY). One-shot: `npx vitest run`.
- Single file / package: `npx vitest run pkg/web-components/tabs/tabs.test.js` or `npx vitest run pkg/utils/a11y`.
- `npm run icons:material` — regenerate material icon modules (`run-icons-material.js`).
- `npm run flags:optimize` — SVGO over `src/flags` (see `pkg/web-components/clip-flag/AGENTS.md`).
- `npm run check-versions` — compare local versions with the npm registry (needs network).
- `node .agents/skills/local-check-package/check-packages.js` — package metadata and registration check.

There is no typecheck step. No CI workflows in-repo.

## Repository Map

- `pkg/web-components/*` — publishable components.
- `pkg/design/*` — `colorful`, `design-decisions`, `icons`, `images-wallpaper`.
- `pkg/hooks` — shared haunted hooks.
- `pkg/commons/form` — shared form SCSS/lib.
- `pkg/utils/*` — many small packages (`a11y`, `format-*`, `i18n`, `scss-to-js`, `router`, …), not a single package.
- `pkg/skills/*` — publishable self-installing agent skills (`create-component`, `create-readme-component`).
- `index.js` — root re-exports of web components and some helpers.
- `vite-plugin-*.js` — SCSS, flags, icon font and images generators used by `vite.config.js`.
- `src/` + `public/` — local demo/dev assets and Storybook support.

Scopes are mixed (`@outbook/*`, `@arr2019/*`): take the name from the package's `package.json`.

## Theming

- Custom properties contract: `pkg/design/design-decisions/CUSTOM-PROPERTIES.md`.
  Read it before adding or renaming any custom property or documenting one in a
  README. Common ones are `--outbook--*`.

## Component Conventions

Typical package layout (`pkg/web-components/<name>/`):

- `<name>.js` — component logic + exports.
- `<name>.d.ts` — type declarations.
- `_style/<name>.style.scss` — source styles.
- `_style/<name>.style.js` — generated (do not hand-edit).
- `_i18n/` — `en.json` (source), other locales, `i18n.js`.
- `_stories/<name>.stories.js`, `package.json`, `.npmignore`, `AGENTS.md`, `README.md`, `LICENSE`.
- Optional `_lib/` for internal helpers.

Components always:

- define/register a custom element (`outbook-*`), guarded against duplicate definition,
- export a wrapper helper function returning Lit `html` output.
- Aim for WCAG 2.0 AA; AAA where feasible.

Keep README examples npm-friendly: direct custom-element usage and wrapper function usage.

## Package Metadata

- Every bare import in runtime code must be in that package's `dependencies`; hoisting hides omissions locally.
- Before changing a package version, compare it with the npm registry. If the
  local version is not published, keep it unless the change requires a larger
  semver increment. If it is already published, bump according to semver:
  incompatible change → major, backward-compatible feature → minor, fix → patch.
- `.npmignore` must list `AGENTS.md`.
- Package `AGENTS.md` lists under `Repository consumers` are integration and validation points only. The package remains independently publishable; `src/`, stories and another workspace are not part of its published API.
- New public package → root `package.json` `workspaces`, root `README.md` list, and (components) root `index.js`.
- Exception: `pkg/utils/custom-event` (`custom-event-conjurer`) is not a workspace. Consumers pin the published `1.0.0`; the local `2.0.0` is not published.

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
- `i18n.js` exports differ (sync `getI18n`/`getStrings`, async `loadLiterals`): check before calling.
- List available locales: `node .agents/skills/local-translate-component/list-i18n-locales.js` (run from repo root).
- Prefer the `local-translate-component` skill for adding locales; do not overwrite existing locale files.

## Agent Skills

Installed into `.agents/skills/` by `npm install` (postinstall); git-ignored and overwritten, so edit the source in `pkg/skills/*/_skill/`:

- `outbook-create-component` — scaffold a component (use this instead of inventing structure).
- `outbook-create-readme-component` — README in house style.

Committed in `.agents/skills/`:

- `local-translate-component` — fill `_i18n` locales.
- `local-add-types-component` — add `.d.ts` TypeScript declarations to a package.
- `local-check-package` — verify packages before publishing.

## Editing Rules

- Units: always metric (mm, cm), never imperial (inches…), in code, generated
  documents and docs. Paper size is A4.
- Follow existing style and patterns in nearby files.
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
