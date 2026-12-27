import { CORE_MEDIA_TYPES } from './core-media-types.js';

/**
 * Returns the MIME type for a given file extension.
 * Falls back to 'application/octet-stream' for unknown or invalid inputs.
 *
 * @param {string} ext - File extension (case‑insensitive, e.g., "mp3" or ".mp3").
 * @returns {string} Corresponding MIME type.
 */
export function mediaTypes(ext) {
  if (typeof ext !== 'string') return 'application/octet-stream';
  const normalized = ext.toLowerCase().replace(/^\./, '');
  return CORE_MEDIA_TYPES[normalized] ?? 'application/octet-stream';
}
