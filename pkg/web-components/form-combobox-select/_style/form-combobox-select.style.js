/* oxlint-disable */
import { css } from 'lit';

export default css`:host {
  display: block;
  color-scheme: inherit;
  --_input-padding-left: 1rem;
  --_input-padding-right: 1rem;
  --_input-border-color: light-dark(oklch(70.7% 0.022 261.325deg), oklch(70.7% 0.022 261.325deg));
  --_input-background-color: light-dark(
    oklch(96.7% 0.003 264.542deg),
    oklch(44.6% 0.03 256.802deg)
  );
  --_input-text-color: light-dark(oklch(37.3% 0.034 259.733deg), oklch(100% 0 0deg));
}

* {
  box-sizing: border-box;
}

.form-element {
  padding-left: 0.125rem;
  padding-right: 0.125rem;
}
.form-element.is-invalid {
  --_input-border-color: light-dark(oklch(70.4% 0.191 22.216deg), oklch(70.4% 0.191 22.216deg));
  --_input-background-color: light-dark(
    oklch(93.6% 0.032 17.717deg),
    oklch(93.6% 0.032 17.717deg)
  );
  --_input-text-color: light-dark(oklch(44.4% 0.177 26.899deg), oklch(44.4% 0.177 26.899deg));
}
.form-element.is-disabled {
  opacity: 0.4;
}

.form-combobox-select__main {
  position: relative;
}

.form-element__label,
.form-element__label-text {
  display: block;
}

.form-element__label-text {
  font-size: 1.25rem;
  margin-bottom: 0.5rem;
}

.form-element__inner,
.form-element__input {
  width: 100%;
}

.form-element__inner {
  display: block;
  position: relative;
}

.form-element__input {
  border-radius: 0.25rem 0.25rem 0 0;
  border-style: solid;
  border-color: var(--_input-border-color);
  border-width: 0 0 1px 0;
  color: var(--_input-text-color);
  background-color: var(--_input-background-color);
  padding: 0.9rem var(--_input-padding-right) 1rem var(--_input-padding-left);
  font-size: 1.25rem;
  line-height: 1.75rem;
}
.form-element__input:focus {
  outline: var(--outbook-outline--color, light-dark(oklch(48.8% 0.243 264.376deg), oklch(88.2% 0.059 254.128deg))) solid 2px;
  outline-offset: 2px;
}

.form-element__description {
  padding-left: 0.875rem;
  margin-top: 0.5rem;
}

:host {
  --_listbox-border-color: light-dark(
    oklch(70.7% 0.022 261.325deg),
    oklch(70.7% 0.022 261.325deg)
  );
  --_listbox-background-color: light-dark(
    oklch(96.7% 0.003 264.542deg),
    oklch(44.6% 0.03 256.802deg)
  );
  --_listbox-background-color-hover: light-dark(
    oklch(88.2% 0.059 254.128deg),
    oklch(42.4% 0.199 265.638deg)
  );
}

.form-combobox-select__input {
  position: relative;
  padding-right: 3rem;
  outline: none;
}
.form-combobox-select__input .form-combobox-select__input-icon {
  position: absolute;
  right: 0.5rem;
  top: 50%;
  transform: translateY(-50%);
}

.listbox {
  border-radius: 0 0 0.25rem 0.25rem;
  border: 1px solid var(--_listbox-border-color);
  background-color: var(--_listbox-background-color);
  max-height: 19rem;
  overflow-y: scroll;
  left: 0;
  position: absolute;
  top: calc(100% + 0.25rem);
  width: 100%;
  z-index: 100;
}

.listbox__option {
  padding: 0.9rem 2.75rem 1rem var(--_input-padding-left);
  position: relative;
  cursor: pointer;
}
.listbox__option .listbox__icon-current {
  position: absolute;
  right: 0.5rem;
  top: 50%;
  transform: translateY(-50%);
}

.listbox__option:hover {
  background-color: var(--_listbox-background-color-hover);
}

.listbox__option--current {
  outline: var(--outbook-outline--color, light-dark(oklch(48.8% 0.243 264.376deg), oklch(88.2% 0.059 254.128deg))) solid 2px;
  outline-offset: -4px;
}`;
