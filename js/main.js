(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia('(hover: none)').matches;
  const nav = document.querySelector('.home-nav');
  const menu = document.querySelector('.menu-btn');
  const links = document.querySelector('.nav-links');

  // Mobile navigation: close after choosing a destination.
  if (menu && links) {
    menu.setAttribute('aria-expanded', 'false');
    menu.addEventListener('click', () => {
      const opened = links.classList.toggle('open');
      menu.setAttribute('aria-expanded', String(opened));
      menu.textContent = opened ? '×' : '☰';
    });
    const closeMenu = () => {
      links.classList.remove('open');
      menu.setAttribute('aria-expanded', 'false');
      menu.setAttribute('aria-label', 'Open menu');
      menu.textContent = '☰';
    };
    links.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
    document.addEventListener('click', event => {
      if (!nav?.contains(event.target)) closeMenu();
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') closeMenu();
    });
    menu.addEventListener('click', () => {
      const opened = links.classList.contains('open');
      menu.setAttribute('aria-label', opened ? 'Open menu' : 'Close menu');
    });
  }

  // Slim page progress and glass navigation on scroll.
  const progress = document.createElement('div');
  progress.className = 'sp-scroll-progress';
  document.body.appendChild(progress);
  let ticking = false;
  const updateScroll = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
    nav?.classList.toggle('is-scrolled', window.scrollY > 24);
    ticking = false;
  };
  window.addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(updateScroll); ticking = true; }
  }, { passive: true });
  updateScroll();

  // Lightweight reveal choreography for sections as they enter the viewport.
  const revealItems = document.querySelectorAll('.section-heading, .experience-card, .arch-card, .steps article, .price-card, .closing > *');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal-in');
        revealObserver.unobserve(entry.target);
      }
    }), { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    revealItems.forEach(item => revealObserver.observe(item));
  } else revealItems.forEach(item => item.classList.add('reveal-in'));

  // Ambient glowing particles inside the hero only (keeps the rest of the page light).
  const hero = document.querySelector('.reference-hero');
  if (hero && !reduceMotion) {
    const layer = document.createElement('div');
    layer.className = 'sp-particle-layer';
    layer.setAttribute('aria-hidden', 'true');
    const count = isTouch ? 7 : 17;
    const symbols = ['✧', '·', '♡', '✦'];
    for (let i = 0; i < count; i++) {
      const particle = document.createElement('span');
      particle.className = 'sp-particle';
      particle.textContent = symbols[i % symbols.length];
      particle.style.left = `${4 + Math.random() * 92}%`;
      particle.style.setProperty('--duration', `${8 + Math.random() * 10}s`);
      particle.style.setProperty('--delay', `${-Math.random() * 16}s`);
      particle.style.setProperty('--drift', `${-45 + Math.random() * 90}px`);
      layer.appendChild(particle);
    }
    hero.appendChild(layer);
  }

  // Gentle desktop-only hero depth. No continuous scroll handler or heavy canvas.
  const backdrop = document.querySelector('.hero-backdrop');
  if (hero && backdrop && !isTouch && !reduceMotion) {
    let raf = 0;
    hero.addEventListener('pointermove', event => {
      const rect = hero.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        backdrop.style.transform = `scale(1.045) translate3d(${x * -10}px, ${y * -7}px, 0)`;
      });
    }, { passive: true });
    hero.addEventListener('pointerleave', () => { backdrop.style.transform = 'scale(1.015)'; });
  }

  // Small tactile ripple on buttons.
  document.querySelectorAll('.btn, .nav-cta').forEach(button => {
    button.addEventListener('click', event => {
      if (reduceMotion) return;
      const rect = button.getBoundingClientRect();
      const ripple = document.createElement('span');
      ripple.className = 'btn-ripple';
      const size = Math.max(rect.width, rect.height) * 0.42;
      ripple.style.width = ripple.style.height = `${size}px`;
      ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
      ripple.style.top = `${event.clientY - rect.top - size / 2}px`;
      button.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
    });
  });


  // Featured live templates: horizontal slide track with explicit controls.
  const templateTrack = document.querySelector('.sp-live-template-strip');
  const templatePrev = document.querySelector('.theme-slide-prev');
  const templateNext = document.querySelector('.theme-slide-next');
  const templateStatus = document.querySelector('.theme-slide-status');
  if (templateTrack && templatePrev && templateNext) {
    const cards = [...templateTrack.querySelectorAll('.sp-live-template-card')];
    const updateTemplateControls = () => {
      const max = Math.max(0, templateTrack.scrollWidth - templateTrack.clientWidth);
      const current = Math.min(cards.length, Math.max(1, Math.round(templateTrack.scrollLeft / Math.max(1, cards[0]?.offsetWidth + 22)) + 1));
      templatePrev.disabled = templateTrack.scrollLeft <= 3;
      templateNext.disabled = templateTrack.scrollLeft >= max - 3;
      if (templateStatus) templateStatus.textContent = `${String(current).padStart(2,'0')} / ${String(cards.length).padStart(2,'0')}`;
    };
    const moveTemplateTrack = direction => {
      const card = cards[0];
      if (!card) return;
      const gap = parseFloat(getComputedStyle(templateTrack).gap) || 0;
      templateTrack.scrollBy({ left: direction * (card.getBoundingClientRect().width + gap), behavior: 'smooth' });
    };
    templatePrev.addEventListener('click', () => moveTemplateTrack(-1));
    templateNext.addEventListener('click', () => moveTemplateTrack(1));
    templateTrack.addEventListener('scroll', updateTemplateControls, { passive: true });
    window.addEventListener('resize', updateTemplateControls);
    updateTemplateControls();
  }

  // Delicate cursor sparkles on large screens only.
  if (!isTouch && !reduceMotion && window.innerWidth > 1000) {
    let lastSpark = 0;
    window.addEventListener('pointermove', event => {
      const now = performance.now();
      if (now - lastSpark < 180 || Math.random() > 0.32) return;
      lastSpark = now;
      const spark = document.createElement('span');
      spark.className = 'sp-cursor-spark';
      spark.textContent = Math.random() > 0.5 ? '✧' : '·';
      spark.style.left = `${event.clientX}px`;
      spark.style.top = `${event.clientY}px`;
      document.body.appendChild(spark);
      spark.addEventListener('animationend', () => spark.remove(), { once: true });
    }, { passive: true });
  }

  // Public showcase: render the actual template beyond its opening gate in the miniature preview.
  document.querySelectorAll('.sp-live-template-card iframe').forEach(frame => {
    frame.addEventListener('load', () => {
      try {
        const doc = frame.contentDocument;
        if (!doc) return;
        doc.body.classList.remove('locked');
        const intro = doc.querySelector('#openingScreen,.opening-screen');
        if (intro) intro.style.display = 'none';
        const app = doc.querySelector('#appShell,.app-shell');
        if (app) app.classList.remove('blurred-behind');
      } catch (error) {}
    });
  });


  // V46: category-first template browsing. Homepage shows one featured design per
  // collection; clicking it opens a swipeable slider containing only that category.
  const collectionModal = document.getElementById('spCollectionModal');
  if (collectionModal) {
    const frame = document.getElementById('spCollectionFrame');
    const title = document.getElementById('spCollectionTitle');
    const eyebrow = document.getElementById('spCollectionEyebrow');
    const description = document.getElementById('spCollectionDescription');
    const itemName = document.getElementById('spCollectionTemplateName');
    const itemDescription = document.getElementById('spCollectionTemplateDescription');
    const indexLabel = document.getElementById('spCollectionIndex');
    const choose = document.getElementById('spCollectionChoose');
    const dots = document.getElementById('spCollectionDots');
    const prev = collectionModal.querySelector('.sp-collection-arrow.prev');
    const next = collectionModal.querySelector('.sp-collection-arrow.next');
    const categoryCopy = {
      wishes: { title: 'Wishes & Celebrations', eyebrow: 'LITTLE MOMENTS · WISHES COLLECTION', description: 'Birthdays, anniversaries, apologies and New Year surprises.' },
      proposal: { title: 'Proposal Moments', eyebrow: 'A BIG QUESTION · PROPOSAL COLLECTION', description: 'A beautiful way to ask the question that changes everything.' },
      wedding: { title: 'Wedding Invitations', eyebrow: 'YOUR FOREVER · WEDDING COLLECTION', description: 'Invitations made for the beginning of your forever.' }
    };
    let activeItems = [];
    let activeIndex = 0;
    let touchStartX = 0;
    let previousFocus = null;

    const renderDots = () => {
      dots.innerHTML = '';
      activeItems.forEach((item, index) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.setAttribute('aria-label', `Show ${item.name}`);
        dot.setAttribute('aria-current', String(index === activeIndex));
        dot.addEventListener('click', () => showItem(index));
        dots.appendChild(dot);
      });
    };
    const showItem = index => {
      if (!activeItems.length) return;
      activeIndex = (index + activeItems.length) % activeItems.length;
      const item = activeItems[activeIndex];
      frame.src = `templates/${encodeURIComponent(item.slug)}/index.html`;
      frame.title = `${item.name} complete template preview`;
      itemName.textContent = item.name;
      itemDescription.textContent = item.description || 'A little world made around your story.';
      indexLabel.textContent = `DESIGN ${String(activeIndex + 1).padStart(2, '0')} / ${String(activeItems.length).padStart(2, '0')}`;
      choose.href = `pages/order.html?template=${encodeURIComponent(item.slug)}`;
      dots.querySelectorAll('button').forEach((dot, i) => dot.setAttribute('aria-current', String(i === activeIndex)));
      prev.disabled = activeItems.length < 2;
      next.disabled = activeItems.length < 2;
    };
    const closeModal = () => {
      collectionModal.classList.remove('is-open');
      collectionModal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('sp-modal-open');
      frame.removeAttribute('src');
      previousFocus?.focus?.();
    };
    const openCollection = async category => {
      try {
        const response = await fetch('templates.json', { cache: 'no-store' });
        if (!response.ok) throw new Error('Could not load template catalogue');
        const manifest = await response.json();
        activeItems = (manifest.templates || []).filter(item => item.category === category && item.slug);
        if (!activeItems.length) throw new Error(`No ${category} designs found`);
        activeIndex = 0;
        const copy = categoryCopy[category] || categoryCopy.wishes;
        title.textContent = copy.title;
        eyebrow.textContent = copy.eyebrow;
        description.textContent = copy.description;
        renderDots();
        previousFocus = document.activeElement;
        collectionModal.classList.add('is-open');
        collectionModal.setAttribute('aria-hidden', 'false');
        document.body.classList.add('sp-modal-open');
        showItem(0);
        collectionModal.querySelector('.sp-collection-close')?.focus();
      } catch (error) {
        console.error('Template collection could not open:', error);
      }
    };

    document.querySelectorAll('[data-open-collection]').forEach(button => {
      button.addEventListener('click', () => openCollection(button.dataset.openCollection));
    });
    collectionModal.querySelectorAll('[data-close-collection]').forEach(button => button.addEventListener('click', closeModal));
    prev.addEventListener('click', () => showItem(activeIndex - 1));
    next.addEventListener('click', () => showItem(activeIndex + 1));
    collectionModal.addEventListener('keydown', event => {
      if (event.key === 'Escape') closeModal();
      if (event.key === 'ArrowLeft') showItem(activeIndex - 1);
      if (event.key === 'ArrowRight') showItem(activeIndex + 1);
    });
    const stage = collectionModal.querySelector('.sp-collection-preview');
    stage.addEventListener('touchstart', event => { touchStartX = event.changedTouches[0].clientX; }, { passive: true });
    stage.addEventListener('touchend', event => {
      const delta = event.changedTouches[0].clientX - touchStartX;
      if (Math.abs(delta) > 45) showItem(activeIndex + (delta < 0 ? 1 : -1));
    }, { passive: true });
  }

})();
