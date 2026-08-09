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
  padding: 0.25rem;
}

.form-input-switch.is-disabled {
  opacity: 0.4;
}

.form-input-switch__inner {
  display: flex;
  align-items: center;
  border-radius: 100px;
}

.form-input-switch__label-text {
  font-size: 1.25rem;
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
  outline: var(--outbook-outline--color, light-dark(oklch(48.8% 0.243 264.376deg), oklch(88.2% 0.059 254.128deg))) solid 2px;
  outline-offset: 4px;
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
  height: 1.875rem;
  margin-right: 12px;
  position: relative;
  width: 3.75rem;
}

.form-input-switch__indicator {
  align-items: center;
  background: var(--_indicator-color);
  border-radius: 1.5rem;
  bottom: 2px;
  display: flex;
  height: 1.5rem;
  justify-content: center;
  left: 2px;
  outline: solid 2px transparent;
  position: absolute;
  transition: transform 0.25s, background-color 0.25s;
  width: 1.5rem;
}
.form-input-switch__input:checked + .form-input-switch__track .form-input-switch__indicator {
  transform: translateX(1.875rem);
}

.form-input-switch__icon {
  font-size: 1.25rem;
  width: 1.25rem;
  height: 1.25rem;
  transition: all 0.25s ease-in-out;
  color: oklch(100% 0 0deg);
}

@media screen and (-ms-high-contrast: active) {
  .form-input-switch__track {
    border-radius: 0;
  }
}`;
