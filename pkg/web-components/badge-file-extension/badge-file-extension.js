import { html, LitElement } from 'lit';
import styleComponent from './_style/badge-file-extension.style.js';
import { BadgeDefault } from '@outbook/webcomponents-badge-default';

class ComponentBadgeFileExtension extends LitElement {
  static properties = {
    text: { type: String }
  };

  static styles = styleComponent;

  render() {
    return BadgeDefault({
      text: this.text,
      status: 'default',
      isLive: false,
      extraClasses: 'badge-file-extension'
    });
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
    class="${extraClasses ?? ''}"
  ></outbook-badge-file-extension>`;
}
