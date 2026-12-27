# AGENTS.md

`outbook-scrollable`: scroll container with overflow indicators (haunted). Wrapper: `Scrollable(props)`; also exports `ComponentScrollable`.

## Layout

- `_lib/indicators.js` (indicator templates), `_lib/directives.js` (`stableId`, keeps the generated host id across renders).
- `scrollable.d.ts` is hand-written; update it with the JS.

## API

- Wrapper props: `content` (required function), `extraClasses`, `id`, `eventScrollToPlayingItem`, `eventScrollToTop`.
- Direct HTML: default slot; attributes `event-scroll-to-playing-item`, `event-scroll-to-top` (or the camelCase JS properties) enable document listeners; `props` values take precedence.
- Listens to `scrollToPlayingItem` with `detail.selectedItem` (must be a light DOM descendant) or `detail.selectedPosition`, and to `scrollToTop`. Emits no events.

## Invariants

- The inner region gets `tabindex="0"` only while it overflows.
- `SCROLL_TOLERANCE` absorbs fractional scroll positions.
- Indicators update on scroll, slot changes and `ResizeObserver` (window `resize` fallback).
- The `scrollable--default` host class gives `flex: 1 0 0`.
- Haunted tears effects down on disconnect; `_connection` in effect deps restores them on reconnect.

## Test

`npx vitest run pkg/web-components/scrollable`
