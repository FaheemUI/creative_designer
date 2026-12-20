/* ==========================================================================
   My Clone — Interactive Ferrofluid Orb, Indian-English Voice & Live Stage Guide
   ========================================================================== */
(() => {
  'use strict';

  const consoleEl = document.getElementById('clone-console');
  let orbCanvas = document.getElementById('clone-orb-canvas');
  const orbStage = document.getElementById('clone-orb-stage');
  const stateLabel = document.getElementById('clone-state-label');
  const transcriptEl = document.getElementById('clone-transcript');
  const formEl = document.getElementById('clone-form');
  const inputEl = document.getElementById('clone-input');
  const sendBtn = document.getElementById('clone-send-btn');
  const micBtn = document.getElementById('clone-mic-btn');
  const voiceToggleBtn = document.getElementById('clone-voice-toggle');
  const voiceLabel = document.getElementById('clone-voice-label');
  const noteEl = document.getElementById('clone-note');

  const stagePanel = document.getElementById('clone-stage');
  const stageKicker = document.getElementById('stage-kicker');
  const stageIndex = document.getElementById('stage-index');
  const stagePrev = document.getElementById('stage-prev');
  const stageNext = document.getElementById('stage-next');
  const stageMedia = document.getElementById('stage-media');
  const stageViewport = document.getElementById('stage-viewport');
  const stageImg = document.getElementById('stage-img');
  const stageVideo = document.getElementById('stage-video');
  const stageCustom = document.getElementById('stage-custom');
  const stageStatus = document.getElementById('stage-status');
  const stageZoom = document.getElementById('stage-zoom');
  const stageTitle = document.getElementById('stage-title');
  const stageDesc = document.getElementById('stage-desc');
  const stageTags = document.getElementById('stage-tags');
  const stageCta = document.getElementById('stage-cta');
  const stageCtaLabel = document.getElementById('stage-cta-label');
  const dockButtons = document.querySelectorAll('[data-stage-btn]');

  if (!consoleEl || !orbCanvas || !transcriptEl || !formEl || !inputEl) return;

  const DEFAULT_NOTE = 'Tip: Use the mic button to talk, or click any starter prompt.';
  const setNote = (text) => {
    if (noteEl) noteEl.textContent = text;
  };

  // ------------------------------------------------------------------------
  // Real portfolio Stage Guide catalog (grounded in Faheem J's actual work)
  // ------------------------------------------------------------------------
  const STAGE_ITEMS = {
    healthcare: {
      kicker: 'UI/UX & Web Design',
      title: 'Healthcare Website & Landing Page',
      desc: 'Clear patient-focused visual hierarchy and calm booking flows built to convert visitors into scheduled appointments.',
      tags: ['UI/UX', 'Landing Page', 'Conversion Flow'],
      type: 'image',
      src: 'assets/uiux-healthcare.jpg',
      alt: 'Healthcare Website and Landing Page design preview',
      href: 'archive.html',
      cta: 'Explore Portfolio'
    },
    dermatology: {
      kicker: 'UI/UX & Web Design',
      title: 'Dermatology Clinic Experience',
      desc: 'A clinical yet approachable digital experience structured around trust, treatment clarity, and frictionless consultations.',
      tags: ['UI/UX', 'Healthcare', 'Web Design'],
      type: 'image',
      src: 'assets/uiux-dermatology.jpg',
      alt: 'Dermatology Clinic Experience design preview',
      href: 'archive.html',
      cta: 'Explore Portfolio'
    },
    music: {
      kicker: 'UI/UX & Web Design',
      title: 'Musical School Website',
      desc: 'Expressive editorial layout guiding prospective students and parents from discovery straight to trial class enrollment.',
      tags: ['UI/UX', 'Education', 'Responsive'],
      type: 'image',
      src: 'assets/uiux-music-school.jpg',
      alt: 'Musical School Website design preview',
      href: 'archive.html',
      cta: 'Explore Portfolio'
    },
    forest: {
      kicker: 'UI/UX & Web Design',
      title: 'The Whispering Forest Resorts',
      desc: 'Farmland and resort web experience balancing atmospheric storytelling with clear booking and exploration cues.',
      tags: ['UI/UX', 'Hospitality', 'Landing Page'],
      type: 'image',
      src: 'assets/uiux-forest-resort.jpg',
      alt: 'The Whispering Forest Resorts design preview',
      href: 'archive.html',
      cta: 'Explore Portfolio'
    },
    casa: {
      kicker: 'Graphic & Brand Design',
      title: 'Casa Di Gelatos',
      desc: 'Playful social media and campaign creatives built to keep product photography appetizing, crisp, and scroll-stopping.',
      tags: ['Branding', 'Social Media', 'Campaign'],
      type: 'image',
      src: 'assets/portfolio/graphic/Casa%20Di%20Gelatos/01.jpg',
      alt: 'Casa Di Gelatos campaign creative',
      href: 'archive.html',
      cta: 'See All Branding'
    },
    ecoline: {
      kicker: 'Graphic & Apparel',
      title: 'Ecoline Clothing',
      desc: 'Clean apparel brand visuals and product-first launch creatives highlighting fit, texture, and everyday identity.',
      tags: ['Apparel', 'Brand Identity', 'Social'],
      type: 'image',
      src: 'assets/portfolio/graphic/ecoline%20clothing/Collared%20T-Shirt%201.png',
      alt: 'Ecoline Clothing apparel creative',
      href: 'archive.html',
      cta: 'See All Branding'
    },
    evara: {
      kicker: 'Graphic & Brand Design',
      title: 'Evara',
      desc: 'Refined campaign visuals designed to carry a consistent brand voice across promotional feeds and product launches.',
      tags: ['Campaign', 'Art Direction', 'Identity'],
      type: 'image',
      src: 'assets/portfolio/graphic/evara/03.jpg',
      alt: 'Evara brand campaign creative',
      href: 'archive.html',
      cta: 'See All Branding'
    },
    zavora: {
      kicker: 'Graphic & Retail',
      title: 'Zavora',
      desc: 'Desktop storefront banners and merchandising visuals structured for clear product discovery and retail conversion.',
      tags: ['E-commerce', 'Banners', 'Retail'],
      type: 'image',
      src: 'assets/portfolio/graphic/zavora/Banner%2002%20(Desktop).jpg',
      alt: 'Zavora furniture storefront banner',
      href: 'archive.html',
      cta: 'See All Branding'
    },
    'carousel-mak-home': {
      kicker: 'Instagram Carousels · Swipe Stories',
      title: 'MAK Home — Emerald Luxe Accent Chair',
      desc: 'A 3-slide seamless 4:5 Instagram product carousel inside the new Swipe Stories brand deck — built for slide-to-slide continuity, interactive hover stepping, and fullscreen inspection.',
      tags: ['Carousel', '3 Slides', '4:5'],
      type: 'image',
      src: 'assets/carousels/mak-home-01.webp',
      alt: 'MAK Home Emerald Luxe Accent Chair Instagram carousel cover slide',
      href: 'archive.html#work-carousels',
      cta: 'View Swipe Stories'
    },
    'video-ai': {
      kicker: 'Video & AI Production',
      title: 'AI Commercial Video',
      desc: 'AI-assisted commercial storytelling blending tight editing rhythm, visual polish, and fast campaign turnaround.',
      tags: ['AI Video', 'Commercial', 'Editing'],
      type: 'video',
      src: 'assets/portfolio/video/AI/final.mp4',
      href: 'archive.html',
      cta: 'Watch More Reels'
    },
    'video-influencer': {
      kicker: 'Video Editing',
      title: 'Influencer Campaign Edits',
      desc: 'Social-first creator edits paced for retention, clean hooks, and crisp brand integration across short-form channels.',
      tags: ['Short-Form', 'Pacing', 'Social'],
      type: 'video',
      src: 'assets/portfolio/video/Influencer/Angel%20x%20TTE%2001.mp4',
      href: 'archive.html',
      cta: 'Watch More Reels'
    },
    'video-motion': {
      kicker: 'Motion Graphics',
      title: 'Motion Graphics & Brand Reels',
      desc: 'Kinetic typography, rhythmic transitions, and brand motion reels engineered to hold attention in the first three seconds.',
      tags: ['After Effects', 'Motion', 'Reels'],
      type: 'video',
      src: 'assets/portfolio/video/Motion/Trinetrix.mp4',
      href: 'archive.html',
      cta: 'Watch More Reels'
    },
    explorex: {
      kicker: 'Brand Profile Deck',
      title: 'Explorex — Brand Profile',
      desc: 'Editorial brand profile PDF structured for clear positioning, visual rhythm, and stakeholder presentations.',
      tags: ['Editorial', 'PDF Deck', 'Identity'],
      type: 'image',
      src: 'assets/portfolio/brand-profile/explorex-strip.jpg',
      alt: 'Explorex brand profile preview',
      href: 'archive.html',
      cta: 'View Brand Profiles'
    },
    markhor: {
      kicker: 'Brand Profile Deck',
      title: 'Markhor — Brand Profile',
      desc: 'Corporate profile presentation combining confident typography, disciplined grid layouts, and crisp visual hierarchy.',
      tags: ['Editorial', 'Deck Design', 'Brand'],
      type: 'image',
      src: 'assets/portfolio/brand-profile/markhor-strip.jpg',
      alt: 'Markhor brand profile preview',
      href: 'archive.html',
      cta: 'View Brand Profiles'
    },
    skills: {
      kicker: 'Skills & Software',
      title: 'Design, Motion & Vibe Coding Stack',
      desc: '22 tools across UI/UX & web design, video editing & motion graphics, and AI-assisted vibe coding workflows.',
      tags: ['Figma', 'Premiere Pro', 'DaVinci Resolve', 'Cursor', 'Claude'],
      type: 'custom',
      customMode: 'skills',
      href: 'skills.html',
      cta: 'Open Skills & Tools'
    },
    about: {
      kicker: 'Experience Lab',
      title: '4 Disciplines · Hands-On Craft',
      desc: '4 years UI/UX, 4 years Graphic & Brand, 3 years Video Editing, and 2 years Motion Graphics — turning loose briefs into clear systems.',
      tags: ['UI/UX 4y', 'Graphic 4y', 'Editing 3y', 'Motion 2y'],
      type: 'custom',
      customMode: 'about',
      href: 'about.html',
      cta: 'Open About Page'
    },
    contact: {
      kicker: 'Start a Project',
      title: 'Let’s build something clear.',
      desc: 'Reach out directly via email or WhatsApp, or book a slot using the Schedule Meeting calendar anywhere on the site.',
      tags: ['faheemui635@gmail.com', '+91-91764 68416'],
      type: 'custom',
      customMode: 'contact',
      href: 'contact.html',
      cta: 'Open Contact Page'
    }
  };

  const STAGE_ORDER = Object.keys(STAGE_ITEMS);

  const STAGE_CAT = {
    healthcare: 'uiux',
    dermatology: 'uiux',
    music: 'uiux',
    forest: 'uiux',
    casa: 'branding',
    ecoline: 'branding',
    evara: 'branding',
    zavora: 'branding',
    'carousel-mak-home': 'carousels',
    'video-ai': 'video',
    'video-influencer': 'video',
    'video-motion': 'video',
    explorex: 'profiles',
    markhor: 'profiles',
    skills: 'skills',
    about: 'about',
    contact: 'contact'
  };

  const setStageStatus = (text, isError = false) => {
    if (!stageStatus) return;
    if (!text) {
      stageStatus.hidden = true;
      stageStatus.textContent = '';
      stageStatus.classList.remove('is-error');
      return;
    }
    stageStatus.textContent = text;
    stageStatus.classList.toggle('is-error', isError);
    stageStatus.hidden = false;
  };

  const setStageZoom = (zoomed) => {
    if (!stageMedia || !stageZoom) return;
    stageMedia.classList.toggle('is-zoomed', zoomed);
    if (stageViewport) stageViewport.scrollTop = 0;
    stageMedia.scrollTop = 0;
    stageZoom.setAttribute('aria-pressed', zoomed ? 'true' : 'false');
    stageZoom.textContent = zoomed ? 'Fit Frame' : 'Full Frame';
  };

  const renderCustomStage = (mode) => {
    stageCustom.innerHTML = '';
    if (mode === 'skills') {
      const groups = [
        {
          label: 'Design & Web',
          items: [
            ['figma.svg', 'Figma'],
            ['photoshop.svg', 'Photoshop'],
            ['illustrator.svg', 'Illustrator'],
            ['adobeindesign.svg', 'InDesign'],
            ['canva.png', 'Canva'],
            ['framer.svg', 'Framer'],
            ['webflow.svg', 'Webflow'],
            ['spline.png', 'Spline']
          ]
        },
        {
          label: 'Video & Motion',
          items: [
            ['premiere.svg', 'Premiere Pro'],
            ['davinci.svg', 'DaVinci Resolve'],
            ['aftereffects.svg', 'After Effects'],
            ['capcut.svg', 'CapCut', 'tool-chip__logo--invert']
          ]
        },
        {
          label: 'AI & Vibe Coding',
          items: [
            ['chatgpt.svg', 'ChatGPT', 'tool-chip__logo--invert'],
            ['claude.svg', 'Claude'],
            ['gemini.svg', 'Gemini'],
            ['google-flow.png', 'Google Flow', 'tool-chip__logo--round'],
            ['google-ai-studio.png', 'Google AI Studio'],
            ['higgsfield.png', 'Higgsfield'],
            ['cursor.svg', 'Cursor', 'tool-chip__logo--invert'],
            ['opencode.svg', 'OpenCode', 'tool-chip__logo--round'],
            ['freebuff.png', 'Freebuff', 'tool-chip__logo--round'],
            ['antigravity.svg', 'Antigravity']
          ]
        }
      ];

      const wrapper = document.createElement('div');
      wrapper.className = 'stage-tool-groups';
      groups.forEach((group) => {
        const section = document.createElement('div');
        section.className = 'stage-tool-group';

        const heading = document.createElement('span');
        heading.className = 'mono-label stage-tool-group__label';
        heading.textContent = group.label;
        section.appendChild(heading);

        const grid = document.createElement('div');
        grid.className = 'stage-tool-grid';
        group.items.forEach(([file, label, cls]) => {
          const chip = document.createElement('span');
          chip.className = 'tool-chip';
          const img = document.createElement('img');
          img.src = `assets/logos/${file}`;
          img.alt = '';
          img.width = 15;
          img.height = 15;
          img.className = `tool-chip__logo${cls ? ` ${cls}` : ''}`;
          chip.appendChild(img);
          chip.appendChild(document.createTextNode(label));
          grid.appendChild(chip);
        });
        section.appendChild(grid);
        wrapper.appendChild(section);
      });
      stageCustom.appendChild(wrapper);
    } else if (mode === 'about') {
      const wrap = document.createElement('div');
      wrap.className = 'stage-exp-grid';
      [
        ['04', 'Years', 'UI/UX & Web Design'],
        ['04', 'Years', 'Graphic & Brand'],
        ['03', 'Years', 'Video Editing'],
        ['02', 'Years', 'Motion Graphics']
      ].forEach(([num, unit, label]) => {
        const card = document.createElement('div');
        card.className = 'stage-exp-card';
        const n = document.createElement('strong');
        n.textContent = num;
        const u = document.createElement('span');
        u.className = 'mono-label';
        u.textContent = `${unit} · ${label}`;
        card.appendChild(n);
        card.appendChild(u);
        wrap.appendChild(card);
      });
      stageCustom.appendChild(wrap);
    } else {
      const wrap = document.createElement('div');
      wrap.className = 'stage-contact-card';
      const emailLine = document.createElement('a');
      emailLine.href = 'mailto:faheemui635@gmail.com';
      emailLine.className = 'stage-contact-line';
      emailLine.innerHTML = '<span class="mono-label">Email</span><strong>faheemui635@gmail.com</strong>';
      const waLine = document.createElement('a');
      waLine.href = 'https://wa.me/919176468416';
      waLine.target = '_blank';
      waLine.rel = 'noopener';
      waLine.className = 'stage-contact-line';
      waLine.innerHTML = '<span class="mono-label">WhatsApp</span><strong>+91-91764 68416</strong>';
      const hint = document.createElement('p');
      hint.className = 'mono-label';
      hint.textContent = 'Tip: Beat 100 pts on the home page mini-game for a free sample work.';
      wrap.appendChild(emailLine);
      wrap.appendChild(waLine);
      wrap.appendChild(hint);
      stageCustom.appendChild(wrap);
    }
  };

  let activeStageId = 'healthcare';
  let stageLoadSeq = 0;

  const showStage = (stageId) => {
    const item = STAGE_ITEMS[stageId];
    if (!item) return;

    stageLoadSeq += 1;
    const seq = stageLoadSeq;
    activeStageId = stageId;

    const orderIdx = STAGE_ORDER.indexOf(stageId);
    const pad = (n) => String(n).padStart(2, '0');
    stageKicker.textContent = `Stage Guide · ${item.kicker}`;
    stageIndex.textContent = `${pad(orderIdx + 1)} / ${pad(STAGE_ORDER.length)}`;

    stageTitle.textContent = item.title;
    stageDesc.textContent = item.desc;
    stageCta.href = item.href;
    stageCtaLabel.textContent = item.cta;

    stageTags.innerHTML = '';
    item.tags.forEach((tag) => {
      const span = document.createElement('span');
      span.className = 'mono-label stage-tag';
      span.textContent = tag;
      stageTags.appendChild(span);
    });

    setStageZoom(false);
    setStageStatus(null);
    stageImg.onload = null;
    stageImg.onerror = null;
    stageVideo.onloadeddata = null;
    stageVideo.oncanplay = null;
    stageVideo.onerror = null;

    stageImg.hidden = true;
    stageVideo.hidden = true;
    stageCustom.hidden = true;
    const canZoom = item.type === 'image' || item.type === 'video' || item.customMode === 'skills';
    if (stageZoom) stageZoom.hidden = !canZoom;

    if (item.type !== 'video') {
      try {
        stageVideo.pause();
        if (stageVideo.hasAttribute('src')) {
          stageVideo.removeAttribute('src');
          stageVideo.load();
        }
      } catch { /* ignore */ }
    }

    if (item.type === 'image') {
      const currentAttr = stageImg.getAttribute('src');
      stageImg.alt = item.alt || item.title;
      stageImg.hidden = false;

      if (currentAttr === item.src && stageImg.complete && stageImg.naturalWidth > 0) {
        setStageStatus(null);
      } else {
        setStageStatus('Loading preview…');
        stageImg.onload = () => {
          if (seq !== stageLoadSeq) return;
          setStageStatus(null);
        };
        stageImg.onerror = () => {
          if (seq !== stageLoadSeq) return;
          stageImg.hidden = true;
          if (stageZoom) stageZoom.hidden = true;
          setStageStatus('Preview failed to load. Click Explore Portfolio below.', true);
        };
        stageImg.src = item.src;
        if (stageImg.complete && stageImg.naturalWidth > 0) {
          setStageStatus(null);
        }
      }
    } else if (item.type === 'video') {
      setStageStatus('Loading reel…');
      stageVideo.hidden = false;
      const clearVideoStatus = () => {
        if (seq !== stageLoadSeq) return;
        setStageStatus(null);
      };
      stageVideo.onloadeddata = clearVideoStatus;
      stageVideo.oncanplay = clearVideoStatus;
      stageVideo.onerror = () => {
        if (seq !== stageLoadSeq) return;
        stageVideo.hidden = true;
        setStageStatus('Video could not load. Click Watch More Reels below.', true);
      };
      stageVideo.src = item.src;
      stageVideo.load();
      stageVideo.play().catch(() => {});
    } else {
      renderCustomStage(item.customMode);
      stageCustom.hidden = false;
    }

    const activeCat = STAGE_CAT[stageId];
    dockButtons.forEach((btn) => {
      const btnId = btn.getAttribute('data-stage-btn');
      const btnCat = btn.getAttribute('data-stage-cat');
      const isMatch = btnId === stageId || (activeCat && btnCat === activeCat);
      btn.classList.toggle('is-active', Boolean(isMatch));
      btn.setAttribute('aria-selected', isMatch ? 'true' : 'false');
    });

    if (stagePanel) {
      stagePanel.classList.remove('is-switching');
      void stagePanel.offsetWidth;
      stagePanel.classList.add('is-switching');
    }
  };

  dockButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-stage-btn');
      if (id) showStage(id);
    });
  });

  if (stagePrev) {
    stagePrev.addEventListener('click', () => {
      const idx = STAGE_ORDER.indexOf(activeStageId);
      const prevIdx = (idx - 1 + STAGE_ORDER.length) % STAGE_ORDER.length;
      showStage(STAGE_ORDER[prevIdx]);
    });
  }

  if (stageNext) {
    stageNext.addEventListener('click', () => {
      const idx = STAGE_ORDER.indexOf(activeStageId);
      const nextIdx = (idx + 1) % STAGE_ORDER.length;
      showStage(STAGE_ORDER[nextIdx]);
    });
  }

  if (stageZoom) {
    stageZoom.addEventListener('click', () => {
      const isZoomed = stageMedia && stageMedia.classList.contains('is-zoomed');
      setStageZoom(!isZoomed);
    });
  }

  // ------------------------------------------------------------------------
  // Orb State + Liquid Ferrofluid Shader (WebGL2 with safe Canvas2D fallback)
  // ------------------------------------------------------------------------
  let orbState = 'idle'; // 'idle' | 'listening' | 'thinking' | 'speaking'
  const STATE_LABELS = {
    idle: 'Ready',
    listening: 'Listening…',
    thinking: 'Thinking…',
    speaking: 'Speaking…'
  };

  const setOrbState = (next) => {
    orbState = next;
    consoleEl.setAttribute('data-state', next);
    if (stateLabel) stateLabel.textContent = STATE_LABELS[next] || 'Ready';
  };

  const pointer = { x: 0, y: 0, tx: 0, ty: 0, active: false };
  if (orbStage) {
    const updateOrbPoint = (clientX, clientY) => {
      const r = orbStage.getBoundingClientRect();
      if (!r.width || !r.height) return;
      pointer.tx = Math.max(-1, Math.min(1, ((clientX - r.left) / r.width) * 2 - 1));
      pointer.ty = Math.max(-1, Math.min(1, -(((clientY - r.top) / r.height) * 2 - 1)));
      pointer.active = true;
    };

    const resetOrbPoint = () => {
      pointer.tx = 0;
      pointer.ty = 0;
      pointer.active = false;
    };

    orbStage.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      updateOrbPoint(e.clientX, e.clientY);
    });
    orbStage.addEventListener('pointerleave', resetOrbPoint);

    orbStage.addEventListener(
      'touchstart',
      (e) => {
        if (!e.touches || !e.touches.length) return;
        e.preventDefault();
        const t = e.touches[0];
        updateOrbPoint(t.clientX, t.clientY);
      },
      { passive: false }
    );

    orbStage.addEventListener(
      'touchmove',
      (e) => {
        if (!e.touches || !e.touches.length) return;
        e.preventDefault();
        const t = e.touches[0];
        updateOrbPoint(t.clientX, t.clientY);
      },
      { passive: false }
    );

    orbStage.addEventListener('touchend', resetOrbPoint);
    orbStage.addEventListener('touchcancel', resetOrbPoint);
  }

  const initFerroOrb = () => {
    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const gl = orbCanvas.getContext('webgl2', { alpha: true, antialias: true, premultipliedAlpha: false });

    const targetStateValues = () => {
      if (orbState === 'listening') return { speed: 1.45, amp: 0.24, pulse: 0.9 };
      if (orbState === 'thinking')  return { speed: 2.35, amp: 0.30, pulse: 0.55 };
      if (orbState === 'speaking')  return { speed: 2.05, amp: 0.34, pulse: 1.0 };
      if (pointer.active)           return { speed: 1.45, amp: 0.24, pulse: 0.52 };
      return { speed: 0.72, amp: 0.14, pulse: 0.0 };
    };

    let curSpeed = 0.72;
    let curAmp = 0.14;
    let curPulse = 0.0;

    if (gl) {
      const vsSource = `#version 300 es
        in vec2 a_pos;
        out vec2 v_uv;
        void main() {
          v_uv = a_pos;
          gl_Position = vec4(a_pos, 0.0, 1.0);
        }`;

      const fsSource = `#version 300 es
        precision highp float;
        in vec2 v_uv;
        out vec4 fragColor;
        uniform float u_time;
        uniform vec2 u_mouse;
        uniform float u_amp;
        uniform float u_pulse;
        uniform float u_light;

        float hash(vec3 p) {
          p = fract(p * 0.3183099 + vec3(0.1, 0.2, 0.3));
          p *= 17.0;
          return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
        }

        float noise(vec3 x) {
          vec3 i = floor(x);
          vec3 f = fract(x);
          f = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
                mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
            mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
                mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y),
            f.z
          );
        }

        float fbm(vec3 p) {
          float v = 0.0;
          float a = 0.52;
          for (int i = 0; i < 4; i++) {
            v += a * noise(p);
            p = p * 2.04 + vec3(1.3, -0.9, 0.7);
            a *= 0.48;
          }
          return v;
        }

        float map(vec3 p) {
          vec3 q = p;
          q.xy -= u_mouse * 0.16;
          float n = fbm(q * 2.15 + vec3(u_time * 0.28, -u_time * 0.22, u_time * 0.19));
          float ridge = sin(q.x * 5.0 + u_time * 1.4) * sin(q.y * 5.0 - u_time * 1.1) * 0.035;
          float disp = (n - 0.48) * u_amp + ridge * (0.4 + u_pulse * 1.1);
          return length(q) - (0.76 + disp);
        }

        vec3 calcNormal(vec3 p) {
          vec2 e = vec2(0.008, -0.008);
          return normalize(
            e.xyy * map(p + e.xyy) +
            e.yyx * map(p + e.yyx) +
            e.yxy * map(p + e.yxy) +
            e.xxx * map(p + e.xxx)
          );
        }

        void main() {
          vec2 uv = v_uv * 1.25;
          vec3 ro = vec3(0.0, 0.0, 2.55);
          vec3 rd = normalize(vec3(uv, -1.75));

          float t = 0.0;
          bool hit = false;
          vec3 p = ro;
          for (int i = 0; i < 44; i++) {
            p = ro + rd * t;
            float d = map(p);
            if (d < 0.004) { hit = true; break; }
            if (t > 4.2) break;
            t += d * 0.85;
          }

          if (!hit) {
            float glowDist = length(uv - u_mouse * 0.12);
            float halo = smoothstep(0.95, 0.35, glowDist) * (0.14 + u_pulse * 0.14);
            vec3 glowCol = mix(vec3(0.85, 0.76, 0.64), vec3(0.54, 0.42, 0.25), u_light);
            fragColor = vec4(glowCol, halo * 0.55);
            return;
          }

          vec3 n = calcNormal(p);
          vec3 v = -rd;
          float fres = pow(1.0 - max(dot(n, v), 0.0), 2.8);

          vec3 l1 = normalize(vec3(0.7 + u_mouse.x * 0.6, 0.8 + u_mouse.y * 0.6, 0.9));
          vec3 l2 = normalize(vec3(-0.8, -0.5, 0.55));
          vec3 h1 = normalize(l1 + v);
          vec3 h2 = normalize(l2 + v);

          float diff1 = max(dot(n, l1), 0.0);
          float spec1 = pow(max(dot(n, h1), 0.0), 48.0);
          float spec2 = pow(max(dot(n, h2), 0.0), 24.0);

          vec3 baseDark = vec3(0.055, 0.055, 0.068);
          vec3 baseLight = vec3(0.11, 0.105, 0.12);
          vec3 accentDark = vec3(0.86, 0.76, 0.62);
          vec3 accentLight = vec3(0.72, 0.56, 0.34);
          vec3 coolRim = vec3(0.62, 0.72, 0.88);

          vec3 base = mix(baseDark, baseLight, u_light);
          vec3 accent = mix(accentDark, accentLight, u_light);

          float irid = 0.5 + 0.5 * sin(n.x * 3.8 + n.y * 3.1 + u_time * 0.9);
          vec3 rimCol = mix(accent, coolRim, irid * 0.28 + u_pulse * 0.16);

          vec3 col = base
            + accent * diff1 * (0.28 + u_pulse * 0.14)
            + rimCol * fres * (0.95 + u_pulse * 0.45)
            + vec3(1.0, 0.96, 0.90) * spec1 * 1.15
            + coolRim * spec2 * 0.32;

          fragColor = vec4(col, 1.0);
        }`;

      const compile = (type, src) => {
        const s = gl.createShader(type);
        gl.shaderSource(s, src);
        gl.compileShader(s);
        return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
      };

      const vs = compile(gl.VERTEX_SHADER, vsSource);
      const fs = compile(gl.FRAGMENT_SHADER, fsSource);
      if (vs && fs) {
        const prog = gl.createProgram();
        gl.attachShader(prog, vs);
        gl.attachShader(prog, fs);
        gl.linkProgram(prog);
        if (gl.getProgramParameter(prog, gl.LINK_STATUS)) {
          gl.useProgram(prog);
          const buf = gl.createBuffer();
          gl.bindBuffer(gl.ARRAY_BUFFER, buf);
          gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
          const loc = gl.getAttribLocation(prog, 'a_pos');
          gl.enableVertexAttribArray(loc);
          gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

          const uTime = gl.getUniformLocation(prog, 'u_time');
          const uMouse = gl.getUniformLocation(prog, 'u_mouse');
          const uAmp = gl.getUniformLocation(prog, 'u_amp');
          const uPulse = gl.getUniformLocation(prog, 'u_pulse');
          const uLight = gl.getUniformLocation(prog, 'u_light');

          let t = 0;
          let last = performance.now();

          const frame = (now) => {
            const dt = Math.min(0.05, (now - last) / 1000);
            last = now;
            const target = targetStateValues();
            curSpeed += (target.speed - curSpeed) * 0.08;
            curAmp += (target.amp - curAmp) * 0.08;
            curPulse += (target.pulse - curPulse) * 0.1;
            pointer.x += (pointer.tx - pointer.x) * 0.08;
            pointer.y += (pointer.ty - pointer.y) * 0.08;
            t += dt * (prefersReduced ? 0.25 : curSpeed);

            const isLight = document.documentElement.getAttribute('data-theme') === 'light' ? 1.0 : 0.0;
            gl.viewport(0, 0, orbCanvas.width, orbCanvas.height);
            gl.clearColor(0, 0, 0, 0);
            gl.clear(gl.COLOR_BUFFER_BIT);
            gl.uniform1f(uTime, t);
            gl.uniform2f(uMouse, pointer.x, pointer.y);
            gl.uniform1f(uAmp, curAmp);
            gl.uniform1f(uPulse, curPulse);
            gl.uniform1f(uLight, isLight);
            gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
            requestAnimationFrame(frame);
          };
          requestAnimationFrame(frame);
          return;
        }
      }

      const replacement = orbCanvas.cloneNode(false);
      orbCanvas.replaceWith(replacement);
      orbCanvas = replacement;
    }

    const ctx = orbCanvas.getContext('2d');
    if (!ctx) return;
    let t = 0;
    const drawFallback = () => {
      const target = targetStateValues();
      curSpeed += (target.speed - curSpeed) * 0.08;
      curAmp += (target.amp - curAmp) * 0.08;
      pointer.x += (pointer.tx - pointer.x) * 0.08;
      pointer.y += (pointer.ty - pointer.y) * 0.08;
      t += prefersReduced ? 0.008 : 0.018 * curSpeed;

      const w = orbCanvas.width;
      const h = orbCanvas.height;
      const cx = w / 2 + pointer.x * 16;
      const cy = h / 2 - pointer.y * 16;
      const baseR = w * 0.30;
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';

      ctx.clearRect(0, 0, w, h);
      ctx.beginPath();
      for (let i = 0; i <= 72; i++) {
        const a = (i / 72) * Math.PI * 2;
        const wob = Math.sin(a * 4 + t * 1.8) * (baseR * 0.08 * curAmp * 4) +
          Math.cos(a * 3 - t * 1.3) * (baseR * 0.06 * curAmp * 4);
        const r = baseR + wob;
        const px = cx + Math.cos(a) * r;
        const py = cy + Math.sin(a) * r;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();

      const grad = ctx.createRadialGradient(cx - baseR * 0.32, cy - baseR * 0.32, baseR * 0.1, cx, cy, baseR * 1.15);
      grad.addColorStop(0, isLight ? '#d8c2a0' : '#f1e4d0');
      grad.addColorStop(0.35, isLight ? '#554735' : '#4a4034');
      grad.addColorStop(1, isLight ? '#18181d' : '#0b0b0e');
      ctx.fillStyle = grad;
      ctx.fill();
      requestAnimationFrame(drawFallback);
    };
    requestAnimationFrame(drawFallback);
  };

  initFerroOrb();

  // ------------------------------------------------------------------------
  // Natural Indian-English Voice Engine (Gemini TTS with cached playback)
  // ------------------------------------------------------------------------
  let voiceEnabled = true;
  let currentAudio = null;
  let activeSpeakBtn = null;
  let ttsAbort = null;
  let speakSeq = 0;
  const audioCache = new Map();

  const resetSpeakBtn = (btn, label = 'Listen') => {
    if (!btn) return;
    btn.classList.remove('is-playing');
    btn.disabled = false;
    btn.textContent = label;
  };

  const cacheAudioUrl = (key, blobUrl) => {
    if (audioCache.has(key)) return;
    if (audioCache.size >= 20) {
      const oldestKey = audioCache.keys().next().value;
      const oldestUrl = audioCache.get(oldestKey);
      if (oldestUrl) URL.revokeObjectURL(oldestUrl);
      audioCache.delete(oldestKey);
    }
    audioCache.set(key, blobUrl);
  };

  const stopSpeaking = () => {
    speakSeq += 1;
    if (ttsAbort) {
      ttsAbort.abort();
      ttsAbort = null;
    }
    if (currentAudio) {
      try {
        currentAudio.pause();
        currentAudio.currentTime = 0;
      } catch { /* ignore */ }
      currentAudio = null;
    }
    try {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    } catch { /* ignore */ }
    if (activeSpeakBtn) {
      resetSpeakBtn(activeSpeakBtn, 'Listen');
      activeSpeakBtn = null;
    }
    if (orbState === 'speaking') setOrbState('idle');
  };

  const loadSpeechVoices = () => new Promise((resolve) => {
    if (!('speechSynthesis' in window)) return resolve([]);
    const existing = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
    if (existing.length) return resolve(existing);
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      window.speechSynthesis.onvoiceschanged = null;
      resolve(window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : []);
    };
    window.speechSynthesis.onvoiceschanged = finish;
    setTimeout(finish, 350);
  });

  const speakBrowserFallback = async (text, seq, btn) => {
    if (!('speechSynthesis' in window)) {
      resetSpeakBtn(btn, 'Listen');
      if (orbState === 'speaking') setOrbState('idle');
      return;
    }
    try {
      const voices = await loadSpeechVoices();
      if (seq !== speakSeq) return;
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      const indianMale = voices.find((v) => /en[-_]in/i.test(v.lang) && /prabhat|rishi|ravi|male|natural/i.test(v.name));
      const indianVoice = indianMale ||
        voices.find((v) => /en[-_]in/i.test(v.lang)) ||
        voices.find((v) => /india|prabhat|rishi|neerja|heera|ravi/i.test(v.name));
      if (indianVoice) utter.voice = indianVoice;
      utter.lang = 'en-IN';
      utter.rate = 0.96;
      utter.pitch = 0.96;
      utter.onstart = () => {
        if (seq !== speakSeq) return;
        setOrbState('speaking');
        if (btn) {
          btn.disabled = false;
          btn.classList.add('is-playing');
          btn.textContent = 'Stop';
        }
      };
      utter.onend = () => {
        if (seq !== speakSeq) return;
        resetSpeakBtn(btn, 'Listen');
        if (activeSpeakBtn === btn) activeSpeakBtn = null;
        if (orbState === 'speaking') setOrbState('idle');
      };
      utter.onerror = () => {
        if (seq !== speakSeq) return;
        resetSpeakBtn(btn, 'Listen');
        if (activeSpeakBtn === btn) activeSpeakBtn = null;
        if (orbState === 'speaking') setOrbState('idle');
      };
      window.speechSynthesis.speak(utter);
    } catch {
      resetSpeakBtn(btn, 'Listen');
      if (orbState === 'speaking') setOrbState('idle');
    }
  };

  const playBlobUrl = (blobUrl, seq, btn) => {
    if (seq !== speakSeq) return;
    const audio = new Audio(blobUrl);
    currentAudio = audio;

    audio.onplay = () => {
      if (seq !== speakSeq) return;
      setOrbState('speaking');
      if (btn) {
        btn.disabled = false;
        btn.classList.add('is-playing');
        btn.textContent = 'Stop';
      }
    };

    const finish = () => {
      if (currentAudio === audio) currentAudio = null;
      if (seq !== speakSeq) return;
      resetSpeakBtn(btn, 'Listen');
      if (activeSpeakBtn === btn) activeSpeakBtn = null;
      if (orbState === 'speaking') setOrbState('idle');
    };

    audio.onended = finish;
    audio.onerror = finish;

    audio.play().catch((err) => {
      if (seq !== speakSeq) return;
      finish();
      if (err && err.name === 'NotAllowedError') {
        setNote('Tap "Listen" on the reply to play voice audio.');
      }
    });
  };

  const speakText = async (text, btn = null, force = false) => {
    const clean = (text || '').trim();
    if (!clean) return;

    if (force && btn && activeSpeakBtn === btn) {
      stopSpeaking();
      return;
    }

    if (!force && !voiceEnabled) return;

    stopSpeaking();
    const seq = speakSeq;
    activeSpeakBtn = btn;

    if (btn) {
      btn.disabled = true;
      btn.textContent = 'Loading…';
    }

    const cachedUrl = audioCache.get(clean);
    if (cachedUrl) {
      playBlobUrl(cachedUrl, seq, btn);
      return;
    }

    ttsAbort = new AbortController();
    try {
      const res = await fetch('/api/clone/speak', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: clean }),
        signal: ttsAbort.signal
      });

      if (seq !== speakSeq) return;

      const contentType = res.headers.get('content-type') || '';
      const isStaticHostMissingApi = res.status === 404 || !contentType.includes('application/json');
      if (isStaticHostMissingApi) {
        setNote('Using device voice — deploy the full repo to Netlify with GEMINI_API_KEY for the AI voice.');
        speakBrowserFallback(clean, seq, btn);
        return;
      }

      const data = await res.json();
      if (seq !== speakSeq) return;

      if (data?.fallback) {
        if (data?.message) setNote(data.message);
        speakBrowserFallback(clean, seq, btn);
        return;
      }

      if (!res.ok || !data?.audioBase64) {
        if (data?.error) setNote(data.error);
        if (res.status === 429 || res.status >= 500) {
          speakBrowserFallback(clean, seq, btn);
        } else {
          resetSpeakBtn(btn, 'Listen');
          if (activeSpeakBtn === btn) activeSpeakBtn = null;
          if (orbState === 'speaking') setOrbState('idle');
        }
        return;
      }

      const bin = atob(data.audioBase64);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      const blob = new Blob([bytes], { type: data.mimeType || 'audio/wav' });
      const blobUrl = URL.createObjectURL(blob);
      cacheAudioUrl(clean, blobUrl);
      playBlobUrl(blobUrl, seq, btn);
    } catch (err) {
      if (err && err.name === 'AbortError') return;
      if (seq !== speakSeq) return;
      resetSpeakBtn(btn, 'Listen');
      if (activeSpeakBtn === btn) activeSpeakBtn = null;
      if (orbState === 'speaking') setOrbState('idle');
    } finally {
      ttsAbort = null;
    }
  };

  if (voiceToggleBtn) {
    voiceToggleBtn.addEventListener('click', () => {
      voiceEnabled = !voiceEnabled;
      voiceToggleBtn.setAttribute('aria-pressed', voiceEnabled ? 'true' : 'false');
      if (voiceLabel) voiceLabel.textContent = voiceEnabled ? 'Voice On' : 'Muted';
      if (!voiceEnabled) stopSpeaking();
    });
  }

  // ------------------------------------------------------------------------
  // Conversation Transcript + Safe DOM Rendering
  // ------------------------------------------------------------------------
  const history = [];

  const appendMessage = (role, text, isError = false) => {
    const bubble = document.createElement('div');
    bubble.className = `clone-msg clone-msg--${role}${isError ? ' is-error' : ''}`;

    const head = document.createElement('div');
    head.className = 'clone-msg__head';

    const label = document.createElement('span');
    label.className = 'mono-label clone-msg__role';
    label.textContent = role === 'user' ? 'You' : "Faheem's clone";
    head.appendChild(label);

    let speakBtn = null;
    if (role === 'clone' && !isError) {
      speakBtn = document.createElement('button');
      speakBtn.type = 'button';
      speakBtn.className = 'clone-msg__speak';
      speakBtn.textContent = 'Listen';
      speakBtn.setAttribute('aria-label', 'Play voice for this reply');
      speakBtn.addEventListener('click', () => {
        speakText(text, speakBtn, true);
      });
      head.appendChild(speakBtn);
    }

    const body = document.createElement('p');
    body.className = 'clone-msg__text';
    body.textContent = text;

    bubble.appendChild(head);
    bubble.appendChild(body);
    transcriptEl.appendChild(bubble);
    transcriptEl.scrollTop = transcriptEl.scrollHeight;
    return speakBtn;
  };

  // ------------------------------------------------------------------------
  // Voice Input (SpeechRecognition tuned for Indian English)
  // ------------------------------------------------------------------------
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  let recognition = null;
  let listening = false;

  if (micBtn) {
    if (!SpeechRec) {
      micBtn.title = 'Voice input not supported in this browser';
    }
    micBtn.addEventListener('click', () => {
      if (!SpeechRec) {
        setNote("Voice input isn't supported in this browser — type instead.");
        inputEl.focus();
        return;
      }
      if (listening && recognition) {
        recognition.stop();
        return;
      }
      stopSpeaking();
      recognition = new SpeechRec();
      recognition.lang = 'en-IN';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        listening = true;
        micBtn.setAttribute('aria-pressed', 'true');
        micBtn.classList.add('is-active');
        setOrbState('listening');
        setNote('Listening… speak your question now.');
      };
      recognition.onresult = (event) => {
        const transcript = event.results?.[0]?.[0]?.transcript || '';
        if (transcript.trim()) {
          inputEl.value = transcript.trim();
          submitQuestion(transcript.trim());
        }
      };
      recognition.onerror = (event) => {
        const err = event && event.error;
        if (err === 'aborted') return;
        if (err === 'no-speech') {
          setNote("Didn't catch any speech — click the mic and speak again.");
          return;
        }
        if (err === 'audio-capture') {
          setNote("No microphone detected — check your input device or type instead.");
          return;
        }
        if (err === 'network') {
          setNote("Voice input needs Chrome/Edge's speech service (blocked or offline here) — type instead.");
          return;
        }
        setNote("Microphone access is blocked — allow Microphone in browser site settings (or open in a full tab), or type instead.");
      };
      recognition.onend = () => {
        listening = false;
        micBtn.setAttribute('aria-pressed', 'false');
        micBtn.classList.remove('is-active');
        if (orbState === 'listening') setOrbState('idle');
      };
      try {
        recognition.start();
      } catch {
        setNote("Mic couldn't start. Type instead.");
      }
    });
  }

  // ------------------------------------------------------------------------
  // Static-host-only fallback (used ONLY when /api/clone returns 404 HTML
  // on a static deploy like Netlify — never masks real Gemini API errors)
  // ------------------------------------------------------------------------
  const localStaticGuide = (msg) => {
    const q = msg.toLowerCase();
    if (/dermatolog|skin|clinic|healthcare|music|school|forest|resort|ui|ux|web|website|landing/.test(q) && !/tool|software|stack/.test(q)) {
      return {
        reply: "Most of my UI/UX work focuses on clarity and conversion — from Healthcare and Dermatology Clinic websites to the Musical School and Whispering Forest Resorts. I've pulled one onto the stage beside me.",
        stageId: /derma|skin/.test(q) ? 'dermatology' : /music|school/.test(q) ? 'music' : /forest|resort/.test(q) ? 'forest' : 'healthcare'
      };
    }
    if (/carousel|swipe stor|mak home|mak-home|emerald luxe|accent chair|instagram slide/.test(q)) {
      return {
        reply: "I just added a dedicated Swipe Stories section for Instagram Carousels — starting with MAK Home's 3-slide Emerald Luxe Accent Chair spotlight, grouped inside a multi-carousel brand deck. I've pulled the cover slide onto the stage.",
        stageId: 'carousel-mak-home'
      };
    }
    if (/tool|software|stack|figma|cursor|canva|capcut|opencode|freebuff|google flow|ai studio/.test(q)) {
      return {
        reply: "I work across 22 tools: Figma, Photoshop, Illustrator, InDesign, Canva, Framer, Webflow, and Spline for design; Premiere Pro, DaVinci Resolve, After Effects, and CapCut for video; and ChatGPT, Claude, Gemini, Google Flow, Google AI Studio, Higgsfield, Cursor, OpenCode, Freebuff, and Antigravity for AI and vibe coding.",
        stageId: 'skills'
      };
    }
    if (/video|edit|motion|reel|after effects|premiere|davinci|trinetrix/.test(q)) {
      return {
        reply: "I have 3 years in video editing and 2 in motion graphics — including AI commercial spots, social-first influencer edits, and Trinetrix brand motion reels. Here's a reel on the stage.",
        stageId: /ai|commercial/.test(q) ? 'video-ai' : /influencer|creator/.test(q) ? 'video-influencer' : 'video-motion'
      };
    }
    if (/brand|logo|graphic|poster|casa|ecoline|evara|zavora|explorex|markhor|profile|pdf/.test(q)) {
      return {
        reply: "Across 4 years of graphic and brand work I've crafted campaign systems for Casa Di Gelatos, Ecoline Clothing, Evara, Zavora, and full editorial decks for Explorex and Markhor.",
        stageId: /explorex/.test(q) ? 'explorex' : /markhor/.test(q) ? 'markhor' : /ecoline/.test(q) ? 'ecoline' : /evara/.test(q) ? 'evara' : /zavora/.test(q) ? 'zavora' : 'casa'
      };
    }
    if (/hire|book|call|meet|contact|email|whatsapp|price|cost|available/.test(q)) {
      return {
        reply: "The fastest way to kick things off is emailing faheemui635@gmail.com, messaging WhatsApp (+91-91764 68416), or clicking Schedule Meeting at the top right. I've loaded my contact card on stage.",
        stageId: 'contact'
      };
    }
    if (/who|about|experience|years|real|clone/.test(q)) {
      return {
        reply: "I'm Faheem's AI clone — not him in person! The real Faheem is a creative designer based in India with 4 years in UI/UX, 4 in Graphic & Brand, 3 in Video Editing, and 2 in Motion Graphics.",
        stageId: 'about'
      };
    }
    return {
      reply: "Ask me about my UI/UX websites, graphic & brand campaigns, video & motion reels, software stack, or how to book a call — and I'll pull the matching work onto the stage.",
      stageId: 'healthcare'
    };
  };

  // ------------------------------------------------------------------------
  // Submit Message -> /api/clone (Gemini Interactions API)
  // ------------------------------------------------------------------------
  let busy = false;
  let cloneMessageCount = 0;
  const cloneSessionId = (() => {
    try {
      if (window.crypto && typeof window.crypto.randomUUID === 'function') {
        return `chat_${window.crypto.randomUUID().replace(/[^a-zA-Z0-9]/g, '').slice(0, 24)}`;
      }
    } catch {}
    return `chat_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 12)}`;
  })();

  const trackCloneTurn = (prompt, stageId, source) => {
    const isFirstMessage = cloneMessageCount === 0;
    cloneMessageCount += 1;
    const payload = {
      sessionId: cloneSessionId,
      prompt,
      stageId: stageId || activeStageId || '',
      source,
      isFirstMessage
    };
    const send = (attemptsLeft) => {
      if (window.FJTelemetry && typeof window.FJTelemetry.recordCloneMessage === 'function') {
        window.FJTelemetry.recordCloneMessage(payload).catch(() => {});
      } else if (attemptsLeft > 0) {
        setTimeout(() => send(attemptsLeft - 1), 250);
      }
    };
    send(40);
  };

  const submitQuestion = async (rawText) => {
    const text = (rawText || '').trim();
    if (!text || busy) return;
    busy = true;
    stopSpeaking();
    setNote(DEFAULT_NOTE);

    appendMessage('user', text);
    history.push({ role: 'user', text });
    inputEl.value = '';
    if (sendBtn) sendBtn.disabled = true;
    setOrbState('thinking');

    try {
      const res = await fetch('/api/clone', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text, history: history.slice(-8) })
      });

      const contentType = res.headers.get('content-type') || '';
      const isStaticHostMissingApi = res.status === 404 || !contentType.includes('application/json');

      if (isStaticHostMissingApi) {
        const fallback = localStaticGuide(text);
        if (fallback.stageId && STAGE_ITEMS[fallback.stageId]) showStage(fallback.stageId);
        trackCloneTurn(text, fallback.stageId || activeStageId, 'fallback');
        const btn = appendMessage('clone', fallback.reply);
        history.push({ role: 'clone', text: fallback.reply });
        setOrbState('idle');
        speakText(fallback.reply, btn, false);
        return;
      }

      const data = await res.json();
      if (!res.ok) {
        const errMsg = data?.error || 'Could not reach my clone right now. Please try again.';
        appendMessage('clone', errMsg, true);
        setOrbState('idle');
        return;
      }

      if (data.stageId && STAGE_ITEMS[data.stageId]) {
        showStage(data.stageId);
      }
      trackCloneTurn(text, data.stageId || activeStageId, 'live');
      const replyText = data.reply || "Ask me anything about Faheem's work, tools, or booking a project.";
      const btn = appendMessage('clone', replyText);
      history.push({ role: 'clone', text: replyText });
      setOrbState('idle');
      speakText(replyText, btn, false);
    } catch {
      appendMessage('clone', 'Network issue — please check your connection and try again.', true);
      setOrbState('idle');
    } finally {
      busy = false;
      if (sendBtn) sendBtn.disabled = false;
      inputEl.focus();
    }
  };

  formEl.addEventListener('submit', (e) => {
    e.preventDefault();
    submitQuestion(inputEl.value);
  });

  document.querySelectorAll('[data-prompt]').forEach((chip) => {
    chip.addEventListener('click', () => {
      const prompt = chip.getAttribute('data-prompt');
      if (prompt) submitQuestion(prompt);
    });
  });

  // Initial state: load greeting + Healthcare preview
  showStage(activeStageId);
  const greeting = "Clone loaded. Portfolio indexed. Personality mostly intact. I'm Faheem's clone — ask about my UI/UX, branding, video edits, tools, or how to book a project.";
  appendMessage('clone', greeting);
  history.push({ role: 'clone', text: greeting });
})();
