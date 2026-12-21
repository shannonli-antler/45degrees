/* 45 Degrees — shared site behaviour (navigation). No dependencies. */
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

  // Escape any text that comes from data before it joins HTML.
  window.esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
