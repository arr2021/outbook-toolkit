# Outbook Design System

A design system built with [FigCraft](outbook-ds.figcraft), with light and dark themes and accessibility based on WCAG 2.2. Components are added one at a time.

## Contents

| Path | What it is |
| --- | --- |
| `outbook-ds.figcraft` | Design file: variables, components and examples |
| `tokens/build-tokens.js` | Generates the variables from Tailwind CSS `theme.css` and checks contrast |
| `tokens/variables.json` | Generated variables (do not edit by hand) |
| `assets/icons/` | Icons as SVG |

## Foundations

### Color

- **Primitives:** the Tailwind CSS palettes (generated from v4.3.5), converted to sRGB, named `palette/shade` (for example `blue/600`), plus `white` and `black`. Custom palettes will follow the same `name/50…950` format.
- **Semantic tokens** (collection `Color`, modes `Light` and `Dark`): components use these, never primitives. Blue is the focus color, slate the neutral, red the error color. `status/*` colors the icon and text of notifications (sky, green, red, amber).

| Token | Light | Dark |
| --- | --- | --- |
| `bg/surface` | white | slate/900 |
| `bg/field` | white | slate/950 |
| `bg/field-disabled` | slate/100 | slate/800 |
| `bg/action-hover` | slate/100 | slate/800 |
| `text/primary` | slate/900 | slate/50 |
| `text/secondary` | slate/600 | slate/300 |
| `text/placeholder` | slate/500 | slate/400 |
| `text/disabled` | slate/400 | slate/500 |
| `text/error` | red/700 | red/400 |
| `icon/default` | slate/600 | slate/300 |
| `icon/disabled` | slate/400 | slate/500 |
| `status/info` | sky/900 | sky/200 |
| `status/success` | green/900 | green/200 |
| `status/error` | red/900 | red/200 |
| `status/warning` | amber/900 | amber/200 |
| `text/badge-neutral` | slate/700 | slate/200 |
| `border/badge-neutral` | slate/600 | slate/300 |
| `text/badge-primary` | blue/700 | blue/200 |
| `border/badge-primary` | blue/600 | blue/300 |
| `text/badge-success` | green/700 | green/200 |
| `border/badge-success` | green/600 | green/300 |
| `text/badge-warning` | amber/700 | amber/200 |
| `border/badge-warning` | amber/600 | amber/300 |
| `text/badge-error` | red/700 | red/200 |
| `border/badge-error` | red/600 | red/300 |
| `border/field` | slate/500 | slate/500 |
| `border/field-hover` | slate/700 | slate/300 |
| `border/disabled` | slate/300 | slate/700 |
| `border/focus` | blue/600 | blue/400 |
| `border/error` | red/700 | red/400 |
| `border/bottom` | slate/800 | slate/300 |
| `border/bottom-hover` | slate/950 | slate/100 |
| `border/bottom-focus` | blue/900 | blue/200 |
| `border/bottom-error` | red/900 | red/200 |
| `border/bottom-disabled` | slate/400 | slate/600 |

### Scale

Collection `Scale`: `space/1`–`space/4` (4, 8, 12, 16), `radius/sm` (4), `radius/md` (8), `size/dot` (8), `size/field` (44), `size/action` (32), `size/icon` (20), `size/icon-md` (24), `size/icon-lg` (32).

### Typography

Inter. Labels: 14/20 SemiBold. Field value: 16/24 Regular. Notification (also the helper and error text of fields): 20/32 (Medium) and 16/24 (Small) Regular. Badge: 12/18 Regular.

### Icons

[Google Material Symbols](https://fonts.google.com/icons), Outlined style (Apache License 2.0): `visibility`, `visibility_off`, `person`, `mail`, `lock`, `error`, `info`, `check`, `warning`.

## Components

### `form-input-text`

Text and password input.

| Property | Values |
| --- | --- |
| `Type` | Text, Password |
| `State` | Default, Hover, Focus, Error, Error focus, Disabled |
| `Content` | Placeholder, Filled |
| `Label`, `Placeholder`, `Value`, `Password value` | Text |
| `Show supporting text` | Boolean (helper text; error messages are always shown) |
| `Show leading icon` | Boolean |
| `Icon` | Leading icon swap |

Helper text and error messages are a nested `notification-alert` (`Size=Small`; `Type=Info` for helper text, `Type=Error` in the error states). The instance is exposed: edit its `Text` property to change the message.

Shape: top corners `radius/md`, square bottom corners, 1px border with a stronger bottom edge. Focus adds a 2px outer outline. The bottom edge is drawn in FigCraft as an inner shadow; in code it is `border-bottom-color`.

### `PasswordToggle`

32×32 show/hide button used inside password fields. Properties: `Password` (Hidden, Shown) and `State` (Default, Hover, Focus, Disabled). To show a revealed password in a mockup, set `Password` to `Shown` and type the text in `Password value`.

### `notification-alert`

Inline message with a type icon and text, without background or border.

| Property | Values |
| --- | --- |
| `Type` | Info, Success, Error, Warning |
| `Size` | Medium (32px icon, 20/32 text), Small (24px icon, 16/24 text) |
| `Text` | Text |

Icon and text share the `status/*` color of the type, with a `space/2` gap. The default width is 320; text wraps and the block grows, with the icon aligned to the first line.

In code:

- Give the icon an accessible name with the type (for example "Error"), so it reaches screen readers.
- Announce without moving focus: `role="status"` for info and success, `role="alert"` only for error and warning.
- The live region must be in the page before the message is inserted into it.
- Static text, such as field helper text, has no live role.

### `badge-default`

Small outlined label for a status or category. It is not interactive.

| Property | Values |
| --- | --- |
| `Status` | Neutral, Primary, Success, Warning, Error |
| `Text` | Text |
| `Live` | Boolean (dot before the text) |

12/18 text, `space/1` side padding, `radius/sm`, 1px border. Height 20, growing with the text.

In code:

- `Status=Error` is `status="danger"` in the current web component, until it is renamed.
- The text names the status; color is never the only signal.
- The live dot is decorative (`aria-hidden`); say "Live" in the text.
- Stop the dot animation under `prefers-reduced-motion`, and do not run it for more than 5 seconds without a way to pause it (WCAG 2.2.2).
- Use `min-height`, not `height`.

## Accessibility (WCAG 2.2)

- Text contrast ≥ 4.5:1 and borders and icons ≥ 3:1 in both modes. Disabled elements are exempt.
- Labels are always visible; placeholders never carry essential information.
- Focus is a 2px outline. Errors combine icon, message and color.
- Field height is 44px and the password button 32×32 (minimum 24×24).

In code, for form fields:

- Connect helper and error text with `aria-describedby`; set `aria-invalid` on errors.
- Hide the leading icon from assistive technology.
- Set `autocomplete` on personal data fields, including `current-password` or `new-password`.
- Allow pasting and password managers.
- The toggle is a focusable button after the field, named "Show password", with `aria-pressed`.
- The field must grow at 200% text zoom and reflow down to 320px.

Keyboard behavior and zoom can only be verified in an implementation.

## Regenerating tokens

```bash
node tokens/build-tokens.js path/to/node_modules/tailwindcss/theme.css
```

Then import `tokens/variables.json` into the design file (`variable.import`).
