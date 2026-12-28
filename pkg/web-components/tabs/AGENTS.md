# AGENTS.md

`outbook-tabs`: WAI-ARIA automatic/manual-activation tabs (haunted). Wrapper:
`Tabs(props)`.

## A11Y

Implements the W3C WAI-ARIA Authoring Practices tabs pattern. Target: WCAG 2.0
AA, AAA where feasible.

- https://www.w3.org/WAI/ARIA/apg/patterns/tabs/examples/tabs-automatic/
- https://www.w3.org/WAI/ARIA/apg/patterns/tabs/examples/tabs-manual/

### Rendered structure (shadow DOM)

- `div[role="tablist"][aria-orientation="horizontal"]` holds one
  `button[type="button"][role="tab"]` per item.
- Tab: `id="<baseId>-tab-<i>"`, `aria-controls="<baseId>-content-<i>"`,
  `aria-selected`, roving `tabindex` (`0` on the selected tab, `-1` on others).
- Panel: `div[role="tabpanel"][tabindex="0"]`,
  `aria-labelledby="<baseId>-tab-<i>"`, `hidden` when not selected.
- `baseId` is `tabs-<uuid>` per instance. ID references resolve inside the
  component's shadow root; consumers must not depend on them.

### Accessible names

- Tablist: set by the `ariaLabel` prop (`aria-label`). The component sets no
  default, so a tablist without `ariaLabel` is unnamed. Always set it,
  especially on pages with several tablists.
- Tab: its visible `title`. `item.ariaLabel` replaces that name, so it must
  contain the visible text (WCAG 2.5.3 Label in Name), e.g. title `Edit`,
  ariaLabel `Edit profile`.
- Panel: named by its tab through `aria-labelledby`. No extra label is needed.

### Keyboard (both modes)

- Tab: moves focus into the selected tab, then to the visible panel, then out
  of the component. Unselected tabs are not in the Tab order.
- Arrow Left/Right: move focus to the previous/next tab; wrap at both ends.
- Home/End: focus the first/last tab.
- Arrow, Home and End keys call `preventDefault()` and `stopPropagation()`.
- Enter/Space: activate the focused tab (`preventDefault()` on keydown).
- Focus and selection are independent. Focus may sit on an unselected tab until
  activation.

### Mode-specific behavior

- Manual activation (default): arrow, Home and End only move focus; click,
  Enter or Space activates. Use when showing a panel may have latency.
- Automatic activation: arrow, Home and End move focus and activate at once, so
  selection follows focus. Use only when every panel displays instantly, with
  no loading or reflow.

### Panels

- Every panel has `tabindex="0"`, as in the APG examples, so keyboard users can
  scroll or reach content whose first element is not focusable. Panels with
  interactive content still get one extra stop.
- Inactive panels use `hidden`: removed from the accessibility tree and the Tab
  order.
- Slotted content is the consumer's responsibility: keep headings, landmarks
  and focus order inside each panel logical.
- With `isInDialog`, content is wrapped in `outbook-scrollable`. Scrolling must
  stay keyboard-operable.

### Presentation

- Selection is shown by `aria-selected` and the `is-selected` class. Do not
  rely on color alone to mark the selected tab.
- Keep the focus indicator visible in forced-colors/high-contrast mode, and
  make it distinct from the selection indicator.
- Tabs and panel content must reflow at narrow widths and at 400% zoom
  (WCAG 1.4.10). Check the tab list at those sizes.

### Change checklist

- Verify the APG keyboard map above still holds (`Tab`, arrows, `Home`, `End`,
  `Enter`, `Space`) in both modes.
- Verify one `aria-selected="true"` and one `tabindex="0"` tab after every
  activation.
- Run an automated audit (axe or similar) on a story for each mode, and a
  manual check with a screen reader when keyboard or ARIA behavior changes.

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
