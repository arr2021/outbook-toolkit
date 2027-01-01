# AGENTS.md

`@outbook/commons-form`: shared templates, helper and SCSS for form components. No custom element.

## Layout

- `index.js` re-exports `_lib/`.
- `_common-form.scss`: imported as `@outbook/commons-form/common-form`.

## API

- `renderError({ inputInvalid, validateMessage, literals, descriptionId, testId })`: falls back to `literals.validation.fieldMandatory`.
- `renderDescription({ description, descriptionId, testId })`.
- Both return `nothing` when inactive and render `outbook-notification-alert`; `descriptionId` becomes its host `id`.
- `isAttributeEnabled(value)`: true for `true`, `''`, `'true'`, `'disabled'`.
- SCSS: `style()` mixin (emits its own `:host`, so include it outside any selector), `$input-padding`, `$icon-padding`.

## Repository consumers

- Compiled into each consumer's `*.style.js`: after SCSS changes, rebuild them and check the diff.
- `--_input-*` colors default from `--outbook--field-*` / `--outbook--error-color`.
- Keep `--_input-border-color` at 3:1 against the page (WCAG 1.4.11).
- `form-input-text` and `form-combobox-select`; check both after any change.
- Class names (`.form-element*`, `.is-invalid`, `.is-disabled`) and `--_input-*` properties are a contract with their templates and styles.

No package tests; run `npx vitest run pkg/web-components/form-input-text`.
