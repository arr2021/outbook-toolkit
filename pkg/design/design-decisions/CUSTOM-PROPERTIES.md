# Common custom properties

Theming contract of the components certified by the design system
(`design-system/`). Source: `_custom-properties.scss` and `_outline.scss`.

## Rules

- Common: `--outbook--<name>` (double hyphen, no component).
- Component specific: `--outbook-<component>--<name>`, only for parts no other
  component has (e.g. switch track). It wins over the common one.
- Do not declare a `--outbook--*` property inside a component: it would block the
  value set by the page. Read it with a fallback.
- Every value accepts `light-dark()`. Defaults keep WCAG contrast; overrides are
  the consumer's responsibility.

## Properties

| Property                                   | Default (light / dark)       | Applies to                                             |
| ------------------------------------------ | ---------------------------- | ------------------------------------------------------ |
| `--outbook--focus-color`                   | blue-700 / blue-200          | Focus outline                                          |
| `--outbook--focus-width`                   | `2px`                        | Focus outline                                          |
| `--outbook--focus-offset`                  | `2px`                        | Focus outline; negated (plus width) for inner outlines |
| `--outbook--disabled-opacity`              | `0.4`                        | Disabled controls                                      |
| `--outbook--text-color`                    | `currentColor`               | Labels                                                 |
| `--outbook--control-background-color`      | neutral shades per component | Unchecked option or checkbox                           |
| `--outbook--control-text-color`            | neutral-900 / white          | Text and icon on that background                       |
| `--outbook--checked-background-color`      | neutral shades per component | Checked option or checkbox                             |
| `--outbook--checked-text-color`            | white / black                | Text and icon on that background                       |
| `--outbook--field-text-color`              | gray-700 / white             | Field value and icons                                  |
| `--outbook--field-background-color`        | gray-100 / gray-600          | Field and listbox                                      |
| `--outbook--field-border-color`            | gray-500 / gray-400          | Field bottom border and listbox border                 |
| `--outbook--hover-background-color`        | blue-200 / blue-800          | Listbox option hover                                   |
| `--outbook--action-hover-background-color` | slate-100 / slate-800        | Icon button hover                                      |
| `--outbook--button-background-color`       | neutral-100 / neutral-800    | Button                                                 |
| `--outbook--button-text-color`             | neutral-950 / neutral-50     | Text and icon on that background                       |
| `--outbook--button-hover-background-color` | neutral-300 / neutral-600    | Button hover                                           |
| `--outbook--neutral-color`                 | neutral shades per component | Neutral badge, untyped notification                    |
| `--outbook--primary-color`                 | blue                         | Primary badge                                          |
| `--outbook--info-color`                    | sky-900 / sky-200            | Info notification                                      |
| `--outbook--success-color`                 | green                        | Success badge and notification                         |
| `--outbook--warning-color`                 | amber                        | Warning badge and notification                         |
| `--outbook--error-color`                   | red                          | Danger badge, error notification, invalid field        |

Badges use one status color for text and border. An invalid field keeps its
red-100 background and ignores the other `field-*` properties for text and border.

## Per component

Use these rows in each README (`## Custom Properties`).

| Component              | Common properties (`--outbook--…`)                                                                                   | Own properties                                                                                                       |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `form-input-text`      | `focus-*`, `disabled-opacity`, `text-color`, `field-*`, `action-hover-background-color`, `error-color`, `info-color` | none                                                                                                                 |
| `form-combobox-select` | `focus-*`, `disabled-opacity`, `text-color`, `field-*`, `hover-background-color`, `error-color`, `info-color`        | none                                                                                                                 |
| `form-input-switch`    | `focus-*`, `disabled-opacity`, `text-color`                                                                          | `--outbook-form-input-switch--` + `background-color`, `track-border-color`, `indicator-color`, each also with `--on` |
| `badge-default`        | `neutral-color`, `primary-color`, `success-color`, `warning-color`, `error-color`                                    | none                                                                                                                 |
| `form-group-radio`     | `focus-*`, `disabled-opacity`, `control-*`, `checked-*`                                                              | none                                                                                                                 |
| `button-default`       | `focus-*`, `disabled-opacity`, `button-*`                                                                            | none                                                                                                                 |
| `button-action`        | `focus-*`, `disabled-opacity`, `button-*`                                                                            | none                                                                                                                 |
| `page-block`           | `text-color`, `focus-*` (link)                                                                                       | `--outbook-page-block--` + `padding`, `background-color`, `border-color`, `accent-{background,text,border}-color`    |
| `type-link`            | `focus-*`, `disabled-opacity`                                                                                        | see its README                                                                                                       |
| `player`               | `focus-*`, `disabled-opacity`                                                                                        | see its README                                                                                                       |
| `notification-alert`   | `neutral-color`, `info-color`, `success-color`, `warning-color`, `error-color`                                       | none                                                                                                                 |

The form fields get `info-color` and `error-color` through the nested
`notification-alert`.

Other components only share `focus-color`, `focus-width` and `focus-offset`
(through the `outline` mixins).

### README template

```markdown
## Custom Properties

Common to the Outbook components. Can be used with the CSS `light-dark` function.

| Custom Property          | Description                 |
| ------------------------ | --------------------------- |
| `--outbook--focus-color` | Color of the focus outline. |
```

## In SCSS

```scss
@use '@outbook/design-decisions/custom-properties' as props;
@use '@outbook/design-decisions/outline';

.label {
  color: props.get(text-color, currentColor);
}
.control:focus-visible {
  @include outline.outside();
}
// Own property first, common one as fallback
.item:focus-visible {
  @include outline.inside(var(--outbook-x--focus-color, outline.color()));
}
```

`props.get` fails on unknown names: add new ones to `$-names` and to this file.

## Removed (breaking)

| Removed                                                                                  | Use                                                                                            |
| ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `--outbook-form-group-radio--item-background-color`                                      | `--outbook--control-background-color`                                                          |
| `--outbook-form-group-radio--item-background-color--checked`                             | `--outbook--checked-background-color`                                                          |
| `--outbook-button-default--text-color`, `--background-color`, `--background-color-hover` | `--outbook--button-text-color`, `--button-background-color`, `--button-hover-background-color` |
| `--outbook-button-action-accent-<shade>`                                                 | `--outbook--button-text-color`, `--button-background-color`, `--button-hover-background-color` |
| `--outbook-outline--color`                                                               | `--outbook--focus-color`                                                                       |
| `--outbook-form-input-switch--outline-color`                                             | `--outbook--focus-color`                                                                       |
| `--outbook-badge-default--text-color`, `--border-color`                                  | `--outbook--neutral-color`                                                                     |
| `--outbook-page-block--color-accent-<shade>`                                             | `--outbook-page-block--accent-{background,text,border}-color`                                  |
| `--outbook-badge-default--status-<status>--*`                                            | `--outbook--<status>-color` (`danger` → `error`)                                               |
