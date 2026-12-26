// Play videos here instead of leaving for YouTube. Nothing loads from YouTube before
// the click, and opening the link in a new tab still works.
document.querySelectorAll('a[data-video]').forEach((link) => link.addEventListener('click', (event) => {
  if (event.metaKey || event.ctrlKey || event.shiftKey) return;
  event.preventDefault();
  const player = document.createElement('iframe');
  player.src = `https://www.youtube-nocookie.com/embed/${link.dataset.video}?autoplay=1&rel=0`;
  player.title = link.textContent.trim();
  player.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
  player.referrerPolicy = 'strict-origin-when-cross-origin';
  const holder = document.createElement('div');
  holder.className = link.className;
  holder.append(player, link.querySelector('.video-title'));
  link.replaceWith(holder);
  player.focus();
}));

// Header colours follow the section underneath. The home page has its own version in home.js.
if (!document.body.classList.contains('home')) {
  const sections = [...document.querySelectorAll('[data-tone]')];
  const root = document.documentElement;
  const update = () => {
    const lead = (el) => (el.classList.contains('rises') ? window.innerHeight * 0.15 : 0);
    const under = sections.filter((el) => el.getBoundingClientRect().top <= 40 + lead(el)).at(-1) ?? sections[0];
    // Clear over an opening photo, then solid before the page title scrolls up under the header.
    const leaving = under.getBoundingClientRect().top < -window.innerHeight * 0.25;
    root.dataset.tone = under.dataset.tone === 'stage' && leaving ? 'dark' : under.dataset.tone;
  };
  addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
  addEventListener('resize', update);
  update();
}

// The staff on the Group page draws in as you scroll: group.css reads --v on each singer.
const singers = [...document.querySelectorAll('.singer')];
if (singers.length) {
  const draw = () => {
    const tall = window.innerHeight;
    const tops = singers.map((el) => el.getBoundingClientRect().top);
    singers.forEach((el, i) => el.style.setProperty('--v', Math.min(1, Math.max(0, (tall * 0.85 - tops[i]) / (tall * 0.5))).toFixed(3)));
  };
  addEventListener('scroll', () => requestAnimationFrame(draw), { passive: true });
  addEventListener('resize', draw);
  draw();
}

// Links to the past groups (/group/#past) open the list as well as scrolling to it.
const past = document.querySelector('#past');
if (past) {
  const open = () => { if (location.hash === '#past') { past.open = true; past.scrollIntoView(); } };
  addEventListener('hashchange', open);
  addEventListener('click', (event) => { if (event.target.closest?.('a[href$="#past"]')) setTimeout(open); });
  open();
}
