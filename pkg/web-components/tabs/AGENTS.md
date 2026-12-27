# AGENTS.md

`outbook-tabs`: WAI-ARIA manual-activation tabs (haunted). Wrapper: `Tabs(props)`.

## API

- Configured only through the `props` JS property; no observed attributes, no events.
- `props`: `items`, `currentTabIndex` (initial only), `isInDialog`, `ariaLabel`; the wrapper also reads `extraClasses`.
- Item: `{ title, content(), id?, ariaLabel? }`.
- The wrapper renders each `content()` in light DOM with `slot="slot-<id || index>"`. Direct users need both `props.items` and matching slotted children.

## Invariants

- Arrow keys, Home and End move focus only; click, Enter or Space activate.
- One tab has `tabindex="0"`; inactive panels are `hidden`.
- Invalid indices fall back to 0.
- `isInDialog` wraps each panel in `outbook-scrollable` (used by `modal-dialog`).

## Test

`npx vitest run pkg/web-components/tabs`
