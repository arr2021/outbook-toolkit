# @outbook/colorful

Color palettes as SCSS variables, JS objects and Tailwind `@theme` CSS. MIT (Tailwind-derived).

## Layout

- `_palettes-oklch.scss`, `_palettes-hex.scss`: forward the palettes and define `$white`/`$black`.
- `palettes/oklch/`: `_<name>.scss` + `<name>.js` pairs (`tw-*`, caribe, conifer, indico, malva) and `basic.js`.
- `palettes/hex/`: brand palettes and `basic.js` only (no `tw-*`).
- `palettes/tailwind/`: CSS for brand palettes only.
- `index.js` → `palettes/index.js`: `palettes.oklch.*`, `palettes.hex.*` (`tw-red` is keyed `red`).

## Invariants and gotchas

- No generator: keep SCSS, JS and Tailwind CSS values in sync by hand.
- SCSS names are `$<color>_<step>` (`$red_500`), without the `tw-` prefix.
- A new palette needs a forward in `_palettes-*.scss` and an entry in `palettes/index.js`.
- Tailwind imports keep the extension: `@outbook/colorful/palettes/tailwind/caribe.css`.
- Used by `design-decisions` and many components: renaming variables is breaking.

## Validation

- `npx sass --load-path=node_modules --no-source-map pkg/design/colorful/_palettes-oklch.scss` (also `-hex`)
- `npx oxfmt --check pkg/design/colorful && npx oxlint pkg/design/colorful`
- `npm pack --dry-run -w @outbook/colorful`
