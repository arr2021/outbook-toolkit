# AGENTS.md

`outbook-notification-alert`: icon plus message with `role="alert"`. Wrapper `NotificationAlert(props)`.

## Layout

- `_lib/icon-list.js`: maps type to Material icon (`success` uses `check`).
- `_lib/constants.js`: sizes `small`, `medium` (default).

## API

- Properties: `text`, `type` (`info`, `success`, `error`, `warning`), `size`, `testId` (`test-id`).
- Wrapper also takes `extraClasses` and `descriptionId` (host `id`, e.g. for `aria-describedby`).
- No events or slots.

## Gotchas

- Colors and sizes are selected with `:host([type])` / `:host([size])`; the properties are not reflected,
  so setting them from JS does not restyle the host.
- Unknown `type` shows the `info` icon with the neutral default color.
- A new type needs both `ICON_LIST` and the SCSS `$-type-list`, plus `.d.ts` and README.
- Colors: `--outbook--<type>-color`, `--outbook--neutral-color` (`design-decisions/CUSTOM-PROPERTIES.md`).
- `role="alert"` is announced assertively for every type.

No tests.
