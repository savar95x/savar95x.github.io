// uplift.js: small, progressive enhancements. The site works fine without it.
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Sliding underline in the header nav
  const nav = document.querySelector('.nav-links');
  const bar = nav && nav.querySelector('.nav-indicator');
  if (nav && bar) {
    document.documentElement.classList.add('has-indicator');
    const links = [...nav.querySelectorAll('a')];
    const active = nav.querySelector('.nav-link-active');
    const moveTo = (el) => {
      if (!el) { bar.style.opacity = 0; return; }
      bar.style.width = el.offsetWidth + 'px';
      bar.style.transform = `translateX(${el.offsetLeft}px)`;
      bar.style.opacity = 1;
    };
    if (active) { bar.style.transition = 'none'; moveTo(active); bar.offsetWidth; bar.style.transition = ''; }
    links.forEach((a) => {
      a.addEventListener('mouseenter', () => moveTo(a));
      a.addEventListener('focus', () => moveTo(a));
    });
    nav.addEventListener('mouseleave', () => moveTo(active));
    window.addEventListener('resize', () => moveTo(active));
  }

  // Reveal sections and cards once, as they scroll into view
  if (!reduce && 'IntersectionObserver' in window) {
    const targets = document.querySelectorAll('.recents .line-heading, .card, .card-article, .note-card');
    if (targets.length) {
      document.documentElement.classList.add('js-reveal');
      const io = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target;
          el.classList.add('in');
          io.unobserve(el);
          // hand the element back to its normal hover styles once it has settled
          setTimeout(() => el.classList.remove('reveal', 'in'), 900);
        });
      }, { rootMargin: '0px 0px -8% 0px' });
      targets.forEach((el) => {
        el.classList.add('reveal');
        const siblings = [...el.parentElement.children];
        el.style.setProperty('--d', `${Math.min(siblings.indexOf(el), 3) * 70}ms`);
        io.observe(el);
      });
    }
  }

  // Reading progress on articles
  const progress = document.querySelector('.read-progress');
  if (progress) {
    let ticking = false;
    const update = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = `scaleX(${h > 0 ? Math.min(window.scrollY / h, 1) : 0})`;
      ticking = false;
    };
    window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    update();
  }

  // Tag filter on the blog page
  const filter = document.querySelector('.tag-filter');
  if (filter) {
    const chips = [...filter.querySelectorAll('.chip')];
    const cards = [...document.querySelectorAll('#cards-article .card-article')];
    filter.addEventListener('click', (ev) => {
      const chip = ev.target.closest('.chip');
      if (!chip) return;
      const f = chip.dataset.filter;
      chips.forEach((c) => { const on = c === chip; c.classList.toggle('active', on); c.setAttribute('aria-pressed', on); });
      const apply = () => cards.forEach((card) => card.classList.toggle('is-hidden', f !== 'all' && card.dataset.tag !== f));
      if (document.startViewTransition && !reduce) document.startViewTransition(apply); else apply();
    });
  }
})();
