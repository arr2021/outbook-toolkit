export class ComponentFileExtension extends HTMLElement {
  // Define which attributes to watch for changes
  static get observedAttributes() {
    return ['text'];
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
    const text = this.getAttribute('text') || '';
    const mainClasses = 'file-extension';
    this.innerHTML = `
      <div class="${mainClasses}">${text}</div>
    `;
  }
}

export function RegisterFileExtension() {
  if (!customElements.get('outbook-file-extension')) {
    customElements.define('outbook-file-extension', ComponentFileExtension);
  }
}

RegisterFileExtension();

/**
 * Wrapper function.
 * Returns a DOM Node (HTMLElement).
 *
 * @param {Object} props
 * @param {string} props.text - Maps to the 'text' attribute
 * @param {string} [props.extraClasses] - Classes to add to the host element
 */
export function FileExtension(props) {
  const { text, extraClasses } = props;

  const el = document.createElement('outbook-file-extension');

  if (text) {
    el.setAttribute('text', text);
  }
  if (extraClasses) {
    el.className = extraClasses;
  }

  return el;
}
