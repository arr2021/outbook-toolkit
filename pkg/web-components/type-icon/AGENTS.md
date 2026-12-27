# AGENTS.md

SVG/font icon elements used by many other components here. No `.d.ts`.

## Entry points (`package.json` exports)

- `.` (`index.js`): `TypeIcon` and `TypeIconOpen`.
- `./shadow` (`type-icon.js`): `outbook-type-icon`, Shadow DOM.
- `./open` (`type-icon-open.js`): `outbook-type-icon-open`, light DOM.
- `./type-icon-open` (`_type-icon-open.scss`): global styles for the open variant.

## API

- Wrappers take `icon` (becomes the `name` attribute, default `warning`), `size`, `icons`, `extraClasses`.
- `icons` is a property: name to Lit `svg` template. Plain strings render as text, not markup.
- A template without `<svg` is wrapped in an SVG with `viewBox="0 -960 960 960"` (Material Symbols).
- Neither variant ships a default icon set.
- Shadow variant renders an empty SVG for unknown names; open variant falls back to
  `<i class="type-icon-<name>">` for an icon font.
- Both are decorative (`aria-hidden="true"`); callers provide accessible names.

## Styles

- Sizes `XXS` to `XXL` come from `_style/_variables.scss`, shared by both stylesheets.
  `_style/type-icon.style.scss` also repeats them as literal selectors.
- Keep `_type-icon-open.scss` and `_variables.scss` published.

No tests.
