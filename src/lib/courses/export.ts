import { canonicalLessonPaths, lessonLang, listCourses } from './index';
import type { Course, CourseLang, CourseSlideDeck, Lesson } from './types';
import type { CourseData, CourseOf, LessonEntry } from './view';

/**
 * The published courses as data for the app (view.ts says why): the light
 * catalogue, with each lesson's title, summary, minutes, practice link, review
 * record and language, or the full lessons as well. Runs in Node only
 * (scripts/export-courses.ts, tests), never in the app.
 */
export function courseData(mode: 'light'): CourseData<LessonEntry>;
export function courseData(mode: 'full'): CourseData<Lesson & LessonEntry>;
export function courseData(mode: 'light' | 'full'): CourseData {
  const lesson = (source: Lesson): LessonEntry => {
    const lang = lessonLang(source);
    if (mode === 'full') return { ...source, lang };
    const { slug, title, metaTitle, summary, minutes, practice, review } = source;
    return { slug, title, ...(metaTitle ? { metaTitle } : {}), summary, minutes, practice, review, lang };
  };
  const course = (source: Course): CourseOf<LessonEntry> => {
    const { translations: _translations, units, slideDeck, ...rest } = source;
    const slideDeckSummary =
      slideDeck && slideDeck.slides.length > 0
        ? {
            slideCount: slideDeck.slides.length,
            title: slideDeck.title,
            metaTitle: slideDeck.metaTitle,
            description: slideDeck.description,
            updatedOn: slideDeck.updatedOn,
          }
        : undefined;
    return {
      ...rest,
      ...(slideDeckSummary ? { slideDeckSummary } : {}),
      units: units.map((unit) => ({ ...unit, lessons: unit.lessons.map(lesson) })),
    };
  };
  const courses = listCourses();
  const canonical = Object.fromEntries([...canonicalLessonPaths(courses)].filter(([path, target]) => path !== target));
  return {
    courses: courses.map((source) => ({
      course: course(source),
      translations: Object.fromEntries(
        Object.entries(source.translations ?? {}).map(([lang, version]) => [lang, course(version!)]),
      ) as Partial<Record<Exclude<CourseLang, 'en'>, CourseOf<LessonEntry>>>,
    })),
    canonical,
  };
}

/** Full slide decks keyed by course slug (and `slug:lang` for translations), exported to .course-data/slides.json. */
export function slideDeckData(): Record<string, CourseSlideDeck> {
  const out: Record<string, CourseSlideDeck> = {};
  for (const course of listCourses()) {
    if (course.slideDeck && course.slideDeck.slides.length > 0) {
      out[course.slug] = course.slideDeck;
    }
    for (const [lang, version] of Object.entries(course.translations ?? {})) {
      if (version?.slideDeck && version.slideDeck !== course.slideDeck && version.slideDeck.slides.length > 0) {
        out[`${course.slug}:${lang}`] = version.slideDeck;
      }
    }
  }
  return out;
}
