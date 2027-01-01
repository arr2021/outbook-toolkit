/* oxlint-disable */
import { css } from 'lit';

export default css`:host {
  display: block;
  color-scheme: inherit;
  --_background-color: var(
    --outbook-form-input-switch--background-color,
    light-dark(oklch(87% 0 0deg), oklch(87% 0 0deg))
  );
  --_track-border-color: var(
    --outbook-form-input-switch--track-border-color,
    light-dark(oklch(43.9% 0 0deg), oklch(92.2% 0 0deg))
  );
  --_indicator-color: var(
    --outbook-form-input-switch--indicator-color,
    light-dark(oklch(37.1% 0 0deg), oklch(37.1% 0 0deg))
  );
}

.form-input-switch__input:checked + .form-input-switch__track {
  --_background-color: var(
    --outbook-form-input-switch--background-color--on,
    light-dark(oklch(97% 0 0deg), oklch(87% 0 0deg))
  );
  --_track-border-color: var(
    --outbook-form-input-switch--track-border-color--on,
    light-dark(oklch(43.9% 0 0deg), oklch(92.2% 0 0deg))
  );
  --_indicator-color: var(
    --outbook-form-input-switch--indicator-color--on,
    light-dark(oklch(20.5% 0 0deg), oklch(20.5% 0 0deg))
  );
}

* {
  box-sizing: border-box;
}

.form-input-switch {
  --_font-size: 1.25rem;
  --_switch-indicator-size: 1.5rem;
  --_track-height: 1.875rem;
  --_track-width: 3.75rem;
  --_icon-size: 1.25rem;
}
.form-input-switch.size-M {
  --_font-size: 1rem;
  --_switch-indicator-size: 1.25rem;
  --_track-height: 1.625rem;
  --_track-width: 3.125rem;
  --_icon-size: 1rem;
}
.form-input-switch.size-S {
  --_font-size: 0.875rem;
  --_switch-indicator-size: 1.125rem;
  --_track-height: 1.5rem;
  --_track-width: 2.75rem;
  --_icon-size: 0.875rem;
}
.form-input-switch {
  padding: 0.25rem;
}

.form-input-switch.is-disabled {
  opacity: var(--outbook--disabled-opacity, 0.4);
}

.form-input-switch__inner {
  display: flex;
  align-items: center;
  border-radius: 100px;
}

.form-input-switch__label-text {
  color: var(--outbook--text-color, currentColor);
  font-size: var(--_font-size);
}

.form-input-switch__input {
  clip: rect(0 0 0 0);
  clip-path: inset(50%);
  height: 1px;
  overflow: hidden;
  position: absolute;
  white-space: nowrap;
  width: 1px;
}
.form-input-switch__input:not([disabled]):focus-visible + .form-input-switch__track {
  outline: var(--outbook--focus-color, light-dark(oklch(48.8% 0.243 264.376deg), oklch(88.2% 0.059 254.128deg))) solid var(--outbook--focus-width, 2px);
  outline-offset: var(--outbook--focus-offset, 2px);
}
.form-input-switch__input:disabled + .form-input-switch__track {
  cursor: not-allowed;
}

.form-input-switch__track {
  background: var(--_background-color);
  transition: background-color 0.25s;
  border: 1px solid var(--_track-border-color);
  border-radius: 100px;
  cursor: pointer;
  display: flex;
  height: var(--_track-height);
  margin-right: 12px;
  position: relative;
  width: var(--_track-width);
}

.form-input-switch__indicator {
  align-items: center;
  background: var(--_indicator-color);
  border-radius: var(--_switch-indicator-size);
  bottom: 2px;
  display: flex;
  height: var(--_switch-indicator-size);
  justify-content: center;
  left: 2px;
  outline: solid 2px transparent;
  position: absolute;
  transition: transform 0.25s, background-color 0.25s;
  width: var(--_switch-indicator-size);
}
.form-input-switch__input:checked + .form-input-switch__track .form-input-switch__indicator {
  transform: translateX(calc(var(--_track-width) - var(--_track-height)));
}

.form-input-switch__icon {
  width: var(--_icon-size);
  height: var(--_icon-size);
  transition: all 0.25s ease-in-out;
  color: oklch(100% 0 0deg);
}

@media screen and (-ms-high-contrast: active) {
  .form-input-switch__track {
    border-radius: 0;
  }
}`;
