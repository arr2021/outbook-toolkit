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

This component does not use Shadow DOM, so its internal elements can be styled directly using global stylesheets.

You need to include the component's SCSS file in your project's main stylesheet.

```scss
@use '@outbook/webcomponents-type-title/type-title' as type-title;

@include type-title.style();
```

## License

This component is licensed under the Apache-2.0 License.
