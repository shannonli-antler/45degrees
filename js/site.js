/* 45 Degrees — shared site behaviour (navigation, smooth scrolling).
   Smooth scrolling uses Lenis (loaded before this file); without it, scrolling is native. */
{
  const nav = document.querySelector('[data-nav]');
  const toggle = document.querySelector('[data-nav-toggle]');

  if (nav && toggle) {
    const setOpen = (open) => {
      nav.dataset.open = String(open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = open ? 'Close' : 'Menu';
    };
    toggle.addEventListener('click', () => setOpen(nav.dataset.open !== 'true'));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.dataset.open === 'true') { setOpen(false); toggle.focus(); }
    });
    nav.querySelectorAll('#site-menu a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
    matchMedia('(min-width: 1024px)').addEventListener('change', (e) => { if (e.matches) setOpen(false); });
  }

  if (nav) {
    const onScroll = () => { nav.dataset.scrolled = String(window.scrollY > 4); };
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Smooth scrolling (Lenis) ----------
     Off under prefers-reduced-motion, and if the Lenis script failed to load.
     Scroll containers that should scroll on their own carry data-lenis-prevent. */
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let lenis = null;
  const startLenis = () => {
    if (lenis || reduceMotion.matches || typeof window.Lenis !== 'function') return;
    lenis = new window.Lenis({ autoRaf: true });
    window.lenis = lenis;
  };
  const stopLenis = () => { if (lenis) { lenis.destroy(); lenis = null; window.lenis = null; } };
  reduceMotion.addEventListener('change', () => (reduceMotion.matches ? stopLenis() : startLenis()));
  startLenis();

  // Same-page links (skip link, contents, footnotes) glide to their target. Lenis reads
  // scroll-padding-top, so they stop below the sticky nav like a native jump. Once there,
  // the hash is set so :target styles apply and keyboard focus continues from the target.
  document.addEventListener('click', (e) => {
    if (!lenis || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const link = e.target.closest('a[href^="#"]');
    const hash = link && link.getAttribute('href');
    if (!hash || hash.length < 2) return;
    const target = document.getElementById(decodeURIComponent(hash.slice(1)));
    if (!target) return;
    e.preventDefault();
    lenis.scrollTo(target, {
      onComplete: () => { if (location.hash !== hash) location.hash = hash; },
    });
  });

  // Escape any text that comes from data before it joins HTML.
  window.esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
