import { html, LitElement } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import styleComponent from './_style/_badge-file-extension.style.js';

class ComponentBadgeFileExtension extends LitElement {
  static properties = {
    text: { type: String }
  };

  static styles = styleComponent;

  render() {
    return html`<div class="badge-file-extension">${this.text}</div>`;
  }
}

if (!customElements.get('outbook-badge-file-extension')) {
  customElements.define(
    'outbook-badge-file-extension',
    ComponentBadgeFileExtension
  );
}

/**
 * Wrapper function
 *
 * @param {Object} props
 * @param {string} props.text - Maps to the 'text' attribute
 * @param {string} [props.extraClasses] - Classes to add to the host element
 */
export function BadgeFileExtension(props) {
  const { text, extraClasses } = props;

  return html`<outbook-badge-file-extension
    text="${text}"
    class="${ifDefined(extraClasses || undefined)}"
  ></outbook-badge-file-extension>`;
}
