# @outbook/webcomponents-player

This package provides a web component for an audio player with playlist functionality. It includes playback controls, a timeline, track information with artwork, prominent-color backgrounds, and OS media controls through the [Media Session API](https://developer.mozilla.org/en-US/docs/Web/API/Media_Session_API) when supported.

## Installation

```bash
npm install @outbook/webcomponents-player
```

## Usage

### As a Lit Element

```javascript
import { html } from 'lit';
import { Player } from '@outbook/webcomponents-player';

const myPlaylist = [
  {
    file: 'path/to/your/audio1.mp3',
    title: 'Song Title 1',
    artist: 'Artist Name 1',
    album: 'Album Name 1',
    artwork: '/artwork/[size]/[density]/cover1.jpg'
  },
  {
    file: 'path/to/your/audio2.mp3',
    title: 'Song Title 2',
    artist: 'Artist Name 2',
    album: 'Album Name 2',
    artwork: '/artwork/[size]/[density]/cover2.jpg'
  }
];

function render() {
  return html`
    ${Player({
      playlist: myPlaylist,
      lang: 'en',
      showFileExtension: true,
      showArtwork: true,
      showTrackNumber: true,
      playlistAlign: 'right'
    })}
  `;
}
```

### Direct HTML Usage

You can also use the custom element directly in your HTML. Remember to import the component's JavaScript for the custom element to be defined.

```javascript
import '@outbook/webcomponents-player';
```

```html
<outbook-player
  lang="en"
  show-file-extension="true"
  show-artwork="true"
  show-track-number="true"
  playlist-align="right"
></outbook-player>
```

`playlist` has no HTML attribute; set it as a JavaScript property:

```javascript
document.querySelector('outbook-player').playlist = [
  {
    file: 'path/to/your/audio1.mp3',
    title: 'Song Title 1',
    artist: 'Artist Name 1',
    album: 'Album Name 1',
    artwork: '/artwork/[size]/[density]/cover1.jpg'
  }
];
```

### Track Object

Each item in `playlist` describes one track:

| Field     | Type     | Required | Description                                                                                                                                                                            |
| --------- | -------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `file`    | `String` | Yes      | URL of the audio file. Used as the `src` of the underlying `<audio>` element.                                                                                                          |
| `title`   | `String` | No       | Track title, shown in the playlist, track info, and OS media controls.                                                                                                                 |
| `artist`  | `String` | No       | Artist name.                                                                                                                                                                           |
| `album`   | `String` | No       | Album name.                                                                                                                                                                            |
| `artwork` | `String` | No       | Artwork URL template. `[size]` and `[density]` placeholders are replaced with the requested size (e.g. `384`) and density (e.g. `1x`). Example: `/artwork/[size]/[density]/cover.jpg`. |
| `cover`   | `Object` | No       | Optional. Only `cover.extension` (e.g. `'jpg'`, `'png'`) is read, to set the artwork MIME type for OS media controls.                                                                  |

Tracks may also include `chapters` (see the [playlist item chapters](../player-playlist-item/README.md#chapters)); selecting one in the playlist seeks to it. Timeline marks are read separately from `metadata.chapters`.

Tracks without `artwork` are shown without cover art, and the background falls back to the default color.

## Component: `outbook-player`

This is the underlying web component. It can be used directly in HTML or in any framework.

### Properties

| Attribute             | Property            | Type      | Default     | Description                                                                                                                            |
| --------------------- | ------------------- | --------- | ----------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `lang`                | `lang`              | `String`  | `'en'`      | The language to use for localized strings.                                                                                             |
| `playlist`            | `playlist`          | `Array`   | `[]`        | An array of track objects, each with `file`, `title`, `artist`, `album`, and `artwork` properties (see [Track Object](#track-object)). |
| `extraClasses`        | `extraClasses`      | `String`  | `undefined` | Classes to add to the host element.                                                                                                    |
| `show-file-extension` | `showFileExtension` | `Boolean` | `true`      | Whether to display file extensions in the playlist.                                                                                    |
| `show-artwork`        | `showArtwork`       | `Boolean` | `true`      | Whether to display artwork in the playlist.                                                                                            |
| `show-track-number`   | `showTrackNumber`   | `Boolean` | `true`      | Whether to display track numbers in the playlist.                                                                                      |
| `playlist-align`      | `playlistAlign`     | `String`  | `'right'`   | Aligns the playlist to 'left' or 'right' of the track info.                                                                            |

### Styling

This component uses Shadow DOM, and its styles are self-contained. The component's styles are automatically applied and encapsulated, so there is no need to import any additional stylesheets.

### Custom Properties

Should not be used with css `light-dark` function.

| Custom Property                       | Description        |
| ------------------------------------- | ------------------ |
| `--outbook-player--color-accent-0`    | Accent color 0.    |
| `--outbook-player--color-accent-50`   | Accent color 50.   |
| `--outbook-player--color-accent-100`  | Accent color 100.  |
| `--outbook-player--color-accent-200`  | Accent color 200.  |
| `--outbook-player--color-accent-300`  | Accent color 300.  |
| `--outbook-player--color-accent-400`  | Accent color 400.  |
| `--outbook-player--color-accent-500`  | Accent color 500.  |
| `--outbook-player--color-accent-600`  | Accent color 600.  |
| `--outbook-player--color-accent-700`  | Accent color 700.  |
| `--outbook-player--color-accent-800`  | Accent color 800.  |
| `--outbook-player--color-accent-900`  | Accent color 900.  |
| `--outbook-player--color-accent-950`  | Accent color 950.  |
| `--outbook-player--color-accent-1000` | Accent color 1000. |

Common to the Outbook components:

| Custom Property               | Description                              |
| ----------------------------- | ---------------------------------------- |
| `--outbook--disabled-opacity` | Opacity when disabled. `0.4` by default. |

## License

This component is licensed under the Apache-2.0 License.
