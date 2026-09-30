import { html } from 'lit';
import { PlayerArtwork } from '@outbook/webcomponents-player-artwork';
import { playerGetArtwork } from '@outbook/player-get-artwork';

export function tmplInfo({
  name = 'akorde-player',
  size1x = 0,
  size2x = 0,
  artwork = '',
  textItems = []
}) {
  return html`
    <div class="${name}__artwork">
      ${PlayerArtwork({
        src1x: playerGetArtwork({
          src: artwork,
          size: size1x
        }),
        src2x: playerGetArtwork({
          src: artwork,
          size: size2x
        })
      })}
    </div>
    <div class="${name}__track-info-items" role="status" aria-live="polite">
      ${textItems.map(item => {
        return html`<div class="${name}__track-info-text">${item}</div>`;
      })}
    </div>
  `;
}
