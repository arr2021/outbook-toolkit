import { html, nothing, LitElement } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';

class TypeTitleComponent extends LitElement {
  static properties = {
    primary: { type: String },
    secondary: { type: String }
  };

  createRenderRoot() {
    return this;
  }

  render() {
    return html`
      <span class="type-title">
        ${this.primary
          ? html`<span class="type-title__text-primary">${this.primary}</span>`
          : nothing}
        ${this.secondary
          ? html`<span class="type-title__text-secondary"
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
  const { primary, secondary } = props;

  return html`
    <outbook-type-title
      primary="${ifDefined(primary || undefined)}"
      secondary="${ifDefined(secondary || undefined)}"
    ></outbook-type-title>
  `;
}
