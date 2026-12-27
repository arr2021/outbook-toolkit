import { strPadLeft } from './pad-left.js';

export function base(time) {
  time = Math.floor(time);
  if (!Number.isFinite(time)) {
    time = 0;
  }
  const hours = Math.floor(time / 3600);
  time = time - hours * 3600;
  const minutes = Math.floor(time / 60);
  const seconds = time - minutes * 60;

  return {
    iso: `PT${hours ? `${hours}H` : ''}${minutes}M${seconds}S`,
    readable: `${hours ? `${hours}:` : ''}${strPadLeft(
      minutes,
      '0',
      2
    )}:${strPadLeft(seconds, '0', 2)}`
  };
}
