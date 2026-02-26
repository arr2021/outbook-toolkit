import {html, LitElement, nothing} from 'lit';
import { classMap } from 'lit/directives/class-map.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { SIZE_DEFAULT, SIZES } from './_lib/constants.js';
import styleComponent from './_style/progress-loading.style.js';
import { getI18n } from './_i18n/i18n.js';

class ComponentProgressLoading extends LitElement {
  static styles = [styleComponent];

  static properties = {
    size: { type: String },
    live: { type: Boolean },
    text: { type: String },
    lang: { type: String },
    showText: { type: Boolean, attribute: 'show-text' }
  };

  constructor() {
    super();
    this.size = SIZE_DEFAULT;
    this.live = false;
    this.lang = 'en';
    this._t = key => key; // placeholder until translations load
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
    this._t = await getI18n(this.lang);
    this.requestUpdate();
  }

  render() {
    const displayText = this.text ?? this._t('loading');
    const size = SIZES.includes(this.size) ? this.size : SIZE_DEFAULT;

    const mainClasses = classMap({
      progress: true,
      [`progress--size-${size}`]: true
    });

    return html`
      <div
        class="${mainClasses}"
        aria-label="${displayText}"
        role="${ifDefined(this.live ? 'alert' : undefined)}"
      >
        <div class="progress__item"></div>
        ${this.showText
          ? html`<div class="progress__text">${displayText}</div>`
          : nothing}
      </div>
    `;
  }
}

if (!customElements.get('outbook-progress-loading')) {
  customElements.define('outbook-progress-loading', ComponentProgressLoading);
}

export function ProgressLoading(props) {
  const { size, ariaLive, text, lang = 'en', showText = false } = props;

  return html`
    <outbook-progress-loading
      text="${ifDefined(text)}"
      size="${ifDefined(size)}"
      ?live="${ifDefined(ariaLive)}"
      ?show-text="${ifDefined(showText)}"
      lang="${lang}"
    ></outbook-progress-loading>
  `;
}
