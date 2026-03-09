import { SelectActions } from './constants.js';

export function getActionFromKey(event, menuOpen) {
  const { key, altKey, ctrlKey, metaKey } = event;

  if (!menuOpen && ['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(key)) {
    return SelectActions.Open;
  }
  if (key === 'Home') return SelectActions.First;
  if (key === 'End') return SelectActions.Last;
  if (
    key === 'Backspace' ||
    key === 'Clear' ||
    (key.length === 1 && key !== ' ' && !altKey && !ctrlKey && !metaKey)
  ) {
    return SelectActions.Type;
  }

  if (menuOpen) {
    if (key === 'ArrowUp' && altKey) return SelectActions.CloseSelect;
    if (key === 'ArrowDown' && !altKey) return SelectActions.Next;
    if (key === 'ArrowUp') return SelectActions.Previous;
    if (key === 'PageUp') return SelectActions.PageUp;
    if (key === 'PageDown') return SelectActions.PageDown;
    if (key === 'Escape') return SelectActions.Close;
    if (key === 'Enter' || key === ' ') return SelectActions.CloseSelect;
  }

  return null;
}
