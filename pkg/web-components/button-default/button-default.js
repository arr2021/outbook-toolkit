import { html, LitElement, nothing } from 'lit';
import { classMap } from 'lit/directives/class-map.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { TypeIconOpen as TypeIcon } from '@outbook/webcomponents-type-icon/open';
import { isEventClick, isKeyEnterOrKeySpace, isKeyEnter } from '@outbook/a11y';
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
    buttonRole: { type: String, attribute: 'button-role' },
    testId: { type: String, attribute: 'test-id' }
  };

  static styles = styleComponent;

  constructor() {
    super();
    this.buttonRole = 'button';
  }

  _getValidatedRole(role) {
    return LIST_ROLES.includes(role) ? role : DEFAULT_ROLE;
  }

  _handleButtonInteraction(ev) {
    this.dispatchEvent(
      new CustomEvent('button-interaction', {
        bubbles: true,
        composed: true,
        detail: { originalEvent: ev }
      })
    );
  }

  _handleClick(ev) {
    if (this.status !== 'disabled' && isEventClick(ev)) {
      this._handleButtonInteraction(ev);
    }
  }

  _handleButtonKeyDown(ev) {
    if (this.status !== 'disabled' && isKeyEnterOrKeySpace(ev)) {
      ev.preventDefault();
      this._handleButtonInteraction(ev);
    }
  }

  _handleLinkKeyDown(ev) {
    if (this.status !== 'disabled' && isKeyEnter(ev)) {
      ev.preventDefault();
      this._handleButtonInteraction(ev);
    }
  }

  render() {
    const isDisabled = this.status === 'disabled';
    const resolvedRole = this._getValidatedRole(this.buttonRole);

    const mainClasses = classMap({
      'button-default': true,
      [`button-default--size-${this.size}`]: true,
      'button-default--square': !this.text && this.label && this.icon,
      'is-disabled': isDisabled
    });
    return html`
      <span
        tabindex="${isDisabled ? '-1' : '0'}"
        aria-label="${ifDefined(this.label)}"
        data-test-id="${ifDefined(this.testId)}"
        role="${resolvedRole}"
        class="${mainClasses}"
        aria-disabled="${ifDefined(isDisabled ? 'true' : undefined)}"
        @click="${ifDefined(isDisabled ? undefined : this._handleClick)}"
        @keydown="${ifDefined(
          isDisabled
            ? undefined
            : resolvedRole === 'button'
              ? this._handleButtonKeyDown
              : this._handleLinkKeyDown
        )}"
      >
        ${
          this.icon
            ? TypeIcon({
                icon: this.icon,
                icons: this.icons || {},
                extraClasses: 'button-default__icon'
              })
            : nothing
        }
        ${
          this.text
            ? html`<span class="button-default__text">${this.text}</span>`
            : nothing
        }
      </span>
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
    eventFn
  } = props;
  const sanitizedRole = LIST_ROLES.includes(role) ? role : DEFAULT_ROLE;

  return html`<outbook-button-default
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
