import { describe, expect, it } from 'vitest';
import {
  DEFAULT_SIZES,
  hasSizeTemplate,
  buildArtworkUrl,
  buildArtworkSrcSet,
  buildArtworkFallbackUrl
} from './artwork-src.js';

const template = '/artwork/[size]/[density]/cover.jpg';

describe('hasSizeTemplate', () => {
  it('detects size and density placeholders', () => {
    expect(hasSizeTemplate(template)).toBe(true);
    expect(hasSizeTemplate('/artwork/[size]/cover.jpg')).toBe(true);
    expect(hasSizeTemplate('/artwork/[density]/cover.jpg')).toBe(true);
  });

  it('rejects plain urls and empty values', () => {
    expect(hasSizeTemplate('/artwork/192/cover.jpg')).toBe(false);
    expect(hasSizeTemplate('')).toBe(false);
    expect(hasSizeTemplate(undefined)).toBe(false);
  });
});

describe('buildArtworkUrl', () => {
  it('keeps the same size key for both densities', () => {
    expect(buildArtworkUrl(template, 192, '1x')).toBe(
      '/artwork/192/1x/cover.jpg'
    );
    expect(buildArtworkUrl(template, 192, '2x')).toBe(
      '/artwork/192/2x/cover.jpg'
    );
  });

  it('replaces size as a bare number without px suffix', () => {
    expect(buildArtworkUrl(template, 48, '1x')).toBe(
      '/artwork/48/1x/cover.jpg'
    );
    expect(buildArtworkUrl('/cdn/[size]/cover.jpg', 256, '1x')).toBe(
      '/cdn/256/cover.jpg'
    );
  });

  it('replaces only [size] when density is absent', () => {
    expect(buildArtworkUrl('/cdn/[size]/cover.jpg', 128, '2x')).toBe(
      '/cdn/128/cover.jpg'
    );
  });

  it('replaces only [density] when size is absent', () => {
    expect(buildArtworkUrl('/cdn/[density]/cover.jpg', 128, '2x')).toBe(
      '/cdn/2x/cover.jpg'
    );
  });

  it('replaces every occurrence of each placeholder', () => {
    expect(
      buildArtworkUrl(
        '/cdn/[size]/[density]/[size]/[density]/cover.jpg',
        96,
        '2x'
      )
    ).toBe('/cdn/96/2x/96/2x/cover.jpg');
  });

  it('coerces numeric string sizes', () => {
    expect(buildArtworkUrl(template, '64', '1x')).toBe(
      '/artwork/64/1x/cover.jpg'
    );
  });

  it('returns templates without placeholders unchanged', () => {
    expect(buildArtworkUrl('/cdn/cover.jpg', 192, '1x')).toBe('/cdn/cover.jpg');
  });
});

describe('buildArtworkSrcSet', () => {
  it('uses 1x and 2x density descriptors based on first size', () => {
    expect(buildArtworkSrcSet(template, [96])).toBe(
      '/artwork/96/1x/cover.jpg 1x, /artwork/96/2x/cover.jpg 2x'
    );
  });

  it('ignores additional sizes and uses only first size for 1x and 2x', () => {
    const srcset = buildArtworkSrcSet(template, [96, 192]);
    expect(srcset).toBe(
      '/artwork/96/1x/cover.jpg 1x, /artwork/96/2x/cover.jpg 2x'
    );
  });

  it('uses default first size (48) for 1x and 2x', () => {
    const srcset = buildArtworkSrcSet(template);
    expect(DEFAULT_SIZES).toEqual([48, 96, 128, 192, 256]);
    expect(srcset).toBe(
      '/artwork/48/1x/cover.jpg 1x, /artwork/48/2x/cover.jpg 2x'
    );
  });

  it('passes through plain urls as density descriptor', () => {
    expect(buildArtworkSrcSet('/artwork/192/cover.jpg')).toBe(
      '/artwork/192/cover.jpg 1x'
    );
    expect(buildArtworkSrcSet('')).toBe('');
  });
});

describe('buildArtworkFallbackUrl', () => {
  it('returns the smallest 1x url from a template', () => {
    expect(buildArtworkFallbackUrl(template, [192, 256])).toBe(
      '/artwork/192/1x/cover.jpg'
    );
  });

  it('returns plain urls unchanged', () => {
    expect(buildArtworkFallbackUrl('/artwork/cover.jpg')).toBe(
      '/artwork/cover.jpg'
    );
    expect(buildArtworkFallbackUrl(undefined)).toBeUndefined();
  });
});

describe('outbook-player-artwork', () => {
  it('disables natural-ratio on fallback artwork', async () => {
    await import('../player-artwork.js');
    const element = document.createElement('outbook-player-artwork');
    element.naturalRatio = true;
    element.imageFailed = true;
    document.body.appendChild(element);

    await element.updateComplete;

    const fallback = element.shadowRoot.querySelector(
      '.player-artwork--fallback'
    );
    expect(fallback.classList.contains('player-artwork--natural-ratio')).toBe(
      false
    );
    expect(element.hasAttribute('natural-ratio')).toBe(false);

    element.remove();
  });

  it('keeps the error fallback until the sources content changes', async () => {
    await import('../player-artwork.js');
    const element = document.createElement('outbook-player-artwork');
    element.src = template;
    element.sources = [{ sizes: [96] }];
    document.body.appendChild(element);
    await element.updateComplete;
    element.handleImageError();
    await element.updateComplete;

    element.sources = [{ sizes: [96] }];
    await element.updateComplete;
    expect(element.imageFailed).toBe(true);

    element.sources = [{ sizes: [192] }];
    await element.updateComplete;
    expect(element.imageFailed).toBe(false);

    element.remove();
  });
});
