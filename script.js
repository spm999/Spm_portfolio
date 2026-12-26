/* ==========================================================================
   Surya Prakash Maurya — Portfolio Interactions & Procedural Canvas Lab
   Zero external dependencies · Optimized for free static hosting
   ========================================================================== */

(() => {
  'use strict';

  /* --------------------------------------------------------------------------
     1. Project Case Study Data (Customize titles, links, and details here!)
     -------------------------------------------------------------------------- */
  const PROJECTS = [
    {
      id: 'solstice',
      category: 'Games Development',
      year: '2026',
      title: 'Solstice: Ash & Echo',
      subtitle:
        'An atmospheric 3D action-exploration prototype focused on monumental volcanic architecture, dramatic volumetric twilight lighting, and tactile player movement.',
      image: 'assets/game-dev.jpg',
      imageAlt: 'Basalt canyon ruins bathed in amber volumetric sunlight',
      specs: [
        { label: 'Role', value: 'Gameplay & Technical Art' },
        { label: 'Engine', value: 'Unreal Engine 5 / C++' },
        { label: 'Target', value: '60 FPS Real-Time' },
        { label: 'Status', value: 'Vertical Slice Concept' },
      ],
      challenge:
        'Balancing massive architectural sightlines and dense volumetric fog with strict frame-time budgets required careful lighting instancing, scalable shader LODs, and tightly tuned traversal responsiveness.',
      highlights: [
        'Modular basalt ruin construction kit built for rapid atmospheric level iteration.',
        'Custom HLSL fog-scattering and wet-surface specular response driven by solar angle.',
        'Decoupled C++ character state machine supporting ledge climbing, camera framing, and audio cues.',
        'GPU profiling pass trimming draw calls and shadow cascades to sustain smooth 60 FPS playback.',
      ],
    },
    {
      id: 'aether',
      category: 'Web + AI Engineering',
      year: '2026',
      title: 'Aether Workbench',
      subtitle:
        'A calm, multi-model AI research workspace uniting streaming reasoning, grounded document retrieval, and structured tool execution inside an editorial web interface.',
      image: 'assets/web-ai.jpg',
      imageAlt: 'Minimalist matte black aluminum display showing warm amber harmonic waves',
      specs: [
        { label: 'Role', value: 'Full-Stack & AI Systems' },
        { label: 'Stack', value: 'Next.js · TS · Python' },
        { label: 'Focus', value: 'RAG & Agentic UX' },
        { label: 'Status', value: 'Architecture Showcase' },
      ],
      challenge:
        'Most AI interfaces feel noisy and brittle when handling long multi-step research. Aether explores a distraction-free streaming layout where model citations, tool traces, and human notes stay inspectable.',
      highlights: [
        'Hybrid lexical + semantic retrieval pipeline returning verifiable inline source spans.',
        'Model-agnostic orchestration router switching seamlessly between fast draft and deep reasoning models.',
        'Token-streaming UI architecture built for zero layout shift and instant keyboard navigation.',
        'Deterministic JSON schema validation for structured tool calls and automated evaluation runs.',
      ],
    },
    {
      id: 'kinetix',
      category: 'Apps & Emerging Tech',
      year: '2025',
      title: 'Kinetix Spatial Companion',
      subtitle:
        'A cross-platform mobile companion pairing private on-device vision inference with offline-first state synchronization and crisp 120Hz motion choreography.',
      image: 'assets/app-tech.jpg',
      imageAlt: 'Matte black titanium smartphone beside smoked-glass spatial optical prism',
      specs: [
        { label: 'Role', value: 'Mobile & Edge ML' },
        { label: 'Stack', value: 'Flutter · ONNX · AR' },
        { label: 'Platform', value: 'iOS & Android' },
        { label: 'Status', value: 'Prototype Study' },
      ],
      challenge:
        'Running responsive computer-vision feedback on handheld devices without draining battery or depending on cloud round-trips demanded quantized edge inference and resilient local state management.',
      highlights: [
        'Quantized ONNX runtime pipeline executing real-time frame analysis directly on device.',
        'Local-first CRDT-inspired sync queue guaranteeing instant startup even offline.',
        'Custom spring-physics gesture transitions tuned for 120Hz OLED displays.',
        'Spatial anchor bridge prepared for future headset and wearable optical companions.',
      ],
    },
    {
      id: 'helios',
      category: 'Emerging Tech · Shaders',
      year: '2025',
      title: 'Helios Light Engine',
      subtitle:
        'An interactive WebGPU and optical caustic lab exploring procedural interference curves, ray-marched light volumes, and expressive real-time visuals on the open web.',
      image: 'assets/spatial-lab.jpg',
      imageAlt: 'Sculptural golden amber light caustics reflected on dark concrete and water',
      specs: [
        { label: 'Role', value: 'Creative Engineering' },
        { label: 'Stack', value: 'WebGPU · WGSL · TS' },
        { label: 'Render', value: 'Real-Time Compute' },
        { label: 'Status', value: 'Open Research Lab' },
      ],
      challenge:
        'Bringing gallery-grade light caustics to standard browsers without heavy asset downloads means synthesizing geometry, reflections, and harmonic curves mathematically on the GPU.',
      highlights: [
        'Zero-texture procedural interference shaders producing crisp refractive amber caustics.',
        'Adaptive DPR scaling that preserves silky smoothness across laptops and mobile GPUs.',
        'Interactive uniform controller enabling live tweaking of wave frequency and damping.',
        'Graceful fallback renderer ensuring universal accessibility across older WebGL contexts.',
      ],
    },
  ];

  /* --------------------------------------------------------------------------
     2. Theme Toggle (Obsidian Dark / Alabaster Light)
     -------------------------------------------------------------------------- */
  const root = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');

  const sunIcon =
    '<circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path>';
  const moonIcon =
    '<path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79Z"></path>';

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('spm-theme', theme);
    } catch (_) {}
    if (themeIcon) {
      themeIcon.innerHTML = theme === 'light' ? moonIcon : sunIcon;
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'light' ? '#f5f2ec' : '#0f0f10');
    }
  }

  let savedTheme = 'dark';
  try {
    savedTheme = localStorage.getItem('spm-theme') || 'dark';
  } catch (_) {}
  applyTheme(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
    });
  }

  /* --------------------------------------------------------------------------
     3. Header Scroll State & Live IST Clock
     -------------------------------------------------------------------------- */
  const header = document.getElementById('site-header');
  const clockEl = document.getElementById('ist-clock');
  const mobileClockEl = document.getElementById('mobile-clock');

  function updateHeader() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 36);
  }
  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  function updateClock() {
    const now = new Date();
    const formatted = new Intl.DateTimeFormat('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone: 'Asia/Kolkata',
    }).format(now);
    if (clockEl) clockEl.textContent = `${formatted} IST`;
    if (mobileClockEl) mobileClockEl.textContent = `IND · ${formatted}`;
  }
  updateClock();
  setInterval(updateClock, 30000);

  /* --------------------------------------------------------------------------
     4. Mobile Navigation Drawer
     -------------------------------------------------------------------------- */
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');

  function setMenuOpen(open) {
    if (!menuToggle || !mobileNav) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    mobileNav.setAttribute('aria-hidden', String(!open));
    mobileNav.classList.toggle('is-open', open);
    document.body.classList.toggle('modal-open', open);
  }

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!isOpen);
    });
    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });
  }

  /* --------------------------------------------------------------------------
     5. Subtle Hero Parallax
     -------------------------------------------------------------------------- */
  const heroMedia = document.getElementById('hero-media');
  const heroImg = document.getElementById('hero-parallax-img');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (heroMedia && heroImg && !prefersReducedMotion) {
    heroMedia.addEventListener('pointermove', (e) => {
      const rect = heroMedia.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      heroImg.style.transform = `scale(1.055) translate(${x * -14}px, ${y * -10}px)`;
    });
    heroMedia.addEventListener('pointerleave', () => {
      heroImg.style.transform = 'scale(1.04) translate(0, 0)';
    });
  }

  /* --------------------------------------------------------------------------
     6. Scroll Reveal Observer
     -------------------------------------------------------------------------- */
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  }

  /* --------------------------------------------------------------------------
     7. Active Navigation Spy
     -------------------------------------------------------------------------- */
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = ['disciplines', 'work', 'lab', 'about']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navLinks.forEach((link) => {
              link.classList.toggle(
                'is-active',
                link.getAttribute('href') === `#${entry.target.id}`
              );
            });
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );
    sections.forEach((s) => spy.observe(s));
  }

  /* --------------------------------------------------------------------------
     8. Disciplines Accordion
     -------------------------------------------------------------------------- */
  const disciplineItems = document.querySelectorAll('.discipline-item');
  disciplineItems.forEach((item) => {
    const btn = item.querySelector('.discipline-trigger');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const willOpen = !item.classList.contains('is-open');
      disciplineItems.forEach((other) => {
        other.classList.remove('is-open');
        const otherBtn = other.querySelector('.discipline-trigger');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
      });
      if (willOpen) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* --------------------------------------------------------------------------
     9. Work Filter Tabs
     -------------------------------------------------------------------------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  const workCount = document.getElementById('work-count');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });

      let visible = 0;
      projectCards.forEach((card) => {
        const cats = (card.dataset.category || '').split(' ');
        const show = filter === 'all' || cats.includes(filter);
        card.hidden = !show;
        if (show) visible += 1;
      });

      if (workCount) {
        const total = String(projectCards.length).padStart(2, '0');
        workCount.textContent = `${String(visible).padStart(2, '0')} / ${total} Shown`;
      }
    });
  });

  /* --------------------------------------------------------------------------
     10. Case Study Modal
     -------------------------------------------------------------------------- */
  const modal = document.getElementById('project-modal');
  const modalDialog = modal ? modal.querySelector('.modal-dialog') : null;
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalKicker = document.getElementById('modal-kicker');
  const modalImg = document.getElementById('modal-img');
  const modalTitle = document.getElementById('modal-title');
  const modalSubtitle = document.getElementById('modal-subtitle');
  const modalSpecs = document.getElementById('modal-specs');
  const modalChallenge = document.getElementById('modal-challenge');
  const modalHighlights = document.getElementById('modal-highlights');
  const modalPrevBtn = document.getElementById('modal-prev-btn');
  const modalNextBtn = document.getElementById('modal-next-btn');
  const modalInquireBtn = document.getElementById('modal-inquire-btn');

  let activeProjectIndex = 0;
  let lastFocusedEl = null;

  function renderProject(index) {
    const p = PROJECTS[index];
    if (!p) return;
    activeProjectIndex = index;
    modalKicker.textContent = `${p.category} · ${p.year}`;
    modalImg.src = p.image;
    modalImg.alt = p.imageAlt;
    modalTitle.textContent = p.title;
    modalSubtitle.textContent = p.subtitle;
    modalChallenge.textContent = p.challenge;

    modalSpecs.innerHTML = p.specs
      .map(
        (s) =>
          `<div><div class="spec-label">${s.label}</div><div class="spec-val">${s.value}</div></div>`
      )
      .join('');

    modalHighlights.innerHTML = p.highlights.map((h) => `<li>${h}</li>`).join('');
    if (modalDialog) modalDialog.scrollTop = 0;
  }

  function openModal(projectId) {
    if (!modal) return;
    const idx = PROJECTS.findIndex((p) => p.id === projectId);
    if (idx === -1) return;
    lastFocusedEl = document.activeElement;
    renderProject(idx);
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    if (modalDialog) modalDialog.focus({ preventScroll: true });
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  projectCards.forEach((card) => {
    card.addEventListener('click', () => openModal(card.dataset.project));
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
  if (modalInquireBtn) modalInquireBtn.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }
  if (modalPrevBtn) {
    modalPrevBtn.addEventListener('click', () => {
      renderProject((activeProjectIndex - 1 + PROJECTS.length) % PROJECTS.length);
    });
  }
  if (modalNextBtn) {
    modalNextBtn.addEventListener('click', () => {
      renderProject((activeProjectIndex + 1) % PROJECTS.length);
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (modal && modal.classList.contains('is-open')) closeModal();
      if (mobileNav && mobileNav.classList.contains('is-open')) setMenuOpen(false);
    }
  });

  /* --------------------------------------------------------------------------
     11. Contact Form & Copy Email
     -------------------------------------------------------------------------- */
  const copyBtn = document.getElementById('copy-email-btn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.dataset.email || 'surya@example.com';
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.textContent = 'Copied';
      } catch (_) {
        copyBtn.textContent = 'Select';
      }
      setTimeout(() => {
        copyBtn.textContent = 'Copy';
      }, 2200);
    });
  }

  const form = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');
  if (form && formStatus) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();

      if (!name || !email || !message) {
        formStatus.classList.remove('is-success');
        formStatus.textContent = 'Please complete your name, email, and project brief.';
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        formStatus.classList.remove('is-success');
        formStatus.textContent = 'Please enter a valid email address.';
        return;
      }

      formStatus.classList.add('is-success');
      formStatus.textContent =
        'Draft validated. Connect Formspree/Web3Forms (see README) to receive live emails free.';
      form.reset();
    });
  }

  /* --------------------------------------------------------------------------
     12. Interactive Procedural Canvas Study ("Solar Vector Field")
     -------------------------------------------------------------------------- */
  const canvas = document.getElementById('solar-canvas');
  const readout = document.getElementById('canvas-readout');
  const modeBtns = document.querySelectorAll('.lab-mode-btn[data-mode]');
  const pauseBtn = document.getElementById('lab-toggle-pause');

  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let mode = 'flow';
    let paused = prefersReducedMotion;
    let t = 0;
    let rafId = null;

    const pointer = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, active: false };

    function resize() {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();
    window.addEventListener('resize', resize);

    canvas.addEventListener('pointermove', (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.tx = (e.clientX - rect.left) / rect.width;
      pointer.ty = (e.clientY - rect.top) / rect.height;
      pointer.active = true;
    });
    canvas.addEventListener('pointerleave', () => {
      pointer.tx = 0.5;
      pointer.ty = 0.5;
      pointer.active = false;
    });

    modeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        mode = btn.dataset.mode;
        modeBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        if (paused) drawFrame();
      });
    });

    if (pauseBtn) {
      pauseBtn.textContent = paused ? 'Resume' : 'Pause';
      pauseBtn.setAttribute('aria-pressed', String(paused));
      pauseBtn.addEventListener('click', () => {
        paused = !paused;
        pauseBtn.textContent = paused ? 'Resume' : 'Pause';
        pauseBtn.setAttribute('aria-pressed', String(paused));
        if (!paused) loop();
      });
    }

    function palette() {
      const light = root.getAttribute('data-theme') === 'light';
      return light
        ? {
            bg: '#ebe6dc',
            amber: '198, 92, 24',
            ink: '22, 22, 24',
          }
        : {
            bg: '#101012',
            amber: '238, 138, 56',
            ink: '240, 236, 228',
          };
    }

    function drawFlow(pal) {
      const lines = 22;
      const steps = 68;
      const px = pointer.x * width;
      const py = pointer.y * height;

      for (let i = 0; i < lines; i++) {
        const ratio = i / (lines - 1);
        const baseY = height * (0.14 + ratio * 0.72);
        const distGlow = Math.max(0, 1 - Math.abs(ratio - pointer.y) * 2.2);

        ctx.beginPath();
        for (let s = 0; s <= steps; s++) {
          const u = s / steps;
          const x = u * width;
          const wave =
            Math.sin(u * 4.5 + t * 0.75 + i * 0.24) * 22 +
            Math.cos(u * 2.1 - t * 0.45 + ratio * 3.1) * 14;
          const dx = x - px;
          const dy = baseY - py;
          const pull = Math.exp(-(dx * dx + dy * dy) / (width * height * 0.08)) * 54;
          const y = baseY + wave + (pointer.y - 0.5) * pull * 1.4 - pull * 0.35 * Math.sin(u * Math.PI);

          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        const alpha = 0.09 + distGlow * 0.42;
        ctx.strokeStyle =
          distGlow > 0.35
            ? `rgba(${pal.amber}, ${alpha.toFixed(3)})`
            : `rgba(${pal.ink}, ${(0.07 + distGlow * 0.14).toFixed(3)})`;
        ctx.lineWidth = distGlow > 0.45 ? 1.45 : 0.9;
        ctx.stroke();
      }
    }

    function drawOrbit(pal) {
      const cx = width * (0.45 + pointer.x * 0.1);
      const cy = height * (0.44 + pointer.y * 0.12);
      const rings = 16;

      for (let i = 1; i <= rings; i++) {
        const f = i / rings;
        const rx = f * Math.min(width * 0.44, 420) + Math.sin(t * 0.7 + i * 0.5) * 10;
        const ry = rx * (0.34 + pointer.y * 0.18);
        const rot = (pointer.x - 0.5) * 0.65 + Math.sin(t * 0.28 + i * 0.14) * 0.14;

        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(rot);
        ctx.beginPath();
        ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        const highlight = i === 6 || i === 11;
        ctx.strokeStyle = highlight
          ? `rgba(${pal.amber}, 0.68)`
          : `rgba(${pal.ink}, ${(0.08 + (1 - f) * 0.16).toFixed(3)})`;
        ctx.lineWidth = highlight ? 1.4 : 0.85;
        ctx.stroke();
        ctx.restore();
      }

      // Orbiting amber focal marker
      const angle = t * 0.65;
      const sx = cx + Math.cos(angle) * Math.min(width * 0.28, 250);
      const sy = cy + Math.sin(angle) * (Math.min(width * 0.28, 250) * (0.34 + pointer.y * 0.18));
      const grad = ctx.createRadialGradient(sx, sy, 1, sx, sy, 44);
      grad.addColorStop(0, `rgba(${pal.amber}, 0.9)`);
      grad.addColorStop(1, `rgba(${pal.amber}, 0)`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(sx, sy, 44, 0, Math.PI * 2);
      ctx.fill();
    }

    function drawCaustics(pal) {
      const ribbons = 12;
      const steps = 80;
      ctx.globalCompositeOperation =
        root.getAttribute('data-theme') === 'light' ? 'multiply' : 'lighter';

      for (let r = 0; r < ribbons; r++) {
        const phase = (r / ribbons) * Math.PI * 2;
        ctx.beginPath();
        for (let s = 0; s <= steps; s++) {
          const u = s / steps;
          const x = u * width;
          const y =
            height * 0.5 +
            Math.sin(u * 5.2 + t * 0.65 + phase) * height * (0.16 + pointer.y * 0.14) +
            Math.sin(u * 9.8 - t * 0.42 + r * 0.9) * height * 0.08 +
            (pointer.x - 0.5) * Math.cos(u * Math.PI) * 58;
          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `rgba(${pal.amber}, ${(0.075 + (r % 3 === 0 ? 0.1 : 0)).toFixed(3)})`;
        ctx.lineWidth = r % 3 === 0 ? 2.1 : 1.15;
        ctx.stroke();
      }
      ctx.globalCompositeOperation = 'source-over';
    }

    function drawFrame() {
      const pal = palette();
      pointer.x += (pointer.tx - pointer.x) * 0.07;
      pointer.y += (pointer.ty - pointer.y) * 0.07;

      ctx.fillStyle = pal.bg;
      ctx.fillRect(0, 0, width, height);

      // Subtle atmospheric solar glow behind geometry
      const gx = width * pointer.x;
      const gy = height * pointer.y;
      const glow = ctx.createRadialGradient(gx, gy, 10, gx, gy, Math.max(width, height) * 0.45);
      glow.addColorStop(0, `rgba(${pal.amber}, 0.13)`);
      glow.addColorStop(1, `rgba(${pal.amber}, 0)`);
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      if (mode === 'flow') drawFlow(pal);
      else if (mode === 'orbit') drawOrbit(pal);
      else drawCaustics(pal);

      if (readout) {
        const label =
          mode === 'flow' ? 'Harmonic Arcs' : mode === 'orbit' ? 'Orbital Rings' : 'Light Caustics';
        readout.textContent = `${label} · ${paused ? 'Paused' : 'Live'} · Procedural 2D`;
      }
    }

    function loop() {
      if (paused) return;
      t += 0.016;
      drawFrame();
      rafId = requestAnimationFrame(loop);
    }

    drawFrame();
    if (!paused) loop();

    // Redraw cleanly on theme switch when paused
    if (themeToggle) {
      themeToggle.addEventListener('click', () => {
        if (paused) requestAnimationFrame(drawFrame);
      });
    }
    window.addEventListener('beforeunload', () => {
      if (rafId) cancelAnimationFrame(rafId);
    });
  }
})();
