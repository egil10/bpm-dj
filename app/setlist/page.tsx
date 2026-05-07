import { ALL_SONGS } from '@/lib/songs';
import SetlistBuilder from '@/components/SetlistBuilder';

export default function SetlistPage({ searchParams }: { searchParams: { seed?: string } }) {
  const seedId = searchParams.seed ? parseInt(searchParams.seed, 10) : undefined;
  return <SetlistBuilder songs={ALL_SONGS} seedId={seedId} />;
}
