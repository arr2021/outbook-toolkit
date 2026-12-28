# AGENTS.md

`outbook-option-menu`: disclosure list of links/buttons built on `<details>` (LitElement). Wrapper: `OptionMenu(props)`.

## Package

- Published as `@arr2019/webcomponents-option-menu` to a private registry (`publishConfig`), unlike `@outbook/*` packages.
- `option-menu.d.ts` is hand-written and exposed through `types`/`exports`; update it with the JS.

## API

- `label` (attribute/property): screen-reader prefix of the toggle.
- `options` (property): `{ name, value?, locale?, href?, isCurrent?, image?, icon? }`.
- `icon` is an SVG template (e.g. from `@outbook/icons`), ignored when `image` is set.
- Event `option-menu-select` (bubbling, composed): `{ option, originalEvent }`.
- Wrapper props: `label`, `options`, `eventFn`.

## Behavior

- `href` renders a link (not prevented); otherwise a button.
- `value ?? locale` builds `data-test-id="option-<id>"`.
- `isCurrent` sets `aria-current` and is shown in the toggle; selection does not change it, the owner must update `options`.
- Selecting, outside click and Escape close the menu; Escape returns focus to `summary`.
- Document listeners are added on connect and removed on disconnect.
- It is not an ARIA `menu`: no arrow-key navigation.

- Typography: `--outbook-option-menu--font-size` and `--outbook-option-menu--line-height` set `summary` and `.option-menu__link` text. Fallbacks are `$baseline * 2` and `$baseline * 2.5` (`$baseline` = `0.5rem`).

No package tests.
