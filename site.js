/* ==========================================================================
   Surya Prakash Maurya — Shared Multi-Page Runtime (`site.js`)
   Powers Home, Work, Case Study Detail, About, Lab, and Contact pages
   Zero external dependencies · Works seamlessly on GitHub Pages subpaths
   ========================================================================== */

(() => {
  'use strict';

  const DATA = window.SPM_DATA;
  if (!DATA) return;

  const root = document.documentElement;
  const page = document.body.dataset.page || 'home';
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     1. Utility Formatters
     ------------------------------------------------------------------------ */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatCompact(num) {
    if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`;
    if (num >= 1_000) return `${Math.round(num / 1_000)}K`;
    return String(num);
  }

  /* ------------------------------------------------------------------------
     2. Shared Theme Switcher (Obsidian Dark / Alabaster Light)
     ------------------------------------------------------------------------ */
  const sunSvg =
    '<circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l1.41 1.41"></path>';
  const moonSvg =
    '<path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79Z"></path>';

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('spm-theme', theme);
    } catch (_) {}
    const icon = document.getElementById('theme-icon');
    if (icon) icon.innerHTML = theme === 'light' ? moonSvg : sunSvg;
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', theme === 'light' ? '#f5f2ec' : '#0f0f10');
  }

  let initialTheme = 'dark';
  try {
    initialTheme = localStorage.getItem('spm-theme') || 'dark';
  } catch (_) {}
  applyTheme(initialTheme);

  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      window.dispatchEvent(new CustomEvent('spm-theme-change'));
    });
  }

  /* ------------------------------------------------------------------------
     3. Header Scroll State, Active Nav Highlighting & Mobile Drawer
     ------------------------------------------------------------------------ */
  const header = document.getElementById('site-header');
  function updateHeader() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 28);
  }
  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  const navPageMap = {
    home: 'index.html',
    work: 'work.html',
    project: 'work.html',
    about: 'about.html',
    lab: 'lab.html',
    contact: 'contact.html',
  };
  const activeHref = navPageMap[page] || 'index.html';
  document.querySelectorAll('.nav-link, .header-cta, .mobile-nav-link').forEach((link) => {
    const href = link.getAttribute('href');
    if (href === activeHref) {
      link.classList.add('is-active');
      link.setAttribute('aria-current', 'page');
    }
  });

  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');

  function setMenuOpen(open) {
    if (!menuToggle || !mobileNav) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    mobileNav.setAttribute('aria-hidden', String(!open));
    mobileNav.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
  }

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      setMenuOpen(menuToggle.getAttribute('aria-expanded') !== 'true');
    });
    mobileNav.querySelectorAll('a').forEach((a) =>
      a.addEventListener('click', () => setMenuOpen(false))
    );
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileNav.classList.contains('is-open')) setMenuOpen(false);
    });
  }

  /* ------------------------------------------------------------------------
     4. Live IST Clock
     ------------------------------------------------------------------------ */
  function updateClocks() {
    const formatted = new Intl.DateTimeFormat('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone: DATA.site.timezone,
    }).format(new Date());
    document.querySelectorAll('[data-ist-clock]').forEach((el) => {
      el.textContent = `${formatted} IST`;
    });
  }
  updateClocks();
  setInterval(updateClocks, 30000);

  /* ------------------------------------------------------------------------
     5. Scroll Reveal Observer
     ------------------------------------------------------------------------ */
  function observeReveals(scope = document) {
    const items = scope.querySelectorAll('.reveal:not(.is-visible)');
    if (!items.length) return;
    if ('IntersectionObserver' in window && !prefersReducedMotion) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
      );
      items.forEach((el) => obs.observe(el));
    } else {
      items.forEach((el) => el.classList.add('is-visible'));
    }
  }
  observeReveals();

  /* ------------------------------------------------------------------------
     6. Editorial Procedural SVG Plates (For projects without raster images)
     ------------------------------------------------------------------------ */
  function renderArtPlate(plateType, alt) {
    const safeAlt = escapeHtml(alt || 'Abstract architectural artwork');
    if (plateType === 'mitra-ai') {
      return `
        <svg class="art-plate" viewBox="0 0 800 500" role="img" aria-label="${safeAlt}" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="ma-glow" cx="50%" cy="50%" r="52%">
              <stop offset="0%" stop-color="#ee8a38" stop-opacity="0.34"/>
              <stop offset="55%" stop-color="#ee8a38" stop-opacity="0.06"/>
              <stop offset="100%" stop-color="#111113" stop-opacity="0"/>
            </radialGradient>
            <linearGradient id="ma-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#151518"/>
              <stop offset="100%" stop-color="#0d0d0f"/>
            </linearGradient>
          </defs>
          <rect width="800" height="500" fill="url(#ma-bg)"/>
          <circle cx="400" cy="250" r="240" fill="url(#ma-glow)"/>
          <g fill="none" stroke-linecap="round">
            <circle cx="400" cy="250" r="46" stroke="#ee8a38" stroke-width="1.6" stroke-opacity="0.9"/>
            <ellipse cx="400" cy="250" rx="115" ry="52" stroke="#f3f0ea" stroke-width="1" stroke-opacity="0.28" transform="rotate(-18 400 250)"/>
            <ellipse cx="400" cy="250" rx="170" ry="74" stroke="#ee8a38" stroke-width="1.1" stroke-opacity="0.52" transform="rotate(14 400 250)"/>
            <ellipse cx="400" cy="250" rx="235" ry="102" stroke="#f3f0ea" stroke-width="0.9" stroke-opacity="0.18" transform="rotate(-9 400 250)"/>
            <ellipse cx="400" cy="250" rx="295" ry="126" stroke="#f3f0ea" stroke-width="0.8" stroke-opacity="0.1" transform="rotate(22 400 250)"/>
            <path d="M90 250 C 210 155, 310 345, 400 250 S 590 155, 710 250" stroke="#ee8a38" stroke-width="1.5" stroke-opacity="0.72"/>
            <path d="M90 250 C 220 330, 320 170, 400 250 S 580 330, 710 250" stroke="#f3f0ea" stroke-width="0.9" stroke-opacity="0.22"/>
          </g>
          <circle cx="400" cy="250" r="5" fill="#ee8a38"/>
          <circle cx="290" cy="222" r="3" fill="#f3f0ea" fill-opacity="0.75"/>
          <circle cx="545" cy="212" r="3.5" fill="#ee8a38" fill-opacity="0.85"/>
          <text x="48" y="452" fill="#8b8780" font-family="monospace" font-size="13" letter-spacing="3">MITRAAI · ORCHESTRATION GRAPH</text>
        </svg>
      `;
    }
    if (plateType === 'pulsedoc') {
      return `
        <svg class="art-plate" viewBox="0 0 800 500" role="img" aria-label="${safeAlt}" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="pd-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#171619"/>
              <stop offset="100%" stop-color="#0e0e10"/>
            </linearGradient>
            <linearGradient id="pd-beam" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#ee8a38" stop-opacity="0"/>
              <stop offset="50%" stop-color="#ee8a38" stop-opacity="0.85"/>
              <stop offset="100%" stop-color="#ee8a38" stop-opacity="0"/>
            </linearGradient>
          </defs>
          <rect width="800" height="500" fill="url(#pd-bg)"/>
          <g stroke="#f3f0ea" stroke-opacity="0.16" stroke-width="1" fill="#18181b">
            <rect x="210" y="96" width="380" height="288" rx="4" transform="skewY(-5) translate(0, 26)"/>
            <rect x="190" y="106" width="380" height="288" rx="4" fill="#151518" stroke-opacity="0.22" transform="skewY(-5) translate(0, 26)"/>
            <rect x="170" y="116" width="380" height="288" rx="4" fill="#121215" stroke="#ee8a38" stroke-opacity="0.35" transform="skewY(-5) translate(0, 26)"/>
          </g>
          <g stroke="#f3f0ea" stroke-opacity="0.24" stroke-width="1.5" transform="skewY(-5) translate(0, 26)">
            <line x1="210" y1="168" x2="380" y2="168" stroke="#ee8a38" stroke-opacity="0.85" stroke-width="2"/>
            <line x1="210" y1="204" x2="500" y2="204"/>
            <line x1="210" y1="230" x2="465" y2="230" stroke-opacity="0.14"/>
            <line x1="210" y1="256" x2="492" y2="256" stroke-opacity="0.14"/>
            <line x1="210" y1="296" x2="325" y2="296" stroke="#ee8a38" stroke-opacity="0.65"/>
            <line x1="355" y1="296" x2="500" y2="296" stroke-opacity="0.2"/>
            <line x1="210" y1="322" x2="440" y2="322" stroke-opacity="0.14"/>
            <line x1="210" y1="348" x2="395" y2="348" stroke-opacity="0.14"/>
          </g>
          <rect x="80" y="232" width="640" height="2.2" fill="url(#pd-beam)"/>
          <circle cx="400" cy="233" r="68" fill="#ee8a38" fill-opacity="0.09"/>
          <text x="48" y="452" fill="#8b8780" font-family="monospace" font-size="13" letter-spacing="3">PULSEDOC · EXTRACTION STRATA</text>
        </svg>
      `;
    }
    return `
      <svg class="art-plate" viewBox="0 0 800 500" role="img" aria-label="${safeAlt}" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="cf-glow" cx="50%" cy="48%" r="48%">
            <stop offset="0%" stop-color="#ee8a38" stop-opacity="0.28"/>
            <stop offset="100%" stop-color="#101012" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="800" height="500" fill="#101012"/>
        <circle cx="400" cy="240" r="230" fill="url(#cf-glow)"/>
        <g fill="none">
          <circle cx="400" cy="240" r="168" stroke="#f3f0ea" stroke-opacity="0.12" stroke-width="1"/>
          <circle cx="400" cy="240" r="132" stroke="#f3f0ea" stroke-opacity="0.18" stroke-width="1"/>
          <circle cx="400" cy="240" r="96" stroke="#f3f0ea" stroke-opacity="0.12" stroke-width="1"/>
          <path d="M 400 72 A 168 168 0 0 1 558 296" stroke="#ee8a38" stroke-width="3" stroke-linecap="round"/>
          <path d="M 400 108 A 132 132 0 0 1 510 314" stroke="#f3f0ea" stroke-opacity="0.5" stroke-width="1.5" stroke-linecap="round"/>
          <path d="M 400 144 A 96 96 0 1 0 326 301" stroke="#ee8a38" stroke-opacity="0.5" stroke-width="1.2" stroke-linecap="round"/>
          <line x1="400" y1="240" x2="518" y2="146" stroke="#f3f0ea" stroke-width="1.5" stroke-linecap="round"/>
          <circle cx="400" cy="240" r="5" fill="#ee8a38"/>
          <circle cx="518" cy="146" r="4" fill="#f3f0ea"/>
        </g>
        <text x="48" y="452" fill="#8b8780" font-family="monospace" font-size="13" letter-spacing="3">CHRONOFLOW · CIRCADIAN DIAL</text>
      </svg>
    `;
  }

  function renderMedia(project) {
    if (project.image) {
      return `<img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.imageAlt)}" width="1344" height="756" />`;
    }
    return renderArtPlate(project.plateType, project.imageAlt);
  }

  /* ------------------------------------------------------------------------
     7. Reusable Project Card Renderer (With Users & Revenue Ledger!)
     ------------------------------------------------------------------------ */
  function renderProjectCard(project) {
    return `
      <a href="project.html?id=${encodeURIComponent(project.id)}" class="project-card reveal" id="card-${escapeHtml(project.id)}">
        <div class="project-image-wrap">
          ${renderMedia(project)}
          <span class="project-open-indicator">Read Case Study ↗</span>
        </div>
        <div class="project-meta">
          <span class="cat">${escapeHtml(project.category)}</span>
          <span>${escapeHtml(project.year)}</span>
        </div>
        <h3 class="project-title">${escapeHtml(project.title)}</h3>
        <p class="project-excerpt">${escapeHtml(project.excerpt)}</p>
        <div class="card-metrics">
          <div>
            <div class="card-metric-val">${escapeHtml(project.usersDisplay)}</div>
            <div class="card-metric-label">Users / Reach</div>
          </div>
          <div>
            <div class="card-metric-val" style="color:var(--accent);">${escapeHtml(project.revenueDisplay)}</div>
            <div class="card-metric-label">Revenue*</div>
          </div>
          <div>
            <div class="card-metric-val">${escapeHtml(project.scaleDisplay)}</div>
            <div class="card-metric-label">Scale / Perf</div>
          </div>
        </div>
        <div class="project-stack-line">${escapeHtml(project.stack.slice(0, 4).join(' · '))}</div>
      </a>
    `;
  }

  /* ------------------------------------------------------------------------
     8. Reusable Disciplines Accordion Renderer
     ------------------------------------------------------------------------ */
  function renderDisciplines(container) {
    if (!container) return;
    container.innerHTML = DATA.disciplines
      .map(
        (d, idx) => `
        <li class="discipline-item ${idx === 0 ? 'is-open' : ''} reveal">
          <button
            type="button"
            class="discipline-trigger"
            aria-expanded="${idx === 0 ? 'true' : 'false'}"
            aria-controls="disc-panel-${d.id}"
            id="disc-btn-${d.id}"
          >
            <span class="discipline-num">${d.num}</span>
            <span class="discipline-name">${escapeHtml(d.name)}</span>
            <span class="discipline-summary">${escapeHtml(d.summary)}</span>
            <span class="discipline-icon" aria-hidden="true"></span>
          </button>
          <div class="discipline-panel" id="disc-panel-${d.id}">
            <div class="discipline-panel-inner">
              <div class="discipline-content">
                <div class="discipline-desc-block"><p>${escapeHtml(d.description)}</p></div>
                <div class="discipline-meta-block">
                  <div>
                    <h3 class="meta-heading">Capabilities</h3>
                    <ul class="meta-list">${d.capabilities.map((c) => `<li>${escapeHtml(c)}</li>`).join('')}</ul>
                  </div>
                  <div>
                    <h3 class="meta-heading">Core Stack</h3>
                    <ul class="meta-list">${d.stack.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}</ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </li>
      `
      )
      .join('');

    const items = container.querySelectorAll('.discipline-item');
    items.forEach((item) => {
      const btn = item.querySelector('.discipline-trigger');
      btn.addEventListener('click', () => {
        const willOpen = !item.classList.contains('is-open');
        items.forEach((other) => {
          other.classList.remove('is-open');
          other.querySelector('.discipline-trigger').setAttribute('aria-expanded', 'false');
        });
        if (willOpen) {
          item.classList.add('is-open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });
    observeReveals(container);
  }

  /* ------------------------------------------------------------------------
     9. Dynamic Impact Strip Rollup
     ------------------------------------------------------------------------ */
  function renderImpactStrip(container) {
    if (!container) return;
    const totalUsers = DATA.projects.reduce((acc, p) => acc + (p.usersNum || 0), 0);
    const totalRev = DATA.projects.reduce((acc, p) => acc + (p.revenueNum || 0), 0);
    const totalProjects = String(DATA.projects.length).padStart(2, '0');
    const disciplinesCount = String(DATA.disciplines.length).padStart(2, '0');

    container.innerHTML = `
      <div class="impact-stat">
        <div class="impact-num">${formatCompact(totalUsers)}<em>+</em></div>
        <div class="impact-label">Combined Users / Reach*</div>
      </div>
      <div class="impact-stat">
        <div class="impact-num">$${formatCompact(totalRev)}<em>+</em></div>
        <div class="impact-label">Annualized Revenue*</div>
      </div>
      <div class="impact-stat">
        <div class="impact-num">${totalProjects}</div>
        <div class="impact-label">Case Studies &amp; Builds</div>
      </div>
      <div class="impact-stat">
        <div class="impact-num">${disciplinesCount}</div>
        <div class="impact-label">Core Disciplines</div>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     10. Interactive Procedural Canvas Study ("Solar Vector Field")
     ------------------------------------------------------------------------ */
  function initSolarCanvas() {
    const canvas = document.getElementById('solar-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const readout = document.getElementById('canvas-readout');
    const modeBtns = document.querySelectorAll('.lab-mode-btn[data-mode]');
    const pauseBtn = document.getElementById('lab-toggle-pause');
    const speedInput = document.getElementById('lab-speed');
    const densityInput = document.getElementById('lab-density');

    let width = 0;
    let height = 0;
    let mode = 'flow';
    let paused = prefersReducedMotion;
    let speed = speedInput ? Number(speedInput.value) : 1;
    let density = densityInput ? Number(densityInput.value) : 22;
    let t = 0;
    let rafId = null;
    const pointer = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };

    function resize() {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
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
    });
    canvas.addEventListener('pointerleave', () => {
      pointer.tx = 0.5;
      pointer.ty = 0.5;
    });

    modeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        mode = btn.dataset.mode;
        modeBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        if (paused) drawFrame();
      });
    });

    if (speedInput) {
      speedInput.addEventListener('input', () => {
        speed = Number(speedInput.value);
      });
    }
    if (densityInput) {
      densityInput.addEventListener('input', () => {
        density = Number(densityInput.value);
        if (paused) drawFrame();
      });
    }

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
        ? { bg: '#ebe6dc', amber: '198, 92, 24', ink: '22, 22, 24' }
        : { bg: '#101012', amber: '238, 138, 56', ink: '240, 236, 228' };
    }

    function drawFrame() {
      const pal = palette();
      pointer.x += (pointer.tx - pointer.x) * 0.07;
      pointer.y += (pointer.ty - pointer.y) * 0.07;

      ctx.fillStyle = pal.bg;
      ctx.fillRect(0, 0, width, height);

      const glow = ctx.createRadialGradient(
        width * pointer.x,
        height * pointer.y,
        10,
        width * pointer.x,
        height * pointer.y,
        Math.max(width, height) * 0.45
      );
      glow.addColorStop(0, `rgba(${pal.amber}, 0.14)`);
      glow.addColorStop(1, `rgba(${pal.amber}, 0)`);
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      if (mode === 'flow') {
        const lines = Math.max(8, density);
        const steps = 68;
        const px = pointer.x * width;
        const py = pointer.y * height;
        for (let i = 0; i < lines; i++) {
          const ratio = i / (lines - 1);
          const baseY = height * (0.13 + ratio * 0.74);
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
            const y = baseY + wave + (pointer.y - 0.5) * pull * 1.35 - pull * 0.35 * Math.sin(u * Math.PI);
            if (s === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          const alpha = 0.1 + distGlow * 0.45;
          ctx.strokeStyle =
            distGlow > 0.35
              ? `rgba(${pal.amber}, ${alpha.toFixed(3)})`
              : `rgba(${pal.ink}, ${(0.07 + distGlow * 0.14).toFixed(3)})`;
          ctx.lineWidth = distGlow > 0.45 ? 1.5 : 0.9;
          ctx.stroke();
        }
      } else if (mode === 'orbit') {
        const cx = width * (0.45 + pointer.x * 0.1);
        const cy = height * (0.45 + pointer.y * 0.1);
        const rings = Math.max(6, Math.round(density * 0.75));
        for (let i = 1; i <= rings; i++) {
          const f = i / rings;
          const rx = f * Math.min(width * 0.44, 430) + Math.sin(t * 0.7 + i * 0.5) * 10;
          const ry = rx * (0.34 + pointer.y * 0.18);
          const rot = (pointer.x - 0.5) * 0.65 + Math.sin(t * 0.28 + i * 0.14) * 0.14;
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(rot);
          ctx.beginPath();
          ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
          const highlight = i % 5 === 0;
          ctx.strokeStyle = highlight
            ? `rgba(${pal.amber}, 0.7)`
            : `rgba(${pal.ink}, ${(0.08 + (1 - f) * 0.16).toFixed(3)})`;
          ctx.lineWidth = highlight ? 1.45 : 0.85;
          ctx.stroke();
          ctx.restore();
        }
        const angle = t * 0.65;
        const sx = cx + Math.cos(angle) * Math.min(width * 0.28, 250);
        const sy = cy + Math.sin(angle) * (Math.min(width * 0.28, 250) * (0.34 + pointer.y * 0.18));
        const grad = ctx.createRadialGradient(sx, sy, 1, sx, sy, 46);
        grad.addColorStop(0, `rgba(${pal.amber}, 0.92)`);
        grad.addColorStop(1, `rgba(${pal.amber}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(sx, sy, 46, 0, Math.PI * 2);
        ctx.fill();
      } else {
        const ribbons = Math.max(6, Math.round(density * 0.58));
        const steps = 80;
        ctx.globalCompositeOperation = root.getAttribute('data-theme') === 'light' ? 'multiply' : 'lighter';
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
          ctx.strokeStyle = `rgba(${pal.amber}, ${(0.08 + (r % 3 === 0 ? 0.1 : 0)).toFixed(3)})`;
          ctx.lineWidth = r % 3 === 0 ? 2.1 : 1.15;
          ctx.stroke();
        }
        ctx.globalCompositeOperation = 'source-over';
      }

      if (readout) {
        const label =
          mode === 'flow' ? 'Harmonic Arcs' : mode === 'orbit' ? 'Orbital Rings' : 'Light Caustics';
        readout.textContent = `${label} · ${paused ? 'Paused' : 'Live'} · Procedural 2D`;
      }
    }

    function loop() {
      if (paused) return;
      t += 0.016 * speed;
      drawFrame();
      rafId = requestAnimationFrame(loop);
    }

    drawFrame();
    if (!paused) loop();
    window.addEventListener('spm-theme-change', () => {
      if (paused) requestAnimationFrame(drawFrame);
    });
    window.addEventListener('beforeunload', () => {
      if (rafId) cancelAnimationFrame(rafId);
    });
  }

  /* ------------------------------------------------------------------------
     11. Page Initializers
     ------------------------------------------------------------------------ */
  if (page === 'home') {
    const heroMedia = document.getElementById('hero-media');
    const heroImg = document.getElementById('hero-parallax-img');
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

    renderImpactStrip(document.getElementById('impact-strip'));
    renderDisciplines(document.getElementById('disciplines-list'));

    const featuredGrid = document.getElementById('featured-projects-grid');
    if (featuredGrid) {
      const featured = DATA.projects.filter((p) => p.featured).slice(0, 4);
      featuredGrid.innerHTML = featured.map(renderProjectCard).join('');
      observeReveals(featuredGrid);
    }

    initSolarCanvas();
  }

  if (page === 'work') {
    renderImpactStrip(document.getElementById('impact-strip'));

    const grid = document.getElementById('all-projects-grid');
    const countEl = document.getElementById('work-count');
    const sortEl = document.getElementById('sort-select');
    const filterBtns = document.querySelectorAll('.filter-btn');

    let currentFilter = 'all';
    let currentSort = 'featured';

    function renderGrid() {
      let list = DATA.projects.filter(
        (p) => currentFilter === 'all' || p.tags.includes(currentFilter)
      );
      if (currentSort === 'users') list = [...list].sort((a, b) => b.usersNum - a.usersNum);
      else if (currentSort === 'revenue') list = [...list].sort((a, b) => b.revenueNum - a.revenueNum);
      else if (currentSort === 'newest') list = [...list].sort((a, b) => b.year - a.year);

      grid.innerHTML = list.map(renderProjectCard).join('');
      observeReveals(grid);
      if (countEl) {
        countEl.textContent = `${String(list.length).padStart(2, '0')} / ${String(
          DATA.projects.length
        ).padStart(2, '0')} Shown`;
      }
    }

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        currentFilter = btn.dataset.filter;
        filterBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });
        renderGrid();
      });
    });

    if (sortEl) {
      sortEl.addEventListener('change', () => {
        currentSort = sortEl.value;
        renderGrid();
      });
    }

    // Respect URL ?category= query param
    const params = new URLSearchParams(window.location.search);
    const presetCat = params.get('category');
    if (presetCat && ['games', 'web-ai', 'apps-tech'].includes(presetCat)) {
      currentFilter = presetCat;
      filterBtns.forEach((b) => {
        const active = b.dataset.filter === presetCat;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
    }

    renderGrid();
  }

  if (page === 'project') {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    let idx = DATA.projects.findIndex((p) => p.id === id);
    if (idx === -1) idx = 0;

    const p = DATA.projects[idx];
    const prev = DATA.projects[(idx - 1 + DATA.projects.length) % DATA.projects.length];
    const next = DATA.projects[(idx + 1) % DATA.projects.length];

    document.title = `${p.title} — Surya Prakash Maurya`;

    const rootEl = document.getElementById('case-study-root');
    if (rootEl) {
      rootEl.innerHTML = `
        <section class="page-hero">
          <div class="container">
            <nav class="breadcrumb" aria-label="Breadcrumb">
              <a href="index.html">Home</a>
              <span>/</span>
              <a href="work.html">Work</a>
              <span>/</span>
              <span>${escapeHtml(p.category)}</span>
            </nav>
            <div class="page-hero-grid">
              <div>
                <h1 class="page-title">${escapeHtml(p.title)}</h1>
              </div>
              <div>
                <p class="page-subtitle">${escapeHtml(p.excerpt)}</p>
              </div>
            </div>
            <div class="case-hero-media">
              ${renderMedia(p)}
            </div>
          </div>
        </section>

        <section>
          <div class="container">
            <div class="case-ledger">
              <div>
                <div class="ledger-val">${escapeHtml(p.usersDisplay)}</div>
                <div class="ledger-label">${escapeHtml(p.usersLabel)}*</div>
              </div>
              <div>
                <div class="ledger-val is-accent">${escapeHtml(p.revenueDisplay)}</div>
                <div class="ledger-label">${escapeHtml(p.revenueLabel)}</div>
              </div>
              <div>
                <div class="ledger-val">${escapeHtml(p.scaleDisplay)}</div>
                <div class="ledger-label">${escapeHtml(p.scaleLabel)}</div>
              </div>
              <div>
                <div class="ledger-val">${escapeHtml(p.ratingDisplay)}</div>
                <div class="ledger-label">${escapeHtml(p.ratingLabel)}</div>
              </div>
            </div>

            <div class="case-meta-row">
              <div>
                <div class="case-meta-key">Role</div>
                <div class="case-meta-val">${escapeHtml(p.role)}</div>
              </div>
              <div>
                <div class="case-meta-key">Year &amp; Timeline</div>
                <div class="case-meta-val">${escapeHtml(p.year)} · ${escapeHtml(p.timeline)}</div>
              </div>
              <div>
                <div class="case-meta-key">Monetization</div>
                <div class="case-meta-val">${escapeHtml(p.monetization)}</div>
              </div>
              <div>
                <div class="case-meta-key">Status</div>
                <div class="case-meta-val">${escapeHtml(p.status)}</div>
              </div>
            </div>

            <p class="notice-line">* ${escapeHtml(DATA.site.metricsNote)}</p>

            <div class="case-body-grid">
              <div class="case-block">
                <h2>01 — The Challenge</h2>
                <p>${escapeHtml(p.challenge)}</p>
              </div>
              <div class="case-block">
                <h2>02 — System Architecture</h2>
                <p>${escapeHtml(p.architecture)}</p>
              </div>
              <div class="case-block">
                <h2>03 — Engineering Highlights</h2>
                <ul class="case-list">${p.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}</ul>
              </div>
              <div class="case-block">
                <h2>04 — Impact &amp; Outcomes</h2>
                <ul class="case-list">${p.outcomes.map((o) => `<li>${escapeHtml(o)}</li>`).join('')}</ul>
              </div>
            </div>

            <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:1.5rem; padding-bottom:3.5rem;">
              <div class="project-stack-line" style="border:none; padding:0; font-size:0.78rem;">
                <strong style="color:var(--ink);">Stack:</strong> ${escapeHtml(p.stack.join(' · '))}
              </div>
              <div style="display:flex; flex-wrap:wrap; gap:0.85rem;">
                <a href="${escapeHtml(p.repoUrl)}" target="_blank" rel="noopener noreferrer" class="btn-secondary">View Repository ↗</a>
                <a href="contact.html?topic=${encodeURIComponent(p.title)}" class="btn-primary">Discuss Similar Build ↗</a>
              </div>
            </div>

            <div class="case-nav-band">
              <a href="project.html?id=${encodeURIComponent(prev.id)}" class="case-nav-link">
                <span class="case-nav-dir">← Previous Project</span>
                <span class="case-nav-name">${escapeHtml(prev.title)}</span>
              </a>
              <a href="project.html?id=${encodeURIComponent(next.id)}" class="case-nav-link is-next">
                <span class="case-nav-dir">Next Project →</span>
                <span class="case-nav-name">${escapeHtml(next.title)}</span>
              </a>
            </div>
          </div>
        </section>
      `;
    }
  }

  if (page === 'about') {
    renderDisciplines(document.getElementById('disciplines-list'));
    const engEl = document.getElementById('engagements-grid');
    if (engEl) {
      engEl.innerHTML = DATA.engagements
        .map(
          (e) => `
          <div class="engagement-item reveal">
            <div class="engagement-head">
              <span>${e.num}</span>
              <span>${escapeHtml(e.duration)}</span>
            </div>
            <h3 class="engagement-title">${escapeHtml(e.title)}</h3>
            <p class="engagement-desc">${escapeHtml(e.desc)}</p>
          </div>
        `
        )
        .join('');
      observeReveals(engEl);
    }
  }

  if (page === 'lab') {
    initSolarCanvas();
    const list = document.getElementById('experiments-list');
    if (list) {
      list.innerHTML = DATA.labExperiments
        .map(
          (exp) => `
          <li class="experiment-row reveal">
            <span class="exp-num">${escapeHtml(exp.num)}</span>
            <h3 class="exp-title">${escapeHtml(exp.title)}</h3>
            <p class="exp-desc">${escapeHtml(exp.summary)}</p>
            <span class="exp-tag">${escapeHtml(exp.tag)} · ${escapeHtml(exp.status)}</span>
          </li>
        `
        )
        .join('');
      observeReveals(list);
    }
  }

  if (page === 'contact') {
    const engEl = document.getElementById('engagements-grid');
    if (engEl) {
      engEl.innerHTML = DATA.engagements
        .map(
          (e) => `
          <div class="engagement-item reveal">
            <div class="engagement-head">
              <span>${e.num}</span>
              <span>${escapeHtml(e.duration)}</span>
            </div>
            <h3 class="engagement-title">${escapeHtml(e.title)}</h3>
            <p class="engagement-desc">${escapeHtml(e.desc)}</p>
          </div>
        `
        )
        .join('');
      observeReveals(engEl);
    }

    // Scope chips populate hidden/visible topic field
    const topicInput = document.getElementById('contact-topic');
    const chips = document.querySelectorAll('.scope-chip');
    chips.forEach((chip) => {
      chip.addEventListener('click', () => {
        chips.forEach((c) => c.classList.remove('is-active'));
        chip.classList.add('is-active');
        if (topicInput) topicInput.value = chip.dataset.scope;
      });
    });

    const params = new URLSearchParams(window.location.search);
    const presetTopic = params.get('topic');
    if (presetTopic && topicInput) topicInput.value = `Similar to: ${presetTopic}`;

    const copyBtn = document.getElementById('copy-email-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(DATA.site.email);
          copyBtn.textContent = 'Copied';
        } catch (_) {
          copyBtn.textContent = 'Select';
        }
        setTimeout(() => {
          copyBtn.textContent = 'Copy';
        }, 2000);
      });
    }

    const form = document.getElementById('contact-form');
    const statusEl = document.getElementById('form-status');
    if (form && statusEl) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = form.name.value.trim();
        const email = form.email.value.trim();
        const message = form.message.value.trim();

        if (!name || !email || !message) {
          statusEl.classList.remove('is-success');
          statusEl.textContent = 'Please complete your name, email, and project brief.';
          return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          statusEl.classList.remove('is-success');
          statusEl.textContent = 'Please enter a valid email address.';
          return;
        }

        statusEl.classList.add('is-success');
        statusEl.textContent =
          'Brief validated. Connect Formspree/Web3Forms (see README.md) to receive live emails free.';
        form.reset();
        chips.forEach((c) => c.classList.remove('is-active'));
      });
    }
  }
})();
