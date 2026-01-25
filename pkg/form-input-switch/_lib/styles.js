import { css, unsafeCSS } from 'lit';
import { twNeutral } from '@outbook/colorful/palettes/oklch/tw-neutral';
import { basic as colorBasic } from '@outbook/colorful/palettes/oklch/basic';
import { getBaselineRem, decisions } from '@outbook/design-decisions';

const { measures } = decisions;
const { baseline } = measures;

const switchIndicatorSize = baseline * 3;
const trackHeight = switchIndicatorSize + baseline * 0.75;
const trackWidth = switchIndicatorSize * 2.5;
const iconSize = switchIndicatorSize - baseline * 0.5;
const speed = unsafeCSS('250ms');

// prettier-ignore
export default css`
  :host {
    display: block;
    color-scheme: inherit;
    --form-input-switch--background-color: light-dark(
      ${unsafeCSS(twNeutral[300])},
      ${unsafeCSS(twNeutral[300])}
    );
    --form-input-switch--track-border-color: light-dark(
      ${unsafeCSS(twNeutral[600])},
      ${unsafeCSS(twNeutral[200])}
    );
    --form-input-switch--indicator-color: light-dark(
      ${unsafeCSS(twNeutral[700])},
      ${unsafeCSS(twNeutral[700])}
    );
  }

  * {
    box-sizing: border-box;
  }

  .form-input-switch__input:checked + .form-input-switch__track {
    --form-input-switch--background-color: light-dark(
      var(--color-accent-100, ${unsafeCSS(twNeutral[100])}),
      var(--color-accent-300, ${unsafeCSS(twNeutral[100])})
    );
    --form-input-switch--track-border-color: light-dark(
      var(--color-accent-600, ${unsafeCSS(twNeutral[600])}),
      var(--color-accent-200, ${unsafeCSS(twNeutral[200])})
    );
    --form-input-switch--indicator-color: light-dark(
      var(--color-accent-900, ${unsafeCSS(twNeutral[900])}),
      var(--color-accent-900, ${unsafeCSS(twNeutral[900])})
    );
  }

  .form-input-switch {
    padding: ${unsafeCSS(getBaselineRem(0.5))};
  }

  .form-input-switch.is-disabled {
    opacity: 0.4;
  }

  .form-input-switch__inner {
    display: flex;
    align-items: center;
    border-radius: 100px;
  }

  .form-input-switch__label-text {
    font-size: ${unsafeCSS(getBaselineRem(2.5))};
    font-size: ${unsafeCSS(getBaselineRem(2.5))};
  }

  .form-input-switch__input {
    clip: rect(0 0 0 0);
    clip-path: inset(50%);
    height: 1px;
    overflow: hidden;
    position: absolute;
    white-space: nowrap;
    width: 1px;
  }

  .form-input-switch__input:not([disabled]):focus-visible + .form-input-switch__track {
    border: 1px solid transparent;
    box-shadow: 0 0 0 2px var(--form-input-switch--indicator-color);
  }

  .form-input-switch__input:disabled + .form-input-switch__track {
    cursor: not-allowed;
  }

  .form-input-switch__track {
    background: var(--form-input-switch--background-color);
    transition: background-color ${speed};
    border: 1px solid var(--form-input-switch--track-border-color);
    border-radius: 100px;
    cursor: pointer;
    display: flex;
    height: ${trackHeight}rem;
    margin-right: 12px;
    position: relative;
    width: ${trackWidth}rem;
  }

  .form-input-switch__indicator {
    align-items: center;
    background: var(--form-input-switch--indicator-color);
    border-radius: ${switchIndicatorSize}rem;
    bottom: 2px;
    display: flex;
    height: ${switchIndicatorSize}rem;
    justify-content: center;
    left: 2px;
    outline: solid 2px transparent;
    position: absolute;
    transition: transform ${speed}, background-color ${speed};
    width: ${switchIndicatorSize}rem;
  }

  .form-input-switch__icon {
    font-size: ${iconSize}rem;
    width: ${iconSize}rem;
    height: ${iconSize}rem;
    transition: all ${speed} ease-in-out;
    color: ${unsafeCSS(colorBasic.white)};
  }

  .form-input-switch__input:checked + .form-input-switch__track .form-input-switch__indicator {
    transform: translateX(${trackWidth - trackHeight}rem);
  }

  @media screen and (-ms-high-contrast: active) {
    .form-input-switch__track {
      border-radius: 0;
    }
  }
`;
