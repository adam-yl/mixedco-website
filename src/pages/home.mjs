import { esc, each, photo, button } from '../html.mjs';
import { songTable } from './music.mjs';

export default function home({ content, note }) {
  const { site, auditions, repertoire } = content;
  const open = auditions.status === 'open';
  const hero = open
    ? `<h1>Sing with us this year.</h1>
       <p>Mixed Company is ${esc(site.tagline)}. No formal training needed.</p>
       <div class="actions">${button(auditions.signupUrl, 'Sign up to audition')}${button('/auditions/', 'What to expect', 'quiet')}</div>`
    : `<h1>${esc(site.tagline).replace(/all-\w+/g, '<span class="nowrap">$&</span>')}.</h1>
       <p>Pop, R&amp;B, indie and classics, sung live at events across the Bay Area.</p>
       <div class="actions">${button('/book/', 'Book us')}${button('#watch', 'Watch us sing', 'quiet')}</div>`;
  return {
    title: 'Home',
    description: 'Stanford Mixed Company is Stanford’s oldest all-gender, all-genre a cappella group. Book us for weddings, corporate parties and events across the Bay Area.',
    body: `
<section class="hero">
  ${photo('Full group on stage, in black, white and a splash of red', 'hero-photo')}
  <div class="hero-text">${hero}</div>
  ${note('Hero: the one photo that sells the group. It speaks to people booking a gig most of the year, and to auditioning students during audition week. Use the bar at the bottom of the screen to switch.')}
</section>

<section class="wrap split">
  <div>
    <h2>Book us for your event</h2>
    <p>We bring music from five decades to any occasion, in our signature black, white and splash of red. Tell us about your event and we’ll reply with what we can offer and a price quote.</p>
    ${button('/book/', 'Request a quote')}
  </div>
  <ul class="big-list">${each(site.events, (e) => `<li>${esc(e)}</li>`)}</ul>
  ${note('Booking comes straight after the hero because gigs fund the group. Open question: do we want client quotes or names of past clients here?')}
</section>

<section class="wrap" id="watch">
  <h2>Hear what you’d be booking</h2>
  <div class="videos">
    ${each(site.videos, (v) => `<a class="video" href="https://www.youtube.com/watch?v=${esc(v.id)}">${photo(`Video still: ${v.title}`)}<span>${esc(v.title)} (YouTube)</span></a>`)}
  </div>
  <p>ICCA semifinalists in 2022 and 2023, with awards for Best Choreography, Best Arrangement and Best Vocal Percussion along the way.</p>
  ${note('Two videos, the same ones as the old site. The first should be the strongest live performance, since that is what a client is paying for.')}
</section>

<section class="wrap">
  <h2>What we’re singing now</h2>
  ${songTable(repertoire.slice(0, 6))}
  <p><a href="/music/#repertoire">See all ${repertoire.length} songs</a></p>
</section>

<section class="wrap">
  <h2>See us live</h2>
  <div class="shows">
    ${each(site.shows, (s) => `<article>${photo(`${s.name} photo or poster`)}<h3>${esc(s.name)}</h3><p class="when">${esc(s.when)}</p><p>${esc(s.text)}</p></article>`)}
  </div>
  ${note('Yearly shows. When a date is set, this could show the date and a ticket link.')}
</section>

<section class="wrap split">
  <div>
    <h2>Meet the group</h2>
    <p>We’re Stanford students from every kind of musical background: choirs, garage bands, musical theatre, and no training at all.</p>
    <p><a href="/group/">Current members</a><br><a href="/alumni/">Every group since ${site.founded}</a></p>
  </div>
  ${photo('Candid group photo: tour, retreat or rehearsal')}
</section>`,
  };
}
