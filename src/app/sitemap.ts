import type { MetadataRoute } from 'next';
import { EXAM_HUBS, getConfigsForHub } from '@/lib/exams/registry';
import { BOCCONI_HUB_SLUG, bocconiLandingUpdatedOn } from '@/lib/exams/bocconi-landing';
import { hubUpdatedOn } from '@/lib/exams/hub-content';
import { absoluteUrl, indexingEnabled } from '@/lib/site';
import { listGuides } from '@/lib/content/guides';
import { courseLessons, coursePath, courseUpdatedOn, isCanonicalLesson, lessonPath, listCourses, slidesPath } from '@/lib/courses/catalogue';
import { PAGE_DATES } from '@/lib/content/page-dates';
import { pageSeoImagePaths } from '@/lib/seo/visuals';
import { contentLocales, languageAlternates } from '@/i18n/alternates';

/**
 * XML sitemap.
 *
 * Contains only pages that are genuinely public, indexable and useful. A
 * sitemap does not cause indexing, and listing private or thin pages here
 * would be both useless and misleading.
 *
 * lastModified uses the real verification or publication date of the content.
 * Inventing a fresh date to look current is exactly the freshness abuse we
 * refuse to do.
 */
/*
 * Rendered per request, never prerendered: whether this deployment may be
 * indexed is a runtime setting (SEARCH_INDEXING_ENABLED, a Worker var), and a
 * file baked at build time would keep whatever the build machine had.
 */
export const dynamic = 'force-dynamic';

export default function sitemap(): MetadataRoute.Sitemap {
  if (!indexingEnabled()) return [];

  const hubs = EXAM_HUBS.map((hub) => {
    // The date the exam facts were last verified, or the hub's own content
    // last changed (src/lib/exams/hub-content.ts): real dates, never "now".
    const verified = hubUpdatedOn(hub.slug, latest(getConfigsForHub(hub.slug).map((config) => config.verifiedOn)));
    const hubDate = hub.slug === BOCCONI_HUB_SLUG ? bocconiLandingUpdatedOn('en') : verified;
    return { hub, verified, hubDate };
  });
  const guides = listGuides();

  // A listing page changes when what it lists changes.
  const examsDate = latest(hubs.map((h) => h.hubDate));
  const guidesDate = latest(guides.map((g) => g.updatedOn));
  const courses = listCourses();
  const coursesDate = latest(courses.map(courseUpdatedOn));
  const homeDate = latest([PAGE_DATES.home.updated, examsDate, guidesDate]);

  const entries: MetadataRoute.Sitemap = [
    page('/', homeDate, 'weekly', 1),
    page('/exams', examsDate, 'weekly', 0.9),
    page('/guides', guidesDate, 'weekly', 0.7),
    page('/courses', coursesDate, 'weekly', 0.8),
    page('/pricing', PAGE_DATES.pricing.updated, 'monthly', 0.6),
    page('/about/editorial-standards', PAGE_DATES.editorialStandards.updated, 'monthly', 0.5),
    page('/about/how-scoring-works', PAGE_DATES.howScoringWorks.updated, 'monthly', 0.5),
    page('/about/support', PAGE_DATES.support.updated, 'monthly', 0.4),
    page('/about/privacy', PAGE_DATES.privacy.updated, 'yearly', 0.3),
    page('/about/terms', PAGE_DATES.terms.updated, 'yearly', 0.3),
  ];

  for (const { hub, verified, hubDate } of hubs) {
    entries.push(page(`/exams/${hub.slug}`, hubDate, 'monthly', 0.9), page(`/exams/${hub.slug}/format`, verified, 'monthly', 0.8));
  }

  for (const guide of guides) {
    entries.push(page(`/guides/${guide.slug}`, guide.updatedOn, 'monthly', 0.7));
  }

  // A lesson's date is when its independent check was recorded, or the course's own date if later.
  // A lesson shared word for word with an earlier course is listed once, at that course's copy.
  for (const course of courses) {
    entries.push(page(coursePath(course), courseUpdatedOn(course), 'monthly', 0.8));
    if (course.slideDeckSummary) {
      entries.push(page(slidesPath(course), latest([course.updatedOn, course.slideDeckSummary.updatedOn]), 'monthly', 0.8));
    }
    for (const lesson of courseLessons(course).filter((lesson) => isCanonicalLesson(course, lesson))) {
      entries.push(page(lessonPath(course, lesson), latest([course.updatedOn, lesson.review.independentCheckOn ?? undefined]), 'monthly', 0.6));
    }
  }

  return entries.flatMap(inEveryLanguage);
}

type Entry = MetadataRoute.Sitemap[number];

/**
 * Every language has its own address (src/i18n/routing.ts), so each page is
 * listed once per language, and every entry names all of them (hreflang and
 * x-default), exactly as the pages do (src/i18n/alternates.ts). A page is
 * listed only in the languages its content exists in: once, at its English
 * address, when its content exists only in English.
 */
function inEveryLanguage(entry: Entry): Entry[] {
  const path = new URL(entry.url).pathname;
  const locales = contentLocales(path);
  return locales.map((locale) => {
    const { canonical, languages } = languageAlternates(path, locale);
    const images = pageSeoImagePaths(path, locale).map(absoluteUrl);
    const { images: _baseImages, ...rest } = entry;
    return {
      ...rest,
      url: canonical,
      ...(path === `/exams/${BOCCONI_HUB_SLUG}` ? { lastModified: new Date(bocconiLandingUpdatedOn(locale)) } : {}),
      alternates: { languages },
      ...(images.length > 0 ? { images } : {}),
    };
  });
}

function page(path: string, date: string | undefined, changeFrequency: Entry['changeFrequency'], priority: number): Entry {
  const images = pageSeoImagePaths(path).map(absoluteUrl);
  return {
    url: absoluteUrl(path),
    ...(date ? { lastModified: new Date(`${date}T00:00:00Z`) } : {}),
    changeFrequency,
    priority,
    ...(images.length > 0 ? { images } : {}),
  };
}

/** The latest of some YYYY-MM-DD dates, or undefined when there are none. */
function latest(dates: Array<string | undefined>): string | undefined {
  return dates.filter((d): d is string => Boolean(d)).sort().at(-1);
}
