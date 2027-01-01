# AGENTS.md

`outbook-form-input-text`: text/email/password field (haunted). Wrapper: `FormInputText(props)`.

## Layout

- `_lib/icon-list.js`: password visibility icons.
- Field styles and error/description templates come from `@outbook/commons-form`.

## API

- Attributes: `type`, `input-name`, `input-value`, `input-id`, `label`, `labelledby`, `description`, `placeholder`, `autocomplete`, `icon`, `required="required"`, `disabled`, `size="compact"`, `validate-message`, `lang`, `test-id`.
- `icons` is a JS property mapping icon names to SVG templates.
- Events (bubbling, composed): `validated` `{ isValid }`, `input-change` and `input-submit` `{ value, originalEvent }`, `input-keyup` `{ originalEvent }`.
- Methods, assigned after first render: `reset()`, `getValue()`, `focus()`.
- Wrapper renames: `id`, `inputValue`, `isRequired`, `isDisabled`, `validateFn`, `onKeyup`, `onInput`, `onSubmit`.

## Gotchas

- `size="compact"` is CSS only (`:host([size='compact'])`). Keep the field at 40px, the height of `button-action` and compact `button-default`.
- Theming: common properties only (`design-decisions/CUSTOM-PROPERTIES.md`).
- `input-value` is read with `getAttribute` (haunted would turn `""` into `true`).
- The input is written only when `input-value` changes and differs, to keep the caret.
- The internal input is in the shadow root; use `getInternalInput()`.
- `input-submit` is skipped during IME composition. Consumers block form submission through `originalEvent.preventDefault()`.
- Validity comes from native constraint validation; visible errors appear on blur.
- `labelledby` text is copied to `aria-label` at render time with `getReferencedText` from `@outbook/a11y` (ID references cannot cross Shadow DOM).
- The input does not take part in an outer `<form>`.
- `autocomplete` is forwarded to the internal input; omitted when empty. Login and password fields should set it (WCAG 1.3.5).

## Test

`npx vitest run pkg/web-components/form-input-text`
