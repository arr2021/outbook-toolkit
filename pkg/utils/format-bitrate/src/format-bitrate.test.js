import { describe, test, expect } from 'vitest';
import { formatBitrate } from './format-bitrate.js';

const locale = 'en-US';
const defaultOpts = { locale };

describe('formatBitrate – decimal (default) mode', () => {
  test('formats sub‑megabit values as Kbps', () => {
    expect(formatBitrate({ bitrate: 12345 }, defaultOpts)).toBe('12.35 Kbps');
    // With decimal rounding the value 999 999 bits becomes 1 000.00 Kbps
    expect(formatBitrate({ bitrate: '999999' }, defaultOpts)).toBe(
      '1,000.00 Kbps'
    );
    expect(formatBitrate({ bitrate: '999999' }, { locale: 'es-ES' })).toBe(
      '1000,00 Kbps'
    );
  });

  test('formats megabit and above values as Mbps', () => {
    expect(formatBitrate({ bitrate: 1_000_000 }, defaultOpts)).toBe(
      '1.00 Mbps'
    );
    expect(formatBitrate({ bitrate: 2_345_678 }, defaultOpts)).toBe(
      '2.35 Mbps'
    );
    expect(formatBitrate({ bitrate: 2_345_678 }, { locale: 'es-ES' })).toBe(
      '2,35 Mbps'
    );
  });

  test('handles numeric strings gracefully', () => {
    expect(formatBitrate({ bitrate: '2500' }, defaultOpts)).toBe('2.50 Kbps');
  });

  test('returns null for non‑numeric input', () => {
    expect(formatBitrate({ bitrate: 'abc' }, defaultOpts)).toBeNull();
    expect(formatBitrate({ bitrate: undefined }, defaultOpts)).toBeNull();
    expect(formatBitrate({ bitrate: null }, defaultOpts)).toBeNull();
  });

  test('rejects Infinity and -Infinity', () => {
    expect(formatBitrate({ bitrate: Infinity }, defaultOpts)).toBeNull();
    expect(formatBitrate({ bitrate: -Infinity }, defaultOpts)).toBeNull();
  });

  test('rejects negative numbers', () => {
    expect(formatBitrate({ bitrate: -5000 }, defaultOpts)).toBeNull();
  });
});

describe('formatBitrate – binary mode (useBinary:true)', () => {
  const opts = { useBinary: true, locale };

  test('uses 1024‑based divisors', () => {
    // 1 024 000 bits < 1 048 576 (binary megabit) → stays in Kibps
    expect(formatBitrate({ bitrate: 1_024_000 }, opts)).toBe('1,000.00 Kibps');
    // Exactly 1 048 576 bits → first binary megabit
    expect(formatBitrate({ bitrate: 1_048_576 }, opts)).toBe('1.00 Mibps');
  });
});

describe('formatBitrate – custom threshold', () => {
  test('allows a lower switch point', () => {
    const opts = { threshold: 500_000, locale };
    expect(formatBitrate({ bitrate: 600_000 }, opts)).toBe('0.60 Mbps');
    expect(formatBitrate({ bitrate: 400_000 }, opts)).toBe('400.00 Kbps');
  });
});

describe('custom - file size 345000 bits', () => {
  test('equal 345.10 Kbps', () => {
    expect(formatBitrate({ bitrate: 345100 }, defaultOpts)).toEqual(
      '345.10 Kbps'
    );
  });
});

describe('custom - file size 3450000 bits', () => {
  test('equal 3.45 Mbps', () => {
    expect(formatBitrate({ bitrate: 3450000 }, defaultOpts)).toEqual(
      '3.45 Mbps'
    );
  });
});
