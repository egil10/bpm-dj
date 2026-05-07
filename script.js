const tracks = [
  {
    title: "One More Time",
    artist: "Daft Punk",
    bpm: 123,
    key: "F# minor",
    energy: 9,
    genre: "French house",
    era: "2000s",
    tags: ["house", "vocal", "peak"],
    note: "Instant hands-up hook; works as an early peak or celebratory reset.",
  },
  {
    title: "Levitating",
    artist: "Dua Lipa",
    bpm: 103,
    key: "B minor",
    energy: 7,
    genre: "Disco pop",
    era: "2020s",
    tags: ["vocal", "pop"],
    note: "Bright pop-disco groove that bridges radio hits into dance classics.",
  },
  {
    title: "Billie Jean",
    artist: "Michael Jackson",
    bpm: 117,
    key: "F# minor",
    energy: 8,
    genre: "Dance pop",
    era: "1980s",
    tags: ["throwback", "vocal"],
    note: "Clean bassline intro makes it easy to mix and immediately recognizable.",
  },
  {
    title: "We Found Love",
    artist: "Rihanna ft. Calvin Harris",
    bpm: 128,
    key: "F# major",
    energy: 10,
    genre: "EDM pop",
    era: "2010s",
    tags: ["peak", "vocal", "house"],
    note: "Big-room release with a vocal everyone catches before the drop.",
  },
  {
    title: "Levels",
    artist: "Avicii",
    bpm: 126,
    key: "C# minor",
    energy: 10,
    genre: "Progressive house",
    era: "2010s",
    tags: ["peak", "house"],
    note: "Festival-scale lift; best when the room is already moving.",
  },
  {
    title: "Don't You Worry Child",
    artist: "Swedish House Mafia",
    bpm: 129,
    key: "B minor",
    energy: 10,
    genre: "Progressive house",
    era: "2010s",
    tags: ["peak", "house", "vocal"],
    note: "Emotional chorus gives the set a huge singalong moment.",
  },
  {
    title: "Bad Romance",
    artist: "Lady Gaga",
    bpm: 119,
    key: "A minor",
    energy: 8,
    genre: "Electropop",
    era: "2000s",
    tags: ["vocal", "pop"],
    note: "Dark pop tension with a chant-like hook that cuts through a crowd.",
  },
  {
    title: "Uptown Funk",
    artist: "Mark Ronson ft. Bruno Mars",
    bpm: 115,
    key: "D minor",
    energy: 9,
    genre: "Funk pop",
    era: "2010s",
    tags: ["vocal", "throwback"],
    note: "Tight funk pocket; strong pivot from modern pop into older grooves.",
  },
  {
    title: "Dancing Queen",
    artist: "ABBA",
    bpm: 101,
    key: "A major",
    energy: 8,
    genre: "Disco",
    era: "1970s",
    tags: ["throwback", "vocal"],
    note: "A reliable cross-generational moment with a softer tempo pocket.",
  },
  {
    title: "September",
    artist: "Earth, Wind & Fire",
    bpm: 126,
    key: "A major",
    energy: 9,
    genre: "Disco funk",
    era: "1970s",
    tags: ["throwback", "vocal"],
    note: "Classic brass and chorus energy; great after a tempo climb.",
  },
  {
    title: "Hung Up",
    artist: "Madonna",
    bpm: 126,
    key: "D minor",
    energy: 9,
    genre: "Dance pop",
    era: "2000s",
    tags: ["house", "throwback", "vocal"],
    note: "Driving pulse and ABBA sample feel polished inside a house run.",
  },
  {
    title: "Can't Get You Out of My Head",
    artist: "Kylie Minogue",
    bpm: 126,
    key: "A minor",
    energy: 8,
    genre: "Electropop",
    era: "2000s",
    tags: ["house", "vocal"],
    note: "Minimal vocal hook leaves plenty of room for creative layering.",
  },
  {
    title: "I Gotta Feeling",
    artist: "The Black Eyed Peas",
    bpm: 128,
    key: "G major",
    energy: 10,
    genre: "Dance pop",
    era: "2000s",
    tags: ["peak", "vocal"],
    note: "Peak-time party signal; useful when the set needs a reset everyone knows.",
  },
  {
    title: "Titanium",
    artist: "David Guetta ft. Sia",
    bpm: 126,
    key: "C minor",
    energy: 10,
    genre: "EDM pop",
    era: "2010s",
    tags: ["peak", "house", "vocal"],
    note: "Huge vocal range and clean four-on-the-floor structure.",
  },
  {
    title: "Break My Soul",
    artist: "Beyonce",
    bpm: 115,
    key: "G# minor",
    energy: 8,
    genre: "House pop",
    era: "2020s",
    tags: ["house", "vocal"],
    note: "House feel with a confident vocal, good for building momentum.",
  },
  {
    title: "Crazy in Love",
    artist: "Beyonce ft. Jay-Z",
    bpm: 99,
    key: "D minor",
    energy: 9,
    genre: "R&B pop",
    era: "2000s",
    tags: ["vocal", "throwback"],
    note: "Brass stab intro lands fast; best as a bold tempo-change anchor.",
  },
  {
    title: "Toxic",
    artist: "Britney Spears",
    bpm: 143,
    key: "C minor",
    energy: 9,
    genre: "Dance pop",
    era: "2000s",
    tags: ["vocal", "throwback"],
    note: "High-energy pop edge that can work double-time against mid-tempo cuts.",
  },
  {
    title: "Yeah!",
    artist: "Usher ft. Lil Jon & Ludacris",
    bpm: 105,
    key: "G minor",
    energy: 9,
    genre: "Crunk&B",
    era: "2000s",
    tags: ["vocal", "throwback"],
    note: "Club-call energy with enough space for hip-hop blends.",
  },
  {
    title: "Temperature",
    artist: "Sean Paul",
    bpm: 125,
    key: "B minor",
    energy: 9,
    genre: "Dancehall",
    era: "2000s",
    tags: ["vocal", "throwback"],
    note: "Rhythmic drive cuts through a house tempo without sounding rigid.",
  },
  {
    title: "Lean On",
    artist: "Major Lazer & DJ Snake ft. MO",
    bpm: 98,
    key: "G minor",
    energy: 8,
    genre: "Dancehall pop",
    era: "2010s",
    tags: ["vocal", "pop"],
    note: "Great mid-tempo pressure valve before climbing into faster records.",
  },
  {
    title: "One Dance",
    artist: "Drake ft. Wizkid & Kyla",
    bpm: 104,
    key: "A# minor",
    energy: 7,
    genre: "Afrobeats pop",
    era: "2010s",
    tags: ["vocal", "pop"],
    note: "Low-slung groove that lets the floor breathe while staying familiar.",
  },
  {
    title: "Flowers",
    artist: "Miley Cyrus",
    bpm: 118,
    key: "A minor",
    energy: 7,
    genre: "Disco pop",
    era: "2020s",
    tags: ["vocal", "pop"],
    note: "Modern, bright, and flexible enough for warm-up or singalong sections.",
  },
  {
    title: "As It Was",
    artist: "Harry Styles",
    bpm: 174,
    key: "B minor",
    energy: 8,
    genre: "Synth pop",
    era: "2020s",
    tags: ["vocal", "pop"],
    note: "Treat as 87 BPM for half-time blends or as a quick indie-pop burst.",
  },
  {
    title: "Blinding Lights",
    artist: "The Weeknd",
    bpm: 171,
    key: "F minor",
    energy: 9,
    genre: "Synth pop",
    era: "2020s",
    tags: ["peak", "vocal"],
    note: "Use half-time around 85.5 BPM or launch it as a high-speed finale.",
  },
  {
    title: "Mr. Brightside",
    artist: "The Killers",
    bpm: 148,
    key: "D# major",
    energy: 10,
    genre: "Indie rock",
    era: "2000s",
    tags: ["peak", "throwback", "vocal"],
    note: "A full-room scream-along when the set needs a rock-leaning payoff.",
  },
  {
    title: "Hey Ya!",
    artist: "OutKast",
    bpm: 160,
    key: "G major",
    energy: 9,
    genre: "Pop rap",
    era: "2000s",
    tags: ["throwback", "vocal"],
    note: "Treat as 80 BPM for creative drops or run full-speed for chaos.",
  },
  {
    title: "Dancing On My Own",
    artist: "Robyn",
    bpm: 117,
    key: "G major",
    energy: 8,
    genre: "Electropop",
    era: "2010s",
    tags: ["vocal", "pop"],
    note: "Bittersweet peak that gives the room a vocal release without max BPM.",
  },
  {
    title: "The Less I Know the Better",
    artist: "Tame Impala",
    bpm: 117,
    key: "C# minor",
    energy: 7,
    genre: "Psych pop",
    era: "2010s",
    tags: ["vocal", "pop"],
    note: "Slinky bassline; useful for a stylish detour inside a vocal run.",
  },
  {
    title: "Another One Bites the Dust",
    artist: "Queen",
    bpm: 110,
    key: "E minor",
    energy: 8,
    genre: "Funk rock",
    era: "1980s",
    tags: ["throwback", "vocal"],
    note: "A sparse bass-led classic that can bridge funk, pop, and rock.",
  },
  {
    title: "Kiss",
    artist: "Prince",
    bpm: 111,
    key: "A minor",
    energy: 8,
    genre: "Funk",
    era: "1980s",
    tags: ["throwback", "vocal"],
    note: "Dry, percussive funk that makes a sleek mid-set left turn.",
  },
  {
    title: "Nanana",
    artist: "Peggy Gou",
    bpm: 130,
    key: "G minor",
    energy: 8,
    genre: "House",
    era: "2020s",
    tags: ["house", "vocal"],
    note: "Modern club cool-down with a clean, hypnotic house pocket.",
  },
  {
    title: "Losing It",
    artist: "FISHER",
    bpm: 125,
    key: "A minor",
    energy: 9,
    genre: "Tech house",
    era: "2010s",
    tags: ["house", "peak"],
    note: "Minimal vocal and punchy drop; strong tool between famous vocal records.",
  },
  {
    title: "Feel So Close",
    artist: "Calvin Harris",
    bpm: 128,
    key: "C# minor",
    energy: 9,
    genre: "EDM pop",
    era: "2010s",
    tags: ["house", "vocal", "peak"],
    note: "Clean vocal build and a reliable four-on-the-floor handoff.",
  },
  {
    title: "Crazy",
    artist: "Gnarls Barkley",
    bpm: 112,
    key: "C minor",
    energy: 7,
    genre: "Soul pop",
    era: "2000s",
    tags: ["vocal", "throwback"],
    note: "Soulful hook that opens room for a lower-tempo vocal pocket.",
  },
  {
    title: "Happy",
    artist: "Pharrell Williams",
    bpm: 160,
    key: "F minor",
    energy: 8,
    genre: "Soul pop",
    era: "2010s",
    tags: ["vocal", "pop"],
    note: "Treat as 80 BPM when blending with mid-tempo party records.",
  },
  {
    title: "D.A.N.C.E.",
    artist: "Justice",
    bpm: 113,
    key: "G major",
    energy: 8,
    genre: "Electro",
    era: "2000s",
    tags: ["house", "vocal"],
    note: "Stylish electro-pop texture that pairs well with French house.",
  },
];

const keyWheel = ["C", "G", "D", "A", "E", "B", "F#", "C#", "G#", "D#", "A#", "F"];
const state = {
  filter: "all",
  search: "",
  targetBpm: 124,
  set: [],
};

const els = {
  trackGrid: document.querySelector("#trackGrid"),
  setList: document.querySelector("#setList"),
  searchInput: document.querySelector("#searchInput"),
  libraryCount: document.querySelector("#libraryCount"),
  setCount: document.querySelector("#setCount"),
  setMinutes: document.querySelector("#setMinutes"),
  setBpm: document.querySelector("#setBpm"),
  targetBpm: document.querySelector("#targetBpm"),
  targetBpmValue: document.querySelector("#targetBpmValue"),
  nextBest: document.querySelector("#nextBest"),
  matchScore: document.querySelector("#matchScore"),
  energyCurve: document.querySelector("#energyCurve"),
  energyLabel: document.querySelector("#energyLabel"),
  mixNote: document.querySelector("#mixNote"),
};

const normalizeBpm = (bpm) => {
  if (bpm > 150) return Math.round((bpm / 2) * 10) / 10;
  return bpm;
};

const keyParts = (key) => {
  const [root, mode = "minor"] = key.split(" ");
  return { root, mode };
};

const keyDistance = (a, b) => {
  const first = keyParts(a);
  const second = keyParts(b);
  const firstIndex = keyWheel.indexOf(first.root);
  const secondIndex = keyWheel.indexOf(second.root);
  if (firstIndex === -1 || secondIndex === -1) return 4;
  const distance = Math.abs(firstIndex - secondIndex);
  const wheelDistance = Math.min(distance, keyWheel.length - distance);
  return wheelDistance + (first.mode === second.mode ? 0 : 0.6);
};

const compatibility = (candidate, previous) => {
  if (!previous) {
    const targetDiff = Math.abs(normalizeBpm(candidate.bpm) - state.targetBpm);
    return Math.max(35, Math.round(100 - targetDiff * 3 + candidate.energy * 2));
  }

  const bpmDiff = Math.abs(normalizeBpm(candidate.bpm) - normalizeBpm(previous.bpm));
  const harmonic = keyDistance(candidate.key, previous.key);
  const energyStep = Math.abs(candidate.energy - previous.energy);
  return Math.max(18, Math.round(100 - bpmDiff * 5 - harmonic * 9 - energyStep * 3));
};

const filteredTracks = () => {
  const query = state.search.trim().toLowerCase();
  return tracks.filter((track) => {
    const matchesFilter = state.filter === "all" || track.tags.includes(state.filter);
    const blob = `${track.title} ${track.artist} ${track.genre} ${track.era} ${track.key}`.toLowerCase();
    return matchesFilter && (!query || blob.includes(query));
  });
};

const isInSet = (track) => state.set.some((item) => item.title === track.title && item.artist === track.artist);

const addTrack = (track) => {
  if (isInSet(track)) return;
  state.set.push(track);
  render();
};

const removeTrack = (index) => {
  state.set.splice(index, 1);
  render();
};

const moveTrack = (index, direction) => {
  const nextIndex = index + direction;
  if (nextIndex < 0 || nextIndex >= state.set.length) return;
  const [track] = state.set.splice(index, 1);
  state.set.splice(nextIndex, 0, track);
  render();
};

const sortByMatch = (list) => {
  const previous = state.set.at(-1);
  return [...list].sort((a, b) => compatibility(b, previous) - compatibility(a, previous));
};

const renderLibrary = () => {
  const list = sortByMatch(filteredTracks());
  const previous = state.set.at(-1);
  els.libraryCount.textContent = `${list.length} tracks`;
  els.trackGrid.innerHTML = list
    .map((track) => {
      const score = compatibility(track, previous);
      const added = isInSet(track);
      return `
        <article class="track-card ${score >= 82 ? "is-match" : ""}">
          <div>
            <h3 class="track-title">${track.title}</h3>
            <p class="track-artist">${track.artist}</p>
          </div>
          <div class="track-meta">
            <span class="pill">${normalizeBpm(track.bpm)} BPM</span>
            <span class="pill">${track.key}</span>
            <span class="pill">Energy ${track.energy}</span>
            <span class="pill">${score}% fit</span>
          </div>
          <p class="track-note">${track.note}</p>
          <div class="track-actions">
            <span class="track-genre">${track.genre} · ${track.era}</span>
            <button class="add-button" type="button" data-add="${tracks.indexOf(track)}" ${added ? "disabled" : ""}>
              ${added ? "Added" : "Add"}
            </button>
          </div>
        </article>
      `;
    })
    .join("");
};

const renderSet = () => {
  if (!state.set.length) {
    els.setList.innerHTML = '<div class="empty-state">Add a track or auto build a set.</div>';
    els.mixNote.textContent = "Pick a first record close to the target BPM, then let the match score guide the next transition.";
    return;
  }

  els.setList.innerHTML = state.set
    .map(
      (track, index) => `
        <article class="set-row">
          <div class="set-row-main">
            <span class="set-index">${index + 1}</span>
            <div>
              <h3 class="set-row-title">${track.title}</h3>
              <p class="set-row-artist">${track.artist}</p>
            </div>
            <div class="set-row-controls">
              <button class="set-control" type="button" data-up="${index}" aria-label="Move up" title="Move up">↑</button>
              <button class="set-control" type="button" data-down="${index}" aria-label="Move down" title="Move down">↓</button>
              <button class="set-control" type="button" data-remove="${index}" aria-label="Remove" title="Remove">×</button>
            </div>
          </div>
          <div class="tag-row">
            <span class="pill">${normalizeBpm(track.bpm)} BPM</span>
            <span class="pill">${track.key}</span>
            <span class="pill">Energy ${track.energy}</span>
          </div>
        </article>
      `,
    )
    .join("");

  const last = state.set.at(-1);
  const best = sortByMatch(tracks.filter((track) => !isInSet(track)))[0];
  els.mixNote.textContent = best
    ? `From ${last.title}, the cleanest next move is ${best.title} by ${best.artist}: ${compatibility(best, last)}% fit, ${normalizeBpm(best.bpm)} BPM, ${best.key}.`
    : "The set already includes every track in the library.";
};

const renderStats = () => {
  const count = state.set.length;
  const minutes = count * 4;
  const averageBpm = count
    ? Math.round(state.set.reduce((total, track) => total + normalizeBpm(track.bpm), 0) / count)
    : "--";
  els.setCount.textContent = count;
  els.setMinutes.textContent = minutes;
  els.setBpm.textContent = averageBpm;
};

const renderNextBest = () => {
  const options = sortByMatch(tracks.filter((track) => !isInSet(track)));
  const best = options[0];
  if (!best) {
    els.nextBest.innerHTML = '<p class="track-note">Library cleared into the set.</p>';
    els.matchScore.textContent = "--";
    return;
  }
  const previous = state.set.at(-1);
  const score = compatibility(best, previous);
  els.matchScore.textContent = `${score}%`;
  els.nextBest.innerHTML = `
    <h3 class="track-title">${best.title}</h3>
    <p class="track-artist">${best.artist}</p>
    <div class="track-meta">
      <span class="pill">${normalizeBpm(best.bpm)} BPM</span>
      <span class="pill">${best.key}</span>
    </div>
    <button class="add-button" type="button" data-add="${tracks.indexOf(best)}">Add</button>
  `;
};

const renderCurve = () => {
  const bars = state.set.length ? state.set : Array.from({ length: 8 }, () => ({ energy: 1 }));
  els.energyCurve.innerHTML = bars
    .slice(0, 12)
    .map((track) => `<span class="energy-bar" style="height:${Math.max(8, track.energy * 7)}px"></span>`)
    .join("");

  if (!state.set.length) {
    els.energyLabel.textContent = "empty";
    return;
  }

  const energies = state.set.map((track) => track.energy);
  const direction = energies.at(-1) > energies[0] ? "building" : energies.at(-1) < energies[0] ? "cooling" : "steady";
  els.energyLabel.textContent = direction;
};

const render = () => {
  renderLibrary();
  renderSet();
  renderStats();
  renderNextBest();
  renderCurve();
};

const autoBuild = () => {
  const seed = sortByMatch(filteredTracks())[0] || tracks[0];
  const nextSet = [seed];

  while (nextSet.length < 8) {
    const previous = nextSet.at(-1);
    const candidates = tracks.filter((track) => !nextSet.includes(track));
    const next = candidates
      .map((track) => ({
        track,
        score: compatibility(track, previous) + Math.min(track.energy, nextSet.length + 4),
      }))
      .sort((a, b) => b.score - a.score)[0].track;
    nextSet.push(next);
  }

  state.set = nextSet;
  render();
  toast("Built an 8-track set");
};

const copySet = async () => {
  if (!state.set.length) return;
  const text = state.set
    .map((track, index) => `${index + 1}. ${track.artist} - ${track.title} (${normalizeBpm(track.bpm)} BPM, ${track.key})`)
    .join("\n");
  try {
    await navigator.clipboard.writeText(text);
    toast("Set copied");
  } catch {
    toast("Clipboard unavailable");
  }
};

const toast = (message) => {
  document.querySelector(".toast")?.remove();
  const node = document.createElement("div");
  node.className = "toast";
  node.textContent = message;
  document.body.append(node);
  window.setTimeout(() => node.remove(), 1800);
};

document.addEventListener("click", (event) => {
  const target = event.target.closest("button");
  if (!target) return;

  if (target.matches("[data-add]")) addTrack(tracks[Number(target.dataset.add)]);
  if (target.matches("[data-remove]")) removeTrack(Number(target.dataset.remove));
  if (target.matches("[data-up]")) moveTrack(Number(target.dataset.up), -1);
  if (target.matches("[data-down]")) moveTrack(Number(target.dataset.down), 1);
  if (target.matches("[data-filter]")) {
    state.filter = target.dataset.filter;
    document.querySelectorAll("[data-filter]").forEach((button) => button.classList.toggle("is-active", button === target));
    render();
  }
});

els.searchInput.addEventListener("input", (event) => {
  state.search = event.target.value;
  render();
});

els.targetBpm.addEventListener("input", (event) => {
  state.targetBpm = Number(event.target.value);
  els.targetBpmValue.textContent = state.targetBpm;
  render();
});

document.querySelector("#shuffleSet").addEventListener("click", autoBuild);
document.querySelector("#clearSet").addEventListener("click", () => {
  state.set = [];
  render();
});
document.querySelector("#exportSet").addEventListener("click", copySet);

render();
