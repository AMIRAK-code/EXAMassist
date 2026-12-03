import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { courseLessons, coursePath, getCourse, lessonPath, listCourses, slidesPath } from '@/lib/courses/catalogue';
import { getSlideDeck } from '@/lib/courses/slide-data';
import { courseLangs } from '@/lib/courses/languages';
import { getHub } from '@/lib/exams/registry';
import { freeTestPath } from '@/lib/billing/config';
import { CONTENT_LANG, pageAlternates } from '@/i18n/alternates';
import { localizePath, type Locale } from '@/i18n/locales';
import { SITE, absoluteUrl, shareImages, siteUrl } from '@/lib/site';
import { pageTitle } from '@/lib/seo/title';
import { InlineMarkdown, Markdown } from '@/components/content';
import { SlideDeckViewer } from '@/components/courses/slide-deck-viewer';
import { Breadcrumbs, ButtonLink, Card, Container, PageHeader } from '@/components/ui';
import { JsonLd, breadcrumbSchema, slideDeckSchema } from '@/components/seo/json-ld';
import { SeoFigure } from '@/components/seo/seo-figure';
import { seoEditorialForCourse } from '@/lib/seo/visuals';

type Props = { params: Promise<{ locale: string; course: string }> };

/* Prerendered at build time so the 70-slide Markdown and KaTeX never run on the Worker. */
export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return listCourses()
    .filter((course) => Boolean(course.slideDeckSummary))
    .flatMap((course) => courseLangs(course.slug).map((locale) => ({ locale, course: course.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, course: slug } = await params;
  const course = getCourse(slug, locale);
  const summary = course?.slideDeckSummary;
  if (!course || !summary) return {};
  const alternates = await pageAlternates(params, slidesPath(course));
  return {
    title: pageTitle(summary.metaTitle, course.shortTitle),
    description: summary.description,
    alternates,
    openGraph: {
      type: 'article',
      url: alternates.canonical,
      title: `${summary.metaTitle} | ${SITE.shortName}`,
      description: summary.description,
      images: shareImages(`course-${course.slug}`, summary.title),
    },
  };
}

export default async function CourseSlidesPage({ params }: Props) {
  const { locale, course: slug } = await params;
  setRequestLocale(locale);
  const course = getCourse(slug, locale);
  const deck = getSlideDeck(slug, locale);
  if (!course || !deck) notFound();

  const lang = course.lang ?? CONTENT_LANG;
  const t = await getTranslations('courses');
  const hub = course.hubSlug ? getHub(course.hubSlug) : undefined;
  const lessons = courseLessons(course);
  const lessonBySlug = new Map(lessons.map((l) => [l.slug, l]));
  const unitTitleBySlug = new Map(course.units.map((u) => [u.slug, u.title]));

  const path = slidesPath(course);
  const url = (await pageAlternates(params, path)).canonical;
  const trail = [
    { href: '/', label: t('breadcrumbs.home') },
    { href: '/courses', label: t('breadcrumbs.courses') },
    { href: coursePath(course), label: course.title },
    { label: deck.title },
  ];
  const ldTrail = trail.map((crumb) => (crumb.href ? { ...crumb, href: localizePath(crumb.href, locale as Locale) } : crumb));

  const units = course.units
    .map((u) => {
      const unitSlides = deck.slides.filter((s) => s.unitSlug === u.slug);
      return unitSlides.length > 0
        ? { slug: u.slug, title: u.title, firstPage: unitSlides[0].page, count: unitSlides.length }
        : null;
    })
    .filter((u): u is NonNullable<typeof u> => u !== null);

  const renderedSlides = deck.slides.map((slide) => {
    const paired = slide.lessonSlug ? lessonBySlug.get(slide.lessonSlug) : undefined;
    return {
      page: slide.page,
      slug: slide.slug,
      unitSlug: slide.unitSlug,
      unitTitle: unitTitleBySlug.get(slide.unitSlug) ?? slide.unitSlug,
      lessonHref: paired ? lessonPath(course, paired) : null,
      lessonTitle: paired ? paired.title : null,
      title: slide.title,
      subtitle: slide.subtitle,
      titleNode: <InlineMarkdown source={slide.title} />,
      subtitleNode: <InlineMarkdown source={slide.subtitle} />,
      bodyNode: <Markdown source={slide.bodyMd} className="prose-academic" />,
      keyBoxNode: <Markdown source={slide.keyBoxMd} className="prose-academic" />,
      notesNode: <Markdown source={slide.notesMd} className="prose-academic" />,
    };
  });

  return (
    <Container>
      <JsonLd
        data={[
          breadcrumbSchema(siteUrl(), ldTrail),
          slideDeckSchema({
            siteUrl: siteUrl(),
            url,
            name: deck.title,
            description: deck.description,
            courseUrl: absoluteUrl(localizePath(coursePath(course), (course.lang ?? 'en') as Locale)),
            courseName: course.title,
            slideCount: deck.slides.length,
            teaches: course.units.map((u) => u.title),
            datePublished: course.publishedOn,
            dateModified: deck.updatedOn,
            image: [`/seo/editorial-course-${course.slug}.jpg`, `/og/course-${course.slug}.png`],
          }),
        ]}
      />
      <div className="print:hidden">
        <Breadcrumbs trail={trail} />
      </div>

      <div lang={lang}>
        <div className="max-w-3xl print:mb-6">
          <PageHeader
            eyebrow={t('slides.eyebrow', { count: deck.slides.length, exam: hub?.label ?? course.examPublisher })}
            title={deck.title}
            lead={deck.description}
          >
            <div className="mt-4 flex flex-wrap gap-3 print:hidden">
              <ButtonLink href={coursePath(course)} variant="secondary">
                {t('slides.backToCourse')}
              </ButtonLink>
              {hub ? (
                <ButtonLink href={`/exams/${hub.slug}`} variant="secondary">
                  {t('course.examGuide', { exam: hub.label })}
                </ButtonLink>
              ) : null}
              {course.examKeys[0] ? (
                <ButtonLink href={freeTestPath(course.examKeys[0])}>{t('course.freeDiagnostic')}</ButtonLink>
              ) : null}
            </div>
          </PageHeader>
          <div className="print:hidden">
            <SeoFigure visual={seoEditorialForCourse(course.slug, lang)} />
            <Markdown source={deck.introMd} className="prose-academic mb-8 font-serif" />
          </div>
        </div>

        <SlideDeckViewer
          slides={renderedSlides}
          units={units}
          courseTitle={course.title}
          labels={{
            slideOf: t.raw('slides.slideOf') as string,
            previous: t('slides.previous'),
            next: t('slides.next'),
            deckMode: t('slides.deckMode'),
            allSlidesMode: t.raw('slides.allSlidesMode') as string,
            printDeck: t.raw('slides.printDeck') as string,
            showNotes: t('slides.showNotes'),
            hideNotes: t('slides.hideNotes'),
            fullscreen: t('slides.fullscreen'),
            exitFullscreen: t('slides.exitFullscreen'),
            jumpToSlide: t('slides.jumpToSlide'),
            allUnits: t('slides.allUnits'),
            keyRuleHeading: t('slides.keyRuleHeading'),
            studyNotesHeading: t('slides.studyNotesHeading'),
            pairedLesson: t('slides.pairedLesson'),
            keyboardHint: t('slides.keyboardHint'),
          }}
        />

        <Card className="mt-10 max-w-3xl print:hidden">
          <h2 className="font-heading text-lg font-semibold">{t('course.practiseTitle')}</h2>
          <p className="mt-1 text-sm text-ink-muted">{t('course.practiseBody')}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            {course.examKeys[0] ? (
              <ButtonLink href={freeTestPath(course.examKeys[0])}>{t('course.freeDiagnostic')}</ButtonLink>
            ) : null}
            <ButtonLink href={coursePath(course)} variant="secondary">
              {t('slides.backToCourse')}
            </ButtonLink>
          </div>
        </Card>
      </div>
    </Container>
  );
}
