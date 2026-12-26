import { esc, each, picture, photo, ask, LOOK } from '../html.mjs';

export default function about({ content, note }) {
  const { site, history, faq, bio } = content;
  return {
    title: 'About',
    description: 'How Stanford Mixed Company started in 1985, what we have done since, and the shows we put on every year.',
    pageClass: 'look',
    head: `${LOOK}
<link rel="stylesheet" href="/about.css">`,
    body: `
<section class="photo-hero" data-tone="stage">
  ${picture('about', [1000, 2000], 'The group singing with arms raised under the Mixed Company banner, in front of a full room', true)}
  <div class="photo-hero-text">
    <h1>About us</h1>
    <p>We’re ${esc(site.tagline)}. We’ve been singing pop, R&amp;B and everything in between since ${site.founded}.</p>
  </div>
</section>

<section class="cream rises before-rise" data-tone="light">
  <div class="story">
    <div class="story-text">
      <h2>How it started</h2>
      ${each(bio.history, (p) => `<p>${esc(p)}</p>`)}
      <p>The name came up while the group was trying to decide what to call itself for its first concert. Nobody was quite sold on “Mixed Company.” Fritz said they could use it until they thought of something better.</p>
    </div>
    <img class="fade-up" src="/assets/crowd.webp" width="960" height="642" alt="Dozens of singers in black, white and red fill a theatre stage" loading="lazy">
  </div>
  ${note('Stanford’s library holds a Mixed Company archive (SC1261, 1987–2014) with six posters, most with photos of the group. See docs/BRAND.md.')}
</section>

<section class="dark rises before-rise" id="history" data-tone="dark">
  <h2>Since then</h2>
  <ol class="years">${each(history, (h) => `<li class="fade-up"><strong class="wide">${esc(h.year)}</strong><p>${esc(h.text)}</p></li>`)}</ol>
  ${note('A short version of the old Extended History page. The full text is in the backup; some of its stories are inside jokes that a client should not land on.')}
</section>

<section class="cream rises before-rise" data-tone="light">
  <h2>Every year</h2>
  <ul class="year-shows">${each(site.shows, (s) => `<li class="fade-up">${s.photo ? `<img src="/assets/${esc(s.photo)}" alt="${esc(s.photoAlt)}" loading="lazy">` : photo(`${s.name} photo`)}<h3>${esc(s.name)}</h3><p>${esc(s.when)}</p></li>`)}</ul>
</section>

<section class="dark rises" data-tone="dark">
  <div class="acappella">
    <h2>What is a cappella?</h2>
    <div>${each(faq[0].answer, (p) => `<p>${esc(p)}</p>`)}</div>
  </div>
</section>
${ask(site)}`,
  };
}
