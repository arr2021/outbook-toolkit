/* oxlint-disable */
import { css } from 'lit';

export default css`:host {
  color-scheme: inherit;
  display: inline-block;
  --_border-color: var(
    --outbook-badge-default--border-color,
    light-dark(oklch(70.8% 0 0deg), oklch(87% 0 0deg))
  );
  --_text-color: var(
    --outbook-badge-default--text-color,
    light-dark(oklch(37.1% 0 0deg), oklch(100% 0 0deg))
  );
}
:host .badge-default--status-success {
  --_border-color: var(
    --outbook-badge-default--status-success--border-color,
    light-dark(oklch(62.7% 0.194 149.214deg), oklch(79.2% 0.209 151.711deg))
  );
  --_text-color: var(
    --outbook-badge-default--status-success--text-color,
    light-dark(oklch(62.7% 0.194 149.214deg), oklch(79.2% 0.209 151.711deg))
  );
}
:host .badge-default--status-warning {
  --_border-color: var(
    --outbook-badge-default--status-warning--border-color,
    light-dark(oklch(68.1% 0.162 75.834deg), oklch(85.2% 0.199 91.936deg))
  );
  --_text-color: var(
    --outbook-badge-default--status-warning--text-color,
    light-dark(oklch(68.1% 0.162 75.834deg), oklch(85.2% 0.199 91.936deg))
  );
}
:host .badge-default--status-error {
  --_border-color: var(
    --outbook-badge-default--status-error--border-color,
    light-dark(oklch(57.7% 0.245 27.325deg), oklch(70.4% 0.191 22.216deg))
  );
  --_text-color: var(
    --outbook-badge-default--status-error--text-color,
    light-dark(oklch(57.7% 0.245 27.325deg), oklch(70.4% 0.191 22.216deg))
  );
}

.badge-default {
  box-sizing: border-box;
  font-size: 0.75rem;
  color: var(--_text-color);
  border: 1px solid var(--_border-color);
  border-radius: 0.25rem;
  padding: 0 0.25rem;
  height: 1.25rem;
  line-height: 1.125rem;
  display: block;
  text-align: center;
}`;
