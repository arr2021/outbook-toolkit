import { ICON_LIST as _ICON_LIST } from './_lib/icon-list.js';
import { svg } from './_lib/svg.js';

export const ICON_LIST = _ICON_LIST;

/**
 * Vanilla Web Component implementation of 'outbook-icon'
 */
export class ComponentTypeIcon extends HTMLElement {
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
      ? `<i class="type-icon type-icon--svg" aria-hidden="true">${svg({ svg: svgIcon })}</i>`
      : `<i class="type-icon type-icon--font type-icon-${name}" aria-hidden="true"></i>
    `;
  }
}

export function RegisterTypeIcon() {
  if (!customElements.get('outbook-type-icon')) {
    customElements.define('outbook-type-icon', ComponentTypeIcon);
  }
}

// Register the custom element
RegisterTypeIcon();

/**
 * Wrapper function to maintain API compatibility with the original export.
 * Returns a DOM Node (HTMLElement) to satisfy Storybook and prevent HTML escaping.
 *
 * @param {Object} props
 * @param {string} [props.extraClasses] - Classes to add to the host element
 * @param {string} props.icon - Maps to the 'name' attribute
 * @param {string} [props.size] - Maps to the 'size' attribute
 */
export function TypeIcon(props) {
  const { extraClasses, icon, size } = props;

  const el = document.createElement('outbook-type-icon');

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
