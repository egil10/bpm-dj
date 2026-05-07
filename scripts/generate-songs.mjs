// Generates a deterministic ~2000-song dataset for BPM-DJ.
// Run: node scripts/generate-songs.mjs   (writes data/songs.json)

import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';

// ---------- Deterministic RNG ----------
function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
const rand = mulberry32(20260507);
const pick = (arr) => arr[Math.floor(rand() * arr.length)];
const between = (lo, hi) => lo + Math.floor(rand() * (hi - lo + 1));
const betweenF = (lo, hi) => +(lo + rand() * (hi - lo)).toFixed(2);

// ---------- Camelot Wheel ----------
// 1A..12A = minor, 1B..12B = major.
const CAMELOT = [];
for (let n = 1; n <= 12; n++) { CAMELOT.push(`${n}A`); CAMELOT.push(`${n}B`); }
const CAMELOT_TO_KEY = {
  '1A':'Ab minor','1B':'B major','2A':'Eb minor','2B':'F# major',
  '3A':'Bb minor','3B':'Db major','4A':'F minor','4B':'Ab major',
  '5A':'C minor','5B':'Eb major','6A':'G minor','6B':'Bb major',
  '7A':'D minor','7B':'F major','8A':'A minor','8B':'C major',
  '9A':'E minor','9B':'G major','10A':'B minor','10B':'D major',
  '11A':'F# minor','11B':'A major','12A':'Db minor','12B':'E major'
};

// ---------- Genres ----------
// Realistic BPM and energy distributions per genre.
const GENRES = [
  { name: 'House',          bpm: [118, 128], energy: [0.6, 0.85], dance: [0.7, 0.95], moods: ['groovy','warm','uplifting','sunny','deep'] },
  { name: 'Deep House',     bpm: [118, 124], energy: [0.5, 0.75], dance: [0.65, 0.9], moods: ['deep','warm','introspective','smooth','hypnotic'] },
  { name: 'Tech House',     bpm: [122, 128], energy: [0.7, 0.9],  dance: [0.8, 0.97], moods: ['driving','rolling','funky','peaktime'] },
  { name: 'Techno',         bpm: [128, 138], energy: [0.75, 0.95],dance: [0.7, 0.95], moods: ['hypnotic','dark','industrial','peaktime','rave'] },
  { name: 'Melodic Techno', bpm: [120, 126], energy: [0.6, 0.85], dance: [0.65, 0.9], moods: ['emotional','epic','cinematic','melancholic'] },
  { name: 'Progressive House', bpm: [120, 126], energy: [0.6, 0.85], dance: [0.7, 0.9], moods: ['epic','uplifting','journey','spacey'] },
  { name: 'Trance',         bpm: [132, 140], energy: [0.75, 0.95],dance: [0.7, 0.92], moods: ['euphoric','uplifting','epic','emotional'] },
  { name: 'Drum & Bass',    bpm: [170, 176], energy: [0.8, 0.98], dance: [0.7, 0.95], moods: ['rolling','liquid','dark','rave','energetic'] },
  { name: 'Dubstep',        bpm: [138, 142], energy: [0.75, 0.95],dance: [0.55, 0.85], moods: ['heavy','dark','wonky','bass'] },
  { name: 'Garage',         bpm: [128, 134], energy: [0.7, 0.9],  dance: [0.75, 0.95], moods: ['shuffly','soulful','urban','vibey'] },
  { name: 'Disco',          bpm: [110, 124], energy: [0.65, 0.9], dance: [0.8, 0.97], moods: ['funky','warm','sunny','groovy','vintage'] },
  { name: 'Nu-Disco',       bpm: [108, 120], energy: [0.6, 0.85], dance: [0.75, 0.9], moods: ['warm','groovy','sunny','retro'] },
  { name: 'Funk',           bpm: [96, 116],  energy: [0.6, 0.85], dance: [0.75, 0.95], moods: ['funky','soulful','retro','warm'] },
  { name: 'Soul',           bpm: [70, 100],  energy: [0.4, 0.7],  dance: [0.5, 0.8],  moods: ['soulful','warm','emotional','smooth'] },
  { name: 'R&B',            bpm: [70, 100],  energy: [0.4, 0.75], dance: [0.55, 0.85], moods: ['smooth','sensual','soulful','chill'] },
  { name: 'Hip-Hop',        bpm: [80, 100],  energy: [0.5, 0.85], dance: [0.55, 0.85], moods: ['confident','street','cool','hard','melancholic'] },
  { name: 'Trap',           bpm: [130, 150], energy: [0.55, 0.9], dance: [0.6, 0.85], moods: ['hard','dark','flexing','street'] },
  { name: 'Pop',            bpm: [90, 124],  energy: [0.5, 0.85], dance: [0.55, 0.85], moods: ['catchy','sunny','romantic','bittersweet'] },
  { name: 'Synthwave',      bpm: [100, 120], energy: [0.5, 0.8],  dance: [0.55, 0.8],  moods: ['retro','neon','nostalgic','cinematic'] },
  { name: 'Electronica',    bpm: [100, 130], energy: [0.4, 0.8],  dance: [0.5, 0.85], moods: ['spacey','introspective','glitchy','cinematic'] },
  { name: 'Indie',          bpm: [90, 130],  energy: [0.4, 0.8],  dance: [0.45, 0.8], moods: ['wistful','warm','jangly','romantic'] },
  { name: 'Rock',           bpm: [110, 150], energy: [0.6, 0.95], dance: [0.4, 0.75], moods: ['driving','anthemic','gritty','energetic'] },
  { name: 'Afro House',     bpm: [118, 124], energy: [0.65, 0.9], dance: [0.75, 0.95], moods: ['percussive','warm','tribal','spiritual'] },
  { name: 'Amapiano',       bpm: [108, 116], energy: [0.6, 0.85], dance: [0.75, 0.95], moods: ['shuffly','warm','soulful','laidback'] },
  { name: 'Reggaeton',      bpm: [88, 100],  energy: [0.65, 0.9], dance: [0.75, 0.95], moods: ['sensual','party','tropical','urban'] },
  { name: 'Latin',          bpm: [90, 130],  energy: [0.6, 0.9],  dance: [0.7, 0.95],  moods: ['sunny','romantic','party','tropical'] },
  { name: 'Ambient',        bpm: [60, 90],   energy: [0.1, 0.4],  dance: [0.1, 0.4],   moods: ['calm','spacey','meditative','dreamy'] },
  { name: 'Downtempo',      bpm: [80, 100],  energy: [0.3, 0.6],  dance: [0.4, 0.7],   moods: ['chill','smoky','introspective','warm'] },
  { name: 'Lo-fi',          bpm: [70, 95],   energy: [0.25, 0.55],dance: [0.4, 0.7],   moods: ['cozy','nostalgic','study','melancholic'] },
  { name: 'Jazz',           bpm: [80, 140],  energy: [0.3, 0.75], dance: [0.4, 0.75],  moods: ['smooth','smoky','sophisticated','warm'] },
  { name: 'Afrobeats',      bpm: [100, 116], energy: [0.6, 0.9],  dance: [0.7, 0.95],  moods: ['sunny','party','warm','percussive'] },
  { name: 'Hardstyle',      bpm: [148, 156], energy: [0.85, 0.99],dance: [0.6, 0.85],  moods: ['hard','rave','energetic','peaktime'] },
  { name: 'Hardgroove',     bpm: [134, 142], energy: [0.8, 0.95], dance: [0.7, 0.92],  moods: ['driving','tribal','peaktime'] },
  { name: 'Breakbeat',      bpm: [128, 140], energy: [0.65, 0.9], dance: [0.7, 0.92],  moods: ['funky','rolling','rave','retro'] }
];

// ---------- Word pools for synthetic but plausible song titles ----------
const TITLE_NOUN = ['Light','Mirror','Echo','Dream','Pulse','Shadow','Heart','Sky','Fire','Wave','Night','Rain','Sun','Moon','River','City','Road','Storm','Star','Smoke','Garden','Tide','Voice','Ghost','Velvet','Diamond','Silk','Glass','Iron','Honey','Silver','Gold','Bone','Salt','Ocean','Desert','Tunnel','Arcade','Engine','Static','Ember','Compass','Chamber','Lantern','Frequency','Pendulum','Halo','Mosaic','Phantom','Aurora'];
const TITLE_VERB = ['Burn','Run','Drift','Rise','Dance','Sleep','Wake','Glow','Fall','Break','Chase','Hold','Lose','Find','Move','Bend','Float','Bloom','Howl','Spin','Surrender','Whisper','Vanish','Travel','Linger'];
const TITLE_ADJ  = ['Neon','Velvet','Late','Endless','Quiet','Golden','Hollow','Heavy','Liquid','Crystal','Distant','Silent','Burning','Lonely','Electric','Wild','Soft','Slow','Lost','Holy','Bittersweet','Magnetic','Restless','Tender','Cosmic'];
const TITLE_PREP = ['in','under','through','over','beyond','before','after','without','beside'];
const TITLE_PLACE= ['Berlin','Tokyo','Paris','New York','London','Lagos','Lisbon','Oslo','Detroit','Chicago','Mumbai','Mexico City','Seoul','Marrakech','Reykjavik','Cape Town','Buenos Aires','Athens','Copenhagen','Bangkok','Ibiza','Brooklyn'];

const TITLE_PATTERNS = [
  () => `${pick(TITLE_ADJ)} ${pick(TITLE_NOUN)}`,
  () => `${pick(TITLE_NOUN)} ${pick(TITLE_PREP)} ${pick(TITLE_PLACE)}`,
  () => `${pick(TITLE_VERB)} the ${pick(TITLE_NOUN)}`,
  () => `${pick(TITLE_NOUN)} & ${pick(TITLE_NOUN)}`,
  () => `${pick(TITLE_ADJ)} ${pick(TITLE_NOUN)} (${pick(TITLE_VERB)})`,
  () => `${pick(TITLE_VERB)}, ${pick(TITLE_VERB)}, ${pick(TITLE_VERB)}`,
  () => `${pick(TITLE_NOUN)}light`,
  () => `No ${pick(TITLE_NOUN)}`,
  () => `${pick(TITLE_ADJ)} ${pick(TITLE_PLACE)}`,
  () => `${pick(TITLE_NOUN)} Theme`,
  () => `${pick(TITLE_NOUN)} ${pick(TITLE_NOUN)}`,
  () => `Late at ${pick(TITLE_PLACE)}`,
  () => `${pick(TITLE_VERB)}ing`,
];

// ---------- Artist pool ----------
const ARTIST_FIRST = ['Luna','Echo','Solar','Nova','Astra','Marina','Atlas','Vega','Orion','Mira','Kairos','Iris','Lumen','Sable','Onyx','Indigo','Halcyon','Ember','River','Sage','Wren','Juno','Saturn','Rhea','Cyra','Theo','Nico','Mio','Yuki','Ayla','Kofi','Zara','Tomo','Ava','Felix','Ines','Noor','Selim','Anya'];
const ARTIST_LAST  = ['Park','Storm','Lane','Knight','Voss','Marlow','Aoki','Vega','Holm','Wei','Jensen','Kaufman','Mensah','Ito','Costa','Ravel','Okafor','Sato','Chen','Lindqvist','Petrov','Rahman','DuBois','Solberg','Kobayashi','Ndiaye','Volkov','Fonseca'];
const ARTIST_SOLO_PATTERNS = [
  () => `${pick(ARTIST_FIRST)} ${pick(ARTIST_LAST)}`,
  () => `${pick(ARTIST_FIRST)}`,
  () => `${pick(ARTIST_LAST)}`,
  () => `DJ ${pick(ARTIST_FIRST)}`,
  () => `${pick(ARTIST_FIRST)} & The ${pick(TITLE_NOUN)}s`,
  () => `${pick(ARTIST_FIRST)} ${pick(ARTIST_LAST)}-${pick(ARTIST_LAST)}`,
  () => `The ${pick(TITLE_ADJ)} ${pick(TITLE_NOUN)}s`,
  () => `${pick(TITLE_NOUN)} Collective`,
  () => `${pick(TITLE_ADJ)}wave`
];

// ---------- Album pool ----------
const ALBUM_PATTERNS = [
  () => `${pick(TITLE_ADJ)} ${pick(TITLE_NOUN)}s`,
  () => `${pick(TITLE_NOUN)} ${pick(TITLE_NOUN)}`,
  () => `Vol. ${between(1,8)}: ${pick(TITLE_ADJ)} ${pick(TITLE_NOUN)}`,
  () => `Live at ${pick(TITLE_PLACE)}`,
  () => `${pick(TITLE_NOUN)} EP`,
  () => `${pick(TITLE_NOUN)} LP`,
  () => `Songs of ${pick(TITLE_NOUN)}`,
  () => `${pick(TITLE_PLACE)} Sessions`
];

// ---------- Lyric fragments per mood (original text) ----------
const LYRIC_LIBRARY = {
  groovy:    ['feel the rhythm in my chest','everybody get on the floor','swing it slow, swing it low','the bass is calling out my name'],
  warm:     ['summer hanging on your skin','golden hour, you and me','soft light through the curtains','easy with the wind'],
  uplifting:['hold your head up to the sky','tomorrow starts tonight','we are bigger than the dark','rise like the morning sun'],
  deep:     ['below the surface, lights still burn','quiet rooms and louder hearts','sinking into something true','silence has a frequency'],
  driving:  ['headlights cutting through the rain','engine humming all night long','straight line to the morning','foot down, never look back'],
  hypnotic: ['round and round and round again','one more loop and I forget','the circle never closes','a pulse inside the static'],
  dark:     ['shadows move when no one looks','the night learns your name','beneath the floor a heartbeat hums','black mirror, empty room'],
  industrial:['steel against the bone','machines remember everything','a city of locked doors','rust on every promise'],
  peaktime: ['lights up, hands up, lose it','the room is a heartbeat now','everything is the kick','this is where it breaks'],
  rave:     ['lasers cutting through the smoke','we wont sleep til Sunday','fifteen thousand strong','the floor is our religion'],
  emotional:['you remember everything I said','tears the size of cities','your name still tastes the same','break me open like a window'],
  epic:     ['the sky split open like a hymn','an army of small hopes','we built it all from nothing','if this is the ending make it loud'],
  cinematic:['frame by frame the world unfolds','the soundtrack of a quiet war','title cards in the dark','strings beneath the silence'],
  melancholic:['empty platforms, empty trains','a song I can not finish','your photo by the kettle','smaller every winter'],
  euphoric: ['hands in the air I never want to land','everything I love at once','laughing til the morning comes','too much sky to hold'],
  liquid:   ['light pouring through the breaks','rolling like a river at dawn','soft edges, sharp drums','glass under the bassline'],
  heavy:    ['hit me where the bass lives','the floor is moving like a wave','wear the bass like armor','low end like a fault line'],
  bass:     ['speakers pressing on my ribs','sub frequencies in the dust','the kick decides the room','feel it before you hear it'],
  shuffly:  ['off-beat, on-purpose','swing it like the rain','syncopation in my step','the snare keeps slipping past'],
  soulful:  ['my voice broke before my heart','singing til the doubt was gone','prayer dressed up as a song','grace in the wrong key'],
  urban:    ['streetlights long enough to walk home','concrete remembers the rain','the city is a chorus tonight','steam off the avenue'],
  vibey:    ['nothing to say, everything to feel','kept it simple, kept it true','low conversation, low light','no words for tonight'],
  funky:    ['put a little stank on it','if it ain\'t funky we leaving','the one is everywhere','snap of the tight snare'],
  sunny:    ['shoes off, sand between us','citrus on the breeze','no clouds, no rules','blue sky, blue water'],
  retro:    ['cassette in the dashboard','neon in the rear view','old code, new heart','dialing into yesterday'],
  vintage:  ['record needle finds the groove','warmth that only tape can give','the past is also home','crackle like a fireplace'],
  smoky:    ['low light low rooms low voices','smoke folding the lamplight','blue chord, brown coat','the long quiet of last call'],
  smooth:   ['velvet across the upbeat','easy on the way down','a slow turn at midnight','satin in the chord change'],
  sensual:  ['breath against the chord','close enough to taste the bass','heat in the corner of the room','close the door, lower the lights'],
  chill:    ['nothing urgent, nothing missing','take the long way home','dial the world down','minute hands moving slow'],
  confident:['walked in like the bass dropped','say my name to the wind','count the doubt, leave it','arrived without asking'],
  street:   ['stoop seats and city air','same block, new song','engines and laughter','corner store philosophy'],
  cool:     ['too late to be early','smile that says nothing','effortless on the offbeat','always knew the room'],
  hard:     ['knuckles on the chorus','built it brick by brick','no soft edges left','iron in the chorus'],
  flexing:  ['everything custom, everything earned','price tags off everything','say less, do more','wrist sound on every bar'],
  catchy:   ['stuck in your head by the second time','sing it back, sing it back','the chorus knows your name','a hook to hang the night on'],
  romantic: ['your hand is the better song','I write you into every chord','slow dance in the kitchen','you stay through the bridge'],
  bittersweet:['glad it happened, sad it ended','smiling at the empty room','the same song different city','goodbye in a major key'],
  neon:     ['the city writes in pink','glow on the rain','signs that hum at midnight','traffic light romance'],
  nostalgic:['a summer that we name','old maps still know the way','the smell of an old hallway','rewinding to be brave'],
  introspective:['I asked the dark to speak','what the silence keeps','small honest questions','folding myself open'],
  glitchy:  ['signal half remembered','a stutter in the heartbeat','cracks where the light gets weird','data turning into dust'],
  spacey:   ['low gravity, low expectations','floating past the chorus','satellites slow dancing','time taking its time'],
  wistful:  ['something you can almost reach','the photograph of an afternoon','an open window, no breeze','one beat behind the present'],
  jangly:   ['guitar stamp on a sunny step','simple chords for a quiet brave','three chords and the truth','strum and run'],
  anthemic: ['sing it til the rafters break','say it loud enough to remember','everyone in the chorus','the kind of song that opens windows'],
  gritty:   ['fingerprints on the chorus','dust on every cymbal','a rough room with a true heart','imperfect on purpose'],
  energetic:['adrenaline in the upbeat','full tank, no map','today moves at double speed','wide open chorus'],
  percussive:['drums talk a language we agree on','call and answer in the snares','clave under everything','feet make the melody'],
  tribal:   ['old beat, new room','feet remembering the dance','chant before the chorus','round the fire of the bass'],
  spiritual:['prayer with a kick drum','holy is a four-to-the-floor','grace can groove','choirs over the bassline'],
  laidback: ['hammock weather','no rush in the rhythm','easy as the long way','soft tempo afternoon'],
  party:    ['bring the loud, bring the friends','room full, glass empty','tonight is the chorus','start the night again'],
  tropical: ['palm trees in the chord changes','warm wind, warmer drums','salt on the synths','sundown rhythm'],
  meditative:['inhale a slow chord','sit with the held note','the silence is part of the song','breathing in pads'],
  dreamy:   ['half-lit, half-asleep','clouds on the keys','soft edges of a memory','everything in slow motion'],
  cozy:     ['rain and a kettle on','tea and the long synth','blanket of low end','no one knocking tonight'],
  study:    ['quiet beats for quiet thoughts','a library of small grooves','focus has a tempo','steady hands, steady song'],
  smoothx:  ['slide between the chords','no sharp corners','glide across the bridge','frictionless'],
  sophisticated:['minor seventh, major mood','tasteful in every turn','knowing when to stop','elegance on the offbeat'],
  rolling:  ['drums folding into themselves','keep the corner alive','engine of the song','the wheel never stops'],
  wonky:    ['off-grid in the right way','beats that wobble like furniture','melted clocks in the verse','tilt and groove'],
  cooler:   [],
  // catchall
  default:  ['the night gets longer when we agree','an honest chorus is a kindness','dance the doubt out','stay til the lights come up']
};

function lyricFor(moods) {
  // pick from any mood pool that exists
  const pool = [];
  for (const m of moods) {
    if (LYRIC_LIBRARY[m]) pool.push(...LYRIC_LIBRARY[m]);
  }
  if (pool.length === 0) pool.push(...LYRIC_LIBRARY.default);
  // 4-line snippet
  const lines = new Set();
  while (lines.size < 4 && lines.size < pool.length) lines.add(pick(pool));
  return Array.from(lines).join('\n');
}

// ---------- Build dataset ----------
const TARGET = 2200; // a few thousand-ish, but lean for repo size
const songs = [];
const seen = new Set();

function makeTitle() {
  for (let i = 0; i < 6; i++) {
    const t = pick(TITLE_PATTERNS)();
    if (!seen.has('t:' + t.toLowerCase())) { seen.add('t:' + t.toLowerCase()); return t; }
  }
  return pick(TITLE_PATTERNS)() + ' ' + between(1, 99);
}
function makeArtist() {
  return pick(ARTIST_SOLO_PATTERNS)();
}
function makeAlbum() {
  return pick(ALBUM_PATTERNS)();
}

const LANGS = ['en','en','en','en','en','es','no','fr','pt','de','sv','ja','ko','it','sw'];

let id = 1;
while (songs.length < TARGET) {
  const g = pick(GENRES);
  const bpm = between(g.bpm[0], g.bpm[1]);
  const energy = betweenF(g.energy[0], g.energy[1]);
  const dance = betweenF(g.dance[0], g.dance[1]);
  const valence = betweenF(0.15, 0.95);
  const acoustic = betweenF(0.0, 0.5);
  const camelot = pick(CAMELOT);
  const moodCount = 2 + Math.floor(rand() * 2);
  const moods = [];
  while (moods.length < moodCount) {
    const m = pick(g.moods);
    if (!moods.includes(m)) moods.push(m);
  }
  const title = makeTitle();
  const artist = makeArtist();
  const album = makeAlbum();
  const year = between(1979, 2026);
  const duration = between(180, 420); // 3:00 - 7:00
  const key = CAMELOT_TO_KEY[camelot];
  const lang = pick(LANGS);

  const tags = new Set([g.name.toLowerCase(), ...moods]);
  if (year < 1990) tags.add('vintage');
  if (year >= 2020) tags.add('modern');
  if (bpm < 95)  tags.add('slow');
  if (bpm >= 95 && bpm < 120) tags.add('midtempo');
  if (bpm >= 120 && bpm < 135) tags.add('club');
  if (bpm >= 135) tags.add('fast');

  const lyrics = lyricFor(moods);

  songs.push({
    id: id++,
    title,
    artist,
    album,
    year,
    genre: g.name,
    bpm,
    camelot,
    key,
    energy,
    danceability: dance,
    valence,
    acousticness: acoustic,
    duration,
    moods,
    tags: Array.from(tags),
    language: lang,
    lyrics
  });
}

// shuffle for nicer browsing
for (let i = songs.length - 1; i > 0; i--) {
  const j = Math.floor(rand() * (i + 1));
  [songs[i], songs[j]] = [songs[j], songs[i]];
}
// reassign ids in shuffled order so IDs are stable for routes
songs.forEach((s, i) => (s.id = i + 1));

const out = '/home/user/workspace/bpm-dj/data/songs.json';
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, JSON.stringify(songs));
console.log(`Wrote ${songs.length} songs to ${out}`);
