// Lintel: all copy, firm details and listings live here.
// Demo content for a fictional estate agency. The firm, people, homes, prices and
// contact details are invented (the phone number is from Ofcom's drama range).
// Area names, stations and landmarks are real places in and around Manchester.

export const config = {
  formEndpoint: '', // e.g. Formspree URL. Empty = demo mode: forms validate and show success, nothing is sent.
  siteUrl: 'https://www.lintelhomes.co.uk',
};

export const firm = {
  name: 'Lintel',
  legalName: 'Lintel Homes Ltd',
  tagline: 'Houses with something to say.',
  founded: 2017,
  founder: 'Nadia Brennan',
  address: 'Unit 4, 22 Hood Street, Ancoats, Manchester M4 6WX',
  street: 'Unit 4, 22 Hood Street',
  locality: 'Manchester',
  postcode: 'M4 6WX',
  phone: '0161 496 0731',
  email: 'hello@lintelhomes.co.uk',
  hours: 'Mon–Fri 9:00–18:00 · Sat 10:00–16:00 · Evening viewings by arrangement',
  areas: ['Ancoats', 'Didsbury', 'Levenshulme', 'Chorlton', 'Hulme', 'Salford', 'Stockport', 'High Peak'],
  redress: 'Member of The Property Ombudsman',
  fee: { rate: 1.2, vat: 20, notice: '14 days' },
};

export const nav = [
  { id: 'homes', label: 'Homes for sale' },
  { id: 'sell', label: 'Sell with us' },
  { id: 'about', label: 'Studio' },
];

// The brand, in words. Rendered on the brand page and used as the reference for new copy.
export const brand = {
  idea: 'A lintel is the beam over an opening: the quiet bit of structure that lets a doorway exist. We do the same job in a sale. We hold things up, keep the opening clear, and let the house be what people notice.',
  principle: 'Drawn, not staged.',
  principleText: 'We commission a measured architectural drawing of every home we sell, and we photograph in daylight with no wide-angle lenses. If a room is small, the drawing says so first.',
  voice: [
    { title: 'Measure, don’t gush', text: 'Facts in metres and minutes. Let the reader decide what’s stunning.', bad: 'A stunning, deceptively spacious home.', good: 'The living room is 9.1 metres long and faces south-west.' },
    { title: 'Tell them what a friend would', text: 'Every listing names its downsides. It saves everyone a wasted Saturday.', bad: 'Must be viewed to be appreciated.', good: 'Bedroom 3 is a single, honestly.' },
    { title: 'Short. Then stop.', text: 'One idea per sentence. No exclamation marks.', bad: 'Don’t miss out on this incredible opportunity!', good: 'Viewings start on Saturday.' },
    { title: 'Credit the people who built it', text: 'Name the architect, the builder, the year. Houses have authors.', bad: 'A unique property.', good: 'Designed by Ruth Hollin for her own family, 1964.' },
  ],
  wordsUse: ['metres', 'faces south', 'built in', 'designed by', 'minutes’ walk', 'the honest bit', 'we measured it', 'needs work'],
  wordsAvoid: ['stunning', 'dream home', 'deceptively spacious', 'must view', 'boasts', 'nestled', 'sought-after', 'viewing essential'],
  colours: [
    { name: 'Chalk', hex: '#EFECE4', use: 'Paper. Page background.', cls: 'bg-chalk' },
    { name: 'Carbon', hex: '#161616', use: 'Ink. Text and line work. 15.3:1 on Chalk.', cls: 'bg-carbon' },
    { name: 'Signal', hex: '#FF4F1F', use: 'The lintel. Graphics, buttons with Carbon text (5.5:1), never small text on Chalk.', cls: 'bg-signal' },
    { name: 'Signal ink', hex: '#B8330C', use: 'Signal for text on Chalk. 5.1:1.', cls: 'bg-signal-ink' },
    { name: 'Graphite', hex: '#4D4B46', use: 'Secondary text. 7.4:1 on Chalk.', cls: 'bg-graphite' },
    { name: 'Plaster', hex: '#DAD5CA', use: 'Panels, plan fills, quiet bands.', cls: 'bg-plaster' },
  ],
};

export const home = {
  stats: [
    { n: 212, label: 'homes measured and drawn' },
    { n: 1460, label: 'rooms with a tape measure on them' },
    { n: 8, label: 'areas, from Ancoats to the High Peak' },
    { n: 6, label: 'people, all of whom answer the phone' },
  ],
  sheet: 'Sheet 00 / Index',
  headline: ['Houses', 'with something', 'to say.'],
  lead: 'Lintel is an independent estate agency in Manchester for converted mills, modernist houses, self-builds and the occasional very good terrace. We draw every home we sell, measure every room, and tell you what we’d tell a friend.',
  primary: 'See homes for sale',
  secondary: 'Sell with us',
  facts: [
    { k: 'Founded', v: '2017, Ancoats' },
    { k: 'Selling fee', v: '1.2% + VAT, no sale no fee' },
    { k: 'Contract', v: '14 days’ notice, no tie-in' },
  ],
  manifesto: [
    { n: '01', title: 'Every home is drawn', text: 'A measured elevation and floor plan for every listing, made by a trained architectural draughtsperson. Drawings don’t flatter; that’s the point.' },
    { n: '02', title: 'Photos in daylight, no wide-angle', text: 'We shoot at a normal focal length, at a sensible time of day. Rooms look the size they are.' },
    { n: '03', title: 'The honest bit', text: 'Every listing has a section called “What we’d tell a friend”. The flat roof, the parking, the single bedroom. You hear it before you book a viewing.' },
    { n: '04', title: 'All the paperwork, up front', text: 'Tenure, council tax band, EPC, service charges and lease length on every listing, before you ask.' },
  ],
  process: [
    { title: 'We visit', text: 'A free valuation, in person, with someone who will actually sell your home. About an hour.' },
    { title: 'We draw and shoot', text: 'Measured survey, drawings, daylight photography and a short film. Ready in about ten days.' },
    { title: 'We show it', text: 'Accompanied viewings, evenings and Saturdays included. Feedback the same day.' },
    { title: 'We see it through', text: 'Offer to completion, with weekly calls to every solicitor in the chain.' },
  ],
  faqs: [
    { q: 'Why drawings instead of just photos?', a: 'Photos show how a room feels. Drawings show how it works: where the light comes from, how rooms connect, whether your sofa fits. Buyers who have seen the plan arrive at viewings already half-decided, which makes for fewer, better viewings.' },
    { q: 'Do you only sell “design” homes?', a: 'Mostly we sell homes with a story: conversions, post-war modernist houses, self-builds, extensions done well. But if you love your house and think it’s interesting, ask us. We’ll tell you honestly if we’re the right agent.' },
    { q: 'Which areas do you cover?', a: 'Manchester, Salford and Stockport, plus the High Peak as far as Hayfield and Glossop. For something special further out, get in touch.' },
    { q: 'What does it cost to sell with you?', a: '1.2% of the sale price plus VAT (1.44% in total), payable only when the sale completes. Drawings, photography, film and portal listings are included. You can leave with 14 days’ notice.' },
    { q: 'Do you do lettings?', a: 'No. We only sell homes, which is why we’re good at it.' },
  ],
};

export const studio = {
  title: 'A small studio that sells houses.',
  lead: 'Lintel was started in 2017 by Nadia Brennan, who trained as an architect and spent eight years designing houses before deciding she’d rather help people find them.',
  story: [
    'Most agents describe homes. We think they should be explained. So every listing starts with a survey and a drawing, the way an architect would start a project, and the copy comes after.',
    'There are six of us in a converted print works in Ancoats. Between us we have sold mill apartments, a 1960s chapel conversion, two Span-style houses and more Victorian terraces than we can count.',
  ],
  team: [
    { name: 'Nadia Brennan', role: 'Founder, valuations' },
    { name: 'Joe Akinola', role: 'Sales and viewings' },
    { name: 'Priya Mistry', role: 'Architectural drawings' },
    { name: 'Sam Doyle', role: 'Photography and film' },
    { name: 'Hannah Lowe', role: 'Sales progression' },
    { name: 'Marek Nowak', role: 'Viewings, evenings and Saturdays' },
  ],
};

export const sell = {
  title: ['Selling', 'a house', 'with character?'],
  lead: 'We’ll value it in person, draw it properly and show it to buyers who are looking for exactly that kind of home. One fee, payable only if it sells.',
  included: [
    { icon: 'drawing', title: 'Measured drawings', text: 'Survey, floor plans and a front elevation, drawn by our in-house draughtsperson.' },
    { icon: 'camera', title: 'Daylight photography', text: '20 to 30 photographs at a normal focal length, edited lightly.' },
    { icon: 'film', title: 'A 60-second film', text: 'A slow walk through the house, no drone, no music you’ll hate.' },
    { icon: 'eye', title: 'Rightmove, Zoopla and our list', text: 'Your home on the main portals and sent to the buyers registered with us.' },
    { icon: 'key', title: 'Accompanied viewings', text: 'Every viewing is shown by one of us, including evenings and Saturdays.' },
    { icon: 'scale', title: 'Sales progression', text: 'Weekly calls to the solicitors and the chain, so you don’t have to.' },
  ],
  timeline: [
    { value: 'Free', text: 'Valuation, in person' },
    { value: '10 days', text: 'From instruction to live listing' },
    { value: '14 days', text: 'Notice to leave. No tie-in' },
  ],
  faqs: [
    { q: 'When do I pay?', a: 'Only on completion. If your home doesn’t sell, you pay nothing, including for the drawings and photography.' },
    { q: 'How do you decide the asking price?', a: 'From recent sales of comparable homes, which we show you, and from what we know of the buyers registered with us. We’d rather price it right than flatter you into a long wait.' },
    { q: 'Can I keep the drawings?', a: 'Yes. You get the full set as PDFs, whether or not you sell with us in the end.' },
    { q: 'Can I be on the market with another agent too?', a: 'We work on a sole agency basis. It keeps the marketing consistent and means you only pay one fee.' },
  ],
};

export const forms = {
  privacy: 'We use your details only to reply to you about this request. We never share them, and we delete them after 12 months if we don’t end up working together.',
  viewing: {
    title: 'Book a viewing',
    slots: [
      { id: 'weekday', label: 'Weekday, daytime' },
      { id: 'evening', label: 'Weekday evening' },
      { id: 'saturday', label: 'Saturday' },
    ],
    success: (n) => `Thanks, ${n}. Joe or Marek will call you within one working day to confirm a time.`,
  },
  valuation: {
    title: 'Book a free valuation',
    types: ['Apartment or conversion', 'Terraced house', 'Semi-detached house', 'Detached house', 'Something else'],
    timing: [
      { id: 'now', label: 'In the next 3 months' },
      { id: 'later', label: 'In 3 to 12 months' },
      { id: 'curious', label: 'Just curious' },
    ],
    success: (n) => `Thanks, ${n}. Nadia will call you within one working day to arrange a visit.`,
  },
};

// ---------------------------------------------------------------------------
// Listings. Floor plans are described as rows of rooms; widths and heights are
// relative and are laid out by <FloorPlan>. `dims` is shown to visitors.
// ---------------------------------------------------------------------------
export const listings = [
  {
    id: 'the-weaving-shed',
    ref: 'LT-041',
    name: 'The Weaving Shed',
    area: 'Ancoats',
    place: 'Ancoats, Manchester M4',
    price: 465000,
    status: 'For sale',
    beds: 2, baths: 2, sqft: 1140, sqm: 106,
    type: 'Mill apartment',
    drawing: 'mill',
    built: '1868, converted 2009',
    author: 'Original mill engineer unknown; converted in 2009 by Collier Street Projects',
    tenure: 'Leasehold, 982 years remaining',
    council: 'C', epc: 'C',
    charges: 'Service charge £2,180 a year · Ground rent £150 a year',
    summary: 'A corner apartment on the third floor of a Victorian cotton mill, with four original cast-iron columns and windows tall enough to need a pole.',
    description: [
      'The Weaving Shed takes up the south-west corner of the third floor, so it gets the afternoon and evening light along two walls. The main room is 9.1 metres long, with the kitchen at one end and four cast-iron columns running down the middle.',
      'The bedrooms sit along the back wall. Bedroom 1 has the canal view and an en-suite shower room; bedroom 2 looks over the courtyard and works as a study.',
    ],
    tellAFriend: {
      good: ['The light. South-west corner, so the afternoon comes straight in.', 'The columns are original and listed. You can’t move them, and you wouldn’t want to.', 'Six minutes’ walk to New Islington tram stop.'],
      bad: ['No parking. The residents’ permit waiting list is about a year.', 'The service charge is £2,180 a year. Worth it for the lift and the concierge, but it’s real money.', 'Bedroom 2 faces the courtyard, not the canal.'],
    },
    nearby: [
      { icon: 'train', label: 'New Islington Metrolink', time: '6 min walk' },
      { icon: 'train', label: 'Manchester Piccadilly', time: '14 min walk' },
      { icon: 'walk', label: 'Cutting Room Square', time: '3 min walk' },
    ],
    floors: [
      { name: 'Third floor', rows: [
        { h: 46, rooms: [{ name: 'Living and kitchen', w: 62, dims: '9.1 × 6.4 m' }, { name: 'Bedroom 1', w: 38, dims: '4.6 × 3.9 m' }] },
        { h: 30, rooms: [{ name: 'Bedroom 2', w: 34, dims: '3.6 × 3.1 m' }, { name: 'Bathroom', w: 22, dims: '2.6 × 2.2 m' }, { name: 'Hall and store', w: 22, dims: '6.0 × 1.8 m' }, { name: 'En-suite', w: 22, dims: '2.4 × 1.9 m' }] },
      ] },
    ],
  },
  {
    id: 'hollin-house',
    ref: 'LT-043',
    name: 'Hollin House',
    area: 'Didsbury',
    place: 'West Didsbury, Manchester M20',
    price: 1150000,
    status: 'For sale',
    beds: 4, baths: 2, sqft: 2050, sqm: 190,
    type: 'Modernist house',
    drawing: 'modernist',
    built: '1964',
    author: 'Designed by the architect Ruth Hollin for her own family',
    tenure: 'Freehold',
    council: 'G', epc: 'D',
    charges: 'None',
    summary: 'A single-storey 1964 house built around a courtyard by the architect Ruth Hollin for her own family. It has had one owner since 1988.',
    description: [
      'Hollin House is a long, low brick house with a flat roof and a glazed courtyard at its centre. Every main room opens either to the courtyard or to the garden, which runs 30 metres to a line of old pear trees.',
      'The original birch-ply ceilings, terrazzo hall floor and built-in cabinetry are all intact. The kitchen was replaced in the 1990s and is the obvious first project.',
    ],
    tellAFriend: {
      good: ['Every room opens to the courtyard or the garden.', 'The original birch-ply ceilings and terrazzo floor are in very good condition.', 'Seven minutes’ walk to West Didsbury tram stop.'],
      bad: ['The flat roof was re-covered in 2019 with a 20-year guarantee, but the gutters need clearing every autumn.', 'EPC D: the clerestory windows are single-glazed. Budget for secondary glazing.', 'The kitchen is from the 1990s, and it shows.'],
    },
    nearby: [
      { icon: 'train', label: 'West Didsbury Metrolink', time: '7 min walk' },
      { icon: 'walk', label: 'Burton Road shops', time: '5 min walk' },
      { icon: 'tree', label: 'Fletcher Moss Gardens', time: '15 min walk' },
    ],
    floors: [
      { name: 'Ground floor', rows: [
        { h: 40, rooms: [{ name: 'Living room', w: 40, dims: '7.8 × 5.2 m' }, { name: 'Courtyard', w: 24, dims: '5.0 × 4.6 m', open: true }, { name: 'Kitchen and dining', w: 36, dims: '6.9 × 4.4 m' }] },
        { h: 32, rooms: [{ name: 'Bedroom 1', w: 28, dims: '5.0 × 4.2 m' }, { name: 'Bedroom 2', w: 22, dims: '3.9 × 3.4 m' }, { name: 'Bathroom', w: 14, dims: '3.0 × 2.4 m' }, { name: 'Bedroom 3', w: 18, dims: '3.4 × 3.0 m' }, { name: 'Bedroom 4 or study', w: 18, dims: '3.2 × 2.9 m' }] },
      ] },
    ],
  },
  {
    id: 'kelvin-terrace',
    ref: 'LT-044',
    name: '9 Kelvin Terrace',
    area: 'Levenshulme',
    place: 'Levenshulme, Manchester M19',
    price: 395000,
    status: 'For sale',
    beds: 3, baths: 1, sqft: 1290, sqm: 120,
    type: 'Victorian terrace',
    drawing: 'terrace',
    built: '1904, extended 2021',
    author: 'Rear extension designed by Holt Ashworth Architects',
    tenure: 'Freehold',
    council: 'B', epc: 'C',
    charges: 'None',
    summary: 'A Victorian terrace with a 2021 rear extension in black-stained timber and a rooflight that runs the full width of the kitchen.',
    description: [
      'From the street, 9 Kelvin Terrace is a well-kept red-brick terrace. At the back, a 2021 extension in black-stained larch opens the kitchen to the garden through a 4.8-metre sliding door, with a rooflight along its full width.',
      'The two front rooms keep their fireplaces and cornicing. Upstairs there are two doubles, a single and the bathroom.',
    ],
    tellAFriend: {
      good: ['The extension has building regulations sign-off and a 10-year structural warranty. We’ve seen the paperwork.', 'Ten minutes’ walk to Levenshulme station; Piccadilly is eight minutes by train.', 'A south-facing garden, 11 metres long.'],
      bad: ['Street parking only. Usually easy, harder on Saturday mornings.', 'Bedroom 3 is a single, honestly.', 'The bathroom was refitted in 2008. It’s fine, not special.'],
    },
    nearby: [
      { icon: 'train', label: 'Levenshulme station', time: '10 min walk' },
      { icon: 'walk', label: 'Levenshulme Market', time: '6 min walk' },
      { icon: 'tree', label: 'Chapel Street Park', time: '4 min walk' },
    ],
    floors: [
      { name: 'Ground floor', rows: [
        { h: 34, rooms: [{ name: 'Front room', w: 48, dims: '4.3 × 3.8 m' }, { name: 'Middle room', w: 52, dims: '4.1 × 3.6 m' }] },
        { h: 42, rooms: [{ name: 'Kitchen and dining', w: 72, dims: '6.2 × 5.4 m' }, { name: 'Utility and WC', w: 28, dims: '2.4 × 2.0 m' }] },
      ] },
      { name: 'First floor', rows: [
        { h: 40, rooms: [{ name: 'Bedroom 1', w: 55, dims: '4.3 × 3.9 m' }, { name: 'Bedroom 2', w: 45, dims: '3.7 × 3.3 m' }] },
        { h: 34, rooms: [{ name: 'Bedroom 3', w: 38, dims: '3.0 × 2.2 m' }, { name: 'Bathroom', w: 36, dims: '3.1 × 2.4 m' }, { name: 'Landing', w: 26, dims: '3.4 × 1.1 m', open: true }] },
      ] },
    ],
  },
  {
    id: 'the-timber-barn',
    ref: 'LT-045',
    name: 'The Timber Barn',
    area: 'High Peak',
    place: 'Hayfield, High Peak SK22',
    price: 725000,
    status: 'For sale',
    beds: 3, baths: 2, sqft: 1680, sqm: 156,
    type: 'Self-build',
    drawing: 'barn',
    built: '2018',
    author: 'Self-built by the current owners, an engineer and a joiner',
    tenure: 'Freehold',
    council: 'E', epc: 'A',
    charges: 'None',
    summary: 'A self-built timber house on the edge of Hayfield, with triple glazing, an air-source heat pump and a view straight up to Kinder Scout.',
    description: [
      'The owners built this house themselves over three years, on a plot at the top of a lane above Hayfield. It’s a simple barn form in Douglas fir, with a double-height living room and a 6-metre window facing the hills.',
      'It’s airtight, triple-glazed and heated by an air-source heat pump. The owners have shared their bills with us: about £70 a month on average across the year.',
    ],
    tellAFriend: {
      good: ['Heating and electricity average about £70 a month. We’ve seen the bills.', 'The 10-year self-build warranty transfers to the new owner.', 'Ten minutes’ walk to the Kinder Scout path.'],
      bad: ['The lane is single-track. Deliveries are an adventure.', 'No mains gas. You won’t need it, but it’s worth knowing.', 'Mobile signal is weak indoors; the fibre broadband is good.'],
    },
    nearby: [
      { icon: 'walk', label: 'Hayfield village', time: '8 min walk' },
      { icon: 'tree', label: 'Kinder Scout path', time: '10 min walk' },
      { icon: 'train', label: 'New Mills Central station', time: '12 min drive' },
    ],
    floors: [
      { name: 'Ground floor', rows: [
        { h: 44, rooms: [{ name: 'Living and kitchen', w: 64, dims: '10.2 × 6.0 m' }, { name: 'Boot room', w: 36, dims: '3.4 × 2.8 m' }] },
        { h: 30, rooms: [{ name: 'Bedroom 3 or study', w: 35, dims: '3.5 × 3.0 m' }, { name: 'Shower room', w: 25, dims: '2.6 × 2.0 m' }, { name: 'Utility and plant', w: 40, dims: '3.8 × 2.2 m' }] },
      ] },
      { name: 'First floor', rows: [
        { h: 42, rooms: [{ name: 'Bedroom 1', w: 55, dims: '5.6 × 4.2 m' }, { name: 'Bedroom 2', w: 45, dims: '4.4 × 3.8 m' }] },
        { h: 28, rooms: [{ name: 'Bathroom', w: 40, dims: '3.2 × 2.6 m' }, { name: 'Gallery landing', w: 60, dims: 'Open to living room below', open: true }] },
      ] },
    ],
  },
  {
    id: 'chorlton-works',
    ref: 'LT-039',
    name: 'Studio 14, Chorlton Works',
    area: 'Chorlton',
    place: 'Chorlton, Manchester M21',
    price: 235000,
    status: 'Under offer',
    beds: 1, baths: 1, sqft: 610, sqm: 57,
    type: 'Warehouse apartment',
    drawing: 'works',
    built: '1932, converted 2016',
    author: 'A 1930s printing works, converted by Field & Mason',
    tenure: 'Leasehold, 116 years remaining',
    council: 'A', epc: 'B',
    charges: 'Service charge £1,420 a year · Ground rent: none',
    summary: 'A one-bedroom apartment in a 1930s printing works, with a 3.4-metre ceiling and the original steel Crittall windows.',
    description: [
      'Studio 14 is on the first floor of a 1930s printing works on a quiet street off Beech Road. The ceiling is 3.4 metres high and the original steel windows run almost floor to ceiling.',
      'It’s one bedroom and one bathroom, laid out simply, with good storage in the hall.',
    ],
    tellAFriend: {
      good: ['3.4-metre ceilings make 57 square metres feel bigger than it is.', 'Five minutes’ walk to Beech Road.', 'Low running costs: EPC B.'],
      bad: ['It faces north. Bright, but no direct sun.', 'Service charge is £1,420 a year.', 'One allocated bike space; no car parking.'],
    },
    nearby: [
      { icon: 'walk', label: 'Beech Road', time: '5 min walk' },
      { icon: 'train', label: 'Chorlton Metrolink', time: '9 min walk' },
      { icon: 'tree', label: 'Chorlton Water Park', time: '20 min walk' },
    ],
    floors: [
      { name: 'First floor', rows: [
        { h: 42, rooms: [{ name: 'Living and kitchen', w: 60, dims: '6.1 × 4.8 m' }, { name: 'Bedroom', w: 40, dims: '3.9 × 3.6 m' }] },
        { h: 24, rooms: [{ name: 'Bathroom', w: 32, dims: '2.4 × 2.1 m' }, { name: 'Hall and storage', w: 68, dims: '5.2 × 1.4 m' }] },
      ] },
    ],
  },
  {
    id: 'brick-court',
    ref: 'LT-037',
    name: '4 Brick Court',
    area: 'Hulme',
    place: 'Hulme, Manchester M15',
    price: 340000,
    status: 'Sold STC',
    beds: 3, baths: 2, sqft: 1210, sqm: 112,
    type: '1970s townhouse',
    drawing: 'split',
    built: '1972',
    author: 'Part of a car-free courtyard scheme by the city architect’s department',
    tenure: 'Freehold',
    council: 'B', epc: 'C',
    charges: 'Courtyard maintenance £240 a year',
    summary: 'A split-level 1972 townhouse on a car-free courtyard, with half-landings, a workshop and a roof terrace.',
    description: [
      'Brick Court is a terrace of six split-level houses around a planted, car-free courtyard. Number 4 is in the middle, with rooms arranged on half-levels around a central stair.',
      'There’s a workshop at street level, the living spaces in the middle and a small roof terrace at the top.',
    ],
    tellAFriend: {
      good: ['The courtyard is genuinely car-free, and children play out.', 'A roof terrace with a view of the city.', 'Twelve minutes’ walk to the university.'],
      bad: ['Lots of stairs: five half-flights from bottom to top.', 'The windows were replaced in uPVC in the 2000s.', 'Parking is in a shared bay 60 metres away.'],
    },
    nearby: [
      { icon: 'walk', label: 'Hulme Park', time: '4 min walk' },
      { icon: 'train', label: 'Deansgate-Castlefield', time: '15 min walk' },
      { icon: 'bike', label: 'Oxford Road cycle lane', time: '3 min ride' },
    ],
    floors: [
      { name: 'Lower levels', rows: [
        { h: 36, rooms: [{ name: 'Workshop', w: 50, dims: '4.6 × 3.4 m' }, { name: 'Utility and WC', w: 50, dims: '3.0 × 2.2 m' }] },
        { h: 40, rooms: [{ name: 'Living room', w: 56, dims: '5.4 × 4.4 m' }, { name: 'Kitchen', w: 44, dims: '4.0 × 3.2 m' }] },
      ] },
      { name: 'Upper levels', rows: [
        { h: 38, rooms: [{ name: 'Bedroom 1', w: 55, dims: '4.4 × 3.6 m' }, { name: 'Bedroom 2', w: 45, dims: '3.6 × 3.2 m' }] },
        { h: 32, rooms: [{ name: 'Bedroom 3', w: 34, dims: '2.9 × 2.6 m' }, { name: 'Bathroom', w: 30, dims: '2.6 × 2.2 m' }, { name: 'Roof terrace', w: 36, dims: '3.8 × 3.0 m', open: true }] },
      ] },
    ],
  },
];

export const gbp = (n) => `£${n.toLocaleString('en-GB')}`;
