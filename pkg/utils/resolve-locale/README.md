# @arr2019/resolve-locale

Locale resolution utility for Lit web components.

## Priority

Resolves locale in this order:

1. Component's `locale` property
2. Closest ancestor element with a `[lang]` attribute
3. `document.documentElement.lang` (`<html lang="...">`)
4. Fallback value (default: `'en'`)

## Usage

```js
import { resolveLocale } from '@arr2019/resolve-locale';

class MyComponent extends LitElement {
  static properties = {
    locale: { type: String }
  };

  get resolvedLocale() {
    return resolveLocale(this);
  }
}
```

Custom fallback:

```js
resolveLocale(this, 'es');
```

## API

### `resolveLocale(element, fallback?)`

| Parameter  | Type          | Default | Description                          |
|------------|---------------|---------|--------------------------------------|
| `element`  | `LitElement`  | —       | The web component instance           |
| `fallback` | `string`      | `'en'`  | Locale to use when nothing is found  |

Returns a `string` with the resolved locale.
