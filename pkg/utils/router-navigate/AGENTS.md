# @arr2019/router-navigate

Event handler factory for navigation. Entry: `router-navigate.js`.

## Exports

- `navigate({ url, cb })`: returns an `ev` handler.

## Repository consumers

None in this repo.

## Invariants

- Acts only on click or Enter: `preventDefault()`, `cb({ ev })`, then dispatches `goToRoute` with `detail: { url }` on `document`.
- It does not navigate itself; the app must listen (e.g. call `Router.goTo`).
- Depends on `custom-event-conjurer@1.0.0`, not the local `pkg/utils/custom-event` 2.x.
- Publishes to `npm.digitalpapyrus.es`, not npmjs.
