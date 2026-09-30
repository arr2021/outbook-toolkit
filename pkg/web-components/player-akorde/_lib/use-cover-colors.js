// use-cover-colors.js

import { useEffect, useState } from 'haunted';
import { playerGetArtwork } from '@outbook/player-get-artwork';
import { emptyBackground, getBackgroundColor } from './get-background-color.js';

// Bar and panel render concurrently for the same track; share one
// extraction per cover instead of running color.js twice.
const colorsByCover = new Map();

function loadCoverColors(coverUrl) {
  if (!colorsByCover.has(coverUrl)) {
    colorsByCover.set(coverUrl, getBackgroundColor(coverUrl));
  }
  return colorsByCover.get(coverUrl);
}

/**
 * Returns the `--akorde--main-color-*` custom property block extracted
 * from the current track cover, or an empty string while unavailable.
 *
 * @param {string} [artwork] track artwork template URL (may contain `[size]`)
 * @returns {string} CSS declarations block
 */
export function useCoverColors(artwork) {
  const coverUrl = artwork
    ? playerGetArtwork({ src: artwork, size: 48 })
    : null;
  const [colors, setColors] = useState(emptyBackground);

  useEffect(() => {
    let isActive = true;

    if (!coverUrl) {
      setColors(emptyBackground);
      return () => {
        isActive = false;
      };
    }

    loadCoverColors(coverUrl).then(colorString => {
      if (isActive) {
        setColors(colorString);
      }
    });

    return () => {
      isActive = false;
    };
  }, [coverUrl]);

  return colors;
}
