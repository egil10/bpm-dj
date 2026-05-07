# BPM-DJ

A web app that catalogs thousands of songs with **BPM, key, energy, mood, genre and lyric snippets** and turns them into harmonically-mixed DJ setlists.

## Features

- **Library** of 2,000+ songs with sortable / filterable metadata (BPM, Camelot key, energy, danceability, year, genre, mood, language).
- **Smart search** across title, artist, album, mood, lyrics and tags.
- **Song detail** view with lyric snippet and an automatic "**mixes well with**" panel based on Camelot harmonic mixing rules, BPM tolerance, and energy curve.
- **Setlist builder** - pick a seed song + length + energy curve (build / peak / cooldown / wave) and get a full harmonically-correct DJ set.
- **Camelot wheel** visualizer for key relationships.
- Works fully **statically** on Vercel - no database, no API keys.

## Static prototype

This repo also includes a standalone static prototype at `index.html` with `styles.css`, `script.js`, and `assets/dj-booth-bg.png`. Open `index.html` directly in a browser to preview the famous-track set-builder concept without starting Next.js.

## Tech

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- Static JSON dataset committed to the repo
- Deployed on Vercel

## Develop

```bash
npm install
npm run dev
```

## Regenerate dataset

```bash
npm run gen:data
```

This writes `data/songs.json` (~2,000 songs).
