export function playerGetArtwork(data) {
  if (!data || typeof data !== 'object') {
    return undefined;
  }

  const { artwork, size, density } = data;
  if (typeof artwork !== 'string' || !artwork.trim()) {
    return undefined;
  }

  const values = { size, density };
  const placeholders = /\[(size|density)\]/g;
  let missing = false;
  const url = artwork.trim().replace(placeholders, (_, key) => {
    const value = values[key];
    if (value === undefined || value === null || `${value}`.trim() === '') {
      missing = true;
      return '';
    }
    return encodeURIComponent(`${value}`.trim());
  });

  return missing ? undefined : url;
}
