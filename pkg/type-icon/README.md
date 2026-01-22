# outbook-type-icon

A web component to display an icon. It can display either a font-based icon or an SVG icon from a provided list.

## Installation

The component is registered automatically when the module is imported.

```javascript
import '@outbook/webcomponents-type-icon';
```

## Usage

There are two ways to use the component.

### 1. Directly using the custom element

```html
<outbook-type-icon name="warning" size="XS"></outbook-type-icon>
```

### 2. Using the `TypeIcon` helper function (for use in lit-html templates)

```javascript
import { TypeIcon } from '@outbook/webcomponents-type-icon';
import { html } from 'lit';

// ...
render() {
  return html`
    ${TypeIcon({ icon: 'warning', size: 'XS' })}
  `;
}
```

## Properties

| Property | Attribute | Type     | Description                                              |
| -------- | --------- | -------- |----------------------------------------------------------|
| `name`   | `name`    | `String` | The name of the icon to display.                         |
| `size`   | `size`    | `String` | The size of the icon (e.g., 'XS', 'S').                  |
| `icons`  | -         | `Object` | A custom map of SVG icons to use instead of the default. |

## Custom Icons

You can provide your own set of SVG icons by passing an object to the `icons` property. The object should have icon names as keys and SVG content as values.

### With the custom element

This is more complex as you need to get a reference to the element and set the property in JavaScript.

```html
<outbook-type-icon name="custom-icon" id="my-icon"></outbook-type-icon>

<script>
  const customIcons = {
    'custom-icon': svg`<path>...</path>`
  };
  document.getElementById('my-icon').icons = customIcons;
</script>
```

### With the `TypeIcon` helper

```javascript
const customIcons = {
  'custom-icon': svg`<path>...</path>`
};

html`
  ${TypeIcon({ icon: 'custom-icon', icons: customIcons })}
`;
```
