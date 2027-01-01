# @outbook/design-decisions

Shared SCSS tokens and mixins. SCSS only, no build step. Apache-2.0. Depends on `@outbook/colorful`.

## Layout

- `_<module>.scss`: one module each; `_index.scss` forwards them with a `<prefix>-*` prefix.
- `CUSTOM-PROPERTIES.md`: public `--outbook--*` contract; update it with `_custom-properties.scss` or `_outline.scss`.
- `_stories/table.stories.js`: Storybook example (not published).

## Invariants and gotchas

- Defaults shared by several components (e.g. `disabled-opacity()`) live in their topic module (`_visibility.scss`) and are exposed by `_custom-properties.scss`; components must not repeat the literal.
- `_index.scss` does not forward `button`, `link`, `text-size` or `text-weight`.
- The `animation-pulse` forward prefix is `animation-`.
- `package.json` `exports` lists modules one by one and lacks `./link` and `./shadow`, although both are used by path.
- A new module needs an `exports` entry, usually an `_index.scss` forward, and a README section.
- Changes affect many components; renaming or removing members is breaking.

## Validation

- `npx sass --load-path=node_modules --no-source-map pkg/design/design-decisions/_index.scss` (only forwarded modules; compile others by their own path)
- `npx oxfmt --check pkg/design/design-decisions`
- `npm run build` to compile consuming component styles (rewrites generated `*.style.js`).
