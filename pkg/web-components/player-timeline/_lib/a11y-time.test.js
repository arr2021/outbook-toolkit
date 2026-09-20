// a11y-time.test.js
import { describe, it, expect } from 'vitest';
import { a11yTime } from './a11y-time';

const literals = {
  hour: 'hour',
  hours: 'hours',
  minute: 'minute',
  minutes: 'minutes',
  second: 'second',
  seconds: 'seconds'
};

describe('a11yTime', () => {
  describe('zero and sub-minute values', () => {
    it('formats 0 seconds', () => {
      expect(a11yTime({ time: 0, literals })).toBe('0 seconds');
    });

    it('formats 1 second (singular)', () => {
      expect(a11yTime({ time: 1, literals })).toBe('1 second');
    });

    it('formats multiple seconds (plural)', () => {
      expect(a11yTime({ time: 45, literals })).toBe('45 seconds');
    });

    it('formats exactly 59 seconds', () => {
      expect(a11yTime({ time: 59, literals })).toBe('59 seconds');
    });
  });

  describe('minutes', () => {
    it('formats exactly 1 minute (no seconds part)', () => {
      expect(a11yTime({ time: 60, literals })).toBe('1 minute 0 seconds');
    });

    it('formats 1 minute and 1 second', () => {
      expect(a11yTime({ time: 61, literals })).toBe('1 minute 1 second');
    });

    it('formats multiple minutes (plural)', () => {
      expect(a11yTime({ time: 120, literals })).toBe('2 minutes 0 seconds');
    });

    it('formats minutes and seconds', () => {
      expect(a11yTime({ time: 125, literals })).toBe('2 minutes 5 seconds');
    });

    it('formats just under an hour', () => {
      expect(a11yTime({ time: 3599, literals })).toBe('59 minutes 59 seconds');
    });
  });

  describe('hours', () => {
    it('formats exactly 1 hour', () => {
      expect(a11yTime({ time: 3600, literals })).toBe('1 hour 0 seconds');
    });

    it('formats 1 hour 1 minute 1 second (all singular)', () => {
      expect(a11yTime({ time: 3661, literals })).toBe(
        '1 hour 1 minute 1 second'
      );
    });

    it('formats multiple hours (plural)', () => {
      expect(a11yTime({ time: 7200, literals })).toBe('2 hours 0 seconds');
    });

    it('formats hours, minutes and seconds', () => {
      expect(a11yTime({ time: 3661 + 120, literals })).toBe(
        '1 hour 3 minutes 1 second'
      );
    });

    it('omits minutes when zero but keeps seconds', () => {
      expect(a11yTime({ time: 3605, literals })).toBe('1 hour 5 seconds');
    });

    it('handles large values', () => {
      // 100 hours, 30 minutes, 15 seconds
      const time = 100 * 3600 + 30 * 60 + 15;
      expect(a11yTime({ time, literals })).toBe(
        '100 hours 30 minutes 15 seconds'
      );
    });
  });

  describe('flooring fractional input', () => {
    it('floors fractional seconds down', () => {
      expect(a11yTime({ time: 59.9, literals })).toBe('59 seconds');
    });

    it('floors 0.99 to 0', () => {
      expect(a11yTime({ time: 0.99, literals })).toBe('0 seconds');
    });

    it('floors fractional minutes', () => {
      expect(a11yTime({ time: 125.7, literals })).toBe('2 minutes 5 seconds');
    });
  });

  describe('custom literals', () => {
    it('uses provided localized literals', () => {
      const es = {
        hour: 'hora',
        hours: 'horas',
        minute: 'minuto',
        minutes: 'minutos',
        second: 'segundo',
        seconds: 'segundos'
      };
      expect(a11yTime({ time: 3661, literals: es })).toBe(
        '1 hora 1 minuto 1 segundo'
      );
      expect(a11yTime({ time: 7261, literals: es })).toBe(
        '2 horas 1 minuto 1 segundo'
      );
    });
  });

  describe('output shape', () => {
    it('always includes the seconds segment', () => {
      expect(a11yTime({ time: 60, literals })).toMatch(/seconds$/);
      expect(a11yTime({ time: 3600, literals })).toMatch(/seconds$/);
    });

    it('joins parts with single spaces', () => {
      const out = a11yTime({ time: 3661, literals });
      expect(out).toBe('1 hour 1 minute 1 second');
      expect(out.split(' ')).toHaveLength(6);
    });
  });
});
