// The photo diamond on Book us. Every few seconds it turns like a coin and comes back with
// the next photo from "bookPhotos" in content/site.json. A click turns it right away.
const EVERY = 3500; // time between turns, in milliseconds
const TURN = 325; // half a turn

const spin = document.querySelector('.spin');
const photo = spin.querySelector('img');
const photos = JSON.parse(spin.dataset.photos);
const still = matchMedia('(prefers-reduced-motion: reduce)');
const mouse = matchMedia('(hover: hover)'); // phones keep :hover after a tap, so ignore it there
let at = 0;
let busy = false;
let timer;

const turn = (from, to, easing) => spin.animate(
  [{ transform: `perspective(70rem) rotateY(${from}deg)` }, { transform: `perspective(70rem) rotateY(${to}deg)` }],
  { duration: still.matches ? 0 : TURN, easing, fill: 'both' },
);

async function next() {
  if (busy) return;
  busy = true;
  const { photo: file, alt } = photos[(at + 1) % photos.length];
  try {
    // Wait for the new photo to load, so the diamond never comes around empty.
    const ready = new Image();
    ready.src = `/assets/${file}`;
    await ready.decode();
    const away = turn(0, 90, 'ease-in');
    await away.finished;
    photo.src = ready.src;
    photo.alt = alt;
    await photo.decode();
    const back = turn(-90, 0, 'ease-out');
    away.cancel();
    await back.finished;
    back.cancel();
    at = (at + 1) % photos.length;
  } catch {
    spin.getAnimations().forEach((a) => a.cancel());
  }
  busy = false;
}

// Turns by itself, except while someone is pointing at it, has left the tab, or prefers less motion.
const wait = () => {
  clearTimeout(timer);
  timer = setTimeout(async () => {
    if (!still.matches && !document.hidden && !(mouse.matches && spin.matches(':hover')) && !spin.matches(':focus-visible')) await next();
    wait();
  }, EVERY);
};
spin.addEventListener('click', async () => {
  clearTimeout(timer);
  await next();
  wait();
});
if (photos.length > 1) wait();
