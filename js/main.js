/* ==========================================================================
   PAOWPER.BOOTH — VANILLA JS INTERACTIONS
   ========================================================================== */
(function () {
  'use strict';

  // 1. Sticky header scroll state
  const header = document.getElementById('siteHeader');
  if (header) {
    const onScroll = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // 2. Responsive mobile navigation drawer
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  if (menuToggle && mobileDrawer) {
    const closeMenu = () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open navigation menu');
      mobileDrawer.hidden = true;
    };

    menuToggle.addEventListener('click', () => {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!expanded));
      menuToggle.setAttribute('aria-label', expanded ? 'Open navigation menu' : 'Close navigation menu');
      mobileDrawer.hidden = expanded;
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 900 && !mobileDrawer.hidden) {
        closeMenu();
      }
    });
  }

  // 3. Portfolio category filters
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
  const portfolioItems = Array.from(document.querySelectorAll('.portfolio-item'));

  const portfolioGrid = document.getElementById('portfolioGrid');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });

      if (portfolioGrid) {
        portfolioGrid.classList.toggle('is-filtered', filter !== 'all');
      }

      portfolioItems.forEach((item) => {
        const match = filter === 'all' || item.dataset.category === filter;
        item.classList.toggle('is-hidden', !match);
      });
    });
  });

  // 4. Portfolio Lightbox (keyboard & click accessible)
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  const triggers = Array.from(document.querySelectorAll('.portfolio-trigger'));

  let activeTriggers = triggers;
  let currentIdx = 0;
  let lastFocusedEl = null;

  function getVisibleTriggers() {
    return triggers.filter((t) => !t.closest('.portfolio-item').classList.contains('is-hidden'));
  }

  function renderLightbox(index) {
    if (!activeTriggers.length) return;
    currentIdx = (index + activeTriggers.length) % activeTriggers.length;
    const trigger = activeTriggers[currentIdx];
    const img = trigger.querySelector('img');
    const cat = trigger.querySelector('.overlay-cat');
    lightboxImg.src = img.getAttribute('src');
    lightboxImg.alt = img.getAttribute('alt') || '';
    lightboxCaption.textContent = `${cat ? cat.textContent + ' — ' : ''}${img.getAttribute('alt') || ''}`;
  }

  function openLightbox(trigger) {
    lastFocusedEl = document.activeElement;
    activeTriggers = getVisibleTriggers();
    const idx = activeTriggers.indexOf(trigger);
    renderLightbox(idx >= 0 ? idx : 0);
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    const closeBtn = lightbox.querySelector('.lightbox-close');
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  if (lightbox && lightboxImg) {
    triggers.forEach((trigger) => {
      trigger.addEventListener('click', () => openLightbox(trigger));
    });

    lightbox.querySelectorAll('[data-lightbox-close]').forEach((el) => {
      el.addEventListener('click', closeLightbox);
    });

    if (lightboxPrev) {
      lightboxPrev.addEventListener('click', () => renderLightbox(currentIdx - 1));
    }
    if (lightboxNext) {
      lightboxNext.addEventListener('click', () => renderLightbox(currentIdx + 1));
    }

    document.addEventListener('keydown', (e) => {
      if (lightbox.hidden) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') renderLightbox(currentIdx - 1);
      if (e.key === 'ArrowRight') renderLightbox(currentIdx + 1);
    });
  }

  // 5. FAQ Accordion
  const faqTriggers = Array.from(document.querySelectorAll('.faq-trigger'));
  faqTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const panelId = trigger.getAttribute('aria-controls');
      const panel = document.getElementById(panelId);
      const isExpanded = trigger.getAttribute('aria-expanded') === 'true';

      // Close others for clean single-open behavior
      faqTriggers.forEach((other) => {
        if (other !== trigger) {
          other.setAttribute('aria-expanded', 'false');
          const otherPanel = document.getElementById(other.getAttribute('aria-controls'));
          if (otherPanel) otherPanel.hidden = true;
        }
      });

      trigger.setAttribute('aria-expanded', String(!isExpanded));
      if (panel) panel.hidden = isExpanded;
    });
  });

  // 6. Subtle Scroll Reveal (respects prefers-reduced-motion)
  const revealEls = Array.from(document.querySelectorAll('[data-reveal]'));
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  }

  // 7. YouTube Embed Slot (activates automatically when data-youtube-id is set)
  const ytSlot = document.getElementById('youtubeEmbedSlot');
  if (ytSlot) {
    const rawId = (ytSlot.dataset.youtubeId || '').trim();
    if (rawId) {
      const iframe = document.createElement('iframe');
      iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(rawId)}?rel=0`;
      iframe.title = 'Paowper.Booth Event Video';
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
      iframe.allowFullscreen = true;
      iframe.loading = 'lazy';
      ytSlot.innerHTML = '';
      ytSlot.appendChild(iframe);
    }
  }

  // 8. Current year in footer
  const yearEl = document.getElementById('yearNow');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
