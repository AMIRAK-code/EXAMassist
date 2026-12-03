import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { courseLessons, courseMinutes, coursePath, courseUpdatedOn, getCourse, lessonCount, lessonLang, lessonPath, listCourses, slidesPath } from '@/lib/courses/catalogue';
import { getHub } from '@/lib/exams/registry';
import { freeTestPath } from '@/lib/billing/config';
import { CONTENT_LANG, pageAlternates } from '@/i18n/alternates';
import { CourseProgressSummary, LessonDoneTick } from '@/components/courses/interactive';
import { courseLangs } from '@/lib/courses/languages';
import { localizePath, type Locale } from '@/i18n/locales';
import { SITE, absoluteUrl, shareImages, siteUrl } from '@/lib/site';
import { pageTitle } from '@/lib/seo/title';
import { Markdown } from '@/components/content';
import { CourseMindMap } from '@/components/courses/course-mind-map';
import { Breadcrumbs, ButtonLink, Card, Container, PageHeader } from '@/components/ui';
import { JsonLd, breadcrumbSchema, courseSchema } from '@/components/seo/json-ld';
import { SeoFigure } from '@/components/seo/seo-figure';
import { seoEditorialForCourse, seoVisualForCourse } from '@/lib/seo/visuals';

type Props = { params: Promise<{ locale: string; course: string }> };

/* Rendered at build time, like the lessons ([lesson]/page.tsx says why). */
export const dynamic = 'force-static';

/* Only in the languages the course is written in, as its lessons ([lesson]/page.tsx). */
export const dynamicParams = false;

// Every param, the language included: the build does not hand this page the layout's languages.
export function generateStaticParams() {
  return listCourses().flatMap((course) => courseLangs(course.slug).map((locale) => ({ locale, course: course.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, course: slug } = await params;
  const course = getCourse(slug, locale);
  if (!course) return {};
  const alternates = await pageAlternates(params, coursePath(course));
  return {
    title: pageTitle(course.metaTitle),
    description: course.description,
    alternates,
    openGraph: {
      url: alternates.canonical,
      title: `${course.metaTitle} | ${SITE.shortName}`,
      description: course.description,
      images: shareImages(`course-${course.slug}`, course.title),
    },
  };
}

export default async function CoursePage({ params }: Props) {
  const { locale, course: slug } = await params;
  setRequestLocale(locale);
  // The course in this locale's language when it is written in it (the IMAT course in Italian), else in its own.
  const course = getCourse(slug, locale);
  if (!course) notFound();
  const lang = course.lang ?? CONTENT_LANG;

  const t = await getTranslations('courses');
  const hub = course.hubSlug ? getHub(course.hubSlug) : undefined;
  const lessons = courseLessons(course);
  const url = (await pageAlternates(params, coursePath(course))).canonical;
  const trail = [
    { href: '/', label: t('breadcrumbs.home') },
    { href: '/courses', label: t('breadcrumbs.courses') },
    { label: course.title },
  ];
  const ldTrail = trail.map((crumb) => (crumb.href ? { ...crumb, href: localizePath(crumb.href, locale as Locale) } : crumb));
  const summary = t('course.summary', {
    units: course.units.length,
    lessons: lessonCount(course),
    hours: Math.max(1, Math.round(courseMinutes(course) / 60)),
  });

  return (
    <Container>
      <JsonLd
        data={[
          breadcrumbSchema(siteUrl(), ldTrail),
          courseSchema({
            siteUrl: siteUrl(),
            url,
            name: course.title,
            description: course.description,
            about: hub?.name ?? course.title,
            dateModified: courseUpdatedOn(course),
            minutes: courseMinutes(course),
            syllabus: course.units.map((unit) => ({ name: unit.title, description: unit.summary })),
            lessons: [
              ...(course.slideDeckSummary
                ? [{ name: course.slideDeckSummary.title, url: absoluteUrl(slidesPath(course)) }]
                : []),
              ...lessons.map((lesson) => ({ name: lesson.title, url: absoluteUrl(lessonPath(course, lesson)) })),
            ],
            image:
              lang === 'en'
                ? [`/seo/editorial-course-${course.slug}.jpg`, `/seo/course-${course.slug}.png`, `/og/course-${course.slug}.png`]
                : [`/seo/editorial-course-${course.slug}.jpg`, `/og/course-${course.slug}.png`],
          }),
        ]}
      />
      <Breadcrumbs trail={trail} />

      <div lang={lang} className="max-w-3xl">
        <PageHeader eyebrow={t('course.eyebrow', { exam: hub?.label ?? course.examPublisher })} title={course.title} lead={course.description}>
          <p className="text-sm text-ink-subtle">{summary}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            {lessons[0] ? <ButtonLink href={lessonPath(course, lessons[0])}>{t('course.start')}</ButtonLink> : null}
            {course.slideDeckSummary ? (
              <ButtonLink href={slidesPath(course)} variant="secondary">
                {t('course.openSlides', { count: course.slideDeckSummary.slideCount })}
              </ButtonLink>
            ) : null}
            {hub ? (
              <ButtonLink href={`/exams/${hub.slug}`} variant="secondary">
                {t('course.examGuide', { exam: hub.label })}
              </ButtonLink>
            ) : null}
          </div>
        </PageHeader>

        <SeoFigure visual={seoEditorialForCourse(course.slug, lang)} />

        <Markdown source={course.introMd} className="prose-academic font-serif" />

        {course.slideDeckSummary ? (
          <Card className="mt-6">
            <p className="eyebrow">{t('slides.eyebrow', { count: course.slideDeckSummary.slideCount, exam: hub?.label ?? course.examPublisher })}</p>
            <h2 className="mt-1 font-heading text-lg font-semibold">{course.slideDeckSummary.title}</h2>
            <p className="mt-1 text-sm text-ink-muted">{course.slideDeckSummary.description}</p>
            <div className="mt-4">
              <ButtonLink href={slidesPath(course)} size="sm">
                {t('course.openSlides', { count: course.slideDeckSummary.slideCount })}
              </ButtonLink>
            </div>
          </Card>
        ) : null}

        {course.interactive ? (
          <div className="mt-6">
            <CourseProgressSummary
              course={course.slug}
              lessons={lessons.map((lesson) => lesson.slug)}
              label={t('course.progress')}
              empty={t('course.progressEmpty')}
            />
          </div>
        ) : null}
      </div>

      {course.mindMap ? (
        <section aria-labelledby="course-map" className="mt-12">
          <h2 id="course-map" className="font-heading text-2xl font-semibold">
            {t('mindMap.title')}
          </h2>
          <p className="mt-1 max-w-3xl text-ink-muted">{t('mindMap.lead')}</p>
          <div className="mt-6" lang={lang}>
            <CourseMindMap
              centre={course.mindMap.centre}
              centreNote={course.mindMap.centreNote}
              branches={course.units.map((unit) => ({
                id: unit.slug,
                title: unit.title,
                note: course.mindMap?.branchNotes?.[unit.slug],
                lessons: unit.lessons.map((lesson) => ({
                  title: lesson.title,
                  href: localizePath(lessonPath(course, lesson), locale as Locale),
                  time: t('course.minutes', { minutes: lesson.minutes }),
                })),
              }))}
              labels={{
                map: t('mindMap.map', { course: course.title }),
                hint: t('mindMap.hint'),
                lessonCounts: Object.fromEntries(course.units.map((unit) => [unit.slug, t('mindMap.lessons', { count: unit.lessons.length })])),
              }}
            />
          </div>
        </section>
      ) : null}

      <section aria-labelledby="course-contents" className="mt-12">
        <h2 id="course-contents" className="font-heading text-2xl font-semibold">
          {t('course.contents')}
        </h2>
        {lang === 'en' ? <SeoFigure visual={seoVisualForCourse(course.slug)} className="mt-6 max-w-4xl" /> : null}
        <ol className="mt-6 space-y-6">
          {course.units.map((unit, unitIndex) => {
            const first = lessons.indexOf(unit.lessons[0]);
            return (
              <li key={unit.slug} id={unit.slug} className="scroll-mt-24">
                <Card as="section" className="sm:p-6">
                  <p className="eyebrow">{t('course.unit', { number: unitIndex + 1 })}</p>
                  <h3 lang={lang} className="mt-1 font-heading text-xl font-semibold">
                    {unit.title}
                  </h3>
                  <p lang={lang} className="mt-2 max-w-3xl text-ink-muted">
                    {unit.summary}
                  </p>
                  <ol className="mt-4 divide-y divide-line border-t border-line">
                    {unit.lessons.map((lesson, index) => (
                      <li key={lesson.slug} className="flex items-baseline gap-3 py-3">
                        <span className="w-7 shrink-0 text-end text-sm tabular-nums text-ink-subtle">{first + index + 1}.</span>
                        <span className="min-w-0 flex-1">
                          <Link lang={lessonLang(lesson)} href={lessonPath(course, lesson)} className="font-semibold">
                            {lesson.title}
                          </Link>
                          {course.interactive ? <LessonDoneTick course={course.slug} lesson={lesson.slug} label={t('course.done')} /> : null}
                          <span lang={lessonLang(lesson)} className="mt-0.5 block text-sm text-ink-muted">
                            {lesson.summary}
                          </span>
                        </span>
                        <span className="shrink-0 text-sm text-ink-subtle">{t('course.minutes', { minutes: lesson.minutes })}</span>
                      </li>
                    ))}
                  </ol>
                </Card>
              </li>
            );
          })}
        </ol>
      </section>

      {course.examKeys.length > 0 && (
        <Card className="mt-10">
          <h2 className="font-heading text-lg font-semibold">{t('course.practiseTitle')}</h2>
          <p className="mt-1 text-sm text-ink-muted">{t('course.practiseBody')}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <ButtonLink href={freeTestPath(course.examKeys[0])}>{t('course.freeDiagnostic')}</ButtonLink>
            <ButtonLink href="/courses" variant="secondary">
              {t('course.allCourses')}
            </ButtonLink>
          </div>
        </Card>
      )}

      <section aria-labelledby="course-sources" className="mt-10 max-w-3xl">
        <h2 id="course-sources" className="font-heading text-lg font-semibold">
          {t('course.sources')}
        </h2>
        <ol className="mt-3 space-y-2 text-sm">
          {course.sources.map((source) => (
            <li key={source.url}>
              <a href={source.url} rel="noopener noreferrer" target="_blank" lang={lang}>
                {source.label}
                <span className="sr-only"> {t('course.opensInNewTab')}</span>
              </a>{' '}
              <span className="text-ink-muted">— {source.publisher}</span>
            </li>
          ))}
        </ol>
      </section>
    </Container>
  );
}
