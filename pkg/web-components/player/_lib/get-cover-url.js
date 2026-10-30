import { playerGetArtwork } from '@outbook/player-get-artwork';

export function getCoverUrl(track) {
  return (
    playerGetArtwork({
      artwork: track?.artwork,
      size: 48,
      density: '1x'
    }) || null
  );
}
