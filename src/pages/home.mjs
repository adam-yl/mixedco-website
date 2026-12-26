// The home page is one long scroll through a diamond. The scenes, in order:
// opening diamond, bio, music, albums, shows, booking.
// home.css holds the look and home.js reports how far each scene has scrolled.
import { esc, each, button, mail, photo, picture, video, LOOK } from '../html.mjs';
import { clef } from '../marks.mjs';

// Height of each album cover on the staff, like notes in a tune.
const TUNE = [3, 1, 2, 0, 2, 4, 3, 1, 0, 2, 3, 1, 4, 2, 0, 1, 2];

// Bio text: *stars* around a title make it italic.
const text = (p) => esc(p).replace(/\*(.+?)\*/g, '<em>$1</em>');

export default function home({ content }) {
  const { site, auditions, albums, bio } = content;
  const open = auditions.status === 'open';
  const { release } = site;
  const firstAlbum = Math.min(...albums.map((a) => a.year));
  const intro = open
    ? `<h1>Sing with us this year.</h1>
       <div><p>Mixed Company is ${esc(site.tagline)}. No formal training needed.</p>
       <div class="actions">${button(auditions.signupUrl, 'Sign up to audition')}${button('/auditions/', 'What to expect', 'quiet')}</div></div>`
    : `<h1>${esc(site.tagline).replace(/all-\w+/g, '<span class="nowrap">$&</span>')}.</h1>
       <div><p>Pop, R&amp;B, indie and classics, sung live at events across the Bay Area.</p>
       <div class="actions">${button('/book/', 'Book us')}${button('#watch', 'Watch us sing', 'quiet')}</div></div>`;

  return {
    title: 'Home',
    description: 'Stanford Mixed Company is Stanford’s oldest all-gender, all-genre a cappella group. Book us for weddings, corporate parties and events across the Bay Area.',
    pageClass: 'look home',
    head: `${LOOK}
<link rel="stylesheet" href="/home.css">
<script src="/home.js" defer></script>`,
    body: `
<section class="scene opening" data-scene data-hold data-tone="light">
  <div class="stage">
    <div class="opening-mark">
      <div class="diamond-glow"></div>
      <div class="diamond-frame"></div>
      <div class="diamond-red"></div>
      ${clef('diamond-clef')}
      <p class="corner corner-left">Stanford a cappella</p>
      <p class="corner corner-right">since ${site.founded}</p>
    </div>
    <div class="opening-view">
      <div class="opening-photo">${picture('stage', [1000, 2000, 3000], 'Thirteen Mixed Company singers in a line, each with a microphone, under a red Mixed Company banner and a string of balloons', true)}</div>
      <div class="opening-text">${intro}</div>
    </div>
  </div>
</section>

<section class="bio rises" data-tone="light">
  <div class="bio-intro">
    <h2>Who are we?</h2>
    <div>${each(bio.intro, (p) => `<p>${text(p)}</p>`)}
      <p class="links"><a href="/about/">Read our history</a></p></div>
  </div>
</section>

<section class="watch rises" id="watch" data-tone="dark">
  <h2>Check out our music.</h2>
  ${video(site.videos[0], 'main-video', ' data-enter')}
  <div class="watch-more">
    <div class="release">
      <h3>${esc(release.title)}</h3>
      <p>Latest release.${release.songs.length > 1 && release.songs.length < 6 ? ` Hear ${esc(new Intl.ListFormat('en').format(release.songs))}.` : ''}</p>
      <p class="links">${each(Object.entries(release.listen), ([name, url]) => `<a href="${esc(url)}">${esc(name)}</a>`)}</p>
    </div>
    <a class="cover" href="${esc(release.listen.Spotify)}" data-enter><img src="/assets/${esc(release.cover)}" width="800" height="800" alt="${esc(release.title)} cover" loading="lazy"></a>
  </div>
  <div class="listen">
    <iframe src="${esc(site.listen.Spotify.replace('.com/', '.com/embed/'))}?theme=0" title="Spotify player: Stanford Mixed Company" height="352" loading="lazy" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"></iframe>
    <div>
      <h3>Listen to more</h3>
      <ul>${each([...Object.entries(site.listen), ['YouTube', site.social.YouTube]], ([name, url]) => `<li><a href="${esc(url)}">${esc(name)}</a></li>`)}</ul>
    </div>
  </div>
</section>

<section class="scene records rises" data-scene data-tone="light">
  <div class="stage">
    <div class="records-head">
      <h2>On record since ${firstAlbum}.</h2>
    </div>
    <div class="strip" tabindex="0" role="region" aria-label="Albums, oldest first">
      <ol>
        ${each([...albums].sort((a, b) => a.year - b.year), (a, i) => `<li style="--n:${TUNE[i % TUNE.length]}">${a.cover ? `<img src="/assets/${esc(a.cover)}" width="400" height="400" alt="" loading="lazy">` : ''}<span class="year-made">${a.year}</span><span>${esc(a.title)}</span></li>`)}
      </ol>
    </div>
  </div>
</section>

<section class="live" data-tone="light">
  <h2>See us live</h2>
  <ul>
    ${each(site.shows, (s) => `<li data-enter>${s.photo ? `<img src="/assets/${esc(s.photo)}" alt="${esc(s.photoAlt)}" loading="lazy">` : photo(`${s.name} photo`)}<h3>${esc(s.name)}</h3><p class="when">${esc(s.when)}</p></li>`)}
  </ul>
</section>

<section class="scene finale" data-scene data-tone="light" data-tone-late="red">
  <div class="stage">
    <div class="diamond-glow"></div>
    <div class="finale-red"></div>
    ${clef('finale-clef')}
    <div class="finale-content">
      <div class="finale-text">
        <h2>Have us sing at your event.</h2>
        <p class="occasions">${esc(new Intl.ListFormat('en').format([...site.events.map((e, i) => (i ? e.toLowerCase() : e)), 'more']))}.</p>
        <p>Tell us about your event and we’ll reply with what we can offer and a price quote.</p>
        <div class="actions">${button('/book/', 'Request a quote')}</div>
        <p>${mail(site.emails.bookings)}</p>
      </div>
      <div class="finale-photo">${picture('hear-us-sing', [800, 1400], 'A singer in the middle of a big note, with the rest of the group singing around them in front of red tinsel')}</div>
    </div>
  </div>
</section>`,
  };
}
