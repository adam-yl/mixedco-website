// Home page scroll. This file only measures; home.css decides what moves.
//   --p  on each [data-scene]: 0 when the scene locks in place, 1 when it lets go
//   --e  on each [data-enter]: 0 at the bottom of the screen, 1 at the top
const scenes = [...document.querySelectorAll('[data-scene]')];
const entering = [...document.querySelectorAll('[data-enter]')];
const sections = [...document.querySelectorAll('[data-tone]')];
const strip = document.querySelector('.strip');
const root = document.documentElement;
const finale = document.querySelector('.finale');
const pinned = getComputedStyle(finale.firstElementChild).position === 'sticky';
const clamp = (n) => Math.min(1, Math.max(0, n));
let queued = false;

function update() {
  queued = false;
  const height = window.innerHeight;
  // Measure everything first, then write, so the browser lays the page out once.
  const p = scenes.map((el) => {
    const box = el.getBoundingClientRect();
    // A scene with data-hold stays pinned one extra screen while it fades out.
    const hold = pinned && 'hold' in el.dataset ? height : 0;
    if (hold) el.style.setProperty('--out', clamp((-box.top - (box.height - height - hold)) / hold).toFixed(4));
    return clamp(-box.top / Math.max(1, box.height - height - hold));
  });
  const e = entering.map((el) => clamp((height - el.getBoundingClientRect().top) / height));
  // A rising scene has already covered the header by the time its real top gets there.
  const lead = (el) => (pinned && el.classList.contains('rises') ? height * 0.25 : 0);
  const under = sections.filter((el) => el.getBoundingClientRect().top <= 40 + lead(el)).at(-1) ?? sections[0];
  scenes.forEach((el, i) => el.style.setProperty('--p', p[i].toFixed(4)));
  entering.forEach((el, i) => el.style.setProperty('--e', e[i].toFixed(4)));
  // The opening: the signature shrinks into the header, and the header turns white
  // once the photo is behind it (the middle is covered before the corners are).
  root.style.setProperty('--open', clamp((p[0] - 0.03) / 0.24).toFixed(4));
  const late = under.dataset.toneLate && (!pinned || p[scenes.indexOf(under)] > 0.35);
  // Over the opening: dark text on paper, white over the photo, dark again as it fades.
  const faded = Number(scenes[0].style.getPropertyValue('--out')) > 0.5;
  const opening = under === sections[0] && !faded && (pinned || p[0] < 0.999);
  if (opening && p[0] > (window.innerWidth > 832 ? 0.27 : 0.5)) root.dataset.mark = 'white';
  else delete root.dataset.mark;
  root.dataset.tone = opening ? (p[0] > 0.56 ? 'stage' : 'clear') : late ? under.dataset.toneLate : under.dataset.tone;
}
function queue() {
  if (!queued) requestAnimationFrame(update);
  queued = true;
}
function measure() {
  strip.style.setProperty('--travel', `${Math.max(0, strip.firstElementChild.scrollWidth - strip.clientWidth)}px`);
  queue();
}
addEventListener('scroll', queue, { passive: true });
addEventListener('resize', measure);
addEventListener('load', measure);
measure();

// If the visitor just looks at the diamond, open it for them. Any scroll, tap,
// click or key press hands control straight back.
const WAIT = 1100;
const LENGTH = 3000;
if (pinned && !location.hash) {
  const inputs = ['wheel', 'touchstart', 'pointerdown', 'keydown'];
  let stopped = false;
  const stop = () => {
    stopped = true;
    inputs.forEach((name) => removeEventListener(name, stop));
  };
  inputs.forEach((name) => addEventListener(name, stop, { passive: true }));
  const start = () => {
    if (stopped || window.scrollY > 0 || document.hidden) return stop();
    const end = (scenes[0].offsetHeight - window.innerHeight * 2) * 0.78;
    const began = performance.now();
    let last = 0;
    const step = (now) => {
      if (stopped || Math.abs(window.scrollY - last) > 3) return stop();
      const t = clamp((now - began) / LENGTH);
      const eased = t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2;
      window.scrollTo({ top: eased * end, behavior: 'instant' });
      last = window.scrollY;
      if (t < 1) requestAnimationFrame(step);
      else stop();
    };
    requestAnimationFrame(step);
  };
  addEventListener('load', () => setTimeout(start, WAIT));
}
