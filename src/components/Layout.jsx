import { firm, nav } from '../content/site.js';
import { to, cx } from '../lib/links.js';
import useMenu from './useMenu.js';
import Icon from './Icon.jsx';
import { Mark } from './Brand.jsx';

function Logo({ light }) {
  return (
    <a href={to('')} className={cx('inline-flex items-center gap-2.5 min-h-11 no-underline', light ? 'text-chalk' : 'text-carbon')} aria-label="Lintel, home">
      <Mark size={30} post={light ? '#EFECE4' : '#161616'} />
      <span className="wordmark">Lintel</span>
    </a>
  );
}

export default function Layout({ current, children }) {
  const { open, setOpen, close, toggleRef, panelRef } = useMenu();
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[80] focus:bg-signal focus:text-carbon focus:px-4 focus:py-3 focus:font-bold">Skip to content</a>
      <div className="progress" aria-hidden="true" />
      <header data-header className="site-header sticky top-0 z-50 bg-chalk/92 backdrop-blur-md border-b-2 border-carbon">
        <div className="wrap site-header__bar flex items-center justify-between gap-6">
          <Logo />
          <nav aria-label="Main" className="hidden lg:flex items-center gap-8">
            {nav.map((n) => (
              <a key={n.id} href={to(n.id)} className="navlink" aria-current={current === n.id ? 'page' : undefined}>{n.label}</a>
            ))}
          </nav>
          <div className="hidden lg:flex items-center gap-5">
            <a href={`tel:${firm.phone.replace(/\s/g, '')}`} className="mono text-[0.9375rem] min-h-11 inline-flex items-center no-underline hover:underline">{firm.phone}</a>
            <a href={to('sell#valuation')} className="btn btn--signal !min-h-12 !px-5">Free valuation</a>
          </div>
          <button ref={toggleRef} type="button" className="lg:hidden inline-flex items-center gap-2 min-h-12 px-4 border-2 border-carbon font-bold" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(true)}>
            <Icon name="menu" size={22} /> Menu
          </button>
        </div>
      </header>

      {open && (
        <div id="menu" ref={panelRef} className="menu-panel on-dark" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="wrap h-[72px] flex items-center justify-between">
            <Logo light />
            <button type="button" className="inline-flex items-center gap-2 min-h-12 px-4 border-2 border-chalk font-bold" onClick={() => { close(); toggleRef.current?.focus(); }}>
              <Icon name="close" size={22} /> Close
            </button>
          </div>
          <nav aria-label="Mobile" className="wrap flex flex-col mt-6">
            {[{ id: '', label: 'Home' }, ...nav].map((n, i) => (
              <a key={n.label} href={to(n.id)} onClick={close} aria-current={current === (n.id || 'home') ? 'page' : undefined} className="flex items-baseline gap-4 py-4 border-b border-chalk/25 no-underline">
                <span className="mono-label">0{i}</span>
                <span className="text-[2.25rem] font-extrabold uppercase w-cond leading-none">{n.label}</span>
              </a>
            ))}
          </nav>
          <div className="wrap mt-auto py-8 flex flex-col gap-4">
            <a href={to('sell#valuation')} onClick={close} className="btn btn--signal">Free valuation <Icon name="arrow" size={20} /></a>
            <a href={`tel:${firm.phone.replace(/\s/g, '')}`} className="mono min-h-11 inline-flex items-center">{firm.phone}</a>
          </div>
        </div>
      )}

      <main id="main">{children}</main>

      <footer className="bg-carbon text-chalk on-dark overflow-hidden">
        <div className="wrap pt-20 pb-10 grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5 flex flex-col gap-5">
            <p className="text-[clamp(1.75rem,1.2rem+2vw,2.75rem)] font-extrabold leading-[1] uppercase w-cond max-w-[16ch]">{firm.tagline}</p>
            <p className="text-chalk/80 max-w-[40ch]">Independent estate agents for homes with a story, in Manchester and the High Peak.</p>
          </div>
          <nav aria-label="Footer" className="md:col-span-3 flex flex-col">
            <h2 className="mono-label mb-3">Pages</h2>
            {[{ id: '', label: 'Home' }, ...nav, { id: 'brand', label: 'Brand book' }].map((n) => (
              <a key={n.label} href={to(n.id)} className="min-h-11 inline-flex items-center font-semibold no-underline hover:underline">{n.label}</a>
            ))}
          </nav>
          <div className="md:col-span-4 flex flex-col gap-3">
            <h2 className="mono-label mb-1">The studio</h2>
            <address className="not-italic flex flex-col gap-3">
              <span className="flex gap-3"><Icon name="pin" size={20} className="mt-1 flex-none text-signal" />{firm.address}</span>
              <a className="flex gap-3 min-h-11 items-center no-underline hover:underline" href={`tel:${firm.phone.replace(/\s/g, '')}`}><Icon name="phone" size={20} className="flex-none text-signal" />{firm.phone}</a>
              <a className="flex gap-3 min-h-11 items-center no-underline hover:underline [overflow-wrap:anywhere]" href={`mailto:${firm.email}`}><Icon name="mail" size={20} className="flex-none text-signal" />{firm.email}</a>
              <span className="flex gap-3"><Icon name="clock" size={20} className="mt-1 flex-none text-signal" />{firm.hours}</span>
            </address>
          </div>
        </div>
        <div className="wrap" aria-hidden="true">
          <p className="font-extrabold uppercase w-wide leading-[0.8] text-[clamp(3.5rem,1rem+15vw,17rem)] tracking-[-0.04em] select-none -mb-[0.12em] text-chalk">Lintel<span className="text-signal">.</span></p>
        </div>
        <div className="border-t border-chalk/25">
          <div className="wrap py-6 flex flex-col md:flex-row gap-3 md:justify-between mono text-[0.8125rem] text-chalk/75">
            <p>© 2026 {firm.legalName} · {firm.redress}</p>
            <p>Created by <a href="https://mirellix.vercel.app" className="underline hover:text-chalk">Mirellix</a></p>
            <p>Manchester, since {firm.founded}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
