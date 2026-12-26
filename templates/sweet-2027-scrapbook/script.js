/* =========================================================
   EASY CUSTOMIZATION CONFIG — YAHAN SE DETAILS EDIT KARO
   ========================================================= */
const CONFIG = {
  coupleTitle: "You & Me, Always",
  coupleSubtitle: "Cheers to another year of laughs, late talks & warm hugs ♡",
  relationshipStart: "2024-02-14T00:00:00",
  sinceLabel: "Since our favorite day in 2024 ✿",
  newYearTarget: "2027-01-01T00:00:00",

  cuteNotes: [
    "2027 me bhi meri sabse favorite jagah tumhari smile hi rahegi ♡",
    "Har boring din tumhare ek text se cute ban jata hai 🍓",
    "Promise: Is saal aur zyada food dates, photos aur random hassi! 🎀",
    "Thank you 2026 ko itna special banane ke liye — ab 2027 ki baari ✨",
    "Duniya kitni bhi fast ho jaye, humara little corner hamesha cozy rahega ☁",
    "Note to self: Give you 1000 extra hugs in 2027 🤗"
  ],

  buddyLines: [
    "Boop! You two are the cutest! ♡",
    "Happy New Year 2027 cuties! 🎀",
    "Tap any Memory card to flip it! 📸",
    "Scroll down for your Love Letter! 💌",
    "Sending extra virtual cuddles! ☁",
    "Hehe, pet me again! 🐾✨"
  ],

  letterParagraphs: [
    "2026 ki sabse pyari cheez koi bada moment nahi tha — balki wo saare chhote-chhote pal the jo humne saath bitaye.",
    "Late night conversations, silly jokes, bina baat ki hassi, aur har mushkil waqt me ek dusre ka saath dena — yehi sab meri favorite memories hain.",
    "Ab jab 2027 shuru ho raha hai, main bas itna chahta hoon ki hum aise hi saath grow karein, aur zyada ghoomein, aur har naye din ko thoda aur cute banayein.",
    "Happy New Year 2027! Thank you for being my safest, happiest place."
  ],

  /* Romantic Online Photos (fallback automatically uses couple.jpg) */
  memories: [
    {
      title: "Our Favorite Click",
      date: "Feb 2026",
      category: "Dates",
      mood: "Pure Joy 🎀",
      img: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=800&q=80",
      note: "Ye moment dekh kar aaj bhi wahi cute wali smile aa jati hai. 2026 ka sabse best frame!"
    },
    {
      title: "Endless Talks & Laughs",
      date: "May 2026",
      category: "Cozy",
      mood: "Warmth ☁",
      img: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=800&q=80",
      note: "Ghanto baat karke bhi lagta tha ki abhi toh shuru hi kiya hai. Zero boring moments."
    },
    {
      title: "Monsoon Chai & Music",
      date: "Aug 2026",
      category: "Vibes",
      mood: "Dreamy 🌧",
      img: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=800&q=80",
      note: "Baarish, favorite gaane aur tumhara saath — isse better combo exist hi nahi karta."
    },
    {
      title: "Festive Glow Together",
      date: "Oct 2026",
      category: "Dates",
      mood: "Sparkle ✨",
      img: "https://images.unsplash.com/photo-1518568814500-bf0f8d125f46?auto=format&fit=crop&w=800&q=80",
      note: "Saari lights ek taraf aur tumhari smile ek taraf. Ekdum core memory ban gayi ye shaam."
    },
    {
      title: "Winter Sunset & Ice Cream",
      date: "Dec 2026",
      category: "Cozy",
      mood: "Sweet 🍓",
      img: "https://images.unsplash.com/photo-1474552226712-ac0f0961a954?auto=format&fit=crop&w=800&q=80",
      note: "Thand me ice cream khana aur 2027 ke plans banana — best way to wrap up 2026!"
    }
  ],

  /* Online Romantic Hug GIFs (auto-tries next if one fails) */
  hugGifs: [
    "https://media.giphy.com/media/ZBQhoZC0nqknSviPqT/giphy.gif",
    "https://media.giphy.com/media/od5H3PmEG5EVq/giphy.gif",
    "https://media.giphy.com/media/3M4NpbLCTxBqU/giphy.gif"
  ],

  songs: [],

  defaultPromises: [
    { text: "Click 50+ cute Polaroid photos together in 2027 📸", done: false },
    { text: "Go on a spontaneous sunset & street food date 🌅", done: false },
    { text: "Have a cozy movie + pizza night without checking phones 🍕", done: false },
    { text: "Never go to sleep angry — always hug it out first 🤗", done: true }
  ]
};

/* 100% Copy-Paste Safe HTML Escaper */
function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = String(str);
  return div.innerHTML.replace(/"/g, String.fromCharCode(38) + "quot;");
}

/* =========================================================
   CONFETTI & HEART BURST ENGINE
   ========================================================= */
const canvas = document.getElementById("confettiCanvas");
const ctx = canvas.getContext("2d");
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

const PASTEL_COLORS = ["#FF9EBB", "#FFE799", "#B8E8D4", "#D8C4F2", "#FF6F9C", "#A0E7E5"];

function launchConfetti(count = 75, originX = window.innerWidth / 2, originY = window.innerHeight / 2) {
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 3 + Math.random() * 8;
    particles.push({
      x: originX,
      y: originY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 4,
      size: 6 + Math.random() * 7,
      color: PASTEL_COLORS[Math.floor(Math.random() * PASTEL_COLORS.length)],
      rotation: Math.random() * 360,
      vr: (Math.random() - 0.5) * 10,
      life: 1,
      shape: Math.random() > 0.45 ? "rect" : "heart"
    });
  }
}

function drawHeart(x, y, size, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, size * 0.3);
  ctx.bezierCurveTo(-size, -size * 0.4, -size * 0.5, -size, 0, -size * 0.35);
  ctx.bezierCurveTo(size * 0.5, -size, size, -size * 0.4, 0, size * 0.3);
  ctx.fill();
  ctx.restore();
}

function animateConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles = particles.filter((p) => p.life > 0.02);

  for (const p of particles) {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.16;
    p.rotation += p.vr;
    p.life -= 0.012;

    ctx.globalAlpha = Math.max(0, p.life);
    if (p.shape === "heart") {
      drawHeart(p.x, p.y, p.size, p.color);
    } else {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
      ctx.restore();
    }
  }
  ctx.globalAlpha = 1;
  requestAnimationFrame(animateConfetti);
}
animateConfetti();

/* =========================================================
   SPARKLE CURSOR TRAIL & EMOJI RAIN
   ========================================================= */
const SPARKLE_ICONS = ["✦", "♡", "✿", "★", "💗", "✨"];
let lastSparkleTime = 0;

function spawnSparkle(x, y, forcedIcon) {
  const el = document.createElement("span");
  el.className = "cursor-sparkle";
  el.textContent = forcedIcon || SPARKLE_ICONS[Math.floor(Math.random() * SPARKLE_ICONS.length)];
  el.style.left = x + "px";
  el.style.top = y + "px";
  el.style.color = PASTEL_COLORS[Math.floor(Math.random() * PASTEL_COLORS.length)];
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 900);
}

window.addEventListener("mousemove", (e) => {
  const now = Date.now();
  if (now - lastSparkleTime > 95) {
    lastSparkleTime = now;
    spawnSparkle(e.clientX, e.clientY);
  }
});

function showerEmoji(emoji, count = 14) {
  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      const el = document.createElement("span");
      el.className = "falling-emoji";
      el.textContent = emoji;
      el.style.left = Math.random() * 96 + "vw";
      el.style.setProperty("--fall-dur", (2 + Math.random() * 1.4).toFixed(2) + "s");
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 3500);
    }, i * 70);
  }
}

document.querySelectorAll(".react-btn").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    const emoji = btn.dataset.emoji || "💖";
    showerEmoji(emoji, 14);
    const rect = e.currentTarget.getBoundingClientRect();
    launchConfetti(22, rect.left + rect.width / 2, rect.top);
  });
});

/* =========================================================
   OPENING TICKET: SEAL POP + REAL TEAR ANIMATION
   ========================================================= */
const openingScreen = document.getElementById("openingScreen");
const ticketCard = document.getElementById("ticketCard");
const ticketSealBtn = document.getElementById("ticketSealBtn");
const openGiftBtn = document.getElementById("openGiftBtn");
const appShell = document.getElementById("appShell");

document.getElementById("coupleTitle").textContent = CONFIG.coupleTitle;
document.getElementById("coupleSubtitle").textContent = CONFIG.coupleSubtitle;
document.getElementById("sinceLabel").textContent = CONFIG.sinceLabel;

let ticketAlreadyTorn = false;

function triggerTicketTear() {
  if (ticketAlreadyTorn) return;
  ticketAlreadyTorn = true;

  const seamRect = ticketSealBtn.getBoundingClientRect();
  const cx = seamRect.left + seamRect.width / 2;
  const cy = seamRect.top + seamRect.height / 2;

  /* Stage 1: Crack heart seal + scissor zips across dashed line */
  ticketCard.classList.add("tearing");
  launchConfetti(60, cx, cy);

  /* Stage 2: Split top & bottom halves apart */
  setTimeout(() => {
    ticketCard.classList.add("torn");
    launchConfetti(90, cx, cy);
    appShell.classList.remove("behind-ticket");
  }, 340);

  /* Stage 3: Fade overlay & unlock full page scroll */
  setTimeout(() => {
    openingScreen.classList.add("opening-exit");
    document.body.classList.remove("locked");
  }, 780);

  setTimeout(() => {
    openingScreen.classList.add("hidden");
  }, 1380);
}

openGiftBtn.addEventListener("click", triggerTicketTear);
ticketSealBtn.addEventListener("click", triggerTicketTear);

document.getElementById("sparkleRainBtn").addEventListener("click", () => {
  launchConfetti(85, Math.random() * window.innerWidth, window.innerHeight * 0.25);
  showerEmoji("✨", 10);
});

/* =========================================================
   SMOOTH SCROLL NAVIGATION + AUTO-SYNC DOCK + PROGRESS BAR
   ========================================================= */
const dockBtns = document.querySelectorAll(".dock-btn");
const views = document.querySelectorAll(".view-section");
const scrollProgressBar = document.getElementById("scrollProgressBar");

function setActiveDock(viewId) {
  dockBtns.forEach((b) => b.classList.toggle("active", b.dataset.view === viewId));
}

dockBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = document.getElementById(btn.dataset.view);
    if (target) {
      setActiveDock(btn.dataset.view);
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

/* Highlight active dock tab while scrolling */
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveDock(entry.target.id);
        }
      });
    },
    { rootMargin: "-30% 0px -55% 0px", threshold: 0.05 }
  );

  views.forEach((sec) => observer.observe(sec));
}

window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const pct = maxScroll > 0 ? Math.min(100, (scrollTop / maxScroll) * 100) : 0;
  scrollProgressBar.style.width = pct + "%";
});

/* =========================================================
   HOME INTERACTIVES: 3D POLAROID + STAMP TAP + PEEKING BEAR
   ========================================================= */
const heroPolaroid = document.getElementById("heroPolaroid");
const PHOTO_STAMPS = ["💗", "🎀", "🍓", "✨", "💖", "🌸"];

heroPolaroid.addEventListener("mousemove", (e) => {
  const rect = heroPolaroid.getBoundingClientRect();
  const x = (e.clientX - rect.left) / rect.width - 0.5;
  const y = (e.clientY - rect.top) / rect.height - 0.5;
  heroPolaroid.style.transform = `rotateY(${x * 12}deg) rotateX(${-y * 12}deg)`;
});

heroPolaroid.addEventListener("mouseleave", () => {
  heroPolaroid.style.transform = "rotateY(0deg) rotateX(0deg)";
});

heroPolaroid.addEventListener("click", (e) => {
  const stamp = PHOTO_STAMPS[Math.floor(Math.random() * PHOTO_STAMPS.length)];
  spawnSparkle(e.clientX, e.clientY, stamp);
  launchConfetti(26, e.clientX, e.clientY);
});

const peekingBear = document.getElementById("peekingBear");
peekingBear.addEventListener("click", () => {
  peekingBear.classList.remove("booped");
  void peekingBear.offsetWidth;
  peekingBear.classList.add("booped");
  const rect = peekingBear.getBoundingClientRect();
  launchConfetti(30, rect.left + rect.width / 2, rect.top);
  spawnSparkle(rect.left + rect.width / 2, rect.top - 10, "🐻💗");
});

/* =========================================================
   INTERACTIVE MOCHI BUNNY MASCOT
   ========================================================= */
const mochiBuddy = document.getElementById("mochiBuddy");
const mochiBubble = document.getElementById("mochiBubble");
let buddyIdx = -1;

mochiBuddy.addEventListener("click", () => {
  buddyIdx = (buddyIdx + 1) % CONFIG.buddyLines.length;
  mochiBubble.textContent = CONFIG.buddyLines[buddyIdx];
  mochiBuddy.classList.remove("happy");
  void mochiBuddy.offsetWidth;
  mochiBuddy.classList.add("happy");

  const rect = mochiBuddy.getBoundingClientRect();
  launchConfetti(26, rect.left + rect.width / 2, rect.top);
});

/* =========================================================
   TIMERS: 2027 COUNTDOWN & RELATIONSHIP CLOCK
   ========================================================= */
const cdDays = document.getElementById("cdDays");
const cdHours = document.getElementById("cdHours");
const cdMins = document.getElementById("cdMins");
const cdSecs = document.getElementById("cdSecs");
const cdStatus = document.getElementById("cdStatus");

const togetherDays = document.getElementById("togetherDays");
const togetherTime = document.getElementById("togetherTime");

function pad(n) {
  return String(Math.max(0, Math.floor(n))).padStart(2, "0");
}

function updateTimers() {
  const now = new Date();
  const target = new Date(CONFIG.newYearTarget);
  const diff = target - now;

  if (diff <= 0) {
    cdDays.textContent = "20";
    cdHours.textContent = "27";
    cdMins.textContent = "♡";
    cdSecs.textContent = "✨";
    cdStatus.textContent = "Happy New Year 2027! Welcome to our best year yet 🎉";
  } else {
    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diff / (1000 * 60)) % 60);
    const s = Math.floor((diff / 1000) % 60);

    cdDays.textContent = pad(d);
    cdHours.textContent = pad(h);
    cdMins.textContent = pad(m);
    cdSecs.textContent = pad(s);
  }

  const start = new Date(CONFIG.relationshipStart);
  const elapsed = Math.max(0, now - start);
  const totalDays = Math.floor(elapsed / (1000 * 60 * 60 * 24));
  const eh = Math.floor((elapsed / (1000 * 60 * 60)) % 24);
  const em = Math.floor((elapsed / (1000 * 60)) % 60);
  const es = Math.floor((elapsed / 1000) % 60);

  togetherDays.textContent = totalDays.toLocaleString("en-IN");
  togetherTime.textContent = `${pad(eh)}h : ${pad(em)}m : ${pad(es)}s`;
}

updateTimers();
setInterval(updateTimers, 1000);

document.getElementById("testFireworksBtn").addEventListener("click", () => {
  launchConfetti(100, window.innerWidth * 0.25, window.innerHeight * 0.35);
  launchConfetti(100, window.innerWidth * 0.75, window.innerHeight * 0.35);
  showerEmoji("🎉", 14);
  cdStatus.textContent = "Yay!! Advance Happy New Year 2027 Celebration 🎉♡";
});

/* =========================================================
   CUTE FORTUNE JAR
   ========================================================= */
let noteIdx = -1;
const wishText = document.getElementById("wishText");
const wishBubble = document.querySelector(".wish-bubble");

document.getElementById("newWishBtn").addEventListener("click", () => {
  noteIdx = (noteIdx + 1) % CONFIG.cuteNotes.length;
  wishText.textContent = CONFIG.cuteNotes[noteIdx];
  wishBubble.classList.remove("pop");
  void wishBubble.offsetWidth;
  wishBubble.classList.add("pop");
  launchConfetti(28);
});

/* =========================================================
   2026 MEMORIES — 3D FLIP POLAROID CARDS
   ========================================================= */
const memoryFilterBar = document.getElementById("memoryFilterBar");
const memoriesGrid = document.getElementById("memoriesGrid");
let activeMemoryCategory = "All";

function renderMemoryFilters() {
  const categories = ["All", ...new Set(CONFIG.memories.map((m) => m.category))];
  memoryFilterBar.innerHTML = "";
  categories.forEach((cat) => {
    const btn = document.createElement("button");
    btn.className = `filter-btn ${cat === activeMemoryCategory ? "active" : ""}`;
    btn.textContent = cat;
    btn.addEventListener("click", () => {
      activeMemoryCategory = cat;
      renderMemoryFilters();
      renderMemories();
    });
    memoryFilterBar.appendChild(btn);
  });
}

function renderMemories() {
  const filtered =
    activeMemoryCategory === "All"
      ? CONFIG.memories
      : CONFIG.memories.filter((m) => m.category === activeMemoryCategory);

  memoriesGrid.innerHTML = "";
  filtered.forEach((mem) => {
    const card = document.createElement("article");
    card.className = "memory-flip-card";
    card.innerHTML = `
      <div class="memory-flip-inner">
        <div class="memory-face memory-front">
          <div class="mem-img-box">
            <img src="${escapeHtml(mem.img)}" alt="${escapeHtml(mem.title)}" onerror="this.onerror=null; this.src='couple.jpg';" />
          </div>
          <div class="mem-meta">
            <span>${escapeHtml(mem.date)}</span>
            <span>${escapeHtml(mem.mood)}</span>
          </div>
          <h3 class="mem-title">${escapeHtml(mem.title)}</h3>
          <p class="mem-preview">Tap to flip & read 💌</p>
        </div>

        <div class="memory-face memory-back">
          <div class="mem-back-top">
            <span class="card-tag tag-pink">${escapeHtml(mem.date)}</span>
            <span class="card-tag tag-butter">${escapeHtml(mem.mood)}</span>
          </div>
          <h3 class="mem-back-title">${escapeHtml(mem.title)}</h3>
          <p class="mem-back-note">${escapeHtml(mem.note)}</p>
          <div class="mem-back-foot">
            <span>2026 Core Memory ♡</span>
            <span>Tap to flip back ↺</span>
          </div>
        </div>
      </div>
    `;

    card.addEventListener("click", () => {
      const willFlip = !card.classList.contains("flipped");
      card.classList.toggle("flipped");
      if (willFlip) {
        const rect = card.getBoundingClientRect();
        launchConfetti(24, rect.left + rect.width / 2, rect.top + rect.height / 2);
      }
    });

    memoriesGrid.appendChild(card);
  });
}

renderMemoryFilters();
renderMemories();

/* =========================================================
   SECRET ENVELOPE LETTER & VIRTUAL HUG ONLINE GIF MODAL
   ========================================================= */
const letterContent = document.getElementById("letterContent");
letterContent.innerHTML = CONFIG.letterParagraphs
  .map((p) => `<p>${escapeHtml(p)}</p>`)
  .join("");

const envelopeWrapper = document.getElementById("envelopeWrapper");
const envelopeSealBtn = document.getElementById("envelopeSealBtn");
const closeLetterBtn = document.getElementById("closeLetterBtn");

envelopeSealBtn.addEventListener("click", (e) => {
  envelopeWrapper.classList.add("open");
  const rect = e.currentTarget.getBoundingClientRect();
  launchConfetti(60, rect.left + rect.width / 2, rect.top);
});

closeLetterBtn.addEventListener("click", () => {
  envelopeWrapper.classList.remove("open");
});

/* Virtual Hug with Auto-Fallback Online GIF Chain */
let hugs = Number(localStorage.getItem("sweet2027_hugs") || 0);
let hugGifIdx = 0;

const hugCountEl = document.getElementById("hugCount");
const hugModal = document.getElementById("hugModal");
const hugModalCount = document.getElementById("hugModalCount");
const hugGifImg = document.getElementById("hugGifImg");
const hugFallback = document.getElementById("hugFallback");

hugCountEl.textContent = hugs;

function showHugFallback() {
  hugGifImg.classList.add("hidden");
  hugFallback.classList.remove("hidden");
}

hugGifImg.addEventListener("error", () => {
  hugGifIdx += 1;
  if (hugGifIdx < CONFIG.hugGifs.length) {
    hugGifImg.src = CONFIG.hugGifs[hugGifIdx];
  } else {
    showHugFallback();
  }
});

if (hugGifImg.complete && hugGifImg.naturalWidth === 0) {
  hugGifIdx += 1;
  if (hugGifIdx < CONFIG.hugGifs.length) {
    hugGifImg.src = CONFIG.hugGifs[hugGifIdx];
  } else {
    showHugFallback();
  }
}

function sendHug(originX = window.innerWidth / 2, originY = window.innerHeight / 2) {
  hugs += 1;
  hugCountEl.textContent = hugs;
  hugModalCount.textContent = hugs;
  localStorage.setItem("sweet2027_hugs", String(hugs));

  /* Cycle through romantic online GIFs on each hug if loaded */
  if (!hugGifImg.classList.contains("hidden") && CONFIG.hugGifs.length > 1) {
    const nextIdx = (hugs - 1) % CONFIG.hugGifs.length;
    hugGifImg.src = CONFIG.hugGifs[nextIdx];
  }

  hugModal.classList.remove("hidden");
  launchConfetti(48, originX, originY);
  showerEmoji("🤗", 8);
}

document.getElementById("hugBtn").addEventListener("click", (e) => {
  const rect = e.currentTarget.getBoundingClientRect();
  sendHug(rect.left + rect.width / 2, rect.top);
});

document.getElementById("hugAgainBtn").addEventListener("click", (e) => {
  const rect = e.currentTarget.getBoundingClientRect();
  sendHug(rect.left + rect.width / 2, rect.top);
});

document.getElementById("hugModalClose").addEventListener("click", () => {
  hugModal.classList.add("hidden");
});

hugModal.addEventListener("click", (e) => {
  if (e.target === hugModal) hugModal.classList.add("hidden");
});

/* =========================================================
   KAWAII VINYL JUKEBOX (MULTI-PLAYLIST)
   ========================================================= */
const audio = new Audio();
let activePlaylist = "All";
let filteredSongs = [...CONFIG.songs];
let currentSongIndex = 0;
let isPlaying = false;

const vinylDisc = document.getElementById("vinylDisc");
const equalizer = document.getElementById("equalizer");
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

function formatSec(sec) {
  if (!Number.isFinite(sec)) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

function syncMusicUI() {
  vinylDisc.classList.toggle("spinning", isPlaying);
  equalizer.classList.toggle("active", isPlaying);
  playPauseBtn.textContent = isPlaying ? "⏸" : "▶";
  miniMusicBtn.classList.toggle("playing", isPlaying);
  const currentTrack = filteredSongs[currentSongIndex];
  miniMusicLabel.textContent = isPlaying && currentTrack ? currentTrack.title : "Play Song";
}

function loadTrack(index, autoplay = false) {
  if (!filteredSongs.length) return;
  currentSongIndex = (index + filteredSongs.length) % filteredSongs.length;
  const track = filteredSongs[currentSongIndex];

  audioError.classList.add("hidden");
  audio.src = encodeURI(track.src);
  nowPlayingTitle.textContent = track.title;
  nowPlayingArtist.textContent = track.artist;
  seekBar.value = 0;
  currentTimeEl.textContent = "0:00";
  durationEl.textContent = "0:00";

  renderTrackList();

  if (autoplay) {
    audio
      .play()
      .then(() => {
        isPlaying = true;
        syncMusicUI();
      })
      .catch(() => {
        isPlaying = false;
        audioError.textContent = "Song load nahi hua — check karo ki 'songs/' folder same directory me hai.";
        audioError.classList.remove("hidden");
        syncMusicUI();
      });
  } else {
    isPlaying = false;
    syncMusicUI();
  }
}

function togglePlay() {
  if (!audio.src) {
    loadTrack(0, true);
    return;
  }
  if (isPlaying) {
    audio.pause();
    isPlaying = false;
    syncMusicUI();
  } else {
    audio
      .play()
      .then(() => {
        isPlaying = true;
        audioError.classList.add("hidden");
        syncMusicUI();
      })
      .catch(() => {
        audioError.textContent = "Audio play nahi ho paya — check karo 'songs/' folder ka path.";
        audioError.classList.remove("hidden");
      });
  }
}

playPauseBtn.addEventListener("click", togglePlay);
miniMusicBtn.addEventListener("click", togglePlay);
document.getElementById("prevTrackBtn").addEventListener("click", () => loadTrack(currentSongIndex - 1, true));
document.getElementById("nextTrackBtn").addEventListener("click", () => loadTrack(currentSongIndex + 1, true));

audio.addEventListener("timeupdate", () => {
  if (audio.duration) {
    seekBar.value = (audio.currentTime / audio.duration) * 100;
    currentTimeEl.textContent = formatSec(audio.currentTime);
    durationEl.textContent = formatSec(audio.duration);
  }
});

audio.addEventListener("ended", () => loadTrack(currentSongIndex + 1, true));

seekBar.addEventListener("input", () => {
  if (audio.duration) {
    audio.currentTime = (seekBar.value / 100) * audio.duration;
  }
});

function renderPlaylistTabs() {
  const playlists = ["All", ...new Set(CONFIG.songs.map((s) => s.playlist))];
  playlistTabs.innerHTML = "";
  playlists.forEach((pl) => {
    const btn = document.createElement("button");
    btn.className = `filter-btn ${pl === activePlaylist ? "active" : ""}`;
    btn.textContent = pl;
    btn.addEventListener("click", () => {
      activePlaylist = pl;
      filteredSongs =
        pl === "All" ? [...CONFIG.songs] : CONFIG.songs.filter((s) => s.playlist === pl);
      renderPlaylistTabs();
      loadTrack(0, isPlaying);
    });
    playlistTabs.appendChild(btn);
  });
}

function renderTrackList() {
  trackList.innerHTML = "";
  filteredSongs.forEach((song, idx) => {
    const li = document.createElement("li");
    li.className = `track-item ${idx === currentSongIndex ? "active" : ""}`;
    li.innerHTML = `
      <div class="track-info">
        <strong>${escapeHtml(song.title)}</strong>
        <small>${escapeHtml(song.artist)}</small>
      </div>
      <span class="track-mood">${escapeHtml(song.mood)}</span>
    `;
    li.addEventListener("click", () => loadTrack(idx, true));
    trackList.appendChild(li);
  });
}

renderPlaylistTabs();
loadTrack(0, false);

/* =========================================================
   2027 PROMISES / BUCKET LIST + ANIMATED PROGRESS BAR
   ========================================================= */
const STORAGE_KEY = "sweet2027_promises";
let promises = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null") || CONFIG.defaultPromises;

const promiseList = document.getElementById("promiseList");
const promiseProgress = document.getElementById("promiseProgress");
const promiseBarFill = document.getElementById("promiseBarFill");
const promiseForm = document.getElementById("promiseForm");
const promiseInput = document.getElementById("promiseInput");

function savePromises() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(promises));
}

function renderPromises() {
  const doneCount = promises.filter((p) => p.done).length;
  const pct = promises.length ? Math.round((doneCount / promises.length) * 100) : 0;
  promiseProgress.textContent = `${doneCount} / ${promises.length} Completed`;
  promiseBarFill.style.width = pct + "%";
  promiseList.innerHTML = "";

  promises.forEach((item, idx) => {
    const li = document.createElement("li");
    li.className = `promise-item ${item.done ? "done" : ""}`;
    li.innerHTML = `
      <div class="promise-left">
        <span class="promise-check">${item.done ? "✓" : ""}</span>
        <span class="promise-text">${escapeHtml(item.text)}</span>
      </div>
      <button class="promise-del" title="Delete">✕</button>
    `;

    li.querySelector(".promise-left").addEventListener("click", () => {
      promises[idx].done = !promises[idx].done;
      if (promises[idx].done) launchConfetti(35);
      savePromises();
      renderPromises();
    });

    li.querySelector(".promise-del").addEventListener("click", (e) => {
      e.stopPropagation();
      promises.splice(idx, 1);
      savePromises();
      renderPromises();
    });

    promiseList.appendChild(li);
  });
}

promiseForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const val = promiseInput.value.trim();
  if (!val) return;
  promises.unshift({ text: val, done: false });
  promiseInput.value = "";
  savePromises();
  renderPromises();
  launchConfetti(25);
});

renderPromises();