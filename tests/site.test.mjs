import test from 'node:test';
import assert from 'node:assert/strict';
import { renderSite, REDIRECTS } from '../src/render.mjs';
import { check, loadContent } from '../src/content.mjs';
import { yearsSung } from '../src/past-groups.mjs';

const htmlOf = (files) => [...files].filter(([path]) => path.endsWith('.html'));

for (const status of ['open', 'closed']) {
  test(`every internal link and file works (${status})`, () => {
    const files = renderSite({ status });
    const resolve = (path) => files.get(path.endsWith('/') ? `${path}index.html` : path);
    for (const [page, html] of htmlOf(files)) {
      for (const [, link] of html.matchAll(/(?:href|src)="((?:\/|#)[^"]*)"/g)) {
        const [path, hash] = link.split('#');
        const target = path ? resolve(decodeURIComponent(path)) : html;
        assert.ok(target, `${page} links to ${link}, which does not exist`);
        if (hash) assert.ok(String(target).includes(`id="${hash}"`), `${page} links to missing section ${link}`);
      }
    }
  });
}

test('old addresses lead to real pages', () => {
  const files = renderSite();
  for (const to of Object.values(REDIRECTS)) {
    const [path, hash] = to.split('#');
    const html = files.get(`${path}index.html`);
    assert.ok(html, to);
    if (hash) assert.ok(html.includes(`id="${hash}"`), to);
  }
});

test('sign-up link and audition bar appear only when auditions are open', () => {
  const { auditions } = loadContent();
  const all = (status) => htmlOf(renderSite({ status })).map(([, h]) => h).join('');
  assert.ok(all('open').includes(auditions.signupUrl) && all('open').includes('season-bar'));
  assert.ok(!all('closed').includes(auditions.signupUrl) && !all('closed').includes('season-bar'));
});

test('design notes stay out of the real build', () => {
  for (const [page, html] of htmlOf(renderSite())) assert.ok(!html.includes('wf-'), page);
});

test('diamonds count years once each, across spellings and this year', () => {
  const years = yearsSung({
    alumni: [{ mc: 41, members: ['Nick B, Alto'] }, { mc: 40, members: ['Nicholas B, Alto', 'Jo C, Bass'] }],
    members: { mc: 42, members: [{ name: 'Nick B' }] },
    samePerson: { 'Nicholas B': 'Nick B' },
  });
  assert.deepEqual([years('Nick B'), years('Nicholas B'), years('Jo C')], [3, 3, 1]);
});

test('content mistakes are reported', () => {
  const content = loadContent();
  content.auditions.status = 'maybe';
  content.alumni[0].members.push('No Voice Part');
  assert.equal(check(content).length, 2);
});
