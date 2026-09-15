import { describe, expect, test } from 'vitest';
import { getDisableComment } from './get-disable-comment.js';

describe('getDisableComment', () => {
  test('defaults to oxlint', () => {
    expect(getDisableComment()).toBe('/* oxlint-disable */');
  });

  test('returns an eslint disable comment when eslint is requested', () => {
    expect(getDisableComment('eslint')).toBe('/* eslint-disable */');
  });

  test('falls back to oxlint for unsupported values', () => {
    expect(getDisableComment('stylelint')).toBe('/* oxlint-disable */');
  });
});
