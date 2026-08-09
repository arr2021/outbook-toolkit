/* oxlint-disable */
import { css } from 'lit';

export default css`:host {
  color-scheme: inherit;
  display: inline-block;
  --_primary-color: var(
    --outbook-type-title--text-primary-color,
    light-dark(oklch(14.5% 0 0deg), oklch(100% 0 0deg))
  );
  --_secondary-color: var(
    --outbook-type-title--text-secondary-color,
    light-dark(oklch(14.5% 0 0deg), oklch(100% 0 0deg))
  );
}

.type-title {
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.type-title__text-primary,
.type-title__text-secondary {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 1;
  overflow: hidden;
}

.type-title__text-primary {
  color: var(--_primary-color);
  font-size: 1rem;
}

.type-title__text-secondary {
  color: var(--_secondary-color);
  font-size: 0.875rem;
}`;
