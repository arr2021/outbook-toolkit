# AGENTS.md

`outbook-form-input-switch`: checkbox with `role="switch"` (LitElement). Wrapper: `FormInputSwitch(props)`.

## Layout

- `_lib/list-icons.js` (thumb icons), `_lib/constants.js` (sizes `S`, `M`, `L`; default `L`).
- `_stories/decorator.js` shows the live state from `input-change`.

## API

- Attributes: `label`, `name`, `value`, `size`, `input-id`, `test-id`, `status` (`enabled`/`disabled`), `checked`.
- `checked` is a string, not a boolean attribute: only `checked="true"` turns it on; bare `checked` is false.
- Event `input-change` (bubbling, composed): `{ checked, originalEvent }`.
- Wrapper renames: `id`, `isDisabled`, `isChecked`, `eventFn`, `extraClasses`.

## Gotchas

- Invalid `size` falls back to `L`.
- The generated id is cached per instance; keep it stable across renders.
- The thumb position follows the native `:checked` state while the icon follows the `checked` property; keep both in sync.
- The accessible name comes from `label`.
- Theming: `--outbook-form-input-switch--*` for track and thumb; the rest is common (`design-decisions/CUSTOM-PROPERTIES.md`).
- The input lives in Shadow DOM, so it does not take part in an outer `<form>`.

## Design system

- Visual source of truth: `design-system/outbook-ds.figcraft`, page `form-input-switch`.
- Keep `Size=S/M/L`, `Checked`, `State=Default/Focus/Disabled`, and the visible label aligned with this package.
- Switch colors and dimensions are semantic `Color` and `Scale` tokens in `design-system/tokens/build-tokens.js`.

## Test

`npx vitest run pkg/web-components/form-input-switch`
