import { describe, expect, test, vi } from 'vitest';

import {
  preventDefault,
  stopPropagation
} from './events.js';

describe('@outbook/stubs/events', () => {
  test('forwards event helper calls to the event object', () => {
    const event = {
      preventDefault: vi.fn(),
      stopPropagation: vi.fn()
    };

    preventDefault(event);
    stopPropagation(event);

    expect(event.preventDefault).toHaveBeenCalledTimes(1);
    expect(event.stopPropagation).toHaveBeenCalledTimes(1);
  });
});
