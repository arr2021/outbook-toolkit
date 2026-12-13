import { html, LitElement, nothing } from 'lit';
import styleComponent from './_style/button-action.style.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { TypeIcon } from '@outbook/webcomponents-type-icon';

export class ComponentButtonAction extends LitElement {
  static properties = {
    text: { type: String },
    icon: { type: String },
    icons: { type: Object },
    disabled: { type: Boolean },
    label: { type: String },
    testId: { type: String, attribute: 'test-id' }
  };
  static styles = styleComponent;

  constructor() {
    super();
    this.text = '';
    this.icon = null;
    this.icons = {};
    this.disabled = false;
    this.label = null;
    this.testId = null;
  }

  focus() {
    const element = this.shadowRoot?.querySelector('button');
    if (element) {
      element.focus();
    }
  }

  _handleEvent = ev => {
    this.dispatchEvent(
      new CustomEvent('button-interaction', {
        bubbles: true,
        composed: true,
        detail: { originalEvent: ev }
      })
    );
  };

  render() {
    return html`
      <button
        type="button"
        class="button-action"
        ?disabled="${this.disabled}"
        aria-label="${ifDefined(this.label || undefined)}"
        data-test-id="${ifDefined(this.testId || undefined)}"
        @click="${this._handleEvent}"
      >
        ${
          this.icon
            ? TypeIcon({
                icon: this.icon,
                icons: this.icons || {},
                size: 'S'
              })
            : nothing
        }
        ${this.text ? html`<span class="button-action__text">${this.text}</span>` : nothing}
      </button>
    `;
  }
}

if (!customElements.get('outbook-button-action')) {
  customElements.define('outbook-button-action', ComponentButtonAction);
}

export function ButtonAction(props) {
  const {
    text,
    label,
    extraClasses,
    isDisabled,
    icon,
    icons = {},
    eventFn = () => {},
    testId,
    id
  } = props;

  return html`
    <outbook-button-action
      id="${ifDefined(id || undefined)}"
      text="${ifDefined(text || undefined)}"
      label="${ifDefined(label || undefined)}"
      icon="${ifDefined(icon || undefined)}"
      .icons=${ifDefined(icons)}
      disabled="${ifDefined(isDisabled ? 'disabled' : undefined)}"
      class="${ifDefined(extraClasses || undefined)}"
      test-id="${ifDefined(testId || undefined)}"
      @button-interaction="${eventFn}"
    ></outbook-button-action>
  `;
}
