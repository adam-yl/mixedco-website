import { esc, each, picture, video, ask, LOOK } from '../html.mjs';

export const songTable = (songs) => `
<div class="table-scroll"><table class="songs">
  <thead><tr><th scope="col">Song</th><th scope="col">Originally by</th><th scope="col">Arranged by</th><th scope="col">Solo</th></tr></thead>
  <tbody>${each(songs, (s) => `<tr><th scope="row">${esc(s.title)}</th><td data-label="Originally by">${esc(s.artist)}</td><td data-label="Arranged by">${esc(s.arranger)}</td><td data-label="Solo">${esc(s.soloist)}</td></tr>`)}</tbody>
</table></div>`;

// The players for a release. With lazy, music.js loads them when the pop-up opens.
const players = (title, spotify, apple, lazy = false) => {
  const src = lazy ? 'data-src' : 'loading="lazy" src';
  const allow = 'allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"';
  return `<div class="players">
    ${spotify ? `<div><h3>Spotify</h3><iframe ${src}="${esc(spotify.replace('open.spotify.com/', 'open.spotify.com/embed/'))}?theme=0" title="${esc(title)} on Spotify" ${allow}></iframe></div>` : ''}
    ${apple ? `<div class="apple"><h3>Apple Music</h3><iframe ${src}="${esc(apple.replace('music.apple.com', 'embed.music.apple.com'))}?theme=dark" title="${esc(title)} on Apple Music" ${allow}></iframe></div>` : ''}
  </div>`;
};

const albumId = (a) => `album-${a.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
const cover = (a) => `<img src="/assets/${esc(a.cover)}" width="400" height="400" alt="" loading="lazy">`;

const album = (a) => `<li class="fade-up"><a href="${esc(a.spotify || `#${albumId(a)}`)}" data-album="${albumId(a)}" aria-haspopup="dialog">
    <span class="cover">${cover(a)}<span class="open" aria-hidden="true"></span></span><strong>${esc(a.title)}</strong><span class="wide">${a.year}</span></a></li>`;

const albumBox = (a) => `<dialog class="album" id="${albumId(a)}" aria-labelledby="${albumId(a)}-title">
  <div class="album-bar"><button class="close" type="button" aria-label="Close"></button></div>
  <div class="album-in">
    <div class="album-head">
      ${cover(a)}
      <div>
        <h2 id="${albumId(a)}-title">${esc(a.title)}</h2>
        <p>Released ${esc(a.released || `in ${a.year}`)}</p>
        <ol>${each(a.tracks, (t) => `<li>${esc(t)}</li>`)}</ol>
      </div>
    </div>
    ${a.spotify || a.appleMusic ? players(a.title, a.spotify, a.appleMusic, true) : ''}
  </div>
</dialog>`;

export default function music({ content }) {
  const { site, repertoire, albums } = content;
  const { release } = site;
  return {
    title: 'Music',
    description: 'Listen to Stanford Mixed Company, see the songs we are performing now, and browse our albums back to 1987.',
    pageClass: 'look',
    head: `${LOOK}
<link rel="stylesheet" href="/music.css">
<script src="/music.js" defer></script>`,
    body: `
<section class="dark release" data-tone="stage">
  <div class="release-text">
    <h1>Music</h1>
    <h2>${esc(release.title)}</h2>
    <p>Latest release</p>
  </div>
  <a class="release-cover" href="${esc(release.listen.Spotify)}"><img src="/assets/${esc(release.cover)}" width="800" height="800" alt="${esc(release.title)} cover"></a>
  ${players(release.title, release.listen.Spotify, release.listen['Apple Music'])}
</section>

<section class="singing" id="repertoire" data-tone="dark">
  <div class="backdrop">${picture('solo', [1000, 2000], '')}</div>
  <div class="singing-text">
    <h2>Current repertoire</h2>
    <p>All of our arrangements are written by past or present members.</p>
    ${songTable(repertoire)}
  </div>
</section>

<section class="cream rises before-rise" id="albums" data-tone="light">
  <h2>Albums</h2>
  <ul class="discs">${each(albums, album)}</ul>
</section>
${each(albums, albumBox)}

<section class="dark rises videos-section" data-tone="dark">
  <h2>Watch us</h2>
  <div class="pair-of-videos">${each(site.videos, (v) => `<div class="fade-up">${video(v)}${v.text ? `<p>${esc(v.text)}</p>` : ''}</div>`)}</div>
</section>
${ask(site)}`,
  };
}
