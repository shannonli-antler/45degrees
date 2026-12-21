/* 45 Degrees — News / Institute page.
   Content is sample data shaped like a CMS response; swap ARTICLES and PRESS
   for the real feed. Rendering, filtering and paging stay the same. */
{
  const PAGE_SIZE = 6;
  const IMAGES = {
    bee: { src: 'assets/img/card-bee.png', alt: 'Woven illustration of a bee' },
    saturn: { src: 'assets/img/card-saturn.png', alt: 'Woven illustration of Saturn and its rings' },
    brain: { src: 'assets/img/card-brain.png', alt: 'Woven illustration of a human brain' },
  };
  const AUTHORS = ['Charles S. Krumholz', 'Susan Webster Murphy', 'Scott J. Friedman'];
  const TYPES = ['Insight', 'White Paper', 'Insight', 'Podcast', 'Insight', 'White Paper'];
  const ART = ['bee', 'saturn', 'brain', 'bee', 'saturn', 'brain'];

  // 24 sample items, matching the design's "Showing 6 of 24".
  const ARTICLES = Array.from({ length: 24 }, (_, i) => ({
    type: TYPES[i % TYPES.length],
    date: '2026-10-23',
    title: 'What Ant Colonies Know About Making Decisions',
    author: AUTHORS[i % 3],
    image: ART[i % ART.length],
    href: 'publication.html',
  }));

  const PRESS = [
    { outlet: 'Business Insider', title: 'Article Headline', date: '2026-11-10', pattern: '45D-160E-SMQN' },
    { outlet: 'Business Insider', title: 'Article Headline', date: '2026-11-10', pattern: '45D-152T-SGXM' },
    { outlet: 'Business Insider', title: 'Article Headline', date: '2026-11-10', pattern: '45D-14GG-JWX3' },
    { outlet: 'Business Insider', title: 'Article Headline', date: '2026-11-10', pattern: '45D-17CR-ZN4K' },
    { outlet: 'Business Insider', title: 'Article Headline', date: '2026-11-10', pattern: '45D-150B-HJNK' },
  ];

  const fmtDate = (iso) => {
    const [y, m, d] = iso.split('-').map(Number);
    return new Date(y, m - 1, d).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  };
  const label = (t) => (t === 'Insight' ? 'Insights' : t === 'White Paper' ? 'White Papers' : 'Podcasts');

  const grid = document.querySelector('[data-grid]');
  const count = document.querySelector('[data-count]');
  const more = document.querySelector('[data-load-more]');
  const chips = [...document.querySelectorAll('[data-filter]')];
  let filter = 'all';
  let shown = PAGE_SIZE;

  const card = (a) => {
    const img = IMAGES[a.image];
    return `<li class="card">
      <div class="card__media"><img src="${img.src}" alt="${esc(img.alt)}" width="427" height="270" loading="lazy"></div>
      <div class="card__body">
        <p class="card__meta">${esc(label(a.type))} • <time datetime="${esc(a.date)}">${esc(fmtDate(a.date))}</time></p>
        <h3 class="t-h3 card__title"><a class="card__link" href="${esc(a.href)}">${esc(a.title)}</a></h3>
        <p class="card__author">${esc(a.author)}</p>
      </div>
    </li>`;
  };

  const render = (focusIndex) => {
    const list = ARTICLES.filter((a) => filter === 'all' || a.type === filter);
    const visible = list.slice(0, shown);
    grid.innerHTML = visible.length ? visible.map(card).join('') : '<li class="card-grid__empty">Nothing here yet.</li>';
    count.textContent = `Showing ${visible.length} of ${list.length}`;
    more.hidden = visible.length >= list.length;
    // After "Load more", move focus to the first new card so keyboard users keep their place.
    if (focusIndex != null) grid.querySelectorAll('.card__link')[focusIndex]?.focus({ preventScroll: false });
  };

  chips.forEach((chip) => chip.addEventListener('click', () => {
    filter = chip.dataset.filter;
    shown = PAGE_SIZE;
    chips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
    try { sessionStorage.setItem('45d-news-filter', filter); } catch (e) {}
    render();
  }));

  more.addEventListener('click', () => {
    const first = shown;
    shown += PAGE_SIZE;
    render(first);
  });

  try {
    const saved = sessionStorage.getItem('45d-news-filter');
    const chip = chips.find((c) => c.dataset.filter === saved);
    if (chip) { filter = saved; chips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip))); }
  } catch (e) {}
  render();

  // Press list
  document.querySelector('[data-press]').innerHTML = PRESS.map((p) => `<li>
    <a class="press-row" href="#" aria-label="${esc(p.title)}, ${esc(p.outlet)}, ${esc(fmtDate(p.date))}">
      <img class="press-row__thumb pattern" src="assets/patterns/${esc(p.pattern)}.png" alt="" width="56" height="56" data-pattern-id="${esc(p.pattern)}" loading="lazy">
      <span class="press-row__outlet">${esc(p.outlet)}</span>
      <span class="t-h3 press-row__title">${esc(p.title)}<svg class="press-row__ext" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M5 11L11 5M6 5h5v5" stroke="currentColor" stroke-width="1.2"/></svg></span>
      <time class="press-row__date" datetime="${esc(p.date)}">${esc(fmtDate(p.date))}</time>
    </a></li>`).join('');

  // Markdown export of the page gets every article, not just the visible ones.
  addEventListener('claude:export', (e) => e.detail?.setRows?.('[data-grid]', ARTICLES.map((a) => ({ Type: a.type, Date: fmtDate(a.date), Title: a.title, Author: a.author }))));
}
