# @outbook/webcomponents-form-input-switch

This package provides a customizable switch form input web component.

## Installation

```bash
npm install @outbook/webcomponents-form-input-switch
```

## Usage

```javascript
import { html } from 'lit';
import { FormInputSwitch } from '@outbook/webcomponents-form-input-switch';

function render() {
  return html`
    ${FormInputSwitch({
      name: 'my-switch',
      label: 'Enable Feature',
      value: 'feature-enabled',
      isChecked: true,
      fnEvent: (e) => console.log('Switch changed:', e.target.checked),
    })}
  `;
}
```

### Direct HTML Usage

You can also use the custom element directly in your HTML. Remember to import the component's JavaScript for the custom element to be defined.

```javascript
import '@arr2019/webcomponents-form-input-switch';
```

```html
<outbook-form-input-switch
  name="feature-toggle"
  label="Toggle Feature"
  value="feature-value"
></outbook-form-input-switch>
```

## Component: `outbook-form-input-switch`

This is the underlying web component. It can be used directly in HTML or in any framework.

### Properties

| Attribute      | Property     | Type      | Default     | Description                                                     |
|----------------|--------------|-----------|-------------|-----------------------------------------------------------------|
| `name`         | `name`       | `String`  | `''`        | The name for the input element.                                 |
| `label`        | `label`      | `String`  | `''`        | The text label displayed next to the switch.                    |
| `value`        | `value`      | `String`  | `''`        | The value associated with the input.                            |
| `icon`         | `icon`       | `String`  | `'checkmark'` | The icon to display on the switch indicator.                    |
| `input-id`     | `inputId`    | `String`  | `null`      | The ID for the underlying `<input>` element. If not provided, a unique ID is generated. |
| `test-id`      | `testId`     | `String`  | `null`      | A `data-test-id` attribute for testing purposes.                |
| -              | `props`      | `Object`  | `{}`        | An object for passing properties that are not easily set via attributes. |
| -              | `icons`      | `Object`  | `SWITCH_ICONS` | An object containing the icon definitions.                     |

The `props` object can contain the following keys:

| Key          | Type       | Default       | Description                                  |
|--------------|------------|---------------|----------------------------------------------|
| `isChecked`  | `Boolean`  | `false`       | Whether the switch is in the "on" state.     |
| `isDisabled` | `Boolean`  | `false`       | If `true`, the switch is disabled and cannot be interacted with. |
| `fnEvent`    | `Function` | `() => true`  | A callback function executed when the switch's state changes. It receives the `change` event as an argument. |

### Events

- **`change`**: Fired when the user toggles the switch. The `event.target.checked` property can be used to get the new state.

### Styling

This component does not use Shadow DOM, so its internal elements can be styled directly using global stylesheets. The main container has the class `.switch`.

You need to include the component's SCSS file in your project's main stylesheet.

```scss
@import '@outbook/webcomponents-form-input-switch/form-input-switch';
```

## License

This component is licensed under the Apache-2.0 License.
