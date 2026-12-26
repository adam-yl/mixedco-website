// Click a poster to see it full size. The arrows, or the arrow keys, move through the wall.
const posters = [...document.querySelectorAll('[data-poster]')];
const box = document.querySelector('.poster');
let at = 0;
const show = (i) => {
  at = (i + posters.length) % posters.length;
  const from = posters[at].querySelector('img');
  const big = box.querySelector('img');
  big.src = from.src;
  big.alt = from.alt;
};
posters.forEach((link, i) => link.addEventListener('click', (event) => {
  if (event.metaKey || event.ctrlKey || event.shiftKey) return;
  event.preventDefault();
  show(i);
  box.showModal();
}));
box.addEventListener('click', (event) => { if (event.target === box) box.close(); });
box.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') show(at - 1);
  if (event.key === 'ArrowRight') show(at + 1);
});
box.querySelector('.back').addEventListener('click', () => show(at - 1));
box.querySelector('.on').addEventListener('click', () => show(at + 1));
box.querySelector('.close').addEventListener('click', () => box.close());
