import { studio, firm, listings } from '../content/site.js';
import { to } from '../lib/links.js';
import Layout from '../components/Layout.jsx';
import Reveal from '../components/Reveal.jsx';
import Icon from '../components/Icon.jsx';
import Elevation from '../components/Elevation.jsx';
import { SectionHead, SellBand } from './Home.jsx';

export default function About() {
  return (
    <Layout current="about">
      <section aria-labelledby="page-title" className="drafting">
        <div className="wrap pt-10 md:pt-16 pb-20 md:pb-28">
          <Reveal as="p" className="sheet-tag mb-8">Sheet 30 / The studio</Reveal>
          <Reveal as="h1" id="page-title" className="mega w-cond max-w-[14ch]">{studio.title.replace('.', '')}<span className="text-signal">.</span></Reveal>
          <div className="grid gap-10 lg:grid-cols-12 mt-12">
            <Reveal as="p" className="lead lg:col-span-6">{studio.lead}</Reveal>
            <div className="lg:col-span-6 flex flex-col gap-5">
              {studio.story.map((p) => <Reveal as="p" key={p.slice(0, 20)} className="text-graphite text-[1.125rem] leading-relaxed">{p}</Reveal>)}
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="team" className="border-y-2 border-carbon bg-paper">
        <div className="wrap py-24 md:py-32 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4"><SectionHead tag="Sheet 31 / People" id="team" title="Six of us." lead={`${firm.address}. Come and have a coffee.`} /></div>
          <ul className="lg:col-span-8 grid sm:grid-cols-2 gap-px bg-carbon border-2 border-carbon">
            {studio.team.map((t, i) => (
              <Reveal as="li" key={t.name} delay={i * 50} className="bg-paper p-6 flex flex-col gap-2 min-h-[130px]">
                <span className="mono-label">{String(i + 1).padStart(2, '0')}</span>
                <span className="text-[1.5rem] font-extrabold uppercase w-cond leading-none mt-auto">{t.name}</span>
                <span className="text-graphite">{t.role}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="regulation" className="drafting">
        <div className="wrap py-24 md:py-32 grid gap-12 lg:grid-cols-12 items-center">
          <div className="lg:col-span-5 flex flex-col gap-5">
            <SectionHead tag="Sheet 32 / Small print" id="regulation" title="Properly registered." />
            <p className="text-graphite max-w-[46ch]">{firm.legalName} is an independent agency. {firm.redress}. Our fee, notice period and what is included are written down before you instruct us.</p>
            <a href={to('brand')} className="tlink">Read our brand book <Icon name="arrow" size={20} /></a>
          </div>
          <Reveal className="lg:col-span-7 draw">
            <Elevation type={listings[0].drawing} label="Front elevation drawing of a converted mill, with the apartment for sale hatched in orange" />
          </Reveal>
        </div>
      </section>
      <SellBand />
    </Layout>
  );
}
