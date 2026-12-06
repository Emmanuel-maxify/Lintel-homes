import { listings, gbp, firm, forms } from '../content/site.js';
import { to } from '../lib/links.js';
import Layout from '../components/Layout.jsx';
import Reveal from '../components/Reveal.jsx';
import Icon from '../components/Icon.jsx';
import Elevation from '../components/Elevation.jsx';
import FloorPlan from '../components/FloorPlan.jsx';
import Form from '../components/Form.jsx';
import { statusClass } from '../components/ListingCard.jsx';

const viewingFields = [
  { id: 'name', label: 'Your name', type: 'text', required: true, autoComplete: 'name' },
  { id: 'email', label: 'Email address', type: 'email', required: true, autoComplete: 'email' },
  { id: 'phone', label: 'Phone number', type: 'tel', required: false, autoComplete: 'tel', hint: 'Helps us confirm a time quickly.' },
  { id: 'slot', label: 'A good time to view', type: 'radio', required: true, options: forms.viewing.slots },
];

export default function Property({ id }) {
  const i = listings.findIndex((x) => x.id === id);
  const l = listings[i];
  const prev = listings[(i - 1 + listings.length) % listings.length];
  const next = listings[(i + 1) % listings.length];
  const open = l.status === 'For sale';

  return (
    <Layout current="homes">
      <article aria-labelledby="page-title">
        <header className="drafting overflow-hidden">
          <div className="wrap pt-8 md:pt-12">
            <nav aria-label="Breadcrumb" className="mb-8">
              <ol className="flex flex-wrap items-center gap-2 mono text-[0.875rem]">
                <li><a href={to('homes')} className="underline underline-offset-4 min-h-11 inline-flex items-center">Homes for sale</a></li>
                <li aria-hidden="true">/</li>
                <li aria-current="page">{l.name}</li>
              </ol>
            </nav>
            <div className="flex flex-wrap items-center gap-4 mb-6">
              <p className="sheet-tag">{l.ref} / {l.type}</p>
              <span className={`status ${statusClass(l.status)}`}>{l.status}</span>
            </div>
            <Reveal as="h1" id="page-title" className="mega w-cond max-w-[14ch] !text-[clamp(3rem,1rem+7.4vw,9rem)]">{l.name}</Reveal>
            <div className="mt-8 flex flex-wrap items-end justify-between gap-6 border-b-2 border-carbon pb-6">
              <div className="flex flex-col gap-2">
                <p className="lead">{l.place}</p>
                <ul className="flex flex-wrap gap-x-6 gap-y-2 mono text-[0.9375rem]">
                  <li className="inline-flex items-center gap-2"><Icon name="bed" size={20} />{l.beds} {l.beds === 1 ? 'bedroom' : 'bedrooms'}</li>
                  <li className="inline-flex items-center gap-2"><Icon name="bath" size={20} />{l.baths} {l.baths === 1 ? 'bathroom' : 'bathrooms'}</li>
                  <li className="inline-flex items-center gap-2"><Icon name="ruler" size={20} />{l.sqm} m² · {l.sqft.toLocaleString('en-GB')} sq ft</li>
                </ul>
              </div>
              <div className="flex flex-col items-start md:items-end gap-1">
                <p className="mono-label">{l.tenure.startsWith('Freehold') ? 'Guide price, freehold' : 'Guide price, leasehold'}</p>
                <p className="text-[clamp(2.25rem,1.5rem+2.5vw,3.75rem)] font-extrabold tracking-[-0.03em] leading-none">{gbp(l.price)}</p>
              </div>
            </div>
          </div>
          <div className="wrap pt-12 pb-6">
            <Reveal className="draw">
              <Elevation type={l.drawing} label={`Front elevation drawing of ${l.name}`} />
            </Reveal>
            <p className="mono-label mt-4">Drawn by Lintel from a measured survey. {l.drawing === 'mill' || l.drawing === 'works' ? 'The apartment is hatched in orange.' : 'The lintel over the front door is in orange.'}</p>
          </div>
        </header>

        <section aria-labelledby="about-home" className="drafting">
          <div className="wrap py-16 md:py-24 grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7 flex flex-col gap-6">
              <h2 id="about-home" className="sheet-tag">The house</h2>
              <Reveal as="p" className="text-[clamp(1.5rem,1.2rem+1.1vw,2.25rem)] font-bold leading-[1.2] tracking-[-0.01em]">{l.summary}</Reveal>
              {l.description.map((p) => <Reveal as="p" key={p.slice(0, 20)} className="lead text-graphite">{p}</Reveal>)}
              <Reveal as="p" className="flex gap-3 items-start font-semibold"><Icon name="drawing" size={22} className="flex-none mt-0.5 text-signal-ink" />{l.author}.</Reveal>
            </div>
            <aside className="lg:col-span-4 lg:col-start-9" aria-label="Arrange a viewing">
              <div className="lg:sticky lg:top-28 bg-carbon text-chalk on-dark p-7 flex flex-col gap-5 border-2 border-carbon">
                <p className="mono-label">{l.ref}</p>
                <p className="text-[2rem] font-extrabold leading-none">{gbp(l.price)}</p>
                {open ? (
                  <>
                    <p className="text-chalk/85">Viewings run weekdays, evenings and Saturdays. Every viewing is accompanied.</p>
                    <a href="#viewing" className="btn btn--signal">Book a viewing <Icon name="arrow" size={20} /></a>
                  </>
                ) : (
                  <p className="text-chalk/85">This home is {l.status.toLowerCase()}. Register with us to hear about similar homes first.</p>
                )}
                <a href={`tel:${firm.phone.replace(/\s/g, '')}`} className="mono min-h-11 inline-flex items-center gap-2 no-underline hover:underline"><Icon name="phone" size={18} />{firm.phone}</a>
              </div>
            </aside>
          </div>
          <div className="wrap pb-16 md:pb-24">
            <h2 className="sheet-tag mb-6" id="paperwork">The paperwork</h2>
            <dl className="facts" aria-labelledby="paperwork">
              {[['Tenure', l.tenure], ['Council tax band', l.council], ['EPC rating', l.epc], ['Built', l.built], ['Charges', l.charges], ['Size', `${l.sqm} m² / ${l.sqft.toLocaleString('en-GB')} sq ft`]].map(([k, v]) => (
                <div key={k}><dt className="mono-label">{k}</dt><dd>{v}</dd></div>
              ))}
            </dl>
          </div>
        </section>

        <section aria-labelledby="plan" className="border-y-2 border-carbon bg-paper">
          <div className="wrap py-16 md:py-24">
            <div className="flex flex-col gap-4 mb-10">
              <p className="sheet-tag">Floor plan</p>
              <h2 id="plan" className="text-[length:var(--text-h2)] uppercase w-cond">Walk through it.</h2>
              <p className="text-graphite max-w-[56ch]">Choose a room to see its measurements. Dashed spaces are open to the next room or the sky.</p>
            </div>
            <FloorPlan floors={l.floors} name={l.name} />
          </div>
        </section>

        <section aria-labelledby="friend" className="drafting">
          <div className="wrap py-16 md:py-24 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4 flex flex-col gap-4">
              <p className="sheet-tag">The honest bit</p>
              <h2 id="friend" className="text-[length:var(--text-h2)] uppercase w-cond">What we’d tell a friend.</h2>
            </div>
            <div className="lg:col-span-8 grid sm:grid-cols-2 sheet">
              <div className="p-6 md:p-8 flex flex-col gap-4 border-b-[1.5px] sm:border-b-0 sm:border-r-[1.5px] border-carbon">
                <h3 className="mono-label flex items-center gap-2"><Icon name="check" size={18} />Worth knowing</h3>
                <ul className="flex flex-col gap-4">{l.tellAFriend.good.map((g) => <li key={g} className="font-semibold leading-snug">{g}</li>)}</ul>
              </div>
              <div className="p-6 md:p-8 flex flex-col gap-4 bg-plaster">
                <h3 className="mono-label flex items-center gap-2 !text-signal-ink"><Icon name="alert" size={18} />Also worth knowing</h3>
                <ul className="flex flex-col gap-4">{l.tellAFriend.bad.map((g) => <li key={g} className="font-semibold leading-snug">{g}</li>)}</ul>
              </div>
            </div>
            <div className="lg:col-span-8 lg:col-start-5">
              <h3 className="mono-label mb-3">Nearby, timed by us</h3>
              <ul className="grid sm:grid-cols-3 border-t-[1.5px] border-carbon">
                {l.nearby.map((n) => (
                  <li key={n.label} className="flex gap-3 items-start py-4 sm:pr-4 border-b border-line">
                    <Icon name={n.icon} size={22} className="flex-none mt-0.5" />
                    <span className="flex flex-col"><span className="font-semibold leading-snug">{n.label}</span><span className="mono text-[0.875rem] text-graphite">{n.time}</span></span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="viewing" aria-labelledby="viewing-title" className="bg-carbon text-chalk on-dark">
          <div className="wrap py-20 md:py-28 grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5 flex flex-col gap-5">
              <p className="sheet-tag">{open ? 'Viewings' : l.status}</p>
              <h2 id="viewing-title" className="mega w-cond !text-[clamp(2.75rem,1rem+5vw,6rem)]">{open ? 'Come and see it.' : 'Missed this one?'}</h2>
              <p className="lead text-chalk/85 max-w-[40ch]">{open ? 'Tell us when suits you and we’ll call to confirm. Bring a tape measure if you like; we’ll have ours.' : 'Leave your details and we’ll tell you about similar homes before they reach the portals.'}</p>
            </div>
            <div className="lg:col-span-6 lg:col-start-7 bg-chalk text-carbon p-6 md:p-10 border-2 border-chalk [&_:focus-visible]:outline-carbon">
              <Form fields={open ? viewingFields : viewingFields.slice(0, 3)} submitLabel={open ? 'Request a viewing' : 'Keep me posted'} success={forms.viewing.success} context={{ listing: l.ref }} />
            </div>
          </div>
        </section>

        <nav aria-label="More homes" className="drafting">
          <div className="wrap py-10 grid gap-4 sm:grid-cols-2">
            <a href={to(`homes/${prev.id}`)} className="sheet card p-5 flex flex-row items-center gap-4">
              <Icon name="back" size={24} />
              <span className="flex flex-col"><span className="mono-label">Previous</span><span className="font-extrabold uppercase w-cond text-[1.375rem] leading-tight">{prev.name}</span></span>
            </a>
            <a href={to(`homes/${next.id}`)} className="sheet card p-5 flex flex-row items-center justify-end gap-4 text-right">
              <span className="flex flex-col"><span className="mono-label">Next</span><span className="font-extrabold uppercase w-cond text-[1.375rem] leading-tight">{next.name}</span></span>
              <Icon name="arrow" size={24} />
            </a>
          </div>
        </nav>
      </article>
      <div className="buybar" data-buybar>
        <div className="wrap h-full flex items-center justify-between gap-4">
          <p className="flex flex-col min-w-0"><span className="font-extrabold uppercase w-cond text-[1.125rem] leading-tight truncate">{l.name}</span><span className="mono text-[0.875rem]">{gbp(l.price)}</span></p>
          <a href="#viewing" className="btn btn--signal flex-none">{open ? 'Book a viewing' : 'Keep me posted'} <Icon name="arrow" size={20} /></a>
        </div>
      </div>
    </Layout>
  );
}
