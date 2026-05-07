import type { Camelot } from '@/lib/types';

export function CamelotChip({ code }: { code: Camelot }) {
  const isMajor = code.endsWith('B');
  return (
    <span
      className={`font-mono text-[11px] px-1.5 py-0.5 rounded border ${
        isMajor ? 'bg-accent/15 border-accent/40 text-ink' : 'bg-accent2/10 border-accent2/30 text-ink'
      }`}
      title={isMajor ? 'Major' : 'Minor'}
    >
      {code}
    </span>
  );
}
