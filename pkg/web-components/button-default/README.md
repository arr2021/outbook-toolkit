# @outbook/webcomponents-button-default

This package provides a default button component.

## Installation

```bash
npm install @outbook/webcomponents-button-default
```

## Usage

### As a Lit Element

```javascript
import { html } from 'lit';
import { ButtonDefault } from '@outbook/webcomponents-button-default';

function render() {
  return html`
    ${ButtonDefault({
      text: 'Click me',
      size: 'default',
      eventFn: e => console.log('Button clicked:', e.detail.originalEvent)
    })}
    ${ButtonDefault({
      text: 'Compact action',
      size: 'compact'
    })}
  `;
}
```

### Direct HTML Usage

You can also use the custom element directly in your HTML. Remember to import the component's JavaScript for the custom element to be defined.

```javascript
import '@outbook/webcomponents-button-default';
```

```html
<outbook-button-default text="Click me"></outbook-button-default>
```

## Component: `outbook-button-default`

This is the underlying web component. It can be used directly in HTML or in any framework.

### Properties

| Attribute       | Property       | Type      | Default     | Description                                                |
| --------------- | -------------- | --------- | ----------- | ---------------------------------------------------------- |
| `text`          | `text`         | `String`  | `''`        | The text to display in the button.                         |
| `label`         | `label`        | `String`  | `''`        | The `aria-label` for the button.                           |
| `icon`          | `icon`         | `String`  | `''`        | The name of the icon to display in the button.             |
| `icons`         | `icons`        | `Object`  | `{}`        | An object containing the icon definitions.                 |
| `status`        | `status`       | `String`  | `''`        | The status of the button. Set to `disabled` to disable it. |
| `size`          | `size`         | `String`  | `'default'` | Button size. Supported values are `default` and `compact`. |
| `truncate-text` | `truncateText` | `Boolean` | `false`     | Truncate long text with an ellipsis and a tooltip.         |

### Wrapper Function Properties

The `ButtonDefault` wrapper function has these additional properties:

| Property       | Type       | Default     | Description                                                      |
| -------------- | ---------- | ----------- | ---------------------------------------------------------------- |
| `isDisabled`   | `Boolean`  | `false`     | If `true`, the button is disabled.                               |
| `size`         | `String`   | `'default'` | Button size. Supported values are `default` and `compact`.       |
| `extraClasses` | `String`   | `undefined` | Classes to add to the host element.                              |
| `id`           | `String`   | `undefined` | `id` of the host element.                                        |
| `truncateText` | `Boolean`  | `false`     | Truncate long text with an ellipsis and a tooltip.               |
| `eventFn`      | `Function` | `undefined` | A function to call when the `button-interaction` event is fired. |

### Sizes

- `default`: large button, as tall as the default `form-input-text`
- `compact`: 40px tall, the metrics of `button-action`

### Events

- **`button-interaction`**: Fired when the user clicks or presses Enter or Space on the button. The `event.detail.originalEvent` contains the original event.

### Styling

This component uses Shadow DOM, and its styles are self-contained. The component's styles are automatically applied and encapsulated, so there is no need to import any additional stylesheets.

### Custom Properties

Common to the Outbook components. Can be used with the CSS `light-dark` function. When you override a background, set the matching text color to keep contrast.

| Custom Property                            | Description                              |
| ------------------------------------------ | ---------------------------------------- |
| `--outbook--button-background-color`       | Background color.                        |
| `--outbook--button-text-color`             | Text and icon color.                     |
| `--outbook--button-hover-background-color` | Background color on hover.               |
| `--outbook--disabled-opacity`              | Opacity when disabled. `0.4` by default. |
| `--outbook--focus-color`                   | Color of the focus outline.              |
| `--outbook--focus-width`                   | Width of the focus outline.              |
| `--outbook--focus-offset`                  | Offset of the focus outline.             |

## License

This component is licensed under the Apache-2.0 License.
