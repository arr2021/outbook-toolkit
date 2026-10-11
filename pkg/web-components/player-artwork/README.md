# @outbook/webcomponents-player-artwork

Web component for displaying player artwork. Images resolve from a path template with `[size]` and `[density]` placeholders into a responsive `srcset`. Supports art direction via `<picture>` sources and a fallback icon when no image is provided.

## Installation

```bash
npm install @outbook/webcomponents-player-artwork
```

## Usage

### As a Lit Element (wrapper function)

```javascript
import { html } from 'lit';
import { PlayerArtwork } from '@outbook/webcomponents-player-artwork';
import { music_note } from '@outbook/icons';

function render() {
  return html`
    ${PlayerArtwork({
      src: '/artwork/[size]/[density]/cover.jpg',
      icon: music_note
    })}
  `;
}
```

### Direct HTML (custom element)

```javascript
import '@outbook/webcomponents-player-artwork';
```

```html
<!-- Template with size/density placeholders -->
<outbook-player-artwork
  src="/artwork/[size]/[density]/cover.jpg"
></outbook-player-artwork>

<!-- Custom base sizes -->
<outbook-player-artwork
  src="/artwork/[size]/[density]/cover.jpg"
  sizes="[96, 192, 256]"
></outbook-player-artwork>

<!-- Picture sources (art direction) -->
<outbook-player-artwork
  src="/artwork/[size]/[density]/cover.jpg"
  sources='[{"media": "(min-width: 640px)", "sizes": [256, 384]}]'
></outbook-player-artwork>

<!-- Fallback icon (default is music_note) -->
<outbook-player-artwork></outbook-player-artwork>
```

## Image path template

`src` is a template. Placeholders:

| Placeholder | Values              | Meaning                                             |
| ----------- | ------------------- | --------------------------------------------------- |
| `[size]`    | number (e.g. `192`) | Base slot size in px (same key for both densities). |
| `[density]` | `1x` or `2x`        | Density variant of the asset.                       |

For each base size `S` in `sizes`:

| Variant | `[size]` | `[density]` | Real file width | `srcset` descriptor |
| ------- | -------- | ----------- | --------------- | ------------------- |
| 1x      | `S`      | `1x`        | `S`             | `S w`               |
| 2x      | `S`      | `2x`        | `S * 2`         | `S * 2 w`           |

CDN layout example for slot `96`:

```text
/artwork/96/1x/cover.jpg   →  96px file
/artwork/96/2x/cover.jpg   → 192px file
```

Generated `srcset` for `src="/artwork/[size]/[density]/cover.jpg"` and `sizes=[96, 128]`:

```text
/artwork/96/1x/cover.jpg 96w,
/artwork/96/2x/cover.jpg 192w,
/artwork/128/1x/cover.jpg 128w,
/artwork/128/2x/cover.jpg 256w
```

Width collisions (2x of one slot equals 1x of another) are deduped.

A `src` without placeholders is used as a single fixed image URL.

## Properties

Used by the `PlayerArtwork` wrapper function:

| Attribute       | Property       | Type      | Default               | Description                                                                                         |
| --------------- | -------------- | --------- | --------------------- | --------------------------------------------------------------------------------------------------- |
| `class`         | `extraClasses` | `String`  | `undefined`           | CSS classes applied to the host element.                                                            |
| `natural-ratio` | `naturalRatio` | `Boolean` | `false`               | Preserves original image ratio.                                                                     |
| `src`           | `src`          | `String`  | `undefined`           | Path template with `[size]`/`[density]`, or a plain URL for a fixed image.                          |
| `sizes`         | `sizes`        | `Array`   | `[48,96,128,192,256]` | Base (1x) slot sizes used to resolve the template. Override to match available CDN assets.          |
| `sources`       | `sources`      | `Array`   | `[]`                  | Optional `<picture>` sources. Each object may have `media`, `sizes`, and `src` (template override). |
| -               | `icon`         | `Object`  | `music_note`          | SVG icon object shown as fallback. Must be passed as a property.                                    |

### Sources object

```javascript
{
  media: '(min-width: 640px)',
  sizes: [256, 384],
  src: '/artwork/[size]/[density]/cover.jpg'
}
```

`src` and `sizes` are optional per source. Missing values fall back to component-level `src` and `sizes`.

### Helpers

```javascript
import {
  DEFAULT_SIZES,
  hasSizeTemplate
} from '@outbook/webcomponents-player-artwork';
```

## Styling

Shadow DOM, self-contained styles.

| Custom Property                                | Description                                                |
| ---------------------------------------------- | ---------------------------------------------------------- |
| `--outbook-player-artwork--background-color`   | Background color of the artwork container.                 |
| `--outbook-player-artwork--text-color`         | Color of the fallback icon.                                |
| `--outbook-player-artwork--crystal-background` | Background styling for the crystal effect (fallback mode). |
| `--outbook-player-artwork--crystal-border`     | Border styling for the crystal effect (fallback mode).     |

## Migrating from 1.x to 2.0.0

2.0.0 is a breaking change: full-URL density pairs are replaced by a single path template.

### Property mapping

| 1.x                                  | 2.0.0                                                                |
| ------------------------------------ | -------------------------------------------------------------------- |
| `src1x`                              | `src` (template). 1x resolved as `[size]=S`, `[density]=1x`.         |
| `src2x`                              | Removed. 2x resolved as `[size]=S`, `[density]=2x` with width `S*2`. |
| `sources: [{ media, src1x, src2x }]` | `sources: [{ media, sizes?, src? }]`                                 |
| -                                    | `sizes` (new). Base slot list, default `[48,96,128,192,256]`.        |

`naturalRatio`, `hasCrystal`, `icon`, `extraClasses` are unchanged.

### Simple image (was `src1x` + `src2x`)

```javascript
// 1.x
PlayerArtwork({
  src1x: '/artwork/96/cover.jpg',
  src2x: '/artwork/192/cover.jpg'
});

// 2.0.0 — CDN layout /artwork/[size]/[density]/cover.jpg
PlayerArtwork({
  src: '/artwork/[size]/[density]/cover.jpg',
  sizes: [96]
});
// srcset: /artwork/96/1x/cover.jpg 96w, /artwork/96/2x/cover.jpg 192w
```

If the CDN exposes several slots, drop `sizes` (or pass the list) and the component builds the full responsive `srcset`.

### Picture sources (was `sources` with `src1x`/`src2x`)

```javascript
// 1.x
PlayerArtwork({
  sources: [
    {
      media: '(min-width: 640px)',
      src1x: '/artwork/256/cover.jpg',
      src2x: '/artwork/512/cover.jpg'
    },
    {
      media: '(min-width: 0px)',
      src1x: '/artwork/48/cover.jpg',
      src2x: '/artwork/96/cover.jpg'
    }
  ]
});

// 2.0.0
PlayerArtwork({
  src: '/artwork/[size]/[density]/cover.jpg',
  sources: [
    { media: '(min-width: 640px)', sizes: [256] },
    { media: '(min-width: 0px)', sizes: [48] }
  ]
});
```

Each source may override `src` (different crop/template) and `sizes` (slot subset).

### Fixed image without variants

```javascript
// 1.x
PlayerArtwork({ src1x: '/artwork/natural/cover.jpg' });

// 2.0.0 — plain URL, no placeholders
PlayerArtwork({ src: '/artwork/natural/cover.jpg' });
```

### CDN layout change

1.x stored one file per real size:

```text
/artwork/48/cover.jpg
/artwork/96/cover.jpg
/artwork/192/cover.jpg
```

2.0.0 expects a size slot plus density folder. Same `[size]` key for both densities:

```text
/artwork/48/1x/cover.jpg    ←  48px
/artwork/48/2x/cover.jpg    ←  96px
/artwork/96/1x/cover.jpg    ←  96px
/artwork/96/2x/cover.jpg    ← 192px
```

### Checklist

1. Update CDN/static assets to `[size]/[density]/`.
2. Replace `src1x`/`src2x` with `src` template.
3. Convert `sources` entries to `{ media, sizes, src? }`.
4. Align `sizes` with available slots (or use the default).
5. Bump to `@outbook/webcomponents-player-artwork@2.0.0`.

## License

Apache-2.0.
