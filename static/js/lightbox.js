// Click an article image to see it whole; click anywhere or press Esc to close.
(() => {
  const imgs = [...document.querySelectorAll('.prose img')].filter((i) => !i.closest('a, .youtube-lite, .card-content'));
  if (!imgs.length || !window.HTMLDialogElement) return;
  const box = document.createElement('dialog');
  box.className = 'lightbox';
  const big = document.createElement('img');
  box.append(big);
  document.body.append(box);
  imgs.forEach((img) => img.addEventListener('click', () => {
    big.src = img.currentSrc || img.src;
    big.alt = img.alt;
    box.showModal();
  }));
  box.addEventListener('click', () => box.close());
})();
