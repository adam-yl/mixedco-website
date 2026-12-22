import { esc, each, mail } from '../html.mjs';

export default function alumni({ content, note }) {
  const { alumni: groups, site } = content;
  const decade = (g) => `${g.years.slice(0, 3)}0s`;
  const decades = [...new Set(groups.map(decade))];
  const seen = new Set();
  const anchor = (g) => {
    const d = decade(g);
    if (seen.has(d)) return '';
    seen.add(d);
    return ` id="d${d}"`;
  };
  return {
    title: 'Alumni',
    description: 'Every member of Stanford Mixed Company, year by year, back to the founding group of 1985.',
    body: `
<section class="wrap page-head">
  <h1>Every group since ${site.founded}</h1>
  <div class="alumni-tools">
    <label>Find a name <input type="search" id="alumni-search" autocomplete="off"></label>
    <nav aria-label="Decades">${each(decades, (d) => `<a href="#d${d}">${d}</a>`)}</nav>
  </div>
  <p id="alumni-status" role="status"></p>
  ${note('Searching shows every year a person sang with us. This page is for alumni and for keeping the record, so it is linked from Group and the footer rather than the main menu.')}
</section>
<div class="wrap roster">
${each(groups, (g) => `<section class="year"${anchor(g)}>
  <h2>${esc(g.years)} <span>MC${g.mc}</span></h2>
  ${g.members.length
    ? `<ul>${each(g.members, (line) => {
        const [name, ...voice] = line.split(', ');
        return `<li>${esc(name)} <span>${esc(voice.join(', '))}</span></li>`;
      })}</ul>`
    : `<p>We’re missing this roster. Were you in the group? Write to ${mail(site.emails.general)}.</p>`}
</section>`)}
</div>`,
  };
}
