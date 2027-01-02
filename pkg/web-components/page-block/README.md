# @outbook/webcomponents-page-block

A content card with a heading, optional subtitle, header slot and link, rendered as a Lit element in Shadow DOM.

## Installation

```bash
npm install @outbook/webcomponents-page-block
```

## Usage

### As a Lit Element

```javascript
import { html } from 'lit';
import { PageBlock } from '@outbook/webcomponents-page-block';

function render() {
  return html`
    ${PageBlock({
      title: 'Latest releases',
      subtitle: 'Updated every week',
      hasAccent: true,
      content: () => html`<p>Block content</p>`
    })}
  `;
}
```

### Direct HTML Usage

You can also use the custom element directly in your HTML. Remember to import the component's JavaScript for the custom element to be defined.

```javascript
import '@outbook/webcomponents-page-block';
```

```html
<outbook-page-block title="Latest releases" heading-level="3" has-accent>
  <button slot="header">Refresh</button>
  <p>Block content</p>
</outbook-page-block>

<script type="module">
  document.querySelector('outbook-page-block').link = {
    text: 'See all',
    url: '/releases',
    target: '_self'
  };
</script>
```

## Component: `outbook-page-block`

This is the underlying web component. It can be used directly in HTML or in any framework.

### Properties

| Attribute       | Property       | Type      | Default             | Description                                                            |
| --------------- | -------------- | --------- | ------------------- | ---------------------------------------------------------------------- |
| `title`         | `title`        | `String`  | `''`                | Heading text. When set, the block is a region labelled by the heading. |
| `subtitle`      | `subtitle`     | `String`  | `''`                | Secondary text. It is the large line when `isHero` is set.             |
| `link`          | `link`         | `Object`  | `{ text: '', ... }` | Header link, shown only when `link.text` is set. See [Link](#link).    |
| `heading-level` | `headingLevel` | `Number`  | `2`                 | Heading level, `1` to `6`.                                             |
| `title-size`    | `titleSize`    | `String`  | `'M'`               | Title size: `S`, `M` or `L`. Ignored when `isHero` is set.             |
| `has-accent`    | `hasAccent`    | `Boolean` | `false`             | Uses the accent gradient instead of the default background.            |
| `is-hero`       | `isHero`       | `Boolean` | `false`             | Shows the title as a small line above a large subtitle.                |
| `is-decorative` | `isDecorative` | `Boolean` | `false`             | Removes the whole header (title, subtitle, header slot and link).      |

### Link

The `link` object is passed to `TypeLink` from `@outbook/webcomponents-type-link`, so it accepts the same properties. The most common are:

| Property     | Type       | Required | Description                                            |
| ------------ | ---------- | -------- | ------------------------------------------------------ |
| `text`       | `String`   | Yes      | Visible link text.                                     |
| `url`        | `String`   | No       | Destination URL.                                       |
| `target`     | `String`   | No       | Renders a native anchor. Without it, use `navigateFn`. |
| `label`      | `String`   | No       | Accessible label.                                      |
| `icon`       | `String`   | No       | Icon name.                                             |
| `icons`      | `Object`   | No       | Icon name to Lit `svg` template map.                   |
| `isButton`   | `Boolean`  | No       | Uses button semantics when there is no `target`.       |
| `eventFn`    | `Function` | No       | Called on `type-link-interaction`.                     |
| `navigateFn` | `Function` | No       | Navigation factory called with `{ url, cb }`.          |

### Slots

| Slot      | Description                                      |
| --------- | ------------------------------------------------ |
| (default) | Block content.                                   |
| `header`  | Extra header content. It must be a direct child. |

### Wrapper Function Properties

`PageBlock` accepts the properties above, plus:

| Property       | Type       | Default       | Description                         |
| -------------- | ---------- | ------------- | ----------------------------------- |
| `content`      | `Function` | Returns empty | Returns the default slot template.  |
| `headerSlot`   | `Function` | `null`        | Returns the `header` slot template. |
| `extraClasses` | `String`   | `''`          | Classes added to the host element.  |
| `testId`       | `String`   | `''`          | Value of the host `data-test-id`.   |

### Events

- **`type-link-interaction`**: Bubbles from the header link when it is activated. The `event.detail` object contains:
  - `originalEvent`: The original click or keyboard event.

### Styling

This component uses Shadow DOM, and its styles are self-contained. The component's styles are automatically applied and encapsulated, so there is no need to import any additional stylesheets.

## Custom Properties

Can be used with the CSS `light-dark` function.

| Custom Property                                 | Description                                      |
| ----------------------------------------------- | ------------------------------------------------ |
| `--outbook--text-color`                         | Text color without `has-accent`.                 |
| `--outbook--focus-color`                        | Color of the link focus outline.                 |
| `--outbook-page-block--padding`                 | Inner padding of the card.                       |
| `--outbook-page-block--background-color`        | Glass color of the card, with or without accent. |
| `--outbook-page-block--border-color`            | Border without `has-accent`.                     |
| `--outbook-page-block--accent-background-color` | Tint of the `has-accent` gradient.               |
| `--outbook-page-block--accent-text-color`       | Text color with `has-accent`.                    |
| `--outbook-page-block--accent-border-color`     | Border with `has-accent`.                        |

The default background is 60% opaque, which keeps text at WCAG AA over any
image. With a more transparent override, check the contrast yourself. The card is
opaque when the user asks for reduced transparency.

### Migrating from 1.x

`--outbook-page-block--color-accent-{50..950}` are removed. Set the three
`accent-*` properties instead.

## License

This component is licensed under the Apache-2.0 License.
