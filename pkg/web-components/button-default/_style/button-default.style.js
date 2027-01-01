/* oxlint-disable */
import { css } from 'lit';

export default css`:host {
  --_text-color: var(
    --outbook-button-default--text-color,
    light-dark(oklch(98.5% 0 0deg), oklch(14.5% 0 0deg))
  );
  --_background: var(
    --outbook-button-default--background-color,
    light-dark(oklch(37.1% 0 0deg), oklch(97% 0 0deg))
  );
  --_background-hover: var(
    --outbook-button-default--background-color-hover,
    light-dark(oklch(20.5% 0 0deg), oklch(87% 0 0deg))
  );
  --_padding: 1rem 1.5rem;
  --_text-size: 1.25rem;
  --_text-height: 1.75rem;
  --_icon-size: 1.5rem;
  display: inline-block;
}

.button-default--size-compact {
  --_padding: 0.5rem 0.75rem;
  --_text-size: 1rem;
  --_text-height: 1.5rem;
  --_icon-size: 1.125rem;
}

.button-default {
  cursor: pointer;
  padding: 0;
  border: 0;
  font-family: inherit;
  background: none;
}
.button-default {
  font-size: var(--_text-size);
  padding: var(--_padding);
  color: var(--_text-color);
  background-color: var(--_background);
  display: flex;
  align-items: center;
  line-height: var(--_text-height);
  border-radius: 0.375rem;
}
.button-default.button-default--square {
  padding: 1rem;
}
.button-default:hover {
  background-color: var(--_background-hover);
}
.button-default.is-disabled {
  opacity: var(--outbook--disabled-opacity, 0.4);
  cursor: not-allowed;
}
.button-default.is-disabled, .button-default.is-disabled:hover {
  background-color: var(--_background, light-dark(oklch(37.1% 0 0deg), oklch(97% 0 0deg)));
}
.button-default .button-default__icon {
  margin-right: 0.5rem;
  height: var(--_icon-size);
  width: var(--_icon-size);
  font-size: var(--_icon-size);
}
.button-default .button-default__icon:last-child {
  margin-right: 0;
}`;
