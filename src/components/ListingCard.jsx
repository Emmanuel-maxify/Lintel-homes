import { gbp } from '../content/site.js';
import { to } from '../lib/links.js';
import Elevation from './Elevation.jsx';
import Icon from './Icon.jsx';

export const statusClass = (s) => (s === 'For sale' ? 'status--sale' : s === 'Under offer' ? 'status--offer' : 'status--sold');

// A listing as a drawing sheet: elevation on top, title block below.
export default function ListingCard({ l, headingLevel = 3 }) {
  const H = `h${headingLevel}`;
  return (
    <a href={to(`homes/${l.id}`)} className="card sheet">
      <div className="card__art draw reveal">
        <Elevation type={l.drawing} className="elev--sm" showDims={false} />
      </div>
      <div className="p-5 md:p-6 flex flex-col gap-3 flex-1">
        <div className="flex items-center justify-between gap-3">
          <span className="mono-label">{l.ref} · {l.type}</span>
          <span className={`status ${statusClass(l.status)}`}>{l.status}</span>
        </div>
        <H className="text-[length:var(--text-h3)] font-extrabold uppercase w-cond tracking-[-0.01em] leading-[1]">{l.name}</H>
        <p className="text-graphite">{l.place}</p>
        <div className="mt-auto pt-3 flex items-end justify-between gap-3 border-t border-line">
          <p className="text-[1.5rem] font-extrabold tracking-[-0.02em]">{gbp(l.price)}</p>
          <p className="mono text-[0.875rem] flex gap-3 text-graphite">
            <span className="inline-flex items-center gap-1"><Icon name="bed" size={16} />{l.beds}<span className="sr-only"> bedrooms</span></span>
            <span className="inline-flex items-center gap-1"><Icon name="ruler" size={16} />{l.sqm} m²</span>
          </p>
        </div>
      </div>
    </a>
  );
}
