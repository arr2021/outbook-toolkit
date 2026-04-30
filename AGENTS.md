# AGENTS.md

Project guidance for Gemini, Claude, Codex and other AI agents when working in `outbook-toolkit`.

## Scope

- This repository is a npm workspaces monorepo.
- Main focus is reusable web components plus helper/design packages.
- Prefer targeted edits to the package being changed; avoid broad refactors unless requested.

## Tech Stack

- Language: JavaScript (ES modules) strongly preferred over TypeScript in source.
- UI libraries: `lit` and `haunted`.
- Build tool: Vite.
- Docs/dev UI: Storybook.
- Styling: SCSS. Shadow DOM components use generated `*.style.js` from `*.style.scss`.

## Repository Map

- `pkg/web-components/*`: publishable web components.
- `pkg/design/*`: helper/design packages (`colorful`, `design-decisions`, `icons`).
- `pkg/hooks`: shared hooks for haunted.
- `pkg/utils`: shared utilities.
- `index.js`: root exports for all public packages.
- `vite.config.js`: build config and custom plugins.
- `vite-plugin-scss-to-lit.js`: compiles `pkg/**/*.style.scss` into `*.style.js`.
- `src/` + `public/`: local demo/dev assets and stories support files.

## Local Commands

- `npm run dev`: Vite dev server.
- `npm run build`: build library.
- `npm run storybook`: run Storybook on port `9001`.
- `npm run build-storybook`: static Storybook build.
- `npm run icons:material`: regenerate material icon modules.
- `npm run flags:optimize`: optimize SVG flags.
- `npm run check-versions`: check workspace version consistency.

## Component Conventions

- Typical package layout:
  - `<pkg>/<name>.js` for component logic and exports.
  - `<pkg>/_style/<name>.style.scss` for styles.
  - Generated `<pkg>/_style/<name>.style.js` (do not hand-edit).
  - `<pkg>/README.md`, `<pkg>/package.json`, and optional `_stories/*.stories.js`.
- Components always:
  - define/register a custom element (`outbook-*`),
  - export a wrapper helper function returning Lit template output.
  - WCAG 2.0 compliant, AA level, features of AAA level as posible.
- Keep README examples npm-friendly:
  - direct custom-element usage,
  - wrapper function usage.
- Localization:
  - always in `_i18n` folder
  - available translations in `./config/available_translations.js`

## Build and Style Notes

- The SCSS-to-Lit plugin watches `pkg/**/*.scss`.
- Files matching `*.style.scss` compile to sibling `*.style.js`.
- Import `styleComponent` from generated `*.style.js` in Lit/Haunted components.
- Do not manually edit generated `*.style.js` files.

## Editing Rules

- Follow existing style and patterns in nearby files.
- Update root `index.js` exports when adding a new public package.
- Update root `README.md` package list when adding/removing packages.
- Keep changes minimal and package-scoped when possible.
- Ignore heavy/generated folders and files covered by `.geminiignore` (`node_modules`, `dist`, lockfiles, media, `*.style.js`, etc.).

## Browser support

All code should be compatible with:
 - Currently supported Firefox ESR (and v115)
 - 5 latest versions of Blink browsers
 - 3 latest versions of Safari

## Licensing

- Default license for packages is Apache-2.0.
- Exceptions currently used:
  - `pkg/design/colorful`: MIT (Tailwind-derived palettes).
  - `pkg/design/icons`: MIT (Google Material icons).

## What agent should do when...
- I ask for a basic webcomponent? If not specified will be a lit element webcomponent, with similar structure as ones of the rest of webcomponents. Will generate a basic component, with specified name, but html will be a placeholder, unless specified. Will be some attributes, but as example.
