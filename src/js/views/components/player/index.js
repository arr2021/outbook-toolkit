import { html } from 'lit';
import { virtual, useState } from 'haunted';
import '@outbook/webcomponents-player';
import '@outbook/webcomponents-color-switch';
import { palettes } from '@outbook/colorful';
import { defaultPlaylist } from '../../../../../pkg/web-components/player/_stories/_lib/playlists.js';

const { oklch } = palettes;

const colorItems = [
  { name: 'Neutral', value: 'neutral', code: oklch.neutral['500'] },
  { name: 'Emerald', value: 'emerald', code: oklch.emerald['500'] },
  { name: 'Sky', value: 'sky', code: oklch.sky['500'] },
  { name: 'Indigo', value: 'indigo', code: oklch.indigo['500'] }
];

export const ViewComponentPlayer = virtual(() => {
  const [selectedAccent, setSelectedAccent] = useState('neutral');

  function handleColorSwitchChange(event) {
    setSelectedAccent(event.detail.value);
  }

  return html`
    <div class="mb-10">
      <outbook-color-switch
        label="Choose a color"
        .items="${colorItems}"
        selected-value="${selectedAccent}"
        @color-change="${handleColorSwitchChange}"
      ></outbook-color-switch>
    </div>

    <div
      class="rounded-lg relative overflow-hidden shadow-2xl accent-${selectedAccent}"
    >
      <outbook-player .playlist="${defaultPlaylist}"></outbook-player>
    </div>
  `;
});
