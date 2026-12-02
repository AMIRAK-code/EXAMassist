import fs from 'node:fs';
import path from 'node:path';
import type { CourseSlideDeck } from './types';

/**
 * Build-time reader for full course slide decks (.course-data/slides.json),
 * keeping slide Markdown out of the Cloudflare Worker bundle just like
 * lesson-data.ts does for lessons.
 */
let decks: Record<string, CourseSlideDeck> | undefined;

function load(): Record<string, CourseSlideDeck> {
  if (decks) return decks;
  const file = path.join(process.cwd(), '.course-data', 'slides.json');
  if (!fs.existsSync(file)) {
    throw new Error(`${file} is missing: run npx tsx scripts/export-courses.ts (npm run build and npm run dev do).`);
  }
  decks = JSON.parse(fs.readFileSync(file, 'utf8')) as Record<string, CourseSlideDeck>;
  return decks;
}

export function getSlideDeck(courseSlug: string, locale?: string): CourseSlideDeck | undefined {
  const all = load();
  return (locale && locale !== 'en' ? all[`${courseSlug}:${locale}`] : undefined) ?? all[courseSlug];
}
