import { html, LitElement } from 'lit';
import { classMap } from 'lit/directives/class-map.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { TypeIcon } from '@arr2019/webcomponents-type-icon';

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
    const sizes = ['small', 'medium'];
    const icons = {
      error: 'error',
      info: 'info',
      success: 'success',
      warning: 'warning'
    };

    const iconName = icons[this.type] || 'info';
    const size = sizes.includes(this.size) ? this.size : 'medium';

    const mainClasses = classMap({
      'notification-alert': true,
      [`notification-alert--${this.type}`]: true,
      [`notification-alert--size-${size}`]: true
    });

    return html`
      <div class="${mainClasses}" role="alert">
        <div class="notification-alert__icon">
          ${TypeIcon({ icon: iconName })}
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

export class ComponentNotificationAlert2 extends HTMLElement {
  // Define which attributes to watch for changes
  static get observedAttributes() {
    return ['type', 'text', 'size', 'test-id'];
  }

  constructor() {
    super();
  }

  /**
   * Called when the element is added to the document.
   */
  connectedCallback() {
    this.render();
  }

  /**
   * Called when an observed attribute changes.
   */
  attributeChangedCallback(name, oldValue, newValue) {
    if (oldValue !== newValue) {
      this.render();
    }
  }

  /**
   * Renders the component.
   */
  render() {
    const type = this.getAttribute('type') || 'info';
    const text = this.getAttribute('text') || '';
    const size = this.getAttribute('size') || 'medium';
    const testId = this.getAttribute('test-id');

    const classes = [
      'notification-alert',
      `notification-alert--${type}`,
      `notification-alert--size-${size}`
    ];
    const mainClasses = classes.join(' ');

    // Define the icon to use based on the alert type
    const icons = {
      error: 'error',
      info: 'info',
      success: 'success',
      warning: 'warning'
    };
    const iconName = icons[type] || 'info';
    const iconHTML = TypeIcon({ icon: iconName }).outerHTML;

    // Conditionally add the test-id attribute
    const testIdAttr = testId ? `data-test-id="${testId}"` : '';

    this.innerHTML = `
      <div class="${mainClasses}" role="alert">
        <div class="notification-alert__icon">${iconHTML}</div>
        <p class="notification-alert__text" ${testIdAttr}>
          ${text}
        </p>
      </div>
    `;
  }
}

customElements.define('outbook-notification-alert', ComponentNotificationAlert);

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
