import { describe, expect, it, vi } from 'vitest';
import './player.js';

describe('outbook-player', () => {
  it('passes its language to the playlist items', async () => {
    const element = document.createElement('outbook-player');
    element.setAttribute('lang', 'es');
    element.playlist = [{ file: '/audio/track.mp3' }];
    document.body.appendChild(element);

    await vi.waitFor(() =>
      expect(
        element.shadowRoot
          .querySelector('outbook-player-playlist-item')
          ?.getAttribute('lang')
      ).toBe('es')
    );

    element.remove();
  });
});
