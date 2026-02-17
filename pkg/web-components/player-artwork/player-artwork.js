import { LitElement, html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { TypeIcon } from '@outbook/webcomponents-type-icon/shadow';
import { music_note } from '@outbook/icons';
import styleComponent from './_style/player-artwork.style.js';

function renderCoverFallback({ icon = music_note }) {
  return html`
    <div class="player-artwork player-artwork--fallback">
      ${TypeIcon({
        icon: 'current',
        icons: { current: icon },
        extraClasses: 'player-artwork__icon'
      })}
    </div>
  `;
}

class ComponentPlayerArtwork extends LitElement {
  static properties = {
    src1x: { type: String },
    src2x: { type: String },
    icon: { type: Object }
  };

  constructor() {
    super();
    this.icon = music_note;
  }

  static styles = styleComponent;

  render() {
    if (this.src1x) {
      const srcSet = this.src2x
        ? `${this.src1x} 1x, ${this.src2x} 2x`
        : `${this.src1x} 1x`;

      return html`
        <picture class="player-artwork player-artwork--image">
          <img
            srcset="${srcSet}"
            src="${this.src1x}"
            alt=""
            aria-hidden="true"
            loading="lazy"
          />
        </picture>
      `;
    }

    return renderCoverFallback({ icon: this.icon });
  }
}

if (!customElements.get('outbook-player-artwork')) {
  customElements.define('outbook-player-artwork', ComponentPlayerArtwork);
}

export function PlayerArtwork(props) {
  const { extraClasses, src1x, src2x, icon } = props;

  return html`
    <outbook-player-artwork
      class="${ifDefined(extraClasses)}"
      src1x="${ifDefined(src1x)}"
      src2x="${ifDefined(src2x)}"
      .icon="${icon}"
    ></outbook-player-artwork>
  `;
}
