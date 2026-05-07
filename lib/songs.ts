import songsJson from '@/data/songs.json';
import type { Song } from './types';

export const ALL_SONGS = songsJson as unknown as Song[];

export function getSongById(id: number): Song | undefined {
  return ALL_SONGS.find((s) => s.id === id);
}

export const ALL_GENRES = Array.from(new Set(ALL_SONGS.map((s) => s.genre))).sort();
export const ALL_MOODS  = Array.from(new Set(ALL_SONGS.flatMap((s) => s.moods))).sort();

export function fmtDuration(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}
