import { svgElement } from './_lib/svg-element.js';
import { LitElement, html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';

export class ComponentTypeIcon extends LitElement {
  static properties = {
    name: { type: String },
    size: { type: String },
    icons: { type: Object }
  };

  createRenderRoot() {
    return this;
  }

  render() {
    const svgIcon = this.icons ? this.icons[this.name] || null : null;

    return svgIcon
      ? html`<i class="type-icon type-icon--svg" aria-hidden="true"
          >${svgElement({ svg: svgIcon })}</i
        >`
      : html`<i
          class="type-icon type-icon--font type-icon-${this.name}"
          aria-hidden="true"
        ></i>`;
  }
}

export function RegisterTypeIcon() {
  if (!customElements.get('outbook-type-icon')) {
    customElements.define('outbook-type-icon', ComponentTypeIcon);
  }
}

RegisterTypeIcon();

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
