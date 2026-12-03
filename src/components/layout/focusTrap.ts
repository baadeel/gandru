/**
 * Index of the element that should receive focus when Tab (or Shift+Tab when `backwards`) is pressed on the
 * element at `index` inside a focus trap of `count` focusable elements, or `null` when the browser's own
 * Tab order already stays inside the trap. `index` is -1 when focus is not on one of the elements.
 */
export function focusTrapTarget(index: number, count: number, backwards: boolean): number | null {
  if (count === 0) return null;
  const first = 0;
  const last = count - 1;
  if (index === -1) return backwards ? last : first;
  if (backwards && index === first) return last;
  if (!backwards && index === last) return first;
  return null;
}
