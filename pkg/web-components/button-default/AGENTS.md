# AGENTS.md

`outbook-button-default`: native `<button type="button">`, same look and code shape as `button-action`,
with a large default size.
Wrapper `ButtonDefault(props)`.

## API

- Properties: `text`, `label` (`aria-label`), `icon`, `icons`, `status` (`disabled`), `size`
  (`default`, `compact`), `truncateText` (`truncate-text`), `buttonRole` (`button-role`), `testId` (`test-id`).
- Wrapper maps `isDisabled` to `status`, `role` to `button-role`; also `extraClasses`, `id`, `testId`, `eventFn`.
- Event `button-interaction` (bubbles, composed) on click, detail `{ originalEvent }`
  (a click event, also for keyboard activation).
- `focus()` focuses the inner button.
- `_lib/constants.js`: roles `button` (default), `link`.
- CSS: common `--outbook--button-{background,text,hover-background}-color`; no own properties.

## Invariants

- Default size matches the height of the default `form-input-text`; `compact` has the metrics of
  `button-action`.
- Role `link` swallows Space so only Enter activates it.
- Icon-only needs `label`; the default size then uses a square padding.
- Icon is `TypeIcon` (shadow variant) at size `S`; there is no built-in icon set.
- `modal-dialog` themes it through the `button-*` properties.
- Disabled opacity comes from `props.disabled-opacity()` (`@outbook/design-decisions/custom-properties`).

No tests.
