# AGENTS.md

`outbook-progress-loading`: CSS spinner with `role="status"` (LitElement). Wrapper: `ProgressLoading(props)`.

## Package

- Not listed in root `workspaces` or `index.js`.
- `_lib/constants.js`: sizes `L` (default), `M`, `S`.

## API

- Attributes: `size`, `text`, `lang`, `show-text`, `live`, `busy`.
- `live` and `busy` default to `true`; `="false"` or setting the property to `false` turns them off.
- Wrapper names: `ariaLive`, `ariaBusy`, `showText`.
- No events or slots.

## Behavior

- Text is `text`, else the localized `loading` literal.
- With `show-text` the text is visible; otherwise it is visually hidden (`.progress__sr-only`) and also set as `aria-label`.
- Invalid `size` falls back to `L`.
- Keep the spinner `aria-hidden` and the `prefers-reduced-motion` override.
- Theming: `--outbook-progress-loading--color-primary`, `--outbook-progress-loading--color-secondary`.

## Test

`npx vitest run pkg/web-components/progress-loading`
