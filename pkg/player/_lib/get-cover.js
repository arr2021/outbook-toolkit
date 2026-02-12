export function getCover(data) {
  const { path, extension, name } = data;
  return `${path}/${name}.${extension}`;
}
