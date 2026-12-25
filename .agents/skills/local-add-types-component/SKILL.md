---
name: outbook-add-types-component
description: Adds hand-written TypeScript declarations to an existing publishable JavaScript package under pkg/, including web components, utilities, hooks, design packages, and other package entry points.
---

# Package Type Declarations Skill

Adds hand-written TypeScript declarations to a publishable JavaScript package
under `pkg/`. Source stays ESM JavaScript; no TS conversion.

## Input Parameters

- `package`: Optional package path (for example `pkg/utils/a11y`), npm package
  name (for example `@outbook/a11y`), or package directory name (for example
  `button-action`).

## Execution Steps

1. If no package was given, ask for its path or package name.
2. Resolve the package to a directory containing `package.json`. Search
   package roots under `pkg/`, not only `pkg/web-components/`. If more than one
   package matches a directory or package name, ask which path to use.
3. Read the package `package.json` and identify all public JavaScript entry
   points from `main`, `module`, and `exports`. Treat string and conditional
   `exports` entries as public entry points. Handle explicit subpaths and
   wildcard subpaths according to their existing JavaScript targets.
4. Read each corresponding JavaScript source and collect the complete public
   API:
   - Named and default function exports, parameters, returns, and overloads
     where runtime behavior requires them.
   - Exported classes, public methods, fields, static members, and inheritance.
   - Exported constants and values with narrow literal or union types when the
     source establishes them.
   - Generic relationships between inputs and outputs.
   - Dispatched `CustomEvent` names and detail shapes.
   - Imported public types already declared by dependencies.
5. Infer types from runtime use and documented behavior. Prefer precise types,
   but use `unknown` rather than `any` when a value is genuinely unconstrained.
   Represent nullable defaults and explicitly optional parameters accurately.
   Declare only the package's public API; omit private or `_`-prefixed internals.
6. For web-component entry points that contain a custom element registration,
   additionally collect:
   - Custom element tag and class name.
   - `static properties` and constructor defaults.
   - Public methods and `render()` return type.
   - Wrapper function props and defaults.
7. Create declarations beside the matching JavaScript entry points. A main entry
   normally uses the entry-point basename, replacing `.js` with `.d.ts`.
   Preserve existing declaration naming for subpath exports. Never create a
   declaration for generated style modules, stories, tests, internal helpers, or
   other entry points that are not publicly exported.
8. For a web component, use `pkg/web-components/button-default/button-default.d.ts`
   as the reference style:
   - Import `LitElement` and `TemplateResult` from `lit` only when needed.
   - Export union types for enumerated string properties.
   - Export a props interface for wrapper functions; properties are optional
     unless runtime behavior requires them.
   - Export event detail interfaces and `CustomEvent<Detail>` aliases.
   - Declare the exported element class, its public properties, methods, and
     `render(): TemplateResult`.
   - Declare the wrapper function's return as `TemplateResult`.
   - Add `HTMLElementTagNameMap` augmentation for the registered tag.
   - Only when the element class is not already exported, add `export` to that
     class declaration in the JavaScript source. Change nothing else in the
     source.
9. For non-component packages, declare only the exports that JavaScript actually
   provides. Do not add Lit, DOM custom-element, wrapper, event, or component
   declarations without evidence in the source.
10. For each public export, make its declaration export shape match the
    JavaScript module. Preserve default exports and named exports.
11. Update `package.json`:
    - Add or update top-level `"types"` for the main JavaScript entry, placing it
      after `main` or `module`.
    - Add `"types"` as the first key of each object-form export condition,
      pointing to the matching declaration.
    - Preserve all existing export keys and subpaths. Add `types` to every public
      JavaScript subpath that has a declaration.
    - Do not convert string exports unless the package needs a sibling `types`
      condition; if conversion is required, preserve the existing `import`,
      `default`, and runtime targets exactly.
    - Do not add a top-level `types` entry when the package has only subpath
      exports and no main entry.
12. Verify declaration publication:
    - `.npmignore` must not exclude the generated `.d.ts` files.
    - `files`, when present, must include every declaration or a directory/glob
      that contains it.
13. Validate the target package only:
    - Format changed declarations with
      `npx oxfmt <package-path>/**/*.d.ts`.
    - If `tsc` is available, run
      `npx tsc --noEmit --skipLibCheck --moduleResolution bundler --module esnext <declaration-files>`.
    - For declarations that cannot be checked standalone because of package
      exports or peer types, verify them with the repository's package-level
      consumer context instead of weakening the declaration.

## Rules

- Support packages anywhere under `pkg/`; do not assume `pkg/web-components`.
- Never hand-edit `*.style.js`.
- Do not overwrite an existing `.d.ts`; update it only if the user asks.
- Single quotes, no trailing commas, printWidth 80.
- Only edit the target package and its directly required package metadata.
- Use existing package declarations as references for style and resolution.
- Do not declare internals or types that are not part of the runtime public API.
- Output: only unfinished items; otherwise `TASK COMPLETE`.
