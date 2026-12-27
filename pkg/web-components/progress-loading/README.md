# @outbook/webcomponents-progress-loading

A lightweight, accessible progress loading indicator web component for the Outbook Toolkit. It supports multiple sizes and internationalization for the default "Loading" text.

## Installation

```bash
npm install @outbook/webcomponents-progress-loading
```

## Usage

### Direct HTML usage

```html
<script
  type="module"
  src="node_modules/@outbook/webcomponents-progress-loading/progress-loading.js"
></script>

<!-- Default usage -->
<outbook-progress-loading></outbook-progress-loading>

<!-- Custom size and language -->
<outbook-progress-loading size="S" lang="es"></outbook-progress-loading>

<!-- Custom text and aria-live -->
<outbook-progress-loading
  text="Fetching data..."
  live
></outbook-progress-loading>
```

### Wrapper function (for Lit Element or other frameworks)

```javascript
import { ProgressLoading } from '@outbook/webcomponents-progress-loading';

// In your render function:
render() {
  return html`
    <div>
      ${ProgressLoading({
        size: 'M',
        lang: 'fr',
        ariaLive: true
      })}
    </div>
  `;
}
```

## Properties

| Property | Type      | Default | Description                                                                                      |
| -------- | --------- | ------- | ------------------------------------------------------------------------------------------------ |
| `size`   | `string`  | `'L'`   | The size of the indicator. Options: `'L'`, `'M'`, `'S'`.                                         |
| `live`   | `boolean` | `true`  | Controls `aria-live` behavior: `true` uses polite announcements, `false` sets `aria-live="off"`. |
| `busy`   | `boolean` | `true`  | Controls `aria-busy` on the status container.                                                    |
| `text`   | `string`  | `null`  | Optional custom loading text. Overrides the default localized text.                              |
| `lang`   | `string`  | `'en'`  | The language code for the default "Loading" text.                                                |

In HTML, set `live="false"` or `busy="false"` to disable them. The wrapper uses `ariaLive` and `ariaBusy`. With `show-text` (wrapper: `showText`) the text is visible; otherwise it is only available to assistive technology.

## Accessibility Notes

- Uses `role="status"` with `aria-atomic="true"` for assistive technology updates.
- Uses `aria-live="polite"` by default (can be disabled with `live="false"`).
- Marks spinner decoration as `aria-hidden="true"` to avoid redundant announcements.
- Disables spinner animation for users with `prefers-reduced-motion: reduce`.

## License

Apache-2.0
