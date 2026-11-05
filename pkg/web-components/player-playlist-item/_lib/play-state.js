import { html, nothing } from 'lit';
import { TypeIcon } from '@outbook/webcomponents-type-icon';
import { play_arrow, pause } from '@outbook/icons';

export function playState({ playState, isPlaying, literals }) {
  return isPlaying
    ? html`
        <div
          class="player-playlist__item-block player-playlist__item-playing-icon"
        >
          ${TypeIcon({
            icon:
              playState === 'playing'
                ? 'play_arrow'
                : playState === 'paused'
                  ? 'pause'
                  : '',
            icons: { play_arrow, pause },
            extraClasses: 'player-playlist__item-playing-icon-inner'
          })}
          <span class="sr-only">
            ${
              playState === 'playing'
                ? literals.statusPlaying
                : playState === 'paused'
                  ? literals.statusPaused
                  : ''
            }
          </span>
        </div>
      `
    : nothing;
}
