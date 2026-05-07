import './globals.css';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Disc3, ListMusic, Library, Compass } from 'lucide-react';

export const metadata: Metadata = {
  title: 'BPM-DJ — Song database, harmonic mixing & setlist builder',
  description: 'Catalog thousands of songs with BPM, Camelot key, energy, mood and lyrics. Build harmonically-mixed DJ setlists in seconds.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans">
        <header className="sticky top-0 z-30 backdrop-blur bg-bg/70 border-b border-border">
          <div className="max-w-[1500px] mx-auto px-5 h-14 flex items-center gap-6">
            <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight">
              <Disc3 className="h-5 w-5 text-accent" /> BPM-DJ
            </Link>
            <nav className="flex items-center gap-1 text-sm">
              <Link href="/" className="btn"><Library className="h-4 w-4" /> Library</Link>
              <Link href="/setlist" className="btn"><ListMusic className="h-4 w-4" /> Setlist builder</Link>
              <Link href="/wheel" className="btn"><Compass className="h-4 w-4" /> Camelot wheel</Link>
            </nav>
            <div className="ml-auto text-xs text-muted hidden md:block">
              Harmonic mixing · BPM matching · Energy curves
            </div>
          </div>
        </header>
        <main className="max-w-[1500px] mx-auto px-5 py-6">{children}</main>
        <footer className="max-w-[1500px] mx-auto px-5 py-10 text-xs text-muted">
          BPM-DJ · static dataset · open source on{' '}
          <a href="https://github.com/egil10/bpm-dj" className="underline decoration-dotted" target="_blank" rel="noreferrer">GitHub</a>
        </footer>
      </body>
    </html>
  );
}
