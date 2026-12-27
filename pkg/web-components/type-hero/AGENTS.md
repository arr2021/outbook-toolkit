# AGENTS.md

`outbook-type-hero`: inline hero text with a plain part and a gradient part.
Wrapper `TypeHero(props)`.

## API

- Properties (all reflected): `primary`, `secondary`, `size` (`S`, `M`, `L`; unset by default),
  `weight` (`thin` to `black`; unset by default, rendering 400).
- Wrapper also takes `extraClasses`.
- Parts: `primary-text`, `secondary-text`.
- CSS: `--outbook-type-hero--text-size`, `--text-weight`, `--line-height`, `--text-primary-color`,
  `--text-secondary-color-1`, `--text-secondary-color-2` (same prefix).

## Gotchas

- `_lib/constants.js` holds the allowed values; size/weight classes come from the
  `design-decisions` `text-size` and `text-weight` mixins, so keep both in step.
- A valid `weight` or `size` attribute overrides `--text-weight` / `--text-size`,
  so do not default either one.
- Warns in the console if connected without `primary` or `secondary`.
- No heading semantics: wrap in `h1`-`h6` when needed.
- Public TypeScript declarations: `type-hero.d.ts`; `TypeHeroComponent` is
  exported for custom-element typing and `HTMLElementTagNameMap` registration.
- README documents wrapper-only `extraClasses`, Shadow Parts, and CSS custom properties.

Test: `npx vitest run pkg/web-components/type-hero`.
