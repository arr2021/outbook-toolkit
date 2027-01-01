# AGENTS.md

`outbook-form-combobox-select`: select-only combobox (haunted). Wrapper: `FormComboboxSelect(props)`.

## Layout

- `_lib/` holds keyboard mapping, type-ahead, index math, option normalization and option template.
- `_stories/_lib/` holds the Storybook decorator and sample options.
- Field styles and error/description templates come from `@outbook/commons-form`.

## API

- `options` is a JS property only: strings or `{ value, label, content, key, selected }`. New fields must be copied in `_lib/normalize-options.js`, or they are dropped.
- Attributes: `input-name`, `label`, `labelledby`, `description`, `input-id`, `placeholder`, `required="required"`, `disabled`, `size="compact"`, `validate-message`, `lang`, `test-id`.
- Events (bubbling, composed): `change` `{ index, value, label, option }`, `validated` `{ isValid }`, `input-keyup` `{ originalEvent }` (dispatched on `keydown`).
- Methods, assigned after first render: `reset()` (clears the selection), `getValue()`.
- Wrapper renames: `id`, `isRequired`, `isDisabled`, `validateFn`, `onKeyup`, `onChange`.

## Gotchas

- `size="compact"` is CSS only: field and options are 40px, like `form-input-text` compact.
- Theming: common properties only (`design-decisions/CUSTOM-PROPERTIES.md`).
- Type-ahead matches the start of `label`, not `content`. Give a text `label` when `content` is a template.
- Option mousedown must keep `preventDefault()`, otherwise blur closes the list before the click.
- `validated` also fires about 100 ms after mount and on selection changes; visible errors appear only after blur, Escape or outside click.
- The hidden input lives in Shadow DOM, so it does not take part in an outer `<form>`.
- `selected` only preselects while nothing is selected, and is re-evaluated only when the option count changes.
- Without `label`, the `labelledby` text is copied to `aria-label` with `getReferencedText` from `@outbook/a11y` (ID references cannot cross Shadow DOM).

## Test

`npx vitest run pkg/web-components/form-combobox-select`
