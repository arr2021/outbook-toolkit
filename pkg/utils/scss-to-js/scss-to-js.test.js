// @vitest-environment node
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { scssToJs } from './scss-to-js.js';

describe('scssToJs', () => {
  let dir;

  beforeEach(() => {
    dir = mkdtempSync(path.join(import.meta.dirname, '.fixture-'));
    vi.spyOn(console, 'log').mockImplementation(() => {});
    vi.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    rmSync(dir, { recursive: true, force: true });
    vi.restoreAllMocks();
  });

  test('keeps backslashes, backticks and ${ in the generated CSS', async () => {
    writeFileSync(
      path.join(dir, 'a.style.scss'),
      'a::before { content: "\\f101 ` ${x}"; }'
    );

    await scssToJs({ entryPattern: `${dir}/*.style.scss` });
    const { default: style } = await import(
      /* @vite-ignore */ path.join(dir, 'a.style.js')
    );

    // Sass drops the optional space that terminates the hex escape
    expect(style.cssText).toContain('"\\f101` ${x}"');
  });

  test('rejects on compile errors outside watch mode', async () => {
    writeFileSync(path.join(dir, 'b.style.scss'), 'a { color: $missing; }');

    await expect(
      scssToJs({ entryPattern: `${dir}/*.style.scss` })
    ).rejects.toThrow('b.style.scss');
  });
});
