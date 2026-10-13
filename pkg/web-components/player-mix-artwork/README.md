# @outbook/webcomponents-player-mix-artwork

Web component that displays a square grid (2×2, 3×3 or 4×4) of player artwork tiles built from a list of items. Missing tiles are filled with empty artwork placeholders, and the grid can optionally be shuffled on render.

## Installation

```bash
npm install @outbook/webcomponents-player-mix-artwork
```

## Usage

### As a Lit Element

```javascript
import { html } from 'lit';
import { PlayerMixArtwork } from '@outbook/webcomponents-player-mix-artwork';

function render() {
  return html`
    ${PlayerMixArtwork({
      items: [
        { src: '/artwork/[size]/[density]/a2279382300_10.jpg' },
        { src: '/artwork/[size]/[density]/07_crown_of_the_free.jpg' }
      ],
      size: 3,
      shuffle: true
    })}
  `;
}
```

### Direct HTML Usage

You can also use the custom element directly in your HTML. Remember to import the component's JavaScript for the custom element to be defined.

```javascript
import '@outbook/webcomponents-player-mix-artwork';
```

```html
<outbook-player-mix-artwork size="3" shuffle></outbook-player-mix-artwork>

<script type="module">
  const mix = document.querySelector('outbook-player-mix-artwork');
  mix.items = [
    { src: '/artwork/[size]/[density]/a2279382300_10.jpg' },
    { src: '/artwork/[size]/[density]/07_crown_of_the_free.jpg' }
  ];
</script>
```

## Component: `outbook-player-mix-artwork`

This is the underlying web component. It can be used directly in HTML or in any framework.

### Properties

| Attribute | Property  | Type      | Default | Description                                                                                                                                |
| --------- | --------- | --------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `size`    | `size`    | `Number`  | `2`     | Grid dimension. Allowed values: `2`, `3`, `4` (grid is `size × size`). Other values fall back to `2`.                                      |
| `shuffle` | `shuffle` | `Boolean` | `false` | Randomizes the tile order on each render. Set as a property (`.shuffle`) or present attribute to enable it.                                |
| -         | `items`   | `Array`   | `[]`    | List of artwork items. Only the first `size × size` items are shown; remaining tiles are empty placeholders. Must be passed as a property. |

### Items

Each item in the `items` array is an object with the following properties. They are forwarded to [`outbook-player-artwork`](../player-artwork/README.md):

| Property  | Type     | Required | Description                                                                                              |
| --------- | -------- | -------- | -------------------------------------------------------------------------------------------------------- |
| `src`     | `String` | No       | Path template with `[size]`/`[density]` placeholders, or a plain URL for a fixed image.                  |
| `sizes`   | `Array`  | No       | Base (1x) slot sizes used to resolve the `src` template. Falls back to the artwork default when omitted. |
| `sources` | `Array`  | No       | Optional `<picture>` sources for art direction (`media`, `sizes`, `src`).                                |

### Styling

This component uses Shadow DOM, and its styles are self-contained. The component's styles are automatically applied and encapsulated, so there is no need to import any additional stylesheets.

### Custom Properties

| Custom Property                            | Description                                                                 |
| ------------------------------------------ | --------------------------------------------------------------------------- |
| `--outbook-player-mix-artwork--radius`     | Border radius of the grid container. Defaults to `radius-s`.                |
| `--outbook-player-mix-artwork--background` | Background color of the grid container behind the tiles.                    |
| `--outbook-player-mix-artwork--gap`        | Gap between tiles. Defaults to `0`.                                         |

## License

This component is licensed under the Apache-2.0 License.
