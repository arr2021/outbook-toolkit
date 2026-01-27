# @outbook/webcomponents-type-title

This package provides a web component for displaying a title with primary and optional secondary text.

## Installation

```bash
npm install @outbook/webcomponents-type-title
```

## Usage

### As a Lit Element (using the wrapper function)

```javascript
import { html } from 'lit';
import { TypeTitle } from '@outbook/webcomponents-type-title';

function render() {
  return html`
    ${TypeTitle({
      primary: 'Main Title',
      secondary: 'Subtitle goes here'
    })}
  `;
}
```

### Direct HTML Usage

You can also use the custom element directly in your HTML. Remember to import the component's JavaScript for the custom element to be defined.

```javascript
import '@outbook/webcomponents-type-title';
```

```html
<outbook-type-title primary="Main Title" secondary="Subtitle goes here"></outbook-type-title>
```

## Component: `outbook-type-title`

This is the underlying web component. It can be used directly in HTML or in any framework.

### Attributes and Properties

| Attribute   | Property    | Type     | Default     | Description                      |
|-------------|-------------|----------|-------------|----------------------------------|
| `primary`   | `primary`   | `String` | `''`        | The main title text.             |
| `secondary` | `secondary` | `String` | `undefined` | The optional subtitle text.      |

### Styling

This component uses [Shadow DOM](https://developer.mozilla.org/en-US/docs/Web/Web_Components/Using_shadow_DOM) for style encapsulation. You can customize its appearance using CSS custom properties or by targeting its shadow parts.

**CSS Custom Properties:**

This component exposes the following CSS custom properties:

| Custom Property                              | Description                          |
|----------------------------------------------|--------------------------------------|
| `--outbook-type-title--text-primary-color`   | Color for the primary title text.    |
| `--outbook-type-title--text-secondary-color` | Color for the secondary title text.  |

**Styling with Shadow Parts:**

You can use the `::part()` pseudo-element to style specific parts of the component from outside the Shadow DOM.

| Part Name          | Description                      |
|--------------------|----------------------------------|
| `primary-text`     | The `span` element displaying the primary title. |
| `secondary-text`   | The `span` element displaying the secondary title. |

Example:

```css
outbook-type-title::part(primary-text) {
  color: blue;
  font-weight: bold;
}

outbook-type-title::part(secondary-text) {
  color: gray;
  font-style: italic;
}
```

The SCSS file at `_type-title.scss` should be included in your project's main stylesheet if you are using the SCSS directly, but it's primarily intended for use with the component's encapsulated styles.

## License

This component is licensed under the Apache-2.0 License.
