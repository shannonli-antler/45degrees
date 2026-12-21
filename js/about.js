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
     apex of its member's peak: from the portrait's top corners the peak widens by one
     cell per row, so its sides run at exactly 45°, down to the foot of the group.
     Where peaks overlap, a dot belongs to one of them at random, or is a Magnetite "mix"
     dot (more so where more peaks meet). Cells under a portrait stay empty. Seeded, so
     the same pattern draws on every visit; redrawn only when the grid size changes.
     Every dot starts in the disabled grey. When its member is selected, the member's dots
     fill with their colour one by one, spreading out from the portrait (--d is each dot's
     delay); the first fill waits until the group scrolls into view. */
  const band = document.querySelector('[data-emergence]');
  let active = -1;     // member whose peak is lit (-1 until the group has been seen)
  let selected = DEFAULT;
  let drawnCols = 0;
  const seeded = (seed) => () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const drawPeaks = () => {
    const W = band.clientWidth, H = band.clientHeight;
    if (!W || !H) return;
    const cols = W >= 700 ? 100 : W >= 500 ? 80 : 60;
    if (cols === drawnCols) return;
    drawnCols = cols;
    const cell = W / cols;
    const rows = Math.round(H / cell);
    // Portrait tiles in cell units (unscaled layout boxes), relative to the dot field,
    // which starts left of the group by the CSS overhang.
    const dx = list.getBoundingClientRect().left - band.getBoundingClientRect().left;
    const tiles = [...list.children].map((li) => ({
      l: (dx + li.offsetLeft) / cell, t: li.offsetTop / cell,
      r: (dx + li.offsetLeft + li.offsetWidth) / cell, b: (li.offsetTop + li.offsetHeight) / cell,
    }));
    // A peak thins out as it falls away from its portrait, gone by REACH tile-heights below
    // its top; the field's sides and foot dissolve over EDGE cells instead of cutting off.
    const REACH = 1.6;
    const EDGE = cols * 0.1;
    const rand = seeded(45);
    const dots = TEAM.map(() => []);
    for (let y = 0; y < rows; y++) {
      let prev = -1; // owner of the dot to the left (-1: empty)
      for (let x = 0; x < cols; x++) {
        const cx = x + 0.5, cy = y + 0.5;
        if (tiles.some((t) => cx > t.l && cx < t.r && cy > t.t && cy < t.b)) { prev = -1; continue; }
        const owners = [];
        let strength = 0;
        tiles.forEach((t, i) => {
          const below = cy - t.t;
          const fade = 1 - below / (REACH * (t.b - t.t));
          if (below >= 0 && fade > 0 && cx >= t.l - below && cx <= t.r + below) { owners.push(i); strength = Math.max(strength, fade); }
        });
        if (!owners.length) { prev = -1; continue; }
        strength *= Math.min(1, Math.min(cx, cols - cx, rows - cy) / EDGE);
        // Short horizontal runs, like the woven threads; sparser further from the portraits.
        const on = rand() < (prev !== -1 ? 0.55 : 0.36) * Math.sqrt(strength);
        if (!on) { prev = -1; continue; }
        let owner, isMix = false;
        if (owners.length === 1) owner = owners[0];
        else if (rand() < 0.08 * owners.length) { owner = owners[Math.floor(rand() * owners.length)]; isMix = true; }
        else if (owners.includes(prev) && rand() < 0.6) owner = prev;
        else owner = owners[Math.floor(rand() * owners.length)];
        // Distance (in cells) from the owner's portrait, for the fill order.
        const t = tiles[owner];
        const dist = Math.max(t.l - cx, cx - t.r, cy - t.b, 0);
        dots[owner].push({ x, y, dist, jitter: rand(), isMix });
        prev = isMix ? -1 : owner;
      }
    }
    // Fill timing: nearest dots first, spreading out over FILL ms, with a little jitter
    // so it reads as dots arriving one by one rather than a wipe.
    const FILL = 900, JITTER = 140;
    const group = (d, i) => {
      const far = Math.max(1, ...d.map((p) => p.dist));
      return `<g data-i="${i}" style="--dot: var(${COLORS[i]})">` + d.map((p) => {
        const ms = Math.round((p.dist / far) * FILL + p.jitter * JITTER);
        return `<rect${p.isMix ? ' class="m"' : ''} x="${p.x + 0.12}" y="${p.y + 0.12}" width="0.76" height="0.76" style="--d:${ms}ms"/>`;
      }).join('') + '</g>';
    };
    band.innerHTML = `<svg viewBox="0 0 ${cols} ${rows}" preserveAspectRatio="none" focusable="false">${dots.map(group).join('')}</svg>`;
    markPeak();
  };
  const markPeak = () => band.querySelectorAll('g[data-i]').forEach((g) => g.dataset.active = String(Number(g.dataset.i) === active));
  // Tile positions are proportional, so the drawing only changes when the grid size does.
  if (band) {
    drawPeaks();
    new ResizeObserver(drawPeaks).observe(band);
    // First fill when the group is in view.
    const reveal = () => { active = selected; markPeak(); };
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
    if (band && active !== -1) { active = i; markPeak(); }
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
