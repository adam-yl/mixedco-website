import { esc, each, photo, button } from '../html.mjs';

export const songTable = (songs) => `
<div class="table-scroll"><table class="songs">
  <thead><tr><th scope="col">Song</th><th scope="col">Originally by</th><th scope="col">Arranged by</th><th scope="col">Solo</th></tr></thead>
  <tbody>${each(songs, (s) => `<tr><th scope="row">${esc(s.title)}</th><td data-label="Originally by">${esc(s.artist)}</td><td data-label="Arranged by">${esc(s.arranger)}</td><td data-label="Solo">${esc(s.soloist)}</td></tr>`)}</tbody>
</table></div>`;

export default function music({ content, note }) {
  const { site, repertoire, albums } = content;
  return {
    title: 'Music',
    description: 'Listen to Stanford Mixed Company, see the songs we are performing now, and browse our albums back to 1987.',
    body: `
<section class="wrap page-head">
  <h1>Music</h1>
  <div class="actions">${each(Object.entries(site.listen), ([name, url]) => button(url, `Listen on ${name}`, 'quiet'))}</div>
</section>

<section class="wrap split">
  ${photo('Cherry single cover', 'square')}
  <div>
    <h2>Cherry</h2>
    <p class="when">Single, September 2023</p>
    <p>Rina Sawayama’s song was part of our 2022 ICCA set. Arranged by Zoey Hu, Eric Hatch and Natalie Stiner, with Jess Jacobs on the solo.</p>
    <p><a href="https://www.youtube.com/watch?v=vwMClkQk_dc">Watch the video</a></p>
  </div>
  ${note('Latest release. Swap this when the next recording comes out.')}
</section>

<section class="wrap" id="repertoire">
  <h2>Songs we’re performing</h2>
  <p>Our arrangements are written by members, past and present.</p>
  ${songTable(repertoire)}
</section>

<section class="wrap" id="albums">
  <h2>Albums</h2>
  <ul class="albums">${each(albums, (a) => `<li>${photo('Cover', 'square')}<strong>${esc(a.title)}</strong><span>${a.year}</span></li>`)}</ul>
  ${note('The covers can come from the backup of the old site.')}
</section>`,
  };
}
