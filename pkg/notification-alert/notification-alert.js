import { TypeIcon } from '@arr2019/webcomponents-type-icon';

export class ComponentNotificationAlert extends HTMLElement {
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

export function RegisterAlert() {
  if (!customElements.get('outbook-notification-alert')) {
    customElements.define(
      'outbook-notification-alert',
      ComponentNotificationAlert
    );
  }
}

RegisterAlert();

/**
 * Wrapper function.
 * Returns a DOM Node (HTMLElement).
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
  const { type, text, size, testId, extraClasses, descriptionId } = props;

  const el = document.createElement('outbook-notification-alert');

  if (type) {
    el.setAttribute('type', type);
  }
  if (text) {
    el.setAttribute('text', text);
  }
  if (size) {
    el.setAttribute('size', size);
  }
  if (testId) {
    el.setAttribute('test-id', testId);
  }
  if (extraClasses) {
    el.className = extraClasses;
  }
  if (descriptionId) {
    el.id = descriptionId;
  }

  return el;
}
