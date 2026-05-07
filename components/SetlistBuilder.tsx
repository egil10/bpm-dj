'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import type { Song, EnergyShape } from '@/lib/types';
import { buildSetlist } from '@/lib/mixing';
import { ALL_GENRES, fmtDuration } from '@/lib/songs';
import { CamelotChip } from './CamelotChip';
import { EnergyBar } from './EnergyBar';
import { Search, Shuffle, Copy, Check } from 'lucide-react';

export default function SetlistBuilder({ songs, seedId }: { songs: Song[]; seedId?: number }) {
  const [seed, setSeed] = useState<Song | null>(
    seedId ? songs.find((s) => s.id === seedId) ?? null : null
  );
  const [search, setSearch] = useState('');
  const [genre, setGenre] = useState('');
  const [count, setCount] = useState(10);
  const [shape, setShape] = useState<EnergyShape>('peak');
  const [lockGenre, setLockGenre] = useState(false);
  const [copied, setCopied] = useState(false);

  const seedCandidates = useMemo(() => {
    const ql = search.trim().toLowerCase();
    return songs
      .filter((s) => (genre ? s.genre === genre : true))
      .filter((s) =>
        !ql ||
        s.title.toLowerCase().includes(ql) ||
        s.artist.toLowerCase().includes(ql)
      )
      .slice(0, 80);
  }, [songs, search, genre]);

  const set = useMemo(() => {
    if (!seed) return [];
    return buildSetlist(seed, songs, { count, shape, lockGenre });
  }, [seed, songs, count, shape, lockGenre]);

  const totalDuration = set.reduce((a, e) => a + e.song.duration, 0);

  const text = useMemo(() => {
    return set
      .map((e, i) => `${(i + 1).toString().padStart(2, '0')}. ${e.song.artist} — ${e.song.title}  [${e.song.bpm} BPM · ${e.song.camelot} · ${e.song.genre}]`)
      .join('\n');
  }, [set]);

  function pickRandom() {
    setSeed(songs[Math.floor(Math.random() * songs.length)]);
  }

  return (
    <div className="space-y-5">
      <section className="card p-5">
        <h1 className="text-2xl font-semibold tracking-tight">Setlist builder</h1>
        <p className="text-sm text-muted mt-1">
          Pick a seed song, set the length and energy curve, get a harmonically-mixed DJ set.
        </p>
      </section>

      <section className="grid md:grid-cols-3 gap-5">
        <div className="card p-5 md:col-span-1">
          <h2 className="text-sm uppercase tracking-wide text-muted">1. Seed song</h2>
          <div className="mt-3 space-y-2">
            <div className="relative">
              <Search className="h-4 w-4 absolute left-3 top-3 text-muted" />
              <input
                className="input pl-9"
                placeholder="Search by title or artist…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <select className="input" value={genre} onChange={(e) => setGenre(e.target.value)}>
              <option value="">All genres</option>
              {ALL_GENRES.map((g) => <option key={g} value={g}>{g}</option>)}
            </select>
            <button onClick={pickRandom} className="btn w-full justify-center">
              <Shuffle className="h-4 w-4" /> Random seed
            </button>
            <div className="border border-border rounded-lg max-h-[260px] overflow-auto divide-y divide-border">
              {seedCandidates.map((s) => (
                <button
                  key={s.id}
                  className={`w-full text-left px-3 py-2 hover:bg-surface2 ${seed?.id === s.id ? 'bg-accent/10' : ''}`}
                  onClick={() => setSeed(s)}
                >
                  <div className="text-sm truncate">{s.title}</div>
                  <div className="text-[11px] text-muted truncate flex items-center gap-2">
                    {s.artist} · <span className="font-mono">{s.bpm}</span> · <CamelotChip code={s.camelot} />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="card p-5 md:col-span-2">
          <h2 className="text-sm uppercase tracking-wide text-muted">2. Set parameters</h2>
          {!seed && (
            <div className="mt-3 text-sm text-muted">Choose a seed song to begin.</div>
          )}
          {seed && (
            <>
              <div className="mt-3 card p-3 flex items-center gap-3 bg-surface2">
                <div className="flex-1">
                  <div className="text-xs uppercase tracking-wide text-muted">Seed</div>
                  <div className="font-medium">{seed.title}</div>
                  <div className="text-xs text-muted">{seed.artist} · {seed.genre}</div>
                </div>
                <div className="font-mono text-sm">{seed.bpm} BPM</div>
                <CamelotChip code={seed.camelot} />
              </div>

              <div className="grid md:grid-cols-3 gap-3 mt-4">
                <label className="text-sm">
                  <div className="text-xs text-muted mb-1">Length</div>
                  <input
                    className="input"
                    type="number"
                    min={2}
                    max={50}
                    value={count}
                    onChange={(e) => setCount(Math.max(2, Math.min(50, +e.target.value)))}
                  />
                </label>
                <label className="text-sm">
                  <div className="text-xs text-muted mb-1">Energy curve</div>
                  <select className="input" value={shape} onChange={(e) => setShape(e.target.value as EnergyShape)}>
                    <option value="build">Build (slow → high)</option>
                    <option value="peak">Peak (build, peak, gentle)</option>
                    <option value="cooldown">Cool down</option>
                    <option value="wave">Wave</option>
                    <option value="flat">Flat</option>
                  </select>
                </label>
                <label className="text-sm flex items-end">
                  <span className="btn w-full justify-center">
                    <input
                      type="checkbox"
                      checked={lockGenre}
                      onChange={(e) => setLockGenre(e.target.checked)}
                    />
                    Lock to {seed.genre}
                  </span>
                </label>
              </div>

              <div className="mt-4 flex items-center gap-3">
                <span className="text-sm text-muted">{set.length} tracks · {fmtDuration(totalDuration)}</span>
                <button
                  className="btn ml-auto"
                  onClick={() => {
                    navigator.clipboard.writeText(text);
                    setCopied(true);
                    setTimeout(() => setCopied(false), 1200);
                  }}
                >
                  {copied ? <Check className="h-4 w-4 text-ok" /> : <Copy className="h-4 w-4" />}
                  Copy as text
                </button>
              </div>
            </>
          )}
        </div>
      </section>

      {seed && (
        <section className="card overflow-hidden">
          <div className="p-4 border-b border-border text-sm text-muted">3. Your setlist</div>
          <ol>
            {set.map((entry, i) => (
              <li key={entry.song.id} className="flex items-center gap-3 px-4 py-3 border-b border-border last:border-b-0 hover:bg-surface2">
                <div className="w-7 text-center font-mono text-muted">{i + 1}</div>
                <div className="min-w-0 flex-1">
                  <Link href={`/songs/${entry.song.id}`} className="font-medium truncate hover:text-accent">
                    {entry.song.title}
                  </Link>
                  <div className="text-xs text-muted truncate">{entry.song.artist} · {entry.song.album} · {entry.song.year}</div>
                </div>
                <span className="chip">{entry.song.genre}</span>
                <span className="font-mono text-sm">{entry.song.bpm}</span>
                <CamelotChip code={entry.song.camelot} />
                <EnergyBar value={entry.song.energy} />
                <span className="text-xs text-muted hidden md:inline">{entry.reason}</span>
                <span className="font-mono text-xs text-muted">{fmtDuration(entry.song.duration)}</span>
              </li>
            ))}
          </ol>
        </section>
      )}
    </div>
  );
}
