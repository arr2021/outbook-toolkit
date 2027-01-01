# AGENTS.md

`outbook-color-switch`: color swatch radio group. Wrapper `ColorSwitch(props)`.

## Layout

- `_i18n/i18n.js`: `getI18n(lang)` (keys `selected`, `noSelected`), exact match with `en` fallback.

## API

- Properties: `label` (radiogroup name), `labelSelected` (`label-selected`), `lang`,
  `inputName` (`input-name`), `items`, `selectedValue` (`selected-value`).
- `items`: `{ name, value, code, disabled? }`; also accepted as a JSON attribute.
  Entries without a string `name` or a `value` are dropped; values are compared as strings.
- Event `color-change` (bubbles, composed), detail `{ value, item }`, only when the value changes;
  wrapper `eventFn`.
- CSS: `--outbook-color-switch--outline-color`, `--outbook-color-switch--label-display`.

## Gotchas

- Keep `lang` empty by default (element and wrapper) so `resolveLocale` can inherit it.
- Without valid items nothing but an empty container renders.
- Keep native radio inputs (keyboard behavior) and the `aria-live` announcement;
  inputs are visually hidden and the adjacent `.item-color` shows focus, checked and disabled states.
- The wrapper generates a new default `inputName` on each call.

Test: `npx vitest run pkg/web-components/color-switch`.
- Disabled swatches use a fixed `opacity: 0.1` on purpose, not the shared `disabled-opacity`.
