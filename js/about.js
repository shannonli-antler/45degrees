/* 45 Degrees — About page: team explorer.
   Order matches the Figma constellation (Member 1…5). Bios always show in full. Portraits and bios are
   design placeholders: every member uses the same sample portrait, and only
   Scott J. Friedman's bio has been written. Swap in real data here. */
{
  const SCOTT_BIO = [
    "Before founding 45 Degrees, in 2010, Scott co-founded Soroban Capital Partners, a multi-billion-dollar global investment firm. At Soroban he sat on the Management Committee and the Investment Partners Team, built and monitored the firm's risk analytics and led global trading. He has traded every asset class and all parts of the capital structure around the world, including equities, fixed income, derivatives, rates, FX, commodities, swaps and structured products. Before Soroban, he was Global Head of Trading at TPG-Axon Capital, where he designed and led the trading desk's analytics, technology and infrastructure across offices in New York, London, Hong Kong and Tokyo. He began his career in 2001 as an Analyst at Goldman Sachs and went on to become a cross-asset arbitrage trader in the firm's elite proprietary Risk Arbitrage and Principal Strategies Group.",
    "Scott is a founding donor of The New Instrument Fund at the Institute for Advanced Study in Princeton, pairing leading scholars with frontier AI in mathematics, theoretical physics and astrophysics. He serves on the boards of the Bridge to Impact Grant and the ODEM Academy, and for over a decade has served on the Board of Directors of Success Academy Charter Schools, where he is Vice Chair and Treasurer. He serves on the Advisory Committee of the New York Stock Exchange and is a Chairman's Circle Centennial Member of The Economic Club of New York. A lifelong student of probability, he also took first place at the 2016 Wall Street Annual International Poker Tournament.",
    "Scott earned his B.S. from the University of Florida with a double major in International Economics and Finance.",
  ];
  const TBD = ['Bio to come.'];
  const TEAM = [
    { name: 'Scott J. Friedman', role: 'Founder, Chief Investment Officer', bio: SCOTT_BIO },
    { name: 'Susan Webster Murphy', role: 'Co-Founder, Partner, President, Chief Operating Officer', bio: TBD },
    { name: 'Charles S. Krumholz', role: 'Co-Founder, Partner, Global Head of Fundamental Research', bio: TBD },
    { name: 'Alejandro Lopez-Lira', role: 'Partner, Global Head of AI and Quantitative Research', bio: TBD },
    { name: 'Samuel D. Koyfman', role: 'Head of Trading', bio: TBD },
  ];
  // Each member's colour in the emergence peaks (expressive palette, in portrait order).
  const COLORS = ['--palette-mulberry-accent', '--palette-ember-accent', '--palette-lagoon-accent', '--palette-orchid-accent', '--palette-pollen-accent'];
  const PORTRAIT = 'assets/img/team-portrait.png';
  const DEFAULT = 2; // Figma shows Active=3 on load

  const list = document.querySelector('[data-team]');
  const bio = document.querySelector('[data-bio]');

  list.innerHTML = TEAM.map((m, i) => `<li class="team__member" style="--member-color: var(${COLORS[i]})">
    <button class="team__btn" type="button" aria-pressed="false" data-i="${i}" aria-label="${esc(m.name)}, ${esc(m.role)}">
      <span class="team__photo"><img src="${PORTRAIT}" alt="" width="252" height="252" loading="lazy"></span>
    </button></li>`).join('');
  const buttons = [...list.querySelectorAll('.team__btn')];

  // Full bio, never truncated.
  const card = (m, i) => `<div>
        <h3 class="t-h3 team__name"><span class="team__swatch" style="background: var(${COLORS[i]})" aria-hidden="true"></span>${esc(m.name)}</h3>
        <p class="team__role">${esc(m.role)}</p>
      </div>
      <div class="team__text">${m.bio.map((p) => `<p>${esc(p)}</p>`).join('')}</div>`;

  // Hidden copies of every bio share the visible bio's grid cell, so the box is always
  // as tall as the longest one and the page doesn't shift when the selection changes.
  bio.innerHTML = `<div class="team__bio-current" aria-live="off"></div>`
    + TEAM.map((m, i) => `<div class="team__bio-sizer" aria-hidden="true">${card(m, i)}</div>`).join('');
  const current = bio.querySelector('.team__bio-current');

  /* ---------- Emergence peaks ----------
     Drawn behind the portraits on a fixed grid of square cells. Each portrait is the
     apex of a peak: from the portrait's top corners it widens by one cell per row, so
     its sides run at exactly 45°, all the way down to the field's foot. As in the
     reference graphic ([i] 45 Degree Digital Design, node 10847:6193), the inside is an
     even speckle of dots in short horizontal runs, so each peak reads as a solid 45°
     triangle; their outline is the field's shape, not a box.
     Cells under a portrait stay empty. Seeded, so the same pattern draws on every visit.
     Peaks overlap; a dot belongs to every peak it lies in. The field is grey (disabled);
     selecting a member fills their own peak, the whole 45° cut, with their colour, one dot
     at a time from the portrait down its slopes (each dot's --d delay); the rest stays grey. */
  const band = document.querySelector('[data-emergence]');
  let lit = -1;        // member whose colour fills the field (-1 until the group has been seen)
  let selected = DEFAULT;
  let drawn = '';
  let points = [];     // dots in cell units
  let tiles = [];      // portrait boxes in cell units
  const seeded = (seed) => () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const drawPeaks = () => {
    const W = band.clientWidth, H = band.clientHeight, G = list.clientWidth;
    if (!W || !H || !G) return;
    // Cell size follows the portrait group, so the dots keep their size however far the
    // field reaches past it.
    const cell = G / (G >= 560 ? 80 : G >= 400 ? 64 : 48);
    const cols = Math.round(W / cell), rows = Math.round(H / cell);
    const key = `${cols}x${rows}`;
    if (key === drawn) return;
    drawn = key;
    const box = band.getBoundingClientRect(), group = list.getBoundingClientRect();
    const dx = (group.left - box.left) / cell, dy = (group.top - box.top) / cell;
    tiles = [...list.children].map((li) => ({
      l: dx + li.offsetLeft / cell, t: dy + li.offsetTop / cell,
      r: dx + (li.offsetLeft + li.offsetWidth) / cell, b: dy + (li.offsetTop + li.offsetHeight) / cell,
    }));
    const EDGE = 6; // cells over which the field's own edges dissolve, where a slope meets one
    const rand = seeded(45);
    points = [];
    for (let y = 0; y < rows; y++) {
      let prev = false; // dot to the left
      for (let x = 0; x < cols; x++) {
        const cx = x + 0.5, cy = y + 0.5;
        if (tiles.some((t) => cx > t.l && cx < t.r && cy > t.t && cy < t.b)) continue;
        const owners = [];
        let foot = 0;
        tiles.forEach((t, i) => {
          const below = cy - t.t;
          if (below < 0 || cx < t.l - below || cx > t.r + below) return;
          owners.push(i);
          foot = Math.max(foot, 1 - below / (rows - t.t));
        });
        if (!owners.length) { prev = false; continue; }
        const edge = Math.min(1, Math.min(cx, cols - cx, rows - cy) / EDGE);
        // Even speckle (denser where peaks overlap), thinning only slightly towards the foot.
        const p = Math.min(0.7, (prev ? 0.5 : 0.34) * (1 + 0.25 * (owners.length - 1))) * (0.7 + 0.3 * foot) * edge;
        prev = rand() < p;
        if (!prev) continue;
        points.push({ x, y, owners, jitter: rand() });
      }
    }
    band.innerHTML = `<svg viewBox="0 0 ${cols} ${rows}" preserveAspectRatio="none" focusable="false">`
      + points.map((p) => `<rect x="${p.x + 0.12}" y="${p.y + 0.12}" width="0.76" height="0.76"/>`).join('')
      + '</svg>';
    if (lit !== -1) fill(lit, true);
  };
  // Fill member i's peak with their colour, one dot at a time from the portrait down its slopes.
  const FILL = 1000, JITTER = 120;
  const fill = (i, instant = false) => {
    const svg = band.querySelector('svg');
    if (!svg) return;
    lit = i;
    const t = tiles[i];
    const dist = points.map((p) => {
      const cx = p.x + 0.5, cy = p.y + 0.5;
      return Math.max(t.l - cx, 0, cx - t.r) + Math.max(t.t - cy, 0, cy - t.b);
    });
    const far = Math.max(1, ...points.map((p, k) => (p.owners.includes(i) ? dist[k] : 0)));
    svg.removeAttribute('data-lit');             // back to grey at once
    svg.style.setProperty('--dot', `var(${COLORS[i]})`);
    [...svg.children].forEach((r, k) => {
      const mine = points[k].owners.includes(i);
      r.toggleAttribute('data-on', mine);
      r.style.setProperty('--d', instant || !mine ? '0ms' : `${Math.round((dist[k] / far) * FILL + points[k].jitter * JITTER)}ms`);
    });
    void svg.getBoundingClientRect();            // commit the grey before the fill starts
    svg.setAttribute('data-lit', '');
  };
  // Tile positions are proportional, so the drawing only changes when the grid size does.
  if (band) {
    drawPeaks();
    new ResizeObserver(drawPeaks).observe(band);
    // First fill when the group is in view.
    const reveal = () => fill(selected);
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        if (entries.some((e) => e.isIntersecting)) { io.disconnect(); reveal(); }
      }, { threshold: 0.35 });
      io.observe(band.parentElement);
    } else reveal();
  }

  const show = (i) => {
    buttons.forEach((b, j) => b.setAttribute('aria-pressed', String(j === i)));
    current.innerHTML = card(TEAM[i], i);
    selected = i;
    if (band && lit !== -1) fill(i);
  };

  buttons.forEach((b, i) => b.addEventListener('click', () => show(i)));
  // Arrow keys move between portraits (roving within the group).
  list.addEventListener('keydown', (e) => {
    const k = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!k) return;
    const i = buttons.indexOf(document.activeElement);
    if (i < 0) return;
    e.preventDefault();
    const n = (i + k + buttons.length) % buttons.length;
    buttons[n].focus();
    show(n);
  });
  show(DEFAULT);
  // Announce changes only after the first render (a live region must exist before it updates).
  requestAnimationFrame(() => current.setAttribute('aria-live', 'polite'));
}
