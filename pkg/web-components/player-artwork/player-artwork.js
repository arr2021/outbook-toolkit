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

function buildSrcSet(src1x, src2x) {
  return src2x ? `${src1x} 1x, ${src2x} 2x` : `${src1x} 1x`;
}

class ComponentPlayerArtwork extends LitElement {
  static properties = {
    src1x: { type: String },
    src2x: { type: String },
    sources: {
      converter: {
        fromAttribute: value => (value ? JSON.parse(value) : []),
        toAttribute: value => (value?.length ? JSON.stringify(value) : null)
      }
    },
    icon: { type: Object }
  };

  constructor() {
    super();
    this.icon = music_note;
    this.sources = [];
  }

  static styles = styleComponent;

  get resolvedSources() {
    if (this.sources?.length) return this.sources;
    if (this.src1x) return [{ src1x: this.src1x, src2x: this.src2x }];
    return [];
  }

  render() {
    const [fallback] = this.resolvedSources;

    if (fallback) {
      return html`
        <picture class="player-artwork player-artwork--image">
          ${this.resolvedSources.length > 1
            ? this.resolvedSources.map(
                ({ media, src1x, src2x }) => html`
                  <source
                    media="${ifDefined(media)}"
                    srcset="${buildSrcSet(src1x, src2x)}"
                  />
                `
              )
            : ''}
          <img
            srcset="${buildSrcSet(fallback.src1x, fallback.src2x)}"
            src="${fallback.src1x}"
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

export function PlayerArtwork({ extraClasses, src1x, src2x, sources, icon }) {
  return html`
    <outbook-player-artwork
      class="${ifDefined(extraClasses)}"
      src1x="${ifDefined(src1x)}"
      src2x="${ifDefined(src2x)}"
      .sources="${sources ?? []}"
      .icon="${icon}"
    ></outbook-player-artwork>
  `;
}
