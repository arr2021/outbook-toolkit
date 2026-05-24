# @outbook/webcomponents-type-hero

This package provides a web component for displaying a title with primary and optional secondary text.

## Installation

```bash
npm install @outbook/webcomponents-type-hero
```

## Usage

### As a Lit Element (using the wrapper function)

```javascript
import { html } from 'lit';
import { TypeHero } from '@outbook/webcomponents-type-hero';

function render() {
  return html`
    ${TypeHero({
      primary: 'Regular color text',
      secondary: 'and gradient colored text',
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
  primary="Regular color text"
  secondary="and gradient colored text"
  size="L"
  weight="semi-bold"
></outbook-type-hero>
```

## Component: `outbook-type-hero`

This is the underlying web component. It can be used directly in HTML or in any framework.

### Properties

| Attribute      | Property       | Type     | Default     | Description                                                                                                              |
| -------------- | -------------- | -------- | ----------- | ------------------------------------------------------------------------------------------------------------------------ |
| `primary`      | `primary`      | `String` | `''`        | The regular text.                                                                                                        |
| `secondary`    | `secondary`    | `String` | `undefined` | The optional gradient colored text.                                                                                      |
| `size`         | `size`         | `String` | `undefined` | Optional text size. Accepts `S`, `M`, or `L`.                                                                            |
| `weight`       | `weight`       | `String` | `regular`   | Text weight. Accepts `thin`, `extra-light`, `light`, `regular`, `medium`, `semi-bold`, `bold`, `extra-bold`, or `black`. |
| `extraClasses` | `extraClasses` | `String` | `undefined` | Classes to add to the host element when using the wrapper function.                                                      |

### Styling

This component uses Shadow DOM, and its styles are self-contained. The component's styles are automatically applied and encapsulated, so there is no need to import any additional stylesheets.

The component inherits `font-family` from the custom element host. When using the `weight` attribute, load a font family that includes every weight you plan to use.

### Custom Properties

Can be used with css `light-dark` function.

| Custom Property                               | Description                            |
| --------------------------------------------- | -------------------------------------- |
| `--outbook-type-hero--text-size`              | Font size.                             |
| `--outbook-type-hero--text-weight`            | Font weight.                           |
| `--outbook-type-hero--line-height`            | Line height.                           |
| `--outbook-type-hero--text-primary-color`     | Color for the regular text.            |
| `--outbook-type-hero--text-secondary-color-1` | Color 1 for the gradient colored text. |
| `--outbook-type-hero--text-secondary-color-2` | Color 2 for the gradient colored text. |

**Styling with Shadow Parts:**

You can use the `::part()` pseudo-element to style specific parts of the component from outside the Shadow DOM.

| Part Name        | Description                                        |
| ---------------- | -------------------------------------------------- |
| `primary-text`   | The `span` element displaying the primary title.   |
| `secondary-text` | The `span` element displaying the secondary title. |

Example:

```css
outbook-type-hero::part(primary-text) {
  color: blue;
  font-weight: bold;
}

outbook-type-hero::part(secondary-text) {
  font-style: italic;
}
```

## License

This component is licensed under the Apache-2.0 License.
