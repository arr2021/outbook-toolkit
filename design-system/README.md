# Outbook Design System

A design system built with [FigCraft](outbook-ds.figcraft), with light and dark themes and accessibility based on WCAG 2.2. Components are added one at a time.

## Contents

| Path                     | What it is                                                                 |
| ------------------------ | -------------------------------------------------------------------------- |
| `outbook-ds.figcraft`    | Design file: variables, components and examples                            |
| `tokens/build-tokens.js` | Generates the variables (Tailwind CSS and brand palettes), checks contrast |
| `tokens/variables.json`  | Generated variables (do not edit by hand)                                  |
| `assets/flags/`          | Square flag crops of `src/flags`, as SVG                                   |
| `assets/icons/`          | Icons as SVG                                                               |

## Pages

| Page                             | Contents                                                      |
| -------------------------------- | ------------------------------------------------------------- |
| `Icons`                          | `icon/*`, `flag/*`                                            |
| `Colors`                         | Swatches of the primitives: name, hex and OKLCH               |
| `form-input-text` (opening page) | `form-input-text`, `PasswordToggle`, examples                 |
| `form-combobox-select`           | `form-combobox-select`, `listbox`, `listbox-option`, examples |
| `notification-alert`             | `notification-alert`, examples                                |
| `badge-default`                  | `badge-default`, examples                                     |
| `form-input-switch`              | `form-input-switch`, examples                                 |
| `form-group-radio`               | `form-group-radio`, `form-input-radio`, examples              |
| `button-default`                 | `button-default`, examples                                    |
| `page-block`                     | `page-block`, examples (also over images)                     |

## Foundations

The CSS properties that theme the components in code are listed in [CUSTOM-PROPERTIES.md](../pkg/design/design-decisions/CUSTOM-PROPERTIES.md).

### Color

- **Primitives:** the Tailwind CSS palettes (generated from v4.3.5), converted to sRGB, named `palette/shade` (for example `blue/600`), plus `white` and `black`. The brand palettes `caribe`, `conifer`, `indico` and `malva` come from the hex values of [`@outbook/colorful`](../pkg/design/colorful/) and use the same `name/50…950` format. The `Colors` page shows every primitive; it is not generated, so update it when a palette changes.
- **Semantic tokens** (collection `Color`, modes `Light` and `Dark`): components use these, never primitives. Blue is the focus color, slate the neutral, red the error color. `status/*` colors the icon and text of notifications (sky, green, red, amber).

| Token                    | Light           | Dark            |
| ------------------------ | --------------- | --------------- |
| `bg/surface`             | white           | slate/900       |
| `bg/field`               | gray/100        | gray/600        |
| `bg/field-error`         | red/100         | red/100         |
| `bg/option-hover`        | blue/200        | blue/800        |
| `bg/field-disabled`      | slate/100       | slate/800       |
| `bg/action-hover`        | slate/100       | slate/800       |
| `bg/switch-off`          | neutral/300     | neutral/300     |
| `bg/switch-on`           | neutral/100     | neutral/300     |
| `bg/switch-thumb-off`    | neutral/700     | neutral/700     |
| `bg/switch-thumb-on`     | neutral/900     | neutral/900     |
| `text/primary`           | slate/900       | slate/50        |
| `text/secondary`         | slate/600       | slate/300       |
| `text/placeholder`       | gray/600        | gray/300        |
| `text/field`             | gray/700        | white           |
| `text/field-error`       | red/800         | red/800         |
| `text/disabled`          | slate/400       | slate/500       |
| `text/error`             | red/700         | red/400         |
| `icon/default`           | slate/600       | slate/300       |
| `icon/disabled`          | slate/400       | slate/500       |
| `status/info`            | sky/900         | sky/200         |
| `status/success`         | green/900       | green/200       |
| `status/error`           | red/900         | red/200         |
| `status/warning`         | amber/900       | amber/200       |
| `text/badge-neutral`     | neutral/700     | neutral/200     |
| `border/badge-neutral`   | neutral/600     | neutral/300     |
| `text/badge-primary`     | blue/700        | blue/200        |
| `border/badge-primary`   | blue/600        | blue/300        |
| `text/badge-success`     | green/700       | green/200       |
| `border/badge-success`   | green/600       | green/300       |
| `text/badge-warning`     | amber/700       | amber/200       |
| `border/badge-warning`   | amber/600       | amber/300       |
| `text/badge-error`       | red/700         | red/200         |
| `border/badge-error`     | red/600         | red/300         |
| `border/switch-off`      | neutral/600     | neutral/200     |
| `border/switch-on`       | neutral/600     | neutral/200     |
| `border/field`           | slate/500       | slate/500       |
| `border/field-hover`     | slate/700       | slate/300       |
| `border/disabled`        | slate/300       | slate/700       |
| `border/focus`           | blue/700        | blue/200        |
| `border/error`           | red/700         | red/400         |
| `border/bottom`          | gray/500        | gray/400        |
| `border/bottom-hover`    | slate/950       | slate/100       |
| `border/bottom-focus`    | blue/900        | blue/200        |
| `border/bottom-error`    | red/500         | red/400         |
| `border/bottom-disabled` | slate/400       | slate/600       |
| `icon/switch`            | white           | white           |
| `bg/radio`               | neutral/200     | neutral/600     |
| `bg/radio-checked`       | neutral/700     | neutral/300     |
| `bg/swatch`              | blue/500        | blue/500        |
| `bg/swatch-alt`          | purple/500      | purple/500      |
| `text/radio`             | neutral/900     | white           |
| `text/radio-checked`     | white           | black           |
| `border/focus-inverse`   | blue/200        | blue/700        |
| `icon/swatch`            | white           | white           |
| `bg/button`              | neutral/100     | neutral/800     |
| `bg/button-hover`        | neutral/300     | neutral/600     |
| `text/button`            | neutral/950     | neutral/50      |
| `bg/card`                | white 60%       | black 60%       |
| `bg/card-tint-start`     | neutral/200 70% | neutral/900 70% |
| `bg/card-tint-middle`    | neutral/200 45% | neutral/900 45% |
| `bg/card-tint-end`       | neutral/200 20% | neutral/900 20% |
| `border/card`            | neutral/200     | neutral/700     |
| `border/card-accent`     | neutral/300     | neutral/700     |
| `text/card`              | neutral/900     | neutral/50      |

### Scale

Collection `Scale`: `space/1`–`space/4` (4, 8, 12, 16), `space/6` (24), `radius/button` (6), `space/switch-inset` (2), `radius/sm` (4), `radius/md` (8), `radius/full` (999), `radius/card` (12), `size/dot` (8), `size/field` (59), `size/field-compact` (40), `size/action` (32), `size/icon` (20), `size/icon-md` (24), `size/icon-lg` (32). Switch dimensions are named by part and size: `size/switch-track-{s,m,l}-{width,height}`, `size/switch-thumb-{s,m,l}`, and `size/switch-icon-{s,m}`; the L icon uses `size/icon`. Radio dimensions are named by part and size, `size/radio-{padding-x,padding-y,text,line,icon,swatch,swatch-box}-{xs,s,m,l}`, plus `radius/radio` (6).

### Typography

Inter. Labels: 14/20 SemiBold. Field value: 16/24 Regular. `form-input-text` default size uses 20/30 Regular labels and 20/28 values. Notification (also the helper and error text of fields): 20/32 (Medium) and 16/24 (Small) Regular. Badge: 12/18 Regular.

### Icons

[Google Material Symbols](https://fonts.google.com/icons), Outlined style (Apache License 2.0): `visibility`, `visibility_off`, `person`, `mail`, `lock`, `error`, `info`, `check`, `close`, `warning`, `expand_more`, `brightness_auto`, `light_mode`, `dark_mode`, `news`.

## Components

### `form-input-text`

Text and password input. The look follows the web component.

| Property                                          | Values                                                                                                     |
| ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `Type`                                            | Text, Password                                                                                             |
| `Size`                                            | Default (59px field), Compact (40px field, to sit next to `button-action` or the compact `button-default`) |
| `State`                                           | Default, Hover, Focus, Error, Error focus, Disabled                                                        |
| `Content`                                         | Placeholder, Filled                                                                                        |
| `Label`, `Placeholder`, `Value`, `Password value` | Text                                                                                                       |
| `Show supporting text`                            | Boolean (helper text; error messages are always shown)                                                     |
| `Show leading icon`                               | Boolean                                                                                                    |
| `Icon`                                            | Leading icon swap                                                                                          |

Helper text and error messages are a nested `notification-alert` (`Size=Small`; `Type=Info` for helper text, `Type=Error` in the error states). The instance is exposed: edit its `Text` property to change the message.

Shape: filled field, top corners `radius/sm`, square bottom corners, only a 1px bottom border. Focus adds a 2px outline with a 2px offset. Error tints the field and its content red. Disabled is the whole component at 40% opacity. Hover looks like Default. In FigCraft the bottom border is an inner shadow and the focus ring is two spread shadows (the field clips content).

| Size    | Label | Value | Lead icon | Toggle icon | Side padding                          |
| ------- | ----- | ----- | --------- | ----------- | ------------------------------------- |
| Default | 20/30 | 20/28 | 20        | 32          | 16                                    |
| Compact | 16/24 | 16/24 | 18        | 24          | 12 before an icon, 8 after the toggle |

In code: `size="compact"`.

The bottom border is the only field boundary, so it keeps at least 3:1 against the page (WCAG 1.4.11).

### `form-combobox-select`

Select-only combobox. The look follows the web component.

| Property                        | Values                                                               |
| ------------------------------- | -------------------------------------------------------------------- |
| `Size`                          | Default (59px field, 54px options), Compact (40px field and options) |
| `State`                         | Default, Focus, Open, Error, Error focus, Disabled                   |
| `Content`                       | Placeholder, Filled                                                  |
| `Label`, `Placeholder`, `Value` | Text                                                                 |
| `Show supporting text`          | Boolean                                                              |

Same labels, field shape, colors and supporting text as `form-input-text`. The chevron is `icon/expand_more` (24, compact 20), 8px from the right.

The dropdown is a nested `listbox` with absolute position, 4px below the field, so it overlaps the supporting text and does not change the component height. It is visible only in `State=Open`, which keeps the focus ring. Leave room under an open instance.

In code: `size="compact"`; a `combobox` with a `listbox` popup, keyboard operable; options have `role="option"` and `aria-selected`.

### `listbox`

Popup with five `listbox-option` instances. Property: `Size` (Default, Compact). In code it scrolls after 304px.

### `listbox-option`

| Property   | Values                                                     |
| ---------- | ---------------------------------------------------------- |
| `Size`     | Default (54px), Compact (40px)                             |
| `State`    | Default, Hover, Active (keyboard position: 2px inner ring) |
| `Selected` | False, True (check icon)                                   |
| `Text`     | Text                                                       |

### `PasswordToggle`

32×32 show/hide button used inside password fields. Properties: `Password` (Hidden, Shown) and `State` (Default, Hover, Focus, Disabled). To show a revealed password in a mockup, set `Password` to `Shown` and type the text in `Password value`.

### `notification-alert`

Inline message with a type icon and text, without background or border.

| Property | Values                                                        |
| -------- | ------------------------------------------------------------- |
| `Type`   | Info, Success, Error, Warning                                 |
| `Size`   | Medium (32px icon, 20/32 text), Small (24px icon, 16/24 text) |
| `Text`   | Text                                                          |

Icon and text share the `status/*` color of the type, with a `space/2` gap. The default width is 320; text wraps and the block grows, with the icon aligned to the first line.

In code:

- Give the icon an accessible name with the type (for example "Error"), so it reaches screen readers.
- Announce without moving focus: `role="status"` for info and success, `role="alert"` only for error and warning.
- The live region must be in the page before the message is inserted into it.
- Static text, such as field helper text, has no live role.

### `badge-default`

Small outlined label for a status or category. It is not interactive.

| Property | Values                                    |
| -------- | ----------------------------------------- |
| `Status` | Neutral, Primary, Success, Warning, Error |
| `Text`   | Text                                      |
| `Live`   | Boolean (dot before the text)             |

12/18 text, `space/1` side padding, `radius/sm`, 1px border. Height 20, growing with the text.

In code:

- `Status=Error` is `status="danger"` in the current web component, until it is renamed.
- The text names the status; color is never the only signal.
- The live dot is decorative (`aria-hidden`); say "Live" in the text.
- Stop the dot animation under `prefers-reduced-motion`, and do not run it for more than 5 seconds without a way to pause it (WCAG 2.2.2).
- Use `min-height`, not `height`.

### `form-input-switch`

Checkbox presented as a switch, with a visible label. The look follows the web component.

| Property  | Values                   |
| --------- | ------------------------ |
| `Size`    | S, M, L                  |
| `State`   | Default, Focus, Disabled |
| `Checked` | False, True              |
| `Label`   | Text                     |

| Size | Track | Thumb | Icon  | Label |
| ---- | ----- | ----- | ----- | ----- |
| S    | 44×24 | 18×18 | 14×14 | 14/20 |
| M    | 50×26 | 20×20 | 16×16 | 16/24 |
| L    | 60×30 | 24×24 | 20×20 | 20/30 |

The track and label have a 12px gap, with 4px component padding. The thumb is 2px from the active edge. Checked and unchecked states use position plus `check`/`close`, not colour alone. Focus is a 2px outer ring with a 2px offset. Disabled uses the whole component at 40% opacity.

In code:

- Use a native checkbox with `role="switch"`; the checked state must stay synchronized with the visual state.
- The visible label is the accessible name, and clicking anywhere on it toggles the control.
- `checked` is a string attribute: only `checked="true"` enables the switch.
- Disabled maps to `status="disabled"` and the native `disabled` attribute.
- The component fires `input-change` with `{ checked, originalEvent }`.
- It is not associated with an outer form because the input lives in Shadow DOM.

### `form-group-radio`

Group of mutually exclusive options drawn as filled buttons. The look follows the web component.

| Property      | Values                     |
| ------------- | -------------------------- |
| `Size`        | XS, S, M, L                |
| `Orientation` | Horizontal, Vertical       |
| `Items`       | Slot of `form-input-radio` |

`Size` stands for the container queries in code: XS below 540px of group width, S from 540, M from 720, L from 840. XS always stacks. Items are 8px apart. Give every item the same `Size` as the group. In a row, color and image items take half the width (a third in L).

### `form-input-radio`

One option. It is a sub-component of `form-group-radio`, like `listbox-option`: never use it on its own.

| Property    | Values                          |
| ----------- | ------------------------------- |
| `Type`      | Text, Color, Image              |
| `Size`      | XS, S, M, L                     |
| `State`     | Default, Focus, Disabled        |
| `Checked`   | False, True                     |
| `Label`     | Text                            |
| `Show icon` | Boolean (`Type=Text`)           |
| `Icon`      | Icon or flag swap (`Type=Text`) |

| Size | Height | Padding | Text  | Icon | Swatch |
| ---- | ------ | ------- | ----- | ---- | ------ |
| XS   | 32     | 8 / 16  | 12/16 | 16   | 24     |
| S    | 44     | 12 / 16 | 16/20 | 20   | 32     |
| M    | 50     | 14 / 18 | 18/22 | 22   | 36     |
| L    | 56     | 16 / 24 | 20/24 | 24   | 40     |

The check in a checked swatch is 24px, 16px in XS (the web component draws 24px in every size). Image items put a 16:9 picture beside the label (XS, S) or above it (M, L). Swap a swatch color by rebinding its fill (`bg/swatch`, `bg/swatch-alt`). After swapping `Icon`, set the instance back to the size of the item. Disabled is the whole item at 40% opacity, as in the other form controls. There is no hover style.

The colors are the component defaults. Storybook overrides the checked background with the theme accent (`--outbook--checked-background-color`).

In code, `bg/radio` and `text/radio` are `--outbook--control-background-color` and `--outbook--control-text-color`; the `-checked` tokens are `--outbook--checked-background-color` and `--outbook--checked-text-color`.

In code:

- `orientation="vertical"`; `isColorSelection` and `isImageSelection` are the `Color` and `Image` types.
- Native radios sharing a `name`, inside `role="radiogroup"` named through `labelledby`. Show that label in the design.
- One tab stop; arrow keys move the selection.
- Icons, flags, swatches and images are decorative; the label is the accessible name.

### `button-default`

Text button with an optional leading icon. The look follows the web component.

| Property    | Values                          |
| ----------- | ------------------------------- |
| `Size`      | Default, Compact                |
| `Content`   | Text, Icon only                 |
| `State`     | Default, Hover, Focus, Disabled |
| `Label`     | Text (`Content=Text`)           |
| `Show icon` | Boolean (`Content=Text`)        |
| `Icon`      | Icon swap                       |

| Size    | Height                | Padding (text / icon only) | Label | Icon |
| ------- | --------------------- | -------------------------- | ----- | ---- |
| Default | 60 (icon only: 56×56) | 16 / 24, icon only 16      | 20/28 | 24   |
| Compact | 40 (icon only: 56×40) | 8 / 16                     | 14/24 | 24   |

The web component uses weight 500; the design uses Inter SemiBold, as Medium is not available in FigCraft. Gap 8px, `radius/button`, a soft two-layer shadow. Focus is a 2px outer ring with a 2px offset. Disabled is the whole button at 40% opacity, without shadow. The pressed state (no shadow) has no variant.

The colors are the component defaults (`--outbook--button-{background,text,hover-background}-color`). Storybook overrides them with the theme accent.

In code:

- Native `<button type="button">`; `size="compact"`, `status="disabled"`.
- `Content=Icon only` needs `label`, which sets the accessible name.
- The icon is decorative; the text names the button.
- `button-role="link"` activates with Enter only.

### `page-block`

Content card with a translucent glass background. The look follows the web component.

| Property                                                          | Values                      |
| ----------------------------------------------------------------- | --------------------------- |
| `Accent`                                                          | False, True (tint gradient) |
| `Heading`                                                         | Small, Medium, Large, Hero  |
| `Title`, `Subtitle`, `Link text`                                  | Text                        |
| `Show header`, `Show subtitle`, `Show header action`, `Show link` | Boolean                     |
| `Link icon`                                                       | Icon swap                   |
| `Content`                                                         | Slot                        |

| Heading | Title | Subtitle |
| ------- | ----- | -------- |
| Small   | 16/24 | 14/20    |
| Medium  | 20/28 | 14/20    |
| Large   | 24/32 | 14/20    |
| Hero    | 20/28 | 36/44    |

Padding 24, `radius/card`, 1px border, background blur and soft shadow. The header action is a compact `button-default`.

The colors are the component defaults (`--outbook-page-block--{background,border,accent-background,accent-text,accent-border}-color`). Storybook overrides the accent ones with the theme accent.

In code:

- `Heading` is `title-size="S|M|L"` or `is-hero`; `Show header=false` is `is-decorative`.
- The title is a real heading (`heading-level`, 1-6) that names the region.
- The background stays at 60% opacity or more, which keeps text at 4.5:1 over any image.
- It is opaque when the user asks for reduced transparency.

## Accessibility (WCAG 2.2)

- Text contrast ≥ 4.5:1 and borders and icons ≥ 3:1 in both modes. Disabled elements are exempt.
- Labels are always visible; placeholders never carry essential information.
- Focus is a 2px outline. Errors combine icon, message and color.
- Field height is 59px (compact 40px) and the password button 32×32 (minimum 24×24).
- Switch tracks are at least 24px high and remain at least 24px wide with the whole label as the target.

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
