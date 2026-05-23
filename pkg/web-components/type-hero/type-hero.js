import { html, nothing, LitElement } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { classMap } from 'lit/directives/class-map.js';
import styleComponent from './_style/type-hero.style.js';

const TEXT_SIZES = ['S', 'M', 'L'];
const TEXT_ALIGN = ['center', 'left', 'right'];
const TEXT_WEIGHT = ['thin', 'regular', 'medium', 'bold'];

const TEXT_SIZE_DEFAULT = undefined;
const TEXT_ALIGN_DEFAULT = 'left';
const TEXT_WEIGHT_DEFAULT = 'regular';

class TypeHeroComponent extends LitElement {
  static properties = {
    primary: { type: String, reflect: true },
    secondary: { type: String, reflect: true },
    size: { type: String, reflect: true },
    align: { type: String, reflect: true }, // 'left' | 'center' | 'right'
    weight: { type: String, reflect: true } // 'regular' | 'bold'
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

  _resolveprop(value, allowed, fallback) {
    return allowed.includes(value) ? value : fallback;
  }

  render() {
    const size = this._resolveProps(this.size, TEXT_SIZES, TEXT_SIZE_DEFAULT);
    const align = this._resolveProps(
      this.align,
      TEXT_ALIGN,
      TEXT_ALIGN_DEFAULT
    );
    const weight = this._resolveProps(
      this.weight,
      TEXT_WEIGHT,
      TEXT_WEIGHT_DEFAULT
    );
    const mainClasses = classMap({
      'type-hero': true,
      [`type-hero--size-${size}`]: size,
      [`type-hero--align-${align}`]: true,
      [`type-hero--weight-${weight}`]: true
    });
    return html`
      <span class="${mainClasses}">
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
  const {
    primary,
    secondary,
    align = TEXT_ALIGN_DEFAULT,
    weight = TEXT_WEIGHT_DEFAULT,
    size = TEXT_SIZE_DEFAULT,
    extraClasses
  } = props;

  return html`
    <outbook-type-hero
      primary="${ifDefined(primary || undefined)}"
      secondary="${ifDefined(secondary || undefined)}"
      align="${ifDefined(align || undefined)}"
      weight="${ifDefined(weight || undefined)}"
      size="${ifDefined(size || undefined)}"
      class="${ifDefined(extraClasses || undefined)}"
    ></outbook-type-hero>
  `;
}
