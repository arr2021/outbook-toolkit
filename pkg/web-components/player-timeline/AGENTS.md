# AGENTS.md

`outbook-player-timeline`: haunted seek slider with chapter marks and tooltip. Wrapper `PlayerTimeline(props)`.

## Layout

- `player-timeline.js` - element and wrapper.
- `_lib/a11y-time.js` (`aria-valuetext`), `handle-timeline-position.js` (pointer to percent), `constants.js` (`SKIP_TIME` = 10 s).
- `_stories/Timeline.model.js` - chapter fixtures.

## API

- Attributes: `duration` (seconds), `lang`.
- Property `props`: `{ currentTime, currentItem }`; chapters in `currentItem.metadata.chapters` (`start`/`end` in **ms**, `tags.title`).
- The wrapper takes a flat object (`{ duration, currentTime, currentItem, lang, extraClasses }`) and passes all of it as `.props`. Do not nest a `props` key.
- Event `reposition` (bubbles, composed): `detail.currentTime`, clamped to `0..duration`. The parent must seek and feed `currentTime` back.

## Invariants and gotchas

- `pendingTime` holds the requested position until `currentTime` is within 0.5 s of it.
- With `duration` 0 there is no slider or progress bar.
- Keep `role="slider"`, `aria-value*` and keyboard seeking (Left/Right).
- Touch listeners are attached only when `isTouch()`.
- `player` is the main consumer; it themes it through `--outbook-player-timeline--*`.

## Testing

- From repo root: `npx vitest run pkg/web-components/player-timeline` (only `a11yTime`); check interaction in Storybook.
