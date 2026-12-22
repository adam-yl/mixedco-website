import { esc, each, photo } from '../html.mjs';
import { VOICES } from '../content.mjs';

export default function group({ content, note }) {
  const { members } = content;
  const byVoice = VOICES.map((v) => [v, members.members.filter((m) => m.voice.startsWith(v))]).filter(([, list]) => list.length);
  return {
    title: 'The group',
    description: `The current members of Stanford Mixed Company, ${members.years}.`,
    body: `
<section class="wrap page-head">
  <h1>The group</h1>
  <p class="lead">${esc(members.years)}, our ${members.mc}${ordinal(members.mc)} generation. We call it MC${members.mc}.</p>
  ${note('This is the 2025–26 roster from the old site. It needs the 2026–27 members (MC42), and MC41 then moves to the alumni page.')}
</section>
${each(byVoice, ([voice, list]) => `
<section class="wrap voice">
  <h2>${voice}</h2>
  <ul class="members">${each(list, (m) => `<li>${photo('Headshot', 'portrait')}<strong>${esc(m.name)}</strong><span>${esc(m.year)}${m.voice === voice ? '' : `, ${esc(m.voice.slice(voice.length + 2).toLowerCase())}`}</span></li>`)}</ul>
</section>`)}
<section class="wrap"><p><a href="/alumni/">See every group since 1985</a></p></section>`,
  };
}

export function ordinal(n) {
  if (n % 100 >= 11 && n % 100 <= 13) return 'th';
  return { 1: 'st', 2: 'nd', 3: 'rd' }[n % 10] ?? 'th';
}
