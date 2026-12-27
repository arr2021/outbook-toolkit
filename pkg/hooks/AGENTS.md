# @outbook/hooks

Shared Haunted hooks, all in `index.js`. `haunted` is a peer dependency.

## Exports

- `useLangObserver(element, defaultLang = 'en')`: tracks the element's own `lang` attribute.
- `useDocumentEvent(name, handler, condition)`: listens only if `condition` is truthy (no default).
- `useWindowEvent(name, handler, condition = true)`.

## Repository consumers

`form-combobox-select`, `form-input-text`, `lyrics`, `player`, `player-timeline` (all use `useLangObserver`); root `index.js` re-exports all.

## Gotchas

- Call only inside Haunted components.
- Memoize `handler`, or the event hooks resubscribe every render.
- Ancestor `lang` changes are not observed.
