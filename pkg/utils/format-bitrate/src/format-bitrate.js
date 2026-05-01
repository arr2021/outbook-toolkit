/**
 * Formats a bitrate (bits per second) into a human‑readable string.
 *
 * @param {Object} param0
 * @param {number|string} param0.bitrate - Bitrate in bits per second.
 * @param {Object} [options]
 * @param {number} [options.threshold=1_000_000] - Switch point between Kbps and Mbps.
 * @param {boolean} [options.useBinary=false] - If true, uses 1024‑based units (Kibps/Mibps).
 * @param {string|string[]} [options.locale] - BCP 47 locale tag(s) for number formatting.
 *   Defaults to the runtime's locale when omitted.
 * @returns {string|null} Formatted string (e.g. "123.45 Kbps") or null for invalid input.
 */
export function formatBitrate(
  { bitrate },
  { threshold = 1_000_000, useBinary = false, locale } = {}
) {

  // check missing or clearly‑invalid values
  if (bitrate === null || bitrate === undefined) {
    return null;
  }
  if (typeof bitrate === 'string' && bitrate.trim() === '') {
    return null;
  }

  // Convert to a finite number first
  const raw = Number(bitrate);
  if (!Number.isFinite(raw) || raw < 0) {
    // Negative bitrates rarely make sense in UI; treat them as invalid
    return null;
  }

  // choose divisor based on decimal (1000) vs binary (1024) mode
  const divisor = useBinary ? 1024 : 1000;

  // in binary mode the natural "megabit" boundary is divisor^2 bits
  const effectiveThreshold = useBinary ? Math.pow(divisor, 2) : threshold;

  // decide unit to display
  const isMegabit = raw >= effectiveThreshold;
  const rawValue = isMegabit
    ? raw / Math.pow(divisor, 2) // Mbps or Mibps
    : raw / divisor; // Kbps or Kibps

  // locale‑aware formatting with two fractional digits
  const formatted = new Intl.NumberFormat(locale, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(rawValue);

  const unit = isMegabit
    ? useBinary
      ? 'Mibps'
      : 'Mbps'
    : useBinary
      ? 'Kibps'
      : 'Kbps';
  return `${formatted} ${unit}`;
}
