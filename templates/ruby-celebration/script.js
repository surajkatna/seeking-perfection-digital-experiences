/* =========================================================
   RUBY CELEBRATION — EASY CUSTOMIZATION CONFIG
   ========================================================= */
const CONFIG = {
  coupleTitle: "A Beautiful New Year, Together",
  coupleSubtitle: "May this year bring you joy, courage, laughter and beautiful beginnings ✨",
  relationshipStart: "2024-02-14T00:00:00",
  sinceLabel: "Since our favorite chapter began in 2024 🌙",
  newYearTarget: "2027-01-01T00:00:00",

  moonCatLines: [
    "Purr~ You two glow brighter than the stars! ✨",
    "Shake the Snowglobe for magic hearts! 🔮",
    "Launch a glowing wish lantern to the sky! 🏮",
    "Tap any Postcard to read its secret note 📮",
    "Happy New Year 2027 from Ruby Celebration! ✨",
    "Meow! Send each other a warm hug! 🤗"
  ],
cuteLoveNotes: [
    "You are my favorite notification 💌",
    "Wishing you a year full of love, laughter and little miracles ✨",
    "Tumhari smile = mera sukoon ♡",
    "1000+ cozy hugs reserved for you 🤗",
    "Forever my safest place 🌙",
    "Har din tumhare saath special hai 🎀",
    "You make my heart go doki-doki 💓",
    "2027 me aur zyada dates & giggles 🍓",
    "Mera sabse cute human 🧸💗",
    "Thank you for always choosing me ✿",
    "Late night talks with you > everything 🌌",
    "Tum ho toh har season cozy hai ☁️",
    "Lucky to step into 2027 with you 🎆",
    "Sending unlimited forehead kisses 💋✨",
    "Always yours, under every sky 💖"
  ],
  letterParagraphs: [
    "2026 ke har din me agar kuch sabse zyada chamka hai, toh wo tumhari smile aur humara saath hai.",
    "Late-night talks se lekar chhoti-chhoti silly fights aur fir turant maan jana — ye saari yaadein meri sabse keemti cheezein hain.",
    "Ab jab 2027 ka naya aasmaan khul raha hai, mera bas ek hi wish hai: hum hamesha ek dusre ka haath thaame rahein aur har din ko thoda aur magical banayein.",
    "Happy New Year 2027! Thank you for being my peace, my laughter, and my home."
  ],

  /* Brand New Online Romantic Images (auto-fallback to couple.jpg) */
  memories: [
    {
      title: "Golden Hour Hands",
      date: "Jan 2026",
      category: "Sunsets",
      mood: "Dreamy 🌅",
      img: "https://images.unsplash.com/photo-1494774157365-9e04c6720e47?auto=format&fit=crop&w=800&q=80",
      note: "Jab tumne haath pakda tha us sunset par, laga time wahi ruk jaye. 2026 ki sabse soft yaad."
    },
    {
      title: "Dressed Up & Glowing",
      date: "Mar 2026",
      category: "Dates",
      mood: "Magical ✨",
      img: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80",
      note: "Us din tum itne pyare lag rahe the ki meri nazar hi nahi hat rahi thi. Ekdum fairytale vibe!"
    },
    {
      title: "Under the Pink Sky",
      date: "Jun 2026",
      category: "Sunsets",
      mood: "Cozy ☁",
      img: "https://images.unsplash.com/photo-1501901609772-df0848060b33?auto=format&fit=crop&w=800&q=80",
      note: "Dheemi hawa, cotton-candy sky aur tumhari baatein — duniya ki sabse sukoon bhari shaam."
    },
    {
      title: "Lazy Coffee & Giggles",
      date: "Aug 2026",
      category: "Cozy",
      mood: "Warmth ☕",
      img: "https://images.unsplash.com/photo-1516589091380-5d8e87df6999?auto=format&fit=crop&w=800&q=80",
      note: "Bina kisi plan ke saath baithna aur bewajah hasna — yehi humara best superpower hai."
    },
    {
      title: "Sparkler Night Magic",
      date: "Nov 2026",
      category: "Dates",
      mood: "Sparkle 🎆",
      img: "https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&w=800&q=80",
      note: "Sparklers ki roshni me tumhara chehra dekh kar laga jaise saare taare zameen par aa gaye."
    },
    {
      title: "December Cuddle Season",
      date: "Dec 2026",
      category: "Cozy",
      mood: "Sweet ❄️",
      img: "https://images.unsplash.com/photo-1513279922550-250c2129b13a?auto=format&fit=crop&w=800&q=80",
      note: "Sardi ki shaam, warm hug aur 2027 ke naye sapne — isse pyara year-end aur kya hoga!"
    }
  ],

  /* Brand New Online Romantic Hug GIFs */
  hugGifs: [
    "https://media.giphy.com/media/l2QDM9Jnim1YVILXa/giphy.gif",
    "https://media.giphy.com/media/wnsgren9NtITS/giphy.gif",
    "https://media.giphy.com/media/PHZ7v9tfQu0o0/giphy.gif"
  ],

  songs: [],

  defaultWishes: [
    { text: "Watch a pink sunset together & click dreamy photos 🌅", done: false },
    { text: "Go on a late-night drive with our favorite mixtape playing 🚗🎶", done: false },
    { text: "Bake or cook a cozy midnight meal together 🍝✨", done: false },
    { text: "Keep choosing each other with kindness every single day ♡", done: true }
  ]
};

/* 100% Copy-Paste Safe HTML Escaper */
function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = String(str);
  return div.innerHTML.replace(/"/g, String.fromCharCode(38) + "quot;");
}

/* =========================================================
   TWINKLING STARFIELD + SHOOTING STARS + HEART BURSTS CANVAS
   ========================================================= */
const canvas = document.getElementById("skyCanvas");
const ctx = canvas.getContext("2d");
let bgStars = [];
let bursts = [];

function initSky() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  bgStars = Array.from({ length: 65 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: 1 + Math.random() * 2.2,
    alpha: Math.random(),
    speed: 0.008 + Math.random() * 0.018
  }));
}
window.addEventListener("resize", initSky);
initSky();

const BURST_COLORS = ["#ff7aa8", "#ffd97d", "#b89cff", "#8ee3c8", "#ffbe98", "#ffffff"];

function burstStars(count = 65, ox = window.innerWidth / 2, oy = window.innerHeight / 2) {
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 2.5 + Math.random() * 7.5;
    bursts.push({
      x: ox,
      y: oy,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 3,
      size: 5 + Math.random() * 6,
      color: BURST_COLORS[Math.floor(Math.random() * BURST_COLORS.length)],
      life: 1,
      kind: Math.random() > 0.45 ? "star" : "heart"
    });
  }
}

function drawMiniStar(x, y, r, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 5; i++) {
    ctx.lineTo(Math.cos(((18 + i * 72) * Math.PI) / 180) * r, -Math.sin(((18 + i * 72) * Math.PI) / 180) * r);
    ctx.lineTo(Math.cos(((54 + i * 72) * Math.PI) / 180) * (r * 0.45), -Math.sin(((54 + i * 72) * Math.PI) / 180) * (r * 0.45));
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawMiniHeart(x, y, s, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, s * 0.3);
  ctx.bezierCurveTo(-s, -s * 0.4, -s * 0.5, -s, 0, -s * 0.35);
  ctx.bezierCurveTo(s * 0.5, -s, s, -s * 0.4, 0, s * 0.3);
  ctx.fill();
  ctx.restore();
}

function renderSky() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (const s of bgStars) {
    s.alpha += s.speed;
    const a = 0.25 + Math.abs(Math.sin(s.alpha)) * 0.7;
    ctx.globalAlpha = a;
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fill();
  }

  bursts = bursts.filter((p) => p.life > 0.02);
  for (const p of bursts) {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.14;
    p.life -= 0.014;
    ctx.globalAlpha = Math.max(0, p.life);
    if (p.kind === "star") drawMiniStar(p.x, p.y, p.size, p.color);
    else drawMiniHeart(p.x, p.y, p.size, p.color);
  }
  ctx.globalAlpha = 1;
  requestAnimationFrame(renderSky);
}
renderSky();

/* Cursor Star Sparkle Trail */
const TRAIL_GLYPHS = ["✦", "✧", "♡", "⋆", "✨"];
let lastTrail = 0;
window.addEventListener("mousemove", (e) => {
  const now = Date.now();
  if (now - lastTrail > 90) {
    lastTrail = now;
    const el = document.createElement("span");
    el.className = "star-trail";
    el.textContent = TRAIL_GLYPHS[Math.floor(Math.random() * TRAIL_GLYPHS.length)];
    el.style.left = e.clientX + "px";
    el.style.top = e.clientY + "px";
    el.style.color = BURST_COLORS[Math.floor(Math.random() * BURST_COLORS.length)];
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 850);
  }
});

/* =========================================================
   OPENING: 3D GIFT BOX UNWRAP ANIMATION
   ========================================================= */
const openingScreen = document.getElementById("openingScreen");
const giftBox = document.getElementById("giftBox");
const openGiftBtn = document.getElementById("openGiftBtn");
const appShell = document.getElementById("appShell");

document.getElementById("coupleTitle").textContent = CONFIG.coupleTitle;
document.getElementById("coupleSubtitle").textContent = CONFIG.coupleSubtitle;
document.getElementById("sinceLabel").textContent = CONFIG.sinceLabel;

let giftOpened = false;

function unwrapGift() {
  if (giftOpened) return;
  giftOpened = true;

  const rect = giftBox.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;

  /* Stage 1: Untie bow + shake */
  giftBox.classList.add("untying");
  burstStars(45, cx, cy);

  /* Stage 2: Pop lid open + starlight burst */
  setTimeout(() => {
    giftBox.classList.add("opened");
    burstStars(110, cx, cy);
    appShell.classList.remove("blurred-behind");
  }, 360);

  /* Stage 3: Fade out & unlock scrolling */
  setTimeout(() => {
    openingScreen.classList.add("opening-out");
    document.body.classList.remove("locked");
    shakeSnowglobe();
  }, 820);

  setTimeout(() => {
    openingScreen.classList.add("hidden");
  }, 1450);
}

openGiftBtn.addEventListener("click", unwrapGift);
giftBox.addEventListener("click", unwrapGift);

document.getElementById("meteorBtn").addEventListener("click", () => {
  burstStars(95, window.innerWidth * 0.25, window.innerHeight * 0.25);
  burstStars(95, window.innerWidth * 0.75, window.innerHeight * 0.3);
  launchLantern("Happy 2027 ✨♡");
});

/* =========================================================
   SMOOTH SCROLL DOCK & PROGRESS BAR
   ========================================================= */
const dockItems = document.querySelectorAll(".dock-item");
const sections = document.querySelectorAll(".page-section");
const scrollProgress = document.getElementById("scrollProgress");

function setDockActive(id) {
  dockItems.forEach((b) => b.classList.toggle("active", b.dataset.target === id));
}

dockItems.forEach((btn) => {
  btn.addEventListener("click", () => {
    const el = document.getElementById(btn.dataset.target);
    if (el) {
      setDockActive(btn.dataset.target);
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

if ("IntersectionObserver" in window) {
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) setDockActive(e.target.id);
      });
    },
    { rootMargin: "-30% 0px -55% 0px", threshold: 0.05 }
  );
  sections.forEach((s) => obs.observe(s));
}

window.addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const pct = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0;
  scrollProgress.style.width = pct + "%";
});

/* =========================================================
   INTERACTIVE CRYSTAL SNOWGLOBE
   ========================================================= */
const snowglobe = document.getElementById("snowglobe");
const globeSnowLayer = document.getElementById("globeSnowLayer");
const GLOBE_ICONS = ["❄️", "💗", "✨", "🤍", "🌸"];

function shakeSnowglobe() {
  snowglobe.classList.remove("shaking");
  void snowglobe.offsetWidth;
  snowglobe.classList.add("shaking");

  for (let i = 0; i < 24; i++) {
    setTimeout(() => {
      const f = document.createElement("span");
      f.className = "globe-flake";
      f.textContent = GLOBE_ICONS[Math.floor(Math.random() * GLOBE_ICONS.length)];
      f.style.left = Math.random() * 92 + "%";
      f.style.setProperty("--fx", (Math.random() * 50 - 25).toFixed(0) + "px");
      f.style.setProperty("--fdur", (1.6 + Math.random() * 1.4).toFixed(2) + "s");
      globeSnowLayer.appendChild(f);
      setTimeout(() => f.remove(), 3100);
    }, i * 55);
  }
}

snowglobe.addEventListener("click", (e) => {
  shakeSnowglobe();
  burstStars(32, e.clientX, e.clientY);
});
document.getElementById("shakeGlobeBtn").addEventListener("click", shakeSnowglobe);

/* =========================================================
   SKY LANTERN WISH LAUNCHER
   ========================================================= */
const lanternSkyLayer = document.getElementById("lanternSkyLayer");
const lanternForm = document.getElementById("lanternForm");
const lanternInput = document.getElementById("lanternInput");

function launchLantern(text, customLeft) {
  const clean = text.trim() || "Happy 2027 ♡";
  const wrap = document.createElement("div");
  wrap.className = "flying-lantern";
  const leftPos = typeof customLeft === "number" ? customLeft : 10 + Math.random() * 76;
  wrap.style.left = leftPos + "vw";
  wrap.style.setProperty("--dur", (7.5 + Math.random() * 3).toFixed(2) + "s");
  wrap.style.setProperty("--sway", (Math.random() > 0.5 ? 24 : -24) + "px");
  wrap.innerHTML = `<div class="lantern-dome">${escapeHtml(clean)}</div><div class="lantern-flame"></div>`;
  lanternSkyLayer.appendChild(wrap);
  setTimeout(() => wrap.remove(), 11500);
}

const loveNotesBtn = document.getElementById("loveNotesBtn");
let notesLaunching = false;

if (loveNotesBtn) {
  loveNotesBtn.addEventListener("click", (e) => {
    if (notesLaunching) return;
    notesLaunching = true;

    const r = e.currentTarget.getBoundingClientRect();
    burstStars(70, r.left + r.width / 2, r.bottom + 10);

    const lanes = [8, 26, 44, 62, 78];

    CONFIG.cuteLoveNotes.forEach((msg, idx) => {
      setTimeout(() => {
        const laneLeft = lanes[idx % lanes.length] + (Math.random() * 6 - 3);
        launchLantern(msg, Math.max(5, Math.min(82, laneLeft)));
        if (idx % 3 === 0) {
          burstStars(18, (laneLeft / 100) * window.innerWidth, window.innerHeight * 0.85);
        }
      }, idx * 280);
    });

    setTimeout(() => {
      notesLaunching = false;
    }, CONFIG.cuteLoveNotes.length * 280 + 800);
  });
}

lanternForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const val = lanternInput.value.trim();
  if (!val) return;
  launchLantern(val);
  lanternInput.value = "";
  burstStars(30, window.innerWidth / 2, window.innerHeight * 0.7);
});

document.querySelectorAll(".quick-wish-chip").forEach((chip) => {
  chip.addEventListener("click", (e) => {
    launchLantern(chip.dataset.wish || "2027 Wish ✨");
    const r = e.currentTarget.getBoundingClientRect();
    burstStars(20, r.left + r.width / 2, r.top);
  });
});

/* =========================================================
   TIMERS: 2027 COUNTDOWN & HEARTBEAT CLOCK
   ========================================================= */
const cdDays = document.getElementById("cdDays");
const cdHours = document.getElementById("cdHours");
const cdMins = document.getElementById("cdMins");
const cdSecs = document.getElementById("cdSecs");
const cdStatus = document.getElementById("cdStatus");
const togetherDays = document.getElementById("togetherDays");
const togetherClock = document.getElementById("togetherClock");

function pad(n) {
  return String(Math.max(0, Math.floor(n))).padStart(2, "0");
}

function updateClocks() {
  const now = new Date();
  const diff = new Date(CONFIG.newYearTarget) - now;

  if (diff <= 0) {
    cdDays.textContent = "20";
    cdHours.textContent = "27";
    cdMins.textContent = "♡";
    cdSecs.textContent = "✨";
    cdStatus.textContent = "Happy New Year 2027! Our dreamiest year has begun 🎉";
  } else {
    cdDays.textContent = pad(diff / (1000 * 60 * 60 * 24));
    cdHours.textContent = pad((diff / (1000 * 60 * 60)) % 24);
    cdMins.textContent = pad((diff / (1000 * 60)) % 60);
    cdSecs.textContent = pad((diff / 1000) % 60);
  }

  const elapsed = Math.max(0, now - new Date(CONFIG.relationshipStart));
  togetherDays.textContent = Math.floor(elapsed / (1000 * 60 * 60 * 24)).toLocaleString("en-IN");
  togetherClock.textContent = `${pad((elapsed / (1000 * 60 * 60)) % 24)}h : ${pad((elapsed / (1000 * 60)) % 60)}m : ${pad((elapsed / 1000) % 60)}s`;
}
updateClocks();
setInterval(updateClocks, 1000);

document.getElementById("preview2027Btn").addEventListener("click", () => {
  burstStars(95, window.innerWidth * 0.3, window.innerHeight * 0.35);
  burstStars(95, window.innerWidth * 0.7, window.innerHeight * 0.35);
  launchLantern("Happy New Year 2027! 🎉");
  cdStatus.textContent = "Advance Happy New Year 2027 Celebration! ✨💖";
});

/* =========================================================
   3D FLIP ROMANTIC POSTCARDS
   ========================================================= */
const memoryFilterBar = document.getElementById("memoryFilterBar");
const memoriesGrid = document.getElementById("memoriesGrid");
let activeCat = "All";

function renderMemoryTabs() {
  const cats = ["All", ...new Set(CONFIG.memories.map((m) => m.category))];
  memoryFilterBar.innerHTML = "";
  cats.forEach((cat) => {
    const btn = document.createElement("button");
    btn.className = `tab-pill ${cat === activeCat ? "active" : ""}`;
    btn.textContent = cat;
    btn.addEventListener("click", () => {
      activeCat = cat;
      renderMemoryTabs();
      renderPostcards();
    });
    memoryFilterBar.appendChild(btn);
  });
}

function renderPostcards() {
  const list = activeCat === "All" ? CONFIG.memories : CONFIG.memories.filter((m) => m.category === activeCat);
  memoriesGrid.innerHTML = "";

  list.forEach((mem) => {
    const card = document.createElement("article");
    card.className = "postcard-flip";
    card.innerHTML = `
      <div class="postcard-inner">
        <div class="postcard-face postcard-front">
          <div class="pc-photo">
            <img src="${escapeHtml(mem.img)}" alt="${escapeHtml(mem.title)}" onerror="this.onerror=null; this.src='couple.jpg';" />
            <span class="pc-stamp">${escapeHtml(mem.mood)}</span>
          </div>
          <div class="pc-front-info">
            <span class="pc-date">${escapeHtml(mem.date)}</span>
            <h3 class="pc-title">${escapeHtml(mem.title)}</h3>
            <span class="pc-hint">Tap to flip postcard 💌</span>
          </div>
        </div>

        <div class="postcard-face postcard-back">
          <div class="pc-back-head">
            <span class="soft-badge badge-pink">${escapeHtml(mem.date)}</span>
            <span class="soft-badge badge-gold">${escapeHtml(mem.mood)}</span>
          </div>
          <h3 class="pc-back-title">${escapeHtml(mem.title)}</h3>
          <p class="pc-back-note">${escapeHtml(mem.note)}</p>
          <div class="pc-back-foot">
            <span>Starlight Memory ♡</span>
            <span>Tap to flip back ↺</span>
          </div>
        </div>
      </div>
    `;

    card.addEventListener("click", () => {
      const flippedNow = !card.classList.contains("flipped");
      card.classList.toggle("flipped");
      if (flippedNow) {
        const r = card.getBoundingClientRect();
        burstStars(24, r.left + r.width / 2, r.top + r.height / 2);
      }
    });

    memoriesGrid.appendChild(card);
  });
}

renderMemoryTabs();
renderPostcards();

/* =========================================================
   UNROLLING RIBBON SCROLL & HUG GIF MODAL
   ========================================================= */
const letterContent = document.getElementById("letterContent");
letterContent.innerHTML = CONFIG.letterParagraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("");

const scrollWrapper = document.getElementById("scrollWrapper");
document.getElementById("unrollBtn").addEventListener("click", (e) => {
  scrollWrapper.classList.add("unrolled");
  const r = e.currentTarget.getBoundingClientRect();
  burstStars(60, r.left + r.width / 2, r.top);
});

document.getElementById("rollBackBtn").addEventListener("click", () => {
  scrollWrapper.classList.remove("unrolled");
});

/* Hug Modal with Auto-Fallback GIF Chain */
let hugs = Number(localStorage.getItem("starlight2027_hugs") || 0);
let hugGifIndex = 0;

const hugCountEl = document.getElementById("hugCount");
const hugModal = document.getElementById("hugModal");
const hugModalCount = document.getElementById("hugModalCount");
const hugGifImg = document.getElementById("hugGifImg");
const hugFallback = document.getElementById("hugFallback");

hugCountEl.textContent = hugs;

function fallbackToCats() {
  hugGifImg.classList.add("hidden");
  hugFallback.classList.remove("hidden");
}

hugGifImg.addEventListener("error", () => {
  hugGifIndex += 1;
  if (hugGifIndex < CONFIG.hugGifs.length) hugGifImg.src = CONFIG.hugGifs[hugGifIndex];
  else fallbackToCats();
});

if (hugGifImg.complete && hugGifImg.naturalWidth === 0) {
  hugGifIndex += 1;
  if (hugGifIndex < CONFIG.hugGifs.length) hugGifImg.src = CONFIG.hugGifs[hugGifIndex];
  else fallbackToCats();
}

function triggerHug(ox = window.innerWidth / 2, oy = window.innerHeight / 2) {
  hugs += 1;
  hugCountEl.textContent = hugs;
  hugModalCount.textContent = hugs;
  localStorage.setItem("starlight2027_hugs", String(hugs));

  if (!hugGifImg.classList.contains("hidden") && CONFIG.hugGifs.length > 1) {
    hugGifImg.src = CONFIG.hugGifs[(hugs - 1) % CONFIG.hugGifs.length];
  }

  hugModal.classList.remove("hidden");
  burstStars(55, ox, oy);
}

document.getElementById("hugBtn").addEventListener("click", (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  triggerHug(r.left + r.width / 2, r.top);
});
document.getElementById("hugAgainBtn").addEventListener("click", (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  triggerHug(r.left + r.width / 2, r.top);
});
document.getElementById("hugModalClose").addEventListener("click", () => hugModal.classList.add("hidden"));
hugModal.addEventListener("click", (e) => {
  if (e.target === hugModal) hugModal.classList.add("hidden");
});

/* =========================================================
   KAWAII PASTEL CASSETTE DECK
   ========================================================= */
const audio = new Audio();
let activeSide = "All";
let activeTracks = [...CONFIG.songs];
let trackIdx = 0;
let playing = false;

const reelLeft = document.getElementById("reelLeft");
const reelRight = document.getElementById("reelRight");
const ledBars = document.getElementById("ledBars");
const tapeLabelTitle = document.getElementById("tapeLabelTitle");
const nowPlayingTitle = document.getElementById("nowPlayingTitle");
const nowPlayingArtist = document.getElementById("nowPlayingArtist");
const audioError = document.getElementById("audioError");
const seekBar = document.getElementById("seekBar");
const currentTimeEl = document.getElementById("currentTimeEl");
const durationEl = document.getElementById("durationEl");
const playPauseBtn = document.getElementById("playPauseBtn");
const playlistTabs = document.getElementById("playlistTabs");
const trackList = document.getElementById("trackList");
const miniMusicBtn = document.getElementById("miniMusicBtn");
const miniMusicLabel = document.getElementById("miniMusicLabel");

function fmtTime(sec) {
  if (!Number.isFinite(sec)) return "0:00";
  return `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, "0")}`;
}

function updateDeckUI() {
  reelLeft.classList.toggle("spinning", playing);
  reelRight.classList.toggle("spinning", playing);
  ledBars.classList.toggle("active", playing);
  playPauseBtn.textContent = playing ? "⏸" : "▶";
  miniMusicBtn.classList.toggle("playing", playing);
  const cur = activeTracks[trackIdx];
  miniMusicLabel.textContent = playing && cur ? cur.title : "Play Tape";
}

function loadSong(idx, auto = false) {
  if (!activeTracks.length) return;
  trackIdx = (idx + activeTracks.length) % activeTracks.length;
  const s = activeTracks[trackIdx];

  audioError.classList.add("hidden");
  audio.src = encodeURI(s.src);
  tapeLabelTitle.textContent = s.title;
  nowPlayingTitle.textContent = s.title;
  nowPlayingArtist.textContent = s.artist;
  seekBar.value = 0;
  currentTimeEl.textContent = "0:00";
  durationEl.textContent = "0:00";
  renderTracks();

  if (auto) {
    audio
      .play()
      .then(() => {
        playing = true;
        updateDeckUI();
      })
      .catch(() => {
        playing = false;
        audioError.textContent = "Song load nahi hua — check karo ki 'songs/' folder same directory me hai.";
        audioError.classList.remove("hidden");
        updateDeckUI();
      });
  } else {
    playing = false;
    updateDeckUI();
  }
}

function toggleTape() {
  if (!audio.src) {
    loadSong(0, true);
    return;
  }
  if (playing) {
    audio.pause();
    playing = false;
    updateDeckUI();
  } else {
    audio
      .play()
      .then(() => {
        playing = true;
        audioError.classList.add("hidden");
        updateDeckUI();
      })
      .catch(() => {
        audioError.textContent = "Audio play nahi ho paya — check karo 'songs/' folder ka path.";
        audioError.classList.remove("hidden");
      });
  }
}

playPauseBtn.addEventListener("click", toggleTape);
miniMusicBtn.addEventListener("click", toggleTape);
document.getElementById("prevTrackBtn").addEventListener("click", () => loadSong(trackIdx - 1, true));
document.getElementById("nextTrackBtn").addEventListener("click", () => loadSong(trackIdx + 1, true));

audio.addEventListener("timeupdate", () => {
  if (audio.duration) {
    seekBar.value = (audio.currentTime / audio.duration) * 100;
    currentTimeEl.textContent = fmtTime(audio.currentTime);
    durationEl.textContent = fmtTime(audio.duration);
  }
});
audio.addEventListener("ended", () => loadSong(trackIdx + 1, true));
seekBar.addEventListener("input", () => {
  if (audio.duration) audio.currentTime = (seekBar.value / 100) * audio.duration;
});

function renderSideTabs() {
  const sides = ["All", ...new Set(CONFIG.songs.map((s) => s.playlist))];
  playlistTabs.innerHTML = "";
  sides.forEach((side) => {
    const b = document.createElement("button");
    b.className = `tab-pill ${side === activeSide ? "active" : ""}`;
    b.textContent = side;
    b.addEventListener("click", () => {
      activeSide = side;
      activeTracks = side === "All" ? [...CONFIG.songs] : CONFIG.songs.filter((s) => s.playlist === side);
      renderSideTabs();
      loadSong(0, playing);
    });
    playlistTabs.appendChild(b);
  });
}

function renderTracks() {
  trackList.innerHTML = "";
  activeTracks.forEach((song, i) => {
    const li = document.createElement("li");
    li.className = `track-row ${i === trackIdx ? "active" : ""}`;
    li.innerHTML = `
      <div>
        <strong>${escapeHtml(song.title)}</strong>
        <small>${escapeHtml(song.artist)}</small>
      </div>
      <span class="mood-chip">${escapeHtml(song.mood)}</span>
    `;
    li.addEventListener("click", () => loadSong(i, true));
    trackList.appendChild(li);
  });
}

renderSideTabs();
loadSong(0, false);

/* =========================================================
   GLOWING WISHING STAR JAR (SAVED IN LOCALSTORAGE)
   ========================================================= */
const WISH_KEY = "starlight2027_wishes";
let wishes = JSON.parse(localStorage.getItem(WISH_KEY) || "null") || CONFIG.defaultWishes;

const starJarVisual = document.getElementById("starJarVisual");
const jarCountLabel = document.getElementById("jarCountLabel");
const promiseList = document.getElementById("promiseList");
const promiseProgress = document.getElementById("promiseProgress");
const promiseBarFill = document.getElementById("promiseBarFill");
const promiseForm = document.getElementById("promiseForm");
const promiseInput = document.getElementById("promiseInput");

function saveWishes() {
  localStorage.setItem(WISH_KEY, JSON.stringify(wishes));
}

function renderWishes() {
  const doneCount = wishes.filter((w) => w.done).length;
  const pct = wishes.length ? Math.round((doneCount / wishes.length) * 100) : 0;

  promiseProgress.textContent = `${doneCount} / ${wishes.length} Done`;
  promiseBarFill.style.width = pct + "%";

  /* Fill Jar with Glowing Stars */
  starJarVisual.innerHTML = "";
  wishes.forEach((w, idx) => {
    const star = document.createElement("span");
    star.className = "jar-star-dot";
    star.textContent = w.done ? "🌟" : "⭐";
    star.style.animationDelay = (idx * 0.22) + "s";
    starJarVisual.appendChild(star);
  });
  jarCountLabel.textContent = `${wishes.length} Wishing Stars (${doneCount} Fulfilled ✨)`;

  promiseList.innerHTML = "";
  wishes.forEach((item, idx) => {
    const li = document.createElement("li");
    li.className = `wish-row ${item.done ? "done" : ""}`;
    li.innerHTML = `
      <div class="wish-left">
        <span class="wish-star-check">${item.done ? "🌟" : "☆"}</span>
        <span class="wish-txt">${escapeHtml(item.text)}</span>
      </div>
      <button class="wish-del" title="Remove">✕</button>
    `;

    li.querySelector(".wish-left").addEventListener("click", (e) => {
      wishes[idx].done = !wishes[idx].done;
      if (wishes[idx].done) {
        const r = e.currentTarget.getBoundingClientRect();
        burstStars(35, r.left + 20, r.top);
      }
      saveWishes();
      renderWishes();
    });

    li.querySelector(".wish-del").addEventListener("click", (e) => {
      e.stopPropagation();
      wishes.splice(idx, 1);
      saveWishes();
      renderWishes();
    });

    promiseList.appendChild(li);
  });
}

promiseForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const val = promiseInput.value.trim();
  if (!val) return;
  wishes.unshift({ text: val, done: false });
  promiseInput.value = "";
  saveWishes();
  renderWishes();
  burstStars(32);
});

renderWishes();

/* =========================================================
   INTERACTIVE SLEEPY MOON-CAT BUDDY
   ========================================================= */
const moonCatBtn = document.getElementById("moonCatBtn");
const moonCatBubble = document.getElementById("moonCatBubble");
let catLineIdx = -1;

moonCatBtn.addEventListener("click", () => {
  catLineIdx = (catLineIdx + 1) % CONFIG.moonCatLines.length;
  moonCatBubble.textContent = CONFIG.moonCatLines[catLineIdx];
  moonCatBtn.classList.remove("purr");
  void moonCatBtn.offsetWidth;
  moonCatBtn.classList.add("purr");

  const r = moonCatBtn.getBoundingClientRect();
  burstStars(28, r.left + r.width / 2, r.top);
});