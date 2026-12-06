import { cx } from '../lib/links.js';

// Scroll-reveal wrapper. Content is fully visible without JavaScript and for
// reduced-motion users; client.jsx adds `.is-in` via one shared IntersectionObserver.
export default function Reveal({ as: Tag = 'div', delay = 0, variant, className, children, ...rest }) {
  return (
    <Tag className={cx('reveal', variant && `reveal--${variant}`, className)} style={delay ? { '--reveal-delay': `${delay}ms` } : undefined} {...rest}>
      {children}
    </Tag>
  );
}

export function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    els.forEach((el) => el.classList.add('is-in'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }),
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );
  els.forEach((el) => io.observe(el));
}
