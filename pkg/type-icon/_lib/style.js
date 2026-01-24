import { unsafeCSS, css } from 'lit';
import { getBaselineRem } from '@outbook/design-decisions';

const SIZES = {
  XXS: 2,
  XS: 2.5,
  S: 3,
  M: 4,
  L: 6,
  XL: 8,
  XXL: 12
};

const sizeStyles = Object.entries(SIZES).map(([size, value]) => {
  // prettier-ignore
  return css`
    :host([size="${unsafeCSS(size)}"]) {
      --icon--dimensions: ${unsafeCSS(getBaselineRem(value))};
    }
  `;
});

const baseStyles = css`
  :host {
    display: flex;
    align-items: center;
    width: var(--icon--dimensions, auto);
    height: var(--icon--dimensions, auto);
    aspect-ratio: 1 / 1;
  }

  .type-icon,
  svg {
    width: 100%;
    height: 100%;
  }
  svg {
    display: block;
  }
`;

export default [baseStyles, ...sizeStyles];
