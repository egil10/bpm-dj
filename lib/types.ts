export type Camelot =
  | '1A' | '1B' | '2A' | '2B' | '3A' | '3B' | '4A' | '4B'
  | '5A' | '5B' | '6A' | '6B' | '7A' | '7B' | '8A' | '8B'
  | '9A' | '9B' | '10A' | '10B' | '11A' | '11B' | '12A' | '12B';

export interface Song {
  id: number;
  title: string;
  artist: string;
  album: string;
  year: number;
  genre: string;
  bpm: number;
  camelot: Camelot;
  key: string;
  energy: number;        // 0..1
  danceability: number;  // 0..1
  valence: number;       // 0..1
  acousticness: number;  // 0..1
  duration: number;      // seconds
  moods: string[];
  tags: string[];
  language: string;
  lyrics: string;
}

export type EnergyShape = 'build' | 'peak' | 'cooldown' | 'wave' | 'flat';
