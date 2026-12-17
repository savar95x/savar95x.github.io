// Share and copy on article pages, plus "#" links on headings. Small, no dependencies.
(() => {
  const coarse = window.matchMedia('(pointer: coarse)').matches;

  const copy = async (text) => {
    try { await navigator.clipboard.writeText(text); return true; }
    catch { return false; }
  };
  const flash = (wrapper, btn, label) => {
    const fb = wrapper.querySelector('.copy-feedback');
    if (fb) fb.textContent = label;
    btn.classList.add('done');
    wrapper.classList.add('active');
    clearTimeout(wrapper._t);
    wrapper._t = setTimeout(() => {
      wrapper.classList.remove('active');
      btn.classList.remove('done');
    }, 1800);
  };

  document.querySelectorAll('.copy-wrapper').forEach((wrapper) => {
    const title = wrapper.dataset.title || document.title;
    const url = location.href.split('#')[0];
    wrapper.querySelectorAll('.copy-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        if (btn.dataset.copy === 'link' && coarse && navigator.share) {
          try { await navigator.share({ title, url }); } catch { /* closed the sheet */ }
          return;
        }
        const text = btn.dataset.copy === 'title' ? `${title} — ${url}` : url;
        if (await copy(text)) flash(wrapper, btn, btn.dataset.copy === 'title' ? 'Title and link copied' : 'Link copied');
      });
    });
  });

  // "#" next to headings: click copies a link straight to that section
  document.querySelectorAll('.heading-anchor').forEach((a) => {
    a.addEventListener('click', async (e) => {
      e.preventDefault();
      const url = location.href.split('#')[0] + a.getAttribute('href');
      history.replaceState(null, '', a.getAttribute('href'));
      if (await copy(url)) {
        a.classList.add('copied');
        setTimeout(() => a.classList.remove('copied'), 1500);
      }
    });
  });
})();
