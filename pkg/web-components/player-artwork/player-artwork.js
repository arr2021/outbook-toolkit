import { LitElement, html } from 'lit';
import { classMap } from 'lit/directives/class-map.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { TypeIcon } from '@outbook/webcomponents-type-icon/shadow';
import { music_note } from '@outbook/icons';
import styleComponent from './_style/player-artwork.style.js';

function renderCoverFallback({ icon = music_note, hasCrystal }) {
  const fallbackClasses = classMap({
    'player-artwork': true,
    'player-artwork--fallback': true,
    'has-crystal': hasCrystal
  });
  return html`
    <div class="${fallbackClasses}">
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
    naturalRatio: { type: Boolean, attribute: 'natural-ratio' },
    hasCrystal: { type: Boolean, attribute: 'has-crystal' },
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
    const [artworkResolved] = this.resolvedSources;

    if (artworkResolved) {
      const artworkClasses = classMap({
        'player-artwork player-artwork--image': true,
        'player-artwork--natural-ratio': this.naturalRatio
      });
      return html`
        <picture class="${artworkClasses}">
          ${
            this.resolvedSources.length > 1
              ? this.resolvedSources.map(
                  ({ media, src1x, src2x }) => html`
                    <source
                      media="${ifDefined(media)}"
                      srcset="${buildSrcSet(src1x, src2x)}"
                    />
                  `
                )
              : ''
          }
          <img
            srcset="
              ${buildSrcSet(artworkResolved.src1x, artworkResolved.src2x)}
            "
            src="${artworkResolved.src1x}"
            alt=""
            aria-hidden="true"
            loading="lazy"
          />
        </picture>
      `;
    }

    return renderCoverFallback({
      icon: this.icon,
      hasCrystal: this.hasCrystal
    });
  }
}

if (!customElements.get('outbook-player-artwork')) {
  customElements.define('outbook-player-artwork', ComponentPlayerArtwork);
}

export function PlayerArtwork({
  extraClasses,
  src1x,
  src2x,
  sources,
  naturalRatio,
  hasCrystal,
  icon
}) {
  return html`
    <outbook-player-artwork
      class="${ifDefined(extraClasses)}"
      src1x="${ifDefined(src1x)}"
      src2x="${ifDefined(src2x)}"
      .sources="${sources ?? []}"
      .icon="${icon}"
      ?natural-ratio="${naturalRatio}"
      ?has-crystal="${hasCrystal}"
    ></outbook-player-artwork>
  `;
}
