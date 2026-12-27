# @outbook/icons

Lit `svg` icon templates with `.d.ts` files. Apache-2.0. Peer dependency: `lit`.

## Layout

- `material/`: generated Material Symbols (`<name>.js`, `<name>.d.ts`, `index.*`). Do not hand-edit.
- `branding/`: hand-maintained brand logos; keep `index.js` and `index.d.ts` in sync.

## Generator

- Edit root `config/icons-material.js`, then run `npm run icons:material` (`run-icons-material.js`; needs network).
- It refetches every icon. A failed fetch only logs, and drops that icon from `index.*`; check output and diff.
- Removed or renamed icons leave old files behind; delete them.
- Reserved words get a `_` suffix (`delete_`, alias `trash`).
- `vite-plugin-icon-font.js` is unrelated: it builds a font from `src/icons/`.

## Invariants

- `material/*` exports only the inner paths: consumers supply `<svg viewBox="0 -960 960 960">`.
- `branding/*` exports include their own `<svg>` element.
- Subpath imports have no extension: `@outbook/icons/material/add` (adding `.js` breaks resolution).

## Validation

- `node -e "import('./pkg/design/icons/index.js')"`
- `npx oxfmt --check pkg/design/icons && npx oxlint pkg/design/icons`
- `npm pack --dry-run -w @outbook/icons`
