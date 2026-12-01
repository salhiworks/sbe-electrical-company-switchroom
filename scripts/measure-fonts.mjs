#!/usr/bin/env node
// Measures the `size-adjust` of each metric-matched fallback face in
// src/styles/index.css: the width of sample text set in the web font at a
// given weight, divided by the width of the same text in the local fallback
// font at the same size. Run against a served build (it loads the site's own
// fonts):
//
//   npm run build:demo && node scripts/serve.mjs dist --port 4186 &
//   node scripts/measure-fonts.mjs [http://127.0.0.1:4186/]
//
// Needs Playwright's Chromium. Prints one line per case; copy the
// percentages into the @font-face rules.
import { chromium } from '@playwright/test';

const url = process.argv[2] ?? 'http://127.0.0.1:4186/';
const HEADLINES = ['Wired properly. Explained plainly.', 'One board, every kind of job.', 'What we need to know to quote.', 'Tell us what needs doing.', 'Describe the job'];
const TEXT = [
  'Rewiring, consumer units, lighting, new circuits, EV chargers, inspections and fault finding — surveyed before we quote, tested before we leave.',
  'Something burning, sparking or damaged? Don’t wait for a reply to a form. What to do now',
  'Request a quote See the board Services Projects About Areas Contact',
];
const CASES = [
  { use: 'display (Unbounded 600)', family: "'Unbounded Variable'", weight: 600, fallback: "'Arial Black'", fallbackWeight: 900, samples: HEADLINES, spacing: '-0.02em' },
  { use: 'text (Schibsted 400)', family: "'Schibsted Grotesk Variable'", weight: 400, fallback: 'Arial', fallbackWeight: 400, samples: TEXT },
  { use: 'text bold (Schibsted 650)', family: "'Schibsted Grotesk Variable'", weight: 650, fallback: 'Arial', fallbackWeight: 700, samples: TEXT },
];

const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(url, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
const results = await page.evaluate(async (CASES) => {
  const measure = (family, weight, text, spacing = '0') => {
    const span = document.createElement('span');
    span.textContent = text;
    Object.assign(span.style, { position: 'absolute', whiteSpace: 'nowrap', fontFamily: family, fontWeight: String(weight), fontSize: '100px', letterSpacing: spacing });
    document.body.append(span);
    const w = span.getBoundingClientRect().width;
    span.remove();
    return w;
  };
  const out = [];
  for (const c of CASES) {
    await document.fonts.load(`${c.weight} 100px ${c.family}`);
    let web = 0;
    let local = 0;
    for (const t of c.samples) {
      web += measure(c.family, c.weight, t, c.spacing);
      local += measure(c.fallback, c.fallbackWeight, t, c.spacing);
    }
    out.push({ use: c.use, fallback: c.fallback, sizeAdjust: `${((web / local) * 100).toFixed(1)}%` });
  }
  return out;
}, CASES);
console.table(results);
await browser.close();
