# @arr2019/images-wallpaper

Four background JPEGs. No JavaScript. Apache-2.0.

## Layout

- `files/bg-0.jpg` … `bg-3.jpg`.

## Invariants and gotchas

- Scope is `@arr2019` (not `@outbook`) and `publishConfig.registry` is `https://npm.digitalpapyrus.es/`.
- Each image needs its own `exports` entry; add one for any new file.
- `files` publishes only `files/*.jpg` (plus npm defaults); other formats need a new pattern.
- Images are not processed here: `vite-plugin-images.js` / `run-images.js` follow `config/images.json` (`public/artwork`).

## Validation

- `npm pack --dry-run -w @arr2019/images-wallpaper`
