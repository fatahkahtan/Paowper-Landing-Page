/* ==========================================================================
   PAOWPER.BOOTH — TYPESCRIPT INTERACTIONS
   ========================================================================== */

// 1. Sticky header scroll state
const header = document.getElementById('siteHeader');
if (header) {
  const onScroll = (): void => {
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// 2. Responsive mobile navigation drawer
const menuToggle = document.getElementById('menuToggle') as HTMLButtonElement | null;
const mobileDrawer = document.getElementById('mobileDrawer');
if (menuToggle && mobileDrawer) {
  const closeMenu = (): void => {
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation menu');
    mobileDrawer.hidden = true;
  };

  menuToggle.addEventListener('click', () => {
    const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!expanded));
    menuToggle.setAttribute(
      'aria-label',
      expanded ? 'Open navigation menu' : 'Close navigation menu'
    );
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
const filterButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('.filter-btn'));
const portfolioItems = Array.from(document.querySelectorAll<HTMLElement>('.portfolio-item'));
const portfolioGrid = document.getElementById('portfolioGrid');

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter ?? 'all';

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
const lightboxImg = document.getElementById('lightboxImg') as HTMLImageElement | null;
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxPrev = document.getElementById('lightboxPrev') as HTMLButtonElement | null;
const lightboxNext = document.getElementById('lightboxNext') as HTMLButtonElement | null;
const triggers = Array.from(document.querySelectorAll<HTMLButtonElement>('.portfolio-trigger'));

let activeTriggers: HTMLButtonElement[] = triggers;
let currentIdx = 0;
let lastFocusedEl: HTMLElement | null = null;

function getVisibleTriggers(): HTMLButtonElement[] {
  return triggers.filter((t) => {
    const parent = t.closest('.portfolio-item');
    return parent ? !parent.classList.contains('is-hidden') : true;
  });
}

function renderLightbox(index: number): void {
  if (!activeTriggers.length || !lightboxImg || !lightboxCaption) return;
  currentIdx = (index + activeTriggers.length) % activeTriggers.length;
  const trigger = activeTriggers[currentIdx];
  const img = trigger.querySelector('img');
  const cat = trigger.querySelector('.overlay-cat');
  if (!img) return;
  lightboxImg.src = img.getAttribute('src') ?? '';
  lightboxImg.alt = img.getAttribute('alt') ?? '';
  lightboxCaption.textContent = `${cat ? `${cat.textContent} — ` : ''}${img.getAttribute('alt') ?? ''}`;
}

function openLightbox(trigger: HTMLButtonElement): void {
  if (!lightbox) return;
  lastFocusedEl = document.activeElement as HTMLElement | null;
  activeTriggers = getVisibleTriggers();
  const idx = activeTriggers.indexOf(trigger);
  renderLightbox(idx >= 0 ? idx : 0);
  lightbox.hidden = false;
  document.body.style.overflow = 'hidden';
  const closeBtn = lightbox.querySelector<HTMLButtonElement>('.lightbox-close');
  closeBtn?.focus();
}

function closeLightbox(): void {
  if (!lightbox) return;
  lightbox.hidden = true;
  document.body.style.overflow = '';
  lastFocusedEl?.focus();
}

if (lightbox && lightboxImg) {
  triggers.forEach((trigger) => {
    trigger.addEventListener('click', () => openLightbox(trigger));
  });

  lightbox.querySelectorAll('[data-lightbox-close]').forEach((el) => {
    el.addEventListener('click', closeLightbox);
  });

  lightboxPrev?.addEventListener('click', () => renderLightbox(currentIdx - 1));
  lightboxNext?.addEventListener('click', () => renderLightbox(currentIdx + 1));

  document.addEventListener('keydown', (e: KeyboardEvent) => {
    if (lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') renderLightbox(currentIdx - 1);
    if (e.key === 'ArrowRight') renderLightbox(currentIdx + 1);
  });
}

// 5. FAQ Accordion
const faqTriggers = Array.from(document.querySelectorAll<HTMLButtonElement>('.faq-trigger'));
faqTriggers.forEach((trigger) => {
  trigger.addEventListener('click', () => {
    const panelId = trigger.getAttribute('aria-controls');
    const panel = panelId ? document.getElementById(panelId) : null;
    const isExpanded = trigger.getAttribute('aria-expanded') === 'true';

    faqTriggers.forEach((other) => {
      if (other !== trigger) {
        other.setAttribute('aria-expanded', 'false');
        const otherId = other.getAttribute('aria-controls');
        const otherPanel = otherId ? document.getElementById(otherId) : null;
        if (otherPanel) otherPanel.hidden = true;
      }
    });

    trigger.setAttribute('aria-expanded', String(!isExpanded));
    if (panel) panel.hidden = isExpanded;
  });
});

// 6. Subtle Scroll Reveal (respects prefers-reduced-motion)
const revealEls = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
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

// 7. YouTube Shorts Thumbnail-First Click-to-Load
const shortFacades = Array.from(document.querySelectorAll<HTMLButtonElement>('.short-facade'));
shortFacades.forEach((btn) => {
  btn.addEventListener('click', () => {
    const embedUrl = btn.dataset.embedUrl;
    const title = btn.dataset.videoTitle ?? 'Paowper.Booth Event Video';
    const frame = btn.parentElement;
    if (!embedUrl || !frame) return;

    const iframe = document.createElement('iframe');
    iframe.src = embedUrl;
    iframe.title = title;
    iframe.allow =
      'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
    iframe.allowFullscreen = true;
    frame.innerHTML = '';
    frame.appendChild(iframe);
  });
});

// 8. Current year in footer
const yearEl = document.getElementById('yearNow');
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}
