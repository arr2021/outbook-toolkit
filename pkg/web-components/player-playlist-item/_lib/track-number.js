export function trackNumber(track) {
  const value = Number.parseInt(String(track ?? ''), 10);

  if (!Number.isFinite(value) || value < 0) {
    return '00';
  }

  return String(value).padStart(2, '0');
}
