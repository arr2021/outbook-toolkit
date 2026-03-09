export function filterOptions(options = [], filter, exclude = []) {
  const query = String(filter || '').toLowerCase();
  return options.filter(({ label }) => {
    return label.toLowerCase().startsWith(query) && !exclude.includes(label);
  });
}
