// Small helpers shared by every page.
const ENTITIES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => ENTITIES[c]);
export const each = (list, fn) => list.map(fn).join('\n');

// Grey box standing in for a photo. The label says what the real one should show.
export const photo = (label, cls = '') =>
  `<div class="photo ${cls}" role="img" aria-label="Placeholder: ${esc(label)}"><span>${esc(label)}</span></div>`;

export const button = (href, text, cls = '') => `<a class="button ${cls}" href="${esc(href)}">${esc(text)}</a>`;
export const mail = (address) => `<a href="mailto:${esc(address)}">${esc(address)}</a>`;

// Design note. Shown only in the local preview, never in a real build.
export const noteFor = (preview) => (text) => (preview ? `<p class="wf-note">${esc(text)}</p>` : '');
