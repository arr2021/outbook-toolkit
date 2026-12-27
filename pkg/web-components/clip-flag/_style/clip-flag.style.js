/* oxlint-disable */
import { css } from 'lit';

export default css`:host([size=XS]) {
  --_width: 1.375rem;
}

:host([size=S]) {
  --_width: 2rem;
}

:host([size=M]) {
  --_width: 3.5rem;
}

:host([size=L]) {
  --_width: 5rem;
}

:host([size=XL]) {
  --_width: 8rem;
}

:host([ratio=square]) {
  --_ratio: 1 / 1;
}

:host {
  color-scheme: inherit;
  display: inline-block;
  aspect-ratio: var(--_ratio, 4 / 3);
  width: var(--_width, 100%);
}

.flag,
.flag__svg {
  display: block;
  width: inherit;
  height: 100%;
}

.flag__svg {
  position: relative;
  overflow: hidden;
}

svg,
.flag__placeholder {
  display: block;
  min-height: 100%;
  position: absolute;
  height: 100%;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
}

.flag__placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  background: light-dark(oklch(92.2% 0 0deg), oklch(37.1% 0 0deg));
  color: light-dark(oklch(44.4% 0.177 26.899deg), oklch(88.5% 0.062 18.334deg));
  font-weight: 500;
  text-align: center;
}`;
