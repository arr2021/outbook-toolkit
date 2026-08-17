---
name: outbook-create-readme-component
description: Generate a README.md for a JS/web component (Lit, Haunted, or plain custom element) in the exact house style used across the @outbook/webcomponents-* packages — installation, "As a Lit Element" + "Direct HTML Usage" sections, a Properties table, an Events section, a Styling note, and a Custom Properties table. Use this whenever the user asks for a README, docs, or usage guide for one of their outbook web components (e.g. outbook-color-switch, outbook-countdown, outbook-player, outbook-type-hero, or any new outbook-* custom element), or pastes/uploads component source and asks to "document this" or "write the README." Trigger even if they don't say "outbook" explicitly, as long as the component looks like a Lit/Haunted custom element meant to ship as a standalone @outbook/webcomponents-* package.
---

# Outbook Component README Generator

Generates a `README.md` for a single web component package, matching the structure, tone, and level of detail already established by the `@outbook/webcomponents-color-switch` package. The goal is consistency across the whole `@outbook/webcomponents-*` family — someone who has read one of these READMEs should immediately know where to look in any other.

## Before writing anything

Read `assets/TEMPLATE.md`. It's the canonical skeleton — section order, heading levels, and table columns should match it exactly unless a section genuinely doesn't apply (see "Sections that can be omitted" below). Don't invent new top-level sections or reorder existing ones; consumers of these packages rely on being able to jump to "Events" or "Custom Properties" in the same place every time.

Then gather the facts the template needs directly from the component's source (don't ask the user to restate what's already in the code):

- **Package/tag name**: the custom element tag (e.g. `outbook-color-switch`) and, if the source exports a Lit-style factory function (e.g. `ColorSwitch(...)`), that function's name.
- **Public props/attributes**: every reactive property Lit/Haunted declares (`static properties`, `@property()`, or the Haunted equivalent). For each: the attribute name (kebab-case), the property name (camelCase), its type, its default value, and a one-line description inferred from how it's used in the component. If the attribute and property names differ only by casing convention, still list both columns — that's the pattern in the template.
- **Nested data shapes**: if a prop is an array/object of structured items (like `items` in the color-switch example), find where the component reads each field off those items and document that shape as its own sub-table, named after the prop (e.g. "### Items").
- **Custom events**: every `CustomEvent`/`dispatchEvent` call. Get the event name, when it fires, and the shape of `event.detail`.
- **Shadow DOM vs light DOM**: check whether `render()` uses `shadowRoot`/Lit's default shadow rendering, or `createRenderRoot() { return this; }` (light DOM). This determines which Styling paragraph to use.
- **CSS custom properties**: any `var(--outbook-...)` references inside the component's styles.
- **License**: default to Apache-2.0 (matches the rest of the outbook packages) unless the user says otherwise or a LICENSE file in the same repo says differently.

If the component source isn't in context yet (only a file path was mentioned), read it before drafting — don't guess at prop names or defaults.

## Filling the template

Work through `assets/TEMPLATE.md` top to bottom, replacing every `{{...}}` placeholder with real content pulled from the source. A few judgment calls the template can't make for you:

- **Usage examples must be realistic, not generic.** Pick 2-4 props for the Lit example and 2-3 attributes for the HTML example that actually demonstrate the component's purpose — mirror how the color-switch example picks `label`, `items`, `selectedValue`, and a `color-change` handler rather than dumping every prop into the snippet.
- **Property table row order** should read like a natural introduction to the component: identity/label props first, then the main data prop, then current-state props (like a `selected-value` or `current-time`), then configuration/behavioral props last.
- **One-line descriptions** should say what the prop _does_, not just restate its name — write them the way you'd explain the prop to a teammate seeing it for the first time.
- **The Direct HTML Usage script block** is only needed when a prop can't be expressed as a plain HTML attribute (arrays/objects). If every documented prop is a primitive (string/number/boolean), drop the `<script>` block entirely and let the attributes on the tag speak for themselves.

### Sections that can be omitted

Some components genuinely won't have every section — omit rather than leave a hollow placeholder:

- **No sub-item shape** (no array/object prop with its own fields) → skip the nested-shape sub-table entirely.
- **No custom events** → drop the whole "### Events" heading and body. Don't write "This component fires no events."
- **No CSS custom properties exposed** → drop the whole "### Custom Properties" heading and table.
- **Light-DOM component** → keep the "### Styling" heading, but replace the Shadow DOM paragraph with an accurate one-line description of how consumers should style it (exposed part names, light-DOM classes, etc.) instead of just deleting the section.

Every other section (title, description, Installation, both Usage subsections, Properties table, License) is always present — those are true for every package in the family regardless of what the component does.

## Output

Write the finished file as `README.md` (or `<package-dir>/README.md` if the user's project structure implies a specific package folder, e.g. their existing multi-package `outbook` monorepo layout). Use the `create_file` tool — this is a standalone deliverable meant to live in the repo, not something to paste inline in chat.

After writing it, do a quick self-check against the template: same section order, no leftover `{{placeholder}}` text, and every table column filled in (never leave a description cell empty — if you're genuinely unsure what a prop does, look again at how it's consumed in the render method rather than guessing).
