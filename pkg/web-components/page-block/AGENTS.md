# AGENTS.md

`outbook-page-block`: content card with heading, subtitle, header slot and link.
Wrapper `PageBlock(props)`.

## API

- Properties: `title`, `subtitle`, `headingLevel` (`heading-level`, 1-6, default 2), `titleSize`
  (`title-size`: `S`, `M`, `L`), `link` (object passed to `TypeLink`), `hasAccent` (`has-accent`),
  `isHero` (`is-hero`), `isDecorative` (`is-decorative`).
- Slots: default and `header`.
- Wrapper: `content` and `headerSlot` are functions returning templates; also `extraClasses`, `testId`.
- CSS: `--outbook--text-color` and `--outbook-page-block--` + `padding`, `background-color`,
  `border-color`, `accent-background-color`, `accent-text-color`, `accent-border-color`.
- `_lib/constants.js`: heading levels and title sizes.

## Gotchas

- The link shows only when `link.text` is set; its `type-link-interaction` events bubble from here.
- `isDecorative` removes the whole header (title, header slot, link).
- The header slot is always rendered and hidden while empty; `slotchange` re-renders.
- `isHero` ignores `titleSize`; `subtitle` becomes the large line.
- A non-empty `title` renders the heading and makes the block a `region` labelled by it.
- Keep `title=""` on the root `div`: it suppresses the native tooltip from the host `title`.
- The background stays at 60% opacity or more: AA contrast over any backdrop image.

## Tests

`page-block.test.js`, plus the `play` functions of the stories.
