import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ALL_SONGS, fmtDuration, getSongById } from '@/lib/songs';
import { topMixes } from '@/lib/mixing';
import { CamelotChip } from '@/components/CamelotChip';
import { EnergyBar } from '@/components/EnergyBar';
import { compatibleKeys } from '@/lib/camelot';
import { ArrowLeft, ListMusic } from 'lucide-react';

export function generateStaticParams() {
  // Only pre-render a slice; the rest are rendered on-demand at the edge.
  return ALL_SONGS.slice(0, 200).map((s) => ({ id: String(s.id) }));
}

export const dynamicParams = true;

export default function SongPage({ params }: { params: { id: string } }) {
  const song = getSongById(parseInt(params.id, 10));
  if (!song) return notFound();

  const mixes = topMixes(song, ALL_SONGS, 18);
  const compat = compatibleKeys(song.camelot);

  return (
    <div className="space-y-5">
      <Link href="/" className="btn w-max"><ArrowLeft className="h-4 w-4" /> Library</Link>

      <section className="card p-6">
        <div className="text-xs uppercase tracking-wide text-muted">{song.genre}</div>
        <h1 className="text-3xl font-semibold mt-1">{song.title}</h1>
        <div className="text-muted">{song.artist} · {song.album} · {song.year}</div>

        <div className="mt-4 grid grid-cols-2 md:grid-cols-6 gap-3 text-sm">
          <Stat label="BPM" value={String(song.bpm)} mono />
          <Stat label="Key" value={<CamelotChip code={song.camelot} />} extra={<span className="text-muted">{song.key}</span>} />
          <Stat label="Energy" value={<EnergyBar value={song.energy} />} />
          <Stat label="Dance" value={<EnergyBar value={song.danceability} />} />
          <Stat label="Valence" value={<EnergyBar value={song.valence} />} />
          <Stat label="Length" value={<span className="font-mono">{fmtDuration(song.duration)}</span>} />
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {song.moods.map((m) => <span key={m} className="chip chip-strong">{m}</span>)}
          {song.tags.filter((t) => !song.moods.includes(t)).map((t) => <span key={t} className="chip">{t}</span>)}
          <span className="chip">lang: {song.language}</span>
        </div>

        <div className="mt-4">
          <Link href={`/setlist?seed=${song.id}`} className="btn btn-primary">
            <ListMusic className="h-4 w-4" /> Build a setlist around this song
          </Link>
        </div>
      </section>

      <section className="grid md:grid-cols-2 gap-5">
        <div className="card p-5">
          <h2 className="text-sm uppercase tracking-wide text-muted">Lyric snippet</h2>
          <pre className="mt-2 whitespace-pre-wrap font-sans text-ink/90 text-sm leading-relaxed">{song.lyrics}</pre>
          <p className="mt-3 text-[11px] text-muted">
            Snippets are generated for cataloging and mood-tagging purposes.
          </p>
        </div>
        <div className="card p-5">
          <h2 className="text-sm uppercase tracking-wide text-muted">Harmonic compatibility</h2>
          <div className="mt-2 flex flex-wrap gap-2 text-sm">
            {compat.map((c) => <CamelotChip key={c} code={c} />)}
          </div>
          <p className="mt-2 text-xs text-muted">Camelot wheel: same key, ±1 number, or switch major/minor at the same number.</p>
        </div>
      </section>

      <section className="card p-5">
        <h2 className="text-sm uppercase tracking-wide text-muted">Mixes well with</h2>
        <div className="mt-3 grid md:grid-cols-2 gap-3">
          {mixes.map(({ song: s, score }) => (
            <Link key={s.id} href={`/songs/${s.id}`} className="card card-hover p-3 flex items-center gap-3">
              <div className="w-10 h-10 rounded-md bg-gradient-to-br from-accent to-accent2 flex items-center justify-center font-mono text-xs">
                {Math.round(score.total * 100)}
              </div>
              <div className="min-w-0 flex-1">
                <div className="truncate font-medium">{s.title}</div>
                <div className="truncate text-xs text-muted">{s.artist} · {s.genre}</div>
              </div>
              <div className="flex items-center gap-2 text-xs text-muted">
                <span className="font-mono">{s.bpm}</span>
                <CamelotChip code={s.camelot} />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

function Stat({ label, value, extra, mono }: { label: string; value: React.ReactNode; extra?: React.ReactNode; mono?: boolean }) {
  return (
    <div className="card p-3">
      <div className="text-[10px] uppercase tracking-wide text-muted">{label}</div>
      <div className={`mt-1 ${mono ? 'font-mono text-lg' : ''}`}>{value}</div>
      {extra && <div className="text-xs">{extra}</div>}
    </div>
  );
}
