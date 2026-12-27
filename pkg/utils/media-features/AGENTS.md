# @outbook/media-features

Audio decode/playback probing. Entry: `index.js`; logic in `_lib/`.

## Exports

- `mediaFeatures({ testSamples })`: resolves `{ [format]: { ok, error } }`; samples are URLs keyed by format.
- `formatTest({ format, sample })`: returns a Promise executor.
- `./samples/*` subpath.

## Repository consumers

None in this repo.

## Gotchas

- Browser only (Web Audio, `fetch`).
- Each test creates an `AudioContext` and starts playback of the decoded sample.
- A per-format failure resolves with `ok: false`.
- The `AudioContext` closes on failure or when playback ends (never, if autoplay blocks it).
- Published contents are controlled by `files` in `package.json`.
