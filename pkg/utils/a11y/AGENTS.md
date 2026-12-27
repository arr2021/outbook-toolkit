# @outbook/a11y

Event/key predicates and focus helpers. Entry: `a11y.js`; types: `a11y.d.ts`.

## Exports

- `isEventClick`, `isKey{Enter,Space,EnterOrKeySpace,Escape,Home,End}`, `isKeyArrow{Up,Down,Left,Right}`.
- `getFocusableElements(element)`, `selectorFosusables` (misspelled but public; do not rename).
- `getReferencedText(element, ids)` resolves label text from the same document or shadow root.

## Repository consumers

Many `pkg/web-components/*`, `pkg/utils/router-navigate`, `src/js/ui/link.js`.

## Invariants

- Predicates throw `TypeError` on the wrong event shape (key checks need a string `key`). Check `isEventClick` first in `click || key` chains.
- Only Space and arrow predicates call `preventDefault()`.
- Keep `a11y.d.ts` in sync with `a11y.js`.

## Test

`npx vitest run pkg/utils/a11y`
