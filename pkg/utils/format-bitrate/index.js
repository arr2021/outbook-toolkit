import { formatBitrate } from './src/format-bitrate.js';

export function formatBitrateDecimal({ bitrate }) {
  return formatBitrate({ bitrate }, { useBinary: false });
}

export function formatBitrateBinary({ bitrate }) {
  return formatBitrate({ bitrate }, { useBinary: true });
}
