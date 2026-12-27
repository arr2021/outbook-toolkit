---
name: local-check-package
description: Checks workspace packages under pkg/ before publishing or after adding or changing one - AGENTS.md, .npmignore, root registration, undeclared dependencies, broken exports, README and d.ts drift.
---

# Package Check Skill

## Steps

1. Run from the repo root and fix every reported line:
   ```bash
   node .agents/skills/local-check-package/check-packages.js
   ```
2. For each touched package, verify by hand what the script cannot:
   - README imports use the package's real name and scope, and every documented
     export, prop, attribute, event and CSS custom property exists.
   - README HTML examples work without undocumented JavaScript properties.
   - `.d.ts` matches the JavaScript public API.
   - `AGENTS.md` still describes the code.
   - SCSS `@use` of another package is declared if the SCSS is published.
3. Run `npx vitest run <package-dir>` if it has tests, then `npm run lint` and
   `npm run format:check`.
4. Before publishing, `npm pack --dry-run` in the package (no `AGENTS.md`, no
   missing entry points) and `npm run check-versions`.
