import { html } from 'lit';
import { Link } from '../../ui/link.js';

export function ViewDashboard() {
  return html`
    <p class="mb-4">
      ${Link({ text: 'outbook-player', url: '/components/player' })}
    </p>
  `;
}
