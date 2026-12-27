# AGENTS.md

`outbook-button-toggle`: controlled expand/collapse button. Wrapper `ButtonToggle(props)`.

## API

- Properties: `text`, `isExpanded` (`is-expanded`, reflected), `ariaControls` (`aria-controls`),
  `ariaLabel` (`aria-label`, used only without `text`), `size` (`S` default, `M`, `CUSTOM`),
  `icons` (`[collapsed, expanded]` SVG templates).
- Event `button-toggle-interaction` (bubbles, composed), detail `{ originalEvent }`; wrapper `eventFn`.
- CSS: `--outbook-button-toggle--size`; colors from `--link-color`, `--link-color--hover`.
- `_lib/constants.js`: `SIZES`.

## Invariants and gotchas

- The component never changes `isExpanded` itself; the consumer updates it on the event
  (see `_stories/decorator.js`).
- The `focus` attribute maps to `dataFocus` (sets `data-focus`); never declare a `focus` property.
- `aria-controls` IDs are resolved in the host's root and assigned through `ariaControlsElements`
  where the browser supports it; elsewhere the reference does not cross the shadow boundary.
- The wrapper validates `size`; direct element use does not.

Test: `npx vitest run pkg/web-components/button-toggle`.
