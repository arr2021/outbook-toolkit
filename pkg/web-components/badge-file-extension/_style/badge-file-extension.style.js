/* oxlint-disable */
import { css } from 'lit';

export default css`:host {
  color-scheme: inherit;
  display: inline-block;
  --_badge-border-color: var(
    --outbook-badge-file-extension--border-color,
    var(--outbook--neutral-color, light-dark(oklch(70.8% 0 0deg), oklch(87% 0 0deg)))
  );
  --_badge-text-color: var(
    --outbook-badge-file-extension--text-color,
    var(--outbook--neutral-color, light-dark(oklch(37.1% 0 0deg), oklch(100% 0 0deg)))
  );
}

.badge-file-extension {
  width: 2.5rem;
}`;
