# media-types

Import and use it:

```javascript
import { mediaTypes } from '@arr2019/media-types';

mediaTypes('mp3'); // -> audio/mp3
mediaTypes('MP4'); // -> video/mp4 (case‑insensitive)
mediaTypes('xyz'); // -> application/octet-stream
```
