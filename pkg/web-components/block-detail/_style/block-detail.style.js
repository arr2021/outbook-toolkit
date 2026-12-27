/* oxlint-disable */
import { css } from 'lit';

export default css`:host {
  display: block;
  --_size: var(--outbook-block-detail--size, 1rem);
  --_size-icon: calc(var(--_size) * 1.25);
}

.block-detail {
  display: grid;
}

summary {
  list-style: none;
}

summary::-webkit-details-marker {
  display: none;
}

.block-detail__toggle {
  display: flex;
  align-items: center;
  width: 100%;
  padding: 0;
  border: 0;
  background: none;
  color: var(--link-color);
  font: inherit;
  text-align: left;
  cursor: pointer;
}
.block-detail__toggle:hover {
  color: var(--link-color--hover);
}
.block-detail__toggle:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 2px;
}

.block-detail__title {
  font-weight: 500;
  font-size: var(--_size);
}

.block-detail__icon {
  flex: none;
  width: var(--_size-icon);
  height: var(--_size-icon);
  aspect-ratio: 1 / 1;
}

.block-detail__detail[hidden] {
  display: none;
}`;
