# @outbook/webcomponents-{{package-slug}}

{{One-sentence description: what the component is and how it's rendered/presented.}}

## Installation

```bash
npm install @outbook/webcomponents-{{package-slug}}
```

## Usage

### As a Lit Element

```javascript
import { html } from 'lit';
import { {{ComponentFnName}} } from '@outbook/webcomponents-{{package-slug}}';

function render() {
  return html`
    ${ {{ComponentFnName}}({
      {{2-4 representative props with realistic sample values}}
    })}
  `;
}
```

### Direct HTML Usage

You can also use the custom element directly in your HTML. Remember to import the component's JavaScript for the custom element to be defined.

```javascript
import '@outbook/webcomponents-{{package-slug}}';
```

```html
<{{tag-name}}
  {{2-3 representative HTML attributes}}
></{{tag-name}}>

{{Optional <script> block ONLY if a prop is non-primitive (array/object) and can't be set as a plain attribute, e.g. assigning .items on the element.}}
```

## Component: `{{tag-name}}`

This is the underlying web component. It can be used directly in HTML or in any framework.

### Properties

| Attribute        | Property        | Type       | Default       | Description               |
| ---------------- | --------------- | ---------- | ------------- | ------------------------- |
| `{{kebab-attr}}` | `{{camelProp}}` | `{{Type}}` | `{{default}}` | {{One-line description.}} |

{{Repeat one row per public prop/attribute, in the order they'd be most useful to a consumer (commonly: label/name-like props first, then data props, then state props like selected-value, then behavioral/config props last).}}

{{If any prop is an array/object with its own shape (e.g. `items`), add a named sub-section here, e.g.:}}

### {{Items}}

Each item in the `{{items}}` array is an object with the following properties:

| Property   | Type       | Required   | Description               |
| ---------- | ---------- | ---------- | ------------------------- |
| `{{name}}` | `{{Type}}` | {{Yes/No}} | {{One-line description.}} |

### Events

{{If the component fires no custom events, omit this whole section rather than writing "None.".}}

- **`{{event-name}}`**: {{When it fires.}} The `event.detail` object contains:
  - `{{field}}`: {{What it is.}}

{{Repeat one bullet block per event.}}

### Styling

This component uses Shadow DOM, and its styles are self-contained. The component's styles are automatically applied and encapsulated, so there is no need to import any additional stylesheets.

{{If the component does NOT use Shadow DOM, replace the paragraph above with one describing how consumers should style it instead (e.g. via exposed classes or light-DOM CSS).}}

### Custom Properties

{{Omit this whole section if the component exposes no CSS custom properties.}}

| Custom Property                              | Description           |
| -------------------------------------------- | --------------------- |
| `--outbook-{{component-slug}}--{{property}}` | {{What it controls.}} |

## License

This component is licensed under the {{license, default: Apache-2.0}} License.
