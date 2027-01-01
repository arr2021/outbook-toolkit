# AGENTS.md

`outbook-form-group-radio`: radio group (haunted). Wrapper: `FormGroupRadio(props)`.

## Layout

- `_lib/form-input-radio.js` defines the internal `outbook-form-input-radio`, rendered without Shadow DOM.
- Item styles are in `_style/_form-input-radio.scss`, included by the group stylesheet.
- `_style/_variables.scss` holds container-query breakpoints. `_lib/icon-list.js` is empty and unused.

## API

- Attributes: `labelledby`, `name`, `orientation` (`horizontal` default, `vertical`).
- JS properties: `props` (`items`, `currentValue`, `isColorSelection`, `isImageSelection`) and `icons`. The wrapper passes its whole argument as `props`.
- Item fields: `value`, `label`, `icon`, `icons`, `flag`, `image`, `isDisabled`, `eventFn`, `extraClasses`.
- `eventFn` is per item and receives the native `change` event. The group dispatches no event.
- Wrapper-only: `isVertical`, `extraClasses`.

## Gotchas

- `currentValue` changes resync the internal selection.
- `labelledby` text is copied to `aria-label` with `getReferencedText` from `@outbook/a11y` (ID references cannot cross Shadow DOM).
- Checked state is derived from `currentValue`; an item's `isChecked` is overridden.
- Custom properties: common `control-*-color`, `checked-*-color`, `disabled-opacity` and `focus-*`; own `item-background-color` (also `--checked`) wins over the common background. Keep `README.md` and `design-decisions/CUSTOM-PROPERTIES.md` in sync.
- Color swatches are themed through `::part(color-<value>)`.
- Internal radio styles target the `outbook-form-input-radio` tag name; keep them in sync.
- The native inputs live in Shadow DOM, so they do not take part in an outer `<form>`.
- The focus ring goes outside the item (page background), so a single `--outbook--focus-color` works checked or not. Do not use `outline.*-alt`: the override cancels the inversion.

## Test

`npx vitest run pkg/web-components/form-group-radio`
