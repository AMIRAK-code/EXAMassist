/**
 * Produces all 23 bespoke 1200 × 675 (16:9) zero-text architectural blueprint
 * editorial illustrations in `public/seo/editorial-*.jpg` (alongside the 3
 * existing directory illustrations = 26 total).
 *
 *   npm run seo:illustrations [-- --raw-dir=<dir>]
 *
 * - If `--raw-dir` contains high-resolution source `.jpg` illustrations, they
 *   are normalised to exact 1200 × 675 JPEGs in `public/seo/`.
 * - Every mathematical/architectural SVG plate is rendered via Playwright
 *   Chromium at 1200 × 675 with warm cream drafting paper (#F5F3EB), subtle
 *   paper grain, double-line navy borders (#0B2347), fine 26 px square grid,
 *   45° architectural cross-hatching, cobalt construction geometry (#1657D9)
 *   and warm brushed brass highlights (#C8902D) — strictly zero text so every
 *   illustration works natively across all 6 languages.
 */
import fs from 'node:fs';
import path from 'node:path';
import { chromium, type Browser } from '@playwright/test';

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, 'public', 'seo');

const NAVY = '#0B2347';
const COBALT = '#1657D9';
const PAPER = '#F5F3EB';

function gearPath(cx: number, cy: number, outerR: number, innerR: number, holeR: number, teeth: number): string {
  const pts: string[] = [];
  const step = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i++) {
    const a0 = i * step;
    const a1 = a0 + step * 0.18;
    const a2 = a0 + step * 0.32;
    const a3 = a0 + step * 0.68;
    const a4 = a0 + step * 0.82;
    pts.push(
      `${i === 0 ? 'M' : 'L'} ${(cx + innerR * Math.cos(a0)).toFixed(1)} ${(cy + innerR * Math.sin(a0)).toFixed(1)}`,
      `L ${(cx + innerR * Math.cos(a1)).toFixed(1)} ${(cy + innerR * Math.sin(a1)).toFixed(1)}`,
      `L ${(cx + outerR * Math.cos(a2)).toFixed(1)} ${(cy + outerR * Math.sin(a2)).toFixed(1)}`,
      `L ${(cx + outerR * Math.cos(a3)).toFixed(1)} ${(cy + outerR * Math.sin(a3)).toFixed(1)}`,
      `L ${(cx + innerR * Math.cos(a4)).toFixed(1)} ${(cy + innerR * Math.sin(a4)).toFixed(1)}`,
    );
  }
  pts.push('Z');
  pts.push(
    `M ${(cx + holeR).toFixed(1)} ${cy.toFixed(1)} A ${holeR} ${holeR} 0 1 0 ${(cx - holeR).toFixed(1)} ${cy.toFixed(1)} A ${holeR} ${holeR} 0 1 0 ${(cx + holeR).toFixed(1)} ${cy.toFixed(1)} Z`,
  );
  return pts.join(' ');
}

function tickRing(cx: number, cy: number, r: number, count: number, minorLen = 8, majorLen = 16, majorEvery = 5): string {
  const lines: string[] = [];
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2 - Math.PI / 2;
    const isMajor = i % majorEvery === 0;
    const len = isMajor ? majorLen : minorLen;
    const x1 = cx + (r - len) * Math.cos(a);
    const y1 = cy + (r - len) * Math.sin(a);
    const x2 = cx + r * Math.cos(a);
    const y2 = cy + r * Math.sin(a);
    lines.push(
      `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${isMajor ? '#C8902D' : COBALT}" stroke-width="${isMajor ? 2.8 : 1.4}" />`,
    );
  }
  return lines.join('\n');
}

function hexRing(cx: number, cy: number, r: number, doubleBonds = true): string {
  const verts = Array.from({ length: 6 }, (_, i) => {
    const a = (i * Math.PI) / 3 - Math.PI / 6;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)] as const;
  });
  const poly = verts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`).join(' ') + ' Z';
  let inner = '';
  if (doubleBonds) {
    for (let i = 0; i < 6; i += 2) {
      const a1 = (i * Math.PI) / 3 - Math.PI / 6 + 0.08;
      const a2 = ((i + 1) * Math.PI) / 3 - Math.PI / 6 - 0.08;
      const ir = r * 0.8;
      inner += `<line x1="${(cx + ir * Math.cos(a1)).toFixed(1)}" y1="${(cy + ir * Math.sin(a1)).toFixed(1)}" x2="${(cx + ir * Math.cos(a2)).toFixed(1)}" y2="${(cy + ir * Math.sin(a2)).toFixed(1)}" stroke="${NAVY}" stroke-width="1.8" />`;
    }
  }
  return `<path d="${poly}" fill="rgba(245,243,235,0.85)" stroke="${NAVY}" stroke-width="2.2" />${inner}`;
}

function brassNode(cx: number, cy: number, r = 8): string {
  return `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r}" fill="url(#brass)" stroke="${NAVY}" stroke-width="1.8" />`;
}

function keystone(cx: number, topY: number, wTop = 26, wBot = 18, h = 34): string {
  return `<polygon points="${cx - wTop / 2},${topY} ${cx + wTop / 2},${topY} ${cx + wBot / 2},${topY + h} ${cx - wBot / 2},${topY + h}" fill="url(#brass)" stroke="${NAVY}" stroke-width="1.9" />`;
}

function classicalArchBay(x: number, baseY: number, bayW: number, pierH: number, archR: number, withKeystone = true): string {
  const cx = x + bayW / 2;
  const springY = baseY - pierH;
  const outerR = archR + 18;
  const topY = springY - outerR - 18;
  const pierW = (bayW - archR * 2) / 2;
  return `
    <!-- Spandrel cross-hatched block -->
    <rect x="${x}" y="${topY}" width="${bayW}" height="${springY - topY}" fill="url(#hatch45)" stroke="${NAVY}" stroke-width="1.8" />
    <!-- Outer arch molding -->
    <path d="M ${cx - outerR} ${springY} A ${outerR} ${outerR} 0 0 1 ${cx + outerR} ${springY}" fill="${PAPER}" stroke="${NAVY}" stroke-width="2" />
    <path d="M ${cx - archR - 9} ${springY} A ${archR + 9} ${archR + 9} 0 0 1 ${cx + archR + 9} ${springY}" fill="none" stroke="${NAVY}" stroke-width="1.4" />
    <!-- Arch opening -->
    <path d="M ${cx - archR} ${baseY} L ${cx - archR} ${springY} A ${archR} ${archR} 0 0 1 ${cx + archR} ${springY} L ${cx + archR} ${baseY} Z" fill="${PAPER}" stroke="${NAVY}" stroke-width="2.1" />
    <!-- Left & right piers -->
    <rect x="${x}" y="${springY}" width="${pierW}" height="${pierH}" fill="${PAPER}" stroke="${NAVY}" stroke-width="2" />
    <rect x="${x + 5}" y="${springY + 10}" width="${Math.max(6, pierW - 16)}" height="${pierH - 22}" fill="url(#hatchHoriz)" stroke="${NAVY}" stroke-width="1" />
    <rect x="${cx + archR}" y="${springY}" width="${pierW}" height="${pierH}" fill="${PAPER}" stroke="${NAVY}" stroke-width="2" />
    <rect x="${cx + archR + 5}" y="${springY + 10}" width="${Math.max(6, pierW - 16)}" height="${pierH - 22}" fill="url(#hatchHoriz)" stroke="${NAVY}" stroke-width="1" />
    <!-- Impost capitals & plinths -->
    <rect x="${x - 5}" y="${springY - 8}" width="${pierW + 10}" height="8" fill="${PAPER}" stroke="${NAVY}" stroke-width="1.8" />
    <rect x="${cx + archR - 5}" y="${springY - 8}" width="${pierW + 10}" height="8" fill="${PAPER}" stroke="${NAVY}" stroke-width="1.8" />
    <rect x="${x - 4}" y="${baseY - 12}" width="${pierW + 8}" height="12" fill="${PAPER}" stroke="${NAVY}" stroke-width="1.8" />
    <rect x="${cx + archR - 4}" y="${baseY - 12}" width="${pierW + 8}" height="12" fill="${PAPER}" stroke="${NAVY}" stroke-width="1.8" />
    <!-- Entablature cornice -->
    <rect x="${x - 6}" y="${topY - 14}" width="${bayW + 12}" height="14" fill="${PAPER}" stroke="${NAVY}" stroke-width="2" />
    <line x1="${x - 6}" y1="${topY - 7}" x2="${x + bayW + 6}" y2="${topY - 7}" stroke="${NAVY}" stroke-width="1.2" />
    ${withKeystone ? keystone(cx, springY - outerR - 6, 24, 16, 30) : ''}
  `;
}

function wrapBlueprintHtml(svgBody: string): string {
  return `<!doctype html><html><head><meta charset="utf-8"><style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 1200px; height: 675px; overflow: hidden; background: ${PAPER}; }
  svg { display: block; width: 1200px; height: 675px; }
</style></head><body>
<svg viewBox="0 0 1200 675" width="1200" height="675" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <pattern id="gridMinor" width="26" height="26" patternUnits="userSpaceOnUse">
      <path d="M 26 0 L 0 0 0 26" fill="none" stroke="rgba(11,35,71,0.085)" stroke-width="1" />
    </pattern>
    <pattern id="gridMajor" width="104" height="104" patternUnits="userSpaceOnUse">
      <rect width="104" height="104" fill="url(#gridMinor)" />
      <path d="M 104 0 L 0 0 0 104" fill="none" stroke="rgba(11,35,71,0.145)" stroke-width="1.15" />
    </pattern>
    <pattern id="hatch45" width="7" height="7" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
      <line x1="0" y1="0" x2="0" y2="7" stroke="rgba(11,35,71,0.48)" stroke-width="1.15" />
    </pattern>
    <pattern id="hatchBack45" width="7" height="7" patternTransform="rotate(-45 0 0)" patternUnits="userSpaceOnUse">
      <line x1="0" y1="0" x2="0" y2="7" stroke="rgba(22,87,217,0.34)" stroke-width="1.1" />
    </pattern>
    <pattern id="hatchCross" width="8" height="8" patternUnits="userSpaceOnUse">
      <path d="M 0 8 L 8 0 M -2 2 L 2 -2 M 6 10 L 10 6" stroke="rgba(11,35,71,0.38)" stroke-width="1" />
      <path d="M 0 0 L 8 8 M -2 6 L 2 10 M 6 -2 L 10 2" stroke="rgba(11,35,71,0.24)" stroke-width="0.9" />
    </pattern>
    <pattern id="hatchHoriz" width="6" height="5" patternUnits="userSpaceOnUse">
      <line x1="0" y1="2.5" x2="6" y2="2.5" stroke="rgba(11,35,71,0.38)" stroke-width="1" />
    </pattern>
    <linearGradient id="brass" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#DFB15B" />
      <stop offset="55%" stop-color="#C8902D" />
      <stop offset="100%" stop-color="#9F6E19" />
    </linearGradient>
    <filter id="paperGrain" x="0%" y="0%" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch" result="noise" />
      <feColorMatrix type="matrix" values="0 0 0 0 0.45  0 0 0 0 0.40  0 0 0 0 0.30  0 0 0 0.045 0" in="noise" />
    </filter>
    <clipPath id="innerClip">
      <rect x="29" y="29" width="1142" height="617" />
    </clipPath>
  </defs>

  <!-- Cream drafting sheet & grid -->
  <rect width="1200" height="675" fill="${PAPER}" />
  <rect x="28" y="28" width="1144" height="619" fill="url(#gridMajor)" />

  <!-- Double-line drafting frame -->
  <rect x="22" y="22" width="1156" height="631" fill="none" stroke="${NAVY}" stroke-width="1.8" />
  <rect x="28" y="28" width="1144" height="619" fill="none" stroke="${NAVY}" stroke-width="1.1" />

  <g clip-path="url(#innerClip)">
    ${svgBody}
  </g>

  <!-- Subtle organic paper texture overlay -->
  <rect width="1200" height="675" filter="url(#paperGrain)" pointer-events="none" />
</svg>
</body></html>`;
}

const PLATES: Record<string, () => string> = {
  'editorial-course-tolc-i.jpg': () => {
    // Engineering truss bridge elevation + interlocking precision gears + force vector parallelogram + brass calipers
    const trussX = 95;
    const trussY = 435;
    const panelW = 105;
    const trussH = 145;
    let trussMembers = '';
    for (let i = 0; i < 5; i++) {
      const x0 = trussX + i * panelW;
      const xMid = x0 + panelW / 2;
      const x1 = x0 + panelW;
      trussMembers += `
        <polygon points="${x0 + 8},${trussY - 6} ${xMid},${trussY - trussH + 8} ${x1 - 8},${trussY - 6}" fill="${i % 2 === 0 ? 'url(#hatch45)' : 'none'}" opacity="0.55" />
        <line x1="${x0}" y1="${trussY}" x2="${xMid}" y2="${trussY - trussH}" stroke="${NAVY}" stroke-width="5" />
        <line x1="${xMid}" y1="${trussY - trussH}" x2="${x1}" y2="${trussY}" stroke="${NAVY}" stroke-width="5" />
        <line x1="${xMid}" y1="${trussY - trussH}" x2="${xMid}" y2="${trussY}" stroke="${NAVY}" stroke-width="2.4" />
      `;
    }
    const nodes: string[] = [];
    for (let i = 0; i <= 5; i++) nodes.push(brassNode(trussX + i * panelW, trussY, 7.5));
    for (let i = 0; i < 5; i++) nodes.push(brassNode(trussX + i * panelW + panelW / 2, trussY - trussH, 7.5));

    return `
      <!-- Cobalt construction geometry -->
      <line x1="60" y1="338" x2="1140" y2="338" stroke="${COBALT}" stroke-width="1.2" stroke-dasharray="6 5" />
      <circle cx="885" cy="305" r="215" fill="none" stroke="${COBALT}" stroke-width="1.4" />
      <circle cx="885" cy="305" r="168" fill="none" stroke="${COBALT}" stroke-width="1.1" stroke-dasharray="5 5" />
      <circle cx="690" cy="195" r="105" fill="none" stroke="${COBALT}" stroke-width="1.2" />

      <!-- Stone bridge piers -->
      <rect x="75" y="${trussY}" width="48" height="125" fill="url(#hatchCross)" stroke="${NAVY}" stroke-width="2.2" />
      <rect x="596" y="${trussY}" width="48" height="125" fill="url(#hatchCross)" stroke="${NAVY}" stroke-width="2.2" />
      <line x1="55" y1="560" x2="675" y2="560" stroke="${NAVY}" stroke-width="2.4" />

      <!-- Truss chords & diagonals -->
      <line x1="${trussX}" y1="${trussY}" x2="${trussX + 5 * panelW}" y2="${trussY}" stroke="${NAVY}" stroke-width="6" />
      <line x1="${trussX + panelW / 2}" y1="${trussY - trussH}" x2="${trussX + 4.5 * panelW}" y2="${trussY - trussH}" stroke="${NAVY}" stroke-width="6" />
      ${trussMembers}
      ${nodes.join('')}

      <!-- Force vector parallelogram above truss -->
      <polygon points="357,145 465,180 430,275 322,240" fill="url(#hatchBack45)" stroke="${COBALT}" stroke-width="1.8" stroke-dasharray="5 4" />
      <line x1="357" y1="290" x2="357" y2="145" stroke="${COBALT}" stroke-width="2.2" />
      <polygon points="357,136 351,150 363,150" fill="${COBALT}" />
      ${brassNode(357, 145, 6)}

      <!-- Precision interlocking gears -->
      <path d="${gearPath(885, 305, 132, 108, 42, 18)}" fill="url(#hatch45)" fill-rule="evenodd" stroke="${NAVY}" stroke-width="2.2" />
      <circle cx="885" cy="305" r="76" fill="${PAPER}" stroke="${NAVY}" stroke-width="1.8" />
      <circle cx="885" cy="305" r="42" fill="url(#hatchCross)" stroke="${NAVY}" stroke-width="2" />
      ${brassNode(885, 305, 13)}

      <path d="${gearPath(1042, 430, 82, 65, 24, 12)}" fill="${PAPER}" fill-rule="evenodd" stroke="${NAVY}" stroke-width="2.2" />
      <circle cx="1042" cy="430" r="44" fill="url(#hatch45)" stroke="${NAVY}" stroke-width="1.6" />
      <circle cx="1042" cy="430" r="22" fill="${PAPER}" stroke="${NAVY}" stroke-width="1.8" />
      ${brassNode(1042, 430, 10)}

      <!-- Brass dividers / calipers at lower right -->
      <g transform="translate(735,485) rotate(-22)">
        <polygon points="0,0 -38,125 -28,128 4,14" fill="url(#brass)" stroke="${NAVY}" stroke-width="1.8" />
        <polygon points="0,0 38,125 28,128 -4,14" fill="url(#brass)" stroke="${NAVY}" stroke-width="1.8" />
        <circle cx="0" cy="0" r="11" fill="url(#brass)" stroke="${NAVY}" stroke-width="2" />
      </g>
    `;
  },

  'editorial-course-tolc-e.jpg': () => `
    <!-- Supply/demand equilibrium blueprint + probability decision tree + proportion dial -->
    <circle cx="370" cy="340" r="225" fill="none" stroke="${COBALT}" stroke-width="1.3" />
    <circle cx="370" cy="340" r="165" fill="none" stroke="${COBALT}" stroke-width="1.1" stroke-dasharray="5 5" />

    <!-- Coordinate frame -->
    <line x1="125" y1="535" x2="625" y2="535" stroke="${NAVY}" stroke-width="2.5" />
    <line x1="125" y1="535" x2="125" y2="125" stroke="${NAVY}" stroke-width="2.5" />
    <polygon points="633,535 619,529 619,541" fill="${NAVY}" />
    <polygon points="125,117 119,131 131,131" fill="${NAVY}" />

    <!-- Cross-hatched consumer & producer surplus wedge -->
    <path d="M 125 175 Q 250 285 370 340 L 125 340 Z" fill="url(#hatch45)" />
    <path d="M 125 505 Q 255 425 370 340 L 125 340 Z" fill="url(#hatchBack45)" />

    <!-- Equilibrium dashed projections -->
    <line x1="125" y1="340" x2="370" y2="340" stroke="${COBALT}" stroke-width="1.8" stroke-dasharray="6 5" />
    <line x1="370" y1="340" x2="370" y2="535" stroke="${COBALT}" stroke-width="1.8" stroke-dasharray="6 5" />

    <!-- Demand & Supply curves (shifted equilibrium second curve in cobalt) -->
    <path d="M 125 175 Q 260 295 575 485" fill="none" stroke="${NAVY}" stroke-width="3.2" />
    <path d="M 125 505 Q 265 420 565 165" fill="none" stroke="${NAVY}" stroke-width="3.2" />
    <path d="M 185 150 Q 320 270 605 450" fill="none" stroke="${COBALT}" stroke-width="2" stroke-dasharray="7 5" />
    ${brassNode(370, 340, 11)}
    ${brassNode(412, 298, 8)}

    <!-- Probability branching tree (right side) -->
    <g stroke="${NAVY}" stroke-width="2.3" fill="none">
      <path d="M 690 340 L 820 215 L 965 150" />
      <path d="M 820 215 L 965 265" />
      <path d="M 690 340 L 820 465 L 965 415" />
      <path d="M 820 465 L 965 525" />
    </g>
    ${brassNode(690, 340, 10)}
    ${brassNode(820, 215, 9)}
    ${brassNode(820, 465, 9)}
    ${brassNode(965, 150, 7.5)}
    ${brassNode(965, 265, 7.5)}
    ${brassNode(965, 415, 7.5)}
    ${brassNode(965, 525, 7.5)}

    <!-- Proportion dial at far right -->
    <circle cx="1055" cy="340" r="86" fill="${PAPER}" stroke="${NAVY}" stroke-width="2.2" />
    <path d="M 1055 340 L 1055 254 A 86 86 0 0 1 1132 378 Z" fill="url(#hatch45)" stroke="${NAVY}" stroke-width="1.8" />
    <path d="M 1055 340 L 1132 378 A 86 86 0 0 1 992 398 Z" fill="url(#hatchBack45)" stroke="${COBALT}" stroke-width="1.6" />
    ${tickRing(1055, 340, 102, 36, 5, 11, 6)}
    ${brassNode(1055, 340, 8)}
  `,

  'editorial-course-tolc-f.jpg': () => `
    <!-- Volumetric flask + helical condenser + fused aromatic hexagons + optical prism rays -->
    <circle cx="265" cy="360" r="195" fill="none" stroke="${COBALT}" stroke-width="1.3" />
    <circle cx="620" cy="270" r="165" fill="none" stroke="${COBALT}" stroke-width="1.1" stroke-dasharray="5 5" />
    <line x1="75" y1="540" x2="1125" y2="540" stroke="${NAVY}" stroke-width="2" />

    <!-- Volumetric round-bottom flask in technical section -->
    <path d="M 235 145 L 235 255 A 125 125 0 1 0 295 255 L 295 145 Z" fill="${PAPER}" stroke="${NAVY}" stroke-width="2.5" />
    <path d="M 146 400 A 118 118 0 0 0 384 400 Z" fill="url(#hatch45)" stroke="${NAVY}" stroke-width="1.8" />
    <ellipse cx="265" cy="400" rx="119" ry="18" fill="${PAPER}" stroke="${COBALT}" stroke-width="1.8" />
    <rect x="226" y="135" width="78" height="12" rx="4" fill="url(#brass)" stroke="${NAVY}" stroke-width="1.8" />
    <!-- Condenser helical coil tube -->
    <rect x="365" y="165" width="44" height="235" rx="22" fill="${PAPER}" stroke="${NAVY}" stroke-width="2.1" />
    <path d="M 295 185 C 340 185, 387 185, 387 205 C 368 220, 406 235, 387 250 C 368 265, 406 280, 387 295 C 368 310, 406 325, 387 340 C 368 355, 406 370, 387 385" fill="none" stroke="${COBALT}" stroke-width="2.2" />
    ${brassNode(387, 165, 7)}
    ${brassNode(387, 400, 7)}

    <!-- Molecular hexagonal ring lattice -->
    ${hexRing(590, 235, 62, true)}
    ${hexRing(697, 235, 62, false)}
    ${hexRing(643, 328, 62, true)}
    <line x1="590" y1="173" x2="590" y2="132" stroke="${NAVY}" stroke-width="2.2" />
    <line x1="751" y1="204" x2="792" y2="180" stroke="${NAVY}" stroke-width="2.2" />
    <line x1="697" y1="359" x2="740" y2="384" stroke="${NAVY}" stroke-width="2.2" />
    ${brassNode(590, 132, 8.5)}
    ${brassNode(792, 180, 8.5)}
    ${brassNode(740, 384, 8.5)}
    ${brassNode(536, 266, 7)}

    <!-- Optical refraction prism (right) -->
    <polygon points="955,215 845,445 1065,445" fill="url(#hatchCross)" stroke="${NAVY}" stroke-width="2.6" />
    <line x1="775" y1="365" x2="902" y2="326" stroke="${NAVY}" stroke-width="2.4" />
    <line x1="902" y1="326" x2="1008" y2="326" stroke="${COBALT}" stroke-width="2" />
    <line x1="1008" y1="326" x2="1135" y2="285" stroke="${COBALT}" stroke-width="2" />
    <line x1="1008" y1="326" x2="1135" y2="338" stroke="${COBALT}" stroke-width="1.8" />
    <line x1="1008" y1="326" x2="1135" y2="392" stroke="${COBALT}" stroke-width="1.6" stroke-dasharray="5 4" />
    ${brassNode(955, 215, 8)}
  `,

  'editorial-how-scoring-works.jpg': () => `
    <!-- Precision metrological balance scale + Gaussian bell curve + 60-tick chronometer ring -->
    <circle cx="600" cy="335" r="245" fill="none" stroke="${COBALT}" stroke-width="1.3" />
    <circle cx="600" cy="335" r="210" fill="none" stroke="${COBALT}" stroke-width="1" stroke-dasharray="5 5" />
    ${tickRing(600, 335, 245, 60, 7, 15, 5)}

    <!-- Gaussian bell curve construction envelope across sheet -->
    <path d="M 95 535 C 285 535, 430 510, 495 335 C 545 195, 655 195, 705 335 C 770 510, 915 535, 1105 535" fill="url(#hatchBack45)" stroke="${COBALT}" stroke-width="2.4" />
    <line x1="80" y1="535" x2="1120" y2="535" stroke="${NAVY}" stroke-width="2.4" />
    <line x1="600" y1="95" x2="600" y2="565" stroke="${COBALT}" stroke-width="1.3" stroke-dasharray="6 5" />

    <!-- Central metrological balance pedestal & beam -->
    <polygon points="530,535 670,535 650,505 550,505" fill="url(#hatchCross)" stroke="${NAVY}" stroke-width="2.2" />
    <polygon points="582,505 618,505 609,195 591,195" fill="url(#brass)" stroke="${NAVY}" stroke-width="2.2" />
    <polygon points="600,138 589,195 611,195" fill="${PAPER}" stroke="${NAVY}" stroke-width="2" />

    <!-- Slightly tilted precision beam showing positive vs negative-marking counterweight -->
    <g transform="rotate(-5 600 198)">
      <polygon points="315,198 600,182 885,198 600,212" fill="${PAPER}" stroke="${NAVY}" stroke-width="2.3" />
      ${brassNode(600, 197, 14)}
      ${brassNode(320, 198, 8)}
      ${brassNode(880, 198, 8)}

      <!-- Left scale pan & brass weights -->
      <line x1="320" y1="198" x2="265" y2="385" stroke="${NAVY}" stroke-width="1.8" />
      <line x1="320" y1="198" x2="375" y2="385" stroke="${NAVY}" stroke-width="1.8" />
      <path d="M 248 385 L 392 385 A 75 34 0 0 1 248 385 Z" fill="url(#hatch45)" stroke="${NAVY}" stroke-width="2.2" />
      <rect x="288" y="347" width="32" height="38" rx="3" fill="url(#brass)" stroke="${NAVY}" stroke-width="1.8" />
      <rect x="326" y="359" width="24" height="26" rx="2" fill="url(#brass)" stroke="${NAVY}" stroke-width="1.8" />

      <!-- Right scale pan & counterweight -->
      <line x1="880" y1="198" x2="825" y2="385" stroke="${NAVY}" stroke-width="1.8" />
      <line x1="880" y1="198" x2="935" y2="385" stroke="${NAVY}" stroke-width="1.8" />
      <path d="M 808 385 L 952 385 A 75 34 0 0 1 808 385 Z" fill="url(#hatch45)" stroke="${NAVY}" stroke-width="2.2" />
      <circle cx="880" cy="366" r="18" fill="url(#brass)" stroke="${NAVY}" stroke-width="1.8" />
    </g>

    <!-- Stepped precision bars on flanks -->
    <rect x="125" y="445" width="36" height="90" fill="url(#hatch45)" stroke="${NAVY}" stroke-width="1.8" />
    <rect x="173" y="395" width="36" height="140" fill="url(#hatch45)" stroke="${NAVY}" stroke-width="1.8" />
    <rect x="991" y="425" width="36" height="110" fill="url(#hatch45)" stroke="${NAVY}" stroke-width="1.8" />
    <rect x="1039" y="468" width="36" height="67" fill="url(#hatch45)" stroke="${NAVY}" stroke-width="1.8" />
  `,

  'editorial-editorial-standards.jpg': () => `
    <!-- Dual independent brass compasses verifying a Euclidean triangle-in-circle construction + inspection loupe -->
    <line x1="80" y1="338" x2="1120" y2="338" stroke="${COBALT}" stroke-width="1.2" stroke-dasharray="6 5" />
    <line x1="600" y1="68" x2="600" y2="608" stroke="${COBALT}" stroke-width="1.2" stroke-dasharray="6 5" />

    <!-- Concentric Euclidean verification circles -->
    <circle cx="600" cy="338" r="228" fill="none" stroke="${COBALT}" stroke-width="1.4" />
    <circle cx="600" cy="338" r="168" fill="${PAPER}" stroke="${NAVY}" stroke-width="2.4" />
    <circle cx="600" cy="338" r="84" fill="none" stroke="${COBALT}" stroke-width="1.6" stroke-dasharray="5 4" />

    <!-- Inscribed equilateral triangle & medians (independent proof) -->
    <polygon points="600,170 745,422 455,422" fill="url(#hatch45)" stroke="${NAVY}" stroke-width="2.6" />
    <polygon points="600,506 745,254 455,254" fill="none" stroke="${COBALT}" stroke-width="1.8" />
    <line x1="600" y1="170" x2="600" y2="422" stroke="${NAVY}" stroke-width="1.5" stroke-dasharray="4 4" />
    <line x1="455" y1="422" x2="672" y2="296" stroke="${NAVY}" stroke-width="1.5" stroke-dasharray="4 4" />
    <line x1="745" y1="422" x2="528" y2="296" stroke="${NAVY}" stroke-width="1.5" stroke-dasharray="4 4" />

    <!-- Inspection loupe outer double ring -->
    <circle cx="600" cy="338" r="192" fill="none" stroke="${NAVY}" stroke-width="5" />
    <circle cx="600" cy="338" r="185" fill="none" stroke="#C8902D" stroke-width="2.5" />

    <!-- Left independent brass compass converging on vertex (455, 422) -->
    <g>
      <polygon points="245,135 262,130 455,422 446,425" fill="url(#brass)" stroke="${NAVY}" stroke-width="2" />
      <polygon points="245,135 228,142 155,495 168,498" fill="url(#brass)" stroke="${NAVY}" stroke-width="2" />
      <line x1="202" y1="305" x2="352" y2="282" stroke="${NAVY}" stroke-width="3" />
      <rect x="236" y="96" width="18" height="38" rx="3" fill="url(#brass)" stroke="${NAVY}" stroke-width="1.8" />
      ${brassNode(245, 138, 15)}
    </g>

    <!-- Right independent brass compass converging on vertex (745, 422) -->
    <g>
      <polygon points="955,135 938,130 745,422 754,425" fill="url(#brass)" stroke="${NAVY}" stroke-width="2" />
      <polygon points="955,135 972,142 1045,495 1032,498" fill="url(#brass)" stroke="${NAVY}" stroke-width="2" />
      <line x1="998" y1="305" x2="848" y2="282" stroke="${NAVY}" stroke-width="3" />
      <rect x="946" y="96" width="18" height="38" rx="3" fill="url(#brass)" stroke="${NAVY}" stroke-width="1.8" />
      ${brassNode(955, 138, 15)}
    </g>

    <!-- Verified focal vertices -->
    ${brassNode(600, 170, 9.5)}
    ${brassNode(455, 422, 9.5)}
    ${brassNode(745, 422, 9.5)}
    ${brassNode(600, 338, 8.5)}
  `,

  'editorial-exam-bocconi-online-test.jpg': () => {
    // Milanese rationalist stone colonnade + 3-item forward screen frames + stopwatch dial + algebraic parabola
    let facadeBays = '';
    for (let i = 0; i < 4; i++) {
      const bx = 92 + i * 92;
      facadeBays += `
        <rect x="${bx}" y="175" width="76" height="370" fill="${PAPER}" stroke="${NAVY}" stroke-width="2" />
        <rect x="${bx + 12}" y="200" width="52" height="72" fill="url(#hatch45)" stroke="${NAVY}" stroke-width="1.6" />
        <rect x="${bx + 12}" y="294" width="52" height="72" fill="url(#hatch45)" stroke="${NAVY}" stroke-width="1.6" />
        <path d="M ${bx + 10} 545 L ${bx + 10} 425 A 28 28 0 0 1 ${bx + 66} 425 L ${bx + 66} 545 Z" fill="url(#hatchCross)" stroke="${NAVY}" stroke-width="1.9" />
      `;
    }
    return `
      <circle cx="855" cy="340" r="220" fill="none" stroke="${COBALT}" stroke-width="1.3" />
      ${tickRing(855, 340, 220, 60, 6, 14, 5)}

      <!-- Rationalist Milanese stone facade block -->
      <rect x="76" y="148" width="400" height="27" fill="url(#hatchHoriz)" stroke="${NAVY}" stroke-width="2.2" />
      <rect x="84" y="175" width="384" height="370" fill="url(#hatchHoriz)" stroke="${NAVY}" stroke-width="2.2" />
      ${facadeBays}
      ${keystone(276, 142, 28, 20, 33)}
      <line x1="60" y1="545" x2="1135" y2="545" stroke="${NAVY}" stroke-width="2.4" />

      <!-- Algebraic parabola & tangent line intersecting right dial -->
      <path d="M 555 165 Q 745 535 935 165" fill="none" stroke="${COBALT}" stroke-width="2.4" />
      <line x1="590" y1="475" x2="995" y2="210" stroke="${COBALT}" stroke-width="1.6" stroke-dasharray="6 4" />

      <!-- Three sequential forward-only frames (representing 3-per-screen structure, zero text) -->
      <g>
        <rect x="565" y="292" width="155" height="106" rx="4" fill="${PAPER}" stroke="${NAVY}" stroke-width="2.3" />
        <rect x="577" y="306" width="131" height="20" fill="url(#hatch45)" stroke="${NAVY}" stroke-width="1.3" />
        <line x1="577" y1="344" x2="695" y2="344" stroke="${NAVY}" stroke-width="1.6" />
        <line x1="577" y1="364" x2="675" y2="364" stroke="${NAVY}" stroke-width="1.6" />

        <rect x="777" y="292" width="155" height="106" rx="4" fill="${PAPER}" stroke="${NAVY}" stroke-width="2.3" />
        <rect x="789" y="306" width="131" height="20" fill="url(#hatch45)" stroke="${NAVY}" stroke-width="1.3" />
        <line x1="789" y1="344" x2="907" y2="344" stroke="${NAVY}" stroke-width="1.6" />
        <line x1="789" y1="364" x2="887" y2="364" stroke="${NAVY}" stroke-width="1.6" />

        <rect x="989" y="292" width="125" height="106" rx="4" fill="${PAPER}" stroke="${NAVY}" stroke-width="2.3" />
        <rect x="1001" y="306" width="101" height="20" fill="url(#hatchBack45)" stroke="${COBALT}" stroke-width="1.3" />
        <line x1="1001" y1="344" x2="1095" y2="344" stroke="${NAVY}" stroke-width="1.6" />
        <line x1="1001" y1="364" x2="1078" y2="364" stroke="${NAVY}" stroke-width="1.6" />

        <!-- Unidirectional forward connectors -->
        <line x1="720" y1="345" x2="777" y2="345" stroke="${NAVY}" stroke-width="2.4" />
        <polygon points="777,345 765,339 765,351" fill="${NAVY}" />
        <line x1="932" y1="345" x2="989" y2="345" stroke="${NAVY}" stroke-width="2.4" />
        <polygon points="989,345 977,339 977,351" fill="${NAVY}" />

        ${brassNode(642, 292, 8)}
        ${brassNode(855, 292, 9.5)}
        ${brassNode(1051, 292, 8)}
      </g>
    `;
  },

  'editorial-exam-bocconi-master.jpg': () => {
    // Rotunda cupola cross-section + structured quantitative matrix + strategic game-theory branches
    let matrixCells = '';
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        const mx = 595 + c * 62;
        const my = 248 + r * 62;
        const fill = (r + c) % 2 === 0 ? 'url(#hatch45)' : PAPER;
        matrixCells += `<rect x="${mx}" y="${my}" width="54" height="54" fill="${fill}" stroke="${NAVY}" stroke-width="1.8" />`;
      }
    }
    return `
      <circle cx="315" cy="340" r="225" fill="none" stroke="${COBALT}" stroke-width="1.3" />
      <circle cx="880" cy="340" r="205" fill="none" stroke="${COBALT}" stroke-width="1.1" stroke-dasharray="5 5" />
      <line x1="65" y1="545" x2="1135" y2="545" stroke="${NAVY}" stroke-width="2.4" />

      <!-- Rotunda dome in architectural elevation/section -->
      <path d="M 155 320 A 160 155 0 0 1 475 320 Z" fill="url(#hatchCross)" stroke="${NAVY}" stroke-width="2.4" />
      <path d="M 185 320 A 130 125 0 0 1 445 320 Z" fill="${PAPER}" stroke="${NAVY}" stroke-width="1.9" />
      <rect x="288" y="122" width="54" height="45" fill="${PAPER}" stroke="${NAVY}" stroke-width="2" />
      <polygon points="315,92 284,122 346,122" fill="url(#brass)" stroke="${NAVY}" stroke-width="2" />
      <rect x="138" y="320" width="354" height="24" fill="${PAPER}" stroke="${NAVY}" stroke-width="2.2" />
      <!-- Drum & columns -->
      <rect x="155" y="344" width="320" height="201" fill="${PAPER}" stroke="${NAVY}" stroke-width="2.2" />
      ${[175, 238, 301, 364, 427]
        .map(
          (cx) =>
            `<rect x="${cx}" y="356" width="28" height="177" fill="url(#hatchHoriz)" stroke="${NAVY}" stroke-width="1.8" />`,
        )
        .join('')}

      <!-- Quantitative optimization matrix & contour arcs -->
      <rect x="583" y="236" width="202" height="202" fill="${PAPER}" stroke="${NAVY}" stroke-width="2.3" />
      ${matrixCells}
      <path d="M 565 180 Q 740 120 925 220" fill="none" stroke="${COBALT}" stroke-width="2" />
      <path d="M 565 495 Q 760 545 945 450" fill="none" stroke="${COBALT}" stroke-width="2" />

      <!-- Strategic decision tree on right -->
      <g stroke="${NAVY}" stroke-width="2.3" fill="none">
        <path d="M 825 337 L 945 225 L 1075 170" />
        <path d="M 945 225 L 1075 275" />
        <path d="M 825 337 L 945 450 L 1075 398" />
        <path d="M 945 450 L 1075 505" />
      </g>
      ${brassNode(825, 337, 11)}
      ${brassNode(945, 225, 9)}
      ${brassNode(945, 450, 9)}
      ${brassNode(1075, 170, 8)}
      ${brassNode(1075, 275, 8)}
      ${brassNode(1075, 398, 8)}
      ${brassNode(1075, 505, 8)}
    `;
  },

  'editorial-exam-enhanced-act.jpg': () => `
    <!-- Four-part academic blueprint united by a central 72-tick compass rose -->
    <line x1="75" y1="338" x2="1125" y2="338" stroke="${COBALT}" stroke-width="1.4" />
    <line x1="600" y1="65" x2="600" y2="610" stroke="${COBALT}" stroke-width="1.4" />
    <circle cx="600" cy="338" r="235" fill="none" stroke="${COBALT}" stroke-width="1.4" />
    <circle cx="600" cy="338" r="145" fill="${PAPER}" stroke="${NAVY}" stroke-width="2.2" />
    ${tickRing(600, 338, 235, 72, 6, 14, 6)}

    <!-- Central geometric 8-point compass star -->
    <polygon points="600,205 628,310 733,338 628,366 600,471 572,366 467,338 572,310" fill="url(#hatch45)" stroke="${NAVY}" stroke-width="2.2" />
    <polygon points="600,245 618,320 693,338 618,356 600,431 582,356 507,338 582,320" fill="url(#brass)" stroke="${NAVY}" stroke-width="1.9" />
    ${brassNode(600, 338, 12)}

    <!-- Top-left: Open codex book pages -->
    <g transform="translate(135,115)">
      <path d="M 0 25 Q 85 5 165 28 L 165 168 Q 85 145 0 165 Z" fill="${PAPER}" stroke="${NAVY}" stroke-width="2.2" />
      <path d="M 165 28 Q 245 5 330 25 L 330 165 Q 245 145 165 168 Z" fill="${PAPER}" stroke="${NAVY}" stroke-width="2.2" />
      ${[52, 74, 96, 118, 140]
        .map(
          (ly) =>
            `<line x1="24" y1="${ly}" x2="142" y2="${ly}" stroke="${NAVY}" stroke-width="1.4" /><line x1="188" y1="${ly}" x2="306" y2="${ly}" stroke="${NAVY}" stroke-width="1.4" />`,
        )
        .join('')}
      ${brassNode(165, 28, 7)}
    </g>

    <!-- Bottom-left: Coordinate parabola & inscribed Euclidean triangle -->
    <g transform="translate(135,382)">
      <rect x="0" y="0" width="290" height="175" fill="${PAPER}" stroke="${NAVY}" stroke-width="1.8" />
      <polygon points="35,150 145,25 255,150" fill="url(#hatch45)" stroke="${NAVY}" stroke-width="2.1" />
      <path d="M 30 30 Q 145 195 260 30" fill="none" stroke="${COBALT}" stroke-width="2.3" />
      ${brassNode(145, 25, 7.5)}
      ${brassNode(35, 150, 6.5)}
      ${brassNode(255, 150, 6.5)}
    </g>

    <!-- Top-right: Erlenmeyer laboratory flask & orbital ellipses -->
    <g transform="translate(885,195)">
      <ellipse cx="75" cy="20" rx="115" ry="42" transform="rotate(28 75 20)" fill="none" stroke="${COBALT}" stroke-width="1.6" />
      <ellipse cx="75" cy="20" rx="115" ry="42" transform="rotate(-28 75 20)" fill="none" stroke="${COBALT}" stroke-width="1.6" />
      <path d="M 55 -55 L 55 -10 L 5 95 L 145 95 L 95 -10 L 95 -55 Z" fill="${PAPER}" stroke="${NAVY}" stroke-width="2.3" />
      <polygon points="21,62 129,62 145,95 5,95" fill="url(#hatchBack45)" stroke="${NAVY}" stroke-width="1.6" />
      ${brassNode(75, -55, 7)}
    </g>

    <!-- Bottom-right: Stepped scientific data columns & trend curve -->
    <g transform="translate(795,385)">
      <line x1="0" y1="170" x2="295" y2="170" stroke="${NAVY}" stroke-width="2.2" />
      <rect x="24" y="108" width="42" height="62" fill="url(#hatch45)" stroke="${NAVY}" stroke-width="1.9" />
      <rect x="86" y="74" width="42" height="96" fill="url(#hatch45)" stroke="${NAVY}" stroke-width="1.9" />
      <rect x="148" y="92" width="42" height="78" fill="url(#hatchCross)" stroke="${NAVY}" stroke-width="1.9" />
      <rect x="210" y="34" width="42" height="136" fill="url(#hatch45)" stroke="${NAVY}" stroke-width="1.9" />
      <polyline points="45,96 107,60 169,78 231,20" fill="none" stroke="${COBALT}" stroke-width="2.2" />
      ${brassNode(231, 20, 8)}
      ${brassNode(107, 60, 6.5)}
    </g>
  `,

  'editorial-exam-politecnico-di-torino-til.jpg': () => `
    <!-- Turin Mole-inspired spire cupola + classical portico bay + isometric 3D technical projection + drafting tools -->
    <circle cx="335" cy="315" r="230" fill="none" stroke="${COBALT}" stroke-width="1.3" />
    <circle cx="855" cy="335" r="195" fill="none" stroke="${COBALT}" stroke-width="1.1" stroke-dasharray="5 5" />
    <line x1="65" y1="555" x2="1135" y2="555" stroke="${NAVY}" stroke-width="2.4" />

    <!-- Iconic Turin Mole Antonelliana-inspired curved pavilion dome & spire -->
    <line x1="335" y1="68" x2="335" y2="145" stroke="${NAVY}" stroke-width="3" />
    ${brassNode(335, 76, 9)}
    <polygon points="315,185 355,185 343,132 327,132" fill="url(#brass)" stroke="${NAVY}" stroke-width="2" />
    <rect x="296" y="185" width="78" height="42" fill="${PAPER}" stroke="${NAVY}" stroke-width="2" />
    <!-- Concave four-sided dome profile -->
    <path d="M 175 375 Q 255 315 296 227 L 374 227 Q 415 315 495 375 Z" fill="url(#hatchCross)" stroke="${NAVY}" stroke-width="2.5" />
    <path d="M 235 375 Q 285 315 312 227 L 358 227 Q 385 315 435 375 Z" fill="${PAPER}" stroke="${NAVY}" stroke-width="1.8" />
    <!-- Colonnade loggia & base -->
    <rect x="160" y="375" width="350" height="22" fill="${PAPER}" stroke="${NAVY}" stroke-width="2.2" />
    ${classicalArchBay(170, 555, 165, 95, 52, true)}
    ${classicalArchBay(335, 555, 165, 95, 52, true)}

    <!-- Isometric axonometric projection block (right) -->
    <g transform="translate(835,310)">
      <!-- Top face -->
      <polygon points="0,-135 145,-60 0,15 -145,-60" fill="${PAPER}" stroke="${NAVY}" stroke-width="2.3" />
      <!-- Left face -->
      <polygon points="-145,-60 0,15 0,165 -145,90" fill="url(#hatch45)" stroke="${NAVY}" stroke-width="2.3" />
      <!-- Right face -->
      <polygon points="145,-60 0,15 0,165 145,90" fill="url(#hatchBack45)" stroke="${NAVY}" stroke-width="2.3" />
      <!-- Stepped cutout -->
      <polygon points="0,-65 72,-28 0,10 -72,-28" fill="url(#brass)" stroke="${NAVY}" stroke-width="1.9" />
      <!-- Isometric cobalt axes -->
      <line x1="0" y1="15" x2="0" y2="-185" stroke="${COBALT}" stroke-width="1.8" stroke-dasharray="5 4" />
      <line x1="0" y1="15" x2="195" y2="-86" stroke="${COBALT}" stroke-width="1.8" stroke-dasharray="5 4" />
      <line x1="0" y1="15" x2="-195" y2="-86" stroke="${COBALT}" stroke-width="1.8" stroke-dasharray="5 4" />
      ${brassNode(0, -135, 7.5)}
      ${brassNode(145, -60, 7.5)}
      ${brassNode(-145, -60, 7.5)}
    </g>

    <!-- 45-degree drafting set-square -->
    <polygon points="555,555 735,555 555,375" fill="${PAPER}" stroke="${NAVY}" stroke-width="2.2" />
    <polygon points="585,528 672,528 585,441" fill="none" stroke="${NAVY}" stroke-width="1.6" />
  `,

  'editorial-exam-cisia-tolc.jpg': () => `
    <!-- Three interconnected Italian cloister arches: Engineering gear, Economics curves, Pharmacy molecule -->
    <circle cx="600" cy="335" r="248" fill="none" stroke="${COBALT}" stroke-width="1.3" />
    <circle cx="280" cy="355" r="145" fill="none" stroke="${COBALT}" stroke-width="1.1" stroke-dasharray="5 5" />
    <circle cx="920" cy="355" r="145" fill="none" stroke="${COBALT}" stroke-width="1.1" stroke-dasharray="5 5" />
    <line x1="65" y1="548" x2="1135" y2="548" stroke="${NAVY}" stroke-width="2.5" />

    <!-- Three grand cloister arches -->
    ${classicalArchBay(120, 548, 320, 195, 112, true)}
    ${classicalArchBay(440, 548, 320, 195, 112, true)}
    ${classicalArchBay(760, 548, 320, 195, 112, true)}

    <!-- Arch 1 interior: Engineering precision gear -->
    <path d="${gearPath(280, 405, 68, 54, 20, 14)}" fill="url(#hatch45)" fill-rule="evenodd" stroke="${NAVY}" stroke-width="2" />
    ${brassNode(280, 405, 9)}

    <!-- Arch 2 interior: Economics supply & demand curves -->
    <line x1="528" y1="485" x2="678" y2="485" stroke="${NAVY}" stroke-width="2" />
    <line x1="528" y1="485" x2="528" y2="325" stroke="${NAVY}" stroke-width="2" />
    <path d="M 538 345 Q 595 415 668 468" fill="none" stroke="${NAVY}" stroke-width="2.5" />
    <path d="M 538 468 Q 595 415 668 342" fill="none" stroke="${COBALT}" stroke-width="2.5" />
    ${brassNode(600, 408, 9)}

    <!-- Arch 3 interior: Chemistry / Pharmacy hexagonal rings -->
    ${hexRing(895, 388, 38, true)}
    ${hexRing(952, 421, 38, false)}
    ${brassNode(895, 350, 7.5)}
    ${brassNode(985, 440, 7.5)}
  `,

  'editorial-exam-cisia-cent-s.jpg': () => {
    // 6-sector radial scientific compass uniting Reading, Math, Logic, Biology, Chemistry, Physics
    const sectors = Array.from({ length: 6 }, (_, i) => {
      const a = (i * Math.PI) / 3;
      const x2 = 600 + 245 * Math.cos(a);
      const y2 = 338 + 245 * Math.sin(a);
      const nx = 600 + 215 * Math.cos(a + Math.PI / 6);
      const ny = 338 + 215 * Math.sin(a + Math.PI / 6);
      return `<line x1="600" y1="338" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${COBALT}" stroke-width="1.5" stroke-dasharray="6 4" />${brassNode(nx, ny, 8)}`;
    }).join('');

    return `
      <circle cx="600" cy="338" r="250" fill="none" stroke="${NAVY}" stroke-width="2.2" />
      <circle cx="600" cy="338" r="215" fill="none" stroke="${COBALT}" stroke-width="1.4" />
      <circle cx="600" cy="338" r="126" fill="none" stroke="${COBALT}" stroke-width="1.2" stroke-dasharray="5 5" />
      <polygon points="600,222 622,300 700,280 644,338 700,396 622,376 600,454 578,376 500,396 556,338 500,280 578,300" fill="url(#hatch45)" stroke="${NAVY}" stroke-width="2" />
      <circle cx="600" cy="338" r="64" fill="url(#hatchCross)" stroke="${NAVY}" stroke-width="2.3" />
      <circle cx="600" cy="338" r="38" fill="${PAPER}" stroke="${NAVY}" stroke-width="2" />
      ${tickRing(600, 338, 250, 60, 6, 13, 5)}
      ${sectors}
      ${brassNode(600, 338, 13)}

      <!-- Left flank: True 3-4-5 Pythagorean tangent to circle + open codex -->
      <g transform="translate(145,175)">
        <circle cx="95" cy="95" r="65" fill="url(#hatch45)" stroke="${NAVY}" stroke-width="2.2" />
        <line x1="95" y1="95" x2="134" y2="43" stroke="${NAVY}" stroke-width="1.6" stroke-dasharray="4 3" />
        <line x1="54" y1="-17" x2="214" y2="103" stroke="${COBALT}" stroke-width="2.4" />
        ${brassNode(95, 95, 7)}
        ${brassNode(134, 43, 7.5)}
      </g>
      <g transform="translate(135,425)">
        <path d="M 0 15 Q 55 0 110 18 L 110 105 Q 55 88 0 102 Z" fill="${PAPER}" stroke="${NAVY}" stroke-width="2" />
        <path d="M 110 18 Q 165 0 220 15 L 220 102 Q 165 88 110 105 Z" fill="${PAPER}" stroke="${NAVY}" stroke-width="2" />
        <line x1="18" y1="42" x2="92" y2="42" stroke="${NAVY}" stroke-width="1.4" />
        <line x1="18" y1="64" x2="92" y2="64" stroke="${NAVY}" stroke-width="1.4" />
        <line x1="128" y1="42" x2="202" y2="42" stroke="${NAVY}" stroke-width="1.4" />
        <line x1="128" y1="64" x2="202" y2="64" stroke="${NAVY}" stroke-width="1.4" />
      </g>

      <!-- Right flank: Tetrahedral chemistry lattice + inclined plane mechanics + cell ring -->
      <g transform="translate(885,135)">
        ${hexRing(85, 75, 52, true)}
        ${hexRing(165, 122, 52, false)}
        ${brassNode(85, 23, 8)}
        ${brassNode(210, 148, 8)}
      </g>
      <g transform="translate(865,395)">
        <polygon points="0,135 235,135 235,20" fill="url(#hatch45)" stroke="${NAVY}" stroke-width="2.3" />
        <g transform="translate(115,78) rotate(-26)">
          <rect x="-26" y="-36" width="52" height="36" fill="url(#brass)" stroke="${NAVY}" stroke-width="2" />
        </g>
      </g>
    `;
  },

  'editorial-exam-imat.jpg': () => {
    // Italian anatomical theatre perspective arches framing a central DNA double helix + cellular & orbital geometry
    const rungs: string[] = [];
    const strandA: string[] = [];
    const strandB: string[] = [];
    for (let i = 0; i <= 28; i++) {
      const t = i / 28;
      const y = 105 + t * 465;
      const phase = t * Math.PI * 3.2;
      const x1 = 600 + 68 * Math.sin(phase);
      const x2 = 600 - 68 * Math.sin(phase);
      strandA.push(`${i === 0 ? 'M' : 'L'} ${x1.toFixed(1)} ${y.toFixed(1)}`);
      strandB.push(`${i === 0 ? 'M' : 'L'} ${x2.toFixed(1)} ${y.toFixed(1)}`);
      if (i % 2 === 1) {
        rungs.push(
          `<line x1="${x1.toFixed(1)}" y1="${y.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y.toFixed(1)}" stroke="${NAVY}" stroke-width="2" />`,
          brassNode((x1 + x2) / 2 + (x1 - x2) * 0.18, y, 5.2),
        );
      }
    }

    return `
      <circle cx="600" cy="338" r="235" fill="none" stroke="${COBALT}" stroke-width="1.4" />
      <ellipse cx="600" cy="338" rx="265" ry="95" transform="rotate(24 600 338)" fill="none" stroke="${COBALT}" stroke-width="1.3" stroke-dasharray="6 4" />
      <ellipse cx="600" cy="338" rx="265" ry="95" transform="rotate(-24 600 338)" fill="none" stroke="${COBALT}" stroke-width="1.3" stroke-dasharray="6 4" />
      <line x1="65" y1="565" x2="1135" y2="565" stroke="${NAVY}" stroke-width="2.4" />

      <!-- Left & right Italian anatomical theatre colonnade bays -->
      ${classicalArchBay(85, 565, 185, 195, 62, true)}
      ${classicalArchBay(270, 565, 155, 195, 48, false)}
      ${classicalArchBay(775, 565, 155, 195, 48, false)}
      ${classicalArchBay(930, 565, 185, 195, 62, true)}

      <!-- Central vertical DNA double-helix ribbon -->
      ${rungs.join('')}
      <path d="${strandA.join(' ')}" fill="none" stroke="${NAVY}" stroke-width="7.5" stroke-linecap="round" />
      <path d="${strandA.join(' ')}" fill="none" stroke="${PAPER}" stroke-width="3.6" stroke-linecap="round" />
      <path d="${strandB.join(' ')}" fill="none" stroke="${COBALT}" stroke-width="6.5" stroke-linecap="round" />
      <path d="${strandB.join(' ')}" fill="none" stroke="${PAPER}" stroke-width="2.6" stroke-linecap="round" />
      ${brassNode(600, 105, 8)}
      ${brassNode(600, 570, 8)}
    `;
  },
};

const RAW_FILE_PREFIXES: Record<string, string> = {
  'editorial-course-bocconi.jpg': 'editorial_course_bocconi_',
  'editorial-course-bocconi-master.jpg': 'editorial_course_bocconi_master_',
  'editorial-course-cent-s.jpg': 'editorial_course_cent_s_',
  'editorial-course-gmat.jpg': 'editorial_course_gmat_',
  'editorial-course-gre.jpg': 'editorial_course_gre_',
  'editorial-course-imat.jpg': 'editorial_course_imat_',
  'editorial-course-polito-physics-ii.jpg': 'editorial_course_polito_physics_ii_',
  'editorial-exam-digital-sat.jpg': 'editorial_exam_digital_sat_',
  'editorial-exam-gmat.jpg': 'editorial_exam_gmat_',
  'editorial-exam-gre.jpg': 'editorial_exam_gre_',
  'editorial-exam-lsat.jpg': 'editorial_exam_lsat_',
};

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
  const rawArg = process.argv.find((a) => a.startsWith('--raw-dir='));
  const rawDir = rawArg ? rawArg.slice('--raw-dir='.length) : null;

  const browser = await launch();
  try {
    const page = await browser.newPage({ viewport: { width: 1200, height: 675 } });
    let resizedCount = 0;

    if (rawDir && fs.existsSync(rawDir)) {
      const files = fs.readdirSync(rawDir);
      for (const [targetName, prefix] of Object.entries(RAW_FILE_PREFIXES)) {
        const match = files.filter((f) => f.startsWith(prefix) && f.endsWith('.jpg')).sort().at(-1);
        if (!match) continue;
        const b64 = fs.readFileSync(path.join(rawDir, match)).toString('base64');
        await page.setContent(
          `<!doctype html><html><body style="margin:0;width:1200px;height:675px;overflow:hidden;background:${PAPER}"><img src="data:image/jpeg;base64,${b64}" style="width:1200px;height:675px;object-fit:cover;display:block" /></body></html>`,
          { waitUntil: 'load' },
        );
        await page.screenshot({ path: path.join(OUT_DIR, targetName), type: 'jpeg', quality: 86 });
        resizedCount++;
      }
    }

    let renderedCount = 0;
    for (const [targetName, renderBody] of Object.entries(PLATES)) {
      await page.setContent(wrapBlueprintHtml(renderBody()), { waitUntil: 'load' });
      await page.screenshot({ path: path.join(OUT_DIR, targetName), type: 'jpeg', quality: 88 });
      renderedCount++;
    }

    console.log(
      `Editorial SEO illustrations ready in public/seo: ${resizedCount} normalised from raw sources, ${renderedCount} rendered from architectural SVG plates (1200×675 JPEG).`,
    );
  } finally {
    await browser.close();
  }
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
