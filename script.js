/* ============================================================
   script.js — Portfolio Rendering Engine
   Reads from data.js and builds every section dynamically.
   No external libraries used.
   ============================================================ */

'use strict';

document.addEventListener('DOMContentLoaded', function () {

  // Run all renderers in order
  // Section order: Hero → About → Skills → Strongest Achievements →
  // Achievements → Leadership → Community → Competition → Recommendations
  renderNav();
  renderHero();
  renderAbout();
  renderSkills();
  renderStrongestAchievements();
  renderAchievements();
  renderAviationStats();
  renderLeadership();
  renderCommunityService();
  renderCompetitionJourney();
  renderTeacherRecommendations();
  renderJourneyCarousel();
  renderFooter();

  // Initialise interactive behaviours
  initScrollReveal();
  initCardTilt();
  initNavScroll();
  initMobileNav();
  initModalClose();
  initPlaneScroll();
  initLightbox();

});


/* ============================================================
   HELPER UTILITIES
   ============================================================ */

/**
 * Returns an img element if path exists, otherwise a styled placeholder.
 * @param {string} src - image path from data.js
 * @param {string} altText - alt attribute
 * @param {string} extraClass - additional CSS class on the wrapper div
 */
function imageOrPlaceholder(src, altText, extraClass) {
  if (src && src.trim() !== '') {
    const img = document.createElement('img');
    img.src = src;
    img.alt = altText || '';
    if (extraClass) img.className = extraClass;
    return img;
  } else {
    const ph = document.createElement('div');
    ph.className = extraClass || 'image-placeholder';
    ph.textContent = 'Add your photo here';
    return ph;
  }
}

/** Safely gets a string value; returns fallback if empty or undefined. */
function safe(value, fallback) {
  return (value && value.trim && value.trim() !== '') ? value : (fallback || '');
}

/** Creates a DOM element with optional class and inner text. */
function el(tag, className, text) {
  const e = document.createElement(tag);
  if (className) e.className = className;
  if (text !== undefined) e.textContent = text;
  return e;
}


/* ============================================================
   NAVIGATION
   ============================================================ */
function renderNav() {
  const logo = document.getElementById('nav-logo');
  if (!logo) return;
  const name = safe(studentInfo.name, 'Portfolio');
  const initials = name.replace(/\[.*?\]/g, '').trim().split(' ')
    .filter(Boolean).map(w => w[0]).join('').toUpperCase().slice(0, 2);
  logo.textContent = initials || '●';
}


/* ============================================================
   HERO SECTION
   ============================================================ */
function renderHero() {
  const section = document.getElementById('hero');
  if (!section) return;

  section.innerHTML = `
    <div class="hero-backdrop"></div>
    <p class="hero-eyebrow">${safe(studentInfo.school, '[School Name Here]')}</p>
    <h1 class="hero-name">${safe(studentInfo.name, '[Student Name Here]')}</h1>
    <p class="hero-tagline">${buildTagline(studentInfo.tagline)}</p>
    <p class="hero-aspiration">${safe(studentInfo.careerAspiration, '[Career Aspiration Here]')}</p>
    <p class="hero-statement">Leadership · Service · Growth</p>
    <div class="hero-scroll" aria-hidden="true">
      <div class="hero-scroll-line"></div>
      <span>Scroll</span>
    </div>
  `;
}

/** Wraps the first word of each part in <strong> for visual weight. */
function buildTagline(tagline) {
  if (!tagline) return 'Leader. Learner. Problem Solver.';
  return tagline.split('.').filter(Boolean).map(part => {
    const trimmed = part.trim();
    const words = trimmed.split(' ');
    if (words.length === 1) return `<strong>${trimmed}</strong>.`;
    return `<strong>${words[0]}</strong> ${words.slice(1).join(' ')}.`;
  }).join(' ');
}


/* ============================================================
   ABOUT ME
   ============================================================ */
function renderAbout() {
  const section = document.getElementById('about');
  if (!section) return;

  const hasImage = studentInfo.profileImage && studentInfo.profileImage.trim() !== ''
    && !studentInfo.profileImage.includes('placeholder');

  section.innerHTML = `
    <div class="about-image-wrap reveal">
      ${hasImage
        ? `<img src="${studentInfo.profileImage}" alt="Profile photo of ${safe(studentInfo.name, 'student')}" />`
        : `<div class="about-image-placeholder">Add your profile photo here</div>`
      }
    </div>
    <div class="about-text">
      <p class="section-eyebrow reveal">Who I Am</p>
      <h2 class="section-title reveal reveal-delay-1">About Me</h2>
      <p class="about-story reveal reveal-delay-2">${safe(studentInfo.personalStory, '[Insert your personal story here.]')}</p>
      <div class="about-traits reveal reveal-delay-3">
        ${buildTraitPills()}
      </div>
    </div>
  `;
}

function buildTraitPills() {
  const traits = ['Curious', 'Leader', 'Community-Oriented', 'Growth Mindset', 'Hardworking', 'Communicator'];
  return traits.map(t => `<span class="trait-pill">${t}</span>`).join('');
}


/* ============================================================
   SKILLS
   ============================================================ */
function renderSkills() {
  const section = document.getElementById('skills');
  if (!section || !studentInfo.skills || !studentInfo.skills.length) return;

  const pills = studentInfo.skills.map(skill => `
    <span class="skill-pill reveal-scale">${skill}</span>
  `).join('');

  section.innerHTML = `
    <p class="section-eyebrow reveal">Capabilities</p>
    <h2 class="section-title reveal reveal-delay-1">Skills</h2>
    <p class="section-subtitle reveal reveal-delay-2">Built through experience, not just study.</p>
    <div class="skills-cloud">${pills}</div>
  `;
}


/* ============================================================
   STRONGEST ACHIEVEMENTS PREVIEW
   ============================================================ */
function renderStrongestAchievements() {
  const section = document.getElementById('strongest-achievements');
  if (!section || !strongestAchievements || !strongestAchievements.length) return;

  const header = `
    <p class="section-eyebrow reveal">Recognition</p>
    <h2 class="section-title reveal reveal-delay-1">Strongest Achievements</h2>
    <p class="section-subtitle reveal reveal-delay-2">A record built through dedication and purpose.</p>
  `;

  const tilesHTML = strongestAchievements.map((item, i) => `
    <div class="strongest-tile reveal reveal-scale reveal-delay-${Math.min(i + 1, 5)}">
      <span class="strongest-icon" aria-hidden="true">${safe(item.icon, '★')}</span>
      <h3 class="strongest-title">${safe(item.title, '[Achievement Title]')}</h3>
      <p class="strongest-subtitle">${safe(item.subtitle, '')}</p>
      <p class="strongest-highlight">${safe(item.highlight, '[Insert achievement highlight here.]')}</p>
    </div>
  `).join('');

  section.innerHTML = header + `<div class="strongest-grid">${tilesHTML}</div>`;
}


/* ============================================================
   ACHIEVEMENTS — APPLE-STYLE INTERACTIVE EXPLORER
   ============================================================ */
function renderAchievements() {
  const section = document.getElementById('achievements');
  if (!section || !achievements || !achievements.length) return;

  // Build left-side list items
  const listItems = achievements.map((ach, i) => {
    const hasCert = ach.certificatePath && ach.certificatePath.trim() !== '';
    return `
      <div class="achieve-list-item ${i === 0 ? 'active' : ''}"
           data-index="${i}"
           role="button"
           tabindex="0"
           aria-expanded="${i === 0 ? 'true' : 'false'}"
           aria-label="View ${safe(ach.title, 'achievement')}">
        <div class="achieve-list-row">
          <span class="achieve-list-icon">${i === 0 ? '−' : '+'}</span>
          <span class="achieve-list-title">${safe(ach.title, '[Achievement Title]')}</span>
        </div>
        <div class="achieve-list-expanded ${i === 0 ? 'open' : ''}">
          <p class="achieve-expand-category">${safe(ach.category, '')}</p>
          <p class="achieve-expand-desc">${safe(ach.description, '[Insert description here.]')}</p>
          <p class="achieve-expand-org">${safe(ach.organisation, '')}${ach.date ? ' · ' + safe(ach.date, '') : ''}</p>
          ${hasCert
            ? `<button class="achieve-expand-cert" onclick="openPdfViewer('${ach.certificatePath}', '${safe(ach.title, 'Certificate')}')">📄 View Certificate</button>`
            : '<p class="achieve-expand-no-cert">Certificate coming soon</p>'
          }
        </div>
      </div>
    `;
  }).join('');

  // Right panel: image or placeholder for first item
  const firstAch = achievements[0];
  const firstRight = buildAchievePanelRight(firstAch);

  section.innerHTML = `
    <p class="section-eyebrow reveal">Honours</p>
    <h2 class="section-title reveal reveal-delay-1">Achievements</h2>
    <p class="section-subtitle reveal reveal-delay-2">Click any achievement to explore.</p>
    <div class="achieve-explorer reveal reveal-delay-3">
      <div class="achieve-explorer-left">
        <div class="achieve-list">${listItems}</div>
        <div class="achieve-nav-btns">
          <button class="achieve-nav-btn" id="achieve-up" aria-label="Previous achievement">▲</button>
          <button class="achieve-nav-btn" id="achieve-down" aria-label="Next achievement">▼</button>
        </div>
      </div>
      <div class="achieve-explorer-right" id="achieve-panel-right">
        ${firstRight}
      </div>
    </div>
  `;

  // Wire up list item clicks
  let currentIndex = 0;

  function selectItem(idx) {
    const items = section.querySelectorAll('.achieve-list-item');
    items.forEach((item, i) => {
      const expanded = item.querySelector('.achieve-list-expanded');
      const icon     = item.querySelector('.achieve-list-icon');
      const isActive = i === idx;
      item.classList.toggle('active', isActive);
      item.setAttribute('aria-expanded', isActive ? 'true' : 'false');
      expanded.classList.toggle('open', isActive);
      icon.textContent = isActive ? '−' : '+';
    });

    // Update right panel
    const panel = document.getElementById('achieve-panel-right');
    if (panel) {
      panel.classList.add('switching');
      setTimeout(() => {
        panel.innerHTML = buildAchievePanelRight(achievements[idx]);
        panel.classList.remove('switching');
      }, 220);
    }
    currentIndex = idx;
  }

  section.querySelectorAll('.achieve-list-item').forEach((item) => {
    item.addEventListener('click', function () {
      const idx = parseInt(this.getAttribute('data-index'), 10);
      selectItem(idx);
    });
    item.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectItem(parseInt(this.getAttribute('data-index'), 10));
      }
    });
  });

  // Up/down nav buttons
  document.getElementById('achieve-up')?.addEventListener('click', () => {
    selectItem(Math.max(0, currentIndex - 1));
  });
  document.getElementById('achieve-down')?.addEventListener('click', () => {
    selectItem(Math.min(achievements.length - 1, currentIndex + 1));
  });
}

function buildAchievePanelRight(ach) {
  if (!ach) return '';
  const hasImage = ach.imagePath && ach.imagePath.trim() !== '';
  const hasCert  = ach.certificatePath && ach.certificatePath.trim() !== '';

  const visual = hasImage
    ? `<img src="${ach.imagePath}" alt="${safe(ach.title, 'Achievement')}" class="achieve-panel-img expandable-img" />`
    : `<div class="achieve-panel-placeholder">
         <span class="achieve-panel-ph-icon">🏆</span>
         <span class="achieve-panel-ph-text">Add an image in data.js</span>
       </div>`;

  return `
    <div class="achieve-panel-visual">${visual}</div>
    ${hasCert
      ? `<button class="achieve-panel-cert-btn" onclick="openPdfViewer('${ach.certificatePath}', '${safe(ach.title, 'Certificate')}')">
           📄 View Full Certificate
         </button>`
      : ''
    }
  `;
}


/* ============================================================
   ACHIEVEMENT MODAL
   ============================================================ */
function openAchievementModal(index) {
  const ach = achievements[index];
  if (!ach) return;

  const overlay   = document.getElementById('modal-overlay');
  const content   = document.getElementById('modal-content');
  if (!overlay || !content) return;

  // Build image block
  const imageBlock = (ach.imagePath && ach.imagePath.trim() !== '')
    ? `<div class="modal-image-wrap">
         <img src="${ach.imagePath}" alt="${safe(ach.title, 'Achievement photo')}" />
       </div>`
    : `<div class="modal-image-wrap">
         <div class="modal-image-placeholder">Add your photo here</div>
       </div>`;

  // Build certificate block — inline PDF viewer
  const certBlock = (ach.certificatePath && ach.certificatePath.trim() !== '')
    ? `<button class="modal-cert-link" onclick="openPdfViewer('${ach.certificatePath}', '${safe(ach.title, 'Certificate')}')">
         📄 View Certificate
       </button>`
    : `<p class="modal-cert-placeholder">Certificate placeholder — add file path in data.js</p>`;

  content.innerHTML = `
    ${imageBlock}
    <div class="modal-body">
      <p class="modal-category">${safe(ach.category, 'Achievement')}</p>
      <h2 class="modal-title" id="modal-title">${safe(ach.title, '[Title]')}</h2>
      <p class="modal-meta">${safe(ach.organisation, '[Organisation]')} · ${safe(ach.date, '[Date]')}</p>

      <p class="modal-section-label">About This Achievement</p>
      <p class="modal-section-value">${safe(ach.description, '[Insert description here.]')}</p>

      <p class="modal-section-label">My Reflection</p>
      <p class="modal-section-value">${safe(ach.reflection, '[Insert reflection here.]')}</p>

      <p class="modal-section-label">What I Learned</p>
      <p class="modal-section-value">${safe(ach.learningOutcome, '[Insert learning outcome here.]')}</p>

      ${certBlock}
    </div>
  `;

  overlay.classList.add('active');
  overlay.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';

  setTimeout(() => {
    const closeBtn = document.getElementById('modal-close');
    if (closeBtn) closeBtn.focus();
  }, 100);
}

/* ============================================================
   INLINE PDF VIEWER MODAL
   ============================================================ */
/* Load PDF.js from CDN once, then reuse */
let _pdfJsReady = false;
let _pdfJsLoading = false;
let _pdfJsQueue = [];

function ensurePdfJs(callback) {
  if (_pdfJsReady) { callback(); return; }
  _pdfJsQueue.push(callback);
  if (_pdfJsLoading) return;
  _pdfJsLoading = true;

  const script = document.createElement('script');
  script.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
  script.onload = function () {
    pdfjsLib.GlobalWorkerOptions.workerSrc =
      'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
    _pdfJsReady = true;
    _pdfJsLoading = false;
    _pdfJsQueue.forEach(fn => fn());
    _pdfJsQueue = [];
  };
  document.head.appendChild(script);
}

function openPdfViewer(pdfPath, title) {
  const existing = document.getElementById('pdf-viewer-overlay');
  if (existing) existing.remove();

  const overlay = document.createElement('div');
  overlay.id = 'pdf-viewer-overlay';
  overlay.className = 'pdf-viewer-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', title || 'PDF Viewer');

  overlay.innerHTML = `
    <div class="pdf-viewer-container">
      <div class="pdf-viewer-header">
        <p class="pdf-viewer-title">${title || 'Document'}</p>
        <span class="pdf-page-info" id="pdf-page-info"></span>
        <button class="pdf-viewer-close" aria-label="Close PDF viewer">✕</button>
      </div>
      <div class="pdf-viewer-body" id="pdf-viewer-body">
        <div class="pdf-loading" id="pdf-loading">
          <div class="pdf-spinner"></div>
          <p>Loading document…</p>
        </div>
        <div class="pdf-pages-wrap" id="pdf-pages-wrap"></div>
      </div>
      <div class="pdf-scroll-hint" id="pdf-scroll-hint" style="display:none;">
        <span class="pdf-scroll-hint-icon">↓</span>
        <span>Scroll to see all pages</span>
      </div>
    </div>
  `;

  document.body.appendChild(overlay);
  document.body.style.overflow = 'hidden';
  requestAnimationFrame(() => overlay.classList.add('active'));

  overlay.querySelector('.pdf-viewer-close').addEventListener('click', closePdfViewer);
  overlay.addEventListener('click', e => { if (e.target === overlay) closePdfViewer(); });

  function onKeydown(e) {
    if (e.key === 'Escape') { closePdfViewer(); document.removeEventListener('keydown', onKeydown); }
  }
  document.addEventListener('keydown', onKeydown);

  // Render ALL pages stacked vertically
  ensurePdfJs(function () {
    pdfjsLib.getDocument(pdfPath).promise.then(function (pdf) {
      const totalPages = pdf.numPages;
      const loading    = document.getElementById('pdf-loading');
      const wrap       = document.getElementById('pdf-pages-wrap');
      const info       = document.getElementById('pdf-page-info');
      const hint       = document.getElementById('pdf-scroll-hint');
      const body       = document.getElementById('pdf-viewer-body');

      if (info) info.textContent = `${totalPages} page${totalPages > 1 ? 's' : ''}`;

      // Show scroll hint if more than 1 page
      if (totalPages > 1 && hint) {
        hint.style.display = 'flex';
        // Hide hint once user starts scrolling
        body.addEventListener('scroll', function hideHint() {
          if (body.scrollTop > 40) {
            hint.classList.add('pdf-scroll-hint-hidden');
            body.removeEventListener('scroll', hideHint);
          }
        });
      }

      // Render pages one by one sequentially
      function renderPage(num) {
        return pdf.getPage(num).then(function (page) {
          const maxWidth  = wrap ? wrap.clientWidth - 32 : 700;
          const viewport0 = page.getViewport({ scale: 1 });
          const scale     = Math.min(maxWidth / viewport0.width, 2.0);
          const viewport  = page.getViewport({ scale });

          const pageWrap = document.createElement('div');
          pageWrap.className = 'pdf-page-wrap';

          // Page number badge
          if (totalPages > 1) {
            const badge = document.createElement('div');
            badge.className = 'pdf-page-badge';
            badge.textContent = `Page ${num} of ${totalPages}`;
            pageWrap.appendChild(badge);
          }

          const canvas = document.createElement('canvas');
          canvas.className = 'pdf-canvas';
          canvas.width  = viewport.width;
          canvas.height = viewport.height;
          pageWrap.appendChild(canvas);

          // Divider between pages
          if (num < totalPages) {
            const divider = document.createElement('div');
            divider.className = 'pdf-page-divider';
            pageWrap.appendChild(divider);
          }

          wrap.appendChild(pageWrap);
          return page.render({ canvasContext: canvas.getContext('2d'), viewport }).promise;
        });
      }

      // Chain all pages in order
      let chain = Promise.resolve();
      for (let i = 1; i <= totalPages; i++) {
        const pageNum = i;
        chain = chain.then(() => renderPage(pageNum));
      }

      chain.then(() => {
        if (loading) loading.style.display = 'none';
        wrap.style.display = 'block';
      });

    }).catch(function () {
      const loading = document.getElementById('pdf-loading');
      if (loading) loading.innerHTML = '<p style="color:#ff6b6b;text-align:center;">Could not load PDF.<br>Check the file path in data.js.</p>';
    });
  });
}

function closePdfViewer() {
  const overlay = document.getElementById('pdf-viewer-overlay');
  if (!overlay) return;
  overlay.classList.remove('active');
  overlay.addEventListener('transitionend', () => {
    overlay.remove();
    // Restore scroll only if achievement modal is also closed
    if (!document.getElementById('modal-overlay')?.classList.contains('active')) {
      document.body.style.overflow = '';
    }
  }, { once: true });
}

function closeAchievementModal() {
  const overlay = document.getElementById('modal-overlay');
  if (!overlay) return;
  overlay.classList.remove('active');
  overlay.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function initModalClose() {
  const overlay  = document.getElementById('modal-overlay');
  const closeBtn = document.getElementById('modal-close');

  if (closeBtn) {
    closeBtn.addEventListener('click', closeAchievementModal);
  }

  if (overlay) {
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) closeAchievementModal();
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeAchievementModal();
  });
}


/* ============================================================
   AVIATION STATS — SCROLL-ROTATE PLANE SECTION
   ============================================================ */
function renderAviationStats() {
  const section = document.getElementById('aviation-stats');
  if (!section) return;

  section.innerHTML = `
    <div class="avstat-inner">
      <div class="avstat-plane-wrap" id="avstat-plane-wrap" aria-hidden="true">
        <img
          src="${aviationStats.planeImage || 'images/plane.png'}"
          alt="Light aircraft"
          class="avstat-plane"
          id="avstat-plane"
        />
      </div>
      <div class="avstat-numbers reveal reveal-delay-2">
        <div class="avstat-stat">
          <p class="avstat-label">Up to</p>
          <p class="avstat-value">${safe(aviationStats.instructorHours, '—')}</p>
          <p class="avstat-desc">hours with<br>an instructor</p>
        </div>
        <div class="avstat-stat">
          <p class="avstat-label">Up to</p>
          <p class="avstat-value">${safe(aviationStats.soloHours, '—')}</p>
          <p class="avstat-desc">solo flying<br>hours</p>
        </div>
        <div class="avstat-stat">
          <p class="avstat-label">Up to</p>
          <p class="avstat-value">${safe(aviationStats.totalHours, '—')}</p>
          <p class="avstat-desc">total flying<br>hours logged</p>
        </div>
      </div>
    </div>
  `;
}

function initPlaneScroll() {
  const section = document.getElementById('aviation-stats');
  const plane   = document.getElementById('avstat-plane');
  if (!section || !plane) return;

  let ticking = false;

  window.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      const rect      = section.getBoundingClientRect();
      const winH      = window.innerHeight;
      // progress: 0 when section top hits bottom of viewport, 1 when section bottom hits top
      const progress  = Math.min(1, Math.max(0,
        1 - (rect.top + rect.height * 0.3) / (winH + rect.height * 0.3)
      ));
      // Rotate from -18deg to +8deg as you scroll through
      const rotation  = -18 + progress * 26;
      plane.style.transform = `rotate(${rotation}deg) scale(1)`;
      ticking = false;
    });
  }, { passive: true });
}


/* ============================================================
   LEADERSHIP
   ============================================================ */
function renderLeadership() {
  const section = document.getElementById('leadership');
  if (!section || !leadershipRoles || !leadershipRoles.length) return;

  const cards = leadershipRoles.map((role, i) => `
    <div class="leadership-card reveal reveal-delay-${Math.min(i + 1, 5)}">
      <div class="leadership-meta">
        ${role.duration && role.duration.trim() !== '' ? `<p class="leadership-duration">${role.duration}</p>` : ''}
        <h3 class="leadership-role-title">${safe(role.title, '[Role]')}</h3>
        <p class="leadership-org">${safe(role.organisation, '[Organisation]')}</p>
      </div>
      <div class="leadership-body">
        <p class="leadership-value">${safe(role.Description, role.description || '')}</p>
      </div>
      ${role.imagePath && role.imagePath.trim() !== ''
        ? `<div class="leadership-image-wrap"><img src="${role.imagePath}" alt="${safe(role.title, 'Leadership photo')}" class="leadership-image expandable-img" /></div>`
        : `<div class="leadership-image-wrap leadership-image-placeholder">Add photo here</div>`
      }
    </div>
  `).join('');

  section.innerHTML = `
    <p class="section-eyebrow reveal">Experience</p>
    <h2 class="section-title reveal reveal-delay-1">Leadership</h2>
    <p class="section-subtitle reveal reveal-delay-2">Positions held with purpose and responsibility.</p>
    <div class="leadership-grid">${cards}</div>
  `;
}


/* ============================================================
   COMMUNITY SERVICE
   ============================================================ */
function renderCommunityService() {
  const section = document.getElementById('community');
  if (!section || !volunteerExperiences || !volunteerExperiences.length) return;

  const cards = volunteerExperiences.map((vol, i) => `
    <div class="community-card reveal reveal-delay-${Math.min(i + 1, 5)}">
      ${vol.imagePath && vol.imagePath.trim() !== ''
        ? `<img src="${vol.imagePath}" alt="${safe(vol.title, 'Volunteer activity')}" class="community-image" />`
        : `<div class="community-image-placeholder">Add your volunteer photo here</div>`
      }
      <div class="community-body">
        <p class="community-role">${safe(vol.date, '[Date]')} · ${safe(vol.role, '[Role]')}</p>
        <h3 class="community-title">${safe(vol.title, '[Event Title]')}</h3>
        <p class="community-desc">${safe(vol.description, '[Insert description here.]')}</p>
        ${vol.reflection && vol.reflection.trim() !== '' ? `<p class="community-impact">"${vol.reflection}"</p>` : ''}
      </div>
    </div>
  `).join('');

  section.innerHTML = `
    <p class="section-eyebrow reveal">Giving Back</p>
    <h2 class="section-title reveal reveal-delay-1">Community Service</h2>
    <p class="section-subtitle reveal reveal-delay-2">Service as a commitment, not a checkbox.</p>
    <div class="community-grid">${cards}</div>
  `;
}


/* ============================================================
   COMPETITION JOURNEY
   ============================================================ */
function renderCompetitionJourney() {
  const section = document.getElementById('competition');
  if (!section || !competitionJourney || !competitionJourney.length) return;

  const items = competitionJourney.map((comp, i) => `
    <div class="comp-item reveal reveal-delay-${Math.min(i + 1, 5)}">
      <div class="comp-year-col">
        <div class="comp-year-badge"><div class="comp-year-dot"></div></div>
        <span class="comp-year-label">${safe(comp.year, '')}</span>
      </div>
      <div class="comp-content">
        <span class="comp-result">${safe(comp.result, '[Result]')}</span>
        <h3 class="comp-title-text">${safe(comp.title, '[Competition]')}</h3>
        <p class="comp-org">${safe(comp.organisation, '[Organisation]')}</p>
        ${comp.description && comp.description.trim() !== '' ? `<p class="comp-desc">${comp.description}</p>` : ''}
      </div>
      ${comp.imagePath && comp.imagePath.trim() !== ''
        ? `<div class="comp-image-wrap">
             <img src="${comp.imagePath}" alt="${safe(comp.title, 'Competition photo')} ${safe(comp.year, '')}" class="comp-image expandable-img" />
           </div>`
        : `<div class="comp-image-wrap comp-image-placeholder">Add photo here</div>`
      }
    </div>
  `).join('');

  section.innerHTML = `
    <p class="section-eyebrow reveal">Timeline</p>
    <h2 class="section-title reveal reveal-delay-1">Competition Journey</h2>
    <p class="section-subtitle reveal reveal-delay-2">Each season, a new level of growth.</p>
    <div class="competition-timeline">${items}</div>
  `;
}


/* ============================================================
   TEACHER RECOMMENDATION LETTERS
   ============================================================ */
function renderTeacherRecommendations() {
  const section = document.getElementById('recommendations');
  if (!section || !teacherRecommendations || !teacherRecommendations.length) return;

  const cards = teacherRecommendations.map((rec, i) => {
    // Build the PDF button or placeholder based on whether pdfPath is set
    const pdfButton = (rec.pdfPath && rec.pdfPath.trim() !== '')
      ? `<button
           class="rec-pdf-btn"
           onclick="openPdfViewer('${rec.pdfPath}', '${safe(rec.title, 'Recommendation Letter')}')"
           aria-label="Open recommendation letter from ${safe(rec.teacherName, 'teacher')}"
         >
           <span class="rec-pdf-icon" aria-hidden="true">📄</span>
           Open Recommendation Letter
         </button>`
      : `<div class="rec-pdf-placeholder">
           <span class="rec-pdf-icon" aria-hidden="true">📄</span>
           Upload recommendation PDF here
         </div>`;

    return `
      <div class="rec-card reveal reveal-delay-${Math.min(i + 1, 5)} tilt">
        <div class="rec-card-inner">
          <div class="rec-header">
            <div class="rec-avatar" aria-hidden="true">
              ${safe(rec.teacherName, 'T').replace(/\[.*?\]/g, '').trim().split(' ')
                .filter(Boolean).map(w => w[0]).join('').toUpperCase().slice(0, 2) || 'T'}
            </div>
            <div class="rec-teacher-info">
              <p class="rec-letter-title">${safe(rec.title, 'Recommendation Letter')}</p>
              <p class="rec-teacher-name">${safe(rec.teacherName, '[Teacher Name Here]')}</p>
              <p class="rec-teacher-role">${safe(rec.teacherRole, '[Teacher Role / Subject]')}</p>
            </div>
          </div>
          <div class="rec-divider"></div>
          ${rec.description && rec.description.trim() !== '' ? `<p class="rec-description">${rec.description}</p>` : ''}
          ${pdfButton}
        </div>
      </div>
    `;
  }).join('');

  section.innerHTML = `
    <p class="section-eyebrow reveal">Letters of Support</p>
    <h2 class="section-title reveal reveal-delay-1">Teacher Recommendation Letters</h2>
    <p class="section-subtitle reveal reveal-delay-2">Written by teachers who know me best.</p>
    <div class="rec-grid">${cards}</div>
  `;
}


/* ============================================================
   JOURNEY PICTURES — ONE SLIDE AT A TIME CAROUSEL
   ============================================================ */
function renderJourneyCarousel() {
  const section = document.getElementById('journey-carousel');
  if (!section || !journeyPhotos || !journeyPhotos.length) return;

  const slides = journeyPhotos.map((photo, i) => `
    <div class="carousel-slide" data-index="${i}">
      ${photo.imagePath && photo.imagePath.trim() !== ''
        ? `<img src="${photo.imagePath}" alt="${safe(photo.caption, 'Journey photo')}" class="carousel-img" />`
        : `<div class="carousel-placeholder"><span>${safe(photo.caption, 'Add image path in data.js')}</span></div>`
      }
      ${photo.caption ? `<p class="carousel-caption">${safe(photo.caption, '')}</p>` : ''}
    </div>
  `).join('');

  const dots = journeyPhotos.map((_, i) =>
    `<button class="carousel-dot ${i === 0 ? 'active' : ''}" data-dot="${i}" aria-label="Go to photo ${i + 1}"></button>`
  ).join('');

  section.innerHTML = `
    <div class="carousel-header reveal">
      <h2 class="carousel-title">Journey's Pictures.</h2>
    </div>
    <div class="carousel-stage" id="carousel-stage">
      <div class="carousel-track" id="carousel-track">${slides}</div>
    </div>
    <div class="carousel-controls">
      <div class="carousel-dots" id="carousel-dots">${dots}</div>
      <div class="carousel-arrows">
        <button class="carousel-arrow" id="carousel-prev" aria-label="Previous photo">‹</button>
        <button class="carousel-arrow" id="carousel-next" aria-label="Next photo">›</button>
      </div>
    </div>
  `;

  initCarousel();
}

function initCarousel() {
  const track    = document.getElementById('carousel-track');
  const dotsWrap = document.getElementById('carousel-dots');
  const playBtn  = document.getElementById('carousel-play');
  const stage    = document.getElementById('carousel-stage');
  if (!track || !dotsWrap || !stage) return;

  let current   = 0;
  const slides  = Array.from(track.querySelectorAll('.carousel-slide'));
  const dots    = Array.from(dotsWrap.querySelectorAll('.carousel-dot'));
  const total   = slides.length;

  function goTo(idx) {
    current = Math.max(0, Math.min(total - 1, idx));
    track.style.transform = `translateX(${current * -100}%)`;
    slides.forEach((s, i) => s.classList.toggle('active', i === current));
    dots.forEach((d, i)   => d.classList.toggle('active', i === current));
  }

  // Dot clicks
  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => goTo(i));
  });

  // Arrow buttons
  document.getElementById('carousel-prev')?.addEventListener('click', () => goTo(current - 1));
  document.getElementById('carousel-next')?.addEventListener('click', () => goTo(current + 1));

  // Trackpad two-finger horizontal swipe
  let swipeLocked = false;
  stage.addEventListener('wheel', e => {
    if (Math.abs(e.deltaX) < Math.abs(e.deltaY) * 0.5) return;
    e.preventDefault();

    // Fire once on first event
    if (!swipeLocked) {
      swipeLocked = true;
      if (e.deltaX > 0) goTo(current + 1);
      else              goTo(current - 1);
    }

    // Keep resetting — unlocks only when wheel events fully stop
    clearTimeout(stage._swipeTimer);
    stage._swipeTimer = setTimeout(() => { swipeLocked = false; }, 350);
  }, { passive: false });

  // Touch / pointer drag
  let startX = 0;
  let startY = 0;
  let moved  = false;

  stage.addEventListener('pointerdown', e => {
    startX = e.clientX;
    startY = e.clientY;
    moved  = false;
    stage.setPointerCapture(e.pointerId);
  });
  stage.addEventListener('pointermove', e => {
    if (Math.abs(e.clientX - startX) > 6) moved = true;
  });
  stage.addEventListener('pointerup', e => {
    if (!moved) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 40) {
      goTo(dx < 0 ? current + 1 : current - 1);
    }
  });

  // Keyboard
  stage.setAttribute('tabindex', '0');
  stage.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') goTo(current + 1);
    if (e.key === 'ArrowLeft')  goTo(current - 1);
  });

  goTo(0);
}


/* ============================================================
   FOOTER
   ============================================================ */
function renderFooter() {
  const footerText = document.getElementById('footer-text');
  if (!footerText) return;
  const name = safe(studentInfo.name, 'Student Portfolio').replace(/\[.*?\]/g, '').trim() || 'Portfolio';
  footerText.textContent = `© ${new Date().getFullYear()} ${name}. All rights reserved.`;
}


/* ============================================================
   SCROLL REVEAL — IntersectionObserver
   ============================================================ */
function initScrollReveal() {
  const revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  function observeNewRevealElements() {
    document.querySelectorAll('.reveal, .reveal-scale').forEach(function (el) {
      if (!el.dataset.observed) {
        revealObserver.observe(el);
        el.dataset.observed = 'true';
      }
    });
  }

  observeNewRevealElements();

  const mutationObserver = new MutationObserver(observeNewRevealElements);
  mutationObserver.observe(document.body, { childList: true, subtree: true });
}


/* ============================================================
   3D CARD TILT EFFECT
   ============================================================ */
function initCardTilt() {
  document.addEventListener('mousemove', function (e) {
    const tiltEl = e.target.closest('.tilt');
    if (!tiltEl) {
      document.querySelectorAll('.tilt.tilting').forEach(function (t) {
        t.style.transform = '';
        t.classList.remove('tilting');
      });
      return;
    }

    const rect = tiltEl.getBoundingClientRect();
    const cx = rect.left + rect.width  / 2;
    const cy = rect.top  + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width  / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);

    const rotX = (-dy * 6).toFixed(2);
    const rotY = ( dx * 6).toFixed(2);

    tiltEl.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale3d(1.02, 1.02, 1.02)`;
    tiltEl.style.transition = 'transform 0.08s linear';
    tiltEl.classList.add('tilting');
  });

  document.addEventListener('mouseleave', function () {
    document.querySelectorAll('.tilt.tilting').forEach(function (t) {
      t.style.transform = '';
      t.style.transition = 'transform 0.5s ease';
      t.classList.remove('tilting');
    });
  }, true);
}


/* ============================================================
   NAV SCROLL BEHAVIOUR
   ============================================================ */
function initNavScroll() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  window.addEventListener('scroll', function () {
    if (window.scrollY > 60) {
      navbar.style.background = 'rgba(5, 5, 5, 0.95)';
    } else {
      navbar.style.background = 'rgba(5, 5, 5, 0.75)';
    }
  }, { passive: true });
}


/* ============================================================
   IMAGE LIGHTBOX
   ============================================================ */
function openLightbox(src, alt) {
  const overlay = document.getElementById('lightbox-overlay');
  const img     = document.getElementById('lightbox-img');
  if (!overlay || !img) return;
  img.src = src;
  img.alt = alt || '';
  overlay.setAttribute('aria-hidden', 'false');
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  const overlay = document.getElementById('lightbox-overlay');
  if (!overlay) return;
  overlay.classList.remove('active');
  overlay.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  // clear src after fade
  setTimeout(function () {
    const img = document.getElementById('lightbox-img');
    if (img && !overlay.classList.contains('active')) img.src = '';
  }, 260);
}

function initLightbox() {
  const overlay  = document.getElementById('lightbox-overlay');
  const closeBtn = document.getElementById('lightbox-close');
  if (!overlay) return;

  closeBtn && closeBtn.addEventListener('click', closeLightbox);

  // Click backdrop (outside image) to close
  overlay.addEventListener('click', function (e) {
    if (e.target === overlay) closeLightbox();
  });

  // Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && overlay.classList.contains('active')) closeLightbox();
  });

  // Delegated click — any .expandable-img anywhere on the page
  document.addEventListener('click', function (e) {
    const img = e.target.closest('.expandable-img');
    if (img) openLightbox(img.src, img.alt);
  });
}


/* ============================================================
   MOBILE NAV TOGGLE
   ============================================================ */
function initMobileNav() {
  const toggle   = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');
  if (!toggle || !navLinks) return;

  toggle.addEventListener('click', function () {
    const isOpen = toggle.classList.toggle('open');
    navLinks.classList.toggle('open', isOpen);
    toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      toggle.classList.remove('open');
      navLinks.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}
