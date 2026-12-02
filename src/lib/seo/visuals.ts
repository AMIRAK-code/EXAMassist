import { EXAM_HUBS, getConfigsForHub, getHub } from '@/lib/exams/registry';
import { listGuides } from '@/lib/content/guides';

/**
 * Search-optimised 1200 × 675 (16:9) editorial visuals and source-verified
 * blueprint infographics served from `public/seo/`.
 *
 * Google Discover and Article/WebPage rich results prefer images at least
 * 1200 px wide in a 16:9 ratio, with `max-image-preview: large`. Every exam
 * infographic reads its numbers directly from `EXAM_HUBS` and `ExamConfig`, so
 * adding or replacing an exam (for example, replacing PoliTo TIL with CEnT-S)
 * automatically produces the matching visual on `npm run seo:visuals`.
 */

export interface DiagramRow {
  label: string;
  valueLabel: string;
  /** 0..100 bar fill percentage for visual comparison. */
  barPercent: number;
  sublabel?: string;
  tone?: 'primary' | 'secondary' | 'accent';
}

export interface InfographicSpec {
  /** Filename without directory, e.g. `exam-bocconi-online-test.png`. */
  fileName: string;
  /** Public URL path, e.g. `/seo/exam-bocconi-online-test.png`. */
  src: string;
  width: 1200;
  height: 675;
  alt: string;
  caption: string;
  sheetCode: string;
  eyebrow: string;
  title: string;
  summaryMetrics: Array<{ label: string; value: string }>;
  rowsTitle: string;
  rows: DiagramRow[];
  footnote: string;
}

export interface EditorialVisual {
  src: string;
  width: 1200;
  height: 675;
  alt: string;
  caption?: string;
}

export const DIRECTORY_VISUALS: Readonly<Record<'exams' | 'courses' | 'guides', EditorialVisual>> = {
  exams: {
    src: '/seo/editorial-exams-directory.jpg',
    width: 1200,
    height: 675,
    alt: 'Architectural blueprint illustration of university courtyard arches and timed geometric compass dials for admission test preparation',
    caption: 'Admission test specifications verified first-hand against each test maker’s published rules.',
  },
  courses: {
    src: '/seo/editorial-courses-library.jpg',
    width: 1200,
    height: 675,
    alt: 'Technical blueprint illustration of an open study notebook, geometric polyhedra, parabolic field lines and brass drafting dividers',
    caption: 'Free self-paced study courses covering the mathematics, logic, reading and science syllabuses.',
  },
  guides: {
    src: '/seo/editorial-guides-library.jpg',
    width: 1200,
    height: 675,
    alt: 'Architectural blueprint illustration of probability scales, decision-tree pathways and logical Venn intersections on drafting grid paper',
    caption: 'Source-backed guides on scoring arithmetic, section changes and test-day strategy.',
  },
};

function parseLeadingNumber(text: string | null | undefined): number | null {
  if (!text) return null;
  const match = /(\d+(?:\.\d+)?)/.exec(text);
  return match ? Number(match[1]) : null;
}

function splitNameAndNote(rawName: string): { title: string; note: string | null } {
  const match = /^(.+?)\s*\(([^)]+)\)\s*$/.exec(rawName.trim());
  if (match && match[1]!.length >= 8) {
    return { title: match[1]!.trim(), note: match[2]!.trim() };
  }
  return { title: rawName.trim(), note: null };
}

function compactCountAndNote(rawCount: string | null | undefined): { countLabel: string | null; countNote: string | null } {
  if (!rawCount) return { countLabel: null, countNote: null };
  const trimmed = rawCount.trim();
  if (trimmed.length <= 14) {
    return { countLabel: /\bq|items|tasks?\b/i.test(trimmed) ? trimmed : `${trimmed} q`, countNote: null };
  }
  const paren = /^(\d+)\s*[^(]*\(([^)]+)\)/.exec(trimmed);
  if (paren) {
    return { countLabel: `${paren[1]} q`, countNote: paren[2]!.trim() };
  }
  const lead = parseLeadingNumber(trimmed);
  return { countLabel: lead !== null ? `${lead} q` : trimmed.slice(0, 16), countNote: null };
}

function calculatorSummary(calc: string): string {
  switch (calc) {
    case 'none':
      return 'No calculator';
    case 'onscreen':
      return 'On-screen calculator';
    case 'onscreen_and_personal':
      return 'Calculator permitted';
    case 'personal_only':
      return 'Personal calculator';
    default:
      return 'See section rules';
  }
}

export function examInfographicSpecs(): InfographicSpec[] {
  const hubs = [...EXAM_HUBS].sort((a, b) => a.order - b.order);

  return hubs.map((hub, idx) => {
    const configs = getConfigsForHub(hub.slug);
    const primary = configs[0]!;
    const multiVariant = configs.length > 1;

    let rowsTitle = 'Official sections & timing';
    let rows: DiagramRow[] = [];

    if (multiVariant) {
      rowsTitle = 'Published test variants compared';
      const maxMins = Math.max(
        1,
        ...configs.map((c) => c.sections.reduce((s, sec) => s + (sec.officialTimeMinutes ?? 0), 0) || 90),
      );
      rows = configs.map((c, cIdx) => {
        const mins = c.sections.reduce((s, sec) => s + (sec.officialTimeMinutes ?? 0), 0);
        const qTotal = c.sections.reduce((s, sec) => s + (parseLeadingNumber(sec.officialQuestionCount) ?? 0), 0);
        const variantLabel = hub.variantLabels?.[c.examKey] ?? c.shortName;
        const valParts: string[] = [];
        if (qTotal > 0) valParts.push(`${qTotal} questions`);
        if (mins > 0) valParts.push(`${mins} min`);
        const penalty = c.scoring.pointsIncorrect < 0 ? `${c.scoring.pointsIncorrect} wrong` : '0 wrong';
        return {
          label: variantLabel,
          valueLabel: valParts.join(' · ') || `${c.sections.length} sections`,
          sublabel: `+${c.scoring.pointsCorrect} correct · ${penalty} · ${c.sections.length} ${c.sections.length === 1 ? 'block' : 'sections'}`,
          barPercent: Math.max(24, Math.round(((mins || 60) / maxMins) * 100)),
          tone: cIdx === 0 ? 'primary' : cIdx === 1 ? 'accent' : 'secondary',
        };
      });
    } else {
      const sections = primary.sections;
      if (sections.length === 1 && primary.domains.length > 1) {
        rowsTitle = 'Published subject areas';
        const shares = primary.domains.map((d) => parseLeadingNumber(d.officialShare) ?? 10);
        const maxShare = Math.max(1, ...shares);
        rows = primary.domains.slice(0, 5).map((d, dIdx) => {
          const num = parseLeadingNumber(d.officialShare);
          return {
            label: d.name,
            valueLabel: d.officialShare ?? `${d.skills.length} topic skills`,
            sublabel: d.skills.slice(0, 2).map((s) => s.name).join(' · '),
            barPercent: Math.max(20, Math.round(((num ?? 10) / maxShare) * 100)),
            tone: dIdx === 0 ? 'primary' : dIdx === 1 ? 'accent' : 'secondary',
          };
        });
      } else {
        const maxWeight = Math.max(
          1,
          ...sections.map((s) => s.officialTimeMinutes ?? parseLeadingNumber(s.officialQuestionCount) ?? 30),
        );
        rows = sections.slice(0, 6).map((s, sIdx) => {
          const weight = s.officialTimeMinutes ?? parseLeadingNumber(s.officialQuestionCount) ?? 30;
          const { title: cleanTitle, note: titleNote } = splitNameAndNote(s.name);
          const { countLabel, countNote } = compactCountAndNote(s.officialQuestionCount);
          const parts: string[] = [];
          if (countLabel) parts.push(countLabel);
          if (s.officialTimeMinutes) parts.push(`${s.officialTimeMinutes} min`);
          const subParts = [titleNote, countNote, calculatorSummary(s.calculator)].filter(Boolean);
          return {
            label: cleanTitle,
            valueLabel: parts.join(' · ') || 'Timed section',
            sublabel: subParts.join(' · '),
            barPercent: Math.max(22, Math.round((weight / maxWeight) * 100)),
            tone: sIdx === 0 ? 'primary' : sIdx === 1 ? 'accent' : 'secondary',
          };
        });
      }
    }

    const primaryMins = primary.sections.reduce((s, sec) => s + (sec.officialTimeMinutes ?? 0), 0);
    const primaryQs = primary.sections.reduce((s, sec) => s + (parseLeadingNumber(sec.officialQuestionCount) ?? 0), 0);
    const penaltyText =
      primary.scoring.pointsIncorrect < 0
        ? `${primary.scoring.pointsIncorrect} wrong`
        : 'No penalty (0)';

    const summaryMetrics: Array<{ label: string; value: string }> = [
      {
        label: multiVariant ? 'Variants' : 'Questions',
        value: multiVariant ? `${configs.length} forms` : primaryQs > 0 ? `${primaryQs}` : 'Varies',
      },
      {
        label: 'Official time',
        value: primaryMins > 0 ? `${primaryMins} min` : 'Section-timed',
      },
      {
        label: 'Wrong answer',
        value: penaltyText,
      },
      {
        label: 'Verified',
        value: primary.verifiedOn,
      },
    ];

    const fileName = `exam-${hub.slug}.png`;
    return {
      fileName,
      src: `/seo/${fileName}`,
      width: 1200,
      height: 675,
      alt: `${hub.name} format, section timing and scoring blueprint verified against ${hub.publisher}`,
      caption: `${hub.name} structure and scoring summary, verified against ${hub.publisher} (${primary.verifiedOn}).`,
      sheetCode: `BLUEPRINT ${String(idx + 1).padStart(2, '0')} / ${hub.label.toUpperCase()}`,
      eyebrow: `${hub.publisherShort ?? hub.publisher} · Verified specification`,
      title: `${hub.name}: structure & scoring`,
      summaryMetrics,
      rowsTitle,
      rows,
      footnote: `Independent · not affiliated with ${hub.publisherShort ?? hub.publisher}`,
    };
  });
}

const CUSTOM_GUIDE_DIAGRAMS: Record<
  string,
  Pick<InfographicSpec, 'eyebrow' | 'title' | 'summaryMetrics' | 'rowsTitle' | 'rows' | 'alt' | 'caption'>
> = {
  'bocconi-test-negative-marking-when-to-guess': {
    eyebrow: 'Scoring arithmetic · Online Bocconi Test',
    title: 'Expected value of guessing vs leaving blank',
    alt: 'Expected value chart for Bocconi Online Test negative marking (+1 correct, 0 blank, -0.2 wrong) by options eliminated',
    caption: 'Expected points gained per guess under Bocconi’s +1 / 0 / −0.2 rule as impossible options are eliminated.',
    summaryMetrics: [
      { label: 'Correct', value: '+1.00 pt' },
      { label: 'Blank', value: '0.00 pt' },
      { label: 'Wrong (std)', value: '−0.20 pt' },
      { label: 'Wrong (3-opt CT)', value: '−0.33 pt' },
    ],
    rowsTitle: 'Expected points per item (5-option standard item)',
    rows: [
      { label: 'Leave blank (no elimination)', valueLabel: '0.00 pts', sublabel: 'Guaranteed zero cost; preserves time', barPercent: 8, tone: 'secondary' },
      { label: 'Blind guess (1 in 5)', valueLabel: '+0.04 pts', sublabel: '1/5(+1) + 4/5(−0.20) — high variance, near zero', barPercent: 16, tone: 'secondary' },
      { label: 'Eliminate 1 option (1 in 4)', valueLabel: '+0.10 pts', sublabel: '1/4(+1) + 3/4(−0.20) — guessing pays off', barPercent: 34, tone: 'primary' },
      { label: 'Eliminate 2 options (1 in 3)', valueLabel: '+0.20 pts', sublabel: '1/3(+1) + 2/3(−0.20) — 5× blind guess value', barPercent: 60, tone: 'primary' },
      { label: 'Eliminate 3 options (1 in 2)', valueLabel: '+0.40 pts', sublabel: '1/2(+1) + 1/2(−0.20) — clear positive edge', barPercent: 100, tone: 'accent' },
    ],
  },
  'bocconi-undergraduate-vs-law-test': {
    eyebrow: 'Programme & syllabus comparison · Bocconi 2027/28',
    title: 'Standard Bocconi Test vs Bocconi Law Test',
    alt: 'Comparison chart of the 50 questions on the standard Online Bocconi Test versus the Bocconi Law Test',
    caption: 'How the 50 questions are distributed across subject areas on the standard test (all programmes) vs the Law test.',
    summaryMetrics: [
      { label: 'Questions', value: '50 items' },
      { label: 'Time limit', value: '75 min' },
      { label: 'Eligibility floor', value: '17 / 50' },
      { label: 'Ranking weight', value: '55% test' },
    ],
    rowsTitle: 'Question count by area (out of 50)',
    rows: [
      { label: 'Mathematics (Standard vs Law)', valueLabel: '24 vs 5 q', sublabel: 'Standard test is 48% mathematics; Law keeps 5 items', barPercent: 96, tone: 'primary' },
      { label: 'Logic & critical thinking (Law)', valueLabel: '18 q (Law)', sublabel: 'Standard test carries 9 critical-thinking items', barPercent: 75, tone: 'accent' },
      { label: 'Reading comprehension (Both)', valueLabel: '11 vs 11 q', sublabel: 'Identical 11-question share on both forms', barPercent: 48, tone: 'secondary' },
      { label: 'Verbal reasoning (Law only)', valueLabel: '10 q (Law)', sublabel: 'Dedicated verbal reasoning block on the Law form', barPercent: 42, tone: 'accent' },
      { label: 'Numerical reasoning (Both)', valueLabel: '6 vs 6 q', sublabel: 'Tables & charts without a calculator on both forms', barPercent: 28, tone: 'secondary' },
    ],
  },
  'bocconi-test-preparation-plan': {
    eyebrow: '8-week study blueprint · Online Bocconi Test',
    title: 'Week-by-week Bocconi preparation schedule',
    alt: 'Eight-week study plan timeline for the Online Bocconi Test from initial diagnostic to timed 50-question simulations',
    caption: 'Eight-week progression training hand arithmetic, 3-per-screen forward-only pacing, and negative-marking discipline.',
    summaryMetrics: [
      { label: 'Target pace', value: '90 sec / q' },
      { label: 'Navigation', value: 'Forward-only' },
      { label: 'Calculator', value: 'None (paper)' },
      { label: 'Max attempts', value: '4 / year' },
    ],
    rowsTitle: 'Eight-week training progression',
    rows: [
      { label: 'Week 1 · Diagnostic baseline', valueLabel: 'Locate top 3 gaps', sublabel: 'Short diagnostic + worked sample review', barPercent: 25, tone: 'secondary' },
      { label: 'Weeks 2–4 · Untimed topic drills', valueLabel: '~10 q / session', sublabel: 'Fix weakest areas by hand; zero calculator use', barPercent: 55, tone: 'primary' },
      { label: 'Week 5 · Mixed sets & retries', valueLabel: 'All 4–5 areas', sublabel: 'Interleave topics and re-solve missed notebook items', barPercent: 72, tone: 'primary' },
      { label: 'Weeks 6–7 · Full 75-min simulations', valueLabel: '50 q timed sets', sublabel: 'Enforce 3-question screen discipline + official mock', barPercent: 100, tone: 'accent' },
      { label: 'Week 8 · Mistake-notebook taper', valueLabel: 'Light review', sublabel: 'Error patterns & proctoring room check', barPercent: 38, tone: 'secondary' },
    ],
  },
  'bocconi-admission-test-sample-questions': {
    eyebrow: 'Worked sample items · Online Bocconi Test',
    title: '11 worked Bocconi sample questions by area',
    alt: 'Overview of the 11 worked Online Bocconi Test sample questions covering Mathematics, Reading, Numerical Reasoning, Critical Thinking and Law',
    caption: 'Original worked examples across every published Bocconi test area, with step-by-step solutions and distractor notes.',
    summaryMetrics: [
      { label: 'Worked items', value: '11 samples' },
      { label: 'Forms covered', value: 'Std & Law' },
      { label: 'Screen group', value: '3 items' },
      { label: 'Avg pace', value: '1m 30s / q' },
    ],
    rowsTitle: 'Published question areas illustrated',
    rows: [
      { label: 'Mathematics (no calculator)', valueLabel: 'Algebra, functions, geometry & probability', sublabel: '24 items on Standard · 5 items on Law', barPercent: 95, tone: 'primary' },
      { label: 'Reading comprehension', valueLabel: 'Stated vs implied claims in passages', sublabel: '11 items on both Standard and Law forms', barPercent: 60, tone: 'secondary' },
      { label: 'Numerical reasoning', valueLabel: 'Data tables, shares & rate calculations', sublabel: '6 items on both forms · paper working only', barPercent: 45, tone: 'secondary' },
      { label: 'Critical thinking (true / false / not deducible)', valueLabel: 'Argument & statement evaluation', sublabel: 'Includes 3-option (−0.33) items', barPercent: 70, tone: 'accent' },
      { label: 'Law logic & verbal reasoning', valueLabel: 'Conditions, sets & verbal inference', sublabel: '28 combined items on the Bocconi Law test', barPercent: 82, tone: 'primary' },
    ],
  },
  'imat-sample-questions': {
    eyebrow: 'MUR decree specification · IMAT Medicine & Dentistry',
    title: 'IMAT 60-question structure & worked samples',
    alt: 'IMAT 60-question breakdown across Biology, Chemistry, Physics and Mathematics, Logical Reasoning and Reading Skills',
    caption: 'Official 60-question / 100-minute IMAT distribution (+1.5 correct, −0.4 wrong, 0 blank; 20-point EU ranking floor).',
    summaryMetrics: [
      { label: 'Questions', value: '60 items' },
      { label: 'Duration', value: '100 min' },
      { label: 'Scoring', value: '+1.5 / −0.4' },
      { label: 'EU floor', value: '20 / 90 pts' },
    ],
    rowsTitle: 'Official IMAT question distribution',
    rows: [
      { label: 'Biology', valueLabel: '23 questions (38%)', sublabel: 'Cell biology, genetics, physiology & bioenergetics', barPercent: 100, tone: 'primary' },
      { label: 'Chemistry', valueLabel: '15 questions (25%)', sublabel: 'Stoichiometry, equilibrium, acids/bases & organic', barPercent: 66, tone: 'accent' },
      { label: 'Physics & Mathematics', valueLabel: '13 questions (22%)', sublabel: 'Mechanics, circuits, algebra, functions & probability', barPercent: 57, tone: 'primary' },
      { label: 'Logical reasoning & problem solving', valueLabel: '5 questions (8%)', sublabel: 'Critical reasoning & quantitative problem solving', barPercent: 26, tone: 'secondary' },
      { label: 'Reading skills & prior knowledge', valueLabel: '4 questions (7%)', sublabel: 'Comprehension in context & general studies', barPercent: 22, tone: 'secondary' },
    ],
  },
  'lsat-without-logic-games': {
    eyebrow: 'Post-August 2024 format · LSAC',
    title: 'The current LSAT without Analytical Reasoning',
    alt: 'Diagram of the current four-section LSAT structure after Logic Games was removed in August 2024',
    caption: 'Two thirds of scored LSAT multiple-choice sections are now Logical Reasoning, alongside Reading Comprehension.',
    summaryMetrics: [
      { label: 'MC sections', value: '4 × 35 min' },
      { label: 'Scored', value: '3 sections' },
      { label: 'Wrong penalty', value: 'None (0)' },
      { label: 'Scale', value: '120 – 180' },
    ],
    rowsTitle: 'Current LSAT test-day components',
    rows: [
      { label: 'Logical Reasoning I (Scored)', valueLabel: '35 minutes', sublabel: 'Short arguments: conclusion, flaw, assumption & evidence', barPercent: 88, tone: 'primary' },
      { label: 'Logical Reasoning II (Scored)', valueLabel: '35 minutes', sublabel: 'Replaced retired Logic Games section (Aug 2024)', barPercent: 88, tone: 'accent' },
      { label: 'Reading Comprehension (Scored)', valueLabel: '35 minutes', sublabel: 'Single & comparative passages', barPercent: 88, tone: 'primary' },
      { label: 'Unscored Variable Section', valueLabel: '35 minutes', sublabel: 'Either LR or RC at any position; unannounced', barPercent: 60, tone: 'secondary' },
      { label: 'Argumentative Writing (Separate)', valueLabel: '50 minutes', sublabel: '15 min prewriting + 35 min essay · unscored', barPercent: 100, tone: 'secondary' },
    ],
  },
  'why-practice-tests-cannot-give-you-a-real-sat-score': {
    eyebrow: 'Item Response Theory & multistage routing · Digital SAT',
    title: 'How Digital SAT adaptive modules & IRT work',
    alt: 'Diagram showing Digital SAT multistage adaptive module routing, unscored pretest items and Item Response Theory scoring',
    caption: 'Why raw correct counts cannot map to a single 400–1600 score: module-level routing and proprietary IRT item weights.',
    summaryMetrics: [
      { label: 'Total items', value: '98 items' },
      { label: 'Scored items', value: '90 scored' },
      { label: 'Pretest items', value: '8 unscored' },
      { label: 'Testing time', value: '134 min' },
    ],
    rowsTitle: 'Four-module adaptive architecture',
    rows: [
      { label: 'Reading & Writing · Module 1', valueLabel: '27 q · 32 min', sublabel: '25 scored + 2 unscored pretest · broad difficulty mix', barPercent: 72, tone: 'primary' },
      { label: 'Reading & Writing · Module 2 (Adaptive)', valueLabel: '27 q · 32 min', sublabel: 'Routed to harder or easier panel from Module 1', barPercent: 72, tone: 'accent' },
      { label: 'Math · Module 1', valueLabel: '22 q · 35 min', sublabel: '20 scored + 2 unscored pretest · built-in calculator', barPercent: 78, tone: 'primary' },
      { label: 'Math · Module 2 (Adaptive)', valueLabel: '22 q · 35 min', sublabel: 'Item weights set by College Board IRT parameters', barPercent: 78, tone: 'accent' },
    ],
  },
};

export function guideInfographicSpecs(): InfographicSpec[] {
  return listGuides().map((guide, idx) => {
    const hub = getHub(guide.hubSlug);
    const custom = CUSTOM_GUIDE_DIAGRAMS[guide.slug];
    const fileName = `guide-${guide.slug}.png`;
    const publisher = hub ? (hub.publisherShort ?? hub.publisher) : 'every test maker';

    if (custom) {
      return {
        fileName,
        src: `/seo/${fileName}`,
        width: 1200,
        height: 675,
        sheetCode: `GUIDE ${String(idx + 1).padStart(2, '0')} / ${(hub?.label ?? 'STUDY').toUpperCase()}`,
        footnote: `Independent · not affiliated with ${publisher}`,
        ...custom,
      };
    }

    return {
      fileName,
      src: `/seo/${fileName}`,
      width: 1200,
      height: 675,
      alt: `${guide.title} — verified summary diagram`,
      caption: guide.description,
      sheetCode: `GUIDE ${String(idx + 1).padStart(2, '0')}`,
      eyebrow: hub ? `Guide · ${hub.name}` : 'Editorial guide',
      title: guide.metaTitle ?? guide.title,
      summaryMetrics: [
        { label: 'Reading time', value: `${guide.readingMinutes} min` },
        { label: 'Sources', value: `${guide.sources.length} cited` },
        { label: 'Updated', value: guide.updatedOn },
      ],
      rowsTitle: 'Official sources verified',
      rows: guide.sources.slice(0, 4).map((s, sIdx) => ({
        label: s.label,
        valueLabel: s.publisher,
        barPercent: Math.max(40, 100 - sIdx * 15),
        tone: sIdx === 0 ? 'primary' : 'secondary',
      })),
      footnote: `Independent · not affiliated with ${publisher}`,
    };
  });
}

export function allInfographicSpecs(): InfographicSpec[] {
  return [...examInfographicSpecs(), ...guideInfographicSpecs()];
}

const examSpecBySlug = () => new Map(examInfographicSpecs().map((s) => [s.fileName.replace(/^exam-|\.png$/g, ''), s]));
const guideSpecBySlug = () => new Map(guideInfographicSpecs().map((s) => [s.fileName.replace(/^guide-|\.png$/g, ''), s]));

export function seoVisualForExam(hubSlug: string): EditorialVisual | null {
  const spec = examSpecBySlug().get(hubSlug);
  return spec ? { src: spec.src, width: spec.width, height: spec.height, alt: spec.alt, caption: spec.caption } : null;
}

export function seoVisualForGuide(guideSlug: string): EditorialVisual | null {
  const spec = guideSpecBySlug().get(guideSlug);
  return spec ? { src: spec.src, width: spec.width, height: spec.height, alt: spec.alt, caption: spec.caption } : null;
}

/**
 * Relative image paths belonging to a public route, for `sitemap.ts` (`images`
 * entries) and structured data (`image` URLs).
 */
export function pageSeoImagePaths(pathname: string): string[] {
  if (pathname === '/') return ['/og/site.png'];
  if (pathname === '/exams') return [DIRECTORY_VISUALS.exams.src, '/og/site.png'];
  if (pathname === '/courses') return [DIRECTORY_VISUALS.courses.src, '/og/site.png'];
  if (pathname === '/guides') return [DIRECTORY_VISUALS.guides.src, '/og/site.png'];

  const examMatch = /^\/exams\/([^/]+)(\/format)?$/.exec(pathname);
  if (examMatch) {
    const slug = examMatch[1]!;
    return [`/seo/exam-${slug}.png`, `/og/exam-${slug}.png`];
  }

  const guideMatch = /^\/guides\/([^/]+)$/.exec(pathname);
  if (guideMatch) {
    const slug = guideMatch[1]!;
    return [`/seo/guide-${slug}.png`, `/og/guide-${slug}.png`];
  }

  const courseMatch = /^\/courses\/([^/]+)(?:\/[^/]+)?$/.exec(pathname);
  if (courseMatch) {
    const slug = courseMatch[1]!;
    return [`/og/course-${slug}.png`];
  }

  return [];
}
