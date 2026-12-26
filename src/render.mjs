// Turns content + templates into a list of files. Used by build.mjs (writes
// them to dist/) and serve.mjs (local preview).
import { readFileSync, readdirSync } from 'node:fs';
import { loadContent } from './content.mjs';
import { loadPosters } from './posters.mjs';
import { layout } from './layout.mjs';
import { noteFor } from './html.mjs';
import home from './pages/home.mjs';
import book from './pages/book.mjs';
import music from './pages/music.mjs';
import group from './pages/group.mjs';
import about from './pages/about.mjs';
import auditions from './pages/auditions.mjs';
import gallery from './pages/gallery.mjs';
import contact from './pages/contact.mjs';
import notFound from './pages/not-found.mjs';

export const PAGES = {
  '/': home,
  '/book/': book,
  '/music/': music,
  '/group/': group,
  '/about/': about,
  '/auditions/': auditions,
  '/gallery/': gallery,
  '/contact/': contact,
  '/404.html': notFound,
};

// Old Weebly addresses, so existing links and search results keep working.
export const REDIRECTS = {
  '/index.html': '/',
  '/about.html': '/about/',
  '/extended-history.html': '/about/#history',
  '/faq.html': '/auditions/#faq',
  '/music.html': '/music/',
  '/albums.html': '/music/#albums',
  '/current-group.html': '/group/',
  '/previous-groups.html': '/group/#past',
  '/alumni.html': '/group/#past',
  '/alumni/': '/group/#past',
  '/auditions.html': '/auditions/',
  '/audition-sign-up.html': '/auditions/',
  '/contact.html': '/contact/',
};

const read = (name) => readFileSync(new URL(name, import.meta.url));

export function renderSite({ status, preview = false } = {}) {
  const content = loadContent();
  if (status) content.auditions.status = status;
  content.posters = loadPosters();
  const files = new Map();
  for (const [path, page] of Object.entries(PAGES)) {
    const parts = page({ content, note: noteFor(preview) });
    const file = path.endsWith('/') ? `${path}index.html` : path;
    files.set(file, layout({ path, content, preview, ...parts }));
  }
  files.set('/styles.css', read('styles.css'));
  files.set('/site.js', read('site.js'));
  files.set('/home.css', read('home.css'));
  files.set('/home.js', read('home.js'));
  files.set('/look.css', read('look.css'));
  files.set('/look.js', read('look.js'));
  files.set('/music.css', read('music.css'));
  files.set('/music.js', read('music.js'));
  for (const name of ['group', 'about', 'auditions', 'book', 'gallery']) files.set(`/${name}.css`, read(`${name}.css`));
  for (const name of readdirSync(new URL('assets/', import.meta.url))) {
    if (!name.startsWith('.')) files.set(`/assets/${name}`, read(`assets/${name}`));
  }
  files.set('/gallery.js', read('gallery.js'));
  files.set('/book.js', read('book.js'));
  for (const p of content.posters) files.set(`/posters/${p.name}`, p.data);
  files.set('/_redirects', Object.entries(REDIRECTS).map(([from, to]) => `${from} ${to} 301`).join('\n') + '\n');
  const pages = Object.keys(PAGES).filter((p) => p.endsWith('/') && (p !== '/gallery/' || content.posters.length));
  files.set('/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `<url><loc>${content.site.url}${p}</loc></url>`).join('\n')}\n</urlset>\n`);
  files.set('/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${content.site.url}/sitemap.xml\n`);
  return files;
}
