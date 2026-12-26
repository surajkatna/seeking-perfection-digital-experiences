/* =========================================================
   US WRAPPED 2027 — CONFIG & CUSTOMIZATION
   ========================================================= */
const CONFIG = {
  songs: [
    { title: "Perfect", src: "songs/Ed Sheeran  Perfect.m4a" },
    { title: "Kesariya", src: "songs/Kesariya  Brahmstra  Ranbir Kapoor, Alia Bhatt  Pr.m4a" },
    { title: "Tera Ban Jaunga", src: "songs/LYRICAL Tera Ban Jaunga  Kabir Singh  Shahid K, Ki.m4a" },
    { title: "Raataan Lambiyan", src: "songs/Raataan Lambiyan  Lyric Video  Shershaah  Sidharth.m4a" }
  ],

  quiz: [
    {
      q: "2026 ka humara sabse best superpower kya tha?",
      options: [
        { text: "Bina baat ghanto hansna 😂", good: true, reply: "100% TRUE! Humare silly jokes duniya me best hain!" },
        { text: "Food & chai dates par bhaagna 🍕☕", good: true, reply: "Haha bilkul sahi — good food + tum = perfection!" },
        { text: "Time par sona 😴", good: false, reply: "Jhooth! Hum toh late-night talks ke champion hain 🌙" }
      ]
    },
    {
      q: "2027 me sabse pehle kaunsa cute plan hona chahiye?",
      options: [
        { text: "Sunset walk + ice cream date 🌅🍦", good: true, reply: "Deal done! 2027 ki first sweet date locked ♡" },
        { text: "Cozy movie marathon + pizza 🎬🍕", good: true, reply: "Best cozy vibe! Blankets & snacks ready rakho!" },
        { text: "50 cute couple selfies click karna 📸✨", good: true, reply: "Phone storage khaali kar lo, photos aane wali hain!" }
      ]
    },
    {
      q: "Mere liye 2027 ka sabse favorite human kaun hai?",
      options: [
        { text: "Obviously TUM (jo ye screen padh raha hai) 💖", good: true, reply: "Sahi jawaab! 1000/1000 points & unlimited hugs! 🤗" },
        { text: "Sirf tum aur koi nahi 🎀", good: true, reply: "Aww!! Heart melted! Happy New Year 2027 cuties! 💗" },
        { text: "Padosi ka cat 🐱", good: false, reply: "Cat cute hai par tumse zyada bilkul nahi! 😤💖" }
      ]
    }
  ],

  swipeMemories: [
    {
      date: "FEB 2026",
      title: "Pure Comfort Day",
      img: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=700&q=80",
      note: "Us din samajh aaya ki tumhare saath silent baithna bhi kitna sukoon deta hai."
    },
    {
      date: "MAY 2026",
      title: "Endless Giggles",
      img: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=700&q=80",
      note: "Wo random inside jokes jinpe hum aaj bhi yaad karke has padte hain!"
    },
    {
      date: "AUG 2026",
      title: "Monsoon & Warm Vibes",
      img: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=700&q=80",
      note: "Baarish, music aur hum dono — 2026 ka sabse cozy aesthetic chapter."
    },
    {
      date: "NOV 2026",
      title: "Golden Glow Together",
      img: "https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&w=700&q=80",
      note: "Lights kitni bhi bright hon, sabse zyada sirf tumhari smile chamakti hai."
    },
    {
      date: "DEC 2026",
      title: "Ready for 2027!",
      img: "https://images.unsplash.com/photo-1513279922550-250c2129b13a?auto=format&fit=crop&w=700&q=80",
      note: "Ab 2027 me aur naye adventures, soft mornings aur tight hugs!"
    }
  ],

  charms: [
    {
      label: "🌙 Moon Charm",
      title: "Year of Cozy Midnight Magic",
      desc: "2027 me tum dono ki late-night baatein, peaceful drives aur emotional bond aur bhi deep hone wala hai.",
      lucky: "Lucky Date: Rooftop Stargazing + Chai 🌙"
    },
    {
      label: "☀️ Sun Charm",
      title: "Year of Big Smiles & Trips",
      desc: "2027 tum dono ke liye nayi jagahon, spontaneous road trips aur non-stop laughter lekar aa raha hai!",
      lucky: "Lucky Date: Golden Hour Café Hop ☀️"
    },
    {
      label: "💘 Heart Charm",
      title: "Year of Extra Romance & Surprises",
      desc: "Random flowers, sweet handwritten notes aur har chhote din ko celebrate karne wala super-romantic saal!",
      lucky: "Lucky Date: Surprise Candlelight Treat 💘"
    }
  ],

  finalMessage:
    "Happy New Year 2027! Thank you for being my favorite adventure, my biggest laugh, and my safest home in 2026. Chalo 2027 ko ab tak ka sabse pyara saal banate hain — together, always. 💖✨"
};

/* Safe HTML Escaper */
function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = String(str);
  return div.innerHTML.replace(/"/g, String.fromCharCode(38) + "quot;");
}

/* =========================================================
   GLOBAL CELEBRATION CONFETTI FX
   ========================================================= */
const appFrame = document.getElementById("appFrame");
const fxCanvas = document.getElementById("fxCanvas");
const fxCtx = fxCanvas.getContext("2d");
let fxParticles = [];

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let fxFrame = 0;
function resizeFx() {
  const rect = appFrame.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  fxCanvas.width = Math.round(rect.width * dpr);
  fxCanvas.height = Math.round(rect.height * dpr);
  fxCanvas.style.width = `${rect.width}px`;
  fxCanvas.style.height = `${rect.height}px`;
  fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
window.addEventListener("resize", resizeFx, { passive: true });
document.addEventListener("visibilitychange", () => {
  if (document.hidden) { cancelAnimationFrame(fxFrame); fxFrame = 0; }
  else if (fxParticles.length && !fxFrame) fxFrame = requestAnimationFrame(fxLoop);
});
resizeFx();

const FX_COLORS = ["#ff7eb6", "#5ef2c2", "#ffe66d", "#7bdff2", "#b99aff", "#ffffff"];

function popConfetti(count = 45, x = appFrame.clientWidth / 2, y = appFrame.clientHeight / 2) {
  if (reduceMotion || document.hidden) return;
  const maxParticles = 180;
  count = Math.min(count, maxParticles - fxParticles.length);
  for (let i = 0; i < count; i++) {
    const a = Math.random() * Math.PI * 2;
    const sp = 2 + Math.random() * 6.5;
    fxParticles.push({
      x,
      y,
      vx: Math.cos(a) * sp,
      vy: Math.sin(a) * sp - 2.5,
      size: 4 + Math.random() * 5,
      color: FX_COLORS[Math.floor(Math.random() * FX_COLORS.length)],
      life: 1
    });
  }
  if (fxParticles.length && !fxFrame) fxFrame = requestAnimationFrame(fxLoop);
}

function fxLoop() {
  fxFrame = 0;
  if (document.hidden || reduceMotion) return;
  fxCtx.clearRect(0, 0, appFrame.clientWidth, appFrame.clientHeight);
  fxParticles = fxParticles.filter((p) => p.life > 0.02);
  for (const p of fxParticles) {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.14;
    p.life -= 0.018;
    fxCtx.globalAlpha = Math.max(0, p.life);
    fxCtx.fillStyle = p.color;
    fxCtx.fillRect(p.x, p.y, p.size, p.size);
  }
  fxCtx.globalAlpha = 1;
  if (fxParticles.length) fxFrame = requestAnimationFrame(fxLoop);
}

function spawnPopEmoji(clientX, clientY, txt) {
  const el = document.createElement("span");
  el.className = "float-pop";
  el.textContent = txt;
  el.style.left = clientX + "px";
  el.style.top = clientY + "px";
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 850);
}

/* =========================================================
   COMPACT AUDIO ENGINE (4 SONGS FROM songs/ FOLDER)
   ========================================================= */
const audio = new Audio();
let trackIdx = 0;
let isPlaying = false;

const audioToggleBtn = document.getElementById("audioToggleBtn");
const audioIcon = document.getElementById("audioIcon");
const audioTrackName = document.getElementById("audioTrackName");

function updateAudioHud() {
  audioIcon.textContent = isPlaying ? "⏸" : "▶";
  audioToggleBtn.classList.toggle("playing", isPlaying);
  audioTrackName.textContent = isPlaying ? CONFIG.songs[trackIdx].title : "Play Song";
}

function playSongAt(idx) {
  trackIdx = (idx + CONFIG.songs.length) % CONFIG.songs.length;
  audio.src = encodeURI(CONFIG.songs[trackIdx].src);
  audio
    .play()
    .then(() => {
      isPlaying = true;
      updateAudioHud();
    })
    .catch(() => {
      isPlaying = false;
      audioTrackName.textContent = "Add songs/";
      updateAudioHud();
    });
}

audioToggleBtn.addEventListener("click", () => {
  if (!audio.src) {
    playSongAt(0);
    return;
  }
  if (isPlaying) {
    audio.pause();
    isPlaying = false;
    updateAudioHud();
  } else {
    audio
      .play()
      .then(() => {
        isPlaying = true;
        updateAudioHud();
      })
      .catch(() => {
        audioTrackName.textContent = "Add songs/";
      });
  }
});

document.getElementById("audioNextBtn").addEventListener("click", () => playSongAt(trackIdx + 1));
audio.addEventListener("ended", () => playSongAt(trackIdx + 1));

/* =========================================================
   STORY NAVIGATION ENGINE (8 INTERACTIVE SLIDES)
   ========================================================= */
const slides = Array.from(document.querySelectorAll(".story-slide"));
const storyBars = document.getElementById("storyBars");
const prevSlideBtn = document.getElementById("prevSlideBtn");
const nextSlideBtn = document.getElementById("nextSlideBtn");
const chapterCounter = document.getElementById("chapterCounter");

let currentSlide = 0;

/* Build top progress bars */
slides.forEach((_, idx) => {
  const bar = document.createElement("div");
  bar.className = "s-bar";
  bar.innerHTML = '<div class="s-bar-fill"></div>';
  bar.addEventListener("click", () => goToSlide(idx));
  storyBars.appendChild(bar);
});
const barEls = Array.from(document.querySelectorAll(".s-bar"));

function goToSlide(idx) {
  const clamped = Math.max(0, Math.min(slides.length - 1, idx));
  currentSlide = clamped;

  slides.forEach((s, i) => s.classList.toggle("active", i === currentSlide));
  barEls.forEach((b, i) => {
    b.classList.toggle("done", i < currentSlide);
    b.classList.toggle("active", i === currentSlide);
  });

  chapterCounter.textContent = `${currentSlide + 1} / ${slides.length}`;
  prevSlideBtn.disabled = currentSlide === 0;
  nextSlideBtn.textContent = currentSlide === slides.length - 1 ? "Done 💖" : "Next →";

  /* Trigger slide-specific interactive effects */
  if (currentSlide === 1) animateStatCounters();
  if (currentSlide === 6) {
    resizeFireworkCanvas();
    launchFirework(fwCanvas.width * 0.35, fwCanvas.height * 0.38);
    launchFirework(fwCanvas.width * 0.68, fwCanvas.height * 0.45);
  }
  if (currentSlide === 7) updatePassportCard();
}

prevSlideBtn.addEventListener("click", () => goToSlide(currentSlide - 1));
nextSlideBtn.addEventListener("click", () => {
  if (currentSlide === slides.length - 1) {
    popConfetti(80);
  } else {
    goToSlide(currentSlide + 1);
  }
});

document.getElementById("startQuestBtn").addEventListener("click", () => {
  popConfetti(60);
  goToSlide(1);
});

document.getElementById("startAvatar").addEventListener("click", (e) => {
  spawnPopEmoji(e.clientX, e.clientY, "💖✨");
  popConfetti(30);
});

/* =========================================================
   SLIDE 2: ANIMATED VIBE STATS
   ========================================================= */
let statsAnimated = false;

function animateStatCounters() {
  if (statsAnimated) return;
  statsAnimated = true;

  document.querySelectorAll(".stat-num").forEach((el) => {
    const target = Number(el.dataset.target || 100);
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 28));
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        el.textContent = target === 999 ? "999+" : target.toLocaleString("en-IN");
        clearInterval(timer);
      } else {
        el.textContent = current.toLocaleString("en-IN");
      }
    }, 28);
  });
}

document.querySelectorAll(".stat-card").forEach((card) => {
  card.addEventListener("click", (e) => {
    spawnPopEmoji(e.clientX, e.clientY, card.dataset.pop || "💖");
    popConfetti(22);
  });
});

/* =========================================================
   SLIDE 3: PLAYABLE MINI-GAME — CATCH 2027 HEARTS!
   ========================================================= */
const gameCanvas = document.getElementById("heartGameCanvas");
const gCtx = gameCanvas.getContext("2d");
const gameScoreEl = document.getElementById("gameScore");
const gameTimerEl = document.getElementById("gameTimer");
const gameOverlay = document.getElementById("gameOverlay");
const gameOverlayTitle = document.getElementById("gameOverlayTitle");
const gameOverlayMsg = document.getElementById("gameOverlayMsg");
const startGameBtn = document.getElementById("startGameBtn");

let gameRunning = false;
let gameScore = 0;
let bestGameScore = 0;
let timeLeft = 15;
let basketX = 180;
let fallingItems = [];
let gameClockInterval = null;
let spawnCounter = 0;

function startHeartGame() {
  gameRunning = true;
  gameScore = 0;
  timeLeft = 15;
  basketX = gameCanvas.width / 2;
  fallingItems = [];
  spawnCounter = 0;

  gameScoreEl.textContent = "0";
  gameTimerEl.textContent = "15";
  gameOverlay.classList.add("hidden");

  clearInterval(gameClockInterval);
  gameClockInterval = setInterval(() => {
    if (!gameRunning) return;
    timeLeft -= 1;
    gameTimerEl.textContent = String(timeLeft);
    if (timeLeft <= 0) endHeartGame();
  }, 1000);

  requestAnimationFrame(gameLoop);
}

function endHeartGame() {
  gameRunning = false;
  clearInterval(gameClockInterval);
  if (gameScore > bestGameScore) bestGameScore = gameScore;

  gameOverlayTitle.textContent = `Score: ${gameScore} Hearts!`;
  gameOverlayMsg.textContent =
    gameScore >= 12
      ? "Whoa!! Certified 2027 Love Catcher Champion 🏆💖"
      : "So cute!! Play again or hit Next for the Couple Quiz →";
  startGameBtn.textContent = "PLAY AGAIN ↺";
  gameOverlay.classList.remove("hidden");
  popConfetti(60);
}

function moveBasket(clientX) {
  if (!gameRunning) return;
  const rect = gameCanvas.getBoundingClientRect();
  const relX = ((clientX - rect.left) / rect.width) * gameCanvas.width;
  basketX = Math.max(36, Math.min(gameCanvas.width - 36, relX));
}

gameCanvas.addEventListener("pointermove", (e) => moveBasket(e.clientX));
gameCanvas.addEventListener("pointerdown", (e) => moveBasket(e.clientX));

function gameLoop() {
  if (!gameRunning) return;

  gCtx.clearRect(0, 0, gameCanvas.width, gameCanvas.height);

  /* Spawn falling items */
  spawnCounter += 1;
  if (spawnCounter % 22 === 0) {
    const roll = Math.random();
    const kind = roll < 0.62 ? "heart" : roll < 0.84 ? "star" : "storm";
    fallingItems.push({
      x: 26 + Math.random() * (gameCanvas.width - 52),
      y: -18,
      vy: 2.8 + Math.random() * 2.2,
      kind,
      icon: kind === "heart" ? "💖" : kind === "star" ? "⭐" : "⛈️"
    });
  }

  /* Draw & update items */
  gCtx.font = "28px sans-serif";
  gCtx.textAlign = "center";

  const remaining = [];
  for (const item of fallingItems) {
    item.y += item.vy;
    gCtx.fillText(item.icon, item.x, item.y);

    /* Catch collision with basket */
    const caught = item.y >= 306 && item.y <= 346 && Math.abs(item.x - basketX) < 42;
    if (caught) {
      if (item.kind === "heart") gameScore += 1;
      else if (item.kind === "star") gameScore += 3;
      else gameScore = Math.max(0, gameScore - 2);
      gameScoreEl.textContent = String(gameScore);
      continue;
    }

    if (item.y < gameCanvas.height + 24) remaining.push(item);
  }
  fallingItems = remaining;

  /* Draw cute pastel basket */
  gCtx.fillStyle = "#ff7eb6";
  gCtx.strokeStyle = "#ffe66d";
  gCtx.lineWidth = 3;
  gCtx.beginPath();
  gCtx.roundRect(basketX - 36, 314, 72, 26, 12);
  gCtx.fill();
  gCtx.stroke();

  gCtx.font = "16px sans-serif";
  gCtx.fillText("♡ 2027 ♡", basketX, 333);

  requestAnimationFrame(gameLoop);
}

startGameBtn.addEventListener("click", startHeartGame);

/* =========================================================
   SLIDE 4: INTERACTIVE COUPLE QUIZ
   ========================================================= */
let quizIndex = 0;
let quizScore = 0;

const quizNumEl = document.getElementById("quizNum");
const quizScoreEl = document.getElementById("quizScore");
const quizQuestionEl = document.getElementById("quizQuestion");
const quizOptionsEl = document.getElementById("quizOptions");
const quizFeedbackEl = document.getElementById("quizFeedback");
const quizFeedbackText = document.getElementById("quizFeedbackText");
const quizNextBtn = document.getElementById("quizNextBtn");

function renderQuiz() {
  const item = CONFIG.quiz[quizIndex];
  quizNumEl.textContent = String(quizIndex + 1);
  quizScoreEl.textContent = String(quizScore);
  quizQuestionEl.textContent = item.q;
  quizFeedbackEl.classList.add("hidden");
  quizOptionsEl.innerHTML = "";

  item.options.forEach((opt) => {
    const btn = document.createElement("button");
    btn.className = "quiz-opt-btn";
    btn.textContent = opt.text;
    btn.addEventListener("click", () => {
      document.querySelectorAll(".quiz-opt-btn").forEach((b) => (b.disabled = true));
      if (opt.good) {
        quizScore += 1;
        quizScoreEl.textContent = String(quizScore);
        btn.classList.add("picked-good");
        popConfetti(32);
      } else {
        btn.classList.add("picked-cute");
      }
      quizFeedbackText.textContent = opt.reply;
      quizNextBtn.textContent = quizIndex === CONFIG.quiz.length - 1 ? "See Swipe Album →" : "Next Question →";
      quizFeedbackEl.classList.remove("hidden");
    });
    quizOptionsEl.appendChild(btn);
  });
}

quizNextBtn.addEventListener("click", () => {
  if (quizIndex < CONFIG.quiz.length - 1) {
    quizIndex += 1;
    renderQuiz();
  } else {
    goToSlide(4);
  }
});

renderQuiz();

/* =========================================================
   SLIDE 5: SWIPEABLE MEMORY CARD DECK (TOUCH + MOUSE DRAG)
   ========================================================= */
const swipeDeck = document.getElementById("swipeDeck");
let deckOrder = [...CONFIG.swipeMemories];

function renderSwipeDeck() {
  swipeDeck.innerHTML = "";

  if (!deckOrder.length) {
    deckOrder = [...CONFIG.swipeMemories];
  }

  /* Render up to 3 stacked cards (last in DOM is on top) */
  const visible = deckOrder.slice(0, 3).reverse();
  visible.forEach((mem, revIdx) => {
    const isTop = revIdx === visible.length - 1;
    const depth = visible.length - 1 - revIdx;
    const card = document.createElement("article");
    card.className = "swipe-card";
    card.style.transform = `translateY(${depth * 8}px) scale(${1 - depth * 0.04})`;
    card.style.opacity = String(1 - depth * 0.18);

    card.innerHTML = `
      <span class="swipe-stamp">LOVED 💖</span>
      <img src="${escapeHtml(mem.img)}" alt="${escapeHtml(mem.title)}" onerror="this.onerror=null; this.src='couple.jpg';" />
      <div class="swipe-info">
        <span class="swipe-meta">${escapeHtml(mem.date)}</span>
        <h3>${escapeHtml(mem.title)}</h3>
        <p>${escapeHtml(mem.note)}</p>
      </div>
    `;

    if (isTop) attachSwipeHandlers(card);
    swipeDeck.appendChild(card);
  });
}

function flingTopCard(dir = 1) {
  const topCard = swipeDeck.lastElementChild;
  if (!topCard) return;
  const stamp = topCard.querySelector(".swipe-stamp");
  if (stamp) stamp.style.opacity = "1";

  topCard.style.transform = `translateX(${dir * 380}px) rotate(${dir * 22}deg)`;
  topCard.style.opacity = "0";
  if (dir > 0) popConfetti(26);

  setTimeout(() => {
    const shifted = deckOrder.shift();
    if (shifted) deckOrder.push(shifted);
    renderSwipeDeck();
  }, 260);
}

function attachSwipeHandlers(card) {
  let startX = 0;
  let dx = 0;
  let dragging = false;
  const stamp = card.querySelector(".swipe-stamp");

  card.addEventListener("pointerdown", (e) => {
    dragging = true;
    startX = e.clientX;
    dx = 0;
    card.classList.add("dragging");
    card.setPointerCapture(e.pointerId);
  });

  card.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    dx = e.clientX - startX;
    card.style.transform = `translateX(${dx}px) rotate(${dx * 0.06}deg)`;
    if (stamp) stamp.style.opacity = String(Math.min(1, Math.abs(dx) / 70));
  });

  card.addEventListener("pointerup", () => {
    if (!dragging) return;
    dragging = false;
    card.classList.remove("dragging");

    if (Math.abs(dx) > 75) {
      flingTopCard(dx > 0 ? 1 : -1);
    } else {
      card.style.transform = "translateX(0) rotate(0deg)";
      if (stamp) stamp.style.opacity = "0";
    }
  });
}

document.getElementById("swipeLikeBtn").addEventListener("click", () => flingTopCard(1));
document.getElementById("swipeSkipBtn").addEventListener("click", () => flingTopCard(-1));
document.getElementById("swipeBackBtn").addEventListener("click", () => {
  const last = deckOrder.pop();
  if (last) deckOrder.unshift(last);
  renderSwipeDeck();
});

renderSwipeDeck();

/* =========================================================
   SLIDE 6: 2027 MYSTERY CHARM ORACLE
   ========================================================= */
const charmCards = document.querySelectorAll(".charm-card");
const oracleTitle = document.getElementById("oracleTitle");
const oracleDesc = document.getElementById("oracleDesc");
const oracleLucky = document.getElementById("oracleLucky");
let chosenCharmLabel = "✨ Secret";

charmCards.forEach((btn) => {
  btn.addEventListener("click", () => {
    const idx = Number(btn.dataset.charm || 0);
    charmCards.forEach((c) => c.classList.remove("flipped"));
    btn.classList.add("flipped");

    const ch = CONFIG.charms[idx];
    chosenCharmLabel = ch.label;
    oracleTitle.textContent = ch.title;
    oracleDesc.textContent = ch.desc;
    oracleLucky.textContent = ch.lucky;
    oracleLucky.classList.remove("hidden");
    popConfetti(38);
  });
});

/* =========================================================
   SLIDE 7: INTERACTIVE MIDNIGHT FIREWORKS PAINTER
   ========================================================= */
const fwCanvas = document.getElementById("fireworkCanvas");
const fwCtx = fwCanvas.getContext("2d");
const skyWishBanner = document.getElementById("skyWishBanner");
const skyWishForm = document.getElementById("skyWishForm");
const skyWishInput = document.getElementById("skyWishInput");

let fwSparks = [];
let fwStars = [];

function resizeFireworkCanvas() {
  const box = fwCanvas.parentElement;
  if (!box) return;
  fwCanvas.width = box.clientWidth || 360;
  fwCanvas.height = box.clientHeight || 315;
  fwStars = Array.from({ length: 42 }, () => ({
    x: Math.random() * fwCanvas.width,
    y: Math.random() * fwCanvas.height,
    r: 0.8 + Math.random() * 1.5
  }));
}

function launchFirework(x, y) {
  const color = FX_COLORS[Math.floor(Math.random() * FX_COLORS.length)];
  const isHeart = Math.random() > 0.35;
  const count = 34;

  for (let i = 0; i < count; i++) {
    const t = (i / count) * Math.PI * 2;
    let vx, vy;
    if (isHeart) {
      vx = (16 * Math.pow(Math.sin(t), 3)) * 0.22;
      vy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * 0.22;
    } else {
      const sp = 2 + Math.random() * 3.5;
      vx = Math.cos(t) * sp;
      vy = Math.sin(t) * sp;
    }
    fwSparks.push({ x, y, vx, vy, color, life: 1, r: 2.2 + Math.random() * 1.6 });
  }
}

fwCanvas.addEventListener("pointerdown", (e) => {
  const rect = fwCanvas.getBoundingClientRect();
  launchFirework(e.clientX - rect.left, e.clientY - rect.top);
});

skyWishForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const val = skyWishInput.value.trim();
  if (!val) return;
  skyWishBanner.textContent = val;
  skyWishInput.value = "";
  launchFirework(fwCanvas.width * 0.28, fwCanvas.height * 0.45);
  launchFirework(fwCanvas.width * 0.72, fwCanvas.height * 0.42);
});

function fwLoop() {
  if (fwCanvas.width > 0) {
    fwCtx.fillStyle = "rgba(13, 8, 28, 0.22)";
    fwCtx.fillRect(0, 0, fwCanvas.width, fwCanvas.height);

    fwCtx.fillStyle = "rgba(255, 255, 255, 0.55)";
    for (const st of fwStars) {
      fwCtx.beginPath();
      fwCtx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
      fwCtx.fill();
    }

    fwSparks = fwSparks.filter((s) => s.life > 0.03);
    for (const s of fwSparks) {
      s.x += s.vx;
      s.y += s.vy;
      s.vy += 0.04;
      s.life -= 0.017;
      fwCtx.globalAlpha = Math.max(0, s.life);
      fwCtx.fillStyle = s.color;
      fwCtx.beginPath();
      fwCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      fwCtx.fill();
    }
    fwCtx.globalAlpha = 1;
  }
  requestAnimationFrame(fwLoop);
}
fwLoop();

/* =========================================================
   SLIDE 8: OFFICIAL 2027 CUTIES PASSPORT + TYPEWRITER NOTE
   ========================================================= */
const finalGameScore = document.getElementById("finalGameScore");
const finalQuizScore = document.getElementById("finalQuizScore");
const finalCharm = document.getElementById("finalCharm");
const passRank = document.getElementById("passRank");
const finalNoteText = document.getElementById("finalNoteText");

let typeTimer = null;

function updatePassportCard() {
  const scoreShown = Math.max(bestGameScore, gameScore);
  finalGameScore.textContent = String(scoreShown);
  finalQuizScore.textContent = `${quizScore}/${CONFIG.quiz.length}`;
  finalCharm.textContent = chosenCharmLabel;

  const totalPower = scoreShown + quizScore * 5;
  passRank.textContent =
    totalPower >= 18
      ? "Rank: Eternal Soulmate S+ 👑"
      : totalPower >= 8
      ? "Rank: Certified Cuties A+ 💖"
      : "Rank: 2027 Lovebirds ✨";

  /* Typewriter Final Message */
  clearInterval(typeTimer);
  finalNoteText.textContent = "";
  let i = 0;
  typeTimer = setInterval(() => {
    finalNoteText.textContent += CONFIG.finalMessage.charAt(i);
    i += 1;
    if (i >= CONFIG.finalMessage.length) clearInterval(typeTimer);
  }, 24);

  popConfetti(70);
}

document.getElementById("celebrateFinalBtn").addEventListener("click", () => {
  popConfetti(85, fxCanvas.width * 0.3, fxCanvas.height * 0.4);
  popConfetti(85, fxCanvas.width * 0.7, fxCanvas.height * 0.4);
});

document.getElementById("restartStoryBtn").addEventListener("click", () => {
  quizIndex = 0;
  quizScore = 0;
  statsAnimated = false;
  renderQuiz();
  goToSlide(0);
});

/* Start on Slide 0 */
goToSlide(0);