import { html, LitElement } from 'lit';
import styleComponent from './_style/badge-default.style.js';

class ComponentBadgeDefault extends LitElement {
  static properties = {
    text: { type: String }
  };

  static styles = styleComponent;

  render() {
    return html`<div class="badge-default">${this.text}</div>`;
  }
}

if (!customElements.get('outbook-badge-default')) {
  customElements.define(
    'outbook-badge-default',
    ComponentBadgeDefault
  );
}

/**
 * Wrapper function
 *
 * @param {Object} props
 * @param {string} props.text - Maps to the 'text' attribute
 * @param {string} [props.extraClasses] - Classes to add to the host element
 */
export function BadgeDefault(props) {
  const { text, extraClasses } = props;

  return html`<outbook-badge-default
    text="${text}"
    class="${extraClasses ?? ''}"
  ></outbook-badge-default>`;
}
