# @outbook/webcomponents-type-link

This package provides an accessible text link component that renders navigation, external links, or button-like interactions.

## Installation

```bash
npm install @outbook/webcomponents-type-link
```

## Usage

### As a Lit Element

```javascript
import { html } from 'lit';
import { TypeLink } from '@outbook/webcomponents-type-link';

function render() {
  return html`
    ${TypeLink({
      text: 'Documentation',
      url: '/docs',
      icon: 'book',
      navigateFn: options => ev => {
        ev.preventDefault();
        options.cb({ ev });
        console.log(options.url);
      },
      eventFn: event =>
        console.log('Link interacted:', event.detail.originalEvent)
    })}
  `;
}
```

### Direct HTML Usage

You can also use the custom element directly in your HTML. Remember to import the component's JavaScript for the custom element to be defined.

```javascript
import '@outbook/webcomponents-type-link';
```

```html
<outbook-type-link
  text="Documentation"
  url="/docs"
  target="_self"
></outbook-type-link>

<outbook-type-link
  text="Visit example"
  url="https://example.com"
  target="_blank"
></outbook-type-link>
```

## Component: `outbook-type-link`

This is the underlying web component. It can be used directly in HTML or in any framework.

### Properties

| Attribute     | Property     | Type       | Default | Description                                                 |
| ------------- | ------------ | ---------- | ------- | ----------------------------------------------------------- |
| `text`        | `text`       | `String`   | `''`    | The visible link text.                                      |
| `label`       | `label`      | `String`   | `''`    | The accessible label applied as `aria-label`.               |
| `url`         | `url`        | `String`   | `''`    | The destination URL used for internal navigation or links.  |
| `icon`        | `icon`       | `String`   | `null`  | The name of the icon to display beside the text.            |
| `icons`       | `icons`      | `Object`   | `null`  | Optional icon definitions keyed by icon name.               |
| `target`      | `target`     | `String`   | `null`  | Renders a native anchor and sets its link target.           |
| `title-text`  | `title`      | `String`   | `null`  | Tooltip text and fallback title for the visible content.    |
| `generated`   | `generated`  | `Boolean`  | `false` | Applies generated-content wrapping styles to the link text. |
| `is-button`   | `isButton`   | `Boolean`  | `false` | Renders the component with button semantics.                |
| `is-disabled` | `isDisabled` | `Boolean`  | `false` | Disables interaction and applies the disabled visual state. |
| -             | `navigate`   | `Function` | `null`  | Navigation factory called with `{ url, cb }`.               |

### Icons

The `icons` object maps icon names to Lit `svg` templates. It is required to display `icon`, as there is no default icon set.

### Wrapper Function Properties

The `TypeLink` wrapper function accepts these additional properties:

| Property       | Type       | Default     | Description                                                  |
| -------------- | ---------- | ----------- | ------------------------------------------------------------ |
| `id`           | `String`   | `undefined` | Sets the id attribute on the host element.                   |
| `extraClasses` | `String`   | `''`        | Adds CSS classes to the host element.                        |
| `eventFn`      | `Function` | `empty`     | Called when the `type-link-interaction` event is dispatched. |
| `navigateFn`   | `Function` | `undefined` | Navigation factory passed to the component as `navigate`.    |

### Events

- **`type-link-interaction`**: Fired when the user clicks or activates the link. The `event.detail.originalEvent` contains the original click or keyboard event.

### Styling

This component uses Shadow DOM, and its styles are self-contained. The component's styles are automatically applied and encapsulated, so there is no need to import any additional stylesheets.

### Custom Properties

| Custom Property            | Description                     |
| -------------------------- | ------------------------------- |
| `--type-link--font-size`   | Sets the link text font size.   |
| `--type-link--font-weight` | Sets the link text font weight. |

Common to the Outbook components:

| Custom Property               | Description                              |
| ----------------------------- | ---------------------------------------- |
| `--outbook--disabled-opacity` | Opacity when disabled. `0.4` by default. |

## License

This component is licensed under the Apache-2.0 License.
