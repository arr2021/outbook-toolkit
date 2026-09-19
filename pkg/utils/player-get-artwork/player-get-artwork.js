export function playerGetArtwork(data) {
  if (!data || typeof data !== 'object') {
    return undefined;
  }

  const { path = '', extension, name } = data;
  if (typeof name !== 'string' || !name.trim()) {
    return undefined;
  }

  const normalizedName = name.trim();
  const fileName =
    typeof extension === 'string' && extension.trim()
      ? `${normalizedName}.${extension.trim().replace(/^\./, '')}`
      : normalizedName;
  const normalizedPath =
    typeof path === 'string' && path !== '/' ? path.replace(/\/+$/, '') : path;

  return normalizedPath
    ? `${normalizedPath}${normalizedPath === '/' ? '' : '/'}${fileName}`
    : fileName;
}
