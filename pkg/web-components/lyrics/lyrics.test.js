import { afterEach, describe, expect, it, vi } from 'vitest';
import './lyrics.js';

afterEach(() => {
  vi.unstubAllGlobals();
  document.body.innerHTML = '';
});

describe('outbook-lyrics', () => {
  it('ignores a slow response for a replaced route', async () => {
    const requests = {};
    vi.stubGlobal(
      'fetch',
      vi.fn(
        (route, { signal }) =>
          new Promise(resolve => {
            requests[route] = {
              signal,
              respond: line =>
                resolve({ ok: true, text: async () => `[00:00.00]${line}` })
            };
          })
      )
    );
    const element = document.createElement('outbook-lyrics');
    element.route = '/old.lrc';
    document.body.appendChild(element);
    await vi.waitFor(() => expect(requests['/old.lrc']).toBeDefined());

    element.route = '/new.lrc';
    await vi.waitFor(() => expect(requests['/new.lrc']).toBeDefined());
    requests['/new.lrc'].respond('New line');
    const shown = () =>
      element.shadowRoot.querySelector('.lyrics__text')?.textContent;
    await vi.waitFor(() => expect(shown()).toBe('New line'));

    requests['/old.lrc'].respond('Old line');
    await new Promise(resolve => setTimeout(resolve, 50));

    expect(requests['/old.lrc'].signal.aborted).toBe(true);
    expect(shown()).toBe('New line');
  });
});
