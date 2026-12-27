# custom-event-conjurer

Unscoped package. Entry: `custom-event-conjurer.js`.

## Exports

- `customEventConjurer({ name, detail = {}, bubbles = true, cancelable = true, composed = false, target = document })`: dispatches and returns the `CustomEvent`.

## Repository consumers

`pkg/utils/router-navigate`, `pkg/web-components/player`, `src/js/ui/link.js`.

## Gotchas

- Not in root `workspaces`: consumers pin `1.0.0` and resolve it from `node_modules`, not this folder.
- `1.0.0` returns nothing and supports only `name`, `detail`, `bubbles`.
- Blank or non-string `name` throws `TypeError`.

## Test

`npx vitest run pkg/utils/custom-event`
