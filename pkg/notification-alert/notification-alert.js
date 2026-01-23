import { html, LitElement, svg } from 'lit';
import { classMap } from 'lit/directives/class-map.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { TypeIcon } from '@outbook/webcomponents-type-icon';

const SIZE_LIST = ['small', 'medium'];
const ICON_LIST = {
  error: svg`<path d="M480-280q17 0 28.5-11.5T520-320q0-17-11.5-28.5T480-360q-17 0-28.5 11.5T440-320q0 17 11.5 28.5T480-280Zm0-160q17 0 28.5-11.5T520-480v-160q0-17-11.5-28.5T480-680q-17 0-28.5 11.5T440-640v160q0 17 11.5 28.5T480-440Zm0 360q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93Zm0-320Z"/>`,
  info: svg`<path d="M480-280q17 0 28.5-11.5T520-320v-160q0-17-11.5-28.5T480-520q-17 0-28.5 11.5T440-480v160q0 17 11.5 28.5T480-280Zm0-320q17 0 28.5-11.5T520-640q0-17-11.5-28.5T480-680q-17 0-28.5 11.5T440-640q0 17 11.5 28.5T480-600Zm0 520q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93Zm0-320Z"/>`,
  success: svg`<path d="m382-354 339-339q12-12 28-12t28 12q12 12 12 28.5T777-636L410-268q-12 12-28 12t-28-12L182-440q-12-12-11.5-28.5T183-497q12-12 28.5-12t28.5 12l142 143Z"/>`,
  warning: svg`<path d="M109-120q-11 0-20-5.5T75-140q-5-9-5.5-19.5T75-180l370-640q6-10 15.5-15t19.5-5q10 0 19.5 5t15.5 15l370 640q6 10 5.5 20.5T885-140q-5 9-14 14.5t-20 5.5H109Zm69-80h604L480-720 178-200Zm302-40q17 0 28.5-11.5T520-280q0-17-11.5-28.5T480-320q-17 0-28.5 11.5T440-280q0 17 11.5 28.5T480-240Zm0-120q17 0 28.5-11.5T520-400v-120q0-17-11.5-28.5T480-560q-17 0-28.5 11.5T440-520v120q0 17 11.5 28.5T480-360Zm0-100Z"/>`
};

export class ComponentNotificationAlert extends LitElement {
  static properties = {
    text: { type: String },
    type: { type: String },
    size: { type: String },
    testId: { type: String }
  };

  createRenderRoot() {
    return this;
  }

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
