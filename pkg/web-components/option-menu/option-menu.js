import { html, LitElement, nothing } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { classMap } from 'lit/directives/class-map.js';
import { isKeyEscape } from '@outbook/a11y';
import { TypeIcon } from '@outbook/webcomponents-type-icon';
import { expand_more } from '@outbook/icons';
import styleComponent from './_style/option-menu.style.js';

export class ComponentOptionMenu extends LitElement {
  static properties = {
    label: { type: String },
    options: { type: Array },
    isOpen: { type: Boolean, state: true }
  };

  static styles = styleComponent;

  constructor() {
    super();
    this.label = '';
    this.options = [];
    this.isOpen = false;
  }

  connectedCallback() {
    super.connectedCallback();
    document.addEventListener('click', this._handleDocumentClick);
    document.addEventListener('keydown', this._handleDocumentKeydown);
  }

  disconnectedCallback() {
    document.removeEventListener('click', this._handleDocumentClick);
    document.removeEventListener('keydown', this._handleDocumentKeydown);
    super.disconnectedCallback();
  }

  _handleDocumentClick = ev => {
    if (this.isOpen && !ev.composedPath().includes(this)) {
      this.isOpen = false;
    }
  };

  _handleDocumentKeydown = ev => {
    if (!this.isOpen || !isKeyEscape(ev)) {
      return;
    }
    this.isOpen = false;
    this.renderRoot.querySelector('summary')?.focus();
  };

  _handleToggle = ev => {
    this.isOpen = ev.target.open;
  };

  _handleSelect = option => ev => {
    this.isOpen = false;
    this.dispatchEvent(
      new CustomEvent('option-menu-select', {
        bubbles: true,
        composed: true,
        detail: { option, originalEvent: ev }
      })
    );
  };

  _renderVisual(option) {
    if (option.image) {
      return html`<img
        class="option-menu__image"
        src="${option.image}"
        alt=""
        aria-hidden="true"
      />`;
    }
    if (option.icon) {
      return TypeIcon({
        icon: 'current',
        icons: { current: option.icon },
        size: 'S',
        extraClasses: 'option-menu__image'
      });
    }
    return nothing;
  }

  _renderOption(option) {
    const value = option.value ?? option.locale;
    const testId = `option-${value}`;
    const current = option.isCurrent ? 'true' : nothing;
    if (option.href) {
      return html`<a
        class="option-menu__link"
        href="${option.href}"
        hreflang="${ifDefined(option.locale)}"
        lang="${ifDefined(option.locale)}"
        data-test-id="${testId}"
        aria-current="${current}"
        @click="${this._handleSelect(option)}"
        >${this._renderVisual(option)}<span class="option-menu__text"
          >${option.name}</span
        ></a
      >`;
    }
    return html`<button
      type="button"
      class="option-menu__link"
      data-test-id="${testId}"
      aria-current="${current}"
      @click="${this._handleSelect(option)}"
    >
      ${this._renderVisual(option)}
      <span class="option-menu__text">${option.name}</span>
    </button>`;
  }

  render() {
    const current = this.options.find(option => option.isCurrent);
    const detailsClasses = classMap({
      'option-menu': true,
      'is-open': this.isOpen
    });
    return html`
      <details
        class="${detailsClasses}"
        .open="${this.isOpen}"
        @toggle="${this._handleToggle}"
      >
        <summary class="option-menu__summary" data-test-id="option-menu-toggle">
          <span class="sr-only">${this.label}:&nbsp;</span>
          ${
            current
              ? html`
                  ${this._renderVisual(current)}
                  <span lang="${ifDefined(current.locale)}">
                    ${current.name}
                  </span>
                `
              : nothing
          }
          ${TypeIcon({
            icon: 'current',
            icons: { current: expand_more },
            size: 'S',
            extraClasses: 'option-menu__chevron'
          })}
        </summary>
        <ul class="option-menu__list" data-test-id="option-menu-list">
          ${this.options.map(
            option => html`<li>${this._renderOption(option)}</li>`
          )}
        </ul>
      </details>
    `;
  }
}

if (!customElements.get('outbook-option-menu')) {
  customElements.define('outbook-option-menu', ComponentOptionMenu);
}

export function OptionMenu({
  label = '',
  options = [],
  eventFn = () => {}
} = {}) {
  return html`
    <outbook-option-menu
      label="${label}"
      .options="${options}"
      @option-menu-select="${eventFn}"
    ></outbook-option-menu>
  `;
}
