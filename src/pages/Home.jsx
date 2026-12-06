import { home, listings, firm } from '../content/site.js';
import { to } from '../lib/links.js';
import Layout from '../components/Layout.jsx';
import Reveal from '../components/Reveal.jsx';
import Icon from '../components/Icon.jsx';
import Elevation from '../components/Elevation.jsx';
import ListingCard from '../components/ListingCard.jsx';
import Accordion from '../components/Accordion.jsx';
import Count from '../components/Count.jsx';

export function SectionHead({ tag, title, id, lead, light, className = '' }) {
  return (
    <div className={`flex flex-col gap-5 ${className}`}>
      <Reveal as="p" className="sheet-tag">{tag}</Reveal>
      <Reveal as="h2" id={id} variant="wipe" className="text-[length:var(--text-h2)] uppercase w-cond max-w-[18ch]">{title}</Reveal>
      {lead && <Reveal as="p" className={`lead max-w-[52ch] ${light ? 'text-chalk/85' : 'text-graphite'}`}>{lead}</Reveal>}
    </div>
  );
}

export function SellBand() {
  return (
    <section aria-labelledby="sell-band" className="bg-signal border-y-2 border-carbon">
      <div className="wrap py-20 md:py-28 grid gap-10 lg:grid-cols-12 items-end">
        <div className="lg:col-span-8 flex flex-col gap-6">
          <p className="sheet-tag before:!bg-carbon">Selling</p>
          <h2 id="sell-band" className="mega w-cond !text-[clamp(3rem,1rem+7vw,8rem)]">Selling something unusual?</h2>
        </div>
        <div className="lg:col-span-4 flex flex-col gap-5">
          <p className="lead">1.2% + VAT, only if it sells. Drawings, photography and film included. Leave with 14 days’ notice.</p>
          <div className="flex flex-wrap gap-3">
            <a href={to('sell#valuation')} className="btn btn--ink">Book a free valuation <Icon name="arrow" size={20} /></a>
            <a href={to('sell#fees')} className="btn btn--ghost">Work out the fee</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const featured = listings.filter((l) => l.status === 'For sale').slice(0, 3);
  const friend = listings.find((l) => l.id === 'kelvin-terrace');
  return (
    <Layout current="home">
      {/* HERO */}
      <section aria-labelledby="hero-title" className="drafting overflow-hidden">
        <div className="wrap pt-10 md:pt-16">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8 md:mb-12">
            <Reveal as="p" className="sheet-tag">{home.sheet}</Reveal>
            <Reveal as="p" className="mono-label">Manchester &amp; the High Peak · Est. {firm.founded}</Reveal>
          </div>
          <Reveal as="h1" id="hero-title" className="mega rise">
            <span className="rise__line"><span className="w-wide">{home.headline[0]}</span></span>
            <span className="rise__line"><span className="w-cond">{home.headline[1]}</span></span>
            <span className="rise__line"><span>{home.headline[2].replace('.', '')}<span className="text-signal">.</span></span></span>
          </Reveal>
        </div>
        <div className="wrap grid gap-10 lg:grid-cols-12 items-end mt-10 md:mt-14">
          <div className="lg:col-span-5 flex flex-col gap-7 pb-2">
            <Reveal as="p" className="lead max-w-[46ch]">{home.lead}</Reveal>
            <Reveal className="flex flex-wrap gap-3">
              <a href={to('homes')} className="btn btn--signal">{home.primary} <Icon name="arrow" size={20} /></a>
              <a href={to('sell')} className="btn btn--ghost">{home.secondary}</a>
            </Reveal>
          </div>
          <Reveal className="lg:col-span-7 draw">
            <a href={to('homes/hollin-house')} className="block group no-underline relative" aria-label="Hollin House, West Didsbury, £1,150,000. View the listing">
              <div data-parallax="-0.05"><Elevation type="modernist" label="Front elevation of Hollin House, a long single-storey 1964 house with a flat roof" /></div>
              <span className="callout" aria-hidden="true"><span className="callout__tag">The lintel. Always orange.</span><span className="callout__dot" /></span>
              <span className="mt-3 flex justify-between gap-4 mono-label"><span>Fig. 1 · Hollin House, 1964</span><span className="inline-flex items-center gap-1 text-carbon group-hover:underline">View <Icon name="arrow" size={16} /></span></span>
            </a>
          </Reveal>
        </div>
        <div className="wrap mt-12 md:mt-16">
          <dl className="facts bg-chalk">
            {home.facts.map((f) => (
              <div key={f.k}><dt className="mono-label">{f.k}</dt><dd>{f.v}</dd></div>
            ))}
          </dl>
        </div>
        <div className="h-16 md:h-24" />
      </section>

      {/* AREAS MARQUEE */}
      <div className="marquee" role="region" aria-label="Areas we cover">
        <div className="marquee__track">
          {[0, 1].map((k) => (
            <ul key={k} className="flex" aria-hidden={k === 1 ? 'true' : undefined}>
              {[...firm.areas, ...firm.areas].map((a, i) => <li key={`${a}${i}`} className="marquee__item">{a}</li>)}
            </ul>
          ))}
        </div>
      </div>

      {/* BY THE NUMBERS */}
      <section aria-label="Lintel in numbers" className="bg-chalk border-b-2 border-carbon">
        <dl className="wrap grid grid-cols-2 lg:grid-cols-4">
          {home.stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 80} className={`py-10 md:py-14 pr-4 flex flex-col gap-2 ${i % 2 ? 'pl-5 border-l-2 border-carbon' : ''} ${i > 0 ? 'lg:pl-8 lg:border-l-2 lg:border-carbon' : ''}`}>
              <dd className="order-1 font-extrabold w-wide leading-none text-[clamp(2.5rem,1.2rem+4.5vw,5.5rem)] tracking-[-0.03em]"><Count to={s.n} dec={s.dec} />{s.suffix && <span className="text-signal-ink">{s.suffix}</span>}</dd>
              <dt className="order-2 mono-label max-w-[22ch]">{s.label}</dt>
            </Reveal>
          ))}
        </dl>
      </section>

      {/* FEATURED */}
      <section aria-labelledby="featured" className="drafting">
        <div className="wrap py-24 md:py-32">
          <div className="flex flex-wrap items-end justify-between gap-8 mb-14">
            <SectionHead tag="Sheet 01 / On the market" id="featured" title="Homes for sale now." />
            <Reveal><a href={to('homes')} className="tlink">All homes <Icon name="arrow" size={20} /></a></Reveal>
          </div>
          <ul className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {featured.map((l, i) => <Reveal as="li" key={l.id} delay={i * 90}><ListingCard l={l} /></Reveal>)}
          </ul>
        </div>
      </section>

      {/* MANIFESTO */}
      <section aria-labelledby="manifesto" className="bg-carbon text-chalk on-dark">
        <div className="wrap py-24 md:py-32 grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5 flex flex-col gap-6 lg:sticky lg:top-28 self-start">
            <Reveal as="p" className="sheet-tag">Sheet 02 / How we work</Reveal>
            <Reveal as="h2" id="manifesto" variant="wipe" className="mega w-cond !text-[clamp(3.25rem,1rem+8vw,8.5rem)]">Drawn,<br />not <span className="text-signal">staged.</span></Reveal>
            <Reveal as="p" className="lead text-chalk/85 max-w-[42ch]">Most agents make houses look bigger. We make them make sense.</Reveal>
          </div>
          <ol className="lg:col-span-7 flex flex-col">
            {home.manifesto.map((m, i) => (
              <Reveal as="li" key={m.n} delay={i * 60} className="mf grid grid-cols-[64px_1fr] md:grid-cols-[110px_1fr] gap-4 py-8 border-t border-chalk/30">
                <span className="font-extrabold w-wide text-[2.5rem] md:text-[3.5rem] leading-none text-signal" aria-hidden="true">{m.n}</span>
                <div className="flex flex-col gap-3">
                  <h3 className="text-[length:var(--text-h3)] uppercase w-cond">{m.title}</h3>
                  <p className="text-chalk/80 max-w-[56ch]">{m.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* WHAT WE'D TELL A FRIEND */}
      <section aria-labelledby="friend" className="drafting">
        <div className="wrap py-24 md:py-32 grid gap-12 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5 flex flex-col gap-6">
            <SectionHead tag="Sheet 03 / The honest bit" id="friend" title="What we’d tell a friend." lead={`Every listing ends with the good and the not-so-good, in plain words. Here’s ours for ${friend.name}.`} />
            <Reveal><a href={to(`homes/${friend.id}`)} className="tlink">See the full listing <Icon name="arrow" size={20} /></a></Reveal>
          </div>
          <Reveal className="lg:col-span-7 grid sm:grid-cols-2 sheet">
            <div className="p-6 md:p-8 flex flex-col gap-4 border-b-[1.5px] sm:border-b-0 sm:border-r-[1.5px] border-carbon">
              <p className="mono-label flex items-center gap-2"><Icon name="check" size={18} className="text-carbon" />Worth knowing</p>
              <ul className="flex flex-col gap-4">{friend.tellAFriend.good.map((g) => <li key={g} className="font-semibold leading-snug">{g}</li>)}</ul>
            </div>
            <div className="p-6 md:p-8 flex flex-col gap-4 bg-plaster">
              <p className="mono-label flex items-center gap-2 !text-signal-ink"><Icon name="alert" size={18} />Also worth knowing</p>
              <ul className="flex flex-col gap-4">{friend.tellAFriend.bad.map((g) => <li key={g} className="font-semibold leading-snug">{g}</li>)}</ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* PROCESS */}
      <section aria-labelledby="process" className="border-t-2 border-carbon bg-paper">
        <div className="wrap py-24 md:py-32">
          <SectionHead tag="Sheet 04 / Selling with us" id="process" title="Four steps, one fee." lead="From the first visit to the day you hand over the keys. You pay 1.2% + VAT on completion, and nothing if it doesn’t sell." className="mb-16" />
          <ol className="grid gap-px bg-carbon border-2 border-carbon md:grid-cols-2 xl:grid-cols-4">
            {home.process.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 80} className="bg-paper p-7 flex flex-col gap-5 min-h-[260px]">
                <span className="flex items-center justify-between">
                  <span className="font-extrabold w-wide text-[2.75rem] leading-none">{i + 1}</span>
                  <span className="mono-label">Step {i + 1} / 4</span>
                </span>
                <h3 className="text-[length:var(--text-h3)] uppercase w-cond mt-auto">{s.title}</h3>
                <p className="text-graphite">{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq" className="drafting">
        <div className="wrap py-24 md:py-32 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4"><SectionHead tag="Sheet 05 / Questions" id="faq" title="Asked often." /></div>
          <Reveal className="lg:col-span-8"><Accordion items={home.faqs} /></Reveal>
        </div>
      </section>

      <SellBand />
    </Layout>
  );
}
