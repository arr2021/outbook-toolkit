/* oxlint-disable */
import { css } from 'lit';

export default css`:host {
  display: block;
  width: 100%;
  --_label-display: var(--outbook-color-switch--label-display, block);
}

* {
  box-sizing: border-box;
}

ul,
li {
  padding: 0;
  margin: 0;
  list-style: none;
}

.color-switch__label {
  font-size: 1rem;
  margin-bottom: 0.5rem;
  display: var(--_label-display);
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}

.items {
  display: grid;
  grid-template-columns: repeat(auto-fill, 2rem);
  gap: 0.5rem;
}

.item {
  aspect-ratio: 1 / 1;
  width: 100%;
  display: block;
}
.item label {
  display: block;
  width: 100%;
  height: 100%;
}

[type=radio],
.item-name {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}

.item-color {
  display: block;
  width: 100%;
  height: 100%;
  background-color: var(--_item-color);
  color: oklch(100% 0 0deg);
  display: inline-block;
  border-radius: 0.25rem;
  cursor: pointer;
}
[type=radio]:focus-visible + .item-color {
  outline: var(--outbook-color-switch--outline-color, var(--outbook--focus-color, light-dark(oklch(48.8% 0.243 264.376deg), oklch(88.2% 0.059 254.128deg)))) solid var(--outbook--focus-width, 2px);
  outline-offset: var(--outbook--focus-offset, 2px);
}
[type=radio]:checked + .item-color {
  border: 2px solid light-dark(oklch(26.9% 0 0deg), oklch(92.2% 0 0deg));
}
[type=radio]:disabled + .item-color {
  opacity: 0.1;
  cursor: not-allowed;
}
.item-color .item-check {
  --filter-shadow-color: light-dark(
    color-mix(in oklch, oklch(14.5% 0 0deg) 50%, transparent),
    color-mix(in oklch, oklch(100% 0 0deg) 50%, transparent)
  );
  filter: drop-shadow(0 0 1px var(--filter-shadow-color));
}`;
