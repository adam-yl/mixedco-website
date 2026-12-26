// Menu button on small screens.
const menu = document.querySelector('.menu-button');
menu?.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', String(menu.getAttribute('aria-expanded') !== 'true'));
});

// Booking form: write the enquiry as an email in the visitor's own email app.
document.querySelector('form[data-mailto]')?.addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const subject = `Booking request: ${data.get('Event')}, ${data.get('Date')}`;
  const body = [...data].filter(([, value]) => value).map(([key, value]) => `${key}: ${value}`).join('\r\n');
  location.href = `mailto:${form.dataset.mailto}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

// Alumni search. Ignores accents and capital letters.
const search = document.querySelector('#alumni-search');
if (search) {
  const plain = (text) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
  const years = [...document.querySelectorAll('.year')];
  const status = document.querySelector('#alumni-status');
  const run = () => {
    const query = plain(search.value.trim());
    let matches = 0;
    for (const year of years) {
      let hits = 0;
      for (const item of year.querySelectorAll('li')) {
        const hit = !query || plain(item.firstChild.textContent).includes(query);
        item.hidden = !hit;
        if (hit) hits += 1;
      }
      year.hidden = Boolean(query) && hits === 0;
      if (hits) matches += 1;
    }
    status.textContent = !query ? '' : matches ? `Found in ${matches} ${matches === 1 ? 'year' : 'years'}` : 'No one by that name. Older rosters may use a nickname or an initial.';
  };
  search.addEventListener('input', run);
  run();
}

// Moving between pages: the red diamond grows to cover the screen, the next page loads
// behind it, and the diamond opens again. styles.css (.wipe) holds the look and the speed.
{ // the braces keep these names apart from the ones in home.js and look.js
const root = document.documentElement;
const wipe = document.querySelector('.wipe');
const nextPage = (link) => {
  if (!link || link.target || link.hasAttribute('download') || link.origin !== location.origin) return null;
  // A link to a spot on this same page just scrolls there.
  return link.hash && link.pathname === location.pathname ? null : link.href;
};
// Start fetching a page as soon as someone points at its link, so the diamond never waits long.
const fetched = new Set();
const prefetch = (event) => {
  const url = nextPage(event.target.closest?.('a[href]'));
  if (!url || fetched.has(url)) return;
  fetched.add(url);
  document.head.append(Object.assign(document.createElement('link'), { rel: 'prefetch', href: url }));
};
addEventListener('pointerover', prefetch, { passive: true });
addEventListener('touchstart', prefetch, { passive: true });

addEventListener('click', (event) => {
  if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const url = nextPage(event.target.closest?.('a[href]'));
  if (!url || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  event.preventDefault();
  if (root.classList.contains('leaving')) return;
  root.classList.remove('arriving');
  root.classList.add('leaving');
  let gone = false;
  const go = () => {
    if (gone) return;
    gone = true;
    try { sessionStorage.setItem('wipe', Date.now()); } catch {}
    location.assign(url);
  };
  wipe.addEventListener('animationend', go, { once: true });
  setTimeout(go, 900); // in case the animation never reports back
});
wipe.addEventListener('animationend', () => root.classList.remove('arriving'));
// The Back button can bring a page back exactly as it was left: covered.
addEventListener('pageshow', (event) => { if (event.persisted) root.classList.remove('leaving', 'arriving'); });
}
