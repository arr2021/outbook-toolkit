# @outbook/webcomponents-button-toggle

This package provides an accessible toggle button with expand and collapse icons.

## Installation

```bash
npm install @outbook/webcomponents-button-toggle
```

## Usage

### As a Lit Element

```javascript
import { html } from 'lit';
import { ButtonToggle } from '@outbook/webcomponents-button-toggle';

function render() {
  return html`
    ${ButtonToggle({
      text: 'Show details',
      isExpanded: false,
      ariaControls: 'details',
      size: 'S'
    })}
  `;
}
```

### Direct HTML Usage

You can also use the custom element directly in your HTML.

```javascript
import '@outbook/webcomponents-button-toggle';
```

```html
<outbook-button-toggle
  text="Show details"
  aria-controls="details"
  size="S"
></outbook-button-toggle>
```

## Component: `outbook-button-toggle`

This is the underlying web component. It can be used directly in HTML or in any framework.

### Properties

| Attribute       | Property       | Type      | Default | Description                                             |
| --------------- | -------------- | --------- | ------- | ------------------------------------------------------- |
| `text`          | `text`         | `String`  | `''`    | Visible button text.                                    |
| `is-expanded`   | `isExpanded`   | `Boolean` | `false` | Controls the expanded state and selected icon.          |
| `aria-controls` | `ariaControls` | `String`  | `null`  | ID of the element controlled by the button.             |
| `size`          | `size`         | `String`  | `'S'`   | Icon and text size: `S`, `M`, or `CUSTOM`.              |
| `aria-label`    | `ariaLabel`    | `String`  | `''`    | Accessible label used when no visible text is provided. |

### Styling

Set `--outbook-button-toggle--size` on `outbook-button-toggle` or an ancestor to override the icon and text size when `size="CUSTOM"`.

```css
outbook-button-toggle {
  --outbook-button-toggle--size: 2.5rem;
}
```

### Events

- **`button-toggle-interaction`**: Fired after click or Enter/Space activation. The `event.detail` object contains:
  - `originalEvent`: The original click or keyboard event.

### Styling

This component uses Shadow DOM, and its styles are self-contained. The component's styles are automatically applied and encapsulated, so no additional stylesheet is required.

## License

This component is licensed under the Apache-2.0 License.
