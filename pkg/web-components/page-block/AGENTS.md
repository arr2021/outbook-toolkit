# AGENTS.md

`outbook-page-block`: content card with heading, subtitle, header slot and link.
Wrapper `PageBlock(props)`.

## API

- Properties: `title`, `subtitle`, `headingLevel` (`heading-level`, 1-6, default 2), `titleSize`
  (`title-size`: `S`, `M`, `L`), `link` (object passed to `TypeLink`), `hasAccent` (`has-accent`),
  `isHero` (`is-hero`), `isDecorative` (`is-decorative`).
- Slots: default and `header`.
- Wrapper: `content` and `headerSlot` are functions returning templates; also `extraClasses`, `testId`.
- CSS: `--outbook-page-block--padding`, `--outbook-page-block--color-accent-{50..950}`.
- `_lib/constants.js`: heading levels and title sizes.

## Gotchas

- The link shows only when `link.text` is set; its `type-link-interaction` events bubble from here.
- `isDecorative` removes the whole header (title, header slot, link).
- The header slot is detected with `querySelector` during render; adding it later does not re-render.
- `isHero` ignores `titleSize`; `subtitle` becomes the large line.
- A non-empty `title` makes the block a `region` labelled by the heading.
- Keep `title=""` on the root `div`: it suppresses the native tooltip from the host `title`.

No tests.
