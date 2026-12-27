export function getReferencedText(element, ids) {
  const root = element.getRootNode();
  const text = String(ids || '')
    .split(/\s+/)
    .map(id => id && root.getElementById?.(id)?.textContent.trim())
    .filter(Boolean)
    .join(' ');

  return text || undefined;
}
