// The words, photos and choices the owner edits in the dashboard
// (/admin/ → Website). Every field has a default, so the website is complete
// before anything is edited — and every default is true of any electrical
// contractor: no business name, no town, no registration, no claim (the
// demo's Ampersand-and-Leeds words are in demo.ts). Registrations, scheme
// memberships and certificates are the owner's own facts: they add them here
// (Paperwork, Footer) — CUSTOMIZE.md says how. Bounded on purpose: the owner
// changes content, never the layout. Field ids are permanent.
import { defineSiteContent } from '@profitstudio/service-business-engine';
import { ACCENTS, DEFAULT_ACCENT } from './palette';

export const siteContent = defineSiteContent({
  sections: [
    {
      id: 'brand',
      label: 'Brand',
      description: 'Your logo and the accent colour of buttons, links and the board. The business name, phone and email are in Settings.',
      fields: [
        { id: 'brand.logo', type: 'image', label: 'Logo', default: null, aspect: 'wide, transparent background', help: 'Optional. A wide PNG or WebP on a transparent background, at least 400 px wide. Without one, the business name is set as the wordmark.' },
        { id: 'brand.accent', type: 'color', label: 'Accent colour', default: DEFAULT_ACCENT, options: [...ACCENTS], help: 'Buttons, links and the switched-on circuit. Every choice keeps text readable.' },
        { id: 'brand.descriptor', type: 'text', label: 'What you do, in a few words', default: 'Electrical services', maxLength: 40, required: true, help: 'Shown beside your name in the header.' },
      ],
    },
    {
      id: 'home',
      label: 'Home page — top',
      fields: [
        { id: 'home.eyebrow', type: 'text', label: 'Line above the headline', default: 'Electrical services', maxLength: 60, help: 'For example your trade and your town.' },
        { id: 'home.headline', type: 'text', label: 'Headline', default: 'Wired properly. *Explained plainly.*', maxLength: 70, required: true, help: 'Put a word or two between *asterisks* to light them in amber.' },
        { id: 'home.intro', type: 'longText', label: 'Introduction', default: 'Rewiring, consumer units, lighting, new circuits, EV chargers, inspections and fault finding — surveyed before we quote, tested before we leave.', maxLength: 300 },
        { id: 'home.heroImage', type: 'image', label: 'Main photo', default: null, aspect: '4:5', help: 'Upright, at least 1200 px wide: your own work. Without one, the bundled demonstration photograph is shown.' },
        { id: 'home.primaryCta', type: 'text', label: 'Main button', default: 'Request a quote', maxLength: 30, required: true, help: 'Opens the request form.' },
        { id: 'home.secondaryLabel', type: 'text', label: 'Second link', default: 'See the board', maxLength: 30 },
        { id: 'home.secondaryLink', type: 'link', label: 'Second link goes to', default: '#the-board', allow: ['path', 'anchor'] },
      ],
    },
    {
      id: 'safety',
      label: 'Safety notice',
      description: 'The “not an emergency line” notice on the home page, the contact page and the request form. Check the numbers for your country before you publish.',
      fields: [
        { id: 'safety.title', type: 'text', label: 'Title', default: 'A request form is not an emergency line.', maxLength: 80, required: true },
        { id: 'safety.intro', type: 'longText', label: 'Introduction', default: 'Requests are read when we are next at a desk, not the moment they are sent. If something is dangerous now, do not wait for a reply.', maxLength: 300 },
        {
          id: 'safety.items',
          type: 'list',
          label: 'What to do',
          itemLabel: 'Situation',
          maxItems: 3,
          fields: [
            { id: 'title', type: 'text', label: 'Situation', default: '', maxLength: 60, required: true },
            { id: 'body', type: 'longText', label: 'What to do', default: '', maxLength: 300 },
          ],
          default: [
            { title: 'Burning smell, scorching or sparking', body: 'Keep away from it. If it is safe to reach, switch off at the main switch. If there is smoke or fire, get out and call the fire service.' },
            { title: 'Damaged cables, poles or equipment outside', body: 'Stay well back and treat them as live. Call your electricity network operator’s emergency number, or the emergency services if anyone is at risk.' },
            { title: 'Someone has had a shock', body: 'Do not touch them while they may still be in contact with electricity. Switch off if you can do so safely, and call the emergency services.' },
          ],
        },
      ],
    },
    {
      id: 'board',
      label: 'The board (services on the home page)',
      description: 'The consumer unit on the home page: one switch per service, in the order of Services. Switching one on shows what it includes. The services themselves are edited under Services.',
      fields: [
        { id: 'board.title', type: 'text', label: 'Title', default: 'One board, every kind of job.', maxLength: 60 },
        { id: 'board.intro', type: 'longText', label: 'Introduction', default: 'Switch on a circuit to see what the work includes and how it is quoted.', maxLength: 200 },
      ],
    },
    {
      id: 'scope',
      label: 'What we need to quote',
      description: 'The “job card” on the home page: what an electrician needs to know before replying. The request form asks these things.',
      fields: [
        { id: 'scope.title', type: 'text', label: 'Title', default: 'What we need to know to quote.', maxLength: 60 },
        { id: 'scope.intro', type: 'longText', label: 'Introduction', default: 'An electrical quote depends on things you can tell us in a few minutes. The request form asks for them — and nothing about when your home is empty, alarm codes or bank details.', maxLength: 300 },
        {
          id: 'scope.items',
          type: 'list',
          label: 'Lines on the job card',
          itemLabel: 'Line',
          maxItems: 6,
          fields: [
            { id: 'label', type: 'text', label: 'Label', default: '', maxLength: 30, required: true },
            { id: 'body', type: 'longText', label: 'Why it matters', default: '', maxLength: 200 },
          ],
          default: [
            { label: 'The job', body: 'A rewire, a new circuit, a charger, a report — each is surveyed and priced differently.' },
            { label: 'The property and its age', body: 'A rough build date says a lot about the wiring behind the walls.' },
            { label: 'Rooms and circuits', body: 'How many rooms, sockets or lights, and which circuits they are on.' },
            { label: 'What is there now', body: 'An old fuse box, an older consumer unit or a modern one with RCDs changes the plan.' },
            { label: 'Access and timing', body: 'Floors, lofts, ceilings and when the work would suit you — a preference, not a booking.' },
          ],
        },
      ],
    },
    {
      id: 'homeSections',
      label: 'Home page — sections',
      fields: [
        { id: 'home.workTitle', type: 'text', label: 'Projects: title', default: 'Recent work', maxLength: 60 },
        { id: 'home.workIntro', type: 'longText', label: 'Projects: introduction', default: 'Lighting, sockets, circuits and charge points.', maxLength: 300 },
        { id: 'paperwork.title', type: 'text', label: 'Paperwork: title', default: 'Certificates, in plain words.', maxLength: 60 },
        {
          id: 'paperwork.body',
          type: 'longText',
          label: 'Paperwork: text',
          default:
            'Electrical work is tested when it is finished, and most jobs come with a certificate that records what was done and the results. Some work — a new consumer unit, a new circuit, work in a bathroom — must also be notified under the building regulations where you live.\n\nYour quotation says which certificate your job needs and how any notification is made, so nothing about the paperwork is a surprise.',
          maxLength: 900,
          help: 'Add your own registration or scheme membership here once you have it — never one you do not hold.',
        },
        { id: 'process.title', type: 'text', label: 'How a quote works: title', default: 'How a quote works', maxLength: 60 },
        {
          id: 'process.steps',
          type: 'list',
          label: 'How a quote works: steps',
          itemLabel: 'Step',
          maxItems: 5,
          fields: [
            { id: 'title', type: 'text', label: 'Step', default: '', maxLength: 60, required: true },
            { id: 'body', type: 'longText', label: 'Explanation', default: '', maxLength: 300 },
          ],
          default: [
            { title: 'You describe the job', body: 'The request form takes a few minutes: the work, the property, what is there now and how to reach you. It commits you to nothing.' },
            { title: 'We ask or we visit', body: 'We reply the way you asked — with a question or two, a request for a photo of the consumer unit, or to arrange a survey.' },
            { title: 'You receive a written quotation', body: 'The scope, the circuits, the certificate the work needs and the price, to read in your own time.' },
            { title: 'You decide', body: 'Work is booked only when you accept the quotation. Until then nothing is agreed and nothing is owed.' },
          ],
        },
        { id: 'home.closingTitle', type: 'text', label: 'Closing: title', default: 'Tell us what needs doing.', maxLength: 60 },
        { id: 'home.closingBody', type: 'longText', label: 'Closing: text', default: 'A request is not a booking. It starts the conversation, and you decide once you have the quotation.', maxLength: 300 },
      ],
    },
    {
      id: 'about',
      label: 'About page',
      fields: [
        { id: 'about.title', type: 'text', label: 'Title', default: 'Electricians who explain the work.', maxLength: 80, required: true },
        { id: 'about.intro', type: 'longText', label: 'Introduction', default: 'We wire, test and repair homes and small workplaces, and we tell you what we found in words you do not need a manual for.', maxLength: 400 },
        { id: 'about.body', type: 'longText', label: 'Text', default: 'Most electrical work is hidden once it is finished, so we show it to you before it is: the cable routes, the circuits, the consumer unit and the test results.\n\nWe would rather quote after a proper look than guess. A quotation from us says what we will do, what we found on the way, and which certificate you will get at the end.', maxLength: 2000 },
        { id: 'about.image', type: 'image', label: 'Photo', default: null, aspect: '4:5', help: 'Without one, the bundled demonstration photograph is shown.' },
        {
          id: 'about.principles',
          type: 'list',
          label: 'How we work',
          itemLabel: 'Principle',
          maxItems: 4,
          fields: [
            { id: 'title', type: 'text', label: 'Title', default: '', maxLength: 50, required: true },
            { id: 'body', type: 'longText', label: 'Text', default: '', maxLength: 300 },
          ],
          default: [
            { title: 'Survey before we quote', body: 'The price follows what is actually in the walls, not a guess made over the phone.' },
            { title: 'Test before we leave', body: 'Every job is tested when it is finished, and the results are written down for you.' },
            { title: 'Leave it tidy', body: 'Floors covered, dust kept down, and the circuit chart in the consumer unit left clear and up to date.' },
          ],
        },
      ],
    },
    {
      id: 'areas',
      label: 'Service areas page',
      description: 'The list of areas itself is in Settings → Service areas.',
      fields: [
        { id: 'areas.title', type: 'text', label: 'Title', default: 'Where we work', maxLength: 60, required: true },
        { id: 'areas.intro', type: 'longText', label: 'Introduction', default: 'If your street is not listed, ask anyway — we will tell you straight away whether we can help.', maxLength: 400 },
        { id: 'areas.image', type: 'image', label: 'Photo', default: null, aspect: '16:9', help: 'Without one, the bundled demonstration photograph is shown.' },
      ],
    },
    {
      id: 'contact',
      label: 'Contact page',
      description: 'Your phone number, email and address are in Settings → Business details.',
      fields: [
        { id: 'contact.intro', type: 'longText', label: 'Introduction', default: 'The quickest way to a quotation is the request form. For anything else, call or email.', maxLength: 300 },
        { id: 'contact.hours', type: 'text', label: 'When you answer', default: '', maxLength: 80, help: 'Optional, e.g. “Monday to Friday, 8 am to 5 pm”. Leave empty to hide it. Never promise hours you do not keep.' },
      ],
    },
    {
      id: 'faq',
      label: 'Questions and answers',
      fields: [
        { id: 'faq.title', type: 'text', label: 'Title', default: 'Questions', maxLength: 60 },
        {
          id: 'faq.items',
          type: 'list',
          label: 'Questions',
          itemLabel: 'Question',
          maxItems: 8,
          fields: [
            { id: 'question', type: 'text', label: 'Question', default: '', maxLength: 120, required: true },
            { id: 'answer', type: 'longText', label: 'Answer', default: '', maxLength: 600 },
          ],
          default: [
            { question: 'Is sending a request the same as booking?', answer: 'No. The form asks for a quotation. Nothing is booked until you have read the written quotation and accepted it.' },
            { question: 'Can I use the form for an emergency?', answer: 'No. Requests are read when we are next at a desk. If something is burning, sparking or damaged, keep away from it and call for help: the safety notice on this website says who to call.' },
            { question: 'Will I get a certificate?', answer: 'Finished work is tested, and most jobs come with a certificate. Your quotation names the one your job needs, and whether the work has to be notified.' },
            { question: 'Do you need to see the consumer unit before quoting?', answer: 'Often, yes — or a photo of it with the cover closed. It tells us how the circuits are protected now.' },
            { question: 'Do we need to move out for a rewire?', answer: 'Not usually. We work room by room and keep power on to the rest of the home where we can; the quotation explains how your rewire would run.' },
          ],
        },
      ],
    },
    {
      id: 'privacy',
      label: 'Privacy page',
      description: 'Check this text against how you actually handle requests before you publish.',
      fields: [
        {
          id: 'privacy.body',
          type: 'longText',
          label: 'Text',
          maxLength: 5000,
          default:
            'When you send a request through this website, we receive what you enter: your name, your email address and/or phone number, the area (and postcode, if you give it), your answers about the work and any description. We use them only to reply to you and to prepare a quotation.\n\nYour request is stored in this website’s own database, which only the owners of the business can open after signing in. It is never sold or used for advertising.\n\nThis website does not use advertising or tracking cookies, and the request form does not save what you type in your browser.\n\nWe keep requests for as long as we need them to reply, to quote and to keep basic business records, then delete them. To see, correct or delete what we hold about you, contact us using the details on the Contact page.',
        },
      ],
    },
    {
      id: 'footer',
      label: 'Footer',
      fields: [
        { id: 'footer.note', type: 'text', label: 'Short line', default: 'Electrical installation, testing and repairs.', maxLength: 80 },
        { id: 'footer.legal', type: 'text', label: 'Legal line', default: '', maxLength: 160, help: 'Optional: your company name and number, and any registration you actually hold. Leave empty to hide it.' },
        { id: 'footer.instagram', type: 'link', label: 'Instagram address', default: '', allow: ['https'], help: 'Optional: https://www.instagram.com/…' },
        { id: 'footer.ownerLink', type: 'toggle', label: 'Show “Owner sign-in” in the footer', default: true },
      ],
    },
    {
      id: 'seo',
      label: 'Search engines',
      fields: [
        { id: 'seo.description', type: 'longText', label: 'Home page description', default: 'Electrical services for homes and small workplaces: rewiring, consumer unit upgrades, lighting, new sockets and circuits, EV chargers, inspection and testing, and fault finding.', maxLength: 300, help: 'What search results show under your name: one or two plain sentences.' },
      ],
    },
  ],
});

export default siteContent;
