// npm run release: finds the group's newest release on Apple Music and features it on the
// site. It updates "release" in content/site.json and saves the cover in src/assets/.
import { readFileSync, writeFileSync } from 'node:fs';

const FILE = new URL('content/site.json', import.meta.url);
const site = JSON.parse(readFileSync(FILE, 'utf8'));
const get = async (url) => {
  const res = await fetch(url, { signal: AbortSignal.timeout(15000), headers: { 'User-Agent': 'Mozilla/5.0' } });
  if (!res.ok) throw new Error(`${new URL(url).host} answered ${res.status}. Try again later.`);
  return res;
};
const lookup = async (id, entity) => (await (await get(`https://itunes.apple.com/lookup?id=${id}&entity=${entity}&limit=200`)).json()).results;
const plain = (title) => title.replace(/ - (Single|EP)$/, '');

const artist = site.listen['Apple Music'].match(/\d+$/)[0];
const [newest] = (await lookup(artist, 'album'))
  .filter((r) => r.wrapperType === 'collection' && String(r.artistId) === artist)
  .sort((a, b) => b.releaseDate.localeCompare(a.releaseDate));
if (!newest) throw new Error('Apple Music returned no releases. Nothing was changed.');
const title = plain(newest.collectionName);
const songs = (await lookup(newest.collectionId, 'song')).filter((r) => r.wrapperType === 'track').map((r) => r.trackName);

// Spotify has no open search, so look through the artist page for an album with the same title.
let spotify = site.release?.title === title ? site.release.listen.Spotify : undefined;
if (!spotify) {
  try {
    const page = await (await get(site.listen.Spotify)).text();
    for (const id of new Set([...page.matchAll(/\/album\/(\w{22})/g)].map((m) => m[1]))) {
      const link = `https://open.spotify.com/album/${id}`;
      const info = await (await get(`https://open.spotify.com/oembed?url=${link}`)).json();
      if (plain(info.title).toLowerCase() === title.toLowerCase()) { spotify = link; break; }
    }
  } catch { /* handled below */ }
}

const cover = 'release-cover.webp';
const art = await get(newest.artworkUrl100.replace(/[^/]+$/, '800x800bb.webp'));
writeFileSync(new URL(`src/assets/${cover}`, import.meta.url), Buffer.from(await art.arrayBuffer()));
site.release = {
  title,
  released: new Date(newest.releaseDate).toLocaleDateString('en-US', { dateStyle: 'long', timeZone: 'UTC' }),
  songs,
  cover,
  listen: { Spotify: spotify ?? site.listen.Spotify, 'Apple Music': newest.collectionViewUrl.replace(/\?.*/, '') },
};
writeFileSync(FILE, `${JSON.stringify(site, null, 2)}\n`);
console.log(`Now featuring ${title}, released ${site.release.released}.`);
if (!spotify) console.log('Could not find it on Spotify, so that link goes to the artist page. Paste the right one into content/site.json.');
