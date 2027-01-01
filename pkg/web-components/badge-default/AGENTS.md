# AGENTS.md

`outbook-badge-default`: small Lit status badge. Wrapper `BadgeDefault(props)`.

## Layout

- `badge-default.js`, `badge-default.d.ts` (keep in sync).
- `_lib/constants.js`: `STATUS_LIST`, `STATUS_DEFAULT` (`neutral`).

## API

- Properties: `text`, `status` (`neutral`, `primary`, `success`, `warning`, `danger`), `live`.
- Wrapper: `text`, `status`, `isLive` (sets `.live`), `extraClasses` (host `class`).
- The element property is `live`; `isLive` exists only on the wrapper.
- `live` attribute: any value except `"false"` (case-insensitive) is true. It adds an animated dot.
- Unknown `status` falls back to `neutral`. No events, no slots.

## Gotchas

- Colors: common status properties (`design-decisions/CUSTOM-PROPERTIES.md`); one color for text and border.
- `--_badge-border-color` / `--_badge-text-color` are private hooks for `neutral`, used by
  `@outbook/webcomponents-badge-file-extension`.

No tests.
