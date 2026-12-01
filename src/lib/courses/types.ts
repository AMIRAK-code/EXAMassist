/**
 * Study courses: teaching material laid out as course → units → lessons.
 *
 * A lesson teaches one idea the exam tests, works original examples step by
 * step, names the traps that cost marks, and ends with a short check whose
 * answers are hidden until the reader opens them. Every lesson links into
 * the matching topic practice in the app when its course has an exam bank.
 *
 * Courses are free, public pages (src/lib/billing/plans.ts, `guides`): they
 * are teaching, like the guides, and the paid part stays the practice they
 * link to. They are served as static files after a deploy
 * (src/lib/seo/static-pages.ts), so nothing on them may depend on the visitor.
 *
 * Text is Markdown with KaTeX maths ($...$ inline, $$...$$ displayed),
 * rendered by src/lib/markdown.ts. Lesson files write it with String.raw
 * (`md` below) so that TeX backslashes stay as written. Content is English,
 * except where a course carries a full translation (Course.translations: the
 * IMAT course in Italian); the interface around it is translated
 * (messages/<locale>/courses.json).
 *
 * Review states (docs/COURSE-AUTHORING.md): a lesson is drafted with AI
 * assistance, then every worked example and check question is re-solved by
 * an independent checker, which records `review.independentCheckOn`. Only a
 * lesson with that date is published. Lessons are reviewed by the UniExamer
 * education and assessment team, which the pages credit as their authors
 * (messages/<locale>/courses.json, lesson.authorship). `expertReview` stays
 * null: it would name an individual reviewer.
 */

import type { SampleQuestion } from '@/lib/content/guides';

/** Markdown with TeX: String.raw, so `\frac` stays `\frac`. */
export const md = String.raw;

export type CourseSlug = 'gre' | 'gmat' | 'bocconi' | 'bocconi-master' | 'tolc-i' | 'tolc-e' | 'tolc-f' | 'imat' | 'cent-s' | 'polito-physics-ii';

/** The languages a course's own text can be written in. */
export type CourseLang = 'en' | 'it';

/** A two-sided recall card: a cue on the front, the fact or method on the back. */
export interface Flashcard {
  /** Markdown, short: a question, term or cue. */
  front: string;
  /** Markdown: the answer, one to three sentences. */
  back: string;
}

export interface CourseSource {
  label: string;
  url: string;
  publisher: string;
}

/** Where a lesson's practice lives: /practice/<examKey>?domain=<domain>&skill=<skill>. */
export interface PracticeLink {
  examKey: string;
  /** A domain slug of that exam's config (src/lib/exams/configs). */
  domain: string;
  /** A skill slug inside that domain, when the lesson is about one skill. */
  skill?: string;
}

export interface WorkedExample {
  /** Anchor id, unique within the lesson. */
  id: string;
  title: string;
  /** The problem as the learner would meet it. */
  problemMd: string;
  /** One step per entry, in order; each says what to do and why. */
  steps: string[];
  /** The result, stated plainly. */
  answerMd: string;
}

export interface Trap {
  title: string;
  /** What the trap looks like, why it catches people, and how to avoid it. */
  md: string;
}

/**
 * A short-check question. The same shape as a guide's sample question, so a
 * wrong option always says why it is tempting and why it is wrong.
 */
export type CheckQuestion = SampleQuestion;

export interface LessonReview {
  /** Always true: an internal record that drafting was assisted. Pages credit the UniExamer education and assessment team. */
  aiAssisted: true;
  /**
   * The day an independent checker re-derived every worked example and solved
   * every check question without the key, and they all agreed. Null while a
   * lesson waits for that check; such a lesson is not published.
   */
  independentCheckOn: string | null;
  /** A named human expert's review. None has happened; recorded only when it does. */
  expertReview: null;
}

export interface Lesson {
  /** URL slug, unique within the course: /courses/<course>/<slug>. */
  slug: string;
  title: string;
  /**
   * A shorter title for search results, required when `title` is longer than
   * 60 characters (TITLE_BUDGET, src/lib/seo/title.ts), so Google does not cut
   * it off. The page's heading keeps `title`.
   */
  metaTitle?: string;
  /** One or two sentences: the lesson's promise. Used as the meta description (≤ 160 characters). */
  summary: string;
  /** Honest time to read the lesson and work the check, in minutes. */
  minutes: number;
  /** What the reader can do after the lesson, 2–4 short statements. */
  objectives: string[];
  /** The teaching: Markdown, subheadings at ### so they sit under the page's own headings. */
  teachMd: string;
  examples: WorkedExample[];
  traps: Trap[];
  check: CheckQuestion[];
  /** 3–5 one-line takeaways. */
  takeaways: string[];
  /**
   * Recall cards for the lesson's facts and methods, 4–8 of them. Required in
   * an interactive course (Course.interactive), where they are drawn as a
   * flip-card deck; optional elsewhere.
   */
  flashcards?: Flashcard[];
  /** Null for university courses whose exercises live entirely in the lesson. */
  practice: PracticeLink | null;
  experiment?: 'polarisation';
  review: LessonReview;
}

export interface Unit {
  /** Anchor id on the course page, unique within the course. */
  slug: string;
  title: string;
  /** One paragraph: what the unit covers and where it sits in the exam. */
  summary: string;
  lessons: Lesson[];
}

export interface CourseSlide {
  /** 1-based slide page number (1..N). */
  page: number;
  /** Unique kebab-case anchor slug within the deck. */
  slug: string;
  /** Unit slug in the paired course. */
  unitSlug: string;
  /** Optional lesson slug in that unit for one-click deep study. */
  lessonSlug?: string;
  /** Concise slide title. */
  title: string;
  /** One-line subtitle / framing takeaway under the slide title. */
  subtitle: string;
  /** Structured slide body in Markdown + KaTeX (bullets, tables, equations). */
  bodyMd: string;
  /** Highlighted formula, rule or exam-trap callout box (Markdown + KaTeX). */
  keyBoxMd: string;
  /** Concise revision / speaker notes below the slide frame (Markdown + KaTeX). */
  notesMd: string;
}

export interface CourseSlideDeck {
  title: string;
  /** Search result <title>, at most 60 characters (TITLE_BUDGET). */
  metaTitle: string;
  /** Meta description, 50-160 characters. */
  description: string;
  /** Short Markdown introduction shown above the deck. */
  introMd: string;
  updatedOn: string;
  slides: CourseSlide[];
}

export interface SlideDeckSummary {
  slideCount: number;
  title: string;
  metaTitle: string;
  description: string;
  updatedOn: string;
}

export interface Course {
  slug: CourseSlug;
  title: string;
  /**
   * The course in a lesson page's <title>, after the lesson's own title:
   * the exam and the word course ("TOLC-I course"), at most 24 characters,
   * so it fits beside most lessons (src/lib/seo/title.ts).
   */
  shortTitle: string;
  /** The course page's <title>, at most 60 characters (TITLE_BUDGET). */
  metaTitle: string;
  /** Meta description, at most about 160 characters. */
  description: string;
  /** Exam configurations for linked practice, empty for a self-contained university course. */
  examKeys: string[];
  /** The associated exam hub, or null for a course outside the admissions catalogue. */
  hubSlug: string | null;
  /** Markdown: who the course is for, what the exam is, how to use the course. */
  introMd: string;
  /** Who publishes the exam, as they name themselves. */
  examPublisher: string;
  publishedOn: string;
  /** Changes only when the substance changes. */
  updatedOn: string;
  /** Official sources for every fact about the exam the course states. */
  sources: CourseSource[];
  units: Unit[];
  /** The language the course's text is written in; English when absent. */
  lang?: CourseLang;
  /**
   * The same course written in another language, unit for unit and lesson for
   * lesson: the same slugs in the same order, the same minutes and practice
   * links. Its pages are that language's version of the course
   * (/it/courses/<slug>/…), and the two name each other as alternates. A
   * lesson whose translation is not yet published is shown in the course's
   * own language there.
   */
  translations?: Partial<Record<Exclude<CourseLang, 'en'>, Course>>;
  /**
   * Interactive lessons: checks answered by selecting an option with instant
   * feedback, worked examples revealed one step at a time, flip-card decks,
   * and progress kept in the reader's browser. Every lesson then needs
   * flashcards (validate.ts).
   */
  interactive?: boolean;
  /**
   * An interactive mind map of the course on its page
   * (src/components/courses/course-mind-map.tsx): the test in the centre,
   * the units as branches, lessons as leaves.
   */
  mindMap?: {
    /** The centre node: the test's name, short. */
    centre: string;
    /** Under it: the test in a few words ("50 questions · 75 minutes"). */
    centreNote: string;
    /** Per unit slug, a short line under the branch title ("24 questions"). */
    branchNotes?: Record<string, string>;
  };
  /**
   * Optional paired multi-page revision slide deck (/courses/<slug>/slides),
   * exported to .course-data/slides.json at build time so its Markdown never
   * enters the Worker bundle.
   */
  slideDeck?: CourseSlideDeck;
}
