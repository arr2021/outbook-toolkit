# `@arr2019/media-types`

Convert a file extension into its corresponding MIME type.

## Installation

```bash
npm install @arr2019/media-types
```

## Usage

```javascript
import { mediaTypes } from '@arr2019/media-types';
mediaTypes('mp3'); // 'audio/mp3'
mediaTypes('MP4'); // 'video/mp4' (case-insensitive)
mediaTypes('xyz'); // 'application/octet-stream'
```

The extension can be provided with or without a leading dot. Matching is
case-insensitive:

```javascript
mediaTypes('.png'); // 'image/png'
mediaTypes('JpEg'); // 'image/jpeg'
```

Unknown extensions return `application/octet-stream`, the standard MIME type
for arbitrary binary data.

## API

### `mediaTypes(extension)`

Returns the MIME type associated with `extension`.

| Parameter                                                 | Type     | Description                                           |
| --------------------------------------------------------- | -------- | ----------------------------------------------------- |
| `extension`                                               | `string` | A file extension, optionally including a leading dot. |
| **Returns:** `string` — the matching MIME type, or        |
| `application/octet-stream` when the extension is unknown. |
