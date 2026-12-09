/**
 * Portfolio Interactive Controller — Yasham Amar Mundada
 * Handles: KPI Counters, Expandable Experience Timeline, Filterable Projects,
 * STAR Detail Modal, Full-Screen Zoomable Lightbox, Tabbed Skills, Publications,
 * Scroll-Spy Navigation & Reveal Animations.
 */
(function initPortfolioApp() {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  /* ========================================================================
     Minimal Confidential Placeholder Renderer
     ======================================================================== */
  function renderPlaceholderCard(ph) {
    return `
      <div class="placeholder-card minimal">
        <div class="placeholder-lock" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
        </div>
        <div class="placeholder-badge">${ph.badge}</div>
        <p class="placeholder-sub">${ph.subtitle}</p>
      </div>
    `;
  }

  /* ========================================================================
     Toast Notification Helper
     ======================================================================== */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
  }

  /* ========================================================================
     1. Animated KPI Counters
     ======================================================================== */
  function animateCounters() {
    const counters = document.querySelectorAll('[data-counter]');
    if (!counters.length) return;

    const runCounter = (el) => {
      const target = parseFloat(el.dataset.counter);
      const suffix = el.dataset.suffix || '';
      const duration = 1200;
      const start = performance.now();

      function step(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(target * eased);
        el.innerHTML = `${current}<span class="kpi-unit">${suffix}</span>`;
        if (progress < 1) {
          requestAnimationFrame(step);
        }
      }
      requestAnimationFrame(step);
    };

    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            runCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.35 });
      counters.forEach((c) => obs.observe(c));
    } else {
      counters.forEach(runCounter);
    }
  }

  /* ========================================================================
     2. Global High-Res Lightbox Modal
     ======================================================================== */
  const lightboxEl = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbCaption = document.getElementById('lightbox-caption');
  const lbCounter = document.getElementById('lightbox-counter');
  const lbPrev = document.getElementById('lightbox-prev');
  const lbNext = document.getElementById('lightbox-next');
  const lbZoomBtn = document.getElementById('lightbox-zoom');
  const lbCloseBtn = document.getElementById('lightbox-close');

  let lbItems = [];
  let lbIndex = 0;

  function openLightbox(items, index = 0) {
    if (!items || !items.length) return;
    lbItems = items;
    lbIndex = index;
    updateLightboxSlide();
    lightboxEl.classList.add('open');
    lightboxEl.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
  }

  function updateLightboxSlide() {
    const item = lbItems[lbIndex];
    lbImg.classList.remove('zoomed');
    lbImg.src = item.src;
    lbImg.alt = item.alt || item.caption || 'High resolution engineering visual';
    lbCaption.textContent = item.caption || '';
    lbCounter.textContent = `${lbIndex + 1} / ${lbItems.length}`;
    const multi = lbItems.length > 1;
    lbPrev.classList.toggle('hidden', !multi);
    lbNext.classList.toggle('hidden', !multi);
  }

  function closeLightbox() {
    lightboxEl.classList.remove('open');
    lightboxEl.setAttribute('aria-hidden', 'true');
    lbImg.classList.remove('zoomed');
    // Keep body scroll locked if project modal is still open underneath
    const projectModal = document.getElementById('project-modal');
    if (!projectModal || !projectModal.classList.contains('open')) {
      document.body.classList.remove('modal-open');
    }
  }

  if (lbPrev) {
    lbPrev.addEventListener('click', () => {
      lbIndex = (lbIndex - 1 + lbItems.length) % lbItems.length;
      updateLightboxSlide();
    });
  }
  if (lbNext) {
    lbNext.addEventListener('click', () => {
      lbIndex = (lbIndex + 1) % lbItems.length;
      updateLightboxSlide();
    });
  }
  if (lbZoomBtn) {
    lbZoomBtn.addEventListener('click', () => lbImg.classList.toggle('zoomed'));
  }
  if (lbImg) {
    lbImg.addEventListener('click', () => lbImg.classList.toggle('zoomed'));
  }
  if (lbCloseBtn) {
    lbCloseBtn.addEventListener('click', closeLightbox);
  }
  if (lightboxEl) {
    lightboxEl.addEventListener('click', (e) => {
      if (e.target === lightboxEl) closeLightbox();
    });
  }

  /* ========================================================================
     3. Render Interactive Experience Timeline
     ======================================================================== */
  const timelineContainer = document.getElementById('experience-timeline');

  function renderTimeline() {
    if (!timelineContainer) return;

    timelineContainer.innerHTML = data.experience.map((exp, expIdx) => {
      const pillsHtml = exp.metricPills.map((p) =>
        `<span class="metric-pill ${p.tone || ''}">${p.text}</span>`
      ).join('');

      const bulletsHtml = exp.bullets.map((b) => `<li>${b}</li>`).join('');

      let mediaHtml = '';
      if (exp.media && exp.media.length > 0) {
        const thumbs = exp.media.map((m, mIdx) => `
          <div class="media-thumb" role="button" tabindex="0"
               data-lb-group="exp-${expIdx}" data-lb-idx="${mIdx}"
               aria-label="Inspect ${m.alt}">
            <div class="media-thumb-stage">
              <img src="${m.src}" alt="${m.alt}" loading="lazy" decoding="async" />
            </div>
            <span class="media-zoom-badge">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
              ZOOM
            </span>
            <div class="media-caption">${m.caption}</div>
          </div>
        `).join('');
        mediaHtml = `<div class="media-grid ${exp.media.length === 1 ? 'single' : ''}">${thumbs}</div>`;
      } else if (exp.placeholder) {
        mediaHtml = renderPlaceholderCard(exp.placeholder);
      }

      return `
        <article class="timeline-item ${exp.current ? 'current' : ''} ${exp.expandedByDefault ? 'expanded' : ''} reveal" data-exp-id="${exp.id}">
          <span class="timeline-node" aria-hidden="true"></span>
          <button type="button" class="timeline-header" aria-expanded="${exp.expandedByDefault ? 'true' : 'false'}">
            <div>
              <div class="timeline-meta-row">
                <span class="timeline-date">${exp.period}</span>
                <span class="timeline-location">${exp.location}</span>
              </div>
              <h3 class="timeline-role">${exp.role}</h3>
              <div class="timeline-company">${exp.company}</div>
              <div class="timeline-highlights-preview">${pillsHtml}</div>
            </div>
            <span class="timeline-chevron" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="6 9 12 15 18 9"/></svg>
            </span>
          </button>
          <div class="timeline-body">
            <div class="timeline-body-grid">
              <ul class="impact-list">${bulletsHtml}</ul>
              <div>${mediaHtml}</div>
            </div>
          </div>
        </article>
      `;
    }).join('');

    // Accordion toggle handlers
    timelineContainer.querySelectorAll('.timeline-header').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.timeline-item');
        const willExpand = !item.classList.contains('expanded');
        item.classList.toggle('expanded', willExpand);
        btn.setAttribute('aria-expanded', String(willExpand));
      });
    });

    // Bind lightbox on timeline media
    timelineContainer.querySelectorAll('.media-thumb[data-lb-group]').forEach((thumb) => {
      const openHandler = () => {
        const expIdx = parseInt(thumb.dataset.lbGroup.replace('exp-', ''), 10);
        const mIdx = parseInt(thumb.dataset.lbIdx, 10);
        openLightbox(data.experience[expIdx].media, mIdx);
      };
      thumb.addEventListener('click', openHandler);
      thumb.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openHandler();
        }
      });
    });

    // Expand All / Collapse All toggle
    const toggleAllBtn = document.getElementById('toggle-all-exp');
    if (toggleAllBtn) {
      let allExpanded = false;
      toggleAllBtn.addEventListener('click', () => {
        allExpanded = !allExpanded;
        timelineContainer.querySelectorAll('.timeline-item').forEach((item) => {
          item.classList.toggle('expanded', allExpanded);
          const header = item.querySelector('.timeline-header');
          if (header) header.setAttribute('aria-expanded', String(allExpanded));
        });
        toggleAllBtn.textContent = allExpanded ? 'Collapse All' : 'Expand All';
      });
    }
  }

  /* ========================================================================
     4. Filterable Projects Gallery + STAR Detail Modal
     ======================================================================== */
  const filterBar = document.getElementById('project-filters');
  const projectsGrid = document.getElementById('projects-grid');
  const projectModal = document.getElementById('project-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalOrg = document.getElementById('modal-org');
  const modalBody = document.getElementById('modal-body');
  const modalClose = document.getElementById('modal-close');

  const CATEGORIES = [
    'All',
    'Metal AM',
    'Materials & ICME',
    'Metrology & AI',
    'DfAM & Prototyping'
  ];

  let activeFilter = 'All';

  function renderProjectFilters() {
    if (!filterBar) return;
    filterBar.innerHTML = CATEGORIES.map((cat) => {
      const count = cat === 'All'
        ? data.projects.length
        : data.projects.filter((p) => p.categories.includes(cat)).length;
      return `
        <button type="button" class="filter-btn ${cat === activeFilter ? 'active' : ''}" data-filter="${cat}">
          ${cat}
          <span class="filter-count">${count}</span>
        </button>
      `;
    }).join('');

    filterBar.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeFilter = btn.dataset.filter;
        filterBar.querySelectorAll('.filter-btn').forEach((b) => b.classList.toggle('active', b === btn));
        applyProjectFilter();
      });
    });
  }

  function applyProjectFilter() {
    if (!projectsGrid) return;
    projectsGrid.querySelectorAll('.project-card').forEach((card) => {
      const cats = card.dataset.categories.split('|');
      const show = activeFilter === 'All' || cats.includes(activeFilter);
      card.classList.toggle('hidden-card', !show);
      if (show) card.classList.add('visible');
    });
  }

  function renderProjects() {
    if (!projectsGrid) return;
    projectsGrid.innerHTML = data.projects.map((proj) => {
      const thumbHtml = proj.thumb
        ? `
          <div class="project-thumb contain-img">
            <img src="${proj.thumb}" alt="${proj.title}" loading="lazy" decoding="async" />
            <div class="project-media-badges">
              <span class="project-tag-overlay">${proj.primaryTag}</span>
              ${proj.hasVideo ? `<span class="video-badge">▶ DEMO VIDEO</span>` : ''}
            </div>
          </div>
        `
        : `
          <div class="project-thumb placeholder-wrap">
            ${renderPlaceholderCard(proj.placeholder, true)}
          </div>
        `;

      const metricsHtml = proj.metrics.map((m, i) =>
        `<span class="metric-pill ${i === 0 ? 'cyan' : i === 1 ? 'amber' : ''}">${m}</span>`
      ).join('');

      return `
        <article class="project-card reveal" tabindex="0" role="button"
                 data-project-id="${proj.id}"
                 data-categories="${proj.categories.join('|')}"
                 aria-label="Open case study for ${proj.title}">
          ${thumbHtml}
          <div class="project-body">
            <div class="project-org">${proj.org}</div>
            <h3 class="project-title">${proj.title}</h3>
            <p class="project-excerpt">${proj.excerpt}</p>
            <div class="project-metrics">${metricsHtml}</div>
            <div class="project-footer">
              <span>Inspect STAR Case Study</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            </div>
          </div>
        </article>
      `;
    }).join('');

    projectsGrid.querySelectorAll('.project-card').forEach((card) => {
      const openHandler = () => openProjectModal(card.dataset.projectId);
      card.addEventListener('click', openHandler);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openHandler();
        }
      });
    });
  }

  function openProjectModal(projectId) {
    const proj = data.projects.find((p) => p.id === projectId);
    if (!proj || !projectModal) return;

    modalOrg.textContent = `${proj.org}  •  ${proj.categories.join(' / ')}`;
    modalTitle.textContent = proj.title;

    let videoHtml = '';
    if (proj.video) {
      videoHtml = `
        <div class="modal-video-wrap">
          <video controls playsinline preload="none" poster="${proj.video.poster}">
            <source src="${proj.video.src}" type="video/mp4" />
            Your browser does not support embedded HTML5 video.
          </video>
          <div class="video-caption-bar">
            <span>${proj.video.caption}</span>
            <span class="mono text-amber">MP4 // LIVE HARDWARE</span>
          </div>
        </div>
      `;
    }

    let galleryHtml = '';
    if (proj.media && proj.media.length > 0) {
      galleryHtml = `
        <div>
          <div class="section-kicker" style="margin-bottom: 12px;">Technical Figures &amp; Characterization Media (Click to Zoom)</div>
          <div class="media-grid">
            ${proj.media.map((m, idx) => `
              <div class="media-thumb" role="button" tabindex="0" data-modal-lb-idx="${idx}">
                <div class="media-thumb-stage">
                  <img src="${m.src}" alt="${m.alt}" loading="lazy" decoding="async" />
                </div>
                <span class="media-zoom-badge">ZOOM</span>
                <div class="media-caption">${m.caption}</div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    } else if (proj.placeholder) {
      galleryHtml = renderPlaceholderCard(proj.placeholder);
    }

    const toolsHtml = proj.star.tools.map((t) => `<span class="spec-chip">${t}</span>`).join('');
    const resultsHtml = proj.star.results.map((r) => `<li>${r}</li>`).join('');

    modalBody.innerHTML = `
      ${videoHtml}
      <div class="star-grid">
        <div class="star-card">
          <div class="star-label"><span class="star-badge">S</span> Situation / Challenge</div>
          <p>${proj.star.situation}</p>
        </div>
        <div class="star-card">
          <div class="star-label"><span class="star-badge">T</span> Technical Approach</div>
          <p>${proj.star.approach}</p>
        </div>
        <div class="star-card full">
          <div class="star-label"><span class="star-badge">A</span> Tools, Systems &amp; Methods</div>
          <div class="tools-wrap">${toolsHtml}</div>
        </div>
        <div class="star-card full amber-star">
          <div class="star-label"><span class="star-badge">R</span> Quantified Engineering Results</div>
          <ul class="results-list">${resultsHtml}</ul>
        </div>
      </div>
      ${galleryHtml}
    `;

    // Bind lightbox on modal images
    modalBody.querySelectorAll('[data-modal-lb-idx]').forEach((el) => {
      const openImg = () => openLightbox(proj.media, parseInt(el.dataset.modalLbIdx, 10));
      el.addEventListener('click', openImg);
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openImg();
        }
      });
    });

    projectModal.classList.add('open');
    projectModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    projectModal.querySelector('.modal-dialog').scrollTop = 0;
  }

  function closeProjectModal() {
    if (!projectModal) return;
    // Pause any playing video inside modal
    projectModal.querySelectorAll('video').forEach((v) => v.pause());
    projectModal.classList.remove('open');
    projectModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  }

  if (modalClose) modalClose.addEventListener('click', closeProjectModal);
  if (projectModal) {
    projectModal.addEventListener('click', (e) => {
      if (e.target === projectModal) closeProjectModal();
    });
  }

  /* ========================================================================
     5. Tabbed Technical Skills Matrix
     ======================================================================== */
  const skillsTabs = document.getElementById('skills-tabs');
  const skillsGrid = document.getElementById('skills-grid');
  let activeSkillTab = 'all';

  const SKILL_ICONS = {
    characterization: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><circle cx="11" cy="11" r="3"/></svg>',
    'am-processes': '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    'icme-cad': '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>',
    'programming-ai': '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>'
  };

  function renderSkills() {
    if (!skillsTabs || !skillsGrid) return;

    const tabs = [
      { id: 'all', label: 'All Capabilities' },
      ...data.skills.map((s) => ({ id: s.id, label: s.title.split(' & ')[0] }))
    ];

    skillsTabs.innerHTML = tabs.map((t) => `
      <button type="button" class="skill-tab-btn ${t.id === activeSkillTab ? 'active' : ''}" data-skill-tab="${t.id}">
        ${t.label}
      </button>
    `).join('');

    skillsTabs.querySelectorAll('.skill-tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeSkillTab = btn.dataset.skillTab;
        renderSkillsGrid();
        skillsTabs.querySelectorAll('.skill-tab-btn').forEach((b) => b.classList.toggle('active', b === btn));
      });
    });

    renderSkillsGrid();
  }

  function renderSkillsGrid() {
    const visibleSkills = activeSkillTab === 'all'
      ? data.skills
      : data.skills.filter((s) => s.id === activeSkillTab);

    skillsGrid.classList.toggle('single-col', visibleSkills.length === 1);

    skillsGrid.innerHTML = visibleSkills.map((cat) => `
      <div class="skill-category-card">
        <div class="skill-cat-header">
          <div class="skill-cat-title-wrap">
            <span class="skill-icon-box ${cat.accent === 'amber' ? 'amber' : ''}">
              ${SKILL_ICONS[cat.id] || ''}
            </span>
            <div>
              <h3 class="skill-cat-title">${cat.title}</h3>
              <div class="skill-cat-code">${cat.code}</div>
            </div>
          </div>
          <span class="metric-pill ${cat.accent}">${cat.items.length} Tools</span>
        </div>
        <div class="skill-items-wrap">
          ${cat.items.map((item) => `
            <span class="skill-pill ${cat.accent === 'amber' ? 'amber-dot' : ''}">
              <span class="dot" aria-hidden="true"></span>
              ${item}
            </span>
          `).join('')}
        </div>
        ${cat.showcaseMedia && activeSkillTab === cat.id ? `
          <div style="margin-top: 18px; max-width: 440px;">
            <div class="media-thumb" role="button" tabindex="0" data-skill-showcase="${cat.id}">
              <div class="media-thumb-stage">
                <img src="${cat.showcaseMedia.src}" alt="${cat.showcaseMedia.caption}" loading="lazy" />
              </div>
              <span class="media-zoom-badge">ZOOM</span>
              <div class="media-caption">${cat.showcaseMedia.caption}</div>
            </div>
          </div>
        ` : ''}
      </div>
    `).join('');

    skillsGrid.querySelectorAll('[data-skill-showcase]').forEach((el) => {
      const cat = data.skills.find((s) => s.id === el.dataset.skillShowcase);
      if (cat && cat.showcaseMedia) {
        el.addEventListener('click', () => openLightbox([cat.showcaseMedia], 0));
      }
    });
  }

  /* ========================================================================
     6. Research Publications
     ======================================================================== */
  const pubList = document.getElementById('publications-list');

  function renderPublications() {
    if (!pubList) return;
    pubList.innerHTML = data.publications.map((pub, idx) => `
      <article class="pub-card reveal">
        <div class="pub-year-box">
          <span class="pub-year">${pub.year}</span>
          <span class="pub-index">PUB-0${idx + 1}</span>
        </div>
        <div>
          <div style="margin-bottom: 6px;">
            <span class="metric-pill cyan">${pub.badge}</span>
          </div>
          <h3 class="pub-title">${pub.title}</h3>
          <p class="pub-authors">${pub.authorsHtml}</p>
          <div class="pub-venue">${pub.venue}</div>
        </div>
        <div class="pub-actions">
          <button type="button" class="btn btn-ghost btn-sm" data-copy-cit="${idx}" title="Copy formatted citation">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
            Cite
          </button>
          <a class="btn btn-secondary btn-sm" href="${pub.url}" target="_blank" rel="noopener noreferrer">
            Paper
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
          </a>
        </div>
      </article>
    `).join('');

    pubList.querySelectorAll('[data-copy-cit]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const pub = data.publications[parseInt(btn.dataset.copyCit, 10)];
        try {
          await navigator.clipboard.writeText(pub.citationText);
          showToast('Citation copied to clipboard');
        } catch {
          showToast('Copy unavailable — use link to view paper');
        }
      });
    });
  }

  /* ========================================================================
     6b. Beyond Engineering — Hobbies & Artwork Gallery
     ======================================================================== */
  const hobbiesGrid = document.getElementById('hobbies-grid');

  function renderHobbies() {
    if (!hobbiesGrid || !data.hobbies) return;
    hobbiesGrid.innerHTML = data.hobbies.map((item, idx) => `
      <article class="hobby-card ${item.featured ? 'hobby-featured' : ''} reveal" role="button" tabindex="0"
               data-hobby-idx="${idx}"
               aria-label="Inspect ${item.title} in lightbox">
        <div class="hobby-img-wrap">
          <img src="${item.src}" alt="${item.alt}" loading="lazy" decoding="async" />
          <span class="media-zoom-badge">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
            VIEW
          </span>
        </div>
        <div class="hobby-meta">
          <div class="hobby-medium">${item.medium}</div>
          <h3 class="hobby-title">${item.title}</h3>
        </div>
      </article>
    `).join('');

    hobbiesGrid.querySelectorAll('.hobby-card').forEach((card) => {
      const openArt = () => openLightbox(data.hobbies, parseInt(card.dataset.hobbyIdx, 10));
      card.addEventListener('click', openArt);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openArt();
        }
      });
    });
  }

  /* ========================================================================
     7. Global Keyboard Navigation (ESC, Arrows) & Nav Scroll-Spy
     ======================================================================== */
  document.addEventListener('keydown', (e) => {
    if (lightboxEl && lightboxEl.classList.contains('open')) {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft' && lbItems.length > 1) {
        lbIndex = (lbIndex - 1 + lbItems.length) % lbItems.length;
        updateLightboxSlide();
      }
      if (e.key === 'ArrowRight' && lbItems.length > 1) {
        lbIndex = (lbIndex + 1) % lbItems.length;
        updateLightboxSlide();
      }
      return;
    }
    if (projectModal && projectModal.classList.contains('open') && e.key === 'Escape') {
      closeProjectModal();
    }
  });

  // Navbar scrolled state & mobile drawer
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');

  window.addEventListener('scroll', () => {
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 24);
  }, { passive: true });

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(open));
    });
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Scroll-spy for nav active state
  function initScrollSpy() {
    const sections = document.querySelectorAll('section[id]');
    const links = document.querySelectorAll('.nav-link[href^="#"]');
    if (!sections.length || !links.length || !('IntersectionObserver' in window)) return;

    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          links.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${id}`));
        }
      });
    }, { rootMargin: '-38% 0px -52% 0px' });

    sections.forEach((s) => obs.observe(s));
  }

  // Scroll reveal observer
  function initReveal() {
    const els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('visible'));
      return;
    }
    const obs = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    els.forEach((el) => obs.observe(el));
  }

  // Boot all sections
  renderTimeline();
  renderProjectFilters();
  renderProjects();
  renderSkills();
  renderPublications();
  renderHobbies();
  animateCounters();
  initScrollSpy();
  initReveal();
})();
