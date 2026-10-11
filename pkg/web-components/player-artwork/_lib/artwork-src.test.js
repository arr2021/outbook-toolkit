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
    expect(buildArtworkUrl(template, 48, '1x')).toBe('/artwork/48/1x/cover.jpg');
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
      buildArtworkUrl('/cdn/[size]/[density]/[size]/[density]/cover.jpg', 96, '2x')
    ).toBe('/cdn/96/2x/96/2x/cover.jpg');
  });

  it('coerces numeric string sizes', () => {
    expect(buildArtworkUrl(template, '64', '1x')).toBe('/artwork/64/1x/cover.jpg');
  });

  it('returns templates without placeholders unchanged', () => {
    expect(buildArtworkUrl('/cdn/cover.jpg', 192, '1x')).toBe('/cdn/cover.jpg');
  });
});

describe('buildArtworkSrcSet', () => {
  it('uses the same [size] slot for 1x and 2x with doubled width descriptor', () => {
    expect(buildArtworkSrcSet(template, [96])).toBe(
      '/artwork/96/1x/cover.jpg 96w, /artwork/96/2x/cover.jpg 192w'
    );
  });

  it('dedupes widths when 2x of one size collides with 1x of another', () => {
    const srcset = buildArtworkSrcSet(template, [96, 192]);
    expect(srcset).toBe(
      [
        '/artwork/96/1x/cover.jpg 96w',
        '/artwork/96/2x/cover.jpg 192w',
        '/artwork/192/2x/cover.jpg 384w'
      ].join(', ')
    );
  });

  it('uses default base sizes when omitted', () => {
    const srcset = buildArtworkSrcSet(template);
    expect(DEFAULT_SIZES).toEqual([48, 96, 128, 192, 256]);
    expect(srcset).toBe(
      [
        '/artwork/48/1x/cover.jpg 48w',
        '/artwork/48/2x/cover.jpg 96w',
        '/artwork/128/1x/cover.jpg 128w',
        '/artwork/96/2x/cover.jpg 192w',
        '/artwork/128/2x/cover.jpg 256w',
        '/artwork/192/2x/cover.jpg 384w',
        '/artwork/256/2x/cover.jpg 512w'
      ].join(', ')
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
