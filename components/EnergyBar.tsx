export function EnergyBar({ value, label }: { value: number; label?: string }) {
  const pct = Math.round(Math.min(1, Math.max(0, value)) * 100);
  const color =
    pct >= 80 ? 'bg-danger' : pct >= 60 ? 'bg-warn' : pct >= 40 ? 'bg-accent2' : 'bg-accent';
  return (
    <div className="flex items-center gap-2 min-w-[80px]">
      <div className="h-1.5 w-16 rounded bg-surface2 overflow-hidden">
        <div className={`h-full ${color}`} style={{ width: `${pct}%` }} />
      </div>
      <span className="font-mono text-[11px] text-muted">{label ?? pct}</span>
    </div>
  );
}
