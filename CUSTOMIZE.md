# Making Ampersand Electrical yours

Most of the website is the owner's to change in the dashboard, without code.
A few things are code on purpose: the layout, the services' questions, the
colours the design can carry, the bundled photographs.

## In the dashboard (`/admin/`)

**Settings** — the business's name (the wordmark, page titles and footer),
phone (it appears in the footer, the contact page and the request page), email,
address, messaging link, the website's address, **Region and currency**
(prices show only once a currency is chosen), **Service areas** (name +
postcode beginnings), taking online requests on or off, the **urgent notice**
(shown when a visitor says something is burning, sparking or damaged, or that
someone has had a shock — it must send them to the network operator or the
emergency services, never promise a response time or a call-out), **Email** (the sender of request emails). The default words of
the website name no business and no town: read every section of **Website**
anyway and make it yours.

**Services** — names, summaries, descriptions, starting price and price note,
a photo per service, which services are offered, and the request form's
questions. In a description, lines that start with `- ` become the
**Included** checklist on the service page; blank lines separate paragraphs.
The services appear on **the board** on the home page in this order, as
circuits C1, C2… — their order in the dashboard is their order on the board.

**Projects** — the portfolio: title, place (a neighbourhood, never a street
address), month, services, summary, story and photos. Give two of your own
photos of the same wall, room or installation the roles **Before** and **After** with the same pair
number and the project page shows a before-and-after comparison. Only
published projects are public.

**Website** — the words and pictures of `src/site/content.ts`:

| Section | What it controls |
|---|---|
| Brand | logo (optional; otherwise the name is the wordmark), accent colour (Copper, Neutral blue, Earth green, Signal red, Graphite — every one keeps text readable; it also colours the switched-on breaker), the short descriptor beside the name |
| Home page — top | the line above the headline, the headline (words between `*asterisks*` are lit in amber), the introduction, the main photo (upright), the button and the second link |
| Safety notice | the title, introduction and up to three situations with what to do — shown on the home page, the contact page (`/contact/#safety`) and the request page. **Check the numbers for your country** (the demo's 105 and 999 are Great Britain's) |
| The board | its title and introduction (the breakers themselves are your services) |
| What we need to quote | the job card on the home page: title, introduction, up to six lines |
| Home page — sections | the projects title and introduction, **Paperwork** (certificates and notification in general terms — add your own registration here), the steps of “How a quote works”, the closing call to action |
| About page | title, introduction, text, photo, up to four principles |
| Service areas page | title, introduction, photo (the list itself is in Settings) |
| Contact page | introduction, when you answer (optional) |
| Questions and answers | up to eight, shown on Contact and on the request page |
| Privacy page | the text. **Check it against how you really handle requests before publishing** |
| Footer | short line, legal line (company number, and any registration you actually hold), Instagram, “Owner sign-in” link on or off |
| Search engines | the home page's description |

Save draft → Preview → Publish (and confirm). Published words show at once;
the pages search engines read change at the next build (README,
“Publishing”).

## Your registrations, certificates and guarantees

The starter names none, on purpose: they are facts about **your** business.
If you are registered with a competent-person scheme, a trade body or an
insurer, say so in **Website → Home page — sections → Paperwork** and in the
**Footer → Legal line**, with your registration number if the scheme asks you
to show it. Name only what you hold today; remove it the day it lapses. Do
the same for any guarantee or warranty: the default words promise none. Never
add savings figures, safety statistics or response times you cannot stand
behind.

## Selling outside the UK

The demo business is in Leeds, so the samples are British: English as
written in the UK, pounds, the London time zone, metres and postcodes. A
business elsewhere changes these in the dashboard, without code:

- **Settings → Region and currency.** *Language and region* (a code such as
  `en-US`, `en-IE`, `fr-FR`) sets how dates and amounts are written and
  the language every page declares (`<html lang>`, written into the pages at
  the next build). *Currency* — choose it before entering prices: it cannot
  change once amounts are recorded. *Time zone* — request times and the dates
  visitors may choose follow it (a new installation starts on UTC).
  *Measurements* — metric or imperial.
- **Number questions are in the business's unit.** An area question such as
  “Roughly how many new sockets or points?” is a count; an area question asks in the unit *Measurements* names (m² or sq ft); answers are
  stored as typed, never converted — so choose it before requests arrive.
- **Phone numbers.** Write the public phone (Settings → Contact methods) the
  way your customers dial it. The call link keeps only the digits and a
  leading `+`, so the international form (`+33 1 23 45 67 89`) works from
  anywhere. Visitors may type any number of 6–15 digits, with spaces,
  brackets, dots, dashes and a leading `+`.
- **Words that are code.** The form's own labels (“Postcode”, “Your name”…)
  and the page furniture are English in
  `src/quote/QuoteForm.tsx` and `src/components`; change them there for
  another language or for “ZIP code”. The form's “something dangerous right
  now?” note and the default urgent notice name **105 and 999**: change them
  (the note in `src/quote/QuoteForm.tsx`, the notice in Settings) for another
  country. Words such as “consumer unit” are British; “panel” or “breaker
  box” elsewhere. Everything the owner writes is in the dashboard.

## In the code

| To change | Edit | Then |
|---|---|---|
| The services and their questions for a **new** installation | `src/site/niche.ts` | `setup` installs them in a new project. On a running website, change them in the dashboard instead — never reuse an option id for a different meaning |
| The defaults of the dashboard's fields, or add a field | `src/site/content.ts` (+ the component that shows it) | Keep field ids: they are the stored keys |
| The accent colours the owner may choose | `src/site/palette.ts` → `ACCENTS` | Each must keep 4.5:1 with white text and as text on faceplate white (`#f5f4f0`) — check before adding one |
| The board's short circuit labels | `src/site/model.ts` → `shortName` | A service without one shows its full name; keep `tests/layout.spec.ts` green at 320 px |
| Which questions sit on “The property” and “Where and when” | `src/quote/QuoteForm.tsx` → `PROPERTY_KEYS`, `TIMING_KEYS` | Any other question of a service is asked on “The job” |
| Colours, type, spacing | `src/styles/index.css` (tokens at the top) | DESIGN.md says what each is for; re-measure the fallback fonts after a type change (`scripts/measure-fonts.mjs`) |
| The demo | `src/site/demo.ts` | Fictional data only: `.example` addresses, drama-range phone numbers |
| The address and indexing | `.env` → `SITE_URL`, `SITE_INDEXING=off` | — |

### Replacing the bundled photographs

The bundled photographs are real stock photographs under the Pexels licence
(PHOTOS.md; credits in ASSETS.md) — illustration, never your business's work.
They fill the home page, the seven service pages and the About and Areas pages
until the owner uploads photos in the dashboard — the dashboard's photos
always win. Projects never use bundled photos on a live website.

To change the bundled set itself: put your masters (at least 2000 px wide) in
a folder **outside** the repository, edit `photos.json` (one entry per photo:
id, master file, source, widths, crop, retouch, alternative text), then in
this folder:

```bash
npm install --no-save sharp@0.34.5          # once: the image tool (not part of the website)
node scripts/process-photos.mjs --masters <folder>
```

It writes AVIF and WebP at three or four widths to `public/photos/` and the
registry `src/site/photos.generated.ts`. Update PHOTOS.md and ASSETS.md with
where each photo came from and its licence. Never hotlink; never use a photo
whose licence you cannot state.

### What to leave alone

- The request form's rules (validation, request keys, retries, urgency, a
  changed form, a paused business) belong to the engine's form controller.
  Change the layout in `src/quote/QuoteForm.tsx`, never the rules.
- `src/site/templates.tsx` renders the same components the browser does; the
  data it embeds is public data only. Never pass it anything private.
- The dashboard is the engine's (`/admin/`). Do not build another one.
