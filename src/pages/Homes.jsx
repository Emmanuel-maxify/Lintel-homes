import { useId, useMemo, useState } from 'react';
import { listings, gbp } from '../content/site.js';
import { to } from '../lib/links.js';
import Layout from '../components/Layout.jsx';
import Reveal from '../components/Reveal.jsx';
import Icon from '../components/Icon.jsx';
import Elevation from '../components/Elevation.jsx';
import ListingCard, { statusClass } from '../components/ListingCard.jsx';
import { SellBand } from './Home.jsx';

const AREAS = [...new Set(listings.map((l) => l.area))];
const PRICES = [{ v: 0, label: 'Any price' }, { v: 300000, label: 'Up to £300,000' }, { v: 500000, label: 'Up to £500,000' }, { v: 800000, label: 'Up to £800,000' }];
const SORTS = [{ v: 'ref', label: 'Newest first' }, { v: 'low', label: 'Price, low to high' }, { v: 'high', label: 'Price, high to low' }, { v: 'size', label: 'Largest first' }];

export default function Homes() {
  const id = useId();
  const [area, setArea] = useState('');
  const [beds, setBeds] = useState(0);
  const [max, setMax] = useState(0);
  const [available, setAvailable] = useState(false);
  const [sort, setSort] = useState('ref');
  const [view, setView] = useState('cards');

  const results = useMemo(() => {
    const r = listings.filter((l) => (!area || l.area === area) && l.beds >= beds && (!max || l.price <= max) && (!available || l.status === 'For sale'));
    const s = { ref: (a, b) => b.ref.localeCompare(a.ref), low: (a, b) => a.price - b.price, high: (a, b) => b.price - a.price, size: (a, b) => b.sqm - a.sqm }[sort];
    return [...r].sort(s);
  }, [area, beds, max, available, sort]);

  const reset = () => { setArea(''); setBeds(0); setMax(0); setAvailable(false); };

  return (
    <Layout current="homes">
      <section aria-labelledby="page-title" className="drafting">
        <div className="wrap pt-10 md:pt-16 pb-12">
          <Reveal as="p" className="sheet-tag mb-8">Sheet 10 / Schedule of homes</Reveal>
          <Reveal as="h1" id="page-title" className="mega w-cond max-w-[12ch]">Homes for sale<span className="text-signal">.</span></Reveal>
          <Reveal as="p" className="lead text-graphite max-w-[56ch] mt-8">Every home here has been measured, drawn and photographed in daylight by us. Each listing includes the floor plan, the paperwork and what we’d tell a friend.</Reveal>
        </div>
      </section>

      <section aria-label="Filter and sort homes" className="relative lg:sticky lg:top-[62px] z-30 bg-chalk border-y-2 border-carbon">
        <div className="wrap py-4 flex flex-wrap items-end gap-x-6 gap-y-4">
          <div className="flex flex-col gap-1 min-w-[160px] flex-1 sm:flex-none">
            <label htmlFor={`${id}-area`} className="mono-label">Area</label>
            <select id={`${id}-area`} className="input !min-h-12 !py-2" value={area} onChange={(e) => setArea(e.target.value)}>
              <option value="">All areas</option>
              {AREAS.map((a) => <option key={a}>{a}</option>)}
            </select>
          </div>
          <fieldset className="flex flex-col gap-1">
            <legend className="mono-label mb-1">Bedrooms</legend>
            <div className="seg">
              {[0, 1, 2, 3, 4].map((b) => (
                <button key={b} type="button" className="seg__btn !min-h-12 !px-3.5" aria-pressed={beds === b} onClick={() => setBeds(b)}>{b ? `${b}+` : 'Any'}</button>
              ))}
            </div>
          </fieldset>
          <div className="flex flex-col gap-1 min-w-[170px] flex-1 sm:flex-none">
            <label htmlFor={`${id}-max`} className="mono-label">Price</label>
            <select id={`${id}-max`} className="input !min-h-12 !py-2" value={max} onChange={(e) => setMax(Number(e.target.value))}>
              {PRICES.map((p) => <option key={p.v} value={p.v}>{p.label}</option>)}
            </select>
          </div>
          <label className="inline-flex items-center gap-3 min-h-12 font-semibold cursor-pointer">
            <input type="checkbox" className="w-6 h-6 accent-[#161616]" checked={available} onChange={(e) => setAvailable(e.target.checked)} />
            Hide under offer and sold
          </label>
          <div className="flex flex-col gap-1 min-w-[180px] flex-1 sm:flex-none lg:ml-auto">
            <label htmlFor={`${id}-sort`} className="mono-label">Sort</label>
            <select id={`${id}-sort`} className="input !min-h-12 !py-2" value={sort} onChange={(e) => setSort(e.target.value)}>
              {SORTS.map((s) => <option key={s.v} value={s.v}>{s.label}</option>)}
            </select>
          </div>
          <div className="seg" role="group" aria-label="View">
            <button type="button" className="seg__btn !min-h-12" aria-pressed={view === 'cards'} onClick={() => setView('cards')}><Icon name="grid" size={18} />Drawings</button>
            <button type="button" className="seg__btn !min-h-12" aria-pressed={view === 'table'} onClick={() => setView('table')}><Icon name="rows" size={18} />Schedule</button>
          </div>
        </div>
      </section>

      <section aria-labelledby="results" className="drafting">
        <div className="wrap py-12 md:py-16">
          <h2 id="results" className="sr-only">Results</h2>
          <p className="mono-label mb-8" aria-live="polite" role="status">{results.length} {results.length === 1 ? 'home' : 'homes'} shown of {listings.length}</p>
          {results.length === 0 && (
            <div className="sheet p-10 flex flex-col items-start gap-5 max-w-[640px]">
              <p className="text-[1.5rem] font-extrabold uppercase w-cond">Nothing matches, yet.</p>
              <p className="text-graphite">New homes usually reach our registered buyers a week before the portals. Try fewer filters, or tell us what you’re looking for.</p>
              <div className="flex flex-wrap gap-3">
                <button type="button" className="btn btn--ink" onClick={reset}><Icon name="restart" size={20} />Clear filters</button>
                <a className="btn btn--ghost" href={`mailto:hello@lintelhomes.co.uk?subject=${encodeURIComponent('Register as a buyer')}`}>Register as a buyer</a>
              </div>
            </div>
          )}
          {results.length > 0 && view === 'cards' && (
            <ul className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
              {results.map((l) => <li key={l.id}><ListingCard l={l} headingLevel={3} /></li>)}
            </ul>
          )}
          {results.length > 0 && view === 'table' && (
            <div className="overflow-x-auto -mx-5 px-5 md:mx-0 md:px-0" role="region" aria-label="Schedule of homes, scrolls sideways on small screens" tabIndex={0}>
              <table className="schedule min-w-[760px]">
                <caption className="sr-only">Schedule of homes for sale</caption>
                <thead><tr><th scope="col">Ref</th><th scope="col">Home</th><th scope="col">Drawing</th><th scope="col">Area</th><th scope="col">Beds</th><th scope="col">Size</th><th scope="col">Status</th><th scope="col" className="!text-right">Price</th></tr></thead>
                <tbody>
                  {results.map((l) => (
                    <tr key={l.id}>
                      <td className="mono text-[0.875rem]">{l.ref}</td>
                      <th scope="row" className="font-bold"><a href={to(`homes/${l.id}`)} className="underline decoration-2 underline-offset-4 hover:decoration-signal min-h-11 inline-flex items-center">{l.name}</a></th>
                      <td className="w-[150px]"><Elevation type={l.drawing} showDims={false} className="elev--sm" /></td>
                      <td>{l.area}</td>
                      <td className="mono">{l.beds}</td>
                      <td className="mono">{l.sqm} m²</td>
                      <td><span className={`status ${statusClass(l.status)}`}>{l.status}</span></td>
                      <td className="text-right font-extrabold">{gbp(l.price)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>

      <SellBand />
    </Layout>
  );
}
