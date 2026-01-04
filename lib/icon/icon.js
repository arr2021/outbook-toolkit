import { ICON_LIST as _ICON_LIST } from './_lib/icon-list.js';
import { svg } from './_lib/svg.js';

export const ICON_LIST = _ICON_LIST;

/**
 * Vanilla Web Component implementation of 'outbook-icon'
 */
export class ComponentIcon extends HTMLElement {
  // Define which attributes to watch for changes
  static get observedAttributes() {
    return ['name', 'size'];
  }

  constructor() {
    super();
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (oldValue !== newValue) {
      this.render();
    }
  }

  // Getters and Setters for property <-> attribute reflection
  get name() {
    return this.getAttribute('name');
  }

  set name(val) {
    if (val) {
      this.setAttribute('name', val);
    } else {
      this.removeAttribute('name');
    }
  }

  get size() {
    return this.getAttribute('size');
  }

  set size(val) {
    if (val) {
      this.setAttribute('size', val);
    } else {
      this.removeAttribute('size');
    }
  }

  /**
   * Renders the component
   */
  render() {
    const name = this.getAttribute('name') || '';
    const svgIcon = ICON_LIST[name] || null;

    this.innerHTML = svgIcon
      ? `<i class="icon icon--svg" aria-hidden="true">${svg({ svg: svgIcon })}</i>`
      : `<i class="icon icon--font icon-${name}" aria-hidden="true"></i>
    `;
  }
}

export function RegisterIcon() {
  if (!customElements.get('outbook-icon')) {
    customElements.define('outbook-icon', ComponentIcon);
  }
}

// Register the custom element
RegisterIcon();

/**
 * Wrapper function to maintain API compatibility with the original export.
 * Returns a DOM Node (HTMLElement) to satisfy Storybook and prevent HTML escaping.
 *
 * @param {Object} props
 * @param {string} [props.extraClasses] - Classes to add to the host element
 * @param {string} props.icon - Maps to the 'name' attribute
 * @param {string} [props.size] - Maps to the 'size' attribute
 */
export function Icon(props) {
  const { extraClasses, icon, size } = props;

  const el = document.createElement('outbook-icon');

  if (extraClasses) {
    el.className = extraClasses;
  }

  if (icon) {
    el.setAttribute('name', icon);
  }

  if (size) {
    el.setAttribute('size', size);
  }

  return el;
}
