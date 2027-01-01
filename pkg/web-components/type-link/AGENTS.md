# AGENTS.md

`outbook-type-link`: text link/button. Wrapper `TypeLink(props)`. Also used by `page-block`.

## Rendering modes

- With `target`: native `<a href=url>`; `_blank` adds hidden "opens in new tab" text.
- Without `target`: focusable `<span role="link">` (`role="button"` with `isButton`).
  It does not navigate by itself; `navigate` (wrapper `navigateFn`) or the event handler must.
- `navigate({ url, cb })` returns a handler; call `cb({ ev })` to emit the event.
  It is used only when `url` is set.

## API

- Properties: `text`, `label`, `url`, `icon`, `icons`, `target`, `title` (attribute `title-text`),
  `generated`, `isButton` (`is-button`), `isDisabled` (`is-disabled`), `navigate` (property only).
- Event `type-link-interaction` (bubbles, composed), detail `{ originalEvent }`; wrapper `eventFn`.
- Keys on the span: Enter, plus Space when `isButton`.
- CSS: `--type-link--font-size`, `--type-link--font-weight` (no `outbook` prefix).
- Keep `type-link.d.ts` in sync.

## Gotchas

- `render()` needs the synchronous `getLiterals()`; `loadLiterals()` is async.
- A disabled anchor has no `href` and keeps `role="link"` with `aria-disabled`.
- With `_blank`, `aria-label` also carries the new-tab text.

Test: `npx vitest run pkg/web-components/type-link`.
- Disabled opacity comes from `props.disabled-opacity()` (`@outbook/design-decisions/custom-properties`).
