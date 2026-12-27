import { afterEach, describe, expect, it, vi } from 'vitest';
import './type-title.js';

afterEach(() => {
  vi.unstubAllEnvs();
  document.body.replaceChildren();
});

describe('outbook-type-title', () => {
  it('keeps the calendar day of date-only values west of UTC', async () => {
    vi.stubEnv('TZ', 'America/New_York');
    const element = document.createElement('outbook-type-title');
    element.date = '2026-08-27';
    document.body.append(element);
    await element.updateComplete;

    expect(element.shadowRoot.querySelector('time').textContent).toContain(
      '27'
    );
  });
});
