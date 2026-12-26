import { esc, each, mail } from './html.mjs';
import { clef, signature } from './marks.mjs';

export const NAV = [
  ['/music/', 'Music'],
  ['/group/', 'Group'],
  ['/about/', 'About'],
  ['/auditions/', 'Auditions'],
  ['/gallery/', 'Gallery'],
];

export function layout({ path, title, description, body, content, preview = false, head = '', pageClass = '' }) {
  const { site, auditions, alumni } = content;
  // Gallery joins the menu once src/posters/ has a poster in it.
  const nav = NAV.filter(([href]) => href !== '/gallery/' || preview || content.posters.length);
  const open = auditions.status === 'open';
  const fullTitle = path === '/' ? `${site.name} | ${site.tagline}` : `${title} | ${site.name}`;
  const current = (href) => (href === path ? ' aria-current="page"' : '');
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(description)}">
${path === '/404.html' ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${esc(site.url + path)}">`}
<meta property="og:title" content="${esc(fullTitle)}">
<meta property="og:description" content="${esc(description)}">
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/styles.css">
${head}
<script>try { if (Date.now() - sessionStorage.getItem('wipe') < 8000) document.documentElement.classList.add('arriving'); sessionStorage.removeItem('wipe'); } catch {}</script>
<script src="/site.js" defer></script>
</head>
<body${pageClass ? ` class="${pageClass}"` : ''}>
<div class="wipe" aria-hidden="true">${clef('')}</div>
<a class="skip" href="#main">Skip to content</a>
${open ? `<p class="season-bar"><strong>Auditions are open.</strong> ${esc(auditions.dates)}. <a href="/auditions/">How to audition</a></p>` : ''}
<header class="site-header">
  <a class="wordmark" href="/">${signature('Mixed Company home')}</a>
  <button class="menu-button" type="button" aria-expanded="false" aria-controls="nav">Menu</button>
  <nav id="nav" aria-label="Main">
    ${each(nav, ([href, text]) => `<a href="${href}"${current(href)}>${text}</a>`)}
  </nav>
  <a class="button header-book" href="/book/"${current('/book/')}>Book us</a>
</header>
<main id="main">
${body}
</main>
<footer class="site-footer">
  <div class="footer-inner">
    <div>
      <img src="/assets/wordmark-white.png" width="800" height="197" alt="Mixed Company" loading="lazy">
      <p>Singing at Stanford since ${site.founded}.</p>
    </div>
    <div>
      <h2>Bookings</h2>
      <p>${mail(site.emails.bookings)}</p>
      <h2>Everything else</h2>
      <p>${mail(site.emails.general)}<br><a href="/contact/">Officers and mailing address</a></p>
    </div>
    <div>
      <h2>Follow</h2>
      <ul>${each(Object.entries(site.social), ([name, url]) => `<li><a href="${esc(url)}">${esc(name)}</a></li>`)}</ul>
    </div>
    <div>
      <h2>Listen</h2>
      <ul>${each(Object.entries(site.listen), ([name, url]) => `<li><a href="${esc(url)}">${esc(name)}</a></li>`)}</ul>
      <h2>Alumni</h2>
      <p><a href="/group/#past">Past Groups</a></p>
    </div>
  </div>
</footer>
</body>
</html>
`;
}
