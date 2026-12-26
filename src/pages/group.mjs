import { esc, picture, ask, LOOK } from '../html.mjs';
import { staff } from '../staff.mjs';
import { pastGroups } from '../past-groups.mjs';

export default function group({ content, note }) {
  const { members, site } = content;
  const missing = members.members.filter((m) => !m.photo);
  return {
    title: 'The group',
    description: `The members of Stanford Mixed Company, ${members.years}, and every past group back to 1985.`,
    pageClass: 'look',
    head: `${LOOK}
<link rel="stylesheet" href="/group.css">`,
    body: `
<section class="group-photo" data-tone="stage">
  ${picture('group', [1000, 2000], 'The group in red dresses, white shirts and red ties, arms around each other under the Mixed Company banner', true)}
  <div class="group-text">
    <h1>The group</h1>
    <p>${esc(members.years)}, our ${members.mc}${ordinal(members.mc)} generation: MC${members.mc}.</p>
  </div>
</section>
${staff(members.members, missing.length ? note(`Headshots still needed: ${missing.map((m) => m.name).join(', ')}.`) : '')}
<section class="dark rises" data-tone="dark">
  ${pastGroups(content, note)}
</section>
${ask(site)}`,
  };
}

export function ordinal(n) {
  if (n % 100 >= 11 && n % 100 <= 13) return 'th';
  return { 1: 'st', 2: 'nd', 3: 'rd' }[n % 10] ?? 'th';
}
