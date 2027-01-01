# AGENTS.md

`outbook-button-default`: primary button rendered as a focusable `<span role="button|link">`.
Wrapper `ButtonDefault(props)`.

## API

- Properties: `text`, `label` (`aria-label`), `icon`, `icons`, `status` (`disabled`), `size`
  (`default`, `compact`), `buttonRole` (`button-role`), `testId` (`test-id`).
- Wrapper maps `isDisabled` to `status`, `role` to `button-role`; also `extraClasses`, `testId`, `eventFn`.
- Event `button-interaction` (bubbles, composed), detail `{ originalEvent }`.
- `_lib/constants.js`: roles `button` (default), `link`.
- CSS: `--outbook-button-default--text-color`, `--background-color`, `--background-color-hover`
  (same prefix).

## Invariants

- Not a native button: keyboard handling is manual. Role `button` reacts to Enter and Space,
  role `link` to Enter only.
- Disabled: `tabindex="-1"`, `aria-disabled="true"`, no listeners.
- Square icon-only style needs `label` and `icon` with no `text`.
- Uses `TypeIconOpen` (`@outbook/webcomponents-type-icon/open`, light DOM inside this shadow root),
  so icon sizing comes from this package's SCSS; global icon-font styles do not reach it.

No tests.
- Disabled opacity comes from `props.disabled-opacity()` (`@outbook/design-decisions/custom-properties`).
