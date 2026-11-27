import { html } from 'lit';
import {
  readable as formatTime,
  iso as formatTimeDuration
} from '@outbook/format-time';

export function ItemDuration({ duration }) {
  return html`
    <time class="text-s" datetime="${formatTimeDuration(duration)}">
      ${formatTime(duration)}
    </time>
  `;
}
