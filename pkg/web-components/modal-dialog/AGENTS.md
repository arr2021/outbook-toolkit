# AGENTS.md

`outbook-modal-dialog`: modal opened imperatively with `ModalDialog(props)` (haunted). It renders into a portal and returns nothing.

## Layout

- `_lib/dialog-base.js`: portal, background `inert`, body scroll lock, focus restore, close/Escape handlers.
- `_style/modal-dialog-content.style.scss` and `modal-dialog-message.style.scss`: chosen by `type` at first render. `_style/_lib/_actions.scss` is shared.

## API

- Props: `origin` (element id), `title`, `type` (`content` default, `message`), `view({ closeDialog })`, `tabs`, `actions`, `hasScroll`, `portalWrapperId`, `content`, `lang`.
- `tabs` is used only when `view` is absent. Scroll is disabled for tabs and `message`.
- Actions: `text`, `type`, `id`, `isDisabled`, `handler: 'close'`, `eventFn`.
- Content toggles actions with a bubbling, composed `dialog-actions-state` event: `{ disabled }` or `{ actions: { [idOrIndex]: disabled } }`.

## Invariants

- `closeDialog` accepts no argument or a click/Enter/Space event; other keys are ignored.
- Close must stay idempotent; inert and scroll locks are reference-counted for nested dialogs.
- Preserve each element's previous `inert` value and the body's previous `overflow`.
- Body scroll is not locked when `portalWrapperId` is set.
- Initial focus goes to the dialog; guard elements redirect start to the close button and end to the dialog.

- Action buttons set `--outbook--button-*` on each `.dialog__action`, on purpose: exception to the common-property rule, themed through `--outbook-modal-dialog--*-background`.

## Test

`npx vitest run pkg/web-components/modal-dialog`
