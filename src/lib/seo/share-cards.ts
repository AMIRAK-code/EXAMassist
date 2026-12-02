import { EXAM_HUBS, getConfigsForHub, getHub } from '@/lib/exams/registry';
import { listGuides } from '@/lib/content/guides';
import { courseMinutes, lessonCount, listCourses } from '@/lib/courses/catalogue';

/**
 * What each share image says. scripts/og-images.ts draws one 1200 × 630 card
 * per entry into public/og/<key>.png, and pages point at them through
 * shareImages() in src/lib/site.ts.
 *
 * Every card carries the independence notice in short: an image shared on its
 * own must not read as the test maker's.
 */
export interface ShareCard {
  key: string;
  eyebrow: string;
  title: string;
  /** Short factual pills shown above the footer (e.g. sections, timing, lessons). */
  chips?: string[];
  /** Blueprint sheet tag in the top-right corner. */
  sheetCode?: string;
  footnote: string;
}

export function shareCards(): ShareCard[] {
  const hubs = [...EXAM_HUBS].sort((a, b) => a.order - b.order);
  const guides = listGuides();
  const courses = listCourses();

  return [
    {
      key: 'site',
      eyebrow: hubs.map((hub) => hub.label).join(' · '),
      title: 'Admission test preparation, verified against official sources',
      chips: [`${hubs.length} exam hubs`, `${courses.length} free courses`, 'Original reviewed bank'],
      sheetCode: 'SHEET 00 / INDEX',
      footnote: 'Independent of every test maker',
    },
    ...hubs.map((hub, idx) => {
      const configs = getConfigsForHub(hub.slug);
      const primary = configs[0];
      const totalMins = primary?.sections.reduce((sum, s) => sum + (s.officialTimeMinutes ?? 0), 0) ?? 0;
      const chips: string[] = [];
      if (configs.length > 1) chips.push(`${configs.length} test variants`);
      else if (primary) chips.push(`${primary.sections.length} ${primary.sections.length === 1 ? 'section' : 'sections'}`);
      if (totalMins > 0 && configs.length === 1) chips.push(`${totalMins} min official time`);
      if (primary) {
        chips.push(
          primary.scoring.pointsIncorrect < 0
            ? `Penalty ${primary.scoring.pointsIncorrect} wrong`
            : 'No wrong-answer penalty',
        );
      }
      return {
        key: `exam-${hub.slug}`,
        eyebrow:
          hub.slug === 'bocconi-online-test'
            ? 'Practice questions · free test · official rules'
            : 'Format · timing · scoring · practice',
        title:
          hub.slug === 'bocconi-online-test'
            ? `${hub.name} preparation`
            : `${hub.name}: format, timing and scoring`,
        chips,
        sheetCode: `EXAM ${String(idx + 1).padStart(2, '0')} / ${hub.label.toUpperCase()}`,
        footnote: `Independent · not affiliated with ${hub.publisherShort ?? hub.publisher}`,
      };
    }),
    ...guides.map((guide, idx) => {
      const hub = getHub(guide.hubSlug);
      const chips = [
        `${guide.readingMinutes} min read`,
        `${guide.sources.length} official ${guide.sources.length === 1 ? 'source' : 'sources'}`,
        ...(guide.samples ? ['Worked sample items'] : ['Verified rules']),
      ];
      return {
        key: `guide-${guide.slug}`,
        eyebrow: hub ? `Editorial guide · ${hub.name}` : 'Editorial guide',
        title: guide.title,
        chips,
        sheetCode: `GUIDE ${String(idx + 1).padStart(2, '0')}`,
        footnote: hub ? `Independent · not affiliated with ${hub.publisherShort ?? hub.publisher}` : 'Independent of every test maker',
      };
    }),
    ...courses.map((course, idx) => {
      const hub = course.hubSlug ? getHub(course.hubSlug) : undefined;
      const hours = Math.max(1, Math.round(courseMinutes(course) / 60));
      const publisher = hub ? (hub.publisherShort ?? hub.publisher) : course.examPublisher;
      return {
        key: `course-${course.slug}`,
        eyebrow: `Free study course · ${hub?.label ?? course.shortTitle}`,
        title: course.title,
        chips: [
          `${course.units.length} ${course.units.length === 1 ? 'unit' : 'units'}`,
          `${lessonCount(course)} lessons`,
          `~${hours} hr self-paced · Free`,
        ],
        sheetCode: `COURSE ${String(idx + 1).padStart(2, '0')}`,
        footnote: publisher ? `Independent · not affiliated with ${publisher}` : 'Independent of every test maker',
      };
    }),
  ];
}
