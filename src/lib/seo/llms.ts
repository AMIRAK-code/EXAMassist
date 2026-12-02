import { contentLocales } from '@/i18n/alternates';
import { DEFAULT_LOCALE, LOCALE_INFO, localizePath, type Locale } from '@/i18n/locales';
import { TRANSLATED_COURSES } from '@/lib/courses/languages';
import { EXAM_HUBS, getConfigsForHub } from '@/lib/exams/registry';
import { listGuides } from '@/lib/content/guides';
import { canonicalLessonPath, courseLessons, coursePath, lessonCount, listCourses, slidesPath } from '@/lib/courses/catalogue';
import { INDEPENDENCE_NOTICE, SITE, absoluteUrl } from '@/lib/site';
import { SUPPORT } from '@/lib/support';

/**
 * /llms.txt (https://llmstxt.org): a plain Markdown map of the public pages
 * for AI tools and agents that look for one.
 *
 * Google says it uses no such file and that one neither helps nor harms
 * (docs/research/seo-and-crawler-policy.md, checklist item 19); some other
 * tools do read it. Nothing on the site may claim it earns AI citations. It is
 * built from the same registry and guides as the sitemap, so it cannot list a
 * page the sitemap does not, or drift from the pages' own titles.
 */
export function llmsTxt(): string {
  const hubs = [...EXAM_HUBS].sort((a, b) => a.order - b.order);
  const link = (label: string, path: string, note: string) => `- [${label}](${absoluteUrl(path)}): ${note}`;

  const localizedHubLinks = hubs.flatMap((hub) =>
    contentLocales(`/exams/${hub.slug}`)
      .filter((locale) => locale !== DEFAULT_LOCALE)
      .map((locale) =>
        link(
          `${hub.name} (${LOCALE_INFO[locale].nativeName})`,
          localizePath(`/exams/${hub.slug}`, locale),
          `complete preparation guide and exam details in ${LOCALE_INFO[locale].englishName}.`,
        ),
      ),
  );
  const localizedCourseLinks = listCourses().flatMap((course) =>
    (TRANSLATED_COURSES[course.slug] ?? []).flatMap((lang) => {
      const locale = lang as Locale;
      return [
        link(
          `${course.title} (${LOCALE_INFO[locale].nativeName})`,
          localizePath(coursePath(course), locale),
          `free structured course in ${LOCALE_INFO[locale].englishName}.`,
        ),
        ...(course.slideDeckSummary
          ? [
              link(
                `${course.title} slides (${LOCALE_INFO[locale].nativeName})`,
                localizePath(slidesPath(course), locale),
                `free printable slide deck in ${LOCALE_INFO[locale].englishName}.`,
              ),
            ]
          : []),
      ];
    }),
  );

  return [
    `# ${SITE.name}`,
    '',
    `> ${SITE.description} Also known as ${SITE.alternateNames.slice(0, -1).join(', ')} and ${SITE.alternateNames.at(-1)}.`,
    '',
    INDEPENDENCE_NOTICE,
    '',
    'Each exam page and format guide says when its facts were last checked against the test maker. Registration, dates and fees change: confirm them with the test maker.',
    '',
    '## Exams',
    '',
    ...hubs.map((hub) => link(hub.name, `/exams/${hub.slug}`, hub.tagline)),
    '',
    '## Format and scoring guides',
    '',
    ...hubs.map((hub) => {
      const verifiedOn = getConfigsForHub(hub.slug)[0]?.verifiedOn;
      const checked = verifiedOn ? `, verified against ${hub.publisher} on ${verifiedOn}` : '';
      return link(
        `${hub.name} format and scoring guide`,
        `/exams/${hub.slug}/format`,
        `sections, question counts, timing, navigation rules, calculator policy and scoring${checked}.`,
      );
    }),
    '',
    '## Guides',
    '',
    ...listGuides().map((guide) => link(guide.title, `/guides/${guide.slug}`, guide.description)),
    '',
    '## Courses',
    '',
    // Names no exam itself, so it never falls behind the list of courses that follows.
    link('Courses', '/courses', `${listCourses().length} free, structured courses with worked examples, common traps and quick checks, each listed below with its lessons.`),
    ...listCourses().flatMap((course) => [
      link(course.title, coursePath(course), `${course.description} ${lessonCount(course)} lessons.`),
      ...(course.slideDeckSummary
        ? [`  ${link(course.slideDeckSummary.title, slidesPath(course), course.slideDeckSummary.description)}`]
        : []),
      ...courseLessons(course).map((lesson) => `  ${link(lesson.title, canonicalLessonPath(course, lesson), lesson.summary)}`),
    ]),
    '',
    '## Multilingual exam hubs and Italian courses',
    '',
    ...localizedHubLinks,
    ...localizedCourseLinks,
    '',
    `## About ${SITE.name}`,
    '',
    link('Editorial standards', '/about/editorial-standards', 'how the practice questions are written, independently solved and checked before publication.'),
    link('How scoring works', '/about/how-scoring-works', 'what a practice score means, and what it cannot tell you about an official score.'),
    link('Support', '/about/support', `how to reach the team: support mail is answered by a person, not by an AI agent, within ${SUPPORT.firstReplyBusinessDays === 1 ? 'one business day' : `${SUPPORT.firstReplyBusinessDays} business days`}.`),
    '',
    '## Optional',
    '',
    link('Pricing', '/pricing', 'plans and prices.'),
    link('Privacy', '/about/privacy', 'what is collected and why.'),
    link('Terms', '/about/terms', 'terms of use.'),
    '',
  ].join('\n');
}
