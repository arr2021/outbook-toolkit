# AGENTS.md

`outbook-tabs`: WAI-ARIA automatic/manual-activation tabs (haunted). Wrapper:
`Tabs(props)`.

## A11Y

Follow the W3C WAI-ARIA tabs patterns:

- https://www.w3.org/WAI/ARIA/apg/patterns/tabs/examples/tabs-automatic/
- https://www.w3.org/WAI/ARIA/apg/patterns/tabs/examples/tabs-manual/

Core requirements in both modes:

- Use one `tablist`, tabs with `role="tab"`, and linked `tabpanel` elements.
- Each tab references its panel with `aria-controls`; each panel uses
  `aria-labelledby` to reference its tab.
- Exactly one tab is selected. Set `aria-selected` and show only its panel.
- Tab enters the selected tab. Arrow Left/Right wrap; Home/End focus the first
  and last tabs. Prevent handled-key defaults and stop propagation.
- Prefer native `button` elements for tabs so Enter/Space retain native
  activation semantics. Roving `tabindex` keeps one tab in the page Tab order.
- Panels should be focusable with `tabindex="0"` when their first meaningful
  content is not already focusable.

Mode-specific requirements:

- Manual activation: arrow, Home and End only move focus; click, Enter or
  Space activates. Use this mode when displaying a panel may have latency.
- Automatic activation: arrow, Home and End move focus and immediately
  activate, so selection follows focus. Use it only when all panels can be
  displayed instantly, without noticeable loading or reflow.

Presentation requirements:

- Give the tablist an accessible name with `aria-label` or
  `aria-labelledby`, especially when a page has multiple tablists.
- Keep selection and keyboard focus independently perceivable.
- Preserve visible focus in forced-colors/high-contrast modes; do not rely on
  color alone to distinguish the selected tab.
- Let tabs and panel content reflow at narrow widths and when zoomed.

## API

- Configured only through the `props` JS property; no observed attributes, no events.
- `props`: `items`, `currentTabIndex` (initial only), `activationMode`,
  `isInDialog`, `ariaLabel`; the wrapper also reads `extraClasses`.
- Item: `{ title, content(), id?, ariaLabel? }`.
- The wrapper renders each `content()` in light DOM with `slot="slot-<id || index>"`. Direct users need both `props.items` and matching slotted children.
- When a public property is added or changed, update the Storybook controls and
  add stories for each behaviorally distinct case (for example, manual and
  automatic activation).

## Invariants

- `activationMode` accepts `manual` (default) and `automatic`.
- Arrow keys, Home and End always move focus.
- In automatic mode those keys also activate; manual mode requires click,
  Enter or Space.
- One tab has `tabindex="0"`; inactive panels are `hidden`.
- Invalid indices fall back to 0.
- `isInDialog` wraps each panel in `outbook-scrollable` (used by `modal-dialog`).

## Test

`npx vitest run pkg/web-components/tabs`
