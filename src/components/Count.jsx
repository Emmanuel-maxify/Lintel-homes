// Number that counts up when scrolled into view (see Motion.jsx). The final value is
// in the HTML, so it reads correctly without JavaScript, to screen readers and with reduced motion.
export default function Count({ to, dec = 0 }) {
  const text = to.toLocaleString('en-GB', { minimumFractionDigits: dec, maximumFractionDigits: dec });
  return (
    <>
      <span data-count={to} data-dec={dec} aria-hidden="true">{text}</span>
      <span className="sr-only">{text}</span>
    </>
  );
}
