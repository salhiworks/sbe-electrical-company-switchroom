// The demo: a complete fictional Ampersand Electrical, run entirely in the
// browser by the engine's Demo Engine (`npm run dev:demo`, `npm run
// build:demo`). It makes no Supabase or Resend request and is never indexed.
// Everything here is invented: the business, its contact details (a reserved
// .example domain and an Ofcom drama-range Leeds number), its prices and the
// requests. It holds no registration, scheme membership, certification or
// guarantee — a real business adds its own (CUSTOMIZE.md). The projects are
// EXAMPLES of how the website presents work, illustrated with real stock
// photographs (Pexels, PHOTOS.md): they describe only what each photograph
// shows — no client, place, date, before-state or outcome is claimed.
import type { DemoOptions } from '@profitstudio/service-business-engine/demo';
import { niche, URGENT_NOTICE } from './niche';
import { PHOTOS, type PhotoId } from './photos.generated';

const base = typeof import.meta.env === 'object' && import.meta.env.BASE_URL ? import.meta.env.BASE_URL : '/';
/** A bundled photo at its largest processed width (the website itself picks the right size). */
const photo = (id: PhotoId, extra: { role?: 'before' | 'after' | 'detail'; pairKey?: number } = {}) => ({
  src: `${base}photos/${id}-${Math.max(...PHOTOS[id].widths)}.webp`,
  alt: PHOTOS[id].alt,
  width: PHOTOS[id].width,
  height: PHOTOS[id].height,
  role: 'detail' as const,
  ...extra,
});

export const demo: DemoOptions = {
  niche,
  storageKey: 'ampersand-electrical-demo',
  // The demo business's own words (the schema's defaults name no business or town).
  content: {
    'home.eyebrow': 'Electrical services · Leeds',
    'home.intro': 'Rewiring, consumer units, lighting, new circuits, EV chargers, inspections and fault finding across Leeds — surveyed before we quote, tested before we leave.',
    'about.intro': 'Ampersand wires, tests and repairs homes and small workplaces across north Leeds, and tells you what it found in words you do not need a manual for.',
    'areas.intro': 'Most of our work is in north and west Leeds. If your street is not listed, ask anyway — we will tell you straight away whether we can help.',
    'safety.intro': 'Requests are read when we are next at a desk, not the moment they are sent. If something is dangerous now, do not wait for a reply: in Great Britain, call 105 for damaged electricity network equipment and 999 if anyone is hurt or in danger.',
    'footer.note': 'Electrical installation, testing and repairs in Leeds.',
    'seo.description': 'Ampersand Electrical works across Leeds: rewiring, consumer unit upgrades, lighting, new sockets and circuits, EV chargers, inspection and testing, and fault finding.',
  },
  business: {
    name: 'Ampersand Electrical',
    locale: 'en-GB',
    timezone: 'Europe/London',
    currency: 'GBP',
    units: 'metric',
    countryCode: 'GB',
    email: 'office@ampersand-electrical.example',
    phone: '0113 496 0582',
    urgentNotice: URGENT_NOTICE,
  },
  prices: {
    rewiring: { startingPriceMinor: null },
    'consumer-unit-upgrades': { startingPriceMinor: 65000 },
    lighting: { startingPriceMinor: null },
    'sockets-and-circuits': { startingPriceMinor: 12000 },
    'ev-charger-installation': { startingPriceMinor: 95000 },
    'inspection-and-testing': { startingPriceMinor: 18000 },
    'fault-finding': { startingPriceMinor: null },
  },
  areas: [
    { name: 'Headingley', postcodePrefixes: ['LS6'] },
    { name: 'Meanwood', postcodePrefixes: ['LS6'] },
    { name: 'Chapel Allerton', postcodePrefixes: ['LS7'] },
    { name: 'Roundhay', postcodePrefixes: ['LS8'] },
    { name: 'Kirkstall', postcodePrefixes: ['LS5'] },
    { name: 'Horsforth', postcodePrefixes: ['LS18'] },
    { name: 'Armley', postcodePrefixes: ['LS12'] },
  ],
  projects: [
    {
      slug: 'warm-led-strips-in-a-kitchen',
      title: 'Warm LED strips in a kitchen',
      summary: 'Example of lighting in layers: LED strips under shelves and cupboards, with pendants over the table.',
      story:
        'An example of how a lighting job is presented here, illustrated with a stock photograph (credited in the starter). It describes what the photograph shows.\n\nThe kitchen is lit in layers: warm LED strips run under the shelves and the wall cupboards and along the base of the island seating, a slim linear light sits in the ceiling, and pendants hang over the dining table beyond.',
      services: ['lighting'],
      featured: true,
      images: [photo('kitchen-strip')],
    },
    {
      slug: 'a-car-on-charge',
      title: 'A car on charge',
      summary: 'Example of an EV charging job: a car plugged in, its cable running from the charging port.',
      story:
        'An example illustrated with a stock photograph. A home charge point starts with the supply behind it: the incoming supply, the consumer unit, the earthing arrangement and the cable route are surveyed before anything is fitted.\n\nThe photograph shows a white electric car plugged in to charge, its yellow cable running from the charging port.',
      services: ['ev-charger-installation'],
      featured: true,
      images: [photo('ev-charging')],
    },
    {
      slug: 'sockets-and-usb-on-a-grey-wall',
      title: 'Sockets and USB on a grey wall',
      summary: 'Example of new sockets: a row of socket, switch and USB modules before their front plates go on.',
      story:
        'An example illustrated with two stock photographs of the same wall. New sockets are wired, connected and tested before the front plates are fitted.\n\nThe photographs show a row of socket, switch and USB modules on a dark grey wall, wires coming from an open back box, and the wires being prepared with pliers.',
      services: ['sockets-and-circuits'],
      featured: true,
      images: [photo('socket-wiring'), photo('socket-hands')],
    },
    {
      slug: 'back-boxes-in-fresh-plaster',
      title: 'Back boxes in fresh plaster',
      summary: 'Example of first-fix work: four back boxes set into a newly plastered wall, cables fed in.',
      story:
        'An example illustrated with a stock photograph. In “first fix” the cables and back boxes go in before the walls are finished; sockets and switches follow at “second fix”, once the decorating allows.\n\nThe photograph shows four green back boxes in a row in fresh plaster, with grey cables fed into the outer two.',
      services: ['sockets-and-circuits', 'rewiring'],
      images: [photo('backboxes-green')],
    },
    {
      slug: 'two-pendants-in-a-white-room',
      title: 'Two pendants in a white room',
      summary: 'Example of a simple lighting change: two pendants with filament bulbs on long flex.',
      story:
        'An example illustrated with a stock photograph. Pendants are hung at heights chosen for the room and the furniture beneath them, on switching and dimming agreed beforehand.\n\nThe photograph shows two pendant lights with filament bulbs hanging at different heights in a plain white room.',
      services: ['lighting'],
      images: [photo('white-pendants')],
    },
  ],
  leads: [
    { name: 'Ada Fenwick', service: 'consumer-unit-upgrades', ageHours: 3, status: 'new', area: 'Headingley', seen: false, note: 'An old fuse box with fuse wire; wants it replaced.' },
    { name: 'Tomasz Brightwell', service: 'ev-charger-installation', ageHours: 30, status: 'contacted', area: 'Horsforth' },
    { name: 'Priya Okafor', service: 'inspection-and-testing', ageHours: 72, status: 'quote_sent', estimatedValueMinor: 22000, area: 'Chapel Allerton' },
    { name: 'Kirkstall Print Studio', service: 'lighting', ageHours: 160, status: 'won', estimatedValueMinor: 310000, area: 'Kirkstall' },
  ],
  owner: { email: 'owner@ampersand-electrical.example', password: 'ampersand-demo' },
};

export default demo;
