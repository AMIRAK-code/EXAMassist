/**
 * Draws the share images (Open Graph / X) into public/og/<key>.png, one per
 * card in src/lib/seo/share-cards.ts. Run it after adding a guide, course or
 * exam, after changing a title, or after a new logo pack:
 *
 *   npm run seo:og-images
 *
 * Styled in UniExamer's Technical Blueprint identity (ivory drafting grid,
 * architectural navy, blueprint cobalt and ochre coordinate ticks).
 */
import fs from 'node:fs';
import path from 'node:path';
import { chromium, type Browser } from '@playwright/test';
import { shareCards, type ShareCard } from '../src/lib/seo/share-cards';

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, 'public', 'og');

const dataUri = (file: string, type: string) =>
  `data:${type};base64,${fs.readFileSync(path.join(ROOT, file)).toString('base64')}`;

const FONT = dataUri('src/app/_fonts/geist-latin-wght-normal.woff2', 'font/woff2');
const LOGO = dataUri('public/brand/uniexamer-logo.png', 'image/png');
const SYMBOL = dataUri('public/brand/uniexamer-symbol.svg', 'image/svg+xml');

const NAVY = '#082448';
const BLUE = '#0866FF';
const OCHRE = '#C98A1C';
const PAPER = '#F4F2EA';

const escape = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function titleSize(title: string): number {
  if (title.length <= 38) return 70;
  if (title.length <= 62) return 58;
  if (title.length <= 86) return 50;
  return 44;
}

function cardHtml(card: ShareCard): string {
  const chips = (card.chips ?? [])
    .map((chip, i) => `<span class="chip ${i === 0 ? 'chip-primary' : ''}">${escape(chip)}</span>`)
    .join('');

  return `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face { font-family: Geist; src: url(${FONT}) format('woff2'); font-weight: 100 900; }
* { box-sizing: border-box; }
html, body { margin: 0; width: 1200px; height: 630px; }
body {
  background-color: ${PAPER};
  background-image:
    linear-gradient(to right, rgba(8, 36, 72, 0.055) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(8, 36, 72, 0.055) 1px, transparent 1px);
  background-size: 40px 40px;
  color: ${NAVY};
  font-family: Geist, Arial, sans-serif;
  position: relative;
  overflow: hidden;
}
.border-sheet {
  position: absolute;
  inset: 24px;
  border: 1.5px solid rgba(8, 36, 72, 0.22);
  pointer-events: none;
}
.compass {
  position: absolute;
  right: -90px;
  top: -90px;
  width: 520px;
  height: 520px;
  border-radius: 50%;
  border: 1.5px dashed rgba(8, 102, 255, 0.22);
}
.compass-inner {
  position: absolute;
  right: -20px;
  top: -20px;
  width: 380px;
  height: 380px;
  border-radius: 50%;
  border: 1px solid rgba(201, 138, 28, 0.28);
}
.mark { position: absolute; right: 28px; bottom: 72px; width: 250px; opacity: 0.06; }
.frame { position: absolute; inset: 24px; padding: 42px 56px 36px; display: flex; flex-direction: column; }
.top { display: flex; align-items: center; justify-content: space-between; }
.logo { height: 58px; margin-left: -6px; }
.sheet-code {
  font-size: 16px;
  font-weight: 650;
  letter-spacing: 0.12em;
  color: #4a5b78;
  padding: 7px 14px;
  border: 1px solid rgba(8, 36, 72, 0.2);
  background: rgba(255, 255, 255, 0.65);
}
.body { margin-top: auto; max-width: 980px; }
.eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 22px;
  font-weight: 650;
  color: ${BLUE};
  letter-spacing: 0.01em;
}
.eyebrow-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: ${OCHRE};
}
h1 {
  margin: 16px 0 0;
  font-size: ${titleSize(card.title)}px;
  line-height: 1.07;
  font-weight: 730;
  letter-spacing: -0.024em;
  color: ${NAVY};
}
.chips {
  margin-top: 26px;
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
.chip {
  font-size: 19px;
  font-weight: 600;
  padding: 8px 16px;
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.82);
  border: 1.5px solid rgba(8, 36, 72, 0.16);
  color: ${NAVY};
}
.chip-primary {
  background: rgba(8, 102, 255, 0.09);
  border-color: rgba(8, 102, 255, 0.35);
  color: ${BLUE};
}
.foot {
  margin-top: 32px;
  padding-top: 18px;
  border-top: 1.5px solid rgba(8, 36, 72, 0.18);
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  font-size: 21px;
  color: #41506b;
}
.foot strong { color: ${NAVY}; font-weight: 700; letter-spacing: -0.01em; }
</style></head><body>
<div class="compass"></div>
<div class="compass-inner"></div>
<div class="border-sheet"></div>
<img class="mark" src="${SYMBOL}" alt="">
<div class="frame">
  <div class="top">
    <img class="logo" src="${LOGO}" alt="">
    ${card.sheetCode ? `<div class="sheet-code">${escape(card.sheetCode)}</div>` : ''}
  </div>
  <div class="body">
    <div class="eyebrow"><span class="eyebrow-dot"></span><span>${escape(card.eyebrow)}</span></div>
    <h1>${escape(card.title)}</h1>
    ${chips ? `<div class="chips">${chips}</div>` : ''}
  </div>
  <div class="foot"><strong>uniexamer.com</strong><span>${escape(card.footnote)}</span></div>
</div>
</body></html>`;
}

async function launch(): Promise<Browser> {
  for (const channel of ['chrome', 'msedge']) {
    try {
      return await chromium.launch({ channel });
    } catch {
      /* try the next installed browser */
    }
  }
  return chromium.launch();
}

async function main(): Promise<void> {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const browser = await launch();
  try {
    const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
    const cards = shareCards();
    for (const card of cards) {
      await page.setContent(cardHtml(card), { waitUntil: 'load' });
      await page.evaluate(() => document.fonts.ready);
      await page.screenshot({ path: path.join(OUT_DIR, `${card.key}.png`), type: 'png' });
    }

    const keep = new Set(cards.map((card) => `${card.key}.png`));
    for (const file of fs.readdirSync(OUT_DIR)) {
      if (file.endsWith('.png') && !keep.has(file)) fs.rmSync(path.join(OUT_DIR, file));
    }

    console.log(`Wrote ${cards.length} share images to public/og.`);
  } finally {
    await browser.close();
  }
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
