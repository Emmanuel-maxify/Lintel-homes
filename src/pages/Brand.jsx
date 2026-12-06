import { brand, firm } from '../content/site.js';
import Layout from '../components/Layout.jsx';
import Reveal from '../components/Reveal.jsx';
import { Mark, Wordmark } from '../components/Brand.jsx';
import Elevation from '../components/Elevation.jsx';
import Icon from '../components/Icon.jsx';
import { SectionHead } from './Home.jsx';

export default function BrandPage() {
  return (
    <Layout current="brand">
      <section aria-labelledby="page-title" className="drafting">
        <div className="wrap pt-10 md:pt-16 pb-20">
          <Reveal as="p" className="sheet-tag mb-8">Sheet 90 / Brand book</Reveal>
          <Reveal as="h1" id="page-title" className="mega w-cond max-w-[12ch]">Brand book<span className="text-signal">.</span></Reveal>
          <Reveal as="p" className="lead text-graphite max-w-[60ch] mt-8">{brand.idea}</Reveal>
        </div>
      </section>

      <section aria-labelledby="mark" className="border-y-2 border-carbon bg-paper">
        <div className="wrap py-24 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4"><SectionHead tag="01 / Mark" id="mark" title="A doorway." lead="Two posts and the beam across them, the beam in Signal. Mostly empty space, on purpose. Clear space on every side equals the beam’s height; never smaller than 16 px." /></div>
          <div className="lg:col-span-8 grid sm:grid-cols-3 gap-px bg-carbon border-2 border-carbon">
            <div className="bg-chalk p-10 grid place-items-center min-h-[220px]"><Mark size={120} post="#161616" /></div>
            <div className="bg-carbon text-chalk p-10 grid place-items-center min-h-[220px]"><Mark size={120} post="#EFECE4" /></div>
            <div className="bg-signal p-10 grid place-items-center min-h-[220px]"><Mark size={120} post="#161616" beam="#161616" /></div>
            <div className="bg-chalk p-8 grid place-items-center sm:col-span-3"><Wordmark size={56} /></div>
          </div>
        </div>
      </section>

      <section aria-labelledby="idea" className="bg-carbon text-chalk on-dark">
        <div className="wrap py-24 md:py-32 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6 flex flex-col gap-6">
            <p className="sheet-tag">02 / Principle</p>
            <h2 id="idea" className="mega w-cond !text-[clamp(3rem,1rem+7vw,8rem)]">Drawn, not <span className="text-signal">staged.</span></h2>
          </div>
          <p className="lg:col-span-5 lg:col-start-8 lead text-chalk/85 self-end">{brand.principleText}</p>
        </div>
      </section>

      <section aria-labelledby="voice" className="drafting">
        <div className="wrap py-24 md:py-32">
          <SectionHead tag="03 / Voice" id="voice" title="How we write." className="mb-14" />
          <ul className="grid gap-8 md:grid-cols-2">
            {brand.voice.map((v) => (
              <li key={v.title} className="sheet p-7 flex flex-col gap-4">
                <h3 className="text-[length:var(--text-h3)] uppercase w-cond">{v.title}</h3>
                <p className="text-graphite">{v.text}</p>
                <p className="flex gap-3 items-start line-through decoration-2 text-graphite"><span className="sr-only">Instead of: </span>{v.bad}</p>
                <p className="flex gap-3 items-start font-bold"><span className="sr-only">Write: </span><Icon name="check" size={20} className="flex-none mt-1" />{v.good}</p>
              </li>
            ))}
          </ul>
          <div className="grid gap-8 md:grid-cols-2 mt-12">
            <div><h3 className="mono-label mb-4">Words we use</h3><ul className="flex flex-wrap gap-2">{brand.wordsUse.map((w) => <li key={w} className="status status--sale">{w}</li>)}</ul></div>
            <div><h3 className="mono-label mb-4">Words we avoid</h3><ul className="flex flex-wrap gap-2">{brand.wordsAvoid.map((w) => <li key={w} className="status status--sold line-through">{w}</li>)}</ul></div>
          </div>
        </div>
      </section>

      <section aria-labelledby="colour" className="border-y-2 border-carbon bg-paper">
        <div className="wrap py-24 md:py-32">
          <SectionHead tag="04 / Colour" id="colour" title="Paper, ink, one signal." className="mb-14" />
          <ul className="grid gap-px bg-carbon border-2 border-carbon sm:grid-cols-2 lg:grid-cols-3">
            {brand.colours.map((c) => (
              <li key={c.name} className="bg-paper flex flex-col">
                <span className={`h-32 border-b-2 border-carbon ${c.cls}`} aria-hidden="true" />
                <span className="p-5 flex flex-col gap-1"><span className="font-extrabold uppercase w-cond text-[1.375rem]">{c.name}</span><span className="mono text-[0.875rem]">{c.hex}</span><span className="text-graphite">{c.use}</span></span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="type" className="drafting">
        <div className="wrap py-24 md:py-32 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4"><SectionHead tag="05 / Type" id="type" title="Wide, narrow, mono." lead="Archivo does the shouting and the reading. JetBrains Mono does the measuring." /></div>
          <div className="lg:col-span-8 flex flex-col">
            <div className="py-6 border-t-2 border-carbon"><p className="mono-label mb-2">Archivo Expanded, 800</p><p className="mega w-wide !text-[clamp(2.5rem,1rem+5vw,5.5rem)]">Aa Houses</p></div>
            <div className="py-6 border-t-2 border-carbon"><p className="mono-label mb-2">Archivo Condensed, 800</p><p className="mega w-cond !text-[clamp(2.5rem,1rem+5vw,5.5rem)]">With something to say</p></div>
            <div className="py-6 border-t-2 border-carbon"><p className="mono-label mb-2">Archivo, 400 to 600, body</p><p className="lead">The living room is 9.1 metres long and faces south-west. Bedroom 3 is a single, honestly.</p></div>
            <div className="py-6 border-y-2 border-carbon"><p className="mono-label mb-2">JetBrains Mono, labels</p><p className="mono">LT-041 / 106 m² / EPC C / 1:100</p></div>
          </div>
        </div>
      </section>

      <section aria-labelledby="drawing" className="bg-paper border-t-2 border-carbon">
        <div className="wrap py-24 md:py-32 grid gap-12 lg:grid-cols-12 items-center">
          <div className="lg:col-span-4"><SectionHead tag="06 / Drawing" id="drawing" title="The lintel, always orange." lead={`Every elevation picks out the beam over the front door in Signal. It is the one place the brand appears in every ${firm.name} drawing.`} /></div>
          <div className="lg:col-span-8 draw reveal"><Elevation type="terrace" label="Front elevation of a Victorian terrace with the lintel over the door in orange" /></div>
        </div>
      </section>
    </Layout>
  );
}
