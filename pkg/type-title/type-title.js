import { html, nothing, LitElement } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import styleComponent from './_style/_type-title.style.js';

class TypeTitleComponent extends LitElement {
  static properties = {
    primary: { type: String },
    secondary: { type: String }
  };

  static styles = styleComponent;

  render() {
    return html`
      <span class="type-title">
        ${this.primary
          ? html`<span class="type-title__text-primary" part="primary-text"
              >${this.primary}</span
            >`
          : nothing}
        ${this.secondary
          ? html`<span class="type-title__text-secondary" part="secondary-text"
              >${this.secondary}</span
            >`
          : nothing}
      </span>
    `;
  }
}

if (!customElements.get('outbook-type-title')) {
  customElements.define('outbook-type-title', TypeTitleComponent);
}

export function TypeTitle(props) {
  const { primary, secondary, extraClasses } = props;

  return html`
    <outbook-type-title
      primary="${ifDefined(primary || undefined)}"
      secondary="${ifDefined(secondary || undefined)}"
      class="${ifDefined(extraClasses || undefined)}"
    ></outbook-type-title>
  `;
}
