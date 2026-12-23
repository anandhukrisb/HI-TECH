/* ==========================================================================
   VALE GROUP · VALE DESIGN STUDIO
   Interactive Experience Script
   Centralized config -> Loading screen -> Parallax -> Filters -> Modals -> Social Hub
   ========================================================================== */

(() => {
  'use strict';

  /**
   * ------------------------------------------------------------------------
   * CENTRALIZED STUDIO CONFIGURATION
   * Replace placeholder URLs, handles, email, and phone with the client's
   * live channels whenever ready — every button on the page updates automatically.
   * ------------------------------------------------------------------------
   */
  const SITE_CONFIG = {
    email: 'valedesignstudio.india@gmail.com',
    phoneDisplay: '+91 70340 40623',
    phoneHref: 'tel:+917034040623',
    socials: {
      instagram: { label: 'Instagram', handle: '@valedesignstudio', url: '' }, // e.g., 'https://instagram.com/valedesignstudio'
      linkedin:  { label: 'LinkedIn',  handle: 'VALE Group',        url: '' }, // e.g., 'https://linkedin.com/company/vale-group'
      youtube:   { label: 'YouTube',   handle: 'VALE Design Studio', url: '' }, // e.g., 'https://youtube.com/@valedesignstudio'
      pinterest: { label: 'Pinterest', handle: '@valegroupkerala',  url: '' }, // e.g., 'https://pinterest.com/valegroupkerala'
      facebook:  { label: 'Facebook',  handle: 'VALE Group Kerala', url: '' }, // e.g., 'https://facebook.com/valegroupkerala'
      whatsapp:  { label: 'WhatsApp',  handle: '+91 70340 40623',   url: 'https://wa.me/917034040623' },
    },
  };

  /* Design Studies Data (for Lightbox & Navigation) */
  const STUDIES = [
    {
      title: 'Cantilevered Glass Villa',
      category: 'Architecture',
      img: 'assets/hero-villa.jpg',
      desc: 'A quiet composition of board-formed dark concrete slabs, warm teak soffits, and floor-to-ceiling dusk glazing floating over a serene reflecting court. Generous overhangs shelter every room against Kerala monsoons while preserving wide twilight horizons.',
      tags: ['Tropical Modernism', 'Water Court', 'Timber Soffits', 'Passive Shading'],
    },
    {
      title: 'The Nalukettu Pavilion',
      category: 'Heritage',
      img: 'assets/kerala-heritage.jpg',
      desc: 'A contemporary homage to Kerala vernacular craftsmanship: terracotta Mangalore clay-tile pitched roofs, turned dark teak verandah pillars, warm brass pendant lanterns, laterite stone plinths, and a calm circular lotus pond anchored in lush greenery.',
      tags: ['Kerala Vernacular', 'Teak Craft', 'Clay Roof', 'Lotus Courtyard'],
    },
    {
      title: 'Cascade Water Court',
      category: 'Landscape',
      img: 'assets/philosophy-courtyard.jpg',
      desc: 'A sensory garden court anchored by a textured basalt stone waterfall spilling into a dark-bottom pond. Wide architectural stone pavers cross manicured lawn beneath warm low-glare brass bollards and lush tropical planting.',
      tags: ['Basalt Wall', 'Water Feature', 'Bollard Lighting', 'Native Planting'],
    },
    {
      title: 'Double-Height Quietude',
      category: 'Interiors',
      img: 'assets/interior-living.jpg',
      desc: 'Tactile lime plaster meets dark travertine stone beneath a fluted teak double-height ceiling. Expansive slim steel-framed glass dissolves the threshold between calm linen interiors and an illuminated evening tropical garden.',
      tags: ['Fluted Teak', 'Travertine', 'Ambient Cove Light', 'Indoor–Outdoor'],
    },
    {
      title: 'The Teak Louver Pavilion',
      category: 'Development',
      img: 'assets/development-pavilion.jpg',
      desc: 'A mixed-use commercial and boutique development study led by VALE Group. Vertical warm timber privacy louvers filter sun and street views while planted balcony terraces bring tropical stillness into an urban silhouette.',
      tags: ['Commercial Concept', 'Vertical Louvers', 'Planted Terraces', 'VALE Group'],
    },
  ];

  /* Client Works Data (3D Concept Placeholder -> Final Built Output) */
  const CLIENT_WORKS = [
    {
      title: 'Cantilevered Two-Story Residence',
      category: 'Work 01 · Final Output',
      img: 'assets/works/work-01.jpg',
      desc: 'Two-story contemporary residence featuring deep flat roof slabs, exposed brick texture panels, expansive sit-out glazing, and rooftop terrace railings. (3D design view placeholder ready to pair.)',
      tags: ['Final Output', 'Two-Story', 'Brick & Plaster', '3D Pending'],
    },
    {
      title: 'Brick & Charcoal Porch Home',
      category: 'Work 02 · Final Output',
      img: 'assets/works/work-02.jpg',
      desc: 'Single-story modern residence highlighted by a crisp dark grey portal frame, textured clay-brick facade, and welcoming sit-out verandah. (3D design view placeholder ready to pair.)',
      tags: ['Final Output', 'Single-Story', 'Portal Frame', '3D Pending'],
    },
    {
      title: 'Brick-Clad Corner Elevation',
      category: 'Work 03 · Final Output',
      img: 'assets/works/work-03.jpg',
      desc: 'Side-perspective elevation highlighting warm brickwork wrapping the main living volume, cantilevered sunshades, and louvered timber windows. (3D design view placeholder ready to pair.)',
      tags: ['Final Output', 'Corner Elevation', 'Timber Louvers', '3D Pending'],
    },
    {
      title: 'Minimalist Charcoal & White Home',
      category: 'Work 04 · Final Output',
      img: 'assets/works/work-04.jpg',
      desc: 'Clean geometric single-level residence balancing crisp white plaster, dark charcoal tiled accent bays, horizontal chajjas, and rooftop parapet railing. (3D design view placeholder ready to pair.)',
      tags: ['Final Output', 'Minimalist', 'Clean Lines', '3D Pending'],
    },
    {
      title: 'Upper Terrace Courtyard Villa',
      category: 'Work 05 · Final Output',
      img: 'assets/works/work-05.jpg',
      desc: 'Two-story contemporary home combining textured grey cladding, brick-lined ground window bays, and an open upper terrace framed in slim steel railings. (3D design view placeholder ready to pair.)',
      tags: ['Final Output', 'Upper Terrace', 'Contemporary', '3D Pending'],
    },
    {
      title: 'Kerala Clay-Tile & Warm Light Home',
      category: 'Work 06 · Final Output',
      img: 'assets/works/work-06.jpg',
      desc: 'Two-story Kerala vernacular-modern home featuring pitched terracotta tile roofs, teak joinery, warm architectural uplighting, and a circular moon-gate feature wall. (3D design view placeholder ready to pair.)',
      tags: ['Final Output', 'Kerala Vernacular', 'Clay Tile Roof', '3D Pending'],
    },
  ];

  /* Service Scope Modal Data */
  const SERVICES = {
    architecture: {
      eyebrow: '01 · Core Discipline',
      title: 'Architecture',
      desc: 'From first site walk to detailed working drawings, VALE Design Studio shapes calm, climate-responsive contemporary and Kerala heritage architecture.',
      rows: [
        ['Focus', 'Residences, Villas, Heritage Restorations & Boutique Commercial'],
        ['Deliverables', 'Architectural Concepts, Spatial Plans, 3D Visualizations & GFC Sets'],
        ['Signature', 'Proportion, Deep Overhangs, Daylight & Natural Cross-Ventilation'],
      ],
      selectValue: 'Architecture',
    },
    landscape: {
      eyebrow: '02 · Core Discipline',
      title: 'Landscape Design',
      desc: 'Gardens conceived as living rooms — integrating stone hardscapes, water courts, native Kerala flora, and warm dusk architectural lighting.',
      rows: [
        ['Focus', 'Courtyards, Reflecting Ponds, Waterfalls & Arrival Gardens'],
        ['Deliverables', 'Master Landscape Plans, Planting Palettes & Lighting Layouts'],
        ['Signature', 'Basalt, Laterite, Low-Glare Bollards & Sustainable Native Ecology'],
      ],
      selectValue: 'Landscape Design',
    },
    interior: {
      eyebrow: '03 · Core Discipline',
      title: 'Interior Design',
      desc: 'Measured, tactile interiors where timber, natural stone, soft plaster, and layered amber light create quiet sanctuary at every hour.',
      rows: [
        ['Focus', 'Living Pavilions, Suites, Kitchens, Hospitality & Executive Studios'],
        ['Deliverables', 'Material Moodboards, Joinery Drawings, Furniture & Lighting Curation'],
        ['Signature', 'Warm Minimalist Palettes Built to Patinate Beautifully'],
      ],
      selectValue: 'Interior Design',
    },
    construction: {
      eyebrow: '04 · Core Discipline',
      title: 'Construction',
      desc: 'Dedicated structural execution translating drawings into durable built reality with tight supervision, craft detailing, and clean site standards.',
      rows: [
        ['Focus', 'Residential & Commercial Turnkey Building Construction'],
        ['Deliverables', 'Structural Engineering, Quantity Planning, Craft Supervision & QA'],
        ['Signature', 'Single-Point Accountability from Foundation to Finishing'],
      ],
      selectValue: 'Construction',
    },
    development: {
      eyebrow: '05 · VALE Group Wing',
      title: 'Development',
      desc: 'End-to-end project management, feasibility planning, and sustainable developments guided by the long-term stewardship of VALE Group.',
      rows: [
        ['Focus', 'Multi-Unit Projects, Boutique Developments & Turnkey Estates'],
        ['Deliverables', 'Feasibility, Scheduling, Procurement Coordination & Handover'],
        ['Signature', 'Design · Develop · Deliver Under One Integrated Roof'],
      ],
      selectValue: 'Development',
    },
  };

  /* Featured Duality Data */
  const FEATURED_MODES = {
    modern: {
      title: 'Modern living. <em>Timeless elegance.</em>',
      desc: 'Deep cantilevered concrete eaves protect floor-to-ceiling glass from monsoon rain while opening the home to reflecting pools, warm teak soffits, and evening garden glow.',
      rows: [
        ['Expression', 'Minimalist Cantilever & Glass'],
        ['Material Palette', 'Board-Formed Concrete · Teak · Dark Steel'],
        ['Climate Strategy', 'Deep Overhangs & Evaporative Water Court'],
        ['Context', 'Contemporary Residences, Kerala'],
      ],
    },
    heritage: {
      title: 'Kerala heritage. <em>Reimagined gently.</em>',
      desc: 'Carved teak eaves, terracotta Mangalore clay roofs, and sculpted verandah pillars surround warm brass lantern light and tranquil lotus water — honoring tradition with refined modern execution.',
      rows: [
        ['Expression', 'Contemporary Nalukettu & Courtyard Vernacular'],
        ['Material Palette', 'Mangalore Clay Tile · Teak · Dressed Laterite'],
        ['Climate Strategy', 'Steep Pitched Eaves & Shaded Wraparound Verandah'],
        ['Context', 'Heritage Homes & Retreats, Kerala'],
      ],
    },
  };

  /* Helpers */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let toastTimer = null;
  function showToast(msg) {
    const toast = $('#toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 3600);
  }

  /* ------------------------------------------------------------------------
     1. ARCHITECTURAL LOADING SCREEN ("VALE GROUP")
     ------------------------------------------------------------------------ */
  const preloader = $('#preloader');
  const preloaderPct = $('#preloaderPct');
  const preloaderBarFill = $('#preloaderBarFill');
  const preloaderPhase = $('#preloaderPhase');
  const preloaderSkip = $('#preloaderSkip');
  const phases = [
    [0, 'Concept & Datum'],
    [28, 'Architectural Linework'],
    [58, 'Landscape & Light'],
    [84, 'VALE Experience Ready'],
  ];
  let preloaderRAF = null;
  let preloaderDone = false;

  function finishPreloader() {
    if (preloaderDone) return;
    preloaderDone = true;
    cancelAnimationFrame(preloaderRAF);
    if (preloaderBarFill) preloaderBarFill.style.width = '100%';
    if (preloaderPct) preloaderPct.textContent = '100%';
    if (preloaderPhase) preloaderPhase.textContent = 'VALE Experience Ready';
    document.body.classList.remove('is-loading');
    document.body.classList.add('hero-ready');
    if (preloader) preloader.classList.add('is-done');
    initScrollReveals();
  }

  function runPreloader(durationMs = 2150) {
    if (!preloader) {
      finishPreloader();
      return;
    }
    if (prefersReducedMotion) {
      finishPreloader();
      return;
    }
    preloaderDone = false;
    document.body.classList.add('is-loading');
    document.body.classList.remove('hero-ready');
    preloader.classList.remove('is-done');

    // Restart logo reveal animation cleanly when replayed
    const logoImg = preloader.querySelector('.preloader-logo-img');
    if (logoImg) {
      logoImg.style.animation = 'none';
      void logoImg.getBoundingClientRect();
      logoImg.style.animation = '';
    }

    const start = performance.now();
    function tick(now) {
      if (preloaderDone) return;
      const t = Math.min((now - start) / durationMs, 1);
      // Ease-out cubic progress curve for calm architectural pacing
      const eased = 1 - Math.pow(1 - t, 3);
      const pct = Math.round(eased * 100);
      if (preloaderPct) preloaderPct.textContent = `${String(pct).padStart(2, '0')}%`;
      if (preloaderBarFill) preloaderBarFill.style.width = `${pct}%`;
      for (let i = phases.length - 1; i >= 0; i--) {
        if (pct >= phases[i][0]) {
          if (preloaderPhase) preloaderPhase.textContent = phases[i][1];
          break;
        }
      }
      if (t < 1) {
        preloaderRAF = requestAnimationFrame(tick);
      } else {
        setTimeout(finishPreloader, 240);
      }
    }
    preloaderRAF = requestAnimationFrame(tick);
  }

  if (preloaderSkip) preloaderSkip.addEventListener('click', finishPreloader);
  if (preloader) preloader.addEventListener('click', (e) => { if (e.target === preloader) finishPreloader(); });

  const replayIntroBtn = $('#replayIntroBtn');
  if (replayIntroBtn) {
    replayIntroBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'instant' });
      runPreloader(2150);
    });
  }

  /* ------------------------------------------------------------------------
     2. SCROLL REVEALS, STICKY NAV & HERO DEPTH PARALLAX
     ------------------------------------------------------------------------ */
  function initScrollReveals() {
    const items = $$('.reveal');
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    items.forEach((el) => io.observe(el));
  }

  const stickyHeader = $('#stickyHeader');
  const heroWordmark = $('#heroWordmark');
  const heroBgPhoto = $('#heroBgPhoto');
  const heroFgCutout = $('#heroFgCutout');
  const heroPanel = $('#home');

  let scrollTicking = false;
  function onScroll() {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      // Toggle sticky floating pill header
      if (stickyHeader && heroPanel) {
        const threshold = heroPanel.offsetHeight * 0.62;
        stickyHeader.classList.toggle('is-visible', y > threshold);
      }
      // Active section link highlight in sticky nav
      const sections = ['philosophy', 'services', 'studies', 'works', 'plans', 'connect'];
      let current = '';
      for (const id of sections) {
        const sec = document.getElementById(id);
        if (sec && sec.getBoundingClientRect().top <= 180) current = id;
      }
      if (stickyHeader) {
        $$('nav a', stickyHeader).forEach((a) => {
          a.classList.toggle('is-active', a.getAttribute('href') === `#${current}`);
        });
      }
      // Subtle 3-plane parallax inside Hero on desktop/tablet (skip on narrow mobile for clean framing)
      if (!prefersReducedMotion && window.innerWidth > 720 && heroPanel && y < heroPanel.offsetHeight * 1.15) {
        const p = y / heroPanel.offsetHeight;
        if (heroWordmark) heroWordmark.style.transform = `translate3d(0, ${p * 86}px, 0)`;
        if (heroBgPhoto) heroBgPhoto.style.transform = `scale(1.02) translate3d(0, calc(4.5% + ${p * 20}px), 0)`;
        if (heroFgCutout) heroFgCutout.style.transform = `scale(1.02) translate3d(0, calc(4.5% + ${p * 20}px), 0)`;
      } else if (window.innerWidth <= 720) {
        if (heroWordmark) heroWordmark.style.transform = '';
        if (heroBgPhoto) heroBgPhoto.style.transform = '';
        if (heroFgCutout) heroFgCutout.style.transform = '';
      }
      scrollTicking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  /* Mobile Drawer */
  const mobileMenuBtn = $('#mobileMenuBtn');
  const mobileDrawer = $('#mobileDrawer');
  const mobileDrawerClose = $('#mobileDrawerClose');

  function setDrawer(open) {
    if (!mobileDrawer) return;
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('modal-open', open);
  }
  if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', () => setDrawer(true));
  if (mobileDrawerClose) mobileDrawerClose.addEventListener('click', () => setDrawer(false));
  $$('#mobileDrawer a').forEach((a) => a.addEventListener('click', () => setDrawer(false)));

  /* ------------------------------------------------------------------------
     3. DESIGN STUDIES FILTER & FEATURED DUALITY TOGGLE
     ------------------------------------------------------------------------ */
  $$('.filter-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      const grid = $('#studiesGrid');
      if (grid) grid.classList.toggle('is-filtered', filter !== 'all');
      $$('.filter-pill').forEach((b) => b.classList.toggle('is-active', b === btn));
      $$('.study-card').forEach((card) => {
        const show = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !show);
        if (show) card.classList.add('is-in');
      });
    });
  });

  const featuredTitle = $('#featuredTitle');
  const featuredDesc = $('#featuredDesc');
  const featuredDetails = $('#featuredDetails');
  $$('[data-featured-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.featuredMode;
      const data = FEATURED_MODES[mode];
      if (!data) return;
      $$('[data-featured-mode]').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      $$('[data-featured-img]').forEach((img) => {
        img.classList.toggle('is-active', img.dataset.featuredImg === mode);
      });
      if (featuredTitle) featuredTitle.innerHTML = data.title;
      if (featuredDesc) featuredDesc.textContent = data.desc;
      if (featuredDetails) {
        featuredDetails.innerHTML = data.rows
          .map(([k, v]) => `<div class="featured-detail-row"><span>${k}</span><span>${v}</span></div>`)
          .join('');
      }
    });
  });

  /* ------------------------------------------------------------------------
     4. INTERACTIVE SPATIAL FLOOR PLAN SCHEDULE
     ------------------------------------------------------------------------ */
  const planNoteText = $('#planNoteText');
  $$('.plan-spec-row').forEach((row) => {
    const activate = () => {
      $$('.plan-spec-row').forEach((r) => r.classList.toggle('is-active', r === row));
      if (planNoteText && row.dataset.note) planNoteText.textContent = row.dataset.note;
    };
    row.addEventListener('mouseenter', activate);
    row.addEventListener('click', activate);
  });

  /* ------------------------------------------------------------------------
     5. MODALS: LIGHTBOX, SERVICE DETAIL & CONSULTATION
     ------------------------------------------------------------------------ */
  function openModal(modal) {
    if (!modal) return;
    setDrawer(false);
    modal.classList.add('is-open');
    document.body.classList.add('modal-open');
  }
  function closeAllModals() {
    $$('.modal-backdrop').forEach((m) => m.classList.remove('is-open'));
    document.body.classList.remove('modal-open');
  }

  $$('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeAllModals();
    });
  });
  $$('[data-close-modal]').forEach((btn) => btn.addEventListener('click', closeAllModals));

  /* Lightbox Logic */
  const lightboxModal = $('#lightboxModal');
  const lightboxImg = $('#lightboxImg');
  const lightboxBadge = $('#lightboxBadge');
  const lightboxTitle = $('#lightboxTitle');
  const lightboxDesc = $('#lightboxDesc');
  const lightboxTags = $('#lightboxTags');
  const lightboxNav = $('#lightboxNav');
  let activeStudyIndex = 0;
  let activeLightboxList = STUDIES;

  function renderStudy(index, list = activeLightboxList) {
    activeLightboxList = list;
    activeStudyIndex = (index + list.length) % list.length;
    const item = list[activeStudyIndex];
    if (lightboxImg) {
      lightboxImg.src = item.img;
      lightboxImg.alt = item.title;
    }
    if (lightboxBadge) lightboxBadge.textContent = item.category;
    if (lightboxTitle) lightboxTitle.textContent = item.title;
    if (lightboxDesc) lightboxDesc.textContent = item.desc;
    if (lightboxTags) {
      lightboxTags.innerHTML = item.tags.map((t) => `<span class="capability-tag">${t}</span>`).join('');
    }
    if (lightboxNav) lightboxNav.style.display = 'flex';
  }

  $$('.study-card').forEach((card) => {
    card.addEventListener('click', () => {
      renderStudy(Number(card.dataset.studyIndex || 0), STUDIES);
      openModal(lightboxModal);
    });
  });

  /* Client Works Mode Toggle & Lightbox */
  const worksGrid = $('#worksGrid');
  $$('[data-works-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.worksMode;
      $$('[data-works-mode]').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      if (worksGrid) worksGrid.classList.toggle('is-output-only', mode === 'final');
    });
  });

  $$('[data-open-work]').forEach((btn) => {
    btn.addEventListener('click', () => {
      renderStudy(Number(btn.dataset.openWork || 0), CLIENT_WORKS);
      openModal(lightboxModal);
    });
  });
  $$('.work-slot-final').forEach((slot) => {
    slot.style.cursor = 'pointer';
    slot.addEventListener('click', () => {
      const card = slot.closest('.work-pair-card');
      renderStudy(Number(card?.dataset.workIndex || 0), CLIENT_WORKS);
      openModal(lightboxModal);
    });
  });

  const lightboxPrev = $('#lightboxPrev');
  const lightboxNext = $('#lightboxNext');
  if (lightboxPrev) lightboxPrev.addEventListener('click', () => renderStudy(activeStudyIndex - 1));
  if (lightboxNext) lightboxNext.addEventListener('click', () => renderStudy(activeStudyIndex + 1));

  /* Floor Plan Plate Zoom */
  const planZoomBtn = $('#planZoomBtn');
  if (planZoomBtn) {
    planZoomBtn.addEventListener('click', () => {
      if (lightboxImg) {
        lightboxImg.src = 'assets/floor-plan.jpg';
        lightboxImg.alt = 'Top-down 3D architectural floor plan render of courtyard villa';
      }
      if (lightboxBadge) lightboxBadge.textContent = 'Spatial Plate 01';
      if (lightboxTitle) lightboxTitle.textContent = 'Courtyard Residence Study';
      if (lightboxDesc) {
        lightboxDesc.textContent = 'Illustrative single-level villa study organized around an open-air water courtyard, shaded timber deck, open social spine, and separated bedroom suites. Final planning adapts to exact site geometry and bylaws.';
      }
      if (lightboxTags) {
        lightboxTags.innerHTML = ['162 m² Concept', 'Passive Cooling', 'Central Courtyard', 'Single-Level']
          .map((t) => `<span class="capability-tag">${t}</span>`)
          .join('');
      }
      if (lightboxNav) lightboxNav.style.display = 'none';
      openModal(lightboxModal);
    });
  }

  /* Service Scope Modal */
  const serviceModal = $('#serviceModal');
  const serviceModalEyebrow = $('#serviceModalEyebrow');
  const serviceModalTitle = $('#serviceModalTitle');
  const serviceModalDesc = $('#serviceModalDesc');
  const serviceModalList = $('#serviceModalList');
  const serviceModalCta = $('#serviceModalCta');
  let selectedServiceForForm = 'Architecture';

  $$('[data-service-id]').forEach((card) => {
    card.addEventListener('click', () => {
      const data = SERVICES[card.dataset.serviceId];
      if (!data) return;
      selectedServiceForForm = data.selectValue;
      if (serviceModalEyebrow) serviceModalEyebrow.textContent = data.eyebrow;
      if (serviceModalTitle) serviceModalTitle.textContent = data.title;
      if (serviceModalDesc) serviceModalDesc.textContent = data.desc;
      if (serviceModalList) {
        serviceModalList.innerHTML = data.rows
          .map(([k, v]) => `<div class="featured-detail-row"><span>${k}</span><span>${v}</span></div>`)
          .join('');
      }
      openModal(serviceModal);
    });
  });

  const consultModal = $('#consultModal');
  const consultForm = $('#consultForm');
  const consultFormContainer = $('#consultFormContainer');
  const consultSuccess = $('#consultSuccess');
  const consultSuccessCopy = $('#consultSuccessCopy');
  const cService = $('#cService');

  function openConsult(preselect) {
    if (consultFormContainer) consultFormContainer.hidden = false;
    if (consultSuccess) consultSuccess.hidden = true;
    if (preselect && cService) cService.value = preselect;
    openModal(consultModal);
  }

  $$('[data-open-consult]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openConsult();
    });
  });
  if (serviceModalCta) {
    serviceModalCta.addEventListener('click', () => {
      closeAllModals();
      setTimeout(() => openConsult(selectedServiceForForm), 120);
    });
  }

  /* Consultation Form Submit (honest client-side preview flow without fake backend) */
  if (consultForm) {
    consultForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = ($('#cName')?.value || '').trim();
      const phone = ($('#cPhone')?.value || '').trim();
      const service = cService?.value || 'Architecture';
      const loc = ($('#cLocation')?.value || '').trim() || 'Kerala';

      if (!name || !phone) {
        showToast('Please enter both your name and phone / WhatsApp number.');
        return;
      }

      if (consultFormContainer) consultFormContainer.hidden = true;
      if (consultSuccess) consultSuccess.hidden = false;
      if (consultSuccessCopy) {
        consultSuccessCopy.textContent = `Thank you, ${name}. Your ${service} brief for ${loc} (${phone}) is ready. Connect this form to email or WhatsApp in script.js to receive live submissions automatically.`;
      }
      consultForm.reset();
    });
  }

  /* Keyboard shortcuts (Escape / ArrowLeft / ArrowRight) */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllModals();
      setDrawer(false);
    } else if (lightboxModal?.classList.contains('is-open') && lightboxNav?.style.display !== 'none') {
      if (e.key === 'ArrowRight') renderStudy(activeStudyIndex + 1);
      if (e.key === 'ArrowLeft') renderStudy(activeStudyIndex - 1);
    }
  });

  /* ------------------------------------------------------------------------
     6. CENTRALIZED SOCIAL MEDIA & CONTACT HYDRATION
     ------------------------------------------------------------------------ */
  const emailLink = $('#contactEmailLink');
  if (emailLink) {
    emailLink.textContent = SITE_CONFIG.email;
    emailLink.href = `mailto:${SITE_CONFIG.email}`;
  }
  const phoneLink = $('#contactPhoneLink');
  if (phoneLink) {
    phoneLink.textContent = SITE_CONFIG.phoneDisplay;
    if (SITE_CONFIG.phoneHref) {
      phoneLink.href = SITE_CONFIG.phoneHref;
      phoneLink.removeAttribute('data-open-consult');
    }
  }

  $$('[data-handle]').forEach((el) => {
    const key = el.dataset.handle;
    if (SITE_CONFIG.socials[key]) el.textContent = SITE_CONFIG.socials[key].handle;
  });

  $$('[data-social-link]').forEach((el) => {
    const key = el.dataset.socialLink;
    const info = SITE_CONFIG.socials[key];
    if (!info) return;
    if (info.url) {
      el.setAttribute('href', info.url);
      el.setAttribute('target', '_blank');
      el.setAttribute('rel', 'noopener noreferrer');
    } else {
      el.addEventListener('click', (e) => {
        // Keep hash jump when clicking header/hero quick anchor; toast clearly
        if (el.closest('#connect') || el.closest('footer') || el.closest('.site-header')) {
          e.preventDefault();
          showToast(`${info.label} (${info.handle}) — add live URL in SITE_CONFIG inside script.js.`);
        }
      });
    }
  });

  function copySocialHandle(key) {
    const info = SITE_CONFIG.socials[key];
    if (!info) return;
    const txt = info.handle;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(txt).then(
        () => showToast(`Copied ${info.label} handle: ${txt}`),
        () => showToast(`${info.label} handle: ${txt}`)
      );
    } else {
      showToast(`${info.label} handle: ${txt}`);
    }
  }

  $$('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', () => copySocialHandle(btn.dataset.copy));
  });
  const copyMainHandleBtn = $('#copyMainHandleBtn');
  if (copyMainHandleBtn) {
    copyMainHandleBtn.addEventListener('click', () => copySocialHandle('instagram'));
  }

  /* Kick off loading screen on initial load */
  runPreloader(2150);
})();
