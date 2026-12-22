/* 45 Degrees — About page: team directory.
   One array per discipline column, in the Figma order (Column / Leadership,
   Research, AI & Quant, Trading, Operations). Names marked sample are design
   placeholders, and every member uses the same sample portrait.
   Swap in real data here; the layout follows the data. */
{
  const PORTRAIT = 'assets/img/team-portrait.png';
  const member = (n) => ({ name: `Team Member ${String(n).padStart(2, '0')}`, role: 'Role title' });
  const COLUMNS = [
    { group: 'Leadership', people: [
      { name: 'Scott J. Friedman', role: 'Founder, Chief Investment Officer' },
      { name: 'Susan Webster Murphy', role: 'Co-Founder, President, COO' },
      member(6), member(7)] },
    { group: 'Research', people: [
      { name: 'Charles S. Krumholz', role: 'Co-Founder, Head of Fundamental Research' },
      member(8), member(9), member(10)] },
    { group: 'AI & Quant', people: [
      { name: 'Alejandro Lopez-Lira', role: 'Partner, Head of AI & Quant Research' },
      member(11), member(12), member(13)] },
    { group: 'Trading', people: [
      { name: 'Samuel D. Koyfman', role: 'Head of Trading' },
      member(14), member(15), member(16)] },
    { group: 'Operations', people: [member(17), member(18), member(19), member(20)] },
  ];

  document.querySelector('[data-team]').innerHTML = COLUMNS.map((c, i) => `
    <section class="team-col" aria-labelledby="team-col-${i}">
      <h3 id="team-col-${i}" class="sr-only">${esc(c.group)}</h3>
      <ul class="team-col__list" role="list">
        ${c.people.map((p) => `<li class="person">
          <img class="person__photo cut" src="${PORTRAIT}" alt="" width="152" height="152" loading="lazy">
          <p class="person__name">${esc(p.name)}</p>
          <p class="person__role">${esc(p.role)}</p>
        </li>`).join('')}
      </ul>
    </section>`).join('');

  // Markdown export of the page gets the whole directory.
  addEventListener('claude:export', (e) => e.detail?.setRows?.('[data-team]',
    COLUMNS.flatMap((c) => c.people.map((p) => ({ Group: c.group, Name: p.name, Role: p.role })))));
}
