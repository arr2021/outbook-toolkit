import { html, LitElement } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { flags } from './_lib/list-flags.js';
import styleComponent from './_lib/_clip-flag.style.js';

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

    // Check if the flag exists in the imported object
    if (flags[safeCode]) {
      this._svgContent = flags[safeCode];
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
 * @param {Object} props
 * @param {string} props.text - Maps to the 'text' attribute
 * @param {string} [props.extraClasses] - Classes to add to the host element
 */
export function ClipFlag(props) {
  const { code, extraClasses } = props;

  return html`<outbook-clip-flag
    code="${code}"
    class="${ifDefined(extraClasses || undefined)}"
  ></outbook-clip-flag>`;
}
