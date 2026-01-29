import { html, LitElement } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { flags } from './_lib/list-flags.js';
import styleComponent from './_lib/_clip-flag.style.js';

const LIST_FLAGS = { ...flags, en: flags.gb };

class ComponentClipFlag extends LitElement {
  static get properties() {
    return {
      code: { type: String }, // public attr
      _svgContent: { state: true } // internal state
    };
  }

  static styles = styleComponent;

  constructor() {
    super();
    this.code = '';
    this._svgContent = '';
  }

  willUpdate(changedProperties) {
    if (changedProperties.has('code') && this.code) {
      this._fetchFlag(this.code);
    }
  }

  _fetchFlag(code) {
    const safeCode = code.toLowerCase().trim();

    if (LIST_FLAGS[safeCode]) {
      this._svgContent = LIST_FLAGS[safeCode];
    } else {
      console.warn(`Flag not found: ${code}`);
      this._svgContent = '';
    }
  }

  render() {
    return html`
      <span class="flag" aria-hidden="true">
        ${this._svgContent
          ? html`<span class="flag__svg">${this._svgContent}</span>`
          : html`<span class="flag__placeholder">?</span>`}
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
 * @param {{code: *, extraClasses: string}} props
 * @param {string} [props.extraClasses] - Classes to add to the host element
 */
export function ClipFlag(props) {
  const { code, extraClasses } = props;

  return html`<outbook-clip-flag
    code="${code}"
    class="${ifDefined(extraClasses || undefined)}"
  ></outbook-clip-flag>`;
}
