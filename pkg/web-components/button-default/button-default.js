import { html, LitElement, nothing } from 'lit';
import { classMap } from 'lit/directives/class-map.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { TypeIcon } from '@outbook/webcomponents-type-icon';
import { isKeySpace } from '@outbook/a11y';
import styleComponent from './_style/button-default.style.js';
import { LIST_ROLES, DEFAULT_ROLE } from './_lib/constants.js';

export class ComponentButtonDefault extends LitElement {
  static properties = {
    text: { type: String },
    label: { type: String },
    icon: { type: String },
    icons: { type: Object },
    status: { type: String },
    size: { type: String },
    truncateText: { type: Boolean, attribute: 'truncate-text' },
    buttonRole: { type: String, attribute: 'button-role' },
    testId: { type: String, attribute: 'test-id' }
  };

  static styles = styleComponent;

  constructor() {
    super();
    this.truncateText = false;
    this.buttonRole = DEFAULT_ROLE;
  }

  focus() {
    this.shadowRoot?.querySelector('button')?.focus();
  }

  _handleClick(ev) {
    this.dispatchEvent(
      new CustomEvent('button-interaction', {
        bubbles: true,
        composed: true,
        detail: { originalEvent: ev }
      })
    );
  }

  // Links activate with Enter only; a native button also clicks on Space
  _handleSpace(ev) {
    if (this.buttonRole === 'link' && isKeySpace(ev)) {
      ev.preventDefault();
    }
  }

  render() {
    const mainClasses = classMap({
      'button-default': true,
      [`button-default--size-${this.size}`]: true,
      'button-default--square': !this.text && this.label && this.icon,
      truncate: this.truncateText
    });
    return html`
      <button
        type="button"
        class="${mainClasses}"
        role="${ifDefined(this.buttonRole === 'link' ? 'link' : undefined)}"
        ?disabled="${this.status === 'disabled'}"
        title="${ifDefined(this.truncateText ? this.text || undefined : undefined)}"
        aria-label="${ifDefined(this.label || undefined)}"
        data-test-id="${ifDefined(this.testId || undefined)}"
        @click="${this._handleClick}"
        @keydown="${this._handleSpace}"
        @keyup="${this._handleSpace}"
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
        ${
          this.text
            ? html`<span class="button-default__text">${this.text}</span>`
            : nothing
        }
      </button>
    `;
  }
}
if (!customElements.get('outbook-button-default')) {
  customElements.define('outbook-button-default', ComponentButtonDefault);
}

/**
 * Wrapper function
 *
 * @param {Object} props
 * @param {string} props.text
 * @param {string} [props.icon]
 * @param {boolean} [props.isDisabled]
 * @param {string} [props.role] - value must be either 'button' or 'link'
 * @param {string} [props.testId]
 * @param {string} [props.size]
 * @param {string} [props.extraClasses]
 * @param {string} [props.id]
 * @param {boolean} [props.truncateText]
 * @param {function} [props.eventFn] - event listener for button-interaction
 */
export function ButtonDefault(props) {
  const {
    text,
    label,
    icon,
    icons = {},
    isDisabled,
    size = 'default',
    role = DEFAULT_ROLE,
    extraClasses,
    testId = null,
    id,
    truncateText = false,
    eventFn
  } = props;
  const sanitizedRole = LIST_ROLES.includes(role) ? role : DEFAULT_ROLE;

  return html`<outbook-button-default
    id="${ifDefined(id || undefined)}"
    ?truncate-text="${truncateText}"
    text="${ifDefined(text)}"
    label="${ifDefined(label)}"
    icon="${ifDefined(icon)}"
    .icons=${ifDefined(icons)}
    status="${ifDefined(isDisabled ? 'disabled' : undefined)}"
    size="${size}"
    button-role="${sanitizedRole}"
    class="${ifDefined(extraClasses)}"
    test-id="${ifDefined(testId)}"
    @button-interaction="${ifDefined(
      eventFn && typeof eventFn === 'function' ? eventFn : undefined
    )}"
  ></outbook-button-default>`;
}
