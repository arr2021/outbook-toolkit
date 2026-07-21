# @outbook/webcomponents-surface-bg-eighties

This package provides an animated background component with eighties retro style, featuring a synthwave landscape with mountains, cityscape, and optional daylight mode.

## Installation

```bash
npm install @outbook/webcomponents-surface-bg-eighties
```

## Usage

### As a Lit Element (using the wrapper function)

```javascript
import { html } from 'lit';
import { SurfaceBgEighties } from '@outbook/webcomponents-surface-bg-eighties';

function render() {
  return html`
    ${SurfaceBgEighties({
      dayLight: false
    })}
  `;
}
```

### Direct HTML Usage

You can also use the custom element directly in your HTML. Remember to import the component's JavaScript for the custom element to be defined.

```javascript
import '@outbook/webcomponents-surface-bg-eighties';
```

```html
<outbook-surface-bg-eighties day-light="off"></outbook-surface-bg-eighties>
```

## Component: `outbook-surface-bg-eighties`

This is the underlying web component. It can be used directly in HTML or in any framework.

### Properties

| Attribute   | Property   | Type   | Default | Description                                         |
| ----------- | ---------- | ------ | ------- | --------------------------------------------------- |
| `day-light` | `dayLight` | String | `'off'` | Set to `'on'` for daylight mode, `'off'` for night. |

### Wrapper Function Properties

The `SurfaceBgEighties` wrapper function has these properties:

| Property       | Type      | Default     | Description                         |
| -------------- | --------- | ----------- | ----------------------------------- |
| `dayLight`     | `Boolean` | `false`     | If `true`, enables daylight mode.   |
| `extraClasses` | `String`  | `undefined` | Classes to add to the host element. |

### Modes

- **Night mode** (`dayLight: false` or `day-light="off"`): Features a starry sky with an animated sun/moon and city lights.
- **Daylight mode** (`dayLight: true` or `day-light="on"`): Transitions to a daytime aesthetic.

### Styling

This component uses Shadow DOM, and its styles are self-contained. The component's styles are automatically applied and encapsulated, so there is no need to import any additional stylesheets.

The component is marked with `aria-hidden="true"` as it is purely decorative.

## License

This component is licensed under the Apache-2.0 License.
