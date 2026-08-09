# @outbook/webcomponents-color-switch

This package provides a color picker web component rendered as an accessible radio group.

## Installation

```bash
npm install @outbook/webcomponents-color-switch
```

## Usage

### As a Lit Element

```javascript
import { html } from 'lit';
import { ColorSwitch } from '@outbook/webcomponents-color-switch';

function render() {
  return html`
    ${ColorSwitch({
      label: 'Choose a color',
      items: [
        { name: 'Crimson', value: 'crimson', code: '#dc143c' },
        { name: 'Ocean', value: 'ocean', code: '#0077be' },
        { name: 'Forest', value: 'forest', code: '#228b22' }
      ],
      selectedValue: 'ocean',
      eventFn: e => console.log('Selected color:', e.detail.value)
    })}
  `;
}
```

### Direct HTML Usage

You can also use the custom element directly in your HTML. Remember to import the component's JavaScript for the custom element to be defined.

```javascript
import '@outbook/webcomponents-color-switch';
```

```html
<outbook-color-switch
  label="Choose a color"
  selected-value="ocean"
></outbook-color-switch>

<script>
  document.querySelector('outbook-color-switch').items = [
    { name: 'Crimson', value: 'crimson', code: '#dc143c' },
    { name: 'Ocean', value: 'ocean', code: '#0077be' },
    { name: 'Forest', value: 'forest', code: '#228b22' }
  ];
</script>
```

## Component: `outbook-color-switch`

This is the underlying web component. It can be used directly in HTML or in any framework.

### Properties

| Attribute        | Property       | Type     | Default              | Description                                                              |
| ---------------- | -------------- | -------- | -------------------- | ------------------------------------------------------------------------ |
| `label`          | `label`        | `String` | `''`                 | The accessible label for the radio group.                                |
| `label-selected` | `labelSelected`| `String` | `''`                 | Optional prefix for the selected color label. Falls back to i18n string. |
| `lang`           | `lang`         | `String` | `'en'`               | The language to use for internationalization.                            |
| `input-name`     | `inputName`    | `String` | `'color-input'`      | The name attribute for the radio inputs.                                 |
| `items`          | `items`        | `Array`  | `[]`                 | Array of color items. See [Items](#items) below.                         |
| `selected-value` | `selectedValue`| `String` | `''`                 | The value of the currently selected color.                               |

### Items

Each item in the `items` array is an object with the following properties:

| Property   | Type      | Required | Description                                              |
| ---------- | --------- | -------- | -------------------------------------------------------- |
| `name`     | `String`  | Yes      | The accessible name of the color.                        |
| `value`    | `String`  | Yes      | The value associated with the color.                     |
| `code`     | `String`  | Yes      | The CSS color used to render the swatch.                 |
| `disabled` | `Boolean` | No       | When `true`, the color option cannot be selected.        |

### Events

- **`color-change`**: Fired when the user selects a different color. The `event.detail` object contains:
  - `value`: The selected color value.
  - `item`: The full selected item object.

### Styling

This component uses Shadow DOM, and its styles are self-contained. The component's styles are automatically applied and encapsulated, so there is no need to import any additional stylesheets.

### Custom Properties

| Custom Property                              | Description                                              |
| -------------------------------------------- | -------------------------------------------------------- |
| `--outbook-color-switch--outline-color`      | The color of the focus outline around a swatch.          |
| `--outbook-color-switch--label-display`      | Controls the display of the selected color label.        |

## License

This component is licensed under the Apache-2.0 License.
