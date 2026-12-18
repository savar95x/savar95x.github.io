// Exercise videos: each row opens its video in a focused player; Esc, the close button
// or a click outside closes it and stops playback.
(() => {
  const rows = document.querySelectorAll('#cards-content .card-content');
  if (!rows.length || !window.HTMLDialogElement) return;

  const box = document.createElement('dialog');
  box.className = 'video-player';
  box.innerHTML = `
    <div class="vp-frame"></div>
    <div class="vp-meta">
      <div><span class="vp-tag"></span><span class="vp-title"></span></div>
      <button type="button" class="vp-close" aria-label="Close video">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
      </button>
    </div>`;
  document.body.append(box);
  const frame = box.querySelector('.vp-frame');

  const close = () => box.close();
  box.addEventListener('close', () => { frame.innerHTML = ''; });
  box.querySelector('.vp-close').addEventListener('click', close);
  box.addEventListener('click', (e) => { if (e.target === box) close(); });

  rows.forEach((row) => {
    const lite = row.querySelector('.youtube-lite');
    if (!lite) return;
    row.tabIndex = 0;
    row.setAttribute('role', 'button');
    const title = row.querySelector('.heading-content')?.textContent.trim() || 'Video';
    const tag = row.querySelector('.tag')?.textContent.trim() || '';
    row.setAttribute('aria-label', `Play ${title}`);
    const open = (e) => {
      e.preventDefault(); e.stopPropagation();
      frame.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${lite.dataset.id}?autoplay=1&rel=0" title="${title}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
      box.querySelector('.vp-title').textContent = title;
      box.querySelector('.vp-tag').textContent = tag;
      box.showModal();
    };
    row.addEventListener('click', open, true);
    row.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') open(e); });
  });
})();
