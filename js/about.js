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
  const PORTRAIT = 'assets/img/team-portrait.png';
  const DEFAULT = 2; // Figma shows Active=3 on load

  const list = document.querySelector('[data-team]');
  const bio = document.querySelector('[data-bio]');

  list.innerHTML = TEAM.map((m, i) => `<li class="team__member">
    <button class="team__btn" type="button" aria-pressed="false" data-i="${i}" aria-label="${esc(m.name)}, ${esc(m.role)}">
      <img src="${PORTRAIT}" alt="" width="252" height="252" loading="lazy">
    </button></li>`).join('');
  const buttons = [...list.querySelectorAll('.team__btn')];

  // Full bio, never truncated.
  const card = (m) => `<div>
        <h3 class="t-h3 team__name">${esc(m.name)}</h3>
        <p class="team__role">${esc(m.role)}</p>
      </div>
      <div class="team__text">${m.bio.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
      ${m.bio === TBD ? '<p class="t-caption c-tertiary">Sample: portrait and bio are placeholders from the design.</p>' : ''}`;

  // Hidden copies of every bio share the visible bio's grid cell, so the box is always
  // as tall as the longest one and the page doesn't shift when the selection changes.
  bio.innerHTML = `<div class="team__bio-current" aria-live="off"></div>`
    + TEAM.map((m) => `<div class="team__bio-sizer" aria-hidden="true">${card(m)}</div>`).join('');
  const current = bio.querySelector('.team__bio-current');

  const show = (i) => {
    buttons.forEach((b, j) => b.setAttribute('aria-pressed', String(j === i)));
    current.innerHTML = card(TEAM[i]);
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
