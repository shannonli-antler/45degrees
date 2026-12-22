/* 45 Degrees — About page: team module.
   Figma component "Team module": a directory grid of person cards
   (states Default / Hover / Selected / Dimmed) and a side panel with the
   selected person's portrait and bio.

   One array per discipline column, in the Figma order. Names "Team Member NN"
   are design placeholders, and every member uses the same sample portrait.
   Swap in real data here; the layout follows the data. */
{
  const PORTRAIT = 'assets/img/team-portrait.png';
  const TBD = ['Bio to come.'];
  const member = (n) => ({ name: `Team Member ${String(n).padStart(2, '0')}`, role: 'Role title', bio: TBD });

  const SCOTT = [
    "Before founding 45 Degrees, in 2010, Scott co-founded Soroban Capital Partners, a multi-billion-dollar global investment firm. At Soroban he sat on the Management Committee and the Investment Partners Team, built and monitored the firm's risk analytics and led global trading. He has traded every asset class and all parts of the capital structure around the world, including equities, fixed income, derivatives, rates, FX, commodities, swaps and structured products. Before Soroban, he was Global Head of Trading at TPG-Axon Capital, where he designed and led the trading desk's analytics, technology and infrastructure across offices in New York, London, Hong Kong and Tokyo. He began his career in 2001 as an Analyst at Goldman Sachs and went on to become a cross-asset arbitrage trader in the firm's elite proprietary Risk Arbitrage and Principal Strategies Group.",
    "Scott is a founding donor of The New Instrument Fund at the Institute for Advanced Study in Princeton, pairing leading scholars with frontier AI in mathematics, theoretical physics and astrophysics. He serves on the boards of the Bridge to Impact Grant and the ODEM Academy, and for over a decade has served on the Board of Directors of Success Academy Charter Schools, where he is Vice Chair and Treasurer. He serves on the Advisory Committee of the New York Stock Exchange and is a Chairman's Circle Centennial Member of The Economic Club of New York. A lifelong student of probability, he also took first place at the 2016 Wall Street Annual International Poker Tournament.",
    "Scott earned his B.S. from the University of Florida with a double major in International Economics and Finance.",
  ];
  const SUSAN = [
    "Prior to co-founding 45 Degrees, Susan spent more than eight years at Blackstone. Most recently she was a Principal in Blackstone Credit & Insurance (BXCI), responsible for identifying and executing key strategic initiatives to grow the firm's global liquid credit business, a platform of more than $125 billion. She began her career in Blackstone Multi-Asset Investing (BXMA), working across product strategy, investor relations and business development. She later served as Chief of Staff to the Global Head of Corporate Affairs.",
    "Susan was a member of the second cohort of Schwarzman Scholars at Tsinghua University in Beijing, where she earned an M.S. in Global Affairs. She also holds an M.S. in Business Management and a B.A. in International Relations and Mandarin from the University of Florida. At UF she served concurrently as Student Body President and as a member of the Board of Trustees. She serves on the boards of the University of Florida Foundation and STRIVE.",
  ];

  const COLUMNS = [
    { group: 'Leadership', people: [
      { name: 'Scott J. Friedman', role: 'Founder, Chief Investment Officer', bio: SCOTT },
      { name: 'Susan Webster Murphy', role: 'Co-Founder, Partner, President, Chief Operating Officer', bio: SUSAN },
      member(6), member(7)] },
    { group: 'Research', people: [
      { name: 'Charles S. Krumholz', role: 'Co-Founder, Partner, Global Head of Fundamental Research', bio: TBD },
      member(8), member(9), member(10)] },
    { group: 'AI & Quant', people: [
      { name: 'Alejandro Lopez-Lira', role: 'Partner, Global Head of AI and Quantitative Research', bio: TBD },
      member(11), member(12), member(13)] },
    { group: 'Trading', people: [
      { name: 'Samuel D. Koyfman', role: 'Head of Trading', bio: TBD },
      member(14), member(15), member(16)] },
    { group: 'Operations', people: [member(17), member(18), member(19), member(20)] },
  ];
  const PEOPLE = COLUMNS.flatMap((c) => c.people);

  /* ---------- Directory ---------- */
  const grid = document.querySelector('[data-team]');
  let k = 0;
  grid.style.setProperty('--rows', Math.max(...COLUMNS.map((c) => c.people.length)));
  grid.innerHTML = COLUMNS.map((c, i) => `
    <section class="team-col" aria-labelledby="team-col-${i}">
      <h3 id="team-col-${i}" class="sr-only">${esc(c.group)}</h3>
      <ul class="team-col__list" role="list">
        ${c.people.map((p) => `<li>
          <button class="person" type="button" aria-haspopup="dialog" data-i="${k++}">
            <span class="person__face">
              <img class="person__photo" src="${PORTRAIT}" alt="" width="152" height="152" loading="lazy">
              <span class="person__plus" aria-hidden="true"><svg viewBox="0 0 12 12" width="12" height="12" fill="none"><path d="M6 1v10M1 6h10" stroke="currentColor" stroke-width="1.2"/></svg></span>
            </span>
            <span class="person__name">${esc(p.name)}</span>
            <span class="person__role">${esc(p.role)}</span>
          </button>
        </li>`).join('')}
      </ul>
    </section>`).join('');
  const cards = [...grid.querySelectorAll('.person')];

  /* ---------- Hover / focus ----------
     One active card at a time ([data-hot]); the grid carries [data-hovering]
     so the others dim. Leaving a card waits briefly before un-dimming, so
     crossing the gap to the next card doesn't flash the grid back to full. */
  const GRACE = 140; // ms
  let hot = null, timer = 0;
  const setHot = (card) => {
    clearTimeout(timer);
    if (card === hot) return;
    hot?.removeAttribute('data-hot');
    hot = card;
    card?.setAttribute('data-hot', '');
    grid.toggleAttribute('data-hovering', !!card);
  };
  const release = () => { clearTimeout(timer); timer = setTimeout(() => setHot(null), GRACE); };
  cards.forEach((c) => {
    // Mouse and pen only: a tap on touch screens shouldn't leave the grid dimmed.
    c.addEventListener('pointerenter', (e) => { if (e.pointerType !== 'touch') setHot(c); });
    c.addEventListener('pointerleave', (e) => { if (e.pointerType !== 'touch') release(); });
    c.addEventListener('focus', () => { if (c.matches(':focus-visible')) setHot(c); });
    c.addEventListener('blur', release);
  });

  /* ---------- Side panel ---------- */
  const panel = document.querySelector('[data-team-panel]');
  const name = panel.querySelector('[data-panel-name]');
  const bio = panel.querySelector('[data-panel-bio]');
  let opener = null;

  const open = (i, from) => {
    const p = PEOPLE[i];
    opener = from;
    name.textContent = p.name;
    bio.innerHTML = p.bio.map((t) => `<p>${esc(t)}</p>`).join('');
    cards.forEach((c) => c.toggleAttribute('data-selected', c === from));
    if (!panel.open) {
      panel.showModal();
      window.lenis?.stop();
    }
    panel.querySelector('.team-panel__inner').scrollTop = 0;
  };
  const close = () => panel.open && panel.close();

  panel.addEventListener('close', () => {
    cards.forEach((c) => c.removeAttribute('data-selected'));
    setHot(null); // clear the hover the click left behind; focus below re-applies it for keyboard users
    window.lenis?.start();
    opener?.focus({ preventScroll: true });
  });
  panel.querySelector('[data-panel-close]').addEventListener('click', close);
  // Clicking the dimmed page (the backdrop) closes the panel.
  panel.addEventListener('click', (e) => { if (e.target === panel) close(); });
  cards.forEach((c) => c.addEventListener('click', () => open(+c.dataset.i, c)));

  // Markdown export of the page gets the whole directory.
  addEventListener('claude:export', (e) => e.detail?.setRows?.('[data-team]',
    COLUMNS.flatMap((c) => c.people.map((p) => ({ Group: c.group, Name: p.name, Role: p.role })))));
}
