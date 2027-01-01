/* oxlint-disable */
import { css } from 'lit';

export default css`:host {
  color-scheme: inherit;
  display: block;
  container-name: groupRadio;
  container-type: inline-size;
  width: 100%;
  --_group--flex-direction: column;
  --_group--flex-justify: unset;
  --_group--item-border-width: 1px 0 0 0;
  --_group--item-margin: 0;
  --_group--column-width: 100%;
  --_group--columns-gap: 0;
}

@container groupRadio (min-width: 360px) {
  .radio-group {
    --_group--flex-direction: row;
    --_group--item-border-width: 0 0 0 1px;
    --_group--item-margin: 0.5rem;
    --_group--columns-gap: 0.5rem;
    --_group--column-width: 50%;
  }
  .radio-group.radio-group--vertical {
    --_group--flex-direction: column;
  }
}
@container groupRadio (min-width: 540px) {
  .radio-group {
    --_group--columns-gap: 0.75rem;
  }
}
@container groupRadio (min-width: 720px) {
  .radio-group {
    --_group--columns-gap: 1rem;
  }
}
@container groupRadio (min-width: 840px) {
  .radio-group {
    --_group--column-width: 33.3333%;
  }
}
ul,
li {
  list-style: none;
}

ul {
  margin: 0;
  padding: 0;
}

.radio-group {
  display: flex;
  flex-wrap: wrap;
  flex-direction: var(--_group--flex-direction);
  justify-content: var(--_group--flex-justify);
}

.radio-group__item {
  margin-bottom: 0.5rem;
  margin-right: var(--_group--item-margin);
  padding-left: var(--_group--label-padding);
}
.radio-group__item:first-child {
  border-width: 0 0 0 0;
}
.radio-group--color-selection .radio-group__item {
  width: calc(var(--_group--column-width) - 1rem);
  margin-bottom: 0.5rem;
}
.radio-group--image-selection .radio-group__item {
  width: calc(var(--_group--column-width) - var(--_group--item-margin));
}

.radio-group__item-radio {
  width: 100%;
  display: block;
}

outbook-form-input-radio {
  color-scheme: inherit;
  display: inline-block;
  --_item--background-color: var(
    --outbook-form-group-radio--item-background-color,
    var(--outbook--control-background-color, light-dark(oklch(92.2% 0 0deg), oklch(43.9% 0 0deg)))
  );
  --_item--text-color: var(--outbook--control-text-color, light-dark(oklch(20.5% 0 0deg), oklch(100% 0 0deg)));
  --_item--checked-background-color: var(
    --outbook-form-group-radio--item-background-color--checked,
    var(--outbook--checked-background-color, light-dark(oklch(37.1% 0 0deg), oklch(87% 0 0deg)))
  );
  --_item--checked-text-color: var(--outbook--checked-text-color, light-dark(oklch(100% 0 0deg), oklch(0% 0 0deg)));
  --_item--border-color: light-dark(
    oklch(70.8% 0 0deg),
    oklch(70.8% 0 0deg)
  );
  --_item--padding: 0.5rem 1rem;
  --_item--text-size: 0.75rem;
  --_item--text-line-height: 1rem;
  --_item--icon-size: 1rem;
  --_item--label-body-direction: row;
  --_item--image-width: 8rem;
  --_item--color-size: 2rem;
  --_item--media-margin: 0 0.5rem 0 0;
}

@container groupRadio (min-width: 360px) {}
@container groupRadio (min-width: 540px) {
  outbook-form-input-radio {
    --_item--padding: 0.75rem 1rem;
    --_item--text-size: 1rem;
    --_item--text-line-height: 1.25rem;
    --_item--icon-size: 1.25rem;
    --_item--color-size: 2.75rem;
  }
}
@container groupRadio (min-width: 720px) {
  outbook-form-input-radio {
    --_item--padding: 0.875rem
      1.125rem;
    --_item--text-size: 1.125rem;
    --_item--text-line-height: 1.375rem;
    --_item--icon-size: 1.375rem;
    --_item--image-width: 100%;
    --_item--color-size: 3.125rem;
  }
  outbook-form-input-radio .radio-input--image-selection {
    --_item--label-body-direction: column;
    --_item--media-margin: 0 0 0.5rem 0;
  }
}
@container groupRadio (min-width: 840px) {
  outbook-form-input-radio {
    --_item--padding: 1rem 1.5rem;
    --_item--text-size: 1.25rem;
    --_item--text-line-height: 1.5rem;
    --_item--icon-size: 1.5rem;
    --_item--color-size: 3.5rem;
  }
}
.radio-input,
.radio-input__label {
  width: 100%;
}

.radio-input {
  display: flex;
}

.radio-input--disabled {
  opacity: var(--outbook--disabled-opacity, 0.4);
  pointer-events: none;
}

.radio-input__input {
  position: absolute;
  left: -9999px;
}
.radio-input__input:focus-visible + .radio-input__label .radio-input__label-body {
  outline: var(--outbook--focus-color, light-dark(oklch(48.8% 0.243 264.376deg), oklch(88.2% 0.059 254.128deg))) solid var(--outbook--focus-width, 2px);
  outline-offset: calc(-1 * (var(--outbook--focus-offset, 2px) + var(--outbook--focus-width, 2px)));
}
.radio-input__input:checked:focus-visible + .radio-input__label .radio-input__label-body {
  outline: var(--outbook--focus-color, light-dark(oklch(88.2% 0.059 254.128deg), oklch(48.8% 0.243 264.376deg))) solid var(--outbook--focus-width, 2px);
  outline-offset: calc(-1 * (var(--outbook--focus-offset, 2px) + var(--outbook--focus-width, 2px)));
}

.radio-input__label {
  display: flex;
  align-items: center;
  cursor: pointer;
}

.radio-input__media {
  width: var(--_item--image-width);
  position: relative;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  margin: var(--_item--media-margin);
  border-radius: 0.375rem;
}

.radio-input__media-image {
  width: 100%;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.radio-input__label-body {
  display: flex;
  flex-direction: var(--_item--label-body-direction);
  flex: 1 0 0;
  align-items: center;
  padding: var(--_item--padding);
  background-color: var(--_item--background-color);
  color: var(--_item--text-color);
  border-radius: 0.375rem;
  overflow: hidden;
}
.radio-input--checked .radio-input__label-body {
  background-color: var(--_item--checked-background-color);
  color: var(--_item--checked-text-color);
}

.radio-input__icon,
.radio-input__flag {
  width: var(--_item--icon-size);
  height: var(--_item--icon-size);
  margin-right: 0.5rem;
}

.radio-input__icon {
  width: var(--_item--icon-size);
}

.radio-input__text {
  font-size: var(--_item--text-size);
  line-height: var(--_item--text-line-height);
}

.radio-input__color {
  height: var(--_item--color-size);
  width: var(--_item--color-size);
  padding-left: 0.5rem;
  margin-right: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.radio-input__color-inner {
  aspect-ratio: 1 / 1;
  width: 72%;
  height: 72%;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.radio-input__color-checked-icon {
  color: oklch(100% 0 0deg);
  display: none;
}
.radio-input--checked .radio-input__color-checked-icon {
  display: block;
}`;
