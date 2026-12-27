# @outbook/skill-create-readme-component

Agent skill that writes component READMEs in the house style. Instructions only, no generator script. Apache-2.0.

## Layout

- `_skill/SKILL.md`: rules; `_skill/assets/TEMPLATE.md`: README skeleton.
- `_bin/install.js`: copies `_skill/` to `.agents/skills/outbook-create-readme-component` via `@outbook/skill-installer`. Package-root files such as this one are not installed.
- `index.js`: empty `main` entry.

## Invariants and gotchas

- Edit `_skill/`, never the `.agents/skills/` copy; reinstall from the repo root with `npx @outbook/skill-create-readme-component --force` (also run by root `postinstall`).
- Keep section rules in `SKILL.md` consistent with `TEMPLATE.md`.
- A new top-level item in `_skill/` named `README.md` or `package.json` would be skipped by the installer.
- Publish only what `files` lists.

## Validation

- `npx oxfmt --check pkg/skills/create-readme-component && npx oxlint pkg/skills/create-readme-component`
- `npm pack --dry-run -w @outbook/skill-create-readme-component`
