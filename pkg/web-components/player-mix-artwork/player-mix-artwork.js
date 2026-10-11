import { html, LitElement } from 'lit';
import { classMap } from 'lit/directives/class-map.js';
import { PlayerArtwork } from '@outbook/webcomponents-player-artwork';
import { shuffle } from '@outbook/shuffle';
import styleComponent from './_style/player-mix-artwork.style.js';
import { SIZES, DEFAULT_SIZE } from './_lib/constants.js';

class ComponentPlayerMixArtwork extends LitElement {
  static properties = {
    items: { type: Array },
    size: { type: Number }
  };

  static styles = styleComponent;

  constructor() {
    super();
    this.items = [];
    this.size = DEFAULT_SIZE;
  }

  render() {
    const size = SIZES.includes(this.size) ? this.size : DEFAULT_SIZE;
    const totalTiles = Math.pow(size, 2);
    const tiles = this.items.slice(0, totalTiles);
    while (tiles.length < totalTiles) {
      tiles.push({});
    }

    const mainClasses = classMap({
      'player-mix-artwork': true,
      [`size-${size}`]: SIZES.includes(size)
    });

    return html`
      <div class="${mainClasses}">
        ${shuffle(tiles).map(item => {
          return PlayerArtwork({
            src1x: item.src1x,
            src2x: item.src2x,
            sources: item.sources,
            naturalRatio: false,
            hasCrystal: false,
            extraClasses: 'player-mix-artwork__grid-item'
          });
        })}
      </div>
    `;
  }
}

if (!customElements.get('outbook-player-mix-artwork')) {
  customElements.define(
    'outbook-player-mix-artwork',
    ComponentPlayerMixArtwork
  );
}

export function PlayerMixArtwork({ items, size }) {
  return html`
    <outbook-player-mix-artwork
      .items="${items}"
      size="${size}"
    ></outbook-player-mix-artwork>
  `;
}
