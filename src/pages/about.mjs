import { esc, each, photo } from '../html.mjs';

export default function about({ content, note }) {
  const { site, history, faq } = content;
  return {
    title: 'About',
    description: 'How Stanford Mixed Company started in 1985, what we have done since, and the shows we put on every year.',
    body: `
<section class="wrap page-head">
  <h1>About Mixed Company</h1>
  <p class="lead">We’re ${esc(site.tagline)}. We’ve been singing pop, R&amp;B and everything in between since ${site.founded}.</p>
</section>

<section class="wrap split">
  <div>
    <h2>How it started</h2>
    <p>In fall 1985, Stanford had three a cappella groups: the all-male Mendicants and Fleet Street, and the all-female Counterpoint. Bonnie Zare wanted to sing, but none of them fit, so she put up flyers for a new “co-ed a cappella singing ensemble.” Gina DeLuca and Fritz Stewart had been planning the same thing. The three joined up and held auditions.</p>
    <p>The name came up while the group was trying to decide what to call itself for its first concert. Nobody was quite sold on “Mixed Company.” Fritz said they could use it until they thought of something better.</p>
  </div>
  ${photo('The founding group or an early concert, 1980s')}
  ${note('Stanford’s library holds a Mixed Company archive (SC1261, 1987–2007). It may have early photos.')}
</section>

<section class="wrap" id="history">
  <h2>Since then</h2>
  <ol class="timeline">${each(history, (h) => `<li><strong>${esc(h.year)}</strong><p>${esc(h.text)}</p></li>`)}</ol>
  ${note('A short version of the old Extended History page. The full text is in the backup; some of its stories are inside jokes that a client should not land on.')}
</section>

<section class="wrap">
  <h2>Every year</h2>
  <div class="shows">${each(site.shows, (s) => `<article>${photo(s.name)}<h3>${esc(s.name)}</h3><p class="when">${esc(s.when)}</p><p>${esc(s.text)}</p></article>`)}</div>
</section>

<section class="wrap faq">
  <h2>What is a cappella?</h2>
  ${each(faq[0].answer, (p) => `<p>${esc(p)}</p>`)}
</section>`,
  };
}
