# AGENTS.md

`outbook-view-page`: haunted light-DOM host for a page view. Wrapper `ViewPage(props)`, alias `BaseView`.
Published as `@arr2019/webcomponents-view-page` (private registry). No styles or `.d.ts`.

## Contract

- All input arrives in the `.props` property: `View`, `params`, `literals`, `renderViewElement`,
  `extraClasses`. Use the wrapper; the element throws without `props`.
- `View(params, { literals, setIsLoaded })` is called as a plain function inside the component's render,
  so its haunted hooks belong to this element. Keep hook order stable.
- After the first `setIsLoaded(true)`, waits 100 ms and focuses
  `[role="heading"][tabindex="-1"]` inside `renderViewElement`.

## Gotchas

- Focus happens once per element instance. If Lit reuses the element for another view,
  focus is not repeated and hooks carry over.
- `observedAttributes` is empty; `useShadowDOM: false`, so global styles apply.

No tests.
