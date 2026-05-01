import { describe, test, expect } from '@jest/globals';
import { formatBitrate } from './format-bitrate.js';

describe('formatBitrate – decimal (default) mode', () => {
  test('formats sub‑megabit values as Kbps', () => {
    expect(formatBitrate({ bitrate: 12345 })).toBe('12.35 Kbps');
    // With decimal rounding the value 999 999 bits becomes 1 000.00 Kbps
    expect(formatBitrate({ bitrate: '999999' })).toBe('1,000.00 Kbps');
  });

  test('formats megabit and above values as Mbps', () => {
    expect(formatBitrate({ bitrate: 1_000_000 })).toBe('1.00 Mbps');
    expect(formatBitrate({ bitrate: 2_345_678 })).toBe('2.35 Mbps');
  });

  test('handles numeric strings gracefully', () => {
    expect(formatBitrate({ bitrate: '2500' })).toBe('2.50 Kbps');
  });

  test('returns null for non‑numeric input', () => {
    expect(formatBitrate({ bitrate: 'abc' })).toBeNull();
    expect(formatBitrate({ bitrate: undefined })).toBeNull();
    expect(formatBitrate({ bitrate: null })).toBeNull();
  });

  test('rejects Infinity and -Infinity', () => {
    expect(formatBitrate({ bitrate: Infinity })).toBeNull();
    expect(formatBitrate({ bitrate: -Infinity })).toBeNull();
  });

  test('rejects negative numbers', () => {
    expect(formatBitrate({ bitrate: -5000 })).toBeNull();
  });
});

describe('formatBitrate – binary mode (useBinary:true)', () => {
  const opts = { useBinary: true };

  test('uses 1024‑based divisors', () => {
    // 1 024 000 bits < 1 048 576 (binary megabit) → stays in Kibps
    expect(formatBitrate({ bitrate: 1_024_000 }, opts)).toBe('1,000.00 Kibps');
    // Exactly 1 048 576 bits → first binary megabit
    expect(formatBitrate({ bitrate: 1_048_576 }, opts)).toBe('1.00 Mibps');
  });
});

describe('formatBitrate – custom threshold', () => {
  test('allows a lower switch point', () => {
    const opts = { threshold: 500_000 };
    expect(formatBitrate({ bitrate: 600_000 }, opts)).toBe('0.60 Mbps');
    expect(formatBitrate({ bitrate: 400_000 }, opts)).toBe('400.00 Kbps');
  });
});

describe('custom - file size 345000 bits', () => {
  test('equal 345.10 Kbps', () => {
    expect(formatBitrate({ bitrate: 345100 }, {})).toEqual('345.10 Kbps');
  });
});

describe('custom - file size 3450000 bits', () => {
  test('equal 3.45 Mbps', () => {
    expect(formatBitrate({ bitrate: 3450000 }, {})).toEqual('3.45 Mbps');
  });
});
