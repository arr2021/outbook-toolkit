# custom-event-conjurer

> Conjure and dispatch `CustomEvent`s with sane defaults, validation, and a return value you can actually use.

A tiny, dependency-free helper for creating and dispatching `CustomEvent`s. Zero config, works in any DOM environment (browsers, jsdom, happy-dom), tree-shakeable ESM.

---

## Why?

Dispatching a custom event normally looks like this:

```js
const event = new CustomEvent('user:login', {
  detail: { id: 1 },
  bubbles: true
});
document.dispatchEvent(event);
```

`custom-event-conjurer` wraps the boilerplate, adds validation, and returns the event so you can inspect `defaultPrevented`, `composed`, etc.

---

## Install

```bash
npm install custom-event-conjurer
```

```bash
pnpm add custom-event-conjurer
```

```bash
yarn add custom-event-conjurer
```

---

## Usage

```js
import { customEventConjurer } from 'custom-event-conjurer';

customEventConjurer({
  name: 'user:login',
  detail: { id: 42, role: 'admin' }
});
```

Listen for it like any other event:

```js
document.addEventListener('user:login', e => {
  console.log(e.detail); // { id: 42, role: 'admin' }
});
```

### Inspecting the result

The dispatched event is returned:

```js
document.addEventListener('user:login', e => e.preventDefault());

const event = customEventConjurer({ name: 'user:login', cancelable: true });

console.log(event.defaultPrevented); // true
```

### Dispatching on an element

By default events dispatch on `document`. Pass any `EventTarget`:

```js
const button = document.querySelector('#save');

customEventConjurer({
  name: 'save:clicked',
  detail: { id: button.dataset.id },
  target: button
});
```

### Crossing shadow DOM boundaries

```js
customEventConjurer({
  name: 'widget:ready',
  composed: true // bubbles out of shadow roots
});
```

---

## API

### `customEventConjurer(params?)`

| Option       | Type          | Default      | Description                                      |
| ------------ | ------------- | ------------ | ------------------------------------------------ |
| `name`       | `string`      | **required** | Event name. Must be a non-empty string.          |
| `detail`     | `any`         | `{}`         | Payload exposed on `event.detail`.               |
| `bubbles`    | `boolean`     | `true`       | Whether the event bubbles.                       |
| `cancelable` | `boolean`     | `true`       | Whether `preventDefault()` is honored.           |
| `composed`   | `boolean`     | `false`      | Whether the event crosses shadow DOM boundaries. |
| `target`     | `EventTarget` | `document`   | Where to dispatch the event.                     |

**Returns:** the dispatched `CustomEvent`.

**Throws:** `TypeError` if `name` is missing, empty, whitespace-only, or not a string.

---

## Examples

### Fire-and-forget

```js
customEventConjurer({ name: 'app:ready' });
```

### With a payload

```js
customEventConjurer({
  name: 'cart:add',
  detail: { sku: 'ABC-123', qty: 2 }
});
```

### Non-bubbling, non-cancelable

```js
customEventConjurer({
  name: 'metrics:ping',
  bubbles: false,
  cancelable: false
});
```

### Scoped to a component

```js
class MyWidget extends HTMLElement {
  connectedCallback() {
    customEventConjurer({
      name: 'widget:ready',
      detail: { tag: this.tagName },
      target: this,
      composed: true
    });
  }
}
```

---

## Testing

```js
// @vitest-environment jsdom
import { customEventConjurer } from 'custom-event-conjurer';

const handler = vi.fn();
document.addEventListener('ping', handler);

customEventConjurer({ name: 'ping', detail: { ok: true } });

expect(handler).toHaveBeenCalledOnce();
expect(handler.mock.calls[0][0].detail).toEqual({ ok: true });
```

The repository includes a [Vitest](https://vitest.dev/) suite. Run it from the repository root:

```bash
npx vitest run pkg/utils/custom-event
```

---

## Browser support

Any environment that supports `CustomEvent` and `EventTarget`:

- All modern browsers
- Node.js ≥ 15 with a DOM shim (`jsdom`, `happy-dom`, `linkedom`)
- Deno, Bun, Cloudflare Workers (with a DOM shim)

---

## Related

- [`CustomEvent` on MDN](https://developer.mozilla.org/en-US/docs/Web/API/CustomEvent)
- [Vitest](https://vitest.dev/)
- [jsdom](https://github.com/jsdom/jsdom) / [happy-dom](https://github.com/capricorn86/happy-dom)

---

## License

[Apache-2.0](./LICENSE)
