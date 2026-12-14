import { html, LitElement } from 'lit';
import { classMap } from 'lit/directives/class-map.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { TypeIcon } from '@outbook/webcomponents-type-icon/shadow';
import { ICON_LIST } from './_lib/icon-list.js';
import { SIZE_LIST } from './_lib/constants.js';
import styleComponent from './_style/notification-alert.style.js';

export class ComponentNotificationAlert extends LitElement {
  static properties = {
    text: { type: String },
    type: { type: String },
    size: { type: String },
    testId: { type: String, attribute: 'test-id' }
  };

  static styles = styleComponent;

  render() {
    const iconName = ICON_LIST[this.type] ? this.type : 'info';
    const size = SIZE_LIST.includes(this.size) ? this.size : 'medium';

    const mainClasses = classMap({
      'notification-alert': true,
      [`notification-alert--${this.type}`]: true,
      [`notification-alert--size-${size}`]: true
    });

    return html`
      <div class="${mainClasses}" role="alert">
        <div class="notification-alert__icon">
          ${TypeIcon({ icon: iconName, icons: ICON_LIST })}
        </div>
        <p
          class="notification-alert__text"
          data-test-id="${ifDefined(this.testId)}"
        >
          ${this.text}
        </p>
      </div>
    `;
  }
}

if (!customElements.get('outbook-notification-alert')) {
  customElements.define(
    'outbook-notification-alert',
    ComponentNotificationAlert
  );
}

/**
 * Wrapper function.
 *
 * @param {Object} props
 * @param {string} props.type - Maps to the 'type' attribute ('info', 'success', 'error', 'warning')
 * @param {string} props.text - Maps to the 'text' attribute
 * @param {string} [props.size] - Maps to the 'size' attribute ('small', 'medium')
 * @param {string} [props.testId] - Maps to the 'test-id' attribute
 * @param {string} [props.extraClasses] - Classes to add to the host element
 * @param {string} [props.descriptionId] - Maps to the 'id' attribute
 */
export function NotificationAlert(props) {
  const {
    type = 'info',
    text,
    size = 'medium',
    testId,
    extraClasses,
    descriptionId
  } = props;

  return html`<outbook-notification-alert
    type="${type}"
    size="${size}"
    text="${text}"
    test-id="${ifDefined(testId)}"
    class="${ifDefined(extraClasses)}"
    id="${ifDefined(descriptionId)}"
  ></outbook-notification-alert>`;
}
