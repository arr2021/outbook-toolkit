import { html, LitElement } from 'lit';
import { classMap } from 'lit/directives/class-map.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { SIZE_DEFAULT, SIZES } from './_lib/constants.js';
import styleComponent from './_style/progress-loading.style.js';
import { loadLiterals } from './_i18n/i18n.js';
import _literals from './_i18n/en.json';

// Boolean attribute that can also be switched off with ="false"
const booleanDefaultTrue = {
  fromAttribute: value => value !== null && value !== 'false'
};

class ComponentProgressLoading extends LitElement {
  static styles = [styleComponent];

  static properties = {
    size: { type: String },
    live: { converter: booleanDefaultTrue },
    busy: { converter: booleanDefaultTrue },
    text: { type: String },
    lang: { type: String },
    showText: { type: Boolean, attribute: 'show-text' }
  };

  constructor() {
    super();
    this.size = SIZE_DEFAULT;
    this.live = true;
    this.busy = true;
    this.lang = 'en';
    this.literals = _literals;
  }

  async connectedCallback() {
    super.connectedCallback();
    await this._loadTranslations();
  }

  async updated(changedProperties) {
    if (changedProperties.has('lang')) {
      await this._loadTranslations();
    }
  }

  async _loadTranslations() {
    this.literals = await loadLiterals(this.lang);
    this.requestUpdate();
  }

  render() {
    const displayText = this.text ?? this.literals?.loading ?? 'loading';
    const size = SIZES.includes(this.size) ? this.size : SIZE_DEFAULT;
    const ariaLabel = this.showText ? undefined : displayText;
    const ariaLive = this.live ? 'polite' : 'off';

    const mainClasses = classMap({
      progress: true,
      [`progress--size-${size}`]: true
    });

    return html`
      <div
        class="${mainClasses}"
        role="status"
        aria-live="${ariaLive}"
        aria-atomic="true"
        aria-busy="${ifDefined(this.busy ? 'true' : 'false')}"
        aria-label="${ifDefined(ariaLabel)}"
      >
        <div class="progress__item" aria-hidden="true"></div>
        ${
          this.showText
            ? html`<div class="progress__text">${displayText}</div>`
            : html`<span class="progress__sr-only">${displayText}</span>`
        }
      </div>
    `;
  }
}

if (!customElements.get('outbook-progress-loading')) {
  customElements.define('outbook-progress-loading', ComponentProgressLoading);
}

export function ProgressLoading(props) {
  const {
    size,
    ariaLive = true,
    ariaBusy = true,
    text,
    lang = 'en',
    showText = false
  } = props;

  return html`
    <outbook-progress-loading
      text="${ifDefined(text)}"
      size="${ifDefined(size)}"
      .live="${Boolean(ariaLive)}"
      .busy="${Boolean(ariaBusy)}"
      ?show-text="${ifDefined(showText)}"
      lang="${lang}"
    ></outbook-progress-loading>
  `;
}
