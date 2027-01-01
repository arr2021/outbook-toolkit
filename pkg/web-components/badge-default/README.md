# @outbook/webcomponents-badge-default

This package provides a web component to display a small status badge.

## Installation

```bash
npm install @outbook/webcomponents-badge-default
```

## Usage

### As a Lit Element

```javascript
import { html } from 'lit';
import { BadgeDefault } from '@outbook/webcomponents-badge-default';

function render() {
  return html`
    ${BadgeDefault({
      text: 'pdf'
    })}
  `;
}
```

### Direct HTML Usage

You can also use the custom element directly in your HTML. Remember to import the component's JavaScript for the custom element to be defined.

```javascript
import '@outbook/webcomponents-badge-default';
```

```html
<outbook-badge-default text="pdf"></outbook-badge-default>
```

## Component: `outbook-badge-default`

This is the underlying web component. It can be used directly in HTML or in any framework.

### Properties

| Attribute | Property | Type      | Default     | Description                                             |
| --------- | -------- | --------- | ----------- | ------------------------------------------------------- |
| `text`    | `text`   | `String`  | `''`        | The text to display in the badge.                       |
| `status`  | `status` | `String`  | `'neutral'` | `neutral`, `primary`, `success`, `warning` or `danger`. |
| `live`    | `live`   | `Boolean` | `false`     | Shows an animated dot.                                  |

The `BadgeDefault` wrapper function takes `text`, `status`, `isLive` (sets `live`) and `extraClasses` (classes for the host element).

### Styling

This component uses Shadow DOM, and its styles are self-contained. The component's styles are automatically applied and encapsulated, so there is no need to import any additional stylesheets.

### Custom Properties

Can be used with css `light-dark` function.

| Custom Property            | Description                   |
| -------------------------- | ----------------------------- |
| `--outbook--neutral-color` | Text and border of `neutral`. |
| `--outbook--primary-color` | Text and border of `primary`. |
| `--outbook--success-color` | Text and border of `success`. |
| `--outbook--warning-color` | Text and border of `warning`. |
| `--outbook--error-color`   | Text and border of `danger`.  |

## License

This component is licensed under the Apache-2.0 License.
