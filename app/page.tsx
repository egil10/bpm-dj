import Library from '@/components/Library';
import { ALL_SONGS } from '@/lib/songs';

export default function Home() {
  return (
    <div className="space-y-6">
      <section className="grid md:grid-cols-3 gap-4">
        <div className="card p-5 md:col-span-2">
          <h1 className="text-2xl font-semibold tracking-tight">A database for DJs.</h1>
          <p className="mt-2 text-muted text-sm">
            Browse {ALL_SONGS.length.toLocaleString()} songs by <b>BPM</b>, <b>Camelot key</b>, <b>energy</b>,{' '}
            <b>mood</b> and <b>lyrics</b>. Click any song for harmonic mix suggestions, or jump straight to the
            setlist builder.
          </p>
          <div className="mt-3 flex flex-wrap gap-2 text-xs">
            <span className="chip chip-strong">Camelot harmonic rules</span>
            <span className="chip">±6% BPM tolerance</span>
            <span className="chip">Energy curve aware</span>
            <span className="chip">Mood / tag search</span>
          </div>
        </div>
        <div className="card p-5">
          <h2 className="text-sm uppercase tracking-wide text-muted">How matching works</h2>
          <ul className="mt-2 text-sm space-y-1.5">
            <li>• Same Camelot code = perfect key match</li>
            <li>• Adjacent number (±1) = harmonic mix</li>
            <li>• Same number, switch A/B = relative mode</li>
            <li>• BPM within ±6% = beatmatchable</li>
          </ul>
        </div>
      </section>

      <Library songs={ALL_SONGS} />
    </div>
  );
}
