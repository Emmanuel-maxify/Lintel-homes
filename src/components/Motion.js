// Scroll-driven motion: progress bar, shrinking header, parallax, count-ups,
// "active" manifesto item and the property buy bar. One rAF-throttled scroll
// listener. Nothing here is needed to read the page; reduced motion skips it.
export function initMotion() {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.documentElement;
  const header = document.querySelector('[data-header]');
  const buybar = document.querySelector('[data-buybar]');
  const viewing = document.getElementById('viewing');
  const para = reduce ? [] : [...document.querySelectorAll('[data-parallax]')];

  let ticking = false;
  const frame = () => {
    ticking = false;
    const y = window.scrollY;
    const max = root.scrollHeight - innerHeight;
    root.style.setProperty('--progress', max > 0 ? Math.min(y / max, 1).toFixed(4) : 0);
    header?.toggleAttribute('data-scrolled', y > 24);
    para.forEach((el) => {
      const r = el.parentElement.getBoundingClientRect();
      if (r.bottom < -200 || r.top > innerHeight + 200) return;
      const off = (r.top + r.height / 2 - innerHeight / 2) * parseFloat(el.dataset.parallax);
      el.style.transform = `translate3d(0, ${off.toFixed(1)}px, 0)`;
    });
    if (buybar) {
      const v = viewing?.getBoundingClientRect();
      const on = y > 520 && (!v || v.top > innerHeight * 0.92);
      buybar.classList.toggle('is-on', on);
    }
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  frame();

  if (reduce || !('IntersectionObserver' in window)) return;
  root.classList.add('motion');

  // Count-ups
  const fmt = (el, v) => { const d = +el.dataset.dec; el.textContent = v.toLocaleString('en-GB', { minimumFractionDigits: d, maximumFractionDigits: d }); };
  const counts = [...document.querySelectorAll('[data-count]')];
  counts.forEach((el) => fmt(el, 0));
  const cio = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    cio.unobserve(e.target);
    const el = e.target; const to = +el.dataset.count; const t0 = performance.now();
    const tick = (t) => { const p = Math.min((t - t0) / 1400, 1); fmt(el, to * (1 - (1 - p) ** 4)); if (p < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }), { threshold: 0.6 });
  counts.forEach((el) => cio.observe(el));

  // The manifesto item nearest the middle of the screen is lit; the rest dim.
  const items = [...document.querySelectorAll('.mf')];
  if (items.length) {
    const mio = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('is-active', e.isIntersecting)), { rootMargin: '-38% 0px -38% 0px' });
    items.forEach((el) => mio.observe(el));
  }
}
