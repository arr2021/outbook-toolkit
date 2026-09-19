import { html } from 'lit';
import {
  readable as formatTime,
  iso as formatTimeDuration
} from '@outbook/format-time';

export function ItemDuration({ duration }) {
  return html`
    <time
      class="player-playlist__item-block track-text__item size-small"
      datetime="${formatTimeDuration(duration)}"
    >
      ${formatTime(duration)}
    </time>
  `;
}
