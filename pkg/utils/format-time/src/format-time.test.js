import { describe, test, expect } from 'vitest';
import { iso, readable } from './format-time.js';

describe('readable', () => {
  test('equal 04:05', () => {
    expect(readable(245)).toEqual('04:05');
  });
});

describe('iso', () => {
  test('equal PT4M5S', () => {
    expect(iso(245)).toEqual('PT4M5S');
  });
});
