'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import type { Song } from '@/lib/types';
import { ALL_GENRES, fmtDuration } from '@/lib/songs';
import { CamelotChip } from './CamelotChip';
import { EnergyBar } from './EnergyBar';
import { Search, ArrowUpDown } from 'lucide-react';

type SortKey = 'title' | 'artist' | 'genre' | 'bpm' | 'camelot' | 'energy' | 'year' | 'duration';

export default function Library({ songs }: { songs: Song[] }) {
  const [q, setQ] = useState('');
  const [genre, setGenre] = useState<string>('');
  const [bpmMin, setBpmMin] = useState<number>(60);
  const [bpmMax, setBpmMax] = useState<number>(180);
  const [energyMin, setEnergyMin] = useState<number>(0);
  const [sortKey, setSortKey] = useState<SortKey>('bpm');
  const [sortDir, setSortDir] = useState<1 | -1>(1);

  const filtered = useMemo(() => {
    const ql = q.trim().toLowerCase();
    let r = songs.filter((s) => {
      if (genre && s.genre !== genre) return false;
      if (s.bpm < bpmMin || s.bpm > bpmMax) return false;
      if (s.energy < energyMin) return false;
      if (!ql) return true;
      return (
        s.title.toLowerCase().includes(ql) ||
        s.artist.toLowerCase().includes(ql) ||
        s.album.toLowerCase().includes(ql) ||
        s.lyrics.toLowerCase().includes(ql) ||
        s.tags.some((t) => t.includes(ql)) ||
        s.moods.some((m) => m.includes(ql))
      );
    });
    r = [...r].sort((a, b) => {
      const va = (a[sortKey] as any) ?? 0;
      const vb = (b[sortKey] as any) ?? 0;
      if (typeof va === 'string') return va.localeCompare(vb) * sortDir;
      return (va - vb) * sortDir;
    });
    return r;
  }, [songs, q, genre, bpmMin, bpmMax, energyMin, sortKey, sortDir]);

  const visible = filtered.slice(0, 400);

  function header(label: string, key: SortKey) {
    const active = sortKey === key;
    return (
      <th
        onClick={() => {
          if (active) setSortDir((d) => (d === 1 ? -1 : 1));
          else { setSortKey(key); setSortDir(1); }
        }}
      >
        <span className="inline-flex items-center gap-1">
          {label}
          <ArrowUpDown className={`h-3 w-3 ${active ? 'text-accent' : 'text-muted/50'}`} />
        </span>
      </th>
    );
  }

  return (
    <div className="space-y-4">
      <section className="card p-4">
        <div className="grid md:grid-cols-12 gap-3">
          <div className="md:col-span-5 relative">
            <Search className="h-4 w-4 absolute left-3 top-3 text-muted" />
            <input
              className="input pl-9"
              placeholder="Search title, artist, lyrics, mood…"
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
          </div>
          <select
            className="input md:col-span-2"
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
          >
            <option value="">All genres</option>
            {ALL_GENRES.map((g) => <option key={g} value={g}>{g}</option>)}
          </select>
          <div className="md:col-span-3 flex items-center gap-2">
            <span className="text-xs text-muted whitespace-nowrap">BPM</span>
            <input type="number" className="input" value={bpmMin} onChange={(e) => setBpmMin(+e.target.value)} />
            <span className="text-muted">–</span>
            <input type="number" className="input" value={bpmMax} onChange={(e) => setBpmMax(+e.target.value)} />
          </div>
          <div className="md:col-span-2 flex items-center gap-2">
            <span className="text-xs text-muted whitespace-nowrap">Energy ≥</span>
            <input
              type="range" min="0" max="1" step="0.05"
              value={energyMin}
              onChange={(e) => setEnergyMin(+e.target.value)}
              className="w-full"
            />
            <span className="font-mono text-xs text-muted w-8 text-right">{Math.round(energyMin * 100)}</span>
          </div>
        </div>
        <div className="mt-3 text-xs text-muted">
          {filtered.length.toLocaleString()} of {songs.length.toLocaleString()} songs
          {filtered.length > visible.length && ` · showing first ${visible.length}`}
        </div>
      </section>

      <div className="card overflow-auto max-h-[70vh]">
        <table className="songs w-full">
          <thead>
            <tr>
              {header('Title', 'title')}
              {header('Artist', 'artist')}
              {header('Genre', 'genre')}
              {header('BPM', 'bpm')}
              {header('Key', 'camelot')}
              {header('Energy', 'energy')}
              {header('Year', 'year')}
              {header('Length', 'duration')}
              <th>Mood</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((s) => (
              <tr key={s.id} className="cursor-pointer">
                <td>
                  <Link href={`/songs/${s.id}`} className="hover:text-accent">{s.title}</Link>
                </td>
                <td className="text-muted">{s.artist}</td>
                <td><span className="chip">{s.genre}</span></td>
                <td className="font-mono">{s.bpm}</td>
                <td><CamelotChip code={s.camelot} /></td>
                <td><EnergyBar value={s.energy} /></td>
                <td className="font-mono text-muted">{s.year}</td>
                <td className="font-mono text-muted">{fmtDuration(s.duration)}</td>
                <td className="text-muted">{s.moods.slice(0, 2).join(', ')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
