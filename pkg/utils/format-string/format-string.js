export function formatString(template, values = [], named = {}) {
  // Single pass: inserted values are never parsed as placeholders
  return template.replace(/\[(\d+)]|\{(\w+)}/g, (_, index, key) => {
    const val = index !== undefined ? values[parseInt(index, 10)] : named[key];
    return val != null ? String(val) : '';
  });
}
