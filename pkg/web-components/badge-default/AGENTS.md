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

- `@outbook/webcomponents-badge-file-extension` renders this badge and themes it through
  `--outbook-badge-default--border-color` and `--outbook-badge-default--text-color`.
- Per-status overrides: `--outbook-badge-default--status-<status>--border-color` / `--text-color`
  (not for `neutral`).

No tests.
