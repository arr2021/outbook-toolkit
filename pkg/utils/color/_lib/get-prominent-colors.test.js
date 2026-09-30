// get-prominent-colors.test.js

import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

// Mock color.js BEFORE importing the module under test
vi.mock('color.js', () => ({
  prominent: vi.fn()
}));

// Mock the pure helpers so we test only the orchestration logic
vi.mock('./rgb-to-hex.js', () => ({
  rgbToHex: vi.fn(
    ({ r, g, b }) =>
      `#${[r, g, b].map(v => v.toString(16).padStart(2, '0')).join('')}`
  )
}));

vi.mock('./order-by-luminance.js', () => ({
  orderByLuminance: vi.fn(colors => colors)
}));

import { prominent } from 'color.js';
import { rgbToHex } from './rgb-to-hex.js';
import { orderByLuminance } from './order-by-luminance.js';
import { getProminentColors, emptyBackground } from './get-prominent-colors.js';

describe('getProminentColors', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('returns emptyBackground when src is missing', async () => {
    await expect(getProminentColors()).resolves.toBe(emptyBackground);
    await expect(getProminentColors('')).resolves.toBe(emptyBackground);
    await expect(getProminentColors(null)).resolves.toBe(emptyBackground);
    expect(prominent).not.toHaveBeenCalled();
  });

  it('calls prominent with the default options', async () => {
    prominent.mockResolvedValue([[255, 0, 0]]);

    await getProminentColors('https://example.com/photo.jpg');

    expect(prominent).toHaveBeenCalledTimes(1);
    expect(prominent).toHaveBeenCalledWith('https://example.com/photo.jpg', {
      amount: 5,
      format: 'rgb',
      group: 40,
      sample: 10
    });
  });

  it('merges custom options into the prominent call', async () => {
    prominent.mockResolvedValue([[255, 0, 0]]);

    await getProminentColors('photo.jpg', { amount: 3, group: 20, sample: 50 });

    expect(prominent).toHaveBeenCalledWith('photo.jpg', {
      amount: 3,
      format: 'rgb',
      group: 20,
      sample: 50
    });
  });

  it('converts each rgb tuple to a CSS custom property line with the default prefix', async () => {
    prominent.mockResolvedValue([
      [255, 0, 0],
      [0, 255, 0]
    ]);

    const result = await getProminentColors('photo.jpg');

    expect(result).toBe(
      [
        '--prominent-color-0: #ff0000;',
        '--prominent-color-1: #00ff00;'
      ].join('\n')
    );
  });

  it('uses a custom property prefix when provided', async () => {
    prominent.mockResolvedValue([
      [255, 0, 0],
      [0, 255, 0]
    ]);

    const result = await getProminentColors('photo.jpg', {
      prefix: '--hero--main-color'
    });

    expect(result).toBe(
      [
        '--hero--main-color-0: #ff0000;',
        '--hero--main-color-1: #00ff00;'
      ].join('\n')
    );
  });

  it('passes rgb objects to orderByLuminance', async () => {
    prominent.mockResolvedValue([
      [10, 20, 30],
      [40, 50, 60]
    ]);

    await getProminentColors('photo.jpg');

    expect(orderByLuminance).toHaveBeenCalledWith([
      { r: 10, g: 20, b: 30 },
      { r: 40, g: 50, b: 60 }
    ]);
  });

  it('returns colors in the order given by orderByLuminance', async () => {
    prominent.mockResolvedValue([
      [255, 255, 255], // bright
      [0, 0, 0] // dark
    ]);
    orderByLuminance.mockReturnValueOnce([
      { r: 0, g: 0, b: 0 },
      { r: 255, g: 255, b: 255 }
    ]);

    const result = await getProminentColors('photo.jpg');

    expect(result).toBe(
      [
        '--prominent-color-0: #000000;',
        '--prominent-color-1: #ffffff;'
      ].join('\n')
    );
    expect(rgbToHex).toHaveBeenCalledTimes(2);
  });

  it('returns emptyBackground when prominent rejects', async () => {
    prominent.mockRejectedValue(new Error('network'));
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});

    await expect(getProminentColors('bad.jpg')).resolves.toBe(emptyBackground);
    expect(warn).toHaveBeenCalledOnce();
  });

  it('handles an empty color list', async () => {
    prominent.mockResolvedValue([]);

    await expect(getProminentColors('photo.jpg')).resolves.toBe('');
  });
});
