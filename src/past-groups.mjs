// Every past group, year by year. It sits closed at the end of the Group page until clicked.
import { esc, each, mail } from './html.mjs';

// How many years each person sang with us, this year included. content/same-person.json
// ties together people whose name is written differently from one year to the next.
export function yearsSung({ alumni, members, samePerson }) {
  const sung = new Map();
  const person = (name) => samePerson[name] ?? name;
  const add = (name, mc) => sung.set(person(name), (sung.get(person(name)) ?? new Set()).add(mc));
  for (const g of alumni) for (const line of g.members) add(line.split(', ')[0], g.mc);
  for (const m of members.members) add(m.name, members.mc);
  return (name) => sung.get(person(name))?.size ?? 0;
}

const diamonds = (n) => `<i class="diamonds" style="--n:${n}" role="img" aria-label="${n} ${n === 1 ? 'year' : 'years'}" title="${n} ${n === 1 ? 'year' : 'years'} with us"></i>`;

export function pastGroups(content, note) {
  const { alumni: groups, site } = content;
  const years = yearsSung(content);
  const decade = (g) => `${g.years.slice(0, 3)}0s`;
  const decades = [...new Set(groups.map(decade))];
  const seen = new Set();
  const anchor = (g) => {
    const d = decade(g);
    if (seen.has(d)) return '';
    seen.add(d);
    return ` id="d${d}"`;
  };
  return `<details class="past" id="past">
  <summary><h2>Past Groups</h2></summary>
  <p class="key">${diamonds(1)} Each diamond is a year in the group.</p>
  <div class="find">
    <label>Find a name <input type="search" id="alumni-search" autocomplete="off"></label>
    <nav aria-label="Decades">${each(decades, (d) => `<a class="wide" href="#d${d}">${d}</a>`)}</nav>
  </div>
  <p id="alumni-status" role="status"></p>
  ${note('Diamonds count every year a person is listed, this year included. The 2020–2021 list is missing, so people who sang that year show one too few.')}
${each(groups, (g) => `<section class="year"${anchor(g)}>
  <h3>${esc(g.years)} <span>MC${g.mc}</span></h3>
  ${g.members.length
    ? `<ul>${each(g.members, (line) => {
        const [name, ...voice] = line.split(', ');
        return `<li>${esc(name)} ${diamonds(years(name))}<span>${esc(voice.join(', '))}</span></li>`;
      })}</ul>`
    : `<p>We’re missing this roster. ${mail(site.emails.general)}.</p>`}
</section>`)}
</details>`;
}
