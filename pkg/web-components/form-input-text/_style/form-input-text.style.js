/* oxlint-disable */
import { css } from 'lit';

export default css`:host {
  display: block;
  color-scheme: inherit;
  --_input-padding-left: 1rem;
  --_input-padding-right: 1rem;
  --_input-border-color: var(--outbook--field-border-color, light-dark(oklch(55.1% 0.027 264.364deg), oklch(70.7% 0.022 261.325deg)));
  --_input-background-color: var(--outbook--field-background-color, light-dark(oklch(96.7% 0.003 264.542deg), oklch(44.6% 0.03 256.802deg)));
  --_input-text-color: var(--outbook--field-text-color, light-dark(oklch(37.3% 0.034 259.733deg), oklch(100% 0 0deg)));
}

* {
  box-sizing: border-box;
}

.form-element {
  padding-left: 0.125rem;
  padding-right: 0.125rem;
}
.form-element.is-invalid {
  --_input-border-color: var(--outbook--error-color, light-dark(oklch(63.7% 0.237 25.331deg), oklch(70.4% 0.191 22.216deg)));
  --_input-background-color: light-dark(
    oklch(93.6% 0.032 17.717deg),
    oklch(93.6% 0.032 17.717deg)
  );
  --_input-text-color: var(--outbook--error-color, light-dark(oklch(44.4% 0.177 26.899deg), oklch(44.4% 0.177 26.899deg)));
}
.form-element.is-disabled {
  opacity: var(--outbook--disabled-opacity, 0.4);
}

.form-combobox-select__main {
  position: relative;
}

.form-element__label,
.form-element__label-text {
  display: block;
}

.form-element__label-text {
  color: var(--outbook--text-color, currentColor);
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
  outline: var(--outbook--focus-color, light-dark(oklch(48.8% 0.243 264.376deg), oklch(88.2% 0.059 254.128deg))) solid var(--outbook--focus-width, 2px);
  outline-offset: var(--outbook--focus-offset, 2px);
}

.form-element__description {
  padding-left: 0.875rem;
  margin-top: 0.5rem;
}

.form-input-text.has-icon {
  --_input-padding-left: 3.5rem;
}
.form-input-text.has-password {
  --_input-padding-right: 3.5rem;
}

.form-element__main {
  position: relative;
}

.form-input-text__input::-ms-reveal {
  display: none;
}

.form-input-text__icon {
  color: var(--_input-text-color);
  left: 1rem;
  font-size: 1.25rem;
  height: 1.25rem;
  width: 1.25rem;
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
}

.form-input-text__toggle-password-visibility-icon {
  font-size: 2rem;
  width: 2rem;
  height: 2rem;
  color: var(--_input-text-color);
}

.form-input-text__toggle-password-visibility {
  display: block;
  position: absolute;
  right: 1rem;
  bottom: 1.9375rem;
  transform: translateY(50%);
  width: 2rem;
  height: 2rem;
  border-radius: 0.5rem;
  cursor: pointer;
}
.form-input-text__toggle-password-visibility:hover {
  background-color: var(--outbook--action-hover-background-color, light-dark(oklch(96.8% 0.007 247.896deg), oklch(27.9% 0.041 260.031deg)));
}
.form-input-text__toggle-password-visibility:focus-visible {
  outline: var(--outbook--focus-color, light-dark(oklch(48.8% 0.243 264.376deg), oklch(88.2% 0.059 254.128deg))) solid var(--outbook--focus-width, 2px);
  outline-offset: var(--outbook--focus-offset, 2px);
}

:host([size=compact]) .form-element__label-text {
  font-size: 1rem;
  margin-bottom: 0.25rem;
}
:host([size=compact]) .form-input-text__input {
  display: block;
  font-size: 1rem;
  line-height: 1.5rem;
  padding-top: 0.5rem;
  padding-bottom: calc(0.5rem - 1px);
}
:host([size=compact]) .has-icon {
  --_input-padding-left: 2.75rem;
}
:host([size=compact]) .has-password {
  --_input-padding-right: 2.75rem;
}
:host([size=compact]) .form-input-text__icon {
  left: 0.75rem;
  font-size: 1.125rem;
  height: 1.125rem;
  width: 1.125rem;
}
:host([size=compact]) .form-input-text__toggle-password-visibility {
  display: flex;
  align-items: center;
  justify-content: center;
  right: 0.5rem;
  bottom: 1.25rem;
}
:host([size=compact]) .form-input-text__toggle-password-visibility-icon {
  font-size: 1.5rem;
  width: 1.5rem;
  height: 1.5rem;
}`;
