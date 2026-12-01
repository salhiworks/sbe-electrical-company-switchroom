// Ampersand's colours. Two kinds, on purpose:
//  - ACCENTS colour buttons, links and the "on" state of the board. Every one
//    keeps white text readable on it and stays readable as text on the
//    faceplate white (WCAG AA, 4.5:1 or more; measured below) — the owner
//    picks one in the dashboard and cannot pick anything else.
//  - The amber indicator (--lamp in index.css) is fixed: it lights things on
//    the graphite panels only, where it reads at 9.5:1, never on white.

export const ACCENTS = [
  { value: '#9a4a1c', label: 'Copper' }, // 6.23:1 under white text, 5.66:1 on faceplate white
  { value: '#1f5a9a', label: 'Neutral blue' }, // 7.03:1 / 6.39:1
  { value: '#2b6a3c', label: 'Earth green' }, // 6.50:1 / 5.91:1
  { value: '#a8281f', label: 'Signal red' }, // 7.03:1 / 6.39:1
  { value: '#33373e', label: 'Graphite' }, // 11.95:1 / 10.86:1
] as const;

export const DEFAULT_ACCENT = ACCENTS[0].value;

/** A darker shade of an approved accent for hover and pressed states. */
export function accentHover(value: string): string {
  const n = parseInt(value.slice(1), 16);
  const ch = (shift: number) => Math.round(((n >> shift) & 255) * 0.8);
  return `#${[16, 8, 0].map((s) => ch(s).toString(16).padStart(2, '0')).join('')}`;
}
