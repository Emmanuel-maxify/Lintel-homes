import { firm, config, listings, home, sell, gbp } from '../content/site.js';

const clip = (s, n = 155) => (s.length <= n ? s : `${s.slice(0, n - 1).replace(/\s+\S*$/, '')}…`);

export const meta = {
  home: {
    title: 'Lintel | Independent Estate Agents in Manchester',
    description: 'Lintel sells converted mills, modernist houses and characterful terraces in Manchester and the High Peak. Every home drawn and measured. 1.2% + VAT, no sale no fee.',
  },
  homes: {
    title: 'Homes for Sale in Manchester | Drawn & Measured | Lintel',
    description: 'Characterful homes for sale in Ancoats, Didsbury, Levenshulme and the High Peak. Floor plans, paperwork and an honest summary on every listing.',
  },
  sell: {
    title: 'Sell Your Home in Manchester | 1.2% + VAT | Lintel',
    description: 'Sell with a Manchester agent that draws, photographs and films your home. 1.2% + VAT on completion, no sale no fee, 14 days’ notice. Book a free valuation.',
  },
  about: {
    title: 'The Studio | About Lintel Estate Agents, Ancoats',
    description: 'Lintel is a small independent agency in Ancoats, Manchester, founded in 2017 by an architect. Meet the six people who draw, photograph and sell your home.',
  },
  brand: {
    title: 'Brand Book | Lintel',
    description: 'The Lintel mark, colour, type and voice.',
    noindex: true,
  },
};
listings.forEach((l) => {
  meta[`property:${l.id}`] = {
    title: `${l.name}, ${l.area} | ${gbp(l.price)} | Lintel`,
    description: clip(`${l.beds} bed ${l.type.toLowerCase()} in ${l.area}, ${gbp(l.price)}. ${l.summary}`),
  };
});

const orgId = `${config.siteUrl}/#agency`;
const agency = () => ({
  '@type': 'RealEstateAgent',
  '@id': orgId,
  name: firm.name,
  legalName: firm.legalName,
  url: config.siteUrl,
  telephone: `+44${firm.phone.replace(/\s/g, '').replace(/^0/, '')}`,
  email: firm.email,
  foundingDate: String(firm.founded),
  address: { '@type': 'PostalAddress', streetAddress: firm.street, addressLocality: firm.locality, postalCode: firm.postcode, addressCountry: 'GB' },
  areaServed: firm.areas,
  openingHours: ['Mo-Fr 09:00-18:00', 'Sa 10:00-16:00'],
});

const listingNode = (l) => ({
  '@type': 'RealEstateListing',
  '@id': `${config.siteUrl}/homes/${l.id}/#listing`,
  name: l.name,
  url: `${config.siteUrl}/homes/${l.id}/`,
  description: l.summary,
  provider: { '@id': orgId },
  about: {
    '@type': 'Residence',
    name: l.name,
    numberOfRooms: l.beds,
    floorSize: { '@type': 'QuantitativeValue', value: l.sqm, unitCode: 'MTK' },
    address: { '@type': 'PostalAddress', addressLocality: l.area, addressRegion: 'Greater Manchester', addressCountry: 'GB' },
  },
  offers: {
    '@type': 'Offer',
    price: l.price,
    priceCurrency: 'GBP',
    availability: l.status === 'For sale' ? 'https://schema.org/InStock' : 'https://schema.org/SoldOut',
  },
});

export function jsonLd(page, label) {
  const graph = [{ '@type': 'WebSite', '@id': `${config.siteUrl}/#website`, name: firm.name, url: config.siteUrl, publisher: { '@id': orgId } }, agency()];
  const crumb = (items) => ({ '@type': 'BreadcrumbList', itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${config.siteUrl}${path}` })) });
  if (page === 'home') graph.push(...(home.faqs || []).length ? [{ '@type': 'FAQPage', mainEntity: home.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }] : []);
  else if (page === 'sell') {
    graph.push(crumb([['Home', '/'], ['Sell with us', '/sell/']]));
    graph.push({ '@type': 'FAQPage', mainEntity: sell.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) });
  } else if (page === 'homes') {
    graph.push(crumb([['Home', '/'], ['Homes for sale', '/homes/']]));
    graph.push({ '@type': 'ItemList', itemListElement: listings.map((l, i) => ({ '@type': 'ListItem', position: i + 1, url: `${config.siteUrl}/homes/${l.id}/`, name: l.name })) });
  } else if (page.startsWith('property:')) {
    const l = listings.find((x) => x.id === page.slice(9));
    graph.push(crumb([['Home', '/'], ['Homes for sale', '/homes/'], [l.name, `/homes/${l.id}/`]]));
    graph.push(listingNode(l));
  } else if (page === 'about') graph.push(crumb([['Home', '/'], ['Studio', '/about/']]));
  return { '@context': 'https://schema.org', '@graph': graph };
}
