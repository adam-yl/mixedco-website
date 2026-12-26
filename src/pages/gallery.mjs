import { esc, each, ask, LOOK } from '../html.mjs';
import { clef } from '../marks.mjs';

export default function gallery({ content, note }) {
  const { posters, site } = content;
  const wait = note('No posters yet. Put them in src/posters/, named like “2026 Love Sucks.jpg”, and they replace these tiles. Until then the live site leaves Gallery out of the menu.');
  const tiles = [1.4, 1, 1.5, 1.3, 1.3, 1.5, 1, 1.4];
  return {
    title: 'Gallery',
    description: 'Past posters from Stanford Mixed Company’s shows and auditions.',
    pageClass: 'look',
    head: `${LOOK}
<link rel="stylesheet" href="/gallery.css">
<script src="/gallery.js" defer></script>`,
    body: `
<section class="dark gallery" data-tone="dark">
  <h1>Gallery</h1>
  ${posters.length ? '' : wait || '<p>Posters are on their way.</p>'}
  <ul class="wall">
    ${posters.length
      ? each(posters, (p) => `<li class="fade-up"><a href="/posters/${esc(encodeURIComponent(p.name))}" data-poster><img src="/posters/${esc(encodeURIComponent(p.name))}"${p.width ? ` width="${p.width}" height="${p.height}"` : ''} alt="${esc(p.label)}" loading="lazy"></a></li>`)
      : wait && each(tiles, (tall) => `<li class="fade-up"><div class="blank" style="aspect-ratio: 1 / ${tall}">${clef('')}</div></li>`)}
  </ul>
</section>
<dialog class="poster" aria-label="Poster">
  <button class="turn back" type="button" aria-label="Previous poster"></button>
  <img alt="">
  <button class="turn on" type="button" aria-label="Next poster"></button>
  <button class="close" type="button" aria-label="Close"></button>
</dialog>
${ask(site)}`,
  };
}
