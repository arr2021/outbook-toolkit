# @outbook/player-get-artwork

Build artwork URLs by replacing a `[size]` placeholder with a numeric size.

```javascript
import { playerGetArtwork } from '@outbook/player-get-artwork';

const cover = playerGetArtwork({
  src: '/artwork/[size]/cover.jpg',
  size: 256
});

console.log(cover); // '/artwork/256/cover.jpg'

const fixed = playerGetArtwork({
  src: 'https://cdn.example.com/artwork/512/cover.jpg'
});

console.log(fixed); // 'https://cdn.example.com/artwork/512/cover.jpg'
```

## API

### Parameters

- `src` (`string`): image source path or URL. Must be a non-empty string.
- `size` (`number`): target artwork size. Defaults to `512`.

### Return value

- Returns the original `src` when it does not contain a `[size]` placeholder.
- Returns the same string with every `[size]` token replaced by the numeric `size` value.
- Returns `undefined` when `src` is missing, empty, or not a string.

### Example

```javascript
playerGetArtwork({ src: '/covers/[size]/album-01.jpg' });
// => '/covers/512/album-01.jpg'

playerGetArtwork({ src: '/covers/[size]/album-01.jpg', size: 128 });
// => '/covers/128/album-01.jpg'
```
