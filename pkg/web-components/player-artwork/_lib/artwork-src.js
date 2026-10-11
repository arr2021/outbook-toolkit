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

  const url1x = buildArtworkUrl(template, sizes[0], '1x');
  const url2x = buildArtworkUrl(template, sizes[0], '2x');

  return `${url1x} 1x, ${url2x} 2x`;
}

export function buildArtworkFallbackUrl(template, sizes = DEFAULT_SIZES) {
  if (!hasSizeTemplate(template)) return template;
  const [baseSize] = sizes?.length ? sizes : DEFAULT_SIZES;
  return buildArtworkUrl(template, baseSize, '1x');
}
