(() => {
  'use strict';
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // A single signature transition: a rose-gold silk veil sweeps across the screen.
  // It plays once when the visitor leaves the hero for the first time. Normal scrolling
  // between all later sections remains completely natural and uninterrupted.
  const overlay = document.createElement('div');
  overlay.className = 'sp-silk-transition';
  overlay.setAttribute('aria-hidden', 'true');
  overlay.innerHTML = `
    <div class="silk-panel panel-a"></div>
    <div class="silk-panel panel-b"></div>
    <div class="silk-glint"></div>
    <div class="silk-message">A little moment, made magical.<small>Seeking Perfection · Experiences</small></div>`;
  document.body.appendChild(overlay);

  let played = false;
  let playing = false;
  let lastY = window.scrollY;
  const hero = document.querySelector('.reference-hero, .hero');
  if (!hero) return;

  function playOnce() {
    if (played || playing) return;
    played = true;
    playing = true;
    overlay.classList.remove('is-playing');
    void overlay.offsetWidth;
    overlay.classList.add('is-playing');
    window.setTimeout(() => {
      overlay.classList.remove('is-playing');
      playing = false;
    }, 1900);
  }

  // Trigger only on downward departure from the hero, never on every section boundary.
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking || played) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      const heroBottom = hero.getBoundingClientRect().bottom;
      if (y > lastY && heroBottom < window.innerHeight * 0.72) playOnce();
      lastY = y;
      ticking = false;
    });
  }, { passive: true });

  // If a visitor opens a deep link, don't unexpectedly cover their first view.
  // Reduced-motion users also get the regular, immediate page experience.
})();
