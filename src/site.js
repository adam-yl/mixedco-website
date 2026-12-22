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
