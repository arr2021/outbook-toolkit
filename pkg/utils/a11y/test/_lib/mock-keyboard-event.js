import { vi } from 'vitest';

export function mockKeyboardEvent(key) {
  return {
    key,
    preventDefault: vi.fn() // Jest spy –> lets verify calls
  };
}
