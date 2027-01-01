# AGENTS.md

`outbook-badge-file-extension`: fixed-width file extension badge. Wrapper `BadgeFileExtension(props)`.

## Composition

- Renders `BadgeDefault` from `@outbook/webcomponents-badge-default` inside its shadow root.
- The inner badge gets class `badge-file-extension` (sets its width) and is never live.
- It passes `status: 'default'`, which `badge-default` resolves to `neutral`.
- Badge markup and base styles belong to `badge-default`.

## API

- Element property: `text`.
- Wrapper: `text`, `extraClasses` (host `class`).
- CSS: `--outbook-badge-file-extension--border-color`, `--outbook-badge-file-extension--text-color`;
  they win over `--outbook--neutral-color`. The host maps them onto the private
  `--_badge-*` hooks of `badge-default`.
- No events, slots or `.d.ts`. The element class is not exported.

No tests.
