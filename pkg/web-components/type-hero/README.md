# @outbook/webcomponents-type-hero

Displays primary text with optional secondary gradient text in an inline hero title.

## Installation

```bash
npm install @outbook/webcomponents-type-hero
```

## Usage

### As a Lit Element

```javascript
import { html } from 'lit';
import { TypeHero } from '@outbook/webcomponents-type-hero';

function render() {
  return html`
    ${TypeHero({
      primary: 'Build better',
      secondary: 'digital products',
      size: 'L',
      weight: 'semi-bold'
    })}
  `;
}
```

### Direct HTML Usage

You can also use the custom element directly in your HTML. Remember to import the component's JavaScript for the custom element to be defined.

```javascript
import '@outbook/webcomponents-type-hero';
```

```html
<outbook-type-hero
  primary="Build better"
  secondary="digital products"
  size="L"
  weight="semi-bold"
></outbook-type-hero>
```

## Component: `outbook-type-hero`

This is the underlying web component. It can be used directly in HTML or in any framework.

### Properties

| Attribute   | Property    | Type     | Default     | Description |
| ----------- | ----------- | -------- | ----------- | ----------- |
| `primary`   | `primary`   | `String` | `undefined` | Main text rendered in the primary text color. |
| `secondary` | `secondary` | `String` | `undefined` | Optional text rendered with the animated secondary gradient. |
| `size`      | `size`      | `String` | `undefined` | Text size. Accepts `S`, `M`, or `L`; unrecognized values fall back to the host styles. |
| `weight`    | `weight`    | `String` | `undefined` | Font weight. Accepts `thin`, `extra-light`, `light`, `regular`, `medium`, `semi-bold`, `bold`, `extra-bold`, or `black`; unrecognized values fall back to the host styles. |

The wrapper function also accepts `extraClasses`, which adds CSS classes to the host element. It is not a custom-element attribute.

### Styling

This component uses Shadow DOM, and its styles are self-contained. The component's styles are automatically applied and encapsulated, so no additional stylesheet is required.

The component inherits `font-family` and `color-scheme` from the host. When using the `weight` attribute, load a font family that includes every weight you plan to use.

Use Shadow Parts to style specific text spans from outside the component:

| Part name       | Description |
| --------------- | ----------- |
| `primary-text`   | The span displaying `primary` text. |
| `secondary-text` | The span displaying `secondary` gradient text. |

```css
outbook-type-hero::part(primary-text) {
  color: blue;
}

outbook-type-hero::part(secondary-text) {
  font-style: italic;
}
```

### Custom Properties

| Custom Property                               | Description |
| --------------------------------------------- | ----------- |
| `--outbook-type-hero--text-size`              | Base font size. |
| `--outbook-type-hero--text-weight`            | Base font weight; defaults to `400`. |
| `--outbook-type-hero--line-height`            | Text line height. |
| `--outbook-type-hero--text-primary-color`     | Color of the primary text. |
| `--outbook-type-hero--text-secondary-color-1` | First color of the secondary gradient. |
| `--outbook-type-hero--text-secondary-color-2` | Second color of the secondary gradient. |

## License

This component is licensed under the Apache-2.0 License.
