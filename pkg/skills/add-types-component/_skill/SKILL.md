---
name: outbook-add-types-component
description: Adds TypeScript compatibility to an existing web component under pkg/web-components/<component-name> by creating a .d.ts declaration file and wiring it in package.json.
---

# Web Component Types Skill

Adds hand-written TypeScript declarations to `pkg/web-components/<component-name>`. Source stays ESM JavaScript; no TS conversion.

## Input Parameters

- `component-name`: Optional kebab-case component name (e.g. `button-action`).

## Execution Steps

1. If no `<component-name>` was given, ask for it.
2. Read `pkg/web-components/<component-name>/<component-name>.js`. Collect:
   - Custom element tag (`outbook-*`) and class name.
   - `static properties` + constructor defaults (infer types; `null` default → `T | null`).
   - Public methods (e.g. `focus()`), `render()`.
   - Dispatched `CustomEvent` names and `detail` shapes.
   - Wrapper function (`export function X(props)`) and its destructured props, including defaults.
   - Other named exports (constants, helpers).
3. Use `pkg/web-components/button-default/button-default.d.ts` as the reference style.
4. Create `<component-name>.d.ts` beside the source:
   - `import { LitElement, TemplateResult } from 'lit';`
   - Union types for enumerated string props (e.g. sizes, roles).
   - `<Name>Props` interface: all wrapper props optional unless required by the code; include `isDisabled`, `extraClasses`, `testId`, `id`, `eventFn` when the wrapper accepts them.
   - Event detail interface + `<Name>InteractionEvent = CustomEvent<Detail>`; type `eventFn` with it.
   - `export class Component<Name> extends LitElement` declaring each property, public methods, and `render(): TemplateResult`.
   - `export function <Name>(props: <Name>Props): TemplateResult;`
   - Global augmentation:
     ```ts
     declare global {
       interface HTMLElementTagNameMap {
         'outbook-<component-name>': Component<Name>;
       }
     }
     ```
   - Declare any other public exports. Do not declare internals (`_`-prefixed members, `static styles`).
5. Ensure the element class is `export`ed in the `.js` file (add `export` to `class Component<Name>` if missing). Change nothing else in the source.
6. Update `package.json`:
   - Add `"types": "<component-name>.d.ts"` after `main`.
   - Add `"types": "./<component-name>.d.ts"` as first key of `exports["."]`.
   - Keep existing keys (e.g. subpath exports) intact; add `types` to each subpath that has its own `.d.ts`.
7. Verify `.npmignore` does not exclude `*.d.ts`. `files` in `package.json`, if present, must include the `.d.ts`.
8. Validate: `npx oxfmt <component-name>.d.ts` (or `npm run format:check`) and, if `tsc` is available, `npx tsc --noEmit --skipLibCheck <file>.d.ts`.

## Rules

- Never hand-edit `*.style.js`.
- Do not overwrite an existing `.d.ts`; update it only if the user asks.
- Single quotes, no trailing commas, printWidth 80.
- Only edit the target package.
- Output: only unfinished items; otherwise `TASK COMPLETE`.
