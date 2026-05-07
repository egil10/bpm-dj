import { CAMELOT_KEYS, wheelCoord } from '@/lib/camelot';
import type { Camelot } from '@/lib/types';
import { ALL_SONGS } from '@/lib/songs';

export default function WheelPage() {
  // Count songs per Camelot code for sizing.
  const counts: Record<string, number> = {};
  for (const s of ALL_SONGS) counts[s.camelot] = (counts[s.camelot] ?? 0) + 1;
  const max = Math.max(...Object.values(counts));

  return (
    <div className="space-y-5">
      <section className="card p-5">
        <h1 className="text-2xl font-semibold tracking-tight">Camelot wheel</h1>
        <p className="text-sm text-muted mt-1">
          Inner ring = minor (A), outer ring = major (B). Compatible keys are the same code, ±1 number, or
          switching A↔B at the same number. Marker size shows how many songs in the database use that key.
        </p>
      </section>

      <section className="card p-6 grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 flex justify-center">
          <svg viewBox="0 0 100 100" className="w-full max-w-[600px]">
            <defs>
              <radialGradient id="bg" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#161922" />
                <stop offset="100%" stopColor="#08090c" />
              </radialGradient>
            </defs>
            <circle cx="50" cy="50" r="49" fill="url(#bg)" stroke="#222633" />
            {CAMELOT_KEYS.map((c: Camelot) => {
              const { x, y } = wheelCoord(c);
              const count = counts[c] ?? 0;
              const r = 2.2 + (count / max) * 4.5;
              const isMajor = c.endsWith('B');
              return (
                <g key={c}>
                  <circle cx={x} cy={y} r={r} fill={isMajor ? '#7c5cff' : '#22d3ee'} opacity={0.85} />
                  <text x={x} y={y + 0.6} textAnchor="middle" fontSize="2.3" fill="#ffffff" fontFamily="monospace">
                    {c}
                  </text>
                </g>
              );
            })}
            <circle cx="50" cy="50" r="22" fill="none" stroke="#222633" strokeDasharray="0.5 0.8" />
            <circle cx="50" cy="50" r="38" fill="none" stroke="#222633" strokeDasharray="0.5 0.8" />
            <text x="50" y="51" textAnchor="middle" fontSize="3" fill="#8a93a6">
              {ALL_SONGS.length} songs
            </text>
          </svg>
        </div>
        <div className="space-y-3 text-sm">
          <div>
            <div className="text-xs uppercase tracking-wide text-muted">Mixing rules</div>
            <ul className="mt-2 space-y-1.5">
              <li>· <b>Same code</b> → perfect harmonic match</li>
              <li>· <b>±1 number</b> (same letter) → energy-friendly mix</li>
              <li>· <b>Switch A ↔ B</b> at the same number → mode change (relative major/minor)</li>
              <li>· <b>+7 numbers</b> (energy boost) → adds tension</li>
            </ul>
          </div>
          <div>
            <div className="text-xs uppercase tracking-wide text-muted">Distribution</div>
            <div className="grid grid-cols-2 gap-1 mt-2 text-[11px] font-mono">
              {CAMELOT_KEYS.map((c) => (
                <div key={c} className="flex justify-between border-b border-border py-0.5">
                  <span>{c}</span>
                  <span className="text-muted">{counts[c] ?? 0}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
