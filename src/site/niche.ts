// Ampersand's services and the questions the request form asks for each.
// `service-business-engine setup` installs them in a new Supabase project;
// after that the owner changes them in the dashboard (Services, Request form)
// and this file is only used for the development preview and the demo.
// Option ids and question keys are permanent: change a label freely, never
// reuse an id for a different meaning.
//
// What an electrician needs before replying (DESIGN.md, "The business"): the
// job, the property and roughly how old it is, the rooms or circuits
// involved, what is there now (the fuse box or consumer unit), and access and
// timing. What the form never asks: when the home is empty, alarm or key-safe
// codes, bank details. A request form is not an emergency line: the one
// "danger now" question shows the safety notice (urgentNotice) at once.
import { defineServiceNiche } from '@profitstudio/service-business-engine';

const options = (...pairs: Array<[string, string]>) => pairs.map(([id, label]) => ({ id, label }));

/** Shown the moment a visitor says something is dangerous now — never a response-time promise. */
export const URGENT_NOTICE =
  'This form is not for danger. Keep away from anything damaged, hot or sparking, and do not touch anyone still in contact with electricity. If it is safe, switch off at the main switch. Damaged cables or equipment outside: call 105 (Great Britain). Anyone hurt or in danger: call 999.';

export const niche = defineServiceNiche({
  id: 'electrical',
  label: 'Electrical Services Company',
  contact: { mode: 'email_or_phone', preferred: ['email', 'phone', 'text'] },
  location: { area: 'required', postcode: 'optional', address: 'hidden' },
  description: 'optional',
  urgentNotice: URGENT_NOTICE,
  questions: {
    // ---- The property (the form's "The property" step) ----
    property_type: {
      kind: 'select',
      label: 'What kind of property is it?',
      required: true,
      options: options(['house', 'A house'], ['flat', 'A flat or apartment'], ['bungalow', 'A bungalow'], ['shop-office', 'A small shop, studio or office'], ['other', 'Something else']),
    },
    property_age: {
      kind: 'select',
      label: 'Roughly how old is it?',
      help: 'A guess is fine — it tells us what the wiring is likely to be.',
      options: options(['pre-1950', 'Built before about 1950'], ['1950-1980', 'About 1950 to 1980'], ['1980-2000', 'About 1980 to 2000'], ['post-2000', 'Built after 2000'], ['unsure', 'Not sure']),
    },
    bedrooms: { kind: 'number', label: 'How many bedrooms?', help: 'Zero for a studio or a workplace.', unit: 'count', integer: true, min: 0, max: 12 },
    current_board: {
      kind: 'select',
      label: 'What is in the fuse box or consumer unit now?',
      help: 'Look, but please don’t open it or take the cover off.',
      options: options(
        ['rewirable', 'An old fuse box with fuse wire or cartridge fuses'],
        ['breakers-no-rcd', 'Switches (circuit breakers), but no “Test” button'],
        ['rcd', 'Switches and at least one “T” or “Test” button'],
        ['unsure', 'I don’t know'],
      ),
    },
    board_location: {
      kind: 'select',
      label: 'Where is it?',
      options: options(['inside', 'Inside: a hall, cupboard or under the stairs'], ['garage', 'In a garage or outbuilding'], ['outside', 'In an outside meter box'], ['unsure', 'Not sure']),
    },
    floor_coverings: {
      kind: 'select',
      label: 'What are the floors like upstairs?',
      help: 'Cables usually run under floorboards: it changes how much is lifted.',
      options: options(['boards', 'Floorboards under carpet or vinyl'], ['exposed', 'Exposed or finished wooden floors'], ['solid', 'Solid floors (concrete)'], ['single-storey', 'There is no upstairs'], ['unsure', 'Not sure']),
    },
    ceiling_access: {
      kind: 'select',
      label: 'What is above the ceilings where the lights go?',
      options: options(['loft', 'A loft we can get into'], ['floor', 'Another floor'], ['flat-roof', 'A flat roof'], ['unsure', 'Not sure']),
    },

    // ---- The job ----
    rewire_scope: {
      kind: 'select',
      label: 'How much needs rewiring?',
      required: true,
      options: options(['whole', 'The whole property'], ['part', 'Part of it — a floor, an extension or some rooms'], ['advice', 'I’d like advice on whether it needs it']),
    },
    redecorating: { kind: 'yesNo', label: 'Are you planning to redecorate afterwards?', help: 'A rewire leaves small channels in plaster to make good.' },
    cu_reason: {
      kind: 'select',
      label: 'Why are you thinking of replacing it?',
      required: true,
      options: options(
        ['old', 'It is old (fuse wire, or no “Test” button)'],
        ['report', 'An inspection report recommended it'],
        ['tripping', 'It keeps tripping'],
        ['adding', 'I’m adding circuits — a charger, a kitchen, an extension'],
        ['other', 'Another reason'],
      ),
    },
    lighting_rooms: {
      kind: 'multiSelect',
      label: 'Which rooms or spaces?',
      required: true,
      options: options(['kitchen', 'Kitchen'], ['living', 'Living or dining room'], ['bedrooms', 'Bedrooms'], ['bathroom', 'Bathroom'], ['hall-stairs', 'Hall and stairs'], ['outside', 'Outside or garden']),
    },
    lighting_type: {
      kind: 'multiSelect',
      label: 'What kind of lighting?',
      options: options(['downlights', 'Downlights'], ['pendants', 'Pendants'], ['wall-lights', 'Wall lights'], ['strip', 'Under-cupboard or LED strip'], ['controls', 'Dimmers, scenes or smart controls'], ['outdoor', 'Outdoor or garden lights']),
    },
    design_help: { kind: 'yesNo', label: 'Would you like help planning the lighting?' },
    circuit_for: {
      kind: 'multiSelect',
      label: 'What are the new sockets or circuits for?',
      required: true,
      options: options(
        ['rooms', 'More sockets in rooms'],
        ['kitchen', 'Kitchen appliances — an oven, hob or island'],
        ['shower', 'An electric shower'],
        ['outside', 'An outside socket'],
        ['outbuilding', 'A garden office, shed or garage'],
        ['other', 'Something else'],
      ),
    },
    points_count: { kind: 'number', label: 'Roughly how many new sockets or points?', help: 'A rough count is fine.', unit: 'count', integer: true, min: 1, max: 60 },
    ev_parking: {
      kind: 'select',
      label: 'Where would the car charge?',
      required: true,
      options: options(['driveway', 'On a driveway'], ['garage', 'In a garage'], ['carport', 'Under a carport'], ['shared', 'In a shared or allocated space'], ['street', 'On the street — there is no off-street parking']),
    },
    ev_distance: {
      kind: 'select',
      label: 'How far is that from the consumer unit?',
      help: 'As the cable would run, roughly.',
      options: options(['under-5', 'Less than about 5 metres'], ['5-15', 'About 5 to 15 metres'], ['over-15', 'More than about 15 metres'], ['unsure', 'Not sure']),
    },
    ev_charger: {
      kind: 'select',
      label: 'Have you chosen a charger?',
      options: options(['have-one', 'I have one already'], ['chosen', 'I know which one I want'], ['advice', 'I’d like advice']),
    },
    eicr_reason: {
      kind: 'select',
      label: 'Why do you need the inspection?',
      required: true,
      options: options(
        ['landlord', 'I let the property'],
        ['moving', 'I’m buying or selling'],
        ['periodic', 'It is a while since the last one'],
        ['asked', 'An insurer, agent or lender asked for one'],
        ['concern', 'Something seems wrong'],
      ),
    },
    last_inspected: {
      kind: 'select',
      label: 'When was it last inspected?',
      options: options(['recent', 'In the last five years'], ['older', 'More than five years ago'], ['never', 'Never, or I don’t know']),
    },
    danger_now: {
      kind: 'yesNo',
      label: 'Is there a burning smell, scorching, sparking or a damaged cable — or has anyone had a shock?',
      required: true,
      urgentWhen: 'yes',
    },
    fault_symptoms: {
      kind: 'multiSelect',
      label: 'What is happening?',
      required: true,
      options: options(
        ['tripping', 'A switch in the consumer unit keeps tripping'],
        ['no-power', 'A circuit or room has no power'],
        ['flicker', 'Lights flicker or dim'],
        ['not-working', 'A socket, switch or light doesn’t work'],
        ['other', 'Something else'],
      ),
    },
    fault_when: {
      kind: 'select',
      label: 'When does it happen?',
      options: options(['always', 'All the time'], ['sometimes', 'Now and then'], ['appliance', 'When a particular appliance is on'], ['wet', 'In wet weather'], ['unsure', 'Not sure']),
    },

    // ---- Access and timing (the form's "Where and when" step) ----
    work_timing: {
      kind: 'select',
      label: 'When would suit you?',
      help: 'A preference to plan around — not a booking.',
      options: options(['soon', 'In the next few weeks'], ['later', 'In one to three months'], ['with-building', 'Alongside other building work'], ['flexible', 'I’m flexible']),
    },
  },
  services: [
    {
      slug: 'rewiring',
      name: 'Rewiring',
      summary: 'Whole and partial rewires, planned room by room and certified when they are finished.',
      description:
        'Old wiring is replaced with new cables, sockets, switches and circuits, usually with a new consumer unit. We plan the cable routes with you first — where sockets and lights should go now, not where they were — and keep the disruption to the rooms we are working in.\n\nBecause a rewire is building work, the quotation says how plaster will be left and which certificate you receive at the end.\n\n- A survey of the existing installation\n- New circuits, sockets, switches and lighting points\n- A new consumer unit where needed\n- Testing and the certificate for the work',
      priceNote: 'Quoted after a survey',
      questions: ['rewire_scope', 'property_type', 'property_age', 'bedrooms', 'current_board', 'floor_coverings', 'redecorating', 'work_timing'],
    },
    {
      slug: 'consumer-unit-upgrades',
      name: 'Consumer unit upgrades',
      summary: 'Old fuse boxes replaced with a modern consumer unit, after the circuits are tested.',
      description:
        'A new consumer unit is only as good as the circuits behind it, so the existing wiring is tested before the change. If something needs putting right first, you hear about it before any work is agreed.\n\nReplacing a consumer unit is work that has to be notified and certified; the quotation says how that is done for your home.\n\n- Testing of the existing circuits\n- A new consumer unit with the protection the circuits need\n- Labelled circuits and a clear chart\n- Testing and the certificate for the work',
      priceNote: 'Quoted after testing',
      questions: ['cu_reason', 'current_board', 'board_location', 'property_type', 'property_age', 'work_timing'],
    },
    {
      slug: 'lighting',
      name: 'Lighting design and installation',
      summary: 'Downlights, pendants, wall lights and controls, planned for how each room is used.',
      description:
        'Good lighting is planned in layers: light to work by, light to relax in, and light that picks out what you want to see. We start with how a room is used, mark positions and switching with you, then install and set up dimmers and controls.\n\n- A lighting plan, room by room\n- Downlights, pendants, wall and picture lights\n- Under-cupboard and LED strip lighting\n- Dimmers, scenes and outdoor lighting',
      priceNote: 'Quoted after a visit',
      questions: ['lighting_rooms', 'lighting_type', 'design_help', 'property_type', 'ceiling_access', 'work_timing'],
    },
    {
      slug: 'sockets-and-circuits',
      name: 'Extra sockets and circuits',
      summary: 'More sockets where you need them, and new circuits for kitchens, showers and outbuildings.',
      description:
        'Whether it is two more sockets by the desk or a new circuit for an oven, a shower or a garden office, the first question is what the existing installation can take. We check that, then quote for the work and the certificate it needs.\n\n- Extra sockets and USB sockets\n- New circuits for cookers, hobs and showers\n- Outside sockets\n- Supplies to garages, sheds and garden rooms',
      priceNote: 'Quoted per job',
      questions: ['circuit_for', 'points_count', 'property_type', 'current_board', 'work_timing'],
    },
    {
      slug: 'ev-charger-installation',
      name: 'EV charger installation',
      summary: 'Home charge points fitted where you park, after a check of the supply and the earthing.',
      description:
        'Before a charger goes on the wall we look at what feeds it: the supply to the house, the consumer unit, the earthing arrangement and the route the cable will take. The network operator may also need to be told about a new charger; the quotation says what applies.\n\n- A survey of the supply, consumer unit and cable route\n- Supply and fitting of a charger, or fitting one you have\n- A dedicated circuit with the right protection\n- Testing, set-up and the certificate for the work',
      priceNote: 'Quoted after a survey',
      questions: ['ev_parking', 'ev_distance', 'ev_charger', 'property_type', 'current_board', 'work_timing'],
    },
    {
      slug: 'inspection-and-testing',
      name: 'Inspection and testing',
      summary: 'Electrical installation condition reports for homeowners, landlords, buyers and sellers.',
      description:
        'An inspection looks at the condition of the whole installation — the consumer unit, the circuits, sockets, switches and fittings — and tests it. You receive a written report that lists what was found, how urgent each item is, and what we would recommend.\n\nA report records the condition on the day; any work it recommends is quoted separately and is yours to decide on.\n\n- A visual inspection of the installation\n- Testing of the circuits\n- A written condition report\n- Plain explanations of every observation',
      priceNote: 'Quoted by the size of the property',
      questions: ['eicr_reason', 'last_inspected', 'property_type', 'property_age', 'bedrooms', 'work_timing'],
    },
    {
      slug: 'fault-finding',
      name: 'Fault finding',
      summary: 'Tripping switches, dead circuits and flickering lights, traced and explained.',
      description:
        'Most faults are found by testing one circuit at a time until the cause is clear. We explain what we found and what it would take to put it right, before any repair goes ahead.\n\nIf something is burning, sparking or damaged now, this is not the way to reach anyone quickly: keep away from it and call for help (the request form says how).\n\n- Tripping RCDs and circuit breakers\n- Circuits, sockets or lights that have stopped working\n- Flickering and intermittent faults\n- Repairs once the cause is known',
      priceNote: 'Quoted after we have talked it through',
      questions: ['danger_now', 'fault_symptoms', 'fault_when', 'property_type', 'property_age', 'current_board'],
    },
  ],
});

export default niche;
