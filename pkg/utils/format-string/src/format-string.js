export function formatString(template, values = [], named = {}) {
  return template
    .replace(/\[(\d+)]/g, (_, index) => {
      // Numbered placeholders: [0], [1], ...
      const val = values[parseInt(index, 10)];
      return val != null ? String(val) : '';
    })
    .replace(/\{(\w+)}/g, (_, key) => {
      // Named placeholders: {name}, {count}, ...
      const val = named[key];
      return val != null ? String(val) : '';
    });
}
