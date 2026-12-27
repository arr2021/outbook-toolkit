import { html, LitElement } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { flags } from './_lib/list-flags.js';
import styleComponent from './_style/clip-flag.style.js';
import { RATIO_DEFAULT, SIZE_DEFAULT } from './_lib/constants.js';

/**
 * @typedef {'natural'|'square'} ClipFlagRatio
 */

/**
 * @typedef {'CUSTOM'|'XS'|'S'|'M'|'L'|'XL'} ClipFlagSize
 */

/**
 * @typedef {Object} ClipFlagProps
 * @property {string} code
 * @property {ClipFlagRatio} [ratio]
 * @property {ClipFlagSize} [size]
 * @property {string} [extraClasses]
 */

const LIST_FLAGS = {
  ...flags,
  en: flags.gb,
  ja: flags.jp,
  vi: flags.vn,
  zh: flags.cn
};

export class ComponentClipFlag extends LitElement {
  static get properties() {
    return {
      code: { type: String },
      size: { type: String, reflect: true },
      ratio: { type: String, reflect: true },
      _svgContent: { state: true }
    };
  }

  static styles = styleComponent;

  constructor() {
    super();
    this.code = '';
    this.size = SIZE_DEFAULT;
    this.ratio = RATIO_DEFAULT;
    this._svgContent = '';
  }

  willUpdate(changedProperties) {
    if (changedProperties.has('code')) {
      this._fetchFlag(this.code);
    }
  }

  _fetchFlag(code) {
    const safeCode = code?.toLowerCase().trim();
    if (safeCode && Object.hasOwn(LIST_FLAGS, safeCode)) {
      this._svgContent = LIST_FLAGS[safeCode];
    } else {
      if (safeCode) console.warn(`Flag not found: ${code}`);
      this._svgContent = '';
    }
  }

  render() {
    return html`
      <span class="flag" aria-hidden="true">
        <span class="flag__svg">
          ${this._svgContent || html`<span class="flag__placeholder">?</span>`}
        </span>
      </span>
    `;
  }
}

if (!customElements.get('outbook-clip-flag')) {
  customElements.define('outbook-clip-flag', ComponentClipFlag);
}

/**
 * Wrapper function
 *
 * @param {ClipFlagProps} props
 * @returns {import('lit').TemplateResult}
 */
export function ClipFlag(props) {
  const { code, ratio = 'natural', size = SIZE_DEFAULT, extraClasses } = props;

  return html`<outbook-clip-flag
    code="${code}"
    ratio="${ratio}"
    size="${size}"
    class="${ifDefined(extraClasses || undefined)}"
  ></outbook-clip-flag>`;
}
