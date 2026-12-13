# @outbook/webcomponents-button-action

This package provides an action button component with optional icon and text.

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
<outbook-button-action text="Play" icon="play"></outbook-button-action>
```

## Component: `outbook-button-action`

### Properties

| Attribute  | Property   | Type      | Default | Description                               |
| ---------- | ---------- | --------- | ------- | ----------------------------------------- |
| `text`     | `text`     | `String`  | `''`    | Text displayed in the button.             |
| `icon`     | `icon`     | `String`  | `null`  | Name of the icon to display.              |
| `icons`    | `icons`    | `Object`  | `{}`    | Icon definitions overriding the defaults. |
| `disabled` | `disabled` | `Boolean` | `false` | Disables the button.                      |
| `label`    | `label`    | `String`  | `null`  | The `aria-label` for the button.          |
| `test-id`  | `testId`   | `String`  | `null`  | Value for the `data-test-id` attribute.   |

### Wrapper Function Properties

`ButtonAction` accepts `text`, `label`, `icon`, `testId`, `id`, plus:

| Property       | Type       | Default     | Description                                       |
| -------------- | ---------- | ----------- | ------------------------------------------------- |
| `isDisabled`   | `Boolean`  | `false`     | If `true`, the button is disabled.                |
| `extraClasses` | `String`   | `undefined` | Classes to add to the host element.               |
| `eventFn`      | `Function` | `() => {}`  | Called when the `button-interaction` event fires. |

### Events

- **`button-interaction`**: Fired on click. `event.detail.originalEvent` contains the original event.

### Styling

Styles are encapsulated in the shadow DOM and built from `@outbook/design-decisions` button tokens.
