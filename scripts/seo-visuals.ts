/**
 * Renders the 1200 × 675 (16:9) blueprint infographics into `public/seo/`, one
 * per exam hub, editorial guide and free course in `src/lib/seo/visuals.ts`.
 *
 *   npm run seo:visuals
 *
 * Run it whenever an exam hub, guide or course is added, renamed or updated (for
 * example when replacing PoliTo TIL with CEnT-S): unused `exam-*.png`,
 * `guide-*.png` and `course-*.png` files are cleaned up automatically, while
 * `editorial-*.jpg` illustrations in `public/seo/` are preserved.
 */
import fs from 'node:fs';
import path from 'node:path';
import { chromium, type Browser } from '@playwright/test';
import { allInfographicSpecs, type InfographicSpec } from '../src/lib/seo/visuals';

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, 'public', 'seo');

const dataUri = (file: string, type: string) =>
  `data:${type};base64,${fs.readFileSync(path.join(ROOT, file)).toString('base64')}`;

const FONT = dataUri('src/app/_fonts/geist-latin-wght-normal.woff2', 'font/woff2');
const LOGO = dataUri('public/brand/uniexamer-logo.png', 'image/png');

const NAVY = '#082448';
const BLUE = '#0866FF';
const OCHRE = '#C98A1C';
const PAPER = '#F4F2EA';

const escape = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function renderInfographicHtml(spec: InfographicSpec): string {
  const metricsHtml = spec.summaryMetrics
    .map(
      (m) => `
      <div class="metric">
        <div class="metric-label">${escape(m.label)}</div>
        <div class="metric-val">${escape(m.value)}</div>
      </div>`,
    )
    .join('');

  const rowsHtml = spec.rows
    .map((r) => {
      const barColor = r.tone === 'accent' ? OCHRE : r.tone === 'primary' ? BLUE : '#536888';
      return `
      <div class="row">
        <div class="row-top">
          <div class="row-title">${escape(r.label)}</div>
          <div class="row-val">${escape(r.valueLabel)}</div>
        </div>
        <div class="bar-track">
          <div class="bar-fill" style="width:${Math.min(100, Math.max(6, r.barPercent))}%; background:${barColor};"></div>
        </div>
        ${r.sublabel ? `<div class="row-sub">${escape(r.sublabel)}</div>` : ''}
      </div>`;
    })
    .join('');

  const titleSize = spec.title.length <= 36 ? 40 : spec.title.length <= 52 ? 35 : 30;

  return `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face { font-family: Geist; src: url(${FONT}) format('woff2'); font-weight: 100 900; }
* { box-sizing: border-box; }
html, body { margin: 0; width: 1200px; height: 675px; }
body {
  background-color: ${PAPER};
  background-image:
    linear-gradient(to right, rgba(8, 36, 72, 0.055) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(8, 36, 72, 0.055) 1px, transparent 1px);
  background-size: 36px 36px;
  color: ${NAVY};
  font-family: Geist, Arial, sans-serif;
  position: relative;
  overflow: hidden;
}
.sheet {
  position: absolute;
  inset: 22px;
  border: 1.5px solid rgba(8, 36, 72, 0.25);
  background: rgba(244, 242, 234, 0.55);
  display: flex;
  flex-direction: column;
  padding: 28px 40px 22px;
}
.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 16px;
  border-bottom: 1.5px solid rgba(8, 36, 72, 0.16);
}
.logo { height: 42px; margin-left: -4px; }
.sheet-tag {
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: #41506b;
  padding: 6px 12px;
  border: 1px solid rgba(8, 36, 72, 0.22);
  background: rgba(255, 255, 255, 0.78);
}
.main {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 400px 1fr;
  gap: 32px;
  padding-top: 18px;
  align-items: stretch;
}
.left {
  min-height: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
.eyebrow {
  font-size: 16px;
  font-weight: 650;
  color: ${BLUE};
  letter-spacing: 0.02em;
  text-transform: uppercase;
}
h1 {
  margin: 10px 0 0;
  font-size: ${titleSize}px;
  line-height: 1.1;
  font-weight: 750;
  letter-spacing: -0.022em;
  color: ${NAVY};
}
.metrics {
  margin-top: auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}
.metric {
  background: rgba(255, 255, 255, 0.86);
  border: 1.5px solid rgba(8, 36, 72, 0.15);
  border-left: 4px solid ${BLUE};
  padding: 11px 14px;
  border-radius: 6px;
}
.metric-label {
  font-size: 13px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #536888;
}
.metric-val {
  margin-top: 4px;
  font-size: 22px;
  font-weight: 740;
  color: ${NAVY};
  font-variant-numeric: tabular-nums;
}
.right {
  min-height: 0;
  overflow: hidden;
  background: rgba(255, 255, 255, 0.86);
  border: 1.5px solid rgba(8, 36, 72, 0.18);
  border-radius: 8px;
  padding: 18px 22px;
  display: flex;
  flex-direction: column;
}
.rows-heading {
  font-size: 13px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.09em;
  color: #4a5b78;
  padding-bottom: 8px;
  border-bottom: 1px dashed rgba(8, 36, 72, 0.2);
  margin-bottom: 10px;
}
.rows {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  gap: 6px;
}
.row-top {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 14px;
}
.row-title {
  flex: 1;
  min-width: 0;
  font-size: 16px;
  font-weight: 680;
  color: ${NAVY};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.row-val {
  font-size: 15px;
  font-weight: 700;
  color: ${BLUE};
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.bar-track {
  margin-top: 4px;
  height: 8px;
  border-radius: 99px;
  background: #e5e9f0;
  overflow: hidden;
}
.bar-fill {
  height: 100%;
  border-radius: 99px;
}
.row-sub {
  margin-top: 2px;
  font-size: 12.5px;
  color: #52627a;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.footer {
  margin-top: 16px;
  padding-top: 12px;
  border-top: 1.5px solid rgba(8, 36, 72, 0.16);
  display: flex;
  justify-content: space-between;
  font-size: 15px;
  color: #4a5b78;
}
.footer strong { color: ${NAVY}; font-weight: 700; }
</style></head><body>
<div class="sheet">
  <div class="header">
    <img class="logo" src="${LOGO}" alt="">
    <div class="sheet-tag">${escape(spec.sheetCode)}</div>
  </div>
  <div class="main">
    <div class="left">
      <div>
        <div class="eyebrow">${escape(spec.eyebrow)}</div>
        <h1>${escape(spec.title)}</h1>
      </div>
      <div class="metrics">${metricsHtml}</div>
    </div>
    <div class="right">
      <div class="rows-heading">${escape(spec.rowsTitle)}</div>
      <div class="rows">${rowsHtml}</div>
    </div>
  </div>
  <div class="footer">
    <strong>uniexamer.com</strong>
    <span>${escape(spec.footnote)}</span>
  </div>
</div>
</body></html>`;
}

async function launch(): Promise<Browser> {
  for (const channel of ['chrome', 'msedge']) {
    try {
      return await chromium.launch({ channel });
    } catch {
      /* try next */
    }
  }
  return chromium.launch();
}

async function main(): Promise<void> {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const browser = await launch();
  try {
    const page = await browser.newPage({ viewport: { width: 1200, height: 675 } });
    const specs = allInfographicSpecs();
    for (const spec of specs) {
      await page.setContent(renderInfographicHtml(spec), { waitUntil: 'load' });
      await page.evaluate(() => document.fonts.ready);
      await page.screenshot({ path: path.join(OUT_DIR, spec.fileName), type: 'png' });
    }

    const keep = new Set(specs.map((s) => s.fileName));
    for (const file of fs.readdirSync(OUT_DIR)) {
      if (
        (file.startsWith('exam-') || file.startsWith('guide-') || file.startsWith('course-')) &&
        file.endsWith('.png') &&
        !keep.has(file)
      ) {
        fs.rmSync(path.join(OUT_DIR, file));
      }
    }

    console.log(`Wrote ${specs.length} blueprint SEO infographics (1200×675) to public/seo.`);
  } finally {
    await browser.close();
  }
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
