import type { Camelot } from './types';

export const CAMELOT_KEYS: Camelot[] = [
  '1A','1B','2A','2B','3A','3B','4A','4B','5A','5B','6A','6B',
  '7A','7B','8A','8B','9A','9B','10A','10B','11A','11B','12A','12B'
];

function parse(c: Camelot): { num: number; letter: 'A' | 'B' } {
  const m = /^(\d+)([AB])$/.exec(c)!;
  return { num: parseInt(m[1], 10), letter: m[2] as 'A' | 'B' };
}

const wrap = (n: number) => ((n - 1 + 12) % 12) + 1;

/** Returns the set of harmonically compatible Camelot codes for a given key. */
export function compatibleKeys(c: Camelot): Camelot[] {
  const { num, letter } = parse(c);
  const same = `${num}${letter}` as Camelot;
  const up = `${wrap(num + 1)}${letter}` as Camelot;
  const down = `${wrap(num - 1)}${letter}` as Camelot;
  const rel = `${num}${letter === 'A' ? 'B' : 'A'}` as Camelot;
  return [same, up, down, rel];
}

/** Score 0..1 — how harmonically compatible two keys are. */
export function keyCompat(a: Camelot, b: Camelot): number {
  if (a === b) return 1.0;
  const set = compatibleKeys(a);
  if (set.includes(b)) return 0.85;

  // "Energy boost" — same number, switch letter handled above.
  // +/- 7 semitones (energy boost mix) = same letter, +7 numbers
  const A = parse(a), B = parse(b);
  if (A.letter === B.letter && (Math.abs(A.num - B.num) === 7 || Math.abs(A.num - B.num) === 5)) return 0.55;
  if (A.letter === B.letter && Math.abs(A.num - B.num) === 2) return 0.4;
  return 0.15;
}

/** Returns Camelot wheel coordinates for visualization (cx, cy on 100x100 canvas). */
export function wheelCoord(c: Camelot, radiusOuter = 46, radiusInner = 30, center = 50) {
  const { num, letter } = parse(c);
  // Position 12 at the top, going clockwise.
  const angle = ((num - 1) / 12) * Math.PI * 2 - Math.PI / 2;
  const r = letter === 'B' ? radiusOuter : radiusInner;
  return { x: center + Math.cos(angle) * r, y: center + Math.sin(angle) * r, angle };
}
