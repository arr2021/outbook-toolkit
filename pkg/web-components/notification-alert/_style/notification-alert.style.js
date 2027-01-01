/* oxlint-disable */
import { css } from 'lit';

export default css`:host {
  display: block;
  --_font-size: 1.25rem;
  --_line-height: 2rem;
  --_icon-size: 2rem;
  --_color: var(--outbook--neutral-color, light-dark(oklch(20.5% 0 0deg), oklch(92.2% 0 0deg)));
}

:host([type=info]) {
  --_color: var(--outbook--info-color, light-dark(oklch(39.1% 0.09 240.876deg), oklch(90.1% 0.058 230.902deg)));
}

:host([type=success]) {
  --_color: var(--outbook--success-color, light-dark(oklch(39.3% 0.095 152.535deg), oklch(92.5% 0.084 155.995deg)));
}

:host([type=error]) {
  --_color: var(--outbook--error-color, light-dark(oklch(39.6% 0.141 25.723deg), oklch(88.5% 0.062 18.334deg)));
}

:host([type=warning]) {
  --_color: var(--outbook--warning-color, light-dark(oklch(41.4% 0.112 45.904deg), oklch(92.4% 0.12 95.746deg)));
}

:host([size=small]) {
  --_font-size: 1rem;
  --_line-height: 1.5rem;
  --_icon-size: 1.5rem;
}

.notification-alert {
  display: flex;
  box-sizing: border-box;
}

.notification-alert__icon {
  width: var(--_icon-size);
  height: var(--_icon-size);
  margin-right: 0.5rem;
}

.notification-alert__text {
  font-size: var(--_font-size);
  line-height: var(--_line-height);
  margin: 0;
}

.notification-alert__icon,
.notification-alert__text {
  color: var(--_color);
}`;
