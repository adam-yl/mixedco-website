import { esc, each, mail } from './html.mjs';

export const NAV = [
  ['/music/', 'Music'],
  ['/group/', 'Group'],
  ['/about/', 'About'],
  ['/auditions/', 'Auditions'],
];

export function layout({ path, title, description, body, content }) {
  const { site, auditions, alumni } = content;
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
<link rel="stylesheet" href="/styles.css">
<script src="/site.js" defer></script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
${open ? `<p class="season-bar"><strong>Auditions are open.</strong> ${esc(auditions.dates)}. <a href="/auditions/">How to audition</a></p>` : ''}
<header class="site-header">
  <a class="wordmark" href="/"><img src="/assets/wordmark-red.png" width="800" height="197" alt="Mixed Company home"></a>
  <button class="menu-button" type="button" aria-expanded="false" aria-controls="nav">Menu</button>
  <nav id="nav" aria-label="Main">
    ${each(NAV, ([href, text]) => `<a href="${href}"${current(href)}>${text}</a>`)}
    <a class="button" href="/book/"${current('/book/')}>Book us</a>
  </nav>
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
      <p><a href="/alumni/">Every group since ${site.founded}</a></p>
    </div>
  </div>
</footer>
</body>
</html>
`;
}
