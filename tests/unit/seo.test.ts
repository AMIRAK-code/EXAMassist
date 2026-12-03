import fs from 'node:fs';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { GET as llmsTxtRoute } from '@/app/llms.txt/route';
import robots from '@/app/robots';
import sitemap from '@/app/sitemap';
import { courseListSchema, organizationSchema, webSiteSchema } from '@/components/seo/json-ld';
import { listGuides } from '@/lib/content/guides';
import { courseLessons, coursePath, isCanonicalLesson, lessonPath, listCourses, slidesPath } from '@/lib/courses';
import { TRANSLATED_COURSES } from '@/lib/courses/languages';
import { EXAM_HUBS, getConfigsForHub } from '@/lib/exams/registry';
import { hubContent, listHubContent, listHubTranslations } from '@/lib/exams/hub-content';
import { TITLE_BUDGET, pageTitle, renderedTitle } from '@/lib/seo/title';
import { SITE as SITE_CONFIG, googleSiteVerification } from '@/lib/site';
import { LOCALES, localizePath, splitLocale } from '@/i18n/locales';
import { isEnglishOnlyPath, pageAlternates } from '@/i18n/alternates';

/**
 * What search engines are told in production: robots.txt, the sitemap and the
 * Search Console token. Both files read the environment when they are
 * requested, so the tests set it the way the Worker does.
 */

const SITE = 'https://uniexamer.com';
const PRIVATE = ['/api/', '/attempt/', '/dashboard', '/account', '/study-plan', '/admin', '/practice/', '/start/', '/free-test/', '/checkout'];
const saved = { ...process.env };

function production() {
  process.env.NEXT_PUBLIC_SITE_URL = SITE;
  process.env.SEARCH_INDEXING_ENABLED = 'true';
}

beforeEach(() => {
  process.env = { ...saved };
});
afterEach(() => {
  process.env = { ...saved };
});

type Rule = { userAgent?: string | string[]; allow?: string | string[]; disallow?: string | string[] };
const list = (value: string | string[] | undefined) => (value === undefined ? [] : Array.isArray(value) ? value : [value]);
const groupFor = (rules: Rule[], agent: string) => rules.find((r) => list(r.userAgent).includes(agent));

/** Pages translated in full, body included: one address per language. */
const TRANSLATED = [
  '/', '/exams', '/guides', '/courses', '/pricing',
  '/exams/bocconi-online-test', '/exams/cisia-cent-s', '/exams/imat', '/exams/digital-sat', '/exams/gre',
  '/about/editorial-standards', '/about/how-scoring-works', '/about/privacy', '/about/support', '/about/terms',
];
/** Pages translated into some languages only: one address per language their body exists in. */
// A lesson shared word for word with an earlier course is listed once, at that course's copy.
const COURSE_PAGES = listCourses().map((course) => ({
  langs: ['en', ...(TRANSLATED_COURSES[course.slug] ?? [])],
  paths: [
    coursePath(course),
    ...(course.slideDeck ? [slidesPath(course)] : []),
    ...courseLessons(course).filter((lesson) => isCanonicalLesson(course, lesson)).map((lesson) => lessonPath(course, lesson)),
  ],
}));
const FULL_HUBS = new Set(['bocconi-online-test', 'cisia-cent-s', 'imat', 'digital-sat', 'gre']);
const PARTLY_TRANSLATED: Record<string, string[]> = {
  '/exams/cisia-tolc': ['en', 'it'],
  '/exams/politecnico-di-torino-til': ['en', 'it'],
  // A course written in Italian too (the IMAT and CEnT-S courses) has every page in both languages.
  ...Object.fromEntries(COURSE_PAGES.filter((course) => course.langs.length > 1).flatMap((course) => course.paths.map((path) => [path, course.langs]))),
};
/** Pages whose body exists only in English, whatever the interface language: one address. */
const ENGLISH_ONLY = [
  ...EXAM_HUBS.filter((hub) => !FULL_HUBS.has(hub.slug)).map((hub) => `/exams/${hub.slug}`).filter((path) => !PARTLY_TRANSLATED[path]),
  ...EXAM_HUBS.map((hub) => `/exams/${hub.slug}/format`),
  ...listGuides().map((guide) => `/guides/${guide.slug}`),
  ...COURSE_PAGES.filter((course) => course.langs.length === 1).flatMap((course) => course.paths),
];

describe('robots.txt in production', () => {
  it('lets every crawler that falls back to * (Googlebot, bingbot) reach public pages, and keeps it out of private ones', () => {
    production();
    const result = robots();
    const star = groupFor(result.rules as Rule[], '*')!;
    expect(list(star.allow)).toContain('/');
    for (const path of PRIVATE) expect(list(star.disallow)).toContain(path);
    // No group is named for Googlebot or bingbot, so they follow *.
    expect(groupFor(result.rules as Rule[], 'Googlebot')).toBeUndefined();
    expect(groupFor(result.rules as Rule[], 'bingbot')).toBeUndefined();

    const blocked = (path: string) => list(star.disallow).some((prefix) => path.startsWith(prefix));
    for (const path of ['/', '/exams', '/exams/bocconi-online-test', '/exams/digital-sat/format', '/guides', '/guides/lsat-without-logic-games', '/about/privacy', '/pricing']) {
      expect(blocked(path), path).toBe(false);
    }
  });

  it('points to the production sitemap', () => {
    production();
    expect(robots().sitemap).toBe(`${SITE}/sitemap.xml`);
  });

  it('names AI search, user-triggered and training crawlers, and gives each the public pages but not the private ones', () => {
    production();
    const rules = robots().rules as Rule[];
    const agents = [
      'OAI-SearchBot', 'Claude-SearchBot', 'PerplexityBot', 'ChatGPT-User', 'Claude-User',
      'GPTBot', 'ClaudeBot', 'Google-Extended', 'Applebot-Extended', 'Meta-ExternalAgent', 'MistralAI-Training',
    ];
    const star = groupFor(rules, '*')!;
    for (const agent of agents) {
      const group = groupFor(rules, agent);
      expect(group, agent).toBeDefined();
      expect(list(group!.allow), agent).toEqual(['/']);
      expect(list(group!.disallow), agent).toEqual(list(star.disallow));
    }
  });

  it('keeps crawlers out of the private areas in every language, not only at the English paths', () => {
    production();
    const star = groupFor(robots().rules as Rule[], '*')!;
    const blocked = (path: string) => list(star.disallow).some((prefix) => path.startsWith(prefix));
    for (const locale of LOCALES) {
      for (const path of ['/practice/tolc-e', '/start/tolc-e', '/free-test/tolc-e', '/checkout', '/sign-in', '/sign-up', '/account', '/attempt/1', '/dashboard']) {
        expect(blocked(localizePath(path, locale)), localizePath(path, locale)).toBe(true);
      }
      for (const path of ['/', '/exams', '/exams/cisia-tolc', '/pricing', '/guides', '/about/support']) {
        expect(blocked(localizePath(path, locale)), localizePath(path, locale)).toBe(false);
      }
    }
  });

  it('closes everything on a deployment that may not be indexed', () => {
    process.env.SEARCH_INDEXING_ENABLED = 'false';
    expect(robots().rules).toEqual([{ userAgent: '*', disallow: '/' }]);
  });
});

describe('the sitemap in production', () => {
  it('lists translated pages per language and English-only articles once', () => {
    production();
    const urls = sitemap().map((entry) => entry.url);
    expect(new Set(urls).size).toBe(urls.length);
    const expected = [
      ...TRANSLATED.flatMap((path) => LOCALES.map((locale) => localizePath(path, locale))),
      ...ENGLISH_ONLY,
      ...Object.entries(PARTLY_TRANSLATED).flatMap(([path, locales]) => locales.map((locale) => localizePath(path, locale as (typeof LOCALES)[number]))),
    ];
    expect(urls.sort()).toEqual(expected.map((path) => `${SITE}${path}`).sort());
  });

  it('names every language version, itself included, and English as x-default, on each entry', () => {
    production();
    for (const entry of sitemap()) {
      const languages = entry.alternates?.languages as Record<string, string>;
      const { path } = splitLocale(new URL(entry.url).pathname);
      const locales = ENGLISH_ONLY.includes(path) ? ['en'] : PARTLY_TRANSLATED[path] ?? [...LOCALES];
      expect(Object.keys(languages).sort(), entry.url).toEqual([...locales, 'x-default'].sort());
      expect(Object.values(languages), entry.url).toContain(entry.url);
      expect(languages['x-default'], entry.url).toBe(languages.en);
    }
  });

  it('never lists a private route', () => {
    production();
    for (const { url } of sitemap()) {
      const path = url.slice(SITE.length);
      expect(PRIVATE.some((prefix) => path.startsWith(prefix)), url).toBe(false);
    }
  });

  it('gives every entry a real date, never a future one', () => {
    production();
    const today = new Date();
    for (const entry of sitemap()) {
      expect(entry.lastModified, entry.url).toBeInstanceOf(Date);
      expect((entry.lastModified as Date).getTime(), entry.url).toBeLessThanOrEqual(today.getTime());
      expect(entry.changeFrequency, entry.url).toBeTruthy();
      expect(entry.priority, entry.url).toBeGreaterThan(0);
    }
  });

  it('dates an exam hub and its format guide by its own content or its facts check, whichever is newer', () => {
    production();
    const dated = (path: string) => (sitemap().find((entry) => entry.url === `${SITE}${path}`)!.lastModified as Date).toISOString().slice(0, 10);
    for (const [slug, content] of listHubContent()) {
      const newest = [content.updatedOn, ...getConfigsForHub(slug).map((c) => c.verifiedOn)].sort().at(-1);
      expect(dated(`/exams/${slug}`), slug).toBe(newest);
      expect(dated(`/exams/${slug}/format`), slug).toBe(newest);
    }
  });

  it('is empty on a deployment that may not be indexed', () => {
    process.env.SEARCH_INDEXING_ENABLED = 'false';
    expect(sitemap()).toEqual([]);
  });

  it('has reciprocal hreflang: every alternate is itself listed, naming the same set', () => {
    production();
    const entries = new Map(sitemap().map((entry) => [entry.url, entry.alternates?.languages as Record<string, string>]));
    for (const [ url, languages ] of entries) {
      for (const [code, href] of Object.entries(languages)) {
        expect(entries.has(href), `${url} -> ${code} ${href}`).toBe(true);
        expect(entries.get(href), `${url} -> ${code}`).toEqual(languages);
      }
    }
  });

  it('attaches real public image URLs to exam hubs, guides, courses, authority and directory pages', () => {
    production();
    const byUrl = new Map(sitemap().map((entry) => [entry.url, entry.images ?? []]));
    expect(byUrl.get(`${SITE}/exams/bocconi-online-test`)).toEqual([
      `${SITE}/seo/editorial-exam-bocconi-online-test.jpg`,
      `${SITE}/seo/exam-bocconi-online-test.png`,
      `${SITE}/og/exam-bocconi-online-test.png`,
    ]);
    expect(byUrl.get(`${SITE}/exams/bocconi-online-test/format`)).toEqual([
      `${SITE}/seo/exam-bocconi-online-test.png`,
      `${SITE}/og/exam-bocconi-online-test.png`,
    ]);
    expect(byUrl.get(`${SITE}/guides/bocconi-test-negative-marking-when-to-guess`)).toEqual([
      `${SITE}/seo/guide-bocconi-test-negative-marking-when-to-guess.png`,
      `${SITE}/og/guide-bocconi-test-negative-marking-when-to-guess.png`,
    ]);
    expect(byUrl.get(`${SITE}/courses/bocconi`)).toEqual([
      `${SITE}/seo/editorial-course-bocconi.jpg`,
      `${SITE}/seo/course-bocconi.png`,
      `${SITE}/og/course-bocconi.png`,
    ]);
    expect(byUrl.get(`${SITE}/it/courses/imat`)).toEqual([
      `${SITE}/seo/editorial-course-imat.jpg`,
      `${SITE}/og/course-imat.png`,
    ]);
    expect(byUrl.get(`${SITE}/courses/cent-s/slides`)).toEqual([
      `${SITE}/seo/editorial-course-cent-s.jpg`,
      `${SITE}/og/course-cent-s.png`,
    ]);
    expect(byUrl.get(`${SITE}/about/how-scoring-works`)).toEqual([
      `${SITE}/seo/editorial-how-scoring-works.jpg`,
      `${SITE}/og/site.png`,
    ]);
    expect(byUrl.get(`${SITE}/fr/about/editorial-standards`)).toEqual([
      `${SITE}/seo/editorial-editorial-standards.jpg`,
      `${SITE}/og/site.png`,
    ]);

    for (const [url, images] of byUrl) {
      for (const img of images) {
        expect(img.startsWith(`${SITE}/`), `${url}: ${img}`).toBe(true);
        const rel = img.slice(`${SITE}/`.length);
        expect(fs.existsSync(path.join('public', rel)), `missing file for ${img}`).toBe(true);
      }
    }
  });
});

describe('canonical and hreflang on the pages', () => {
  it('consolidates untranslated guide bodies even when their navigation is localized', async () => {
    production();
    const path = '/guides/bocconi-admission-test-sample-questions';
    for (const locale of LOCALES) {
      expect(await pageAlternates(Promise.resolve({ locale }), path)).toEqual({
        canonical: `${SITE}${path}`,
        languages: { en: `${SITE}${path}`, 'x-default': `${SITE}${path}` },
      });
    }
  });
  it('consolidates exam hubs and format guides whose details are shown in English', async () => {
    production();
    for (const path of ['/exams/gmat', '/exams/politecnico-di-torino-til/format', '/exams/bocconi-online-test/format']) {
      expect(isEnglishOnlyPath(path), path).toBe(true);
      for (const locale of LOCALES) expect((await pageAlternates(Promise.resolve({ locale }), path)).canonical).toBe(`${SITE}${path}`);
    }
    for (const path of TRANSLATED) expect(isEnglishOnlyPath(path), path).toBe(false);
  });

  it.each(['/exams/cisia-tolc', '/exams/politecnico-di-torino-til'])('gives a hub translated into some languages a canonical of its own in those, and English everywhere else: %s', async (path) => {
    production();
    expect(isEnglishOnlyPath(path)).toBe(false);
    const languages = { en: `${SITE}${path}`, it: `${SITE}/it${path}`, 'x-default': `${SITE}${path}` };
    expect(await pageAlternates(Promise.resolve({ locale: 'it' }), path)).toEqual({ canonical: `${SITE}/it${path}`, languages });
    expect(await pageAlternates(Promise.resolve({ locale: 'en' }), path)).toEqual({ canonical: `${SITE}${path}`, languages });
    for (const locale of ['tr', 'es', 'pl', 'fr']) {
      expect(await pageAlternates(Promise.resolve({ locale }), path), locale).toEqual({ canonical: `${SITE}${path}`, languages });
    }
    // Its format guide is still English only.
    expect(isEnglishOnlyPath(`${path}/format`)).toBe(true);
  });

  it('makes each language version of a translated page its own canonical, and lists them all with English as x-default', async () => {
    production();
    const italian = await pageAlternates(Promise.resolve({ locale: 'it' }), '/exams/bocconi-online-test');
    expect(italian).toEqual({
      canonical: `${SITE}/it/exams/bocconi-online-test`,
      languages: {
        en: `${SITE}/exams/bocconi-online-test`,
        it: `${SITE}/it/exams/bocconi-online-test`,
        tr: `${SITE}/tr/exams/bocconi-online-test`,
        es: `${SITE}/es/exams/bocconi-online-test`,
        pl: `${SITE}/pl/exams/bocconi-online-test`,
        fr: `${SITE}/fr/exams/bocconi-online-test`,
        'x-default': `${SITE}/exams/bocconi-online-test`,
      },
    });
    expect((await pageAlternates(Promise.resolve({ locale: 'en' }), '/')).canonical).toBe(`${SITE}/`);
    expect((await pageAlternates(Promise.resolve({ locale: 'pl' }), '/')).canonical).toBe(`${SITE}/pl`);
    // An unknown locale never reaches a page (the layout answers 404), but it would fall back to English.
    expect((await pageAlternates(Promise.resolve({ locale: 'xx' }), '/guides')).canonical).toBe(`${SITE}/guides`);
  });

  it('is what every page that sets its own canonical uses', () => {
    // A page's `alternates` replaces the layout's, so a fixed English canonical
    // here would make every translation point at the English page again.
    const pages = fs
      .readdirSync(path.join('src', 'app', '[locale]'), { recursive: true, encoding: 'utf8' })
      .filter((file) => file.endsWith('page.tsx'))
      .map((file) => path.join('src', 'app', '[locale]', file));
    const withAlternates = pages.filter((file) => /\balternates\b/.test(fs.readFileSync(file, 'utf8')));
    expect(withAlternates.length).toBeGreaterThanOrEqual(11);
    for (const file of withAlternates) {
      const source = fs.readFileSync(file, 'utf8');
      expect(source, file).toContain('pageAlternates(params');
      expect(source, file).not.toMatch(/canonical:\s*absoluteUrl/);
    }
  });
});

describe('llms.txt in production', () => {
  it('links only pages from the sitemap, and every page in it below the listings', async () => {
    production();
    const response = llmsTxtRoute();
    expect(response.status).toBe(200);
    expect(response.headers.get('content-type')).toContain('text/plain');
    const text = await response.text();
    const linked = [...text.matchAll(/\]\((https?:[^)]+)\)/g)].map((match) => match[1]);
    const allListed = sitemap().map((entry) => entry.url);
    const englishListed = allListed.filter((url) => splitLocale(new URL(url).pathname).locale === 'en');
    for (const url of linked) expect(allListed, url).toContain(url);
    const listings = ['/', '/exams', '/guides'].map((p) => `${SITE}${p}`);
    for (const url of englishListed.filter((u) => !listings.includes(u))) expect(linked, url).toContain(url);
  });

  it('names the site and its other names, and says it is independent', async () => {
    production();
    const text = await llmsTxtRoute().text();
    expect(text.startsWith('# UniExamer\n')).toBe(true);
    expect(text).toContain('Also known as Uni Examer, Examer and uniexamer.com.');
    expect(text).toContain('not affiliated with');
  });

  it('is not served on a deployment that may not be indexed', () => {
    process.env.SEARCH_INDEXING_ENABLED = 'false';
    expect(llmsTxtRoute().status).toBe(404);
  });
});

describe('site name and course carousel in structured data', () => {
  it('offers the two-word spelling, the former name and the domain as alternate names, and nothing else', () => {
    expect(SITE_CONFIG.alternateNames).toEqual(['Uni Examer', 'Examer', 'uniexamer.com']);
    expect(webSiteSchema(SITE, 'UniExamer', ['Examer', 'uniexamer.com']).alternateName).toEqual(['Examer', 'uniexamer.com']);
    expect(webSiteSchema(SITE, 'UniExamer', ['Uni Examer'], 'University test prep').description).toBe('University test prep');
    expect(organizationSchema(SITE, 'UniExamer', 'd', ['Examer']).alternateName).toEqual(['Examer']);
    expect(organizationSchema(SITE, 'UniExamer', 'd').logo).toBe(`${SITE}/brand/uniexamer-symbol.png`);
    expect(webSiteSchema(SITE, 'UniExamer')).not.toHaveProperty('alternateName');
    expect(webSiteSchema(SITE, 'UniExamer')).not.toHaveProperty('description');
  });

  it('builds a numbered ItemList for the courses summary carousel', () => {
    expect(courseListSchema([`${SITE}/courses/bocconi`, `${SITE}/courses/imat`])).toEqual({
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, url: `${SITE}/courses/bocconi` },
        { '@type': 'ListItem', position: 2, url: `${SITE}/courses/imat` },
      ],
    });
  });

  it('keeps home, directory, courses index and exam hub titles within the 60-character budget', () => {
    for (const locale of LOCALES) {
      const common = JSON.parse(fs.readFileSync(path.resolve(`messages/${locale}/common.json`), 'utf8')) as { site: { tagline: string } };
      const exams = JSON.parse(fs.readFileSync(path.resolve(`messages/${locale}/exams.json`), 'utf8')) as {
        index: { metaTitle: string };
        hub: { bocconiMetaTitle: string; metaTitle: string };
      };
      const courses = JSON.parse(fs.readFileSync(path.resolve(`messages/${locale}/courses.json`), 'utf8')) as { index: { meta: { title: string } } };
      expect(`${SITE_CONFIG.name} — ${common.site.tagline}`.length, `${locale} home`).toBeLessThanOrEqual(TITLE_BUDGET);
      expect(renderedTitle(pageTitle(exams.index.metaTitle)).length, `${locale} exams index`).toBeLessThanOrEqual(TITLE_BUDGET);
      expect(renderedTitle(pageTitle(exams.hub.bocconiMetaTitle)).length, `${locale} bocconi hub`).toBeLessThanOrEqual(TITLE_BUDGET);
      expect(renderedTitle(pageTitle(courses.index.meta.title)).length, `${locale} courses index`).toBeLessThanOrEqual(TITLE_BUDGET);
    }
    const enHubTemplate = (JSON.parse(fs.readFileSync(path.resolve('messages/en/exams.json'), 'utf8')) as { hub: { metaTitle: string } }).hub.metaTitle;
    for (const hub of EXAM_HUBS.filter((h) => h.slug !== 'bocconi-online-test')) {
      const title = hubContent(hub.slug)?.metaTitle ?? enHubTemplate.replace('{name}', hub.name);
      expect(renderedTitle(pageTitle(title)).length, hub.slug).toBeLessThanOrEqual(TITLE_BUDGET);
    }
    for (const [slug, locale, content] of listHubTranslations()) {
      expect(renderedTitle(pageTitle(content.metaTitle)).length, `${slug} ${locale}`).toBeLessThanOrEqual(TITLE_BUDGET);
    }
  });
});

describe('Search Console verification token', () => {
  it('takes the bare token or the whole tag Search Console shows', () => {
    expect(googleSiteVerification({ GOOGLE_SITE_VERIFICATION: 'abcDEF123_-xyz789' })).toBe('abcDEF123_-xyz789');
    expect(
      googleSiteVerification({ GOOGLE_SITE_VERIFICATION: '<meta name="google-site-verification" content="abcDEF123_-xyz789" />' }),
    ).toBe('abcDEF123_-xyz789');
  });

  it('emits nothing when unset, and refuses anything that is not token-shaped', () => {
    expect(googleSiteVerification({})).toBeNull();
    expect(googleSiteVerification({ GOOGLE_SITE_VERIFICATION: '  ' })).toBeNull();
    expect(googleSiteVerification({ GOOGLE_SITE_VERIFICATION: '"><script>alert(1)</script>' })).toBeNull();
  });
});
