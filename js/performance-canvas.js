(() => {
  'use strict';
  const hero = document.querySelector('.hero');
  if (!hero || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const canvas = document.createElement('canvas');
  canvas.className = 'sp-performance-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  canvas.width = 1;
  canvas.height = 1;
  hero.prepend(canvas);

  const ctx = canvas.getContext('2d', { alpha: true, desynchronized: true });
  if (!ctx) { canvas.remove(); return; }

  const coarse = window.matchMedia('(pointer: coarse)').matches;
  const particles = [];
  const count = coarse ? 18 : 34;
  let width = 0, height = 0, raf = 0, visible = true, lastFrame = 0;

  const resize = () => {
    const rect = hero.getBoundingClientRect();
    width = Math.max(1, rect.width);
    height = Math.max(1, rect.height);
    const dpr = Math.min(window.devicePixelRatio || 1, coarse ? 1 : 1.35);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (!particles.length) {
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: 0.7 + Math.random() * 1.7,
          vx: (Math.random() - .5) * .12,
          vy: -.08 - Math.random() * .16,
          alpha: .16 + Math.random() * .28,
          phase: Math.random() * Math.PI * 2
        });
      }
    } else {
      particles.forEach(p => { p.x = Math.min(p.x, width); p.y = Math.min(p.y, height); });
    }
  };

  const draw = now => {
    raf = 0;
    if (!visible || document.hidden) return;
    if (now - lastFrame < (coarse ? 50 : 33)) { raf = requestAnimationFrame(draw); return; }
    lastFrame = now;
    ctx.clearRect(0, 0, width, height);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.phase += .012;
      if (p.y < -5) { p.y = height + 4; p.x = Math.random() * width; }
      if (p.x < -5) p.x = width + 5;
      if (p.x > width + 5) p.x = -5;
      const alpha = p.alpha * (.72 + Math.sin(p.phase) * .28);
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(196, 132, 139, ${alpha})`;
      ctx.fill();
    }
    raf = requestAnimationFrame(draw);
  };

  const start = () => { if (!raf && visible && !document.hidden) raf = requestAnimationFrame(draw); };
  const stop = () => { if (raf) cancelAnimationFrame(raf); raf = 0; };

  resize();
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      visible = entries[0].isIntersecting;
      visible ? start() : stop();
    }, { threshold: 0 });
    observer.observe(hero);
  }
  document.addEventListener('visibilitychange', () => document.hidden ? stop() : start());
  window.addEventListener('resize', () => { resize(); }, { passive: true });
  start();
})();