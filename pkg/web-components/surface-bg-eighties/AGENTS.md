# AGENTS.md

`outbook-surface-bg-eighties`: decorative synthwave background, a haunted function component.
Wrapper `SurfaceBgEighties(props)`.

## Layout

- `_lib/model.js`: static star and building positions.
- Styles are applied with `adoptStyles` in a `useEffect`, after the first render.

## API

- Attribute `day-light` (property `dayLight`): `off` (default) or `on`; any value other than `off`
  renders daylight.
- Wrapper: boolean `dayLight`, `extraClasses`.
- No events, slots or `.d.ts`.

## Gotchas

- New attributes must be added to `observedAttributes`.
- The whole scene is `aria-hidden`; do not put content or focusable elements in it.
- Vertical and horizontal grid line counts (53 and 8) are set in the template and tied to the SCSS.
- Published under the `@arr2019` scope to a private registry.

No tests.
