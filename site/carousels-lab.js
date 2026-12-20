(() => {
  'use strict';

  // Theme sync (matches portfolio dark/light preference)
  const themeToggle = document.getElementById('theme-toggle');
  const applyTheme = (theme) => {
    if (theme === 'light') {
      document.documentElement.setAttribute('data-theme', 'light');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    if (themeToggle) {
      themeToggle.setAttribute('aria-pressed', theme === 'light' ? 'true' : 'false');
      const next = theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme';
      themeToggle.setAttribute('aria-label', next);
      themeToggle.setAttribute('title', next);
    }
  };
  applyTheme(localStorage.getItem('fj-theme') === 'light' ? 'light' : 'dark');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      try {
        localStorage.setItem('fj-theme', next);
      } catch {}
      applyTheme(next);
    });
  }

  // Real 1080x1350 (4:5) creative sets from Faheem's portfolio
  const DATASETS = {
    'skill-masters': {
      title: 'Skill Masters',
      subtitle: 'Instagram Carousel · 4:5 · Brand & Content System',
      handle: 'skillmasters.in',
      avatar: 'SM',
      baseLikes: 142,
      caption:
        'A cohesive 5-slide creative sequence engineered for thumb-stopping hooks, crisp hierarchy, and effortless swipe rhythm across Instagram feeds.',
      slides: [
        { src: 'assets/portfolio/graphic/Skill Masters/01.jpg', alt: 'Skill Masters carousel slide 1' },
        { src: 'assets/portfolio/graphic/Skill Masters/02.jpg', alt: 'Skill Masters carousel slide 2' },
        { src: 'assets/portfolio/graphic/Skill Masters/03.jpg', alt: 'Skill Masters carousel slide 3' },
        { src: 'assets/portfolio/graphic/Skill Masters/004+.jpg', alt: 'Skill Masters carousel slide 4' },
        { src: 'assets/portfolio/graphic/Skill Masters/brand new day.png', alt: 'Skill Masters carousel slide 5' }
      ]
    },
    evara: {
      title: 'Evara',
      subtitle: 'Instagram Carousel · 4:5 · Healthcare Brand Series',
      handle: 'evara.care',
      avatar: 'EV',
      baseLikes: 96,
      caption:
        'Structured multi-slide campaign built for clarity and patient trust—balancing warm editorial storytelling with sharp informational typography.',
      slides: [
        { src: 'assets/portfolio/graphic/evara/03.jpg', alt: 'Evara carousel slide 1' },
        { src: 'assets/portfolio/graphic/evara/07.jpg', alt: 'Evara carousel slide 2' },
        { src: 'assets/portfolio/graphic/evara/52368261.jpg', alt: 'Evara carousel slide 3' },
        { src: 'assets/portfolio/graphic/evara/52368262.jpg', alt: 'Evara carousel slide 4' },
        { src: 'assets/portfolio/graphic/evara/52368263.jpg', alt: 'Evara carousel slide 5' },
        { src: 'assets/portfolio/graphic/evara/52368264.jpg', alt: 'Evara carousel slide 6' }
      ]
    }
  };

  let activeKey = 'skill-masters';
  const pad2 = (n) => String(n).padStart(2, '0');

  // Helper: wire mouse drag-to-scroll on horizontal scroll tracks
  function attachDragScroll(track) {
    let isDown = false;
    let startX = 0;
    let startScroll = 0;
    let moved = false;

    track.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      isDown = true;
      moved = false;
      startX = e.clientX;
      startScroll = track.scrollLeft;
      track.classList.add('is-dragging');
    });

    window.addEventListener('pointermove', (e) => {
      if (!isDown) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 4) moved = true;
      track.scrollLeft = startScroll - dx;
    });

    const endDrag = () => {
      if (!isDown) return;
      isDown = false;
      track.classList.remove('is-dragging');
    };
    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', endDrag);

    track.addEventListener('click', (e) => {
      if (moved) {
        e.preventDefault();
        e.stopPropagation();
        moved = false;
      }
    }, true);
  }

  // Helper: build dot buttons
  function renderDots(container, count, activeIndex, onPick) {
    container.innerHTML = '';
    for (let i = 0; i < count; i++) {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'cl-dot' + (i === activeIndex ? ' is-active' : '');
      dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
      dot.addEventListener('click', () => onPick(i));
      container.appendChild(dot);
    }
  }

  function syncDots(container, activeIndex) {
    container.querySelectorAll('.cl-dot').forEach((d, idx) => {
      d.classList.toggle('is-active', idx === activeIndex);
    });
  }

  // --------------------------------------------------------------------------
  // Reusable scroll-snap pager controller (used by Option 01, Option 03, Modal)
  // --------------------------------------------------------------------------
  function createPager({ track, prevBtn, nextBtn, dotsEl, onIndexChange }) {
    let current = 0;
    let total = 0;

    const goTo = (index) => {
      if (!total) return;
      const clamped = Math.max(0, Math.min(total - 1, index));
      current = clamped;
      track.scrollTo({ left: clamped * track.clientWidth, behavior: 'smooth' });
      syncUI();
    };

    const syncUI = () => {
      if (prevBtn) prevBtn.disabled = current <= 0;
      if (nextBtn) nextBtn.disabled = current >= total - 1;
      if (dotsEl) syncDots(dotsEl, current);
      if (onIndexChange) onIndexChange(current, total);
    };

    let scrollTimer = 0;
    track.addEventListener('scroll', () => {
      window.clearTimeout(scrollTimer);
      scrollTimer = window.setTimeout(() => {
        const w = track.clientWidth || 1;
        const idx = Math.round(track.scrollLeft / w);
        if (idx !== current) {
          current = Math.max(0, Math.min(total - 1, idx));
          syncUI();
        }
      }, 60);
    }, { passive: true });

    if (prevBtn) prevBtn.addEventListener('click', () => goTo(current - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => goTo(current + 1));
    attachDragScroll(track);

    return {
      load(slides) {
        total = slides.length;
        current = 0;
        track.innerHTML = '';
        slides.forEach((s) => {
          const item = document.createElement('div');
          item.className = 'cl-slide';
          const img = document.createElement('img');
          img.src = s.src;
          img.alt = s.alt;
          img.draggable = false;
          item.appendChild(img);
          track.appendChild(item);
        });
        track.scrollLeft = 0;
        if (dotsEl) renderDots(dotsEl, total, 0, goTo);
        syncUI();
      },
      goTo,
      refresh() {
        syncUI();
      }
    };
  }

  // Option 01: Interactive Swipe Deck
  const swipeCounter = document.getElementById('swipe-counter');
  const swipePager = createPager({
    track: document.getElementById('swipe-track'),
    prevBtn: document.getElementById('swipe-prev'),
    nextBtn: document.getElementById('swipe-next'),
    dotsEl: document.getElementById('swipe-dots'),
    onIndexChange: (idx, total) => {
      swipeCounter.textContent = `${pad2(idx + 1)} / ${pad2(total)}`;
    }
  });

  // Option 02: Seamless Panoramic Strip
  const stripTrack = document.getElementById('strip-track');
  const stripGapToggle = document.getElementById('strip-gap-toggle');
  const stripReadout = document.getElementById('strip-readout');
  attachDragScroll(stripTrack);

  stripGapToggle.addEventListener('click', () => {
    const isSeamless = stripTrack.classList.toggle('is-seamless');
    stripGapToggle.setAttribute('aria-pressed', isSeamless ? 'true' : 'false');
    stripGapToggle.querySelector('span').textContent = isSeamless ? 'Seamless: On' : 'Seamless: Off';
  });

  stripTrack.addEventListener('scroll', () => {
    const max = Math.max(1, stripTrack.scrollWidth - stripTrack.clientWidth);
    const pct = Math.round((stripTrack.scrollLeft / max) * 100);
    stripReadout.textContent = pct >= 98 ? 'End of sequence' : `Scrolled ${pct}%`;
  }, { passive: true });

  function loadStrip(slides) {
    stripTrack.innerHTML = '';
    slides.forEach((s, i) => {
      const fig = document.createElement('figure');
      fig.className = 'cl-strip__item';
      const img = document.createElement('img');
      img.src = s.src;
      img.alt = s.alt;
      img.draggable = false;
      const cap = document.createElement('figcaption');
      cap.className = 'mono-label cl-strip__cap';
      cap.textContent = `${pad2(i + 1)}`;
      fig.appendChild(img);
      fig.appendChild(cap);
      stripTrack.appendChild(fig);
    });
    stripTrack.scrollLeft = 0;
    stripReadout.textContent = 'Drag or scroll →';
  }

  // Option 03: Instagram Post Frame
  const igAvatar = document.getElementById('ig-avatar');
  const igHandle = document.getElementById('ig-handle');
  const igBadge = document.getElementById('ig-badge');
  const igLikeBtn = document.getElementById('ig-like-btn');
  const igLikesCount = document.getElementById('ig-likes-count');
  const igSaveBtn = document.getElementById('ig-save-btn');
  const igCaptionText = document.getElementById('ig-caption-text');
  const igCaptionToggle = document.getElementById('ig-caption-toggle');

  let igLiked = false;
  let igBaseLikes = 0;

  const igPager = createPager({
    track: document.getElementById('ig-track'),
    prevBtn: document.getElementById('ig-prev'),
    nextBtn: document.getElementById('ig-next'),
    dotsEl: document.getElementById('ig-dots'),
    onIndexChange: (idx, total) => {
      igBadge.textContent = `${idx + 1} / ${total}`;
    }
  });

  const syncIgLikes = () => {
    const val = igBaseLikes + (igLiked ? 1 : 0);
    igLikesCount.textContent = `${val} likes`;
    igLikeBtn.classList.toggle('is-liked', igLiked);
    igLikeBtn.setAttribute('aria-pressed', igLiked ? 'true' : 'false');
  };

  igLikeBtn.addEventListener('click', () => {
    igLiked = !igLiked;
    syncIgLikes();
  });

  igSaveBtn.addEventListener('click', () => {
    const next = !igSaveBtn.classList.contains('is-saved');
    igSaveBtn.classList.toggle('is-saved', next);
    igSaveBtn.setAttribute('aria-pressed', next ? 'true' : 'false');
  });

  igCaptionToggle.addEventListener('click', () => {
    const clamped = igCaptionText.classList.toggle('is-clamped');
    igCaptionToggle.textContent = clamped ? 'More' : 'Less';
  });

  // Option 04: Auto-Stepping Stacked Deck
  const stackDeck = document.getElementById('stack-deck');
  const stackLayers = document.getElementById('stack-layers');
  const stackCounter = document.getElementById('stack-counter');
  const stackStatus = document.getElementById('stack-status');
  const stackProgress = document.getElementById('stack-progress');
  const stackNextBtn = document.getElementById('stack-next');

  let stackSlides = [];
  let stackIndex = 0;
  let stackTimer = null;
  let stackActive = false;
  const STEP_MS = 2100;

  function renderStackLayers() {
    stackLayers.innerHTML = '';
    stackSlides.forEach((s, i) => {
      const card = document.createElement('div');
      card.className = 'cl-stack__card';
      const img = document.createElement('img');
      img.src = s.src;
      img.alt = s.alt;
      img.draggable = false;
      card.appendChild(img);
      stackLayers.appendChild(card);
    });
    updateStackPositions();
  }

  function updateStackPositions() {
    const cards = Array.from(stackLayers.children);
    const total = cards.length;
    cards.forEach((card, i) => {
      const offset = (i - stackIndex + total) % total;
      card.dataset.depth = offset <= 3 ? String(offset) : 'back';
      card.classList.toggle('is-front', offset === 0);
    });
    stackCounter.textContent = `${pad2(stackIndex + 1)} / ${pad2(total)}`;
  }

  function restartProgressAnim() {
    stackProgress.style.transition = 'none';
    stackProgress.style.transform = 'scaleX(0)';
    void stackProgress.offsetWidth;
    if (stackActive) {
      stackProgress.style.transition = `transform ${STEP_MS}ms linear`;
      stackProgress.style.transform = 'scaleX(1)';
    }
  }

  function startStackPlay() {
    if (stackActive) return;
    stackActive = true;
    stackDeck.classList.add('is-active');
    stackStatus.textContent = 'Playing · move away or tap to pause';
    restartProgressAnim();
    stackTimer = window.setInterval(() => {
      stackIndex = (stackIndex + 1) % stackSlides.length;
      updateStackPositions();
      restartProgressAnim();
    }, STEP_MS);
  }

  function stopStackPlay() {
    stackActive = false;
    stackDeck.classList.remove('is-active');
    stackStatus.textContent = 'Hover or tap card to play';
    if (stackTimer) {
      window.clearInterval(stackTimer);
      stackTimer = null;
    }
    stackProgress.style.transition = 'none';
    stackProgress.style.transform = 'scaleX(0)';
  }

  stackDeck.addEventListener('pointerenter', (e) => {
    if (e.pointerType === 'mouse') startStackPlay();
  });
  stackDeck.addEventListener('pointerleave', (e) => {
    if (e.pointerType === 'mouse') stopStackPlay();
  });
  stackDeck.addEventListener('click', (e) => {
    if (e.target === stackNextBtn || stackNextBtn.contains(e.target)) return;
    if (stackActive) stopStackPlay();
    else startStackPlay();
  });
  stackNextBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    stackIndex = (stackIndex + 1) % stackSlides.length;
    updateStackPositions();
    if (stackActive) {
      window.clearInterval(stackTimer);
      restartProgressAnim();
      stackTimer = window.setInterval(() => {
        stackIndex = (stackIndex + 1) % stackSlides.length;
        updateStackPositions();
        restartProgressAnim();
      }, STEP_MS);
    }
  });

  // Option 05: Hybrid Hook + Breakdown View (Modal)
  const hybridCover = document.getElementById('hybrid-cover');
  const hybridTag = document.getElementById('hybrid-tag');
  const hybridOpenCard = document.getElementById('hybrid-open-card');
  const hybridOpenBtn = document.getElementById('hybrid-open-btn');
  const hybridModal = document.getElementById('hybrid-modal');
  const hybridModalBackdrop = document.getElementById('hybrid-modal-backdrop');
  const hybridModalClose = document.getElementById('hybrid-modal-close');
  const hybridModalTitle = document.getElementById('hybrid-modal-title');
  const hybridModalKicker = document.getElementById('hybrid-modal-kicker');
  const hybridModalSwipe = document.getElementById('hybrid-modal-swipe');
  const hybridModalStrip = document.getElementById('hybrid-modal-strip');
  const hybridStripGrid = document.getElementById('hybrid-strip-grid');
  const hybridCounter = document.getElementById('hybrid-counter');
  const modeBtns = Array.from(document.querySelectorAll('.cl-mode-toggle__btn'));

  const modalPager = createPager({
    track: document.getElementById('hybrid-modal-track'),
    prevBtn: document.getElementById('hybrid-prev'),
    nextBtn: document.getElementById('hybrid-next'),
    dotsEl: document.getElementById('hybrid-dots'),
    onIndexChange: (idx, total) => {
      hybridCounter.textContent = `${pad2(idx + 1)} / ${pad2(total)}`;
    }
  });

  function setModalMode(mode) {
    modeBtns.forEach((b) => {
      const on = b.dataset.mode === mode;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    hybridModalSwipe.hidden = mode !== 'swipe';
    hybridModalStrip.hidden = mode !== 'strip';
    if (mode === 'swipe') modalPager.refresh();
  }

  modeBtns.forEach((btn) => {
    btn.addEventListener('click', () => setModalMode(btn.dataset.mode));
  });

  function openHybridModal() {
    setModalMode('swipe');
    hybridModal.hidden = false;
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => modalPager.goTo(0));
  }

  function closeHybridModal() {
    hybridModal.hidden = true;
    document.body.style.overflow = '';
  }

  hybridOpenBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    openHybridModal();
  });
  hybridOpenCard.addEventListener('click', openHybridModal);
  hybridOpenCard.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openHybridModal();
    }
  });
  hybridModalBackdrop.addEventListener('click', closeHybridModal);
  hybridModalClose.addEventListener('click', closeHybridModal);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !hybridModal.hidden) closeHybridModal();
  });

  // Load dataset into all 5 concepts
  function loadDataset(key) {
    const data = DATASETS[key];
    if (!data) return;
    activeKey = key;

    document.querySelectorAll('[data-dataset]').forEach((btn) => {
      const on = btn.dataset.dataset === key;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-selected', on ? 'true' : 'false');
    });

    document.querySelectorAll('[data-bind="title"]').forEach((el) => {
      el.textContent = data.title;
    });
    document.querySelectorAll('[data-bind="subtitle"]').forEach((el) => {
      el.textContent = data.subtitle;
    });

    // 01
    swipePager.load(data.slides);

    // 02
    loadStrip(data.slides);

    // 03
    igAvatar.textContent = data.avatar;
    igHandle.textContent = data.handle;
    igBaseLikes = data.baseLikes;
    igLiked = false;
    syncIgLikes();
    igCaptionText.textContent = data.caption;
    igCaptionText.classList.add('is-clamped');
    igCaptionToggle.textContent = 'More';
    igSaveBtn.classList.remove('is-saved');
    igSaveBtn.setAttribute('aria-pressed', 'false');
    igPager.load(data.slides);

    // 04
    stopStackPlay();
    stackSlides = data.slides;
    stackIndex = 0;
    renderStackLayers();

    // 05
    hybridCover.src = data.slides[0].src;
    hybridCover.alt = data.slides[0].alt;
    hybridTag.textContent = `Carousel · ${data.slides.length} Slides`;
    hybridModalTitle.textContent = data.title;
    hybridModalKicker.textContent = `Carousel · ${data.slides.length} Slides`;
    modalPager.load(data.slides);

    hybridStripGrid.innerHTML = '';
    data.slides.forEach((s, i) => {
      const fig = document.createElement('figure');
      fig.className = 'cl-modal-strip__item';
      const img = document.createElement('img');
      img.src = s.src;
      img.alt = s.alt;
      const cap = document.createElement('figcaption');
      cap.className = 'mono-label';
      cap.textContent = `Slide ${pad2(i + 1)}`;
      fig.appendChild(img);
      fig.appendChild(cap);
      fig.addEventListener('click', () => {
        setModalMode('swipe');
        requestAnimationFrame(() => modalPager.goTo(i));
      });
      hybridStripGrid.appendChild(fig);
    });
  }

  document.querySelectorAll('[data-dataset]').forEach((btn) => {
    btn.addEventListener('click', () => loadDataset(btn.dataset.dataset));
  });

  loadDataset(activeKey);
})();
