# @outbook/webcomponents-player-playlist-item

A playlist row for audio/video players. It shows artwork, track number, title, artist and album, optional indicators (favorite, lyrics, chapters), duration and file format, a play-state icon, an expandable options area, and a chapter list for the current track.

## Installation

```bash
npm install @outbook/webcomponents-player-playlist-item
```

## Usage

### As a Lit Element

```javascript
import { html } from 'lit';
import { PlayerPlaylistItem } from '@outbook/webcomponents-player-playlist-item';

function render() {
  return html`
    ${PlayerPlaylistItem({
      title: 'Hotel California',
      artist: 'Eagles',
      album: 'Hotel California',
      duration: 391,
      trackIndex: 0,
      isCurrent: true,
      playState: 'playing',
      indicators: ['favorite', 'lyrics'],
      eventFn: () => console.log('item activated'),
      toggleFn: expanded => console.log('expanded:', expanded),
      chapterFn: ({ timeInit, index }) => console.log('seek', timeInit, index)
    })}
  `;
}
```

### Direct HTML Usage

Import the component's JavaScript so the custom element is defined:

```javascript
import '@outbook/webcomponents-player-playlist-item';
```

```html
<outbook-player-playlist-item
  title="Hotel California"
  artist="Eagles"
  album="Hotel California"
  duration="391"
  track-index="0"
  play-state="playing"
  is-current
></outbook-player-playlist-item>
```

Array properties (`indicators` and `chapters`) must be set as properties:

```javascript
const item = document.querySelector('outbook-player-playlist-item');
item.indicators = ['favorite', 'chapters'];
item.chapters = [
  {
    time_base: '1/1000',
    start: 0,
    end: 120000,
    tags: { title: 'Intro' }
  }
];
```

## Component: `outbook-player-playlist-item`

### Properties

| Attribute             | Property              | Type      | Default   | Description                                                                                                                                                  |
| --------------------- | --------------------- | --------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `title`               | `title`               | `String`  | `''`      | Track title.                                                                                                                                                 |
| `artist`              | `artist`              | `String`  | `''`      | Track artist.                                                                                                                                                |
| `album`               | `album`               | `String`  | `''`      | Album name.                                                                                                                                                  |
| `artwork`             | `artwork`             | `String`  | `''`      | Artwork image URL. Shown when `show-artwork` is set.                                                                                                         |
| `track-number`        | `trackNumber`         | `String`  | `''`      | Track number label, zero-padded (e.g. `07`). When empty, `track-index + 1` is used.                                                                          |
| `track-index`         | `trackIndex`          | `Number`  | `0`       | Zero-based index of the track in the playlist. Fallback for the track number.                                                                                |
| `duration`            | `duration`            | `Number`  | `0`       | Track duration in seconds.                                                                                                                                   |
| `format`              | `format`              | `String`  | `''`      | File format shown as a badge when `show-file-extension` is set.                                                                                              |
| `current-time`        | `currentTime`         | `Number`  | `0`       | Playback position in seconds. Used to highlight the active chapter.                                                                                          |
| `chapters`            | `chapters`            | `Array`   | `[]`      | Chapter list for the track. See [Chapters](#chapters).                                                                                                       |
| `indicators`          | `indicators`          | `Array`   | `[]`      | Indicators to show: `favorite`, `lyrics`, `chapters`. Unknown values are ignored. A `chapters` indicator is added automatically when chapters exist. |
| `is-current`          | `isCurrent`           | `Boolean` | `false`   | Marks this item as the current track. Enables the playing state and the chapter list.                                                                        |
| `play-state`          | `playState`           | `String`  | `stopped` | Playback state: `playing`, `paused` or `stopped`. Unknown values fall back to `stopped`.                                                                     |
| `size`                | `size`                | `String`  | `M`       | Item size: `M`, `L` or `XL`. `L` and `XL` are simplified layouts with less meta information.                                                                 |
| `show-artwork`        | `showArtwork`         | `Boolean` | `true`    | Shows the artwork.                                                                                                                                           |
| `show-track-number`   | `showTrackNumber`     | `Boolean` | `true`    | Shows the track number.                                                                                                                                      |
| `show-file-extension` | `showFileExtension`   | `Boolean` | `true`    | Shows the file format badge.                                                                                                                                 |
| `expandable`          | `expandable`          | `Boolean` | `false`   | Shows the expand toggle even when no expandable content is slotted.                                                                                          |
| `expanded`            | `expanded`            | `Boolean` | `false`   | Whether the expandable area is open. Reflected to the attribute.                                                                                             |
| `toggle-test-id`      | `toggleTestId`        | `String`  | `''`      | Value for `data-test-id` on the expand toggle button.                                                                                                        |
| `lang`                | `lang`                | `String`  | `en`      | Language used for the component's UI strings.                                                                                                                |

### Chapters

Each entry in `chapters` describes one chapter:

| Property    | Type     | Required | Description                                                                                       |
| ----------- | -------- | -------- | ------------------------------------------------------------------------------------------------- |
| `start`     | `Number` | Yes      | Chapter start, in units of `time_base`.                                                           |
| `end`       | `Number` | Yes      | Chapter end, in units of `time_base`.                                                             |
| `time_base` | `String` | No       | Time base as a fraction, e.g. `1/1000`. Defaults to `1000` when missing or invalid.               |
| `tags`      | `Object` | No       | Metadata. `tags.title` is shown as the chapter name.                                              |

### Events

All events bubble and are composed.

- **`playlist-item-action`**: Fires when the main row is activated by click, Enter or Space.
  - `detail.originalEvent`: The original DOM event.
- **`playlist-item-toggle`**: Fires when the expand toggle is activated.
  - `detail.expanded`: `true` if the expandable area is now open, `false` otherwise.
- **`playlist-item-chapter`**: Fires when a chapter in the chapter list is activated.
  - `detail.timeInit`: Chapter start time, for seeking.
  - `detail.trackIndex`: The item's `track-index`.
  - `detail.originalEvent`: The original DOM event.

In the function API, these map to `eventFn(event)`, `toggleFn(expanded)`, and `chapterFn({ timeInit, index })`.

### Slots

- **`expandable`**: Content shown in the expandable area when `expanded` is `true`. In the function API, pass it as `content`.

### Styling

This component uses Shadow DOM. Its styles are encapsulated and applied automatically, so no additional stylesheet is needed.

### Custom Properties

| Custom Property                          | Description                                                                                          |
| ---------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `--player-playlist-item--pulse-bg-start` | Start color of the loading pulse background. Defaults to a neutral tone that adapts to light and dark mode. |
| `--player-playlist-item--pulse-bg-end`   | End color of the loading pulse background. Defaults to a neutral tone that adapts to light and dark mode.   |

## License

Apache-2.0
