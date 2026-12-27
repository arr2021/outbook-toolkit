# AGENTS.md

`outbook-block-detail`: disclosure block built on native `<details>`/`<summary>`.
Wrapper `BlockDetail(props)`. No README.

## API

- Properties/attributes: `title`, `isExpanded` (`is-expanded`, reflected), `icons`
  (array: `[collapsed, expanded]` SVG templates).
- Slot: `detail` (the only slot; direct HTML children need `slot="detail"`).
- Wrapper `content` is wrapped in `<div slot="detail">`.
- Event `block-detail-toggle` (bubbles, composed), detail `{ expanded, originalEvent }`; wrapper `eventFn`.
- CSS: `--outbook-block-detail--size`; colors come from `--link-color` and `--link-color--hover`.

## Gotchas

- The event follows the native `toggle` event, so it also fires when the initial state is open.
- `size`, `ariaControls`, `ariaLabel` and `lang` are declared and accepted, but `render()` does not use them.
- `title` is also a native host attribute; `title=""` on `<details>` suppresses its tooltip, so keep it.
