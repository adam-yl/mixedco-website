// npm run dev: local preview at http://localhost:4180/
// Pages are rebuilt on every request, so save a file and refresh.
import { createServer } from 'node:http';
import { extname } from 'node:path';
import { renderSite, REDIRECTS } from './src/render.mjs';

const PORT = Number(process.env.PORT ?? 4180);
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain' };

const bar = (path, status, notes) => {
  const link = (key, value, text, on) => `<a href="${path}?${key}=${value}"${on ? ' aria-current="true"' : ''}>${text}</a>`;
  return `<aside class="wf-bar" aria-label="Wireframe controls"><span>Preview</span>
<span>${link('auditions', 'closed', 'Rest of year', status === 'closed')}${link('auditions', 'open', 'Audition week', status === 'open')}</span>
<span>${link('notes', 'on', 'Notes', notes)}${link('notes', 'off', 'No notes', !notes)}</span></aside>`;
};

createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  const send = (code, type, body, headers = {}) => {
    res.writeHead(code, { 'Content-Type': `${type}; charset=utf-8`, 'Cache-Control': 'no-store', ...headers });
    res.end(body);
  };
  for (const [key, allowed] of [['auditions', ['open', 'closed']], ['notes', ['on', 'off']]]) {
    if (allowed.includes(url.searchParams.get(key))) {
      res.writeHead(302, { Location: url.pathname, 'Set-Cookie': `wf_${key}=${url.searchParams.get(key)}; Path=/; SameSite=Lax` });
      return res.end();
    }
  }
  if (Object.hasOwn(REDIRECTS, url.pathname)) {
    res.writeHead(302, { Location: REDIRECTS[url.pathname] });
    return res.end();
  }
  const cookie = req.headers.cookie ?? '';
  const status = cookie.match(/wf_auditions=(open|closed)/)?.[1] ?? 'closed';
  const notes = !cookie.includes('wf_notes=off');
  try {
    const files = renderSite({ status, preview: notes });
    const path = url.pathname.endsWith('/') ? `${url.pathname}index.html` : decodeURIComponent(url.pathname);
    const found = files.has(path);
    if (!found && files.has(`${path}/index.html`)) {
      res.writeHead(302, { Location: `${url.pathname}/` });
      return res.end();
    }
    const name = found ? path : '/404.html';
    let body = files.get(name);
    if (name.endsWith('.html')) body = body.replace('</body>', `${bar(found ? url.pathname : '/', status, notes)}\n</body>`);
    send(found ? 200 : 404, TYPES[extname(name).toLowerCase()] ?? 'application/octet-stream', body);
  } catch (error) {
    send(500, 'text/plain', error.message);
  }
}).listen(PORT, '127.0.0.1', () => console.log(`Preview: http://localhost:${PORT}/`));
