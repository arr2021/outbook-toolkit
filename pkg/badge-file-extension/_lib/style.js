import { css, unsafeCSS } from 'lit';
import { twGray } from '@outbook/colorful/palettes/oklch/tw-gray';
import { basic } from '@outbook/colorful/palettes/oklch/basic';
import { getBaselineRem, decisions } from '@outbook/design-decisions';

const { radius } = decisions;

export default css`
  :host {
    color-scheme: inherit;
    display: inline-block;
    --file-extension--border-color: light-dark(
      ${unsafeCSS(twGray[400])},
      ${unsafeCSS(twGray[300])}
    );
    --file-extension--text-color: light-dark(
      ${unsafeCSS(twGray[800])},
      ${unsafeCSS(basic.white)}
    );
  }
  .badge-file-extension {
    box-sizing: border-box;
    font-size: ${unsafeCSS(getBaselineRem(1.5))};
    color: var(--file-extension--text-color);
    border: 1px solid var(--file-extension--border-color);
    border-radius: ${unsafeCSS(radius.xs)};
    line-height: ${unsafeCSS(getBaselineRem(2.5))};
    padding: 0 ${unsafeCSS(getBaselineRem(0.5))};
    height: ${unsafeCSS(getBaselineRem(2.5))};
    display: inline-block;
    text-align: center;
    width: ${unsafeCSS(getBaselineRem(5))};
  }
`;
