import type { Song, EnergyShape } from './types';
import { keyCompat } from './camelot';

const BPM_TOLERANCE = 0.06; // ±6% pitch range
const PERFECT_BPM   = 0.02;

export function bpmCompat(a: number, b: number): number {
  const r = Math.abs(a - b) / a;
  if (r <= PERFECT_BPM) return 1.0;
  if (r <= BPM_TOLERANCE) return 0.85 - (r - PERFECT_BPM) * 8; // soft falloff
  // halftime / doubletime tricks
  if (Math.abs(a / 2 - b) / b < BPM_TOLERANCE) return 0.7;
  if (Math.abs(a * 2 - b) / b < BPM_TOLERANCE) return 0.7;
  return Math.max(0, 0.5 - r);
}

export interface MixScore {
  total: number;
  bpm: number;
  key: number;
  energy: number;
  genre: number;
  reason: string;
}

export function mixScore(a: Song, b: Song): MixScore {
  const k = keyCompat(a.camelot, b.camelot);
  const bp = bpmCompat(a.bpm, b.bpm);
  const e = 1 - Math.min(1, Math.abs(a.energy - b.energy) * 2.2);
  const g = a.genre === b.genre ? 1 : (sameFamily(a.genre, b.genre) ? 0.7 : 0.45);
  const total = +(0.4 * k + 0.3 * bp + 0.2 * e + 0.1 * g).toFixed(3);

  let reason = '';
  if (a.camelot === b.camelot) reason = 'Same key';
  else if (k >= 0.8) reason = 'Harmonic mix';
  else if (k >= 0.5) reason = 'Energy-shift mix';
  else reason = 'Bold mix';
  reason += ` · Δ ${Math.abs(a.bpm - b.bpm)} BPM`;
  return { total, bpm: bp, key: k, energy: e, genre: g, reason };
}

const FAMILIES: Record<string, string[]> = {
  electronic: ['House','Deep House','Tech House','Techno','Melodic Techno','Progressive House','Trance','Drum & Bass','Dubstep','Garage','Hardstyle','Hardgroove','Breakbeat','Electronica','Synthwave','Afro House','Amapiano'],
  groove:     ['Disco','Nu-Disco','Funk','Soul','R&B','Jazz'],
  urban:      ['Hip-Hop','Trap','Reggaeton','Afrobeats'],
  pop:        ['Pop','Indie','Rock'],
  chill:      ['Ambient','Downtempo','Lo-fi'],
  latin:      ['Latin']
};
function familyOf(g: string): string | null {
  for (const [f, list] of Object.entries(FAMILIES)) if (list.includes(g)) return f;
  return null;
}
export function sameFamily(a: string, b: string) {
  const fa = familyOf(a), fb = familyOf(b);
  return fa !== null && fa === fb;
}

export function topMixes(seed: Song, all: Song[], n = 12) {
  return all
    .filter((s) => s.id !== seed.id)
    .map((s) => ({ song: s, score: mixScore(seed, s) }))
    .sort((a, b) => b.score.total - a.score.total)
    .slice(0, n);
}

// ---------- Setlist generator ----------
export interface SetOptions {
  count: number;
  shape: EnergyShape;
  lockGenre?: boolean;
}

function targetEnergy(i: number, n: number, shape: EnergyShape, seed: number): number {
  const t = i / Math.max(1, n - 1);
  switch (shape) {
    case 'build':    return Math.min(0.99, seed + t * (0.99 - seed));
    case 'cooldown': return Math.max(0.1, seed - t * (seed - 0.25));
    case 'peak':     return seed + Math.sin(t * Math.PI) * (0.99 - seed) * 0.9;
    case 'wave':     return Math.max(0.15, Math.min(0.99, seed + Math.sin(t * Math.PI * 2) * 0.2));
    case 'flat':     default: return seed;
  }
}

export interface SetlistEntry {
  song: Song;
  score: number;
  reason: string;
}

export function buildSetlist(seed: Song, all: Song[], opts: SetOptions): SetlistEntry[] {
  const list: SetlistEntry[] = [{ song: seed, score: 1, reason: 'Seed' }];
  const used = new Set<number>([seed.id]);
  let current = seed;

  for (let i = 1; i < opts.count; i++) {
    const tgtE = targetEnergy(i, opts.count, opts.shape, seed.energy);
    let best: { song: Song; total: number; reason: string } | null = null;

    for (const s of all) {
      if (used.has(s.id)) continue;
      if (opts.lockGenre && s.genre !== seed.genre) continue;
      const m = mixScore(current, s);
      const energyBias = 1 - Math.min(1, Math.abs(s.energy - tgtE) * 1.8);
      const total = m.total * 0.7 + energyBias * 0.3;
      if (!best || total > best.total) best = { song: s, total, reason: m.reason };
    }
    if (!best) break;
    list.push({ song: best.song, score: +best.total.toFixed(3), reason: best.reason });
    used.add(best.song.id);
    current = best.song;
  }
  return list;
}
