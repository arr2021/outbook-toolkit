# @outbook/webcomponents-button-action

An action button component for icon and text actions.

## Installation

```bash
npm install @outbook/webcomponents-button-action
```

## Usage

### As a Lit Element

```javascript
import { html } from 'lit';
import { ButtonAction } from '@outbook/webcomponents-button-action';

function render() {
  return html`
    ${ButtonAction({
      text: 'Play',
      icon: 'play',
      label: 'Play',
      eventFn: e => console.log('Clicked:', e.detail.originalEvent)
    })}
  `;
}
```

### Direct HTML Usage

Import the component's JavaScript so the custom element is defined.

```javascript
import '@outbook/webcomponents-button-action';
```

```html
<outbook-button-action
  text="Play"
  icon="play"
  label="Play"
></outbook-button-action>

<script type="module">
  import { svg } from 'lit';

  const button = document.querySelector('outbook-button-action');
  button.icons = {
    play: svg`<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>`
  };
</script>
```

## Component: `outbook-button-action`

This is the underlying web component. It can be used directly in HTML or in any framework.

### Properties

| Attribute       | Property       | Type      | Default | Description                                              |
| --------------- | -------------- | --------- | ------- | -------------------------------------------------------- |
| `text`          | `text`         | `String`  | `''`    | Text displayed inside the button.                        |
| `icon`          | `icon`         | `String`  | `null`  | Name of the icon displayed before the text.              |
| `icons`         | `icons`        | `Object`  | `{}`    | Icon definitions used to resolve `icon`.                 |
| `disabled`      | `disabled`     | `Boolean` | `false` | Disables the button and prevents interaction.            |
| `label`         | `label`        | `String`  | `null`  | Accessible name for the button.                          |
| `truncate-text` | `truncateText` | `Boolean` | `false` | Truncates the button text with an ellipsis.              |
| `test-id`       | `testId`       | `String`  | `null`  | Value assigned to the button's `data-test-id` attribute. |

### Icons

The `icons` property is an object mapping icon names to Lit `svg` templates, used by `@outbook/webcomponents-type-icon`. Plain strings are rendered as text.

| Property | Type                | Required | Description                       |
| -------- | ------------------- | -------- | --------------------------------- |
| `*`      | `SVGTemplateResult` | No       | Icon name mapped to its template. |

### Wrapper Function Properties

`ButtonAction` accepts `text`, `label`, `icon`, `testId`, `id`, plus:

| Property       | Type       | Default     | Description                                              |
| -------------- | ---------- | ----------- | -------------------------------------------------------- |
| `text`         | `String`   | `undefined` | Text displayed inside the button.                        |
| `label`        | `String`   | `undefined` | Accessible name for the button.                          |
| `icon`         | `String`   | `undefined` | Name of the icon displayed before the text.              |
| `icons`        | `Object`   | `{}`        | Icon definitions used to resolve `icon`.                 |
| `isDisabled`   | `Boolean`  | `false`     | Disables the button.                                     |
| `extraClasses` | `String`   | `undefined` | Classes added to the host element.                       |
| `testId`       | `String`   | `undefined` | Value assigned to the button's `data-test-id` attribute. |
| `id`           | `String`   | `undefined` | ID assigned to the host element.                         |
| `truncateText` | `Boolean`  | `false`     | Truncates the button text with an ellipsis.              |
| `eventFn`      | `Function` | `() => {}`  | Called when the `button-interaction` event fires.        |

### Events

- **`button-interaction`**: Fired when the button is clicked. The `event.detail` object contains:
  - `originalEvent`: The original click event.

### Styling

This component uses Shadow DOM, and its styles are self-contained. The component's styles are automatically applied and encapsulated, so there is no need to import any additional stylesheets.

### Custom Properties

Common to the Outbook components. Can be used with the CSS `light-dark` function. When you override a background, set the matching text color to keep contrast.

| Custom Property                            | Description                              |
| ------------------------------------------ | ---------------------------------------- |
| `--outbook--button-background-color`       | Background color.                        |
| `--outbook--button-text-color`             | Text and icon color.                     |
| `--outbook--button-hover-background-color` | Background color on hover.               |
| `--outbook--disabled-opacity`              | Opacity when disabled. `0.4` by default. |
| `--outbook--focus-color`                   | Color of the focus outline.              |
| `--outbook--focus-width`                   | Width of the focus outline.              |
| `--outbook--focus-offset`                  | Offset of the focus outline.             |

## License

This component is licensed under the Apache-2.0 License.
