const KEY_POSTS = "op_v6_posts";
const KEY_SAVED = "op_v6_saved";
const KEY_POLL = "op_v6_poll";
const KEY_THEME = "op_v6_theme";
const KEY_LANG = "op_v6_lang";

const COPY = {
  en: {
    brandSub: "Live Culture & AI",
    navStream: "Pulse Stream",
    navSports: "Sports & Tables",
    navMusic: "Music & Player",
    navNews: "Breaking News",
    navEntertainment: "Entertainment",
    navAi: "AI Studio",
    navSaved: "Saved",
    creatorRole: "Founder & Architect",
    stageTitle: "Pulse Stream",
    stageSubtitle: "Sports fixtures & tables, music queue, news, entertainment, AI, and live discussions.",
    postBtn: "Post",
    pollKicker: "COMMUNITY POLL",
    pollQuestion: "Which hub are you tuning into most today?",
    trendKicker: "TRENDING NOW",
    trendTitle: "Hot Topics"
  },
  sw: {
    brandSub: "Utamaduni na AI",
    navStream: "Mtiririko",
    navSports: "Michezo na Jedwali",
    navMusic: "Muziki na Kicheza",
    navNews: "Habari",
    navEntertainment: "Burudani",
    navAi: "Studio ya AI",
    navSaved: "Zilizohifadhiwa",
    creatorRole: "Mwanzilishi na Mbunifu",
    stageTitle: "Mtiririko Mkuu",
    stageSubtitle: "Ratiba na msimamo wa michezo, muziki, habari, burudani, na AI.",
    postBtn: "Chapisha",
    pollKicker: "KURA YA JAMII",
    pollQuestion: "Unapenda kitengo gani zaidi leo?",
    trendKicker: "VINAVUMA",
    trendTitle: "Mada Moto"
  },
  fr: {
    brandSub: "Culture & IA",
    navStream: "Fil Principal",
    navSports: "Sports & Classements",
    navMusic: "Musique & Lecteur",
    navNews: "Actualités",
    navEntertainment: "Divertissement",
    navAi: "Studio IA",
    navSaved: "Enregistrés",
    creatorRole: "Fondateur & Architecte",
    stageTitle: "Fil Principal",
    stageSubtitle: "Matchs & classements, file musicale, actus, divertissement et IA.",
    postBtn: "Publier",
    pollKicker: "SONDAGE",
    pollQuestion: "Quel pôle suivez-vous le plus aujourd'hui ?",
    trendKicker: "TENDANCES",
    trendTitle: "Sujets chauds"
  },
  es: {
    brandSub: "Cultura e IA",
    navStream: "Flujo Principal",
    navSports: "Deportes y Tablas",
    navMusic: "Música y Reproductor",
    navNews: "Noticias",
    navEntertainment: "Entretenimiento",
    navAi: "Estudio IA",
    navSaved: "Guardados",
    creatorRole: "Fundador y Arquitecto",
    stageTitle: "Flujo Principal",
    stageSubtitle: "Partidos y tablas, cola musical, noticias, entretenimiento e IA.",
    postBtn: "Publicar",
    pollKicker: "ENCUESTA",
    pollQuestion: "¿Qué sección sigues más hoy?",
    trendKicker: "TENDENCIAS",
    trendTitle: "Temas del momento"
  }
};

const SPORTS_DATA = {
  epl: {
    label: "Premier League",
    matches: [
      { status: "LIVE 67'", type: "live", home: "Manchester City", homeScore: 2, away: "Arsenal", awayScore: 1, note: "Etihad • Tactical battle" },
      { status: "FT", type: "ft", home: "Liverpool", homeScore: 3, away: "Tottenham", awayScore: 1, note: "Anfield • Full time" },
      { status: "20:00", type: "up", home: "Chelsea", homeScore: "-", away: "Newcastle", awayScore: "-", note: "Stamford Bridge • Upcoming" }
    ],
    standings: [
      { pos: 1, team: "Manchester City", p: 14, w: 10, d: 2, l: 2, gd: "+19", pts: 32 },
      { pos: 2, team: "Liverpool", p: 14, w: 9, d: 3, l: 2, gd: "+15", pts: 30 },
      { pos: 3, team: "Arsenal", p: 14, w: 9, d: 2, l: 3, gd: "+14", pts: 29 },
      { pos: 4, team: "Tottenham", p: 14, w: 7, d: 3, l: 4, gd: "+6", pts: 24 }
    ]
  },
  ucl: {
    label: "Champions League",
    matches: [
      { status: "LIVE 78'", type: "live", home: "Real Madrid", homeScore: 2, away: "Atlético Madrid", awayScore: 2, note: "Bernabéu • Knockout clash" },
      { status: "FT", type: "ft", home: "Barcelona", homeScore: 3, away: "Bayern Munich", awayScore: 1, note: "Montjuïc • Full time" },
      { status: "23:00", type: "up", home: "Inter Milan", homeScore: "-", away: "PSG", awayScore: "-", note: "San Siro • Later" }
    ],
    standings: [
      { pos: 1, team: "Liverpool", p: 5, w: 5, d: 0, l: 0, gd: "+11", pts: 15 },
      { pos: 2, team: "Barcelona", p: 5, w: 4, d: 0, l: 1, gd: "+12", pts: 12 },
      { pos: 3, team: "Inter Milan", p: 5, w: 4, d: 1, l: 0, gd: "+7", pts: 13 },
      { pos: 4, team: "Atlético Madrid", p: 5, w: 3, d: 0, l: 2, gd: "+2", pts: 9 }
    ]
  },
  laliga: {
    label: "La Liga",
    matches: [
      { status: "FT", type: "ft", home: "Real Sociedad", homeScore: 2, away: "Athletic Club", awayScore: 0, note: "Anoeta • Basque derby" },
      { status: "21:30", type: "up", home: "Atlético Madrid", homeScore: "-", away: "Sevilla", awayScore: "-", note: "Metropolitano • Upcoming" }
    ],
    standings: [
      { pos: 1, team: "Barcelona", p: 15, w: 12, d: 1, l: 2, gd: "+26", pts: 37 },
      { pos: 2, team: "Real Madrid", p: 15, w: 10, d: 3, l: 2, gd: "+18", pts: 33 },
      { pos: 3, team: "Atlético Madrid", p: 15, w: 9, d: 5, l: 1, gd: "+13", pts: 32 },
      { pos: 4, team: "Real Sociedad", p: 15, w: 7, d: 4, l: 4, gd: "+4", pts: 25 }
    ]
  }
};

const MUSIC_TRACKS = [
  {
    id: 1,
    title: "Joga Bonito",
    artist: "AJ Tracey",
    genre: "hiphop",
    duration: "3:23",
    src: "",
    watchUrl: "https://www.youtube.com/watch?v=Zkfi49Voabo"
  },
  {
    id: 2,
    title: "I Will Never Forget You (Forget You)",
    artist: "Bensoul",
    genre: "afro",
    duration: "4:22",
    src: "",
    watchUrl: "https://www.youtube.com/watch?v=jn4hS0X1Apw"
  },
  {
    id: 3,
    title: "Papa Lolo",
    artist: "Mose Fan Fan",
    genre: "afro",
    duration: "4:12",
    src: "",
    watchUrl: "https://www.youtube.com/watch?v=0L0FbItE-vs"
  },
  {
    id: 4,
    title: "Pacha Wangu",
    artist: "Rich Mavoko",
    genre: "afro",
    duration: "3:27",
    src: "",
    watchUrl: "https://www.youtube.com/watch?v=C9LDCMW1JjQ"
  },
  {
    id: 5,
    title: "Nitachelewa",
    artist: "Ibraah",
    genre: "afro",
    duration: "3:28",
    src: "",
    watchUrl: "https://www.youtube.com/watch?v=5OwFhc_gvf0"
  },
  {
    id: 6,
    title: "Moaners / Manners",
    artist: "K-Trap",
    genre: "hiphop",
    duration: "3:05",
    src: "",
    watchUrl: "https://www.youtube.com/watch?v=8mPQJwKog2M"
  },
  {
    id: 7,
    title: "Moonlight",
    artist: "XXXTENTACION",
    genre: "hiphop",
    duration: "2:15",
    src: "",
    watchUrl: "https://www.youtube.com/watch?v=ic9KOmxNrDc"
  },
  {
    id: 8,
    title: "Let Me Down Slowly",
    artist: "Alec Benjamin",
    genre: "classics",
    duration: "2:49",
    src: "",
    watchUrl: "https://www.youtube.com/watch?v=ml3vTanQPW4"
  },
  {
    id: 9,
    title: "Hello",
    artist: "Adele",
    genre: "classics",
    duration: "4:55",
    src: "",
    watchUrl: "https://en.wikipedia.org/wiki/Hello_(Adele_song)"
  },
  {
    id: 10,
    title: "They Don't Care About Us",
    artist: "Michael Jackson",
    genre: "classics",
    duration: "4:44",
    src: "",
    watchUrl: "https://www.youtube.com/watch?v=UM-DCXkh70w"
  }
];

const NEWS_ITEMS = [
  { cat: "Tech", title: "Static Web & Local-First Apps", body: "Fast browser apps store user state locally and deploy cleanly to static hosts without server lag." },
  { cat: "Campus", title: "University Project Showcases", body: "Students building practical tools, planners, and community hubs turn coursework into real portfolios." },
  { cat: "Football", title: "Midfield Control in Top Leagues", body: "Teams balancing press intensity with calm possession continue to dominate tight league runs." },
  { cat: "Music", title: "Cross-Border Sound Discovery", body: "Afro-fusion, drill, rumba, and hip-hop listeners increasingly mix regional and global tracks in daily queues." },
  { cat: "AI", title: "Structured Prompting for Builders", body: "Clear role, input context, and step-by-step constraints produce sharper code and study outlines." },
  { cat: "Digital", title: "Creator Ownership & Backups", body: "Exporting JSON and CSV backups keeps personal data portable across devices and browsers." },
  { cat: "Science", title: "Applied Math & Data Workflows", body: "Combining statistical intuition with spreadsheets and scripts speeds up quantitative problem solving." },
  { cat: "Gaming", title: "Classic Sandboxes & Replayability", body: "Open-world missions and co-op modes remain popular for quick stress-relief sessions." },
  { cat: "Economy", title: "Digital Goods & Online Payments", body: "Clear pricing, instant delivery, and reliable checkout flows anchor digital media storefronts." },
  { cat: "Culture", title: "Community Debates & Polls", body: "Interactive polls and threaded replies keep topic hubs lively around live events and releases." }
];

const ENT_ITEMS = [
  { cat: "Screen", title: "Mystery & Thriller Series Watch", body: "High-tension plot twists and character-driven episodes keep viewers debating every finale." },
  { cat: "Gaming", title: "Open-World & Co-Op Sessions", body: "Classic city sandboxes and tactical co-op missions remain staples for quick PC sessions." },
  { cat: "Culture", title: "Weekend Watch & Sound Picks", body: "Pair a sharp thriller or match replay with a late-night playlist." },
  { cat: "Pop", title: "Short-Form Clips & Captions", body: "Punchy hooks and clear visuals drive shares across social feeds." }
];

const INITIAL_POSTS = [
  {
    id: 1,
    author: "Madimwa John Sande",
    hub: "sports",
    tag: "Manchester City vs Arsenal",
    text: "Control in midfield and clean build-up under pressure decide top-of-the-table clashes. How do you see the second half playing out?",
    likes: 18,
    replies: [{ author: "Brian", text: "Whoever wins the second balls in central midfield takes control." }]
  },
  {
    id: 2,
    author: "OmniPulse Sound",
    hub: "music",
    tag: "Music & Player",
    text: "Load a local .mp3/.wav file, paste a direct audio URL, or open the official song link right from the queue.",
    likes: 24,
    replies: []
  }
];

const POLL_ITEMS = [
  { id: "sports", label: "Sports & Tables" },
  { id: "music", label: "Music & Player" },
  { id: "news", label: "Breaking News" },
  { id: "entertainment", label: "Entertainment" },
  { id: "ai", label: "AI Studio" }
];

const TREND_TAGS = ["Champions League", "Premier League", "Joga Bonito", "Bensoul", "AI Prompts"];

let posts = JSON.parse(localStorage.getItem(KEY_POSTS)) || INITIAL_POSTS;
let savedIds = JSON.parse(localStorage.getItem(KEY_SAVED)) || [];
let pollVotes = JSON.parse(localStorage.getItem(KEY_POLL)) || {
  sports: 16,
  music: 12,
  news: 7,
  entertainment: 9,
  ai: 14
};

let activeView = "stream";
let activeLeague = "epl";
let activeGenre = "all";
let activeNewsCat = "All";
let currentTrackId = 1;
let assignTargetTrackId = null;
let activeChip = "all";

const audioPlayer = new Audio();
audioPlayer.volume = 0.75;

const filePicker = document.createElement("input");
filePicker.type = "file";
filePicker.accept = "audio/*";
filePicker.multiple = true;
filePicker.hidden = true;
document.body.appendChild(filePicker);

const navLinks = document.querySelectorAll(".nav-link");
const stageTitle = document.getElementById("stageTitle");
const stageSubtitle = document.getElementById("stageSubtitle");
const hubStage = document.getElementById("hubStage");
const composerForm = document.getElementById("composerForm");
const postsStream = document.getElementById("postsStream");
const globalSearch = document.getElementById("globalSearch");
const quickHubFilter = document.getElementById("quickHubFilter");
const savedCountPill = document.getElementById("savedCountPill");
const pollOptions = document.getElementById("pollOptions");
const trendList = document.getElementById("trendList");
const langSelect = document.getElementById("langSelect");
const themeToggle = document.getElementById("themeToggle");

function saveState() {
  localStorage.setItem(KEY_POSTS, JSON.stringify(posts));
  localStorage.setItem(KEY_SAVED, JSON.stringify(savedIds));
  localStorage.setItem(KEY_POLL, JSON.stringify(pollVotes));
}

function setTheme(mode) {
  const clean = mode === "light" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", clean);
  localStorage.setItem(KEY_THEME, clean);
  themeToggle.textContent = clean === "dark" ? "☀️ Light" : "🌙 Dark";
}

function setLang(lang) {
  const dict = COPY[lang] || COPY.en;
  document.documentElement.lang = lang;
  localStorage.setItem(KEY_LANG, lang);
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key]) el.textContent = dict[key];
  });
}

function addFeedPost(hub, tag, text) {
  const author = document.getElementById("authorName").value.trim() || "Madimwa John Sande";
  posts.unshift({
    id: Date.now(),
    author,
    hub,
    tag,
    text,
    likes: 1,
    replies: []
  });
  saveState();
  renderStream();
}

function playTrackById(trackId) {
  const track = MUSIC_TRACKS.find((t) => t.id === trackId);
  if (!track) return;
  currentTrackId = track.id;

  if (!track.src) {
    assignTargetTrackId = track.id;
    filePicker.multiple = false;
    filePicker.click();
    return;
  }

  if (audioPlayer.src !== track.src) {
    audioPlayer.src = track.src;
  }
  audioPlayer.play().catch(() => {});
  renderMusicStage();
}

filePicker.addEventListener("change", (e) => {
  const files = [...(e.target.files || [])];
  if (files.length === 0) {
    assignTargetTrackId = null;
    return;
  }

  if (assignTargetTrackId !== null) {
    const target = MUSIC_TRACKS.find((t) => t.id === assignTargetTrackId);
    if (target) {
      target.src = URL.createObjectURL(files[0]);
      currentTrackId = target.id;
      audioPlayer.src = target.src;
      audioPlayer.play().catch(() => {});
    }
    assignTargetTrackId = null;
  } else {
    files.forEach((f, i) => {
      const cleanName = f.name.replace(/\.[^/.]+$/, "");
      MUSIC_TRACKS.push({
        id: Date.now() + i,
        title: cleanName,
        artist: "Local Audio File",
        genre: "all",
        duration: "Audio",
        src: URL.createObjectURL(f),
        watchUrl: ""
      });
    });
    const lastAdded = MUSIC_TRACKS[MUSIC_TRACKS.length - 1];
    if (lastAdded) {
      currentTrackId = lastAdded.id;
      audioPlayer.src = lastAdded.src;
      audioPlayer.play().catch(() => {});
    }
  }

  filePicker.value = "";
  renderMusicStage();
});

audioPlayer.addEventListener("play", () => {
  if (activeView === "music") renderMusicStage();
});
audioPlayer.addEventListener("pause", () => {
  if (activeView === "music") renderMusicStage();
});
audioPlayer.addEventListener("timeupdate", () => {
  const fill = document.getElementById("audioProgressFill");
  if (!fill || !audioPlayer.duration) return;
  const pct = Math.min(100, Math.round((audioPlayer.currentTime / audioPlayer.duration) * 100));
  fill.style.width = `${pct}%`;
});
audioPlayer.addEventListener("ended", () => {
  const idx = MUSIC_TRACKS.findIndex((t) => t.id === currentTrackId);
  const next = MUSIC_TRACKS[(idx + 1) % MUSIC_TRACKS.length];
  if (next && next.src) {
    playTrackById(next.id);
  } else {
    renderMusicStage();
  }
});

function renderSportsStage() {
  const league = SPORTS_DATA[activeLeague] || SPORTS_DATA.epl;
  hubStage.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
      <h2>⚽ Match Center &amp; Standings — ${league.label}</h2>
      <div class="subbar" style="margin:0;">
        <button type="button" class="subtab ${activeLeague === "epl" ? "active" : ""}" data-league="epl">Premier League</button>
        <button type="button" class="subtab ${activeLeague === "ucl" ? "active" : ""}" data-league="ucl">Champions League</button>
        <button type="button" class="subtab ${activeLeague === "laliga" ? "active" : ""}" data-league="laliga">La Liga</button>
      </div>
    </div>

    <div class="fixtures-grid" style="margin-top:0.85rem;">
      ${league.matches
        .map((m) => {
          const stClass = m.type === "live" ? "status-live" : m.type === "ft" ? "status-ft" : "";
          return `
            <div class="match-card">
              <div class="match-top">
                <span class="${stClass}">${m.status}</span>
                <span>${m.note}</span>
              </div>
              <div class="match-row"><span>${m.home}</span><span>${m.homeScore}</span></div>
              <div class="match-row"><span>${m.away}</span><span>${m.awayScore}</span></div>
              <button type="button" class="btn-mini" data-discuss-match="${m.home} vs ${m.away} (${league.label})">
                💬 Discuss Match
              </button>
            </div>
          `;
        })
        .join("")}
    </div>

    <div class="table-wrap">
      <table class="standings-table">
        <thead>
          <tr><th>#</th><th>Team</th><th>P</th><th>W</th><th>D</th><th>L</th><th>GD</th><th>Pts</th></tr>
        </thead>
        <tbody>
          ${league.standings
            .map(
              (r) => `
              <tr>
                <td>${r.pos}</td>
                <td><strong>${r.team}</strong></td>
                <td>${r.p}</td>
                <td>${r.w}</td>
                <td>${r.d}</td>
                <td>${r.l}</td>
                <td>${r.gd}</td>
                <td><strong>${r.pts}</strong></td>
              </tr>
            `
            )
            .join("")}
        </tbody>
      </table>
    </div>
  `;

  hubStage.querySelectorAll("[data-league]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeLeague = btn.dataset.league;
      renderSportsStage();
    });
  });

  hubStage.querySelectorAll("[data-discuss-match]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const matchLabel = btn.dataset.discussMatch;
      addFeedPost("sports", matchLabel, `Matchday thread for ${matchLabel}: score predictions, key players, and tactics?`);
      postsStream.scrollIntoView({ behavior: "smooth" });
    });
  });
}

function renderMusicStage() {
  const activeTrack = MUSIC_TRACKS.find((t) => t.id === currentTrackId) || MUSIC_TRACKS[0];
  const isPlayingReal = !audioPlayer.paused && !audioPlayer.ended;
  const visibleTracks =
    activeGenre === "all" ? MUSIC_TRACKS : MUSIC_TRACKS.filter((t) => t.genre === activeGenre);

  hubStage.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
      <h2>🎧 Music Player &amp; Queue (${MUSIC_TRACKS.length} Tracks)</h2>
      <div class="subbar" style="margin:0;">
        <button type="button" class="subtab ${activeGenre === "all" ? "active" : ""}" data-genre="all">All (${MUSIC_TRACKS.length})</button>
        <button type="button" class="subtab ${activeGenre === "afro" ? "active" : ""}" data-genre="afro">Afro &amp; East Africa</button>
        <button type="button" class="subtab ${activeGenre === "hiphop" ? "active" : ""}" data-genre="hiphop">Hip-Hop &amp; R&amp;B</button>
        <button type="button" class="subtab ${activeGenre === "classics" ? "active" : ""}" data-genre="classics">Classics &amp; Pop</button>
      </div>
    </div>

    <div class="player-deck" style="margin-top:0.85rem;">
      <div class="player-top">
        <div>
          <small style="color:var(--spotify); font-weight:700;">
            ${activeTrack.src ? (isPlayingReal ? "🔊 PLAYING AUDIO" : "PAUSED") : "NO DIRECT AUDIO FILE YET — LOAD FILE OR PASTE URL"}
          </small>
          <h3 style="font-size:1rem;">${activeTrack.title} — ${activeTrack.artist}</h3>
          <small style="color:var(--muted);">Duration: ${activeTrack.duration}</small>
        </div>
        <div class="player-controls-row">
          <button type="button" class="btn-outline-sm" id="addLocalFilesBtn">+ Add Songs</button>
          <button type="button" class="btn-outline-sm" id="setUrlBtn">Paste Audio URL</button>
          <button type="button" class="btn-spotify" id="mainPlayPauseBtn">
            ${isPlayingReal ? "❚❚ Pause" : "▶ Play"}
          </button>
          ${
            activeTrack.watchUrl
              ? `<a class="btn-outline-sm" style="text-decoration:none;" href="${activeTrack.watchUrl}" target="_blank" rel="noopener noreferrer">Open Song Link ↗</a>`
              : ""
          }
        </div>
      </div>
      <div class="player-controls-row">
        <div class="progress-track" style="flex:1; min-width:180px;">
          <div id="audioProgressFill" class="progress-fill" style="width:0%;"></div>
        </div>
        <label class="vol-wrap">
          <span>Vol</span>
          <input type="range" id="volSlider" min="0" max="100" value="${Math.round(audioPlayer.volume * 100)}" />
        </label>
      </div>
    </div>

    <div class="track-list">
      ${visibleTracks
        .map(
          (t) => `
          <div class="track-row ${t.id === currentTrackId ? "playing" : ""}">
            <div>
              <strong>${t.title}</strong>
              <span style="color:var(--muted); font-size:0.82rem;"> • ${t.artist} (${t.duration})</span>
              <span style="color:${t.src ? "var(--spotify)" : "var(--muted)"}; font-size:0.74rem; margin-left:0.35rem;">
                ${t.src ? "[Audio Ready]" : "[No Direct Audio]"}
              </span>
            </div>
            <div class="track-actions">
              ${
                t.watchUrl
                  ? `<a class="btn-mini" style="text-decoration:none;" href="${t.watchUrl}" target="_blank" rel="noopener noreferrer">Watch/Listen ↗</a>`
                  : ""
              }
              <button type="button" class="btn-mini" data-pick-for="${t.id}">Load File</button>
              <button type="button" class="btn-mini" data-play-track="${t.id}">
                ${t.id === currentTrackId && isPlayingReal ? "🔊 Playing" : "▶ Play"}
              </button>
            </div>
          </div>
        `
        )
        .join("")}
    </div>
  `;

  hubStage.querySelectorAll("[data-genre]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeGenre = btn.dataset.genre;
      renderMusicStage();
    });
  });

  document.getElementById("addLocalFilesBtn").addEventListener("click", () => {
    assignTargetTrackId = null;
    filePicker.multiple = true;
    filePicker.click();
  });

  document.getElementById("setUrlBtn").addEventListener("click", () => {
    const url = prompt(`Paste a direct audio URL (.mp3 / .ogg / stream) for "${activeTrack.title}":`, activeTrack.src || "");
    if (url && url.trim()) {
      activeTrack.src = url.trim();
      audioPlayer.src = activeTrack.src;
      audioPlayer.play().catch(() => {});
      renderMusicStage();
    }
  });

  document.getElementById("mainPlayPauseBtn").addEventListener("click", () => {
    if (!activeTrack.src) {
      assignTargetTrackId = activeTrack.id;
      filePicker.multiple = false;
      filePicker.click();
      return;
    }
    if (audioPlayer.paused) {
      audioPlayer.play().catch(() => {});
    } else {
      audioPlayer.pause();
    }
    renderMusicStage();
  });

  document.getElementById("volSlider").addEventListener("input", (e) => {
    audioPlayer.volume = Number(e.target.value) / 100;
  });

  hubStage.querySelectorAll("[data-pick-for]").forEach((btn) => {
    btn.addEventListener("click", () => {
      assignTargetTrackId = Number(btn.dataset.pickFor);
      filePicker.multiple = false;
      filePicker.click();
    });
  });

  hubStage.querySelectorAll("[data-play-track]").forEach((btn) => {
    btn.addEventListener("click", () => {
      playTrackById(Number(btn.dataset.playTrack));
    });
  });
}

function renderNewsStage() {
  const categories = ["All", ...new Set(NEWS_ITEMS.map((n) => n.cat))];
  const filtered =
    activeNewsCat === "All"
      ? NEWS_ITEMS
      : NEWS_ITEMS.filter((n) => n.cat === activeNewsCat);

  hubStage.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
      <h2>📰 Breaking News &amp; Briefings (${NEWS_ITEMS.length} Stories)</h2>
      <div class="subbar" style="margin:0;">
        ${categories
          .map(
            (cat) => `
            <button type="button" class="subtab ${activeNewsCat === cat ? "active" : ""}" data-news-cat="${cat}">${cat}</button>
          `
          )
          .join("")}
      </div>
    </div>

    <div class="cards-grid" style="margin-top:0.85rem;">
      ${filtered
        .map(
          (item) => `
          <div class="info-card">
            <div>
              <span class="badge-cat">${item.cat}</span>
              <h3 style="margin-top:0.4rem;">${item.title}</h3>
              <p>${item.body}</p>
            </div>
            <button type="button" class="btn-mini" data-open-thread="${item.title}">Open Discussion</button>
          </div>
        `
        )
        .join("")}
    </div>
  `;

  hubStage.querySelectorAll("[data-news-cat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeNewsCat = btn.dataset.newsCat;
      renderNewsStage();
    });
  });

  hubStage.querySelectorAll("[data-open-thread]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const topic = btn.dataset.openThread;
      addFeedPost("news", topic, `News thread: ${topic} — what are your thoughts?`);
      postsStream.scrollIntoView({ behavior: "smooth" });
    });
  });
}

function renderCardsStage(heading, items, hubKey) {
  hubStage.innerHTML = `
    <h2>${heading}</h2>
    <div class="cards-grid" style="margin-top:0.85rem;">
      ${items
        .map(
          (item) => `
          <div class="info-card">
            <div>
              <span class="badge-cat">${item.cat}</span>
              <h3 style="margin-top:0.4rem;">${item.title}</h3>
              <p>${item.body}</p>
            </div>
            <button type="button" class="btn-mini" data-open-thread="${item.title}">Open Discussion</button>
          </div>
        `
        )
        .join("")}
    </div>
  `;

  hubStage.querySelectorAll("[data-open-thread]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const topic = btn.dataset.openThread;
      addFeedPost(hubKey, topic, `Thread on ${topic}: what's your perspective?`);
      postsStream.scrollIntoView({ behavior: "smooth" });
    });
  });
}

function renderAiStage() {
  hubStage.innerHTML = `
    <h2>⚡ AI Studio — Prompt &amp; Breakdown Builder</h2>
    <p style="color:var(--muted); font-size:0.83rem; margin-bottom:0.75rem;">
      Generate structured outlines for study, sports analysis, music/content hooks, or software builds.
    </p>
    <div class="ai-panel">
      <div class="subbar" style="margin:0;">
        <button type="button" class="subtab active" data-preset="Study Plan">Study Plan</button>
        <button type="button" class="subtab" data-preset="Match & Tactics">Match &amp; Tactics</button>
        <button type="button" class="subtab" data-preset="Content Hook">Content Hook</button>
        <button type="button" class="subtab" data-preset="Code Architecture">Code Architecture</button>
      </div>
      <textarea id="aiPromptBox" rows="2" placeholder="Enter your topic or question..."></textarea>
      <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
        <button type="button" class="btn-primary-sm" id="generateAiBtn">Generate</button>
        <button type="button" class="btn-outline-sm" id="postAiBtn">Post Result to Stream</button>
      </div>
      <div id="aiOutput" class="ai-result">Choose a mode and enter a topic to generate a structured response.</div>
    </div>
  `;

  let mode = "Study Plan";
  const aiPromptBox = document.getElementById("aiPromptBox");
  const aiOutput = document.getElementById("aiOutput");

  hubStage.querySelectorAll("[data-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      hubStage.querySelectorAll("[data-preset]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      mode = btn.dataset.preset;
    });
  });

  document.getElementById("generateAiBtn").addEventListener("click", () => {
    const q = aiPromptBox.value.trim() || "Structured execution plan";
    aiOutput.textContent =
      `[${mode}] ${q}\n\n` +
      `1. Core Focus: Clarify the exact outcome and constraints for "${q}".\n` +
      `2. Action Steps: Execute in focused steps, verify edge cases, and summarize key points.\n` +
      `3. Next Move: Test it immediately and share notes with the community.`;
  });

  document.getElementById("postAiBtn").addEventListener("click", () => {
    const out = aiOutput.textContent.trim();
    if (!out) return;
    addFeedPost("ai", mode, out);
    postsStream.scrollIntoView({ behavior: "smooth" });
  });
}

function renderHubStage() {
  if (activeView === "stream" || activeView === "saved") {
    hubStage.style.display = "none";
    return;
  }
  hubStage.style.display = "block";
  if (activeView === "sports") renderSportsStage();
  else if (activeView === "music") renderMusicStage();
  else if (activeView === "news") renderNewsStage();
  else if (activeView === "entertainment") renderCardsStage("🎬 Entertainment, Screen & Gaming", ENT_ITEMS, "entertainment");
  else if (activeView === "ai") renderAiStage();
}

function renderPoll() {
  pollOptions.innerHTML = POLL_ITEMS.map(
    (item) => `
      <button type="button" class="poll-btn" data-poll="${item.id}">
        <span>${item.label}</span>
        <strong>${pollVotes[item.id] || 0}</strong>
      </button>
    `
  ).join("");
}

function renderTrends() {
  trendList.innerHTML = TREND_TAGS.map(
    (tag) => `<button type="button" class="trend-pill" data-search-tag="${tag}">#${tag}</button>`
  ).join("");
}

function renderStream() {
  savedCountPill.textContent = String(savedIds.length);
  const query = globalSearch.value.trim().toLowerCase();

  const filtered = posts.filter((p) => {
    if (activeView === "saved" && !savedIds.includes(p.id)) return false;
    if (activeView !== "stream" && activeView !== "saved" && p.hub !== activeView) return false;
    if (activeView === "stream" && activeChip !== "all" && p.hub !== activeChip) return false;
    if (!query) return true;
    return (
      p.text.toLowerCase().includes(query) ||
      p.author.toLowerCase().includes(query) ||
      (p.tag && p.tag.toLowerCase().includes(query)) ||
      p.hub.toLowerCase().includes(query)
    );
  });

  if (filtered.length === 0) {
    postsStream.innerHTML = `<div class="post-item"><p style="color:var(--muted);">No posts match this view or search. Start a thread above.</p></div>`;
    return;
  }

  postsStream.innerHTML = filtered
    .map((p) => {
      const saved = savedIds.includes(p.id);
      return `
        <article class="post-item">
          <div class="post-head">
            <strong>${p.author}</strong>
            <div style="display:flex; gap:0.35rem; align-items:center;">
              ${p.tag ? `<span class="badge-cat">${p.tag}</span>` : ""}
              <span class="badge-cat">${p.hub}</span>
            </div>
          </div>
          <p style="white-space:pre-line;">${p.text}</p>
          <div class="post-actions-bar">
            <button type="button" class="btn-mini" data-like="${p.id}">👍 ${p.likes}</button>
            <button type="button" class="btn-mini" data-save="${p.id}">${saved ? "★ Saved" : "☆ Save"}</button>
          </div>
          <div class="reply-thread">
            ${p.replies.map((r) => `<div class="reply-line"><strong>${r.author}:</strong> ${r.text}</div>`).join("")}
            <form class="reply-form" data-reply="${p.id}">
              <input type="text" placeholder="Write a reply..." required />
              <button type="submit" class="btn-mini">Reply</button>
            </form>
          </div>
        </article>
      `;
    })
    .join("");
}

function switchView(viewName) {
  activeView = viewName;
  navLinks.forEach((l) => l.classList.toggle("active", l.dataset.view === viewName));
  const dict = COPY[langSelect.value] || COPY.en;

  if (viewName === "stream") {
    stageTitle.textContent = dict.stageTitle;
    stageSubtitle.textContent = dict.stageSubtitle;
  } else if (viewName === "saved") {
    stageTitle.textContent = dict.navSaved;
    stageSubtitle.textContent = "Bookmarked posts across sports, music, news, entertainment, and AI.";
  } else {
    const activeLink = document.querySelector(`.nav-link[data-view="${viewName}"]`);
    stageTitle.textContent = activeLink ? activeLink.textContent.trim() : viewName;
    stageSubtitle.textContent = `Interactive ${viewName} hub & live community discussion.`;
    document.getElementById("postHub").value = viewName;
  }

  renderHubStage();
  renderStream();
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => switchView(link.dataset.view));
});

document.querySelectorAll("[data-quick-view]").forEach((btn) => {
  btn.addEventListener("click", () => {
    switchView(btn.dataset.quickView);
    hubStage.scrollIntoView({ behavior: "smooth" });
  });
});

quickHubFilter.addEventListener("click", (e) => {
  const chip = e.target.closest(".filter-chip");
  if (!chip) return;
  quickHubFilter.querySelectorAll(".filter-chip").forEach((c) => c.classList.remove("active"));
  chip.classList.add("active");
  activeChip = chip.dataset.filter;
  renderStream();
});

composerForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const hub = document.getElementById("postHub").value;
  const tag = document.getElementById("postTag").value.trim();
  const text = document.getElementById("postText").value.trim();
  if (!text) return;
  addFeedPost(hub, tag, text);
  document.getElementById("postText").value = "";
});

postsStream.addEventListener("click", (e) => {
  const likeBtn = e.target.closest("[data-like]");
  if (likeBtn) {
    const id = Number(likeBtn.dataset.like);
    posts = posts.map((p) => (p.id === id ? { ...p, likes: p.likes + 1 } : p));
    saveState();
    renderStream();
    return;
  }

  const saveBtn = e.target.closest("[data-save]");
  if (saveBtn) {
    const id = Number(saveBtn.dataset.save);
    savedIds = savedIds.includes(id) ? savedIds.filter((x) => x !== id) : [...savedIds, id];
    saveState();
    renderStream();
  }
});

postsStream.addEventListener("submit", (e) => {
  const form = e.target.closest("[data-reply]");
  if (!form) return;
  e.preventDefault();
  const id = Number(form.dataset.reply);
  const input = form.querySelector("input");
  const text = input.value.trim();
  if (!text) return;
  const author = document.getElementById("authorName").value.trim() || "Member";

  posts = posts.map((p) =>
    p.id === id ? { ...p, replies: [...p.replies, { author, text }] } : p
  );
  saveState();
  renderStream();
});

pollOptions.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-poll]");
  if (!btn) return;
  const k = btn.dataset.poll;
  pollVotes[k] = (pollVotes[k] || 0) + 1;
  saveState();
  renderPoll();
});

trendList.addEventListener("click", (e) => {
  const pill = e.target.closest("[data-search-tag]");
  if (!pill) return;
  globalSearch.value = pill.dataset.searchTag;
  renderStream();
});

globalSearch.addEventListener("input", renderStream);

themeToggle.addEventListener("click", () => {
  const cur = document.documentElement.getAttribute("data-theme");
  setTheme(cur === "dark" ? "light" : "dark");
});

langSelect.addEventListener("change", () => setLang(langSelect.value));

const savedLang = localStorage.getItem(KEY_LANG) || "en";
langSelect.value = savedLang;
setLang(savedLang);
setTheme(localStorage.getItem(KEY_THEME) || "dark");
renderPoll();
renderTrends();
renderHubStage();
renderStream();