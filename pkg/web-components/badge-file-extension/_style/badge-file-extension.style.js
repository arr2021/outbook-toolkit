/* oxlint-disable */
import { css } from 'lit';

export default css`:host {
  color-scheme: inherit;
  display: inline-block;
  --_border-color: var(
    --outbook-badge-file-extension--border-color,
    light-dark(oklch(70.8% 0 0deg), oklch(87% 0 0deg))
  );
  --_text-color: var(
    --outbook-badge-file-extension--text-color,
    light-dark(oklch(37.1% 0 0deg), oklch(100% 0 0deg))
  );
}

.badge-file-extension {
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
  width: 2.5rem;
}`;
