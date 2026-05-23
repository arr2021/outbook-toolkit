import { html } from 'lit';
import { Link } from '../../ui/link.js';
import '@outbook/webcomponents-type-hero';

export function ViewDashboard() {
  return html`
    <div class="py-4 mb-4">
      <p>
        <outbook-type-hero
          primary="This is"
          secondary="Outbook Toolkit"
        ></outbook-type-hero>
      </p>
    </div>
    <p class="mb-4">Check the web-components:</p>
    <ul>
      <li class="mb-4">
        ${Link({ text: 'outbook-player', url: '/components/player' })}
      </li>
    </ul>
  `;
}
