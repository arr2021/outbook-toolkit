import { svgElement } from './_lib/svg-element.js';
import { LitElement, html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import styleComponent from './_style/_type-icon.style.js';

class ComponentTypeIcon extends LitElement {
  static properties = {
    name: { type: String },
    size: { type: String },
    icons: { type: Object }
  };

  static styles = styleComponent;

  render() {
    const svgIcon = this.icons ? this.icons[this.name] || null : null;

    return html`
      <i class="type-icon" aria-hidden="true">
        ${svgElement({ svg: svgIcon })}
      </i>
    `;
  }
}

if (!customElements.get('outbook-type-icon')) {
  customElements.define('outbook-type-icon', ComponentTypeIcon);
}

/**
 * Wrapper function
 *
 * @param {Object} props
 * @param {string} [props.extraClasses] - Classes to add to the host element
 * @param {string} props.icon - Maps to the 'name' attribute
 * @param {string} [props.size] - Maps to the 'size' attribute
 * @param {Object} [props.icons] - Overrides the default icon list
 */
export function TypeIcon(props) {
  const { extraClasses, icon = 'warning', size, icons } = props;

  return html`<outbook-type-icon
    name="${icon}"
    size="${ifDefined(size || undefined)}"
    class="${ifDefined(extraClasses || undefined)}"
    .icons=${ifDefined(icons)}
  ></outbook-type-icon>`;
}
