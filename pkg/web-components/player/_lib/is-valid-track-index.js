export function isValidTrackIndex({ index, playlist }) {
  if (
    !Number.isInteger(index) ||
    !Array.isArray(playlist) ||
    index < 0 ||
    index >= playlist.length
  ) {
    return false;
  }

  const track = playlist[index];
  return (
    track &&
    typeof track === 'object' &&
    typeof track.file === 'string' &&
    track.file.trim().length > 0
  );
}
