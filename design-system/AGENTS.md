# Agent guide

Instructions for AI agents working on the Outbook Design System. See [README.md](README.md) for the current tokens and components.

## Keep the docs current

Whenever you add, change, rename or remove a token, component, property, icon or convention, update `README.md` in the same change. Update this file when a working rule changes.

## Rules

- Everything is in English: layer names, design texts, component descriptions, docs and commit messages.
- Build components one at a time, only those requested.
- Edit `outbook-ds.figcraft` with the FigCraft tools, not by hand. Save it after changes.
- Accessibility target: WCAG 2.2, as far as design is concerned.
- Every component works in `Light` and `Dark` modes.

## Tokens

- Components bind to semantic tokens (`Color`) and `Scale`, never to primitives or raw hex values.
- Semantic tokens are defined in `tokens/build-tokens.js`. Add or change them there and in the design file, then run the script and check that it prints no `FAIL` lines.
- The script's contrast check covers only the pairs it lists. Add pairs for new tokens.
- `tokens/variables.json` is generated; do not edit it.
- Custom palettes use the Tailwind format `name/50…950`.

## Colors page

- `Colors` is the only place where layers bind to primitives, to show them. Update its swatches (fill, hex, OKLCH) when a palette changes.

## Components

- One page per component, named after it; its sub-components and examples go on the same page. Icons live on the `Icons` page.
- Variants are named `Property=Value`; content that changes per instance is a component property with a short English name.
- New form controls follow the naming of `form-input-text`.
- Reuse existing components (for example `PasswordToggle` and the `icon/*` components).
- Record accessibility requirements for developers in the component description and in the README.
- When transferring a web component from code to the design system, inspect its Storybook stories first at `http://localhost:9001` and use the rendered implementation as the visual source of truth. Measure states, sizes, spacing and icon geometry against the live preview instead of inferring them only from source.

## Icons

Google Material Symbols Outlined, saved in `assets/icons/<name>.svg` and turned into `icon/<name>` components, with the fill bound to a token.

## Before finishing

1. Take a screenshot of the affected components in both modes.
2. Run the FigCraft `design.audit` with the `accessibility` preset. Contrast findings on disabled elements are expected.
3. Update the docs.
