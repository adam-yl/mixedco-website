// The current singers on a music staff: a line for each voice part, with the headshots
// standing on it like notes. A singer without a photo gets a red tile with the clef.
import { esc, each } from './html.mjs';
import { VOICES } from './content.mjs';
import { clef } from './marks.mjs';

const singer = (m, j) => `<li class="singer" style="--j:${j}">
        <div class="face">${m.photo ? `<img src="/assets/${esc(m.photo)}" width="480" height="600" alt="" loading="lazy">` : `<div class="no-photo">${clef('')}</div>`}</div>
        <p><strong>${esc(m.name)}</strong> <span>${esc(m.year)}</span>${m.note ? `<span class="singer-note">${esc(m.note)}</span>` : ''}</p></li>`;

export function staff(members, note = '') {
  const voices = VOICES.map((name) => ({ name, singers: members.filter((m) => m.voice.startsWith(name)) })).filter((v) => v.singers.length);
  return `<section class="staff-scene cream rises before-rise" data-tone="light">
  <h2>Current members</h2>
  ${note}
  <div class="staff">
    <ol class="staff-lines">
      ${each(voices, (v) => `<li><h3>${esc(v.name)}</h3><ul>${each(v.singers, singer)}</ul></li>`)}
    </ol>
  </div>
</section>`;
}
