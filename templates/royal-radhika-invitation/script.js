/* =========================================================
   SURAJ & RADHIKA — ROYAL WEDDING INVITATION (4 NOV 2027)
   Interactive FX Engine, Audio Synthesizer, Manual Scroll,
   Pull-Down Seal, Half-Screen Hover Cinema, Lightbox & RSVP
========================================================= */

(() => {
  'use strict';

  /* -------------------------------------------------------
     1. TOAST HELPER
  ------------------------------------------------------- */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2800);
  }

  /* -------------------------------------------------------
     2. WEB AUDIO SYNTHESIZED INDIAN WEDDING MELODY
  ------------------------------------------------------- */
  const musicToggle = document.getElementById('musicToggle');
  let audioCtx = null;
  let musicPlaying = false;
  let melodyTimer = null;
  let droneGain = null;

  // Pentatonic Raag Bhupali inspired frequencies (C4, D4, E4, G4, A4, C5, D5, E5)
  const RAAG_NOTES = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25];
  const PHRASE_INDEX = [0, 2, 3, 4, 5, 4, 3, 2, 3, 4, 5, 7, 5, 4, 3, 1];
  let noteStep = 0;

  function initAudio() {
    if (audioCtx) return;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    audioCtx = new AudioContextClass();

    // Soft Tanpura-style warm drone (Sa + Pa)
    droneGain = audioCtx.createGain();
    droneGain.gain.value = 0.0001;
    droneGain.connect(audioCtx.destination);

    [130.81, 196.0].forEach((freq) => {
      const osc = audioCtx.createOscillator();
      const filter = audioCtx.createBiquadFilter();
      osc.type = 'triangle';
      osc.frequency.value = freq;
      filter.type = 'lowpass';
      filter.frequency.value = 420;
      osc.connect(filter);
      filter.connect(droneGain);
      osc.start();
    });
  }

  function pluckSantoorNote(freq) {
    if (!audioCtx || !musicPlaying) return;
    const now = audioCtx.currentTime;

    const osc = audioCtx.createOscillator();
    const harmonic = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    harmonic.type = 'triangle';
    harmonic.frequency.setValueAtTime(freq * 2, now);

    const harmonicGain = audioCtx.createGain();
    harmonicGain.gain.value = 0.14;

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.065, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.85);

    osc.connect(gain);
    harmonic.connect(harmonicGain);
    harmonicGain.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + 1.9);
    harmonic.stop(now + 1.9);
  }

  function startWeddingMusic() {
    initAudio();
    if (!audioCtx) return;
    if (audioCtx.state === 'suspended') audioCtx.resume();

    musicPlaying = true;
    musicToggle.classList.add('playing');
    if (droneGain) {
      droneGain.gain.cancelScheduledValues(audioCtx.currentTime);
      droneGain.gain.setTargetAtTime(0.028, audioCtx.currentTime, 0.5);
    }

    clearInterval(melodyTimer);
    pluckSantoorNote(RAAG_NOTES[PHRASE_INDEX[noteStep % PHRASE_INDEX.length]]);
    noteStep++;

    melodyTimer = setInterval(() => {
      const idx = PHRASE_INDEX[noteStep % PHRASE_INDEX.length];
      pluckSantoorNote(RAAG_NOTES[idx]);
      noteStep++;
    }, 680);
  }

  function stopWeddingMusic() {
    musicPlaying = false;
    musicToggle.classList.remove('playing');
    clearInterval(melodyTimer);
    if (audioCtx && droneGain) {
      droneGain.gain.setTargetAtTime(0.0001, audioCtx.currentTime, 0.35);
    }
  }

  musicToggle.addEventListener('click', () => {
    if (musicPlaying) {
      stopWeddingMusic();
      showToast('Wedding music paused');
    } else {
      startWeddingMusic();
      showToast('Playing royal wedding melody');
    }
  });

  /* -------------------------------------------------------
     3. FULL-SCREEN 60FPS FX CANVAS
        (LEFT/RIGHT MARIGOLD CANNONS + STARDUST TRAIL)
  ------------------------------------------------------- */
  const fxCanvas = document.getElementById('fxCanvas');
  const ctx = fxCanvas.getContext('2d');
  let cw = (fxCanvas.width = window.innerWidth);
  let ch = (fxCanvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    cw = fxCanvas.width = window.innerWidth;
    ch = fxCanvas.height = window.innerHeight;
  });

  const particles = [];
  const stardust = [];

  const MARIGOLD_COLORS = ['#FF9F1C', '#FFB703', '#FB8500', '#FFD166', '#E63946', '#D4A44A'];

  function fireMarigoldCannon(countPerSide = 55) {
    const origins = [
      { x: -12, dir: 1 },
      { x: cw + 12, dir: -1 }
    ];

    origins.forEach(({ x, dir }) => {
      for (let i = 0; i < countPerSide; i++) {
        const typeRand = Math.random();
        const kind = typeRand < 0.55 ? 'marigold' : typeRand < 0.82 ? 'petal' : 'confetti';
        particles.push({
          kind,
          x,
          y: ch * (0.28 + Math.random() * 0.52),
          vx: dir * (5.5 + Math.random() * 11.5),
          vy: -(6.5 + Math.random() * 10.5),
          gravity: 0.17 + Math.random() * 0.08,
          drag: 0.991,
          size: kind === 'marigold' ? 9 + Math.random() * 8 : 5 + Math.random() * 6,
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.16,
          sway: Math.random() * Math.PI * 2,
          color: MARIGOLD_COLORS[Math.floor(Math.random() * MARIGOLD_COLORS.length)],
          alpha: 1,
          life: 0,
          maxLife: 170 + Math.random() * 90
        });
      }
    });
  }

  function burstSparklesAt(x, y, count = 28) {
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.3;
      const speed = 2 + Math.random() * 6;
      stardust.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 2.2 + Math.random() * 3.2,
        alpha: 1,
        decay: 0.022 + Math.random() * 0.015
      });
    }
  }

  // Golden Stardust Cursor Trail
  let lastDustTime = 0;
  window.addEventListener('pointermove', (e) => {
    const now = performance.now();
    if (now - lastDustTime < 28) return;
    lastDustTime = now;

    stardust.push({
      x: e.clientX,
      y: e.clientY,
      vx: (Math.random() - 0.5) * 0.9,
      vy: 0.4 + Math.random() * 0.8,
      size: 1.6 + Math.random() * 2.4,
      alpha: 0.9,
      decay: 0.032
    });
  });

  function drawMarigold(p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rotation);
    ctx.globalAlpha = p.alpha;

    const petals = 8;
    ctx.fillStyle = p.color;
    for (let i = 0; i < petals; i++) {
      ctx.rotate((Math.PI * 2) / petals);
      ctx.beginPath();
      ctx.ellipse(p.size * 0.48, 0, p.size * 0.52, p.size * 0.28, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#B84A00';
    ctx.beginPath();
    ctx.arc(0, 0, p.size * 0.26, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawPetal(p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rotation);
    ctx.globalAlpha = p.alpha;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.ellipse(0, 0, p.size, p.size * 0.55, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawConfetti(p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rotation);
    ctx.globalAlpha = p.alpha;
    ctx.fillStyle = '#F6D98B';
    ctx.fillRect(-p.size * 0.5, -p.size * 0.25, p.size, p.size * 0.5);
    ctx.restore();
  }

  function animateFx() {
    ctx.clearRect(0, 0, cw, ch);

    // Update & render marigold / petal / confetti particles
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life++;
      p.sway += 0.06;
      p.vx *= p.drag;
      p.vy += p.gravity;
      p.x += p.vx + Math.sin(p.sway) * 0.55;
      p.y += p.vy;
      p.rotation += p.vRot;

      if (p.life > p.maxLife - 45) {
        p.alpha = Math.max(0, (p.maxLife - p.life) / 45);
      }

      if (p.kind === 'marigold') drawMarigold(p);
      else if (p.kind === 'petal') drawPetal(p);
      else drawConfetti(p);

      if (p.life >= p.maxLife || p.y > ch + 40) {
        particles.splice(i, 1);
      }
    }

    // Update & render golden stardust
    for (let i = stardust.length - 1; i >= 0; i--) {
      const s = stardust[i];
      s.x += s.vx;
      s.y += s.vy;
      s.alpha -= s.decay;

      if (s.alpha <= 0) {
        stardust.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = s.alpha;
      ctx.fillStyle = '#F7DF9C';
      ctx.shadowColor = '#D4A44A';
      ctx.shadowBlur = 8;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    requestAnimationFrame(animateFx);
  }
  requestAnimationFrame(animateFx);

  // Floating Marigold Button
  document.getElementById('marigoldFab').addEventListener('click', () => {
    fireMarigoldCannon(60);
  });

  // Global Click Lotus Ripples
  document.addEventListener('click', (e) => {
    const ripple = document.createElement('span');
    ripple.className = 'lotus-ripple';
    ripple.style.left = `${e.clientX}px`;
    ripple.style.top = `${e.clientY}px`;
    document.body.appendChild(ripple);
    setTimeout(() => ripple.remove(), 860);
  });

  /* -------------------------------------------------------
     4. FULL-SCREEN 3D WAX-SEAL ENVELOPE SPLASH
  ------------------------------------------------------- */
  const envelopeSplash = document.getElementById('envelopeSplash');
  const envelopeScene = document.getElementById('envelopeScene');
  const waxSealBtn = document.getElementById('waxSealBtn');
  const diamondNav = document.getElementById('diamondNav');

  // Subtle 3D tilt on envelope hover
  envelopeSplash.addEventListener('pointermove', (e) => {
    if (envelopeSplash.classList.contains('opening')) return;
    const rx = ((e.clientY / window.innerHeight) - 0.5) * -6;
    const ry = ((e.clientX / window.innerWidth) - 0.5) * 6;
    envelopeScene.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
  });

  waxSealBtn.addEventListener('click', (e) => {
    const rect = waxSealBtn.getBoundingClientRect();
    burstSparklesAt(rect.left + rect.width / 2, rect.top + rect.height / 2, 42);

    envelopeSplash.classList.add('opening');
    startWeddingMusic();

    setTimeout(() => {
      envelopeSplash.classList.add('opened');
      document.body.classList.remove('locked');
      diamondNav.classList.add('visible');
      fireMarigoldCannon(32);
    }, 780);
  });

  /* -------------------------------------------------------
     5. MANUAL GOLDEN PARCHMENT SCROLL (NEVER AUTO-OPENS)
  ------------------------------------------------------- */
  const royalScroll = document.getElementById('royalScroll');
  const scrollCueBtn = document.getElementById('scrollCueBtn');
  const scrollCueText = document.getElementById('scrollCueText');

  function toggleRoyalScroll() {
    const isOpen = royalScroll.classList.toggle('open');
    royalScroll.setAttribute('aria-expanded', String(isOpen));
    scrollCueText.textContent = isOpen
      ? 'Tap to Roll Up'
      : 'Tap to Unroll the Royal Scroll';
  }

  royalScroll.addEventListener('click', toggleRoyalScroll);
  royalScroll.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleRoyalScroll();
    }
  });
  scrollCueBtn.addEventListener('click', toggleRoyalScroll);

  /* -------------------------------------------------------
     6. SAVE THE DATE — PULL SEAL, MARIGOLD SHOWER, COUNTDOWN & .ICS
  ------------------------------------------------------- */
  const dateRevealCard = document.getElementById('dateRevealCard');
  const pullCover = document.getElementById('pullCover');
  const pullSealHandle = document.getElementById('pullSealHandle');
  const replayShowerBtn = document.getElementById('replayShowerBtn');
  const downloadIcsBtn = document.getElementById('downloadIcsBtn');

  let isDraggingSeal = false;
  let dragStartY = 0;
  let dragDeltaY = 0;
  let dateIsRevealed = false;

  function revealSaveTheDate() {
    if (dateIsRevealed) return;
    dateIsRevealed = true;
    pullCover.classList.remove('dragging');
    pullCover.style.transform = '';
    dateRevealCard.classList.add('revealed');
    fireMarigoldCannon(75);
    setTimeout(() => fireMarigoldCannon(45), 420);
    showToast('4 November 2027 — Save the Date revealed!');
  }

  pullSealHandle.addEventListener('pointerdown', (e) => {
    if (dateIsRevealed) return;
    isDraggingSeal = true;
    dragStartY = e.clientY;
    dragDeltaY = 0;
    pullCover.classList.add('dragging');
    pullSealHandle.setPointerCapture(e.pointerId);
  });

  pullSealHandle.addEventListener('pointermove', (e) => {
    if (!isDraggingSeal) return;
    dragDeltaY = Math.max(0, e.clientY - dragStartY);
    pullCover.style.transform = `translateY(${dragDeltaY}px)`;
    if (dragDeltaY > 95) {
      isDraggingSeal = false;
      revealSaveTheDate();
    }
  });

  function finishSealDrag() {
    if (!isDraggingSeal) return;
    isDraggingSeal = false;
    pullCover.classList.remove('dragging');
    if (dragDeltaY > 55 || dragDeltaY < 8) {
      // Allow both dragging down OR a simple tap/click to reveal
      revealSaveTheDate();
    } else {
      pullCover.style.transform = '';
    }
  }

  pullSealHandle.addEventListener('pointerup', finishSealDrag);
  pullSealHandle.addEventListener('pointercancel', finishSealDrag);
  pullSealHandle.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      revealSaveTheDate();
    }
  });

  replayShowerBtn.addEventListener('click', () => {
    fireMarigoldCannon(75);
  });

  // Live Countdown to 4 November 2027 18:00 IST (+05:30)
  const WEDDING_TARGET = new Date('2027-11-04T18:00:00+05:30').getTime();
  const cdDays = document.getElementById('cdDays');
  const cdHours = document.getElementById('cdHours');
  const cdMins = document.getElementById('cdMins');
  const cdSecs = document.getElementById('cdSecs');

  function updateCountdown() {
    const diff = Math.max(0, WEDDING_TARGET - Date.now());
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    cdDays.textContent = String(days).padStart(3, '0');
    cdHours.textContent = String(hours).padStart(2, '0');
    cdMins.textContent = String(mins).padStart(2, '0');
    cdSecs.textContent = String(secs).padStart(2, '0');
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  // Download .ics Calendar Invite
  downloadIcsBtn.addEventListener('click', () => {
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Suraj & Radhika Wedding//EN',
      'BEGIN:VEVENT',
      'UID:suraj-radhika-20271104@royalinvite',
      'DTSTAMP:20261222T000000Z',
      'DTSTART:20271104T123000Z',
      'DTEND:20271104T183000Z',
      'SUMMARY:Suraj & Radhika — Shubh Vivah',
      'DESCRIPTION:With the blessings of our elders, celebrate the royal wedding of Suraj Sharma & Radhika Verma.',
      'LOCATION:Rambagh Heritage Courtyard, Bhawani Singh Rd, Jaipur, Rajasthan 302005',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Suraj-and-Radhika-Wedding-4Nov2027.ics';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('Wedding calendar invite (.ics) downloaded!');
  });

  /* -------------------------------------------------------
     7. FAIRY BULBS + HALF-SCREEN HOVER CINEMA STAGE + LIGHTBOX
  ------------------------------------------------------- */
  const fairyBulbsContainer = document.getElementById('fairyBulbs');
  for (let i = 0; i < 18; i++) {
    const bulb = document.createElement('span');
    bulb.className = 'fairy-bulb';
    bulb.style.animationDelay = `${(i % 6) * 0.35}s`;
    bulb.style.transform = `translateY(${Math.sin((i / 17) * Math.PI * 2) * 14}px)`;
    fairyBulbsContainer.appendChild(bulb);
  }

  const polaroidGrid = document.getElementById('polaroidGrid');
  const polaroidCards = Array.from(document.querySelectorAll('.polaroid-card'));
  const hoverCinema = document.getElementById('hoverCinema');
  const cinemaLayerA = document.getElementById('cinemaLayerA');
  const cinemaLayerB = document.getElementById('cinemaLayerB');
  const cinemaShimmer = document.getElementById('cinemaShimmer');
  const cinemaBadge = document.getElementById('cinemaBadge');
  const cinemaTag = document.getElementById('cinemaTag');
  const cinemaTitle = document.getElementById('cinemaTitle');
  const cinemaCaption = document.getElementById('cinemaCaption');
  const cinemaDots = Array.from(document.querySelectorAll('#cinemaDots i'));
  const cinemaProgressFill = document.getElementById('cinemaProgressFill');

  const photos = polaroidCards.map((card) => ({
    src: card.dataset.src,
    title: card.dataset.title,
    caption: card.dataset.caption,
    tag: card.dataset.tag
  }));

  // Preload high-res gallery photos for instant hover switching
  photos.forEach((p) => {
    const img = new Image();
    img.src = p.src;
  });

  let activeCinemaIndex = -1;
  let frontIsA = true;
  let hideCinemaTimer = null;

  function playInHalfScreenCinema(index, cardEl) {
    if (window.innerWidth <= 900) return;

    clearTimeout(hideCinemaTimer);

    // Smart top/bottom viewport docking so hovered Polaroids stay unobstructed
    const rect = cardEl.getBoundingClientRect();
    const cardMidY = rect.top + rect.height / 2;
    if (cardMidY > window.innerHeight * 0.48) {
      hoverCinema.classList.add('dock-top');
      hoverCinema.classList.remove('dock-bottom');
    } else {
      hoverCinema.classList.add('dock-bottom');
      hoverCinema.classList.remove('dock-top');
    }

    polaroidGrid.classList.add('has-active');
    polaroidCards.forEach((c) => c.classList.toggle('is-hovered', c === cardEl));

    if (activeCinemaIndex === index && hoverCinema.classList.contains('visible')) {
      return;
    }

    const directionClass =
      activeCinemaIndex === -1 || index > activeCinemaIndex
        ? 'wipe-from-right'
        : 'wipe-from-left';

    const incomingLayer = frontIsA ? cinemaLayerB : cinemaLayerA;
    const outgoingLayer = frontIsA ? cinemaLayerA : cinemaLayerB;
    frontIsA = !frontIsA;

    const photo = photos[index];
    incomingLayer.querySelector('img').src = photo.src;
    incomingLayer.querySelector('img').alt = photo.title;

    // Reset animation classes for clean directional curtain wipe
    outgoingLayer.classList.remove('is-front', 'wipe-from-right', 'wipe-from-left');
    incomingLayer.classList.remove('wipe-from-right', 'wipe-from-left', 'ken-burns');
    void incomingLayer.offsetWidth; // trigger reflow
    incomingLayer.classList.add('is-front', directionClass, 'ken-burns');

    // Champagne-gold shimmer sweep
    cinemaShimmer.classList.remove('flash');
    void cinemaShimmer.offsetWidth;
    cinemaShimmer.classList.add('flash');

    // Velvet Info Bar updates
    cinemaBadge.textContent = `NOW PLAYING · ${index + 1} / ${photos.length}`;
    cinemaTag.textContent = photo.tag;
    cinemaTitle.textContent = photo.title;
    cinemaCaption.textContent = photo.caption;

    cinemaDots.forEach((dot, i) => dot.classList.toggle('active', i === index));

    cinemaProgressFill.classList.remove('running');
    void cinemaProgressFill.offsetWidth;
    cinemaProgressFill.classList.add('running');

    activeCinemaIndex = index;
    hoverCinema.classList.add('visible');
  }

  function scheduleHideCinema() {
    clearTimeout(hideCinemaTimer);
    // 220ms grace period lets the cursor glide cleanly between Polaroids
    hideCinemaTimer = setTimeout(() => {
      hoverCinema.classList.remove('visible');
      polaroidGrid.classList.remove('has-active');
      polaroidCards.forEach((c) => c.classList.remove('is-hovered'));
      cinemaProgressFill.classList.remove('running');
    }, 220);
  }

  polaroidCards.forEach((card, index) => {
    card.addEventListener('pointerenter', () => playInHalfScreenCinema(index, card));
    card.addEventListener('pointerleave', scheduleHideCinema);
    card.addEventListener('click', () => {
      clearTimeout(hideCinemaTimer);
      hoverCinema.classList.remove('visible');
      openLightbox(index);
    });
  });

  // Full-Screen Lightbox Viewer
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg');
  const lbTitle = document.getElementById('lbTitle');
  const lbCaption = document.getElementById('lbCaption');
  let lbIndex = 0;

  function renderLightbox(idx) {
    lbIndex = (idx + photos.length) % photos.length;
    const p = photos[lbIndex];
    lbImg.src = p.src;
    lbImg.alt = p.title;
    lbTitle.textContent = p.title;
    lbCaption.textContent = `${p.tag} — ${p.caption}`;
  }

  function openLightbox(idx) {
    renderLightbox(idx);
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
  }

  document.getElementById('lbClose').addEventListener('click', closeLightbox);
  document.getElementById('lbPrev').addEventListener('click', () => renderLightbox(lbIndex - 1));
  document.getElementById('lbNext').addEventListener('click', () => renderLightbox(lbIndex + 1));

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') renderLightbox(lbIndex - 1);
    if (e.key === 'ArrowRight') renderLightbox(lbIndex + 1);
  });

 /* -------------------------------------------------------
     8. INTERACTIVE ITINERARY — DAY FILTER, 3D FLIP CARDS,
        SWATCHES, PER-EVENT .ICS & COPY ADDRESS
  ------------------------------------------------------- */
  const dayTabs = Array.from(document.querySelectorAll('.day-tab'));
  const daySlider = document.getElementById('dayFilterSlider');
  const flipCards = Array.from(document.querySelectorAll('.flip-card'));

  function moveDaySlider(activeTab) {
    if (!daySlider || !activeTab) return;
    daySlider.style.width = `${activeTab.offsetWidth}px`;
    daySlider.style.transform = `translateX(${activeTab.offsetLeft - 6}px)`;
  }

  // Position slider once fonts/layout settle
  requestAnimationFrame(() => moveDaySlider(dayTabs[0]));
  window.addEventListener('resize', () => {
    const active = document.querySelector('.day-tab.active');
    moveDaySlider(active);
  });

  dayTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      dayTabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      moveDaySlider(tab);

      const selectedDay = tab.dataset.day;
      flipCards.forEach((card, i) => {
        const show = selectedDay === 'all' || card.dataset.day === selectedDay;
        card.classList.toggle('is-hidden', !show);
        card.classList.remove('filter-pop');
        if (show) {
          void card.offsetWidth;
          card.style.animationDelay = `${i * 60}ms`;
          card.classList.add('filter-pop');
        }
      });
    });
  });

  // 3D Tilt (Front only) + Flip Toggle + Swatches
  flipCards.forEach((card) => {
    const inner = card.querySelector('.flip-card-inner');
    const frontFace = card.querySelector('.flip-front');

    card.addEventListener('pointermove', (e) => {
      if (card.classList.contains('flipped') || window.innerWidth <= 900) return;
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      inner.style.transform = `rotateX(${(-y * 8).toFixed(2)}deg) rotateY(${(x * 8).toFixed(2)}deg)`;
    });

    card.addEventListener('pointerleave', () => {
      if (!card.classList.contains('flipped')) inner.style.transform = '';
    });

    // Flip button triggers
    card.querySelectorAll('.flip-trigger-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        inner.style.transform = '';
        card.classList.toggle('flipped');
        const rect = btn.getBoundingClientRect();
        burstSparklesAt(rect.left + rect.width / 2, rect.top + rect.height / 2, 16);
      });
    });

    // Dress-code swatches with ambient card glow
    const swatches = card.querySelectorAll('.swatch');
    const noteEl = card.querySelector('.swatch-note');
    swatches.forEach((sw) => {
      sw.addEventListener('click', (e) => {
        e.stopPropagation();
        swatches.forEach((s) => s.classList.remove('active'));
        sw.classList.add('active');
        if (noteEl) noteEl.textContent = sw.dataset.note;
        if (frontFace) frontFace.style.setProperty('--card-tint', `${sw.dataset.color}36`);
      });
    });
  });

  // Per-event .ics download
  document.querySelectorAll('.event-ics-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const { title, start, end, loc } = btn.dataset;
      const ics = [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'PRODID:-//Suraj & Radhika Wedding//EN',
        'BEGIN:VEVENT',
        `UID:${start}@surajradhika2027`,
        `DTSTART:${start}`,
        `DTEND:${end}`,
        `SUMMARY:${title}`,
        `LOCATION:${loc}`,
        'END:VEVENT',
        'END:VCALENDAR'
      ].join('\r\n');

      const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${title.replace(/[^a-z0-9]+/gi, '-')}.ics`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast(`Saved "${title}" to calendar!`);
    });
  });

  // Copy Venue Address
  document.querySelectorAll('.copy-addr-btn').forEach((btn) => {
    btn.addEventListener('click', async (e) => {
      e.stopPropagation();
      const addr = btn.dataset.address;
      try {
        await navigator.clipboard.writeText(addr);
        showToast('Venue address copied to clipboard!');
      } catch {
        showToast(addr);
      }
    });
  });

  /* -------------------------------------------------------
     9. INTERACTIVE RSVP, 3D VIP ROYAL PASS (PNG EXPORT)
        & REACTION WISHES WALL
  ------------------------------------------------------- */
  const STORAGE_KEY = 'suraj_radhika_wishes_v2_2027';
  const rsvpCardShell = document.getElementById('rsvpCardShell');
  const rsvpForm = document.getElementById('rsvpForm');
  const attendingDetails = document.getElementById('attendingDetails');
  const guestStepperVal = document.getElementById('guestStepperVal');
  const guestStepperText = document.getElementById('guestStepperText');
  const vipPassCard = document.getElementById('vipPassCard');
  const wishesList = document.getElementById('wishesList');
  const wishCountBadge = document.getElementById('wishCountBadge');

  let attendanceMode = 'attending';
  let guestCountNum = 2;
  let selectedMood = '🙏 Warm Blessings';
  let activeWishFilter = 'all';
  let latestPassData = null;

  // Attendance Toggle
  document.querySelectorAll('.att-opt').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.att-opt').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      attendanceMode = btn.dataset.att;
      attendingDetails.classList.toggle('collapsed', attendanceMode !== 'attending');
    });
  });

  // Multi-Event Chips
  document.querySelectorAll('.event-chip').forEach((chip) => {
    chip.addEventListener('click', () => chip.classList.toggle('active'));
  });

  // Mood Stamp Pills
  document.querySelectorAll('.mood-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.mood-pill').forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      selectedMood = pill.dataset.mood;
    });
  });

  // Animated Guest Stepper
  function updateGuestStepper(delta) {
    guestCountNum = Math.min(8, Math.max(1, guestCountNum + delta));
    guestStepperVal.textContent = String(guestCountNum);
    guestStepperText.textContent = guestCountNum === 1 ? 'Guest Confirmed' : 'Guests Confirmed';
    guestStepperVal.classList.remove('pop');
    void guestStepperVal.offsetWidth;
    guestStepperVal.classList.add('pop');
  }

  document.getElementById('guestMinus').addEventListener('click', () => updateGuestStepper(-1));
  document.getElementById('guestPlus').addEventListener('click', () => updateGuestStepper(1));

  // 3D Tilt on Generated VIP Royal Pass
  vipPassCard.addEventListener('pointermove', (e) => {
    const r = vipPassCard.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    vipPassCard.style.transform = `perspective(900px) rotateX(${(-y * 10).toFixed(2)}deg) rotateY(${(x * 10).toFixed(2)}deg)`;
  });
  vipPassCard.addEventListener('pointerleave', () => {
    vipPassCard.style.transform = '';
  });

  // Safe DOM HTML escaper
  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = String(str);
    return div.innerHTML;
  }

  const DEFAULT_WISHES = [
    {
      id: 'w1',
      name: 'Rohan & Ananya Gupta',
      attending: true,
      meta: '2 Guests · All Celebrations',
      mood: '🥂 Cheers to Forever',
      message: 'Wishing Suraj & Radhika a lifetime of laughter, warmth, and endless royal celebrations!',
      blesses: 14
    },
    {
      id: 'w2',
      name: 'Meera & Vikram Singh',
      attending: true,
      meta: '4 Guests · Shubh Vivah',
      mood: '🙏 Warm Blessings',
      message: 'May your home always be blessed with prosperity, harmony, and joy. Cannot wait for 4th Nov!',
      blesses: 9
    },
    {
      id: 'w3',
      name: 'Kabir Malhotra',
      attending: true,
      meta: '1 Guest · Sangeet & Shubh Vivah',
      mood: '💃 Dance Floor Ready',
      message: 'Already practicing my Sangeet dance steps! So happy for you two!',
      blesses: 11
    }
  ];

  function loadWishes() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      return Array.isArray(saved) && saved.length ? saved : DEFAULT_WISHES;
    } catch {
      return DEFAULT_WISHES;
    }
  }

  function saveWishes(list) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  }

  function renderWishes() {
    const allWishes = loadWishes();
    const visible = activeWishFilter === 'attending'
      ? allWishes.filter((w) => w.attending)
      : allWishes;

    wishCountBadge.textContent = `${allWishes.length} ${allWishes.length === 1 ? 'Wish' : 'Wishes'}`;
    wishesList.innerHTML = visible
      .map(
        (w) => `
        <article class="wish-item">
          <div class="wish-meta">
            <span class="wish-author">${escapeHtml(w.name)}</span>
            <span class="wish-tag">${escapeHtml(w.meta)}</span>
          </div>
          <p class="wish-body">“${escapeHtml(w.message)}”</p>
          <div class="wish-footer">
            <span class="wish-mood">${escapeHtml(w.mood || '🙏 Warm Blessings')}</span>
            <button type="button" class="bless-btn" data-id="${escapeHtml(w.id)}">
              🙏 Bless · <span>${Number(w.blesses || 0)}</span>
            </button>
          </div>
        </article>`
      )
      .join('');
  }

  // Filter Pills on Wall of Blessings
  document.querySelectorAll('.wf-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.wf-pill').forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      activeWishFilter = pill.dataset.filter;
      renderWishes();
    });
  });

  // Interactive "🙏 Bless" Reaction Button (Event Delegation)
  wishesList.addEventListener('click', (e) => {
    const btn = e.target.closest('.bless-btn');
    if (!btn) return;
    const id = btn.dataset.id;
    const wishes = loadWishes();
    const item = wishes.find((w) => w.id === id);
    if (!item) return;

    item.blesses = (Number(item.blesses) || 0) + 1;
    saveWishes(wishes);
    btn.classList.add('blessed');
    btn.querySelector('span').textContent = String(item.blesses);

    const rect = btn.getBoundingClientRect();
    burstSparklesAt(rect.left + rect.width / 2, rect.top, 14);
  });

  renderWishes();

  // RSVP Form Submission -> Generates VIP Pass + Fires Marigold Cannon
  rsvpForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('guestName').value.trim();
    const message = document.getElementById('guestWish').value.trim();
    if (!name || !message) return;

    const chosenEvents = Array.from(document.querySelectorAll('.event-chip.active'))
      .map((c) => c.dataset.event);

    const eventsText =
      attendanceMode !== 'attending'
        ? 'Sending Warm Blessings'
        : chosenEvents.length === 4 || chosenEvents.length === 0
          ? 'All Celebrations'
          : chosenEvents.join(', ');

    const meta =
      attendanceMode === 'attending'
        ? `${guestCountNum} ${guestCountNum === 1 ? 'Guest' : 'Guests'} · ${eventsText}`
        : 'Sending Warm Blessings';

    const passCode = `SR-2027-${Math.floor(1000 + Math.random() * 9000)}`;

    const wishes = loadWishes();
    wishes.unshift({
      id: `w-${Date.now()}`,
      name,
      attending: attendanceMode === 'attending',
      meta,
      mood: selectedMood,
      message,
      blesses: 1
    });
    saveWishes(wishes);
    renderWishes();

    // Populate VIP Royal Pass
    latestPassData = { name, meta, passCode };
    document.getElementById('passCode').textContent = passCode;
    document.getElementById('passGuestName').textContent = name;
    document.getElementById('passGuestMeta').textContent = meta;

    rsvpCardShell.classList.add('show-pass');
    fireMarigoldCannon(70);
    showToast('Royal Guest Pass generated & blessing posted!');
  });

  // Add Another RSVP
  document.getElementById('newRsvpBtn').addEventListener('click', () => {
    rsvpForm.reset();
    rsvpCardShell.classList.remove('show-pass');
  });

  // Download Royal VIP Guest Pass as PNG via <canvas>
  document.getElementById('downloadPassBtn').addEventListener('click', () => {
    if (!latestPassData) return;
    const c = document.createElement('canvas');
    c.width = 1000;
    c.height = 560;
    const g = c.getContext('2d');

    // Royal Crimson Background
    const bg = g.createLinearGradient(0, 0, 1000, 560);
    bg.addColorStop(0, '#6E111E');
    bg.addColorStop(0.55, '#420710');
    bg.addColorStop(1, '#260308');
    g.fillStyle = bg;
    g.fillRect(0, 0, 1000, 560);

    // Double Gold Border
    g.strokeStyle = '#D4A44A';
    g.lineWidth = 6;
    g.strokeRect(24, 24, 952, 512);
    g.lineWidth = 1.5;
    g.strokeRect(38, 38, 924, 484);

    // Header & Pass Code
    g.fillStyle = '#F3D999';
    g.font = '600 22px Cinzel, serif';
    g.textAlign = 'left';
    g.fillText('ROYAL GUEST PASS', 68, 92);
    g.textAlign = 'right';
    g.fillText(latestPassData.passCode, 932, 92);

    // Couple Title
    g.textAlign = 'center';
    g.fillStyle = '#FFF7E4';
    g.font = 'italic 76px Georgia, serif';
    g.fillText('Suraj & Radhika', 500, 195);

    g.fillStyle = '#F3D999';
    g.font = '600 20px Cinzel, serif';
    g.fillText('4 NOVEMBER 2027  •  RAMBAGH HERITAGE COURTYARD, JAIPUR', 500, 242);

    // Guest Box
    g.fillStyle = 'rgba(255, 244, 224, 0.09)';
    g.fillRect(120, 282, 760, 148);
    g.strokeStyle = 'rgba(243, 217, 153, 0.5)';
    g.strokeRect(120, 282, 760, 148);

    g.fillStyle = '#F3D999';
    g.font = '600 16px sans-serif';
    g.fillText('HONOURED GUEST', 500, 318);

    g.fillStyle = '#FFFFFF';
    g.font = '700 38px Cinzel, serif';
    g.fillText(latestPassData.name, 500, 368);

    g.fillStyle = '#F3D999';
    g.font = '500 20px sans-serif';
    g.fillText(latestPassData.meta, 500, 408);

    // Footer Note
    g.fillStyle = 'rgba(250, 244, 234, 0.78)';
    g.font = 'italic 20px Georgia, serif';
    g.fillText('Present this pass at the welcome desk • With love & blessings', 500, 488);

    const link = document.createElement('a');
    link.download = `Royal-Pass-${latestPassData.name.replace(/[^a-z0-9]+/gi, '-')}.png`;
    link.href = c.toDataURL('image/png');
    link.click();
    showToast('Royal Guest Pass (PNG) downloaded!');
  });
  /* -------------------------------------------------------
     10. SCROLL PROGRESS BAR, SECTION REVEALS & DIAMOND NAV
  ------------------------------------------------------- */
  const scrollProgressBar = document.getElementById('scrollProgressBar');
  const navDots = Array.from(document.querySelectorAll('.nav-dot'));
  const trackedSections = navDots
    .map((dot) => document.getElementById(dot.dataset.target))
    .filter(Boolean);

  navDots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const target = document.getElementById(dot.dataset.target);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  });

  window.addEventListener('scroll', () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
    scrollProgressBar.style.width = `${Math.min(100, Math.max(0, pct))}%`;

    // Update active diamond nav dot
    const scrollMid = window.scrollY + window.innerHeight * 0.4;
    let currentId = trackedSections[0]?.id;
    trackedSections.forEach((sec) => {
      if (sec.offsetTop <= scrollMid) currentId = sec.id;
    });

    navDots.forEach((dot) => {
      dot.classList.toggle('active', dot.dataset.target === currentId);
    });
  }, { passive: true });

  // IntersectionObserver for smooth scroll reveals
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));
})();
/* =========================================================
   EXTRA INTERACTIVE ANIMATIONS ADD-ON
========================================================= */
(() => {
  'use strict';

  /* 1. Magnetic Royal Buttons */
  const magneticEls = document.querySelectorAll(
    '.royal-btn, .float-btn, .scroll-cue-btn'
  );

  magneticEls.forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.22;
      const y = (e.clientY - r.top - r.height / 2) * 0.22;
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    });

    el.addEventListener('pointerleave', () => {
      el.style.transform = '';
    });
  });

  /* 2. Layered 3D Tilt on Couple Kundan Medallions */
  document.querySelectorAll('.kundan-frame').forEach((frame) => {
    const portrait = frame.querySelector('.portrait-wrap');

    frame.addEventListener('pointermove', (e) => {
      const r = frame.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      frame.style.transform = `perspective(800px) rotateX(${(-ny * 14).toFixed(2)}deg) rotateY(${(nx * 14).toFixed(2)}deg)`;
      if (portrait) {
        portrait.style.transform = `translate3d(${(nx * 10).toFixed(1)}px, ${(ny * 10).toFixed(1)}px, 18px) scale(1.04)`;
      }
    });

    frame.addEventListener('pointerleave', () => {
      frame.style.transform = '';
      if (portrait) portrait.style.transform = '';
    });
  });

  /* 3. Smooth Hero Parallax on Scroll (RAF-Throttled) */
  const heroMedia = document.querySelector('.hero-media');
  const heroContent = document.querySelector('.hero-content');
  let parallaxTicking = false;

  window.addEventListener(
    'scroll',
    () => {
      if (parallaxTicking) return;
      parallaxTicking = true;
      requestAnimationFrame(() => {
        const sy = window.scrollY;
        if (sy < window.innerHeight * 1.2) {
          if (heroMedia) {
            heroMedia.style.transform = `translate3d(0, ${(sy * 0.22).toFixed(1)}px, 0)`;
          }
          if (heroContent) {
            heroContent.style.transform = `translate3d(0, ${(sy * 0.1).toFixed(1)}px, 0)`;
          }
        }
        parallaxTicking = false;
      });
    },
    { passive: true }
  );

  /* 4. Live Countdown Digit Pop-Tick Animation */
  ['cdDays', 'cdHours', 'cdMins', 'cdSecs'].forEach((id) => {
    const el = document.getElementById(id);
    if (!el || !el.parentElement) return;
    const box = el.parentElement;

    const obs = new MutationObserver(() => {
      box.classList.remove('cd-tick');
      void box.offsetWidth;
      box.classList.add('cd-tick');
      setTimeout(() => box.classList.remove('cd-tick'), 320);
    });

    obs.observe(el, { childList: true, characterData: true, subtree: true });
  });

  /* 5. Double-Click Anywhere for Floating Blessings */
  const BLESSING_ICONS = ['✨', '💛', '🪔', '🌸', '🌼', '💫'];

  function spawnBlessingBurst(x, y, count = 7) {
    for (let i = 0; i < count; i++) {
      const node = document.createElement('span');
      node.className = 'floating-blessing';
      node.textContent = BLESSING_ICONS[Math.floor(Math.random() * BLESSING_ICONS.length)];
      node.style.left = `${x + (Math.random() - 0.5) * 26}px`;
      node.style.top = `${y + (Math.random() - 0.5) * 16}px`;
      node.style.setProperty('--dx', `${((Math.random() - 0.5) * 120).toFixed(0)}px`);
      node.style.setProperty('--rot', `${((Math.random() - 0.5) * 32).toFixed(0)}deg`);
      node.style.animationDelay = `${(i * 0.045).toFixed(2)}s`;
      document.body.appendChild(node);
      setTimeout(() => node.remove(), 1750);
    }
  }

  document.addEventListener('dblclick', (e) => {
    spawnBlessingBurst(e.clientX, e.clientY, 7);
  });

  /* 6. Gold Foil Shimmer Sweep on Section Titles */
  const titleObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('gold-sweep');
          titleObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  document.querySelectorAll('.section-title').forEach((t) => titleObserver.observe(t));

  /* 7. Staggered Cascade Reveal for Polaroids & Itinerary Cards */
  document.querySelectorAll('.polaroid-card, .arch-card').forEach((card, idx) => {
    card.style.transitionDelay = `${(idx % 4) * 90}ms`;
    card.addEventListener(
      'transitionend',
      () => {
        if (card.classList.contains('in-view')) {
          card.style.transitionDelay = '0ms';
        }
      },
      { once: true }
    );
  });

  /* 8. Ambient Rising Golden Fireflies in Crimson Sections */
  function seedFireflies(selector, total) {
    const container = document.querySelector(selector);
    if (!container) return;
    for (let i = 0; i < total; i++) {
      const ember = document.createElement('span');
      ember.className = 'ambient-ember';
      const size = 4 + Math.random() * 5;
      ember.style.width = `${size}px`;
      ember.style.height = `${size}px`;
      ember.style.left = `${Math.random() * 100}%`;
      ember.style.setProperty('--dur', `${6 + Math.random() * 7}s`);
      ember.style.setProperty('--delay', `${-Math.random() * 8}s`);
      ember.style.setProperty('--drift', `${((Math.random() - 0.5) * 90).toFixed(0)}px`);
      container.appendChild(ember);
    }
  }

  seedFireflies('.save-date-section', 14);
  seedFireflies('.royal-footer', 12);

  /* 9. Interactive Lantern Swing Boost & Sparkle Drop */
  document.querySelectorAll('.lantern').forEach((lantern) => {
    const triggerLantern = () => {
      lantern.classList.remove('lantern-boost');
      void lantern.offsetWidth;
      lantern.classList.add('lantern-boost');
      const r = lantern.getBoundingClientRect();
      spawnBlessingBurst(r.left + r.width / 2, r.bottom - 10, 4);
    };

    lantern.addEventListener('click', triggerLantern);
    lantern.addEventListener('pointerenter', triggerLantern);
  });
})();