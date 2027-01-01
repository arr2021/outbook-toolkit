# @outbook/webcomponents-form-input-text

This package provides a customizable text input form web component, supporting various input types, validation, and internationalization.

## Installation

```bash
npm install @outbook/webcomponents-form-input-text
```

## Usage

### As a Lit Element

```javascript
import { html } from 'lit';
import { component, useState } from 'haunted';
import { FormInputText } from '@outbook/webcomponents-form-input-text';

function MyForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleValidation = event => {
    console.log(
      `Input validity for ${event.target.inputName}:`,
      event.detail.isValid
    );
  };

  const handleEmailInput = event => {
    setEmail(event.detail.value);
  };

  const handlePasswordInput = event => {
    setPassword(event.detail.value);
  };

  return html`
    <form>
      ${FormInputText({
        type: 'email',
        inputName: 'email',
        label: 'Email Address',
        autocomplete: 'username',
        isRequired: true,
        inputValue: email,
        onInput: handleEmailInput,
        validateFn: handleValidation
      })}
      ${FormInputText({
        type: 'password',
        inputName: 'password',
        label: 'Password',
        autocomplete: 'current-password',
        isRequired: true,
        inputValue: password,
        onInput: handlePasswordInput,
        validateFn: handleValidation
      })}
    </form>
  `;
}

customElements.define('my-form', component(MyForm));
```

### Direct HTML Usage

You can also use the custom element directly in your HTML. Remember to import the component's JavaScript for the custom element to be defined.

```javascript
import '@outbook/webcomponents-form-input-text';
```

```html
<outbook-form-input-text
  type="text"
  input-name="username"
  label="Username"
  autocomplete="username"
  input-value="initial_value"
  required="required"
  lang="en"
></outbook-form-input-text>

<script>
  document
    .querySelector('outbook-form-input-text')
    .addEventListener('validated', e => {
      console.log('Input validated:', e.detail.isValid);
    });
  document
    .querySelector('outbook-form-input-text')
    .addEventListener('input-keyup', e => {
      console.log('Input keyup:', e.detail.originalEvent);
    });

  // To access methods like reset() or getValue()
  const myInput = document.querySelector('outbook-form-input-text');
  console.log(myInput.getValue());
  // myInput.reset();
</script>
```

## Component: `outbook-form-input-text`

This is the underlying web component. It can be used directly in HTML or in any framework.

### Properties

| Attribute          | Property          | Type     | Default      | Description                                                                                                    |
| ------------------ | ----------------- | -------- | ------------ | -------------------------------------------------------------------------------------------------------------- |
| `type`             | `type`            | `String` | `'text'`     | The input type (e.g., `text`, `email`, `password`).                                                            |
| `input-name`       | `inputName`       | `String` | `''`         | The `name` attribute for the internal `<input>` element.                                                       |
| `label`            | `label`           | `String` | `''`         | The text for the input's label.                                                                                |
| `labelledby`       | `labelledby`      | `String` | `undefined`  | ID of an external label. Its text is copied to the input's `aria-label`.                                       |
| `placeholder`      | `placeholder`     | `String` | `undefined`  | The `placeholder` text for the input.                                                                          |
| `autocomplete`     | `autocomplete`    | `String` | `undefined`  | `autocomplete` token of the internal `<input>` (e.g. `current-password`, `new-password`).                      |
| `input-id`         | `inputId`         | `String` | `null`       | The `id` for the internal `<input>`. A unique ID is generated if not provided.                                 |
| `icon`             | `icon`            | `String` | `null`       | The name of an icon to display inside the input.                                                               |
| `.icons`           | `icons`           | `Object` | `{}`         | An object containing icon definitions.                                                                         |
| `input-value`      | `inputValue`      | `String` | `''`         | Value of the input. Synced when the attribute changes; identical user edits are not rewritten (caret is kept). |
| `required`         | `required`        | `String` | `'optional'` | Set to `'required'` to make the field mandatory.                                                               |
| `disabled`         | `disabled`        | `String` | `false`      | Set to `'disabled'` to disable the input.                                                                      |
| `validate-message` | `validateMessage` | `String` | `''`         | A custom error message to display on validation failure.                                                       |
| `lang`             | `lang`            | `String` | `'en'`       | Sets the language for localization (e.g., "en", "es").                                                         |
| `size`             | -                 | `String` | `'default'`  | `'compact'` renders a 40px field, the height of `button-action` and compact `button-default`.                  |
| `test-id`          | `testId`          | `String` | `null`       | A test identifier for testing purposes (`data-test-id`).                                                       |

### Methods

- **`reset()`**: Resets the input value and validation state.
- **`getValue()`**: Returns the current value of the input.
- **`focus()`**: Moves focus to the internal `<input>`.

### Events

- **`validated`**: Dispatched whenever the input's validity changes. `event.detail.isValid` (boolean) indicates the current validity.
- **`input-change`**: Dispatched on every native `input` event (typing, paste, autofill). `event.detail.value` contains the current value; `event.detail.originalEvent` the native event.
- **`input-submit`**: Dispatched on `Enter` (not during IME composition). `event.detail.value` contains the current value; `event.detail.originalEvent` the native `keydown` event (call `preventDefault()` on it to block implicit form submission).
- **`input-keyup`**: Dispatched on every `keyup` event inside the input. `event.detail.originalEvent` contains the original `keyup` event.

### Styling

This component renders in Shadow DOM and applies its styles internally from the bundled `*.style.js` theme. No global stylesheet include is required.

### Custom Properties

Can be used with the CSS `light-dark` function. See [common custom properties](https://github.com/arr2021/outbook-toolkit/blob/main/pkg/design/design-decisions/CUSTOM-PROPERTIES.md).

| Custom Property                            | Description                       |
| ------------------------------------------ | --------------------------------- |
| `--outbook--focus-color`                   | Color of the focus outline.       |
| `--outbook--focus-width`                   | Width of the focus outline.       |
| `--outbook--focus-offset`                  | Gap of the focus outline.         |
| `--outbook--disabled-opacity`              | Opacity when disabled.            |
| `--outbook--text-color`                    | Label color.                      |
| `--outbook--field-text-color`              | Field value and icon color.       |
| `--outbook--field-background-color`        | Field background.                 |
| `--outbook--field-border-color`            | Field bottom border.              |
| `--outbook--action-hover-background-color` | Password button hover background. |
| `--outbook--error-color`                   | Invalid field and error message.  |
| `--outbook--info-color`                    | Description message.              |

## License

This component is licensed under the Apache-2.0 License.
