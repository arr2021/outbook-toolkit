import { html } from 'lit';
import { TrackText } from '../track-text/index.js';
import { playerGetArtwork } from '@outbook/player-get-artwork';
import { PlayerArtwork } from '@outbook/webcomponents-player-artwork';

export function TrackInfo({ track = {}, indexSelected, literals = {} }) {
  const hasTrackInfo = Number.isInteger(indexSelected);
  const artwork =
    hasTrackInfo && track.artwork
      ? {
          src1x: playerGetArtwork({ src: track.artwork, size: 256 }),
          src2x: playerGetArtwork({ src: track.artwork, size: 512 })
        }
      : undefined;
  return html`
    <div class="track-info">
      <div class="track-info__inner">
        ${PlayerArtwork({
          ...artwork,
          extraClasses: 'track-info__image'
        })}
        <div class="track-info__data">
          ${
            hasTrackInfo
              ? TrackText({
                  title: track.title,
                  artist: track.artist,
                  album: track.album,
                  hasTrackInfo
                })
              : TrackText({ title: literals.noPlaying, hasTrackInfo })
          }
        </div>
      </div>
    </div>
  `;
}
