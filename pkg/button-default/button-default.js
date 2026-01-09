import { RegisterTypeIcon } from '@arr2019/webcomponents-type-icon';
import { isEventClick, isKeyEnterOrKeySpace } from 'a11y-key-conjurer';

RegisterTypeIcon();

export class ComponentButtonDefault extends HTMLElement {
  constructor() {
    super();
    this._handleButtonClick = this._handleButtonClick.bind(this);
    this._handleButtonKeyDown = this._handleButtonKeyDown.bind(this);
  }

  static get observedAttributes() {
    return ['text', 'icon', 'status'];
  }

  connectedCallback() {
    this.render();
  }

  disconnectedCallback() {
    if (this.buttonElement) {
      this.buttonElement.removeEventListener('click', this._handleButtonClick);
      this.buttonElement.removeEventListener(
        'keydown',
        this._handleButtonKeyDown
      );
    }
  }

  attributeChangedCallback() {
    this.render();
  }

  get buttonElement() {
    return this.querySelector('[role="button"]');
  }

  get status() {
    return this.getAttribute('status');
  }

  _handleButtonInteraction(ev) {
    this.dispatchEvent(
      new CustomEvent('button-interaction', {
        bubbles: true,
        composed: true,
        originalEvent: ev
      })
    );
  }

  _handleButtonClick(ev) {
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

  render() {
    const wasFocused =
      this.buttonElement && this.buttonElement === document.activeElement;
    const text = this.getAttribute('text');
    const label = this.getAttribute('label');
    const icon = this.getAttribute('icon');
    const status = this.getAttribute('status');
    const isDisabled = status === 'disabled';

    const mainClasses = {
      'button-default': true,
      'button-default--square': !text && label && icon,
      'is-disabled': isDisabled
    };
    const mainClassesString = Object.keys(mainClasses)
      .filter(k => mainClasses[k])
      .join(' ');

    this.innerHTML = `
      <span
        ${isDisabled ? '' : 'tabindex="0"'}
        ${label ? `aria-label="${label}"` : ''}
        role="button"
        class="${mainClassesString}"
        ${isDisabled ? 'aria-disabled="true"' : ''}
      >
        ${icon ? `<outbook-type-icon name="${icon}" class="button-default__icon"></outbook-type-icon>` : ''}
        ${text ? `<span class="button-default__text">${text}</span>` : ''}
      </span>
    `;

    if (this.buttonElement) {
      this.buttonElement.addEventListener('click', this._handleButtonClick);
      this.buttonElement.addEventListener('keydown', this._handleButtonKeyDown);
      if (wasFocused) {
        this.buttonElement.focus();
      }
    }
  }
}

export function RegisterButtonDefault() {
  if (!customElements.get('outbook-button-default')) {
    customElements.define('outbook-button-default', ComponentButtonDefault);
  }
}

RegisterButtonDefault();

/**
 * Wrapper function.
 * Returns a DOM Node (HTMLElement) to satisfy Storybook and prevent HTML escaping.
 *
 * @param {Object} props
 * @param {string} props.text
 * @param {string} [props.icon]
 * @param {boolean} [props.isDisabled]
 * @param {function} [props.eventFn] - event listener for button-interaction
 */
export function ButtonDefault(props) {
  const { text, label, icon, isDisabled, eventFn } = props;

  const el = document.createElement('outbook-button-default');

  if (text) {
    el.setAttribute('text', text);
  }

  if (label) {
    el.setAttribute('label', label);
  }

  if (icon) {
    el.setAttribute('icon', icon);
  }

  if (isDisabled) {
    el.setAttribute('status', 'disabled');
  }

  if (eventFn && typeof eventFn === 'function') {
    el.addEventListener('button-interaction', eventFn);
  }

  return el;
}
