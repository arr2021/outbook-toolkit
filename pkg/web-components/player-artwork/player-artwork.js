import { LitElement, html } from 'lit';
import { classMap } from 'lit/directives/class-map.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { TypeIcon } from '@outbook/webcomponents-type-icon';
import { music_note } from '@outbook/icons';
import styleComponent from './_style/player-artwork.style.js';
import {
  DEFAULT_SIZES,
  buildArtworkSrcSet,
  buildArtworkFallbackUrl
} from './_lib/artwork-src.js';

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

function parseJsonArray(value) {
  if (!value) return undefined;
  if (Array.isArray(value)) return value;
  try {
    return JSON.parse(value);
  } catch {
    return undefined;
  }
}

class ComponentPlayerArtwork extends LitElement {
  static properties = {
    src: { type: String },
    sizes: {
      converter: {
        fromAttribute: value => parseJsonArray(value) ?? DEFAULT_SIZES,
        toAttribute: value =>
          Array.isArray(value) ? JSON.stringify(value) : null
      }
    },
    sources: {
      // Parents often pass an equal new array, which must not reset imageFailed
      hasChanged: (value, old) => JSON.stringify(value) !== JSON.stringify(old),
      converter: {
        fromAttribute: value => parseJsonArray(value) ?? [],
        toAttribute: value => (value?.length ? JSON.stringify(value) : null)
      }
    },
    naturalRatio: { type: Boolean, attribute: 'natural-ratio' },
    hasCrystal: { type: Boolean, attribute: 'has-crystal' },
    icon: { type: Object },
    imageFailed: { state: true }
  };

  constructor() {
    super();
    this.icon = music_note;
    this.sizes = DEFAULT_SIZES;
    this.sources = [];
    this.imageFailed = false;
  }

  willUpdate(changed) {
    if (changed.has('src') || changed.has('sources')) {
      this.imageFailed = false;
    }
    if (this.isFallback) {
      if (!this.forcedNaturalRatio) {
        this.forcedNaturalRatio = true;
        this.previousNaturalRatio = this.naturalRatio;
      }
      this.naturalRatio = false;
    } else if (this.forcedNaturalRatio) {
      this.forcedNaturalRatio = false;
      this.naturalRatio = this.previousNaturalRatio;
    }
  }

  get isFallback() {
    return !this.hasImage || this.imageFailed;
  }

  static styles = styleComponent;

  get resolvedSizes() {
    return this.sizes?.length ? this.sizes : DEFAULT_SIZES;
  }

  get hasImage() {
    return Boolean(this.src || this.sources?.some(source => source?.src));
  }

  handleImageError() {
    this.imageFailed = true;
  }

  resolveSource(source = {}) {
    const template = source.src ?? this.src;
    const sizes = source.sizes?.length ? source.sizes : this.resolvedSizes;
    return {
      media: source.media,
      srcset: buildArtworkSrcSet(template, sizes),
      fallback: buildArtworkFallbackUrl(template, sizes)
    };
  }

  render() {
    if (this.isFallback) {
      return renderCoverFallback({
        icon: this.icon,
        hasCrystal: this.hasCrystal
      });
    }

    const artworkClasses = classMap({
      'player-artwork player-artwork--image': true,
      'player-artwork--natural-ratio': this.naturalRatio
    });

    const resolvedSources = (this.sources ?? [])
      .map(source => this.resolveSource(source))
      .filter(source => source.srcset);

    const main = this.src
      ? this.resolveSource({ src: this.src })
      : (resolvedSources[0] ?? { srcset: '', fallback: undefined });

    return html`
      <picture class="${artworkClasses}">
        ${resolvedSources.map(
          ({ media, srcset }) => html`
            <source media="${ifDefined(media)}" srcset="${srcset}" />
          `
        )}
        <img
          srcset="${main.srcset}"
          src="${ifDefined(main.fallback)}"
          sizes="100%"
          alt=""
          aria-hidden="true"
          loading="lazy"
          @error="${this.handleImageError}"
        />
      </picture>
    `;
  }
}

if (!customElements.get('outbook-player-artwork')) {
  customElements.define('outbook-player-artwork', ComponentPlayerArtwork);
}

export function PlayerArtwork({
  extraClasses,
  src,
  sizes,
  sources,
  naturalRatio,
  hasCrystal,
  icon
}) {
  return html`
    <outbook-player-artwork
      class="${ifDefined(extraClasses)}"
      src="${ifDefined(src)}"
      .sizes="${sizes ?? DEFAULT_SIZES}"
      .sources="${sources ?? []}"
      .icon="${icon}"
      ?natural-ratio="${naturalRatio}"
      ?has-crystal="${hasCrystal}"
    ></outbook-player-artwork>
  `;
}

export { DEFAULT_SIZES, hasSizeTemplate } from './_lib/artwork-src.js';
