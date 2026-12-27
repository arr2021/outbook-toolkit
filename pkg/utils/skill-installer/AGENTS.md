# @outbook/skill-installer

Node CLI helper that copies a skill into a project. Entry: `index.js`.

## Exports

- `installSkill({ packageName, skillName, sourceRoot, targetRoot })`.

## Repository consumers

`_bin/install.js` in `pkg/skills/create-component` and `create-readme-component` (run by root `postinstall`).

## Invariants

- `--force`/`-f` and `--help`/`-h` come from `process.argv`; it calls `process.exit` on help or error.
- `--force` deletes `targetRoot` recursively before copying.
- Copies from `_skill/` if present; skips top-level README, `package.json`, lockfiles, `bin`, `_bin`, `_skill`.
