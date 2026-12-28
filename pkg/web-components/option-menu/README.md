# @arr2019/webcomponents-option-menu

This package provides an accessible option menu web component for selecting a
link or action from a list.

## Installation

```bash
npm install @arr2019/webcomponents-option-menu
```

## Usage

### As a Lit Element

```javascript
import { html } from 'lit';
import { OptionMenu } from '@arr2019/webcomponents-option-menu';

function render() {
  return html`
    ${OptionMenu({
      label: 'Language',
      options: [
        { locale: 'en', name: 'English', href: '/en', isCurrent: true },
        { locale: 'es', name: 'Español', href: '/es' }
      ],
      eventFn: event => console.log('Selected option:', event.detail.option)
    })}
  `;
}
```

### Direct HTML Usage

You can also use the custom element directly in your HTML. Remember to import the component's JavaScript for the custom element to be defined.

```javascript
import '@arr2019/webcomponents-option-menu';
```

```html
<outbook-option-menu label="Language"></outbook-option-menu>

<script>
  document.querySelector('outbook-option-menu').options = [
    { locale: 'en', name: 'English', href: '/en', isCurrent: true },
    { locale: 'es', name: 'Español', href: '/es' }
  ];
</script>
```

## Component: `outbook-option-menu`

This is the underlying web component. It can be used directly in HTML or in any framework.

### Properties

| Attribute | Property  | Type     | Default | Description                                                       |
| --------- | --------- | -------- | ------- | ----------------------------------------------------------------- |
| `label`   | `label`   | `String` | `''`    | The accessible label announced before the current option.         |
| `options` | `options` | `Array`  | `[]`    | The options displayed in the menu. See [Options](#options) below. |

### Options

Each item in the `options` array is an object with the following properties:

| Property    | Type      | Required | Description                                                                  |
| ----------- | --------- | -------- | ---------------------------------------------------------------------------- |
| `name`      | `String`  | Yes      | The visible name of the option.                                              |
| `value`     | `String`  | No       | The value used to identify options without a `locale`.                       |
| `locale`    | `String`  | No       | The language code applied to the option and used as its fallback identifier. |
| `href`      | `String`  | No       | A destination URL. When omitted, the option is rendered as a button.         |
| `isCurrent` | `Boolean` | No       | Marks the option as the current selection.                                   |
| `image`     | `String`  | No       | The URL of an image displayed before the option name.                        |
| `icon`      | `String`  | No       | An icon displayed before the option name when `image` is omitted.            |

### Events

- **`option-menu-select`**: Fired when the user selects an option. The `event.detail` object contains:
  - `option`: The selected option object.
  - `originalEvent`: The original click event.

### Styling

This component uses Shadow DOM, and its styles are self-contained. The component's styles are automatically applied and encapsulated, so there is no need to import any additional stylesheets.

### Custom Properties

| Custom Property                            | Description                                                           |
| ------------------------------------------ | --------------------------------------------------------------------- |
| `--outbook-option-menu--focus-color`       | The text, icon, and outline color of the `:focus-visible` element.    |
| `--outbook-option-menu--link-color`        | The normal text color of focusable elements.                          |
| `--outbook-option-menu--link-bg`           | The normal background color of the current option and menu options.   |
| `--outbook-option-menu--link-color--hover` | The text color of hovered options and the current option in the list. |
| `--outbook-option-menu--link-bg--hover`    | The background color of the current option in the list.               |
| `--outbook-option-menu--body-bg-color`     | The background color of the options list.                             |
| `--outbook-option-menu--font-size`         | The font size of the toggle and the options. Defaults to `1rem`.      |
| `--outbook-option-menu--line-height`       | The line height of the toggle and the options. Defaults to `1.25rem`. |

## License

This component is licensed under the Apache-2.0 License.
