/* 45 Degrees — Publication template.
   Scroll-tracked contents, responsive endnotes, and a data-driven donut. */
{
  /* ---------- Figure data (sample, from the design) ---------- */
  // Colours come from the data palette tokens (Color · Functional slide).
  const SECTORS = [
    ['Information Technology', 21.4, '$1.03B', '--color-data-01-navy'],
    ['Health Care', 14.8, '$710M', '--color-data-02-vermilion'],
    ['Financials', 13.1, '$629M', '--color-data-03-mist'],
    ['Industrials', 11.2, '$538M', '--color-data-04-blue'],
    ['Consumer Discretionary', 10.3, '$494M', '--color-data-05-ochre'],
    ['Communication Services', 9.1, '$437M', '--color-data-06-berry'],
    ['Consumer Staples', 6.4, '$307M', '--color-data-07-orchid'],
    ['Energy', 5.6, '$269M', '--color-data-08-plum'],
    ['Materials', 4.3, '$206M', '--color-data-09-coral'],
    ['Utilities', 3.8, '$182M', '--color-data-10-gray'],
  ];

  const donut = document.querySelector('[data-donut]');
  const svg = donut.querySelector('svg');
  const tbody = document.querySelector('[data-legend] tbody');
  const NS = 'http://www.w3.org/2000/svg';
  const cx = 200, cy = 200, R = 187.5, r = 120, GAP = 0.6; // degrees between segments
  const total = SECTORS.reduce((s, d) => s + d[1], 0);
  const pt = (rad, a) => [cx + rad * Math.sin(a), cy - rad * Math.cos(a)];
  const arc = (a0, a1) => {
    const large = a1 - a0 > Math.PI ? 1 : 0;
    const [x0, y0] = pt(R, a0), [x1, y1] = pt(R, a1), [x2, y2] = pt(r, a1), [x3, y3] = pt(r, a0);
    return `M${x0} ${y0}A${R} ${R} 0 ${large} 1 ${x1} ${y1}L${x2} ${y2}A${r} ${r} 0 ${large} 0 ${x3} ${y3}Z`;
  };
  let a = 0;
  const g = (d) => (d * Math.PI) / 180;
  SECTORS.forEach(([name, pct, amt, token], i) => {
    const sweep = (pct / total) * 2 * Math.PI;
    const p = document.createElementNS(NS, 'path');
    p.setAttribute('d', arc(a + g(GAP / 2), a + sweep - g(GAP / 2)));
    p.style.fill = `var(${token})`;
    p.dataset.i = i;
    svg.appendChild(p);
    a += sweep;
    const tr = document.createElement('tr');
    tr.dataset.i = i;
    tr.innerHTML = `<th scope="row"><span class="dot" style="background: var(${token})"></span>${esc(name)}</th><td class="num t-data">${pct.toFixed(1)}%</td><td class="num t-data">${esc(amt)}</td>`;
    tbody.appendChild(tr);
  });

  // Linked highlight: hover a slice or a legend row.
  const setActive = (i) => {
    svg.querySelectorAll('path').forEach((p) => p.toggleAttribute('data-active', p.dataset.i === String(i)));
    tbody.querySelectorAll('tr').forEach((t) => t.toggleAttribute('data-active', t.dataset.i === String(i)));
    if (i == null) donut.removeAttribute('data-hover'); else donut.setAttribute('data-hover', '');
    const v = donut.querySelector('.donut__value'), l = donut.querySelector('.donut__label');
    if (i == null) { v.textContent = '$4.8B'; l.textContent = 'Gross exposure'; }
    else { v.textContent = SECTORS[i][2]; l.textContent = SECTORS[i][0]; }
  };
  [svg, tbody].forEach((el) => {
    el.addEventListener('pointerover', (e) => { const t = e.target.closest('[data-i]'); if (t) setActive(t.dataset.i); });
    el.addEventListener('pointerleave', () => setActive(null));
  });

  /* ---------- Contents: mirror for small screens + scroll tracking ---------- */
  const tocLinks = [...document.querySelectorAll('[data-toc] a')];
  const mobileToc = document.querySelector('[data-toc-mobile]');
  mobileToc.innerHTML = document.querySelector('[data-toc]').innerHTML;
  mobileToc.addEventListener('click', (e) => { if (e.target.closest('a')) mobileToc.closest('details').open = false; });

  const sections = [...document.querySelectorAll('[data-section]')];
  const allLinks = () => document.querySelectorAll('[data-toc] a, [data-toc-mobile] a');
  const mark = (id) => allLinks().forEach((l) => l.setAttribute('aria-current', String(l.getAttribute('href') === `#${id}`)));
  // Current section = the last one whose top has passed 35% of the viewport.
  let ticking = false;
  const update = () => {
    ticking = false;
    const line = innerHeight * 0.35;
    let current = sections[0].id;
    for (const s of sections) if (s.getBoundingClientRect().top <= line) current = s.id;
    mark(current);
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  update();

  /* ---------- Endnotes live in the sidebar on desktop, after the article below 1024px ---------- */
  const endnotes = document.querySelector('[data-endnotes]').closest('.endnotes');
  const sidebar = document.querySelector('.article-sidebar__sticky');
  const mobileSlot = document.querySelector('[data-endnotes-mobile]');
  const mq = matchMedia('(max-width: 1023px)');
  const place = () => {
    if (mq.matches) { mobileSlot.append(...endnotes.childNodes); }
    else if (mobileSlot.childNodes.length) { endnotes.append(...mobileSlot.childNodes); }
  };
  mq.addEventListener('change', place);
  place();
}
