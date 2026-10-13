import { html } from 'lit';
import { TrackText } from '../track-text/index.js';
import { PlayerArtwork } from '@outbook/webcomponents-player-artwork';

export function TrackInfo({ track = {}, indexSelected, literals = {} }) {
  const hasTrackInfo = Number.isInteger(indexSelected);
  const artwork = hasTrackInfo && track.artwork ? track.artwork : undefined;
  return html`
    <div class="track-info">
      <div class="track-info__inner">
        ${PlayerArtwork({
          src: artwork,
          sources: [
            {
              media: '(min-width: 768px)',
              sizes: [384]
            },
            {
              media: '(min-width: 0px)',
              sizes: [96]
            }
          ],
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
