import { describe, test, expect } from 'vitest';
import { formatFileSize } from './format-file-size.js';

const tests = [
  {
    input: 500,
    output: '500 B',
    name: 'bytes'
  },
  {
    input: 2048,
    output: '2 KB',
    name: 'kilobytes'
  },
  {
    input: 345000,
    output: '336.91 KB',
    name: 'kilobytes with decimals'
  },
  {
    input: 1048576,
    output: '1 MB',
    name: 'megabytes'
  },
  {
    input: 3450000,
    output: '3.29 MB',
    name: 'megabytes with decimals'
  },
  {
    input: 1073741824,
    output: '1 GB',
    name: 'gigabytes'
  }
];

describe('format sizes', () => {
  tests.forEach(item => {
    test(item.name, () => {
      expect(formatFileSize({ size: item.input })).toEqual(item.output);
    });
  });
});
