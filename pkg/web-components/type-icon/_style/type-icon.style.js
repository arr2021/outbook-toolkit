/* oxlint-disable */
import { css } from 'lit';

export default css`:host {
  display: flex;
  align-items: center;
  width: var(--_size, auto);
  height: var(--_size, auto);
  aspect-ratio: 1 / 1;
}

:host([size=XXS]) {
  --_size: 1rem;
}

:host([size=XS]) {
  --_size: 1.25rem;
}

:host([size=S]) {
  --_size: 1.5rem;
}

:host([size=M]) {
  --_size: 2rem;
}

:host([size=L]) {
  --_size: 3rem;
}

:host([size=XL]) {
  --_size: 4rem;
}

:host([size=XXL]) {
  --_size: 6rem;
}

:host([size=XXS]) {
  --_size: 1rem;
}

:host([size=XS]) {
  --_size: 1.25rem;
}

:host([size=S]) {
  --_size: 1.5rem;
}

:host([size=M]) {
  --_size: 2rem;
}

:host([size=L]) {
  --_size: 3rem;
}

:host([size=XL]) {
  --_size: 4rem;
}

:host([size=XXL]) {
  --_size: 6rem;
}

.type-icon,
svg {
  width: 100%;
  height: 100%;
}

svg {
  display: block;
}`;
