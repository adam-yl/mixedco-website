// Album pop-ups. The players load only when a pop-up opens, and stop when it closes.
for (const link of document.querySelectorAll('[data-album]')) {
  const box = document.getElementById(link.dataset.album);
  const players = [...box.querySelectorAll('iframe')];
  link.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    players.forEach((player) => { player.src = player.dataset.src; });
    box.showModal();
    box.scrollTop = 0;
  });
  // A click on the dark area around the box lands on the dialog itself.
  box.addEventListener('click', (event) => { if (event.target === box) box.close(); });
  box.querySelector('.close').addEventListener('click', () => box.close());
  box.addEventListener('close', () => players.forEach((player) => player.removeAttribute('src')));
}
