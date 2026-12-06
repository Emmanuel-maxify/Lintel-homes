import { useId, useState } from 'react';
import { sell, forms, firm, gbp } from '../content/site.js';
import Layout from '../components/Layout.jsx';
import Reveal from '../components/Reveal.jsx';
import Icon from '../components/Icon.jsx';
import Form from '../components/Form.jsx';
import Accordion from '../components/Accordion.jsx';
import { SectionHead } from './Home.jsx';

const valuationFields = [
  { id: 'name', label: 'Your name', type: 'text', required: true, autoComplete: 'name' },
  { id: 'email', label: 'Email address', type: 'email', required: true, autoComplete: 'email' },
  { id: 'phone', label: 'Phone number', type: 'tel', required: false, autoComplete: 'tel' },
  { id: 'postcode', label: 'Postcode of the home', type: 'text', required: true, autoComplete: 'postal-code', hint: 'For example M4 6WX.' },
  { id: 'type', label: 'Type of home', type: 'select', required: true, options: forms.valuation.types },
  { id: 'timing', label: 'When are you thinking of selling?', type: 'radio', required: true, options: forms.valuation.timing },
];

function FeeCalculator() {
  const id = useId();
  const [price, setPrice] = useState(450000);
  const [other, setOther] = useState(1.5);
  const safe = Number.isFinite(price) ? Math.min(Math.max(price, 0), 5000000) : 0;
  const fee = safe * (firm.fee.rate / 100);
  const vat = fee * (firm.fee.vat / 100);
  const total = fee + vat;
  const otherTotal = safe * (other / 100) * (1 + firm.fee.vat / 100);
  const diff = otherTotal - total;
  const row = (k, v, strong) => (
    <div className={`flex justify-between gap-4 py-3 border-b border-chalk/25 ${strong ? 'text-[1.5rem] font-extrabold' : ''}`}>
      <dt>{k}</dt><dd className="mono">{v}</dd>
    </div>
  );
  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <div className="lg:col-span-6 flex flex-col gap-7">
        <div className="flex flex-col gap-2">
          <label htmlFor={`${id}-p`} className="mono-label">Asking price</label>
          <div className="flex items-center gap-2">
            <span className="text-[1.5rem] font-extrabold" aria-hidden="true">£</span>
            <input id={`${id}-p`} className="input" type="number" inputMode="numeric" min={0} max={5000000} step={5000} value={price}
              onChange={(e) => setPrice(e.target.value === '' ? 0 : Number(e.target.value))} />
          </div>
          <input aria-label="Asking price slider" className="range" type="range" min={100000} max={2000000} step={5000} value={Math.min(Math.max(safe, 100000), 2000000)} onChange={(e) => setPrice(Number(e.target.value))} />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor={`${id}-o`} className="mono-label">What another agent charges (% + VAT)</label>
          <input id={`${id}-o`} className="input max-w-[160px]" type="number" min={0.5} max={5} step={0.1} value={other} onChange={(e) => setOther(Number(e.target.value) || 0)} />
          <p className="text-graphite text-[0.9375rem]">Many agents charge 1% to 1.8%. Change this to match your quote.</p>
        </div>
      </div>
      <div className="lg:col-span-6 bg-carbon text-chalk on-dark p-7 md:p-9 border-2 border-carbon" aria-live="polite">
        <p className="sheet-tag mb-4">Our fee</p>
        <dl>
          {row(`Fee at ${firm.fee.rate}%`, gbp(Math.round(fee)))}
          {row(`VAT at ${firm.fee.vat}%`, gbp(Math.round(vat)))}
          {row('Total, only if it sells', gbp(Math.round(total)), true)}
        </dl>
        <p className="mt-6 text-chalk/90">
          {diff > 0 ? <>At {other}% + VAT another agent would charge <strong>{gbp(Math.round(otherTotal))}</strong>. That is <strong className="text-signal">{gbp(Math.round(diff))} more</strong> than us.</>
            : diff < 0 ? <>At {other}% + VAT another agent would charge {gbp(Math.round(otherTotal))}, which is {gbp(Math.round(-diff))} less than our fee. Ask what is included: drawings, photography and film are in ours.</>
            : <>The same as our fee. Ours also includes drawings, photography and film.</>}
        </p>
      </div>
    </div>
  );
}

export default function Sell() {
  return (
    <Layout current="sell">
      <section aria-labelledby="page-title" className="drafting">
        <div className="wrap pt-10 md:pt-16 pb-16 md:pb-24">
          <Reveal as="p" className="sheet-tag mb-8">Sheet 20 / Selling</Reveal>
          <Reveal as="h1" id="page-title" className="mega rise">
            <span className="rise__line"><span className="w-wide">{sell.title[0]}</span></span>
            <span className="rise__line"><span className="w-cond">{sell.title[1]}</span></span>
            <span className="rise__line"><span>{sell.title[2].replace('?', '')}<span className="text-signal">?</span></span></span>
          </Reveal>
          <div className="grid gap-8 lg:grid-cols-12 mt-10">
            <Reveal as="p" className="lead text-graphite lg:col-span-6">{sell.lead}</Reveal>
            <Reveal className="lg:col-span-5 lg:col-start-8 flex flex-wrap gap-3 items-start">
              <a href="#valuation" className="btn btn--signal">Book a free valuation <Icon name="arrow" size={20} /></a>
              <a href="#fees" className="btn btn--ghost">Work out the fee</a>
            </Reveal>
          </div>
          <dl className="facts bg-chalk mt-14">
            {sell.timeline.map((t) => <div key={t.value}><dt className="mono-label">{t.text}</dt><dd className="!text-[1.75rem] font-extrabold">{t.value}</dd></div>)}
          </dl>
        </div>
      </section>

      <section aria-labelledby="included" className="border-y-2 border-carbon bg-paper">
        <div className="wrap py-24 md:py-32">
          <SectionHead tag="Sheet 21 / What you get" id="included" title="Everything is in the one fee." className="mb-14" />
          <ul className="grid gap-px bg-carbon border-2 border-carbon sm:grid-cols-2 lg:grid-cols-3">
            {sell.included.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 60} className="bg-paper p-7 flex flex-col gap-4 min-h-[220px]">
                <Icon name={s.icon} size={32} />
                <h3 className="text-[length:var(--text-h3)] uppercase w-cond mt-auto">{s.title}</h3>
                <p className="text-graphite">{s.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section id="fees" aria-labelledby="fees-title" className="drafting scroll-mt-24">
        <div className="wrap py-24 md:py-32">
          <SectionHead tag="Sheet 22 / The fee" id="fees-title" title="One fee. Do the sum." lead="1.2% plus VAT of the sale price, due on completion. Nothing upfront, nothing if it doesn’t sell." className="mb-12" />
          <FeeCalculator />
          <p className="mono-label mt-8">Illustration only. Your instruction letter sets out the fee in full.</p>
        </div>
      </section>

      <section id="valuation" aria-labelledby="valuation-title" className="bg-signal border-y-2 border-carbon scroll-mt-24">
        <div className="wrap py-20 md:py-28 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5 flex flex-col gap-5">
            <p className="sheet-tag before:!bg-carbon">Valuation</p>
            <h2 id="valuation-title" className="mega w-cond !text-[clamp(2.75rem,1rem+5vw,6rem)]">Let’s come and look.</h2>
            <p className="lead max-w-[40ch]">A free visit of about an hour, with a written valuation and the comparable sales behind it. No pressure to instruct us.</p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 bg-chalk p-6 md:p-10 border-2 border-carbon">
            <Form fields={valuationFields} submitLabel="Book my valuation" success={forms.valuation.success} context={{ form: 'valuation' }} />
          </div>
        </div>
      </section>

      <section aria-labelledby="faq" className="drafting">
        <div className="wrap py-24 md:py-32 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4"><SectionHead tag="Sheet 23 / Questions" id="faq" title="Before you sign." /></div>
          <Reveal className="lg:col-span-8"><Accordion items={sell.faqs} /></Reveal>
        </div>
      </section>
    </Layout>
  );
}
