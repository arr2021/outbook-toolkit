# AGENTS.md

`outbook-type-title`: two-line title (primary plus secondary text or date). Wrapper `TypeTitle(props)`.

## API

- Properties: `primary`, `secondary`, `date`. Wrapper also takes `extraClasses`.
- Parts: `primary-text`, `secondary-text`.
- CSS: `--outbook-type-title--text-primary-color`, `--outbook-type-title--text-secondary-color`.

## Behavior

- `date` takes precedence: `secondary` is not rendered when `date` is set.
- `date` renders in `<time datetime>` using the browser locale (`dateStyle: 'medium'`), not `lang`.
  Unparseable values are shown as given.
- Date-only ISO strings are formatted in UTC so the calendar day never shifts.
- Each line is clamped to one line.
- No heading semantics; no events or slots. No `.d.ts`; the element class is not exported.

Test: `npx vitest run pkg/web-components/type-title`.
