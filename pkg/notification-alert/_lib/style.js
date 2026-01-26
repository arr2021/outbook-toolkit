import { css, unsafeCSS } from 'lit';
import { twNeutral } from '@outbook/colorful/palettes/oklch/tw-neutral';
import { twSky } from '@outbook/colorful/palettes/oklch/tw-sky';
import { twGreen } from '@outbook/colorful/palettes/oklch/tw-green';
import { twRed } from '@outbook/colorful/palettes/oklch/tw-red';
import { twAmber } from '@outbook/colorful/palettes/oklch/tw-amber';
import { getBaselineRem } from '@outbook/design-decisions';

const TYPE_LIST = {
  info: {
    light: twSky[900],
    dark: twSky[200]
  },
  success: {
    light: twGreen[900],
    dark: twGreen[200]
  },
  error: {
    light: twRed[900],
    dark: twRed[200]
  },
  warning: {
    light: twAmber[900],
    dark: twAmber[200]
  }
};

export default css`
  :host {
    display: block;
    --alert--font-size: ${unsafeCSS(getBaselineRem(2.5))};
    --alert--line-height: ${unsafeCSS(getBaselineRem(4))};
    --alert--icon-size: ${unsafeCSS(getBaselineRem(4))};
    --alert--color: light-dark(
      ${unsafeCSS(twNeutral[900])},
      ${unsafeCSS(twNeutral[200])}
    );
  }

  ${unsafeCSS(
    Object.keys(TYPE_LIST)
      .map(key => {
        return `
          :host([type='${key}']) {
            --alert--color: light-dark(
              ${TYPE_LIST[key].light},
              ${TYPE_LIST[key].dark}
            );
          }
        `;
      })
      .join('')
  )}

  :host([size="small"]) {
    --alert--font-size: ${unsafeCSS(getBaselineRem(2))};
    --alert--line-height: ${unsafeCSS(getBaselineRem(3))};
    --alert--icon-size: ${unsafeCSS(getBaselineRem(3))};
  }

  .notification-alert {
    display: flex;
    box-sizing: border-box;
  }

  .notification-alert__icon {
    width: var(--alert--icon-size);
    height: var(--alert--icon-size);
    margin-right: ${unsafeCSS(getBaselineRem(1))};
  }

  .notification-alert__text {
    font-size: var(--alert--font-size);
    line-height: var(--alert--line-height);
    margin: 0;
  }

  .notification-alert__icon,
  .notification-alert__text {
    color: var(--alert--color);
  }
`;
