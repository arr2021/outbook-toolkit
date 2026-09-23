// player-get-artwork.js

export function playerGetArtwork({ src, size = 512 } = {}) {
  if (typeof src !== 'string' || src.length === 0) {
    return undefined;
  }

  if (!src.includes('[size]')) {
    return src;
  }

  return src.replaceAll('[size]', String(size));
}
