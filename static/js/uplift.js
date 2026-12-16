// uplift.js: header nav underline. The site works fine without it.
// First hover: the underline grows from the left edge of that link.
// Moving between links: it slides across. Leaving the nav: it returns to the
// current page's link, or shrinks away if there isn't one.
(() => {
  const nav = document.querySelector('.nav-links');
  const bar = nav && nav.querySelector('.nav-indicator');
  if (!nav || !bar) return;
  document.documentElement.classList.add('has-indicator');

  const links = [...nav.querySelectorAll('a')];
  const active = nav.querySelector('.nav-link-active');
  let shown = false;

  const place = (el, width) => {
    bar.style.transform = `translateX(${el.offsetLeft}px)`;
    bar.style.width = width + 'px';
  };
  const instantly = (fn) => {
    bar.style.transition = 'none';
    fn();
    void bar.offsetWidth; // commit before re-enabling transitions
    bar.style.transition = '';
  };

  const show = (el) => {
    if (!shown) {
      instantly(() => { place(el, 0); bar.style.opacity = 1; });
      place(el, el.offsetWidth);
      shown = true;
    } else {
      place(el, el.offsetWidth);
    }
  };
  const hide = () => { bar.style.width = '0px'; shown = false; };

  if (active) instantly(() => { place(active, active.offsetWidth); bar.style.opacity = 1; shown = true; });

  links.forEach((a) => {
    a.addEventListener('mouseenter', () => show(a));
    a.addEventListener('focus', () => show(a));
  });
  nav.addEventListener('mouseleave', () => (active ? show(active) : hide()));
  window.addEventListener('resize', () => { if (active) instantly(() => place(active, active.offsetWidth)); });
})();
