// Small helpers shared by every page.
const ENTITIES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => ENTITIES[c]);
export const each = (list, fn) => list.map(fn).join('\n');

// Grey box standing in for a photo. The label says what the real one should show.
export const photo = (label, cls = '') =>
  `<div class="photo ${cls}" role="img" aria-label="Placeholder: ${esc(label)}"><span>${esc(label)}</span></div>`;

export const button = (href, text, cls = '') => `<a class="button ${cls}" href="${esc(href)}">${esc(text)}</a>`;
export const mail = (address) => `<a href="mailto:${esc(address)}">${esc(address)}</a>`;

// Design note. Shown only in the local preview, never in a real build.
export const noteFor = (preview) => (text) => (preview ? `<p class="wf-note">${esc(text)}</p>` : '');

// Photos fill the screen, so on a tall phone they are drawn wider than the screen itself.
export const picture = (name, widths, alt, eager = false) =>
  `<img src="/assets/${name}-${widths[1]}.webp" srcset="${widths.map((w) => `/assets/${name}-${w}.webp ${w}w`).join(', ')}" sizes="max(100vw, 150vh)" alt="${esc(alt)}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'}>`;

// A link to YouTube. look.js turns it into a player on the page when it is clicked.
export const video = (v, cls = '', extra = '') => `<a class="video ${cls}" href="https://www.youtube.com/watch?v=${esc(v.id)}" data-video="${esc(v.id)}"${extra}>
    <img src="/assets/${esc(v.still)}" width="1280" height="720" alt="" loading="lazy">
    <span class="play" aria-hidden="true"></span>
    <span class="video-title">${esc(v.title)}</span>
  </a>`;

// Numbered steps, each number in a red diamond. A step has a text and maybe a title.
export const steps = (list) => `<ol class="diamond-steps">${each(list, (s, i) => `<li class="fade-up"><span class="number wide" aria-hidden="true">${i + 1}</span><div>${s.title ? `<h3>${esc(s.title)}</h3>` : ''}<p>${esc(s.text)}</p></div></li>`)}</ol>`;

// What a finished page puts in its head, with pageClass 'look'.
export const LOOK = `<meta name="theme-color" content="#efe2c9">
<link rel="preload" href="/assets/mona-sans.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/look.css">
<script src="/look.js" defer></script>`;

// The closing invitation to book, on finished pages.
export const ask = (site) => `<section class="ask" data-tone="red">
  <h2>Have us sing at your event.</h2>
  <div class="actions">${button('/book/', 'Request a quote')}</div>
  <p>${mail(site.emails.bookings)}</p>
</section>`;
