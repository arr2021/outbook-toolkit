# @outbook/skill-create-component

Agent skill that scaffolds `pkg/web-components/<name>/`. Apache-2.0.

## Layout

- `_skill/`: installed content (`SKILL.md`, `create-component.js`, `templates/`).
- `_bin/install.js`: copies `_skill/` to `.agents/skills/outbook-create-component` via `@outbook/skill-installer`. Package-root files such as this one are not installed.

## Invariants and gotchas

- Edit `_skill/`, never the `.agents/skills/` copy; reinstall from the repo root with `npx @outbook/skill-create-component --force` (also run by root `postinstall`).
- The script resolves the repo root as `../../..` from its own folder: run the installed copy, not `_skill/create-component.js` (it would write under `pkg/`).
- It overwrites existing files without asking.
- A template is generated only if listed in `fileMap`; `component.style.js.template` is not listed.
- Placeholders: `{{COMPONENT_NAME}}`, `{{COMPONENT_NAME_PASCAL}}`, `{{COMPONENT_CLASS}}`.
- The script runs `oxfmt` on the output, since line wrapping depends on the name length.
- Keep `SKILL.md` and `README.md` file lists aligned with `fileMap`.

## Validation

- `npx oxfmt --check pkg/skills/create-component && npx oxlint pkg/skills/create-component` (does not check templates)
- `npm pack --dry-run -w @outbook/skill-create-component`
- Template changes: generate in a disposable copy of the repo, then lint, format-check and build the result.
