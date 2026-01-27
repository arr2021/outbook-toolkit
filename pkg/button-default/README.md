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
      eventFn: (e) => console.log('Button clicked:', e.detail.originalEvent),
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

| Attribute      | Property     | Type      | Default     | Description                                                     |
|----------------|--------------|-----------|-------------|-----------------------------------------------------------------|
| `text`         | `text`       | `String`  | `''`        | The text to display in the button.                              |
| `label`        | `label`      | `String`  | `''`        | The `aria-label` for the button.                                |
| `icon`         | `icon`       | `String`  | `''`        | The name of the icon to display in the button.                  |
| `icons`        | `icons`      | `Object`  | `{}`        | An object containing the icon definitions.                      |
| `status`       | `status`     | `String`  | `''`        | The status of the button. Set to `disabled` to disable it.      |

### Wrapper Function Properties

The `ButtonDefault` wrapper function has these additional properties:

| Property       | Type       | Default     | Description                                                     |
|----------------|------------|-------------|-----------------------------------------------------------------|
| `isDisabled`   | `Boolean`  | `false`     | If `true`, the button is disabled.                              |
| `extraClasses` | `String`   | `undefined` | Classes to add to the host element.                             |
| `eventFn`      | `Function` | `undefined` | A function to call when the `button-interaction` event is fired. |

### Events

- **`button-interaction`**: Fired when the user clicks or presses Enter or Space on the button. The `event.detail.originalEvent` contains the original event.

### Styling

This component does not use Shadow DOM, so its internal elements can be styled directly using global stylesheets.

You need to include the component's SCSS file in your project's main stylesheet.

```scss
@use '@outbook/webcomponents-button-default/button-default' as button-default;

@include button-default.style();
```

## License

This component is licensed under the Apache-2.0 License.
