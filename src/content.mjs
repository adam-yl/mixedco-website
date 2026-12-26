// Reads content/*.json and checks it, so a typo gives a clear message
// instead of a broken page.
import { readFileSync } from 'node:fs';

const FILES = ['site', 'auditions', 'members', 'alumni', 'repertoire', 'albums', 'faq', 'history', 'bio', 'same-person'];
export const VOICES = ['Soprano', 'Alto', 'Tenor', 'Baritone', 'Bass'];

export function loadContent(dir = new URL('../content/', import.meta.url)) {
  const content = {};
  for (const name of FILES) {
    const text = readFileSync(new URL(`${name}.json`, dir), 'utf8');
    try {
      content[name] = JSON.parse(text);
    } catch (error) {
      throw new Error(`content/${name}.json is not valid JSON. Look for a missing or extra comma or quote. (${error.message})`);
    }
  }
  content.samePerson = content['same-person'];
  const problems = check(content);
  if (problems.length) throw new Error(`Please fix the content files:\n- ${problems.join('\n- ')}`);
  return content;
}

export function check({ site, auditions, members, alumni, repertoire, samePerson = {} }) {
  const problems = [];
  const isLink = (url) => /^https:\/\/\S+$/.test(url ?? '');
  if (!['open', 'closed'].includes(auditions.status)) {
    problems.push(`auditions.json: "status" must be "open" or "closed", not "${auditions.status}"`);
  }
  if (auditions.status === 'open' && !isLink(auditions.signupUrl)) {
    problems.push('auditions.json: "signupUrl" must be a full https:// link while auditions are open');
  }
  for (const [name, url] of Object.entries({ ...site.social, ...site.listen })) {
    if (!isLink(url)) problems.push(`site.json: the ${name} link must start with https://`);
  }
  for (const m of members.members) {
    if (!m.name) problems.push('members.json: a member has no name');
    if (!VOICES.some((v) => m.voice?.startsWith(v))) {
      problems.push(`members.json: ${m.name}'s voice must start with one of ${VOICES.join(', ')}`);
    }
  }
  for (const g of alumni) {
    for (const line of g.members) {
      if (!/^[^,]+, \S/.test(line)) problems.push(`alumni.json, ${g.years}: write "${line}" as "Name, Voice part"`);
    }
  }
  const listed = new Set([...members.members.map((m) => m.name), ...alumni.flatMap((g) => g.members.map((line) => line.split(', ')[0]))]);
  for (const name of Object.entries(samePerson).flat()) {
    if (!listed.has(name)) problems.push(`same-person.json: "${name}" is not in alumni.json or members.json`);
  }
  for (const s of repertoire) {
    if (!s.title || !s.artist) problems.push(`repertoire.json: "${s.title || s.artist}" needs both a title and an artist`);
  }
  return problems;
}
