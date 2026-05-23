import { html, nothing, LitElement } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import styleComponent from './_style/type-hero.style.js';

class TypeHeroComponent extends LitElement {
  static properties = {
    primary: { type: String, reflect: true },
    secondary: { type: String, reflect: true }
  };

  static styles = styleComponent;

  connectedCallback() {
    super.connectedCallback();
    if (!this.primary && !this.secondary) {
      console.warn(
        '<outbook-type-hero> requires at least one of primary or secondary attributes'
      );
    }
  }

  render() {
    return html`
      <span class="type-hero">
        ${this.primary
          ? html`<span class="type-hero__text-primary" part="primary-text"
              >${this.primary}</span
            >`
          : nothing}
        ${this.secondary
          ? html`<span class="type-hero__text-secondary" part="secondary-text"
              >${this.secondary}</span
            >`
          : nothing}
      </span>
    `;
  }
}

if (!customElements.get('outbook-type-hero')) {
  customElements.define('outbook-type-hero', TypeHeroComponent);
}

export function TypeHero(props) {
  const { primary, secondary, extraClasses } = props;

  return html`
    <outbook-type-hero
      primary="${ifDefined(primary || undefined)}"
      secondary="${ifDefined(secondary || undefined)}"
      class="${ifDefined(extraClasses || undefined)}"
    ></outbook-type-hero>
  `;
}
