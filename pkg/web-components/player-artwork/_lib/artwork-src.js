export const DEFAULT_SIZES = [48, 96, 128, 192, 256];

export function hasSizeTemplate(src) {
  return (
    typeof src === 'string' &&
    (src.includes('[size]') || src.includes('[density]'))
  );
}

export function buildArtworkUrl(template, size, density) {
  return template
    .replaceAll('[size]', String(size))
    .replaceAll('[density]', density);
}

export function buildArtworkSrcSet(template, sizes = DEFAULT_SIZES) {
  if (!hasSizeTemplate(template)) {
    return template ? `${template} 1x` : '';
  }

  const byWidth = new Map();
  for (const size of sizes) {
    if (!byWidth.has(size)) {
      byWidth.set(size, buildArtworkUrl(template, size, '1x'));
    }
    const width2x = size * 2;
    if (!byWidth.has(width2x)) {
      byWidth.set(width2x, buildArtworkUrl(template, size, '2x'));
    }
  }

  return [...byWidth.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([width, url]) => `${url} ${width}w`)
    .join(', ');
}

export function buildArtworkFallbackUrl(template, sizes = DEFAULT_SIZES) {
  if (!hasSizeTemplate(template)) return template;
  const [baseSize] = sizes?.length ? sizes : DEFAULT_SIZES;
  return buildArtworkUrl(template, baseSize, '1x');
}
