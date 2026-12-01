# Ampersand Electrical — design

"Switchroom": a website for an electrical contractor built from the objects
of the trade — the consumer unit, its circuit chart, the three cores of a
cable, the faceplate on the wall and the amber indicator lamp. Ampersand
Electrical (Leeds) is a **fictional demonstration business**. Concept study:
`concepts/electrical-company-switchroom/`.

## The business

**What an electrical contractor sells** (the seven default services, each
quoted, never priced automatically):

| Service | What it is | What makes the quote |
|---|---|---|
| Rewiring | whole or partial replacement of cables, accessories and circuits, usually with a new consumer unit | size and age of the property, floors (boards or solid), how much, whether it is redecorated afterwards |
| Consumer unit upgrades | replacing an old fuse box or an older consumer unit; the circuits behind it are tested first | what is there now, why it is being changed, where it is |
| Lighting design and installation | downlights, pendants, wall and strip lighting, dimmers and controls | rooms, kinds of light, what is above the ceiling, whether a plan is wanted |
| Extra sockets and circuits | more sockets, new circuits for cookers, showers, outside sockets, outbuildings | what they are for, how many, what the existing installation can take |
| EV charger installation | a home charge point on its own circuit, after a survey of the supply, earthing and cable route | where the car parks, how far from the consumer unit, whether the charger is chosen |
| Inspection and testing | a condition report on the whole installation (in the UK an EICR), for owners, landlords, buyers and sellers | why it is needed, when it was last done, size and age |
| Fault finding | tripping RCDs and breakers, dead circuits, flickering, sockets or lights that stopped working | what happens and when — and **whether anything is dangerous now** |

**What an electrician needs before replying** — the form asks exactly this,
spread over five steps: the job; the property type and rough age; the rooms
or circuits involved; what is there now (an old fuse box, breakers without a
"Test" button, or RCDs — a visitor can see this without opening anything);
access (floors, lofts, ceilings) and timing as a preference. Plus area
(required), postcode (optional), name and an email or a phone.

**What the form never asks:** when the home is empty, alarm or key-safe
codes, a full address, bank or card details, attachments, booking dates. The
notes field says so.

**Regulated work, in general terms only.** Verified on 2026-11-27 (Planning
Portal, IET and local authority building-control pages): in England some
domestic electrical work is *notifiable* under the building regulations
(Approved Document P) — a new or replacement consumer unit, a new circuit,
work in a special location such as most bathrooms — and is either
self-certified by an installer registered with a competent-person scheme or
notified to building control; finished work is tested and certified
(installation certificates, minor works certificates; a condition report for
an inspection). Rules differ in Wales, Scotland and Northern Ireland. The
website therefore says only that *some* work must be notified and certified
"under the building regulations where you live" and that the quotation names
the certificate a job needs. **It names no scheme, registration, insurer,
guarantee or warranty**: CUSTOMIZE.md tells the owner to add their own, and
only what they hold.

**Danger is not a quotation.** Verified on 2026-11-27 (Energy Networks
Association and network operators' pages): in England, Scotland and Wales
**105** reaches the local electricity network operator for power cuts and
damaged network equipment (cables, poles, substations — stay well back, treat
them as live); **999** for immediate danger. Hence, everywhere a visitor
might reach for the form in an emergency: "A request form is not an
emergency line" (home, contact `#safety`, request page), a "Danger now?" link
in the header, a "Something burning, sparking or damaged right now?" note
before the form's first question, and the engine's urgent notice the moment
the fault-finding question "Is there a burning smell, scorching, sparking or
a damaged cable — or has anyone had a shock?" is answered Yes. The notice
gives no response time and no call-out: keep away, do not touch someone who
may still be in contact, switch off at the main switch only if safe, 105 /
999. No "24/7" anywhere (`tests/pages.spec.ts` checks the words).

**No fabricated outcomes.** No savings, efficiency figures, safety
statistics, ratings or years in business. Demo prices are a fictional
business's "From" prices; demo projects describe only what their stock
photograph shows.

## The concept: a switchroom

The page is lit like a room at dusk: a **graphite** hero and footer, a
**faceplate-white** body, and one warm colour — the **amber lamp** — which
lights only on graphite (headline emphasis, the indicator in each breaker,
the safety marks). Every photograph is mounted the way a socket is: in a
rounded **faceplate** with two fixing screws (hero, service pages, About), or
in a rounded plate in cards. The **three cable cores** — brown, blue and a
striped green-and-yellow earth — are the one decorative rule (footer top,
404). Circuit numbers (C1, C2…) and mono labels come from the circuit chart.

### The board (signature)

`src/components/Board.tsx`. A consumer unit drawn in HTML and CSS: a grey
enclosure with four screws, a graphite interior, a **main switch** (red
lever) that opens the request form, and one **way** per published service, in
the dashboard's order. Each way has its label on the cream circuit chart
above it (circuit number + a short name) and a white module with an
indicator window and a lever in a slot. Switching one on lifts its lever (in
the owner's accent), lights its lamp, turns its label amber and shows its
**circuit chart** below: what the work includes (the description's `- `
lines), the price or price note, "Request a quote" with the service already
chosen, and a link to the service page.

- Built and without JavaScript: the ways are **links** to the service pages
  and C1 is shown on — nothing moves when the page becomes interactive
  (same boxes), and nothing is lost without a script.
- Interactive: buttons with `aria-pressed`, `aria-controls` the chart,
  keyboard-reachable, a visible amber focus ring, 44 px or more.
- Layout: one row of eight at ≥ 1024 px; a wide main switch over rows of four
  (three below 416 px) on phones — `tests/layout.spec.ts` keeps every way
  inside the enclosure with unclipped labels at 320/360/390.
- Owner-editable: title and introduction (Website → The board); the ways are
  the services themselves.

### The job sheet (the request form)

Five steps — **The job → The property → Where and when → Your details →
Check and send** — because that is how an electrician scopes a job. The
service's questions are distributed by key (`PROPERTY_KEYS`, `TIMING_KEYS`
in `src/quote/QuoteForm.tsx`), so an owner's own question lands on "The job".
Progress is a graphite strip of **five small breakers** that switch on (lever
up, accent, glow) as each step is done; done steps are buttons back. On a
phone the form comes first and the reassurance column after it.

### Home page composition

Graphite hero (headline left, faceplate photo right, safety line under both)
→ the board → "What we need to know to quote" (a ruled **job card** beside a
photograph) → the safety notice (a graphite card) → recent work as numbered
**jobs** → "Certificates, in plain words" → "How a quote works" as a **cable
run** with numbered terminals → areas → graphite closing band.

## Type

| Role | Family | Use |
|---|---|---|
| Display | **Unbounded** (OFL, variable weight), 600, −0.02em | headlines, section titles, the wordmark, chart and job titles |
| Text | **Schibsted Grotesk** (OFL, variable weight), 400/550/650/700 | body, buttons, form |
| Labels | **Martian Mono** (OFL, variable width 75–112.5 %), 75–87.5 % width | circuit numbers, chart labels, eyebrows, review keys |

Self-hosted through `@fontsource-variable` (pinned 5.3.0); Unbounded and
Schibsted (latin) are preloaded. **Metric-matched fallbacks**
(`src/styles/index.css`, top): Unbounded → Arial Black at `size-adjust`
111.4 %; Schibsted → Arial at 104.1 % (regular) and 100.5 % (bold), measured
by `scripts/measure-fonts.mjs` in Chromium. `tests/fonts.spec.ts` blocks the
web fonts and checks the hero keeps its lines at 1440 and 390 px.

## Colour

| Token | Value | Use | Contrast |
|---|---|---|---|
| `--paper` | `#f5f4f0` | faceplate white, page | — |
| `--ink` | `#16181b` | text, graphite | 16.2:1 on paper |
| `--ink-2` | `#4f545b` | secondary text | 6.9:1 on paper |
| `--graphite-2` | `#212429` | footer, board interior, form progress | — |
| `--on-dark-2` | `#b4b8bd` | secondary text on graphite | ≥ 7.4:1 |
| `--lamp` | `#f2b233` | amber indicator: on graphite only; buttons with ink text | 9.5:1 on graphite; ink on amber 9.5:1 |
| cores | `#8a5a3b`, `#2d5f93`, `#3f8a46` / `#e0bf2a` | the cable rule, the process run | decoration only |
| `--danger` | `#a8281f` | errors, the main switch lever | 6.4:1 on paper |

**Accents** (owner's choice, `src/site/palette.ts`; buttons, links, the
switched-on lever, checked choices): Copper `#9a4a1c` (default), Neutral blue
`#1f5a9a`, Earth green `#2b6a3c`, Signal red `#a8281f`, Graphite `#33373e` —
each ≥ 6.2:1 under white text and ≥ 5.6:1 as text on faceplate white.

## Motion

Only state: a breaker's lever slides (0.22 s, a slight overshoot), lamps fade
on, link arrows nudge. Everything is `0s` under `prefers-reduced-motion`
(`tests/a11y.spec.ts`). No scroll animation, no parallax.

## Photography

13 real Pexels photographs (PHOTOS.md): warm wire pendants for the hero, an
open consumer unit, back boxes in fresh plaster, filament bulbs, socket
modules on a grey wall, a car on charge, a multimeter on a bench, an
electrician (from behind) at a breaker, a kitchen lit with LED strips, two
pendants in a white room, the Leeds skyline at sunset for Areas. Chosen on contact
sheets for warm light against neutral walls. No faces, no legible brands
(small marks blurred, non-generatively), no house numbers.
