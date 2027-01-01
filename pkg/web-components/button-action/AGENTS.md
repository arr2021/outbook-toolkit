# AGENTS.md

`outbook-button-action`: native `<button type="button">` with optional icon and text.
Wrapper `ButtonAction(props)`.

## API

- Properties: `text`, `icon`, `icons` (name to SVG template map), `disabled`, `label`
  (`aria-label`), `truncateText` (`truncate-text`), `testId` (`test-id`, to `data-test-id`).
- Wrapper renames `isDisabled` to `disabled`; also takes `extraClasses`, `id`, `eventFn`.
- Event `button-interaction` (bubbles, composed) on click, detail `{ originalEvent }`.
- `focus()` focuses the inner button.
- CSS: `--outbook-button-action-accent-{50,100,300,600,800,950}` (single hyphen before `accent`).

## Gotchas

- Icon-only buttons need `label` for an accessible name.
- With `truncateText`, `text` is also set as the `title` tooltip.
- Icon is rendered through `TypeIcon` (shadow variant) at size `S`; there is no built-in icon set.
- Keep `button-action.d.ts` in sync.

No tests.
- Disabled opacity comes from `props.disabled-opacity()` (`@outbook/design-decisions/custom-properties`).
