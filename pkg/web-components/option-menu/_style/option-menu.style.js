/* oxlint-disable */
import { css } from 'lit';

export default css`:host {
  display: inline-block;
  position: relative;
}

* {
  box-sizing: border-box;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}

summary {
  display: flex;
  align-items: center;
  padding: 0.5rem;
  list-style: none;
  cursor: pointer;
  font-size: var(--outbook-option-menu--font-size, 1rem);
  line-height: var(--outbook-option-menu--line-height, 1.25rem);
  color: var(--outbook-option-menu--link-color);
  background-color: var(--outbook-option-menu--link-bg);
}
summary::-webkit-details-marker {
  display: none;
}
summary:hover {
  color: var(--outbook-option-menu--link-color--hover);
}
summary:focus {
  outline: none;
}
summary:focus-visible {
  color: var(--outbook-option-menu--focus-color);
  outline: var(--outbook-option-menu--focus-color, var(--outbook--focus-color, light-dark(oklch(48.8% 0.243 264.376deg), oklch(88.2% 0.059 254.128deg)))) solid var(--outbook--focus-width, 2px);
  outline-offset: var(--outbook--focus-offset, 2px);
}

outbook-type-icon {
  color: inherit;
}

.option-menu__chevron {
  margin-left: 0.25rem;
  transition: transform 0.15s ease;
}

.is-open .option-menu__chevron {
  transform: rotate(180deg);
}

.option-menu__list {
  position: absolute;
  top: 100%;
  right: 0;
  z-index: 20;
  display: flex;
  flex-direction: column;
  min-width: 9rem;
  margin: 0.25rem 0 0;
  padding: 0.25rem;
  list-style: none;
  border: 1px solid currentcolor;
  border-radius: 0.125rem;
  background-color: var(--outbook-option-menu--body-bg-color);
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.2);
}

.option-menu__image {
  flex: none;
  width: 2.5rem;
  height: 2.5rem;
  aspect-ratio: 1 / 1;
  margin-right: 0.5rem;
  object-fit: contain;
}

.option-menu__link {
  display: flex;
  align-items: center;
  padding: 0.5rem;
  width: 100%;
  border: 0;
  font-family: inherit;
  text-align: left;
  cursor: pointer;
  text-decoration: none;
  font-size: var(--outbook-option-menu--font-size, 1rem);
  line-height: var(--outbook-option-menu--line-height, 1.25rem);
  color: var(--outbook-option-menu--link-color);
  background-color: var(--outbook-option-menu--link-bg);
}
.option-menu__link:hover {
  color: var(--outbook-option-menu--link-color--hover);
}
.option-menu__link:focus {
  outline: none;
}
.option-menu__link[aria-current=true] {
  color: var(--outbook-option-menu--link-color--hover);
  background-color: var(--outbook-option-menu--link-bg--hover);
}
.option-menu__link:focus-visible {
  color: var(--outbook-option-menu--focus-color);
  outline: var(--outbook-option-menu--focus-color, var(--outbook--focus-color, light-dark(oklch(48.8% 0.243 264.376deg), oklch(88.2% 0.059 254.128deg)))) solid var(--outbook--focus-width, 2px);
  outline-offset: calc(-1 * (var(--outbook--focus-offset, 2px) + var(--outbook--focus-width, 2px)));
}`;
