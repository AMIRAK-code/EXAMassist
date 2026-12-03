import type { SampleQuestionSet } from '@/lib/content/guides';
import type { HubContent } from './hub-content';

const DIRECTIONS_PDF = 'https://satsuite.collegeboard.org/media/pdf/english-sat-test-directions-bb.pdf';
const FRAMEWORK_PDF = 'https://satsuite.collegeboard.org/media/pdf/assessment-framework-for-digital-sat-suite.pdf';
const SPEC_OVERVIEW_PDF = 'https://satsuite.collegeboard.org/media/pdf/digital-sat-test-spec-overview.pdf';
const WHAT_TO_EXPECT = 'https://satsuite.collegeboard.org/sat/what-to-bring-do/what-to-expect';
const STRUCTURE_PAGE = 'https://satsuite.collegeboard.org/sat/whats-on-the-test/structure';
const CALCULATOR_PAGE = 'https://satsuite.collegeboard.org/sat/whats-on-the-test/math/calculator-use';
const HOW_SCORES_CALCULATED = 'https://satsuite.collegeboard.org/scores/what-scores-mean/how-scores-calculated';
const BLUEBOOK_TOOLS = 'https://bluebook.collegeboard.org/students/tools';

/**
 * Primary Digital SAT hub (/exams/digital-sat).
 *
 * Every exam fact reflects src/lib/exams/configs/digital-sat.ts, verified
 * against College Board Bluebook documentation on 2026-09-18.
 */

const digitalSatHubSamples: SampleQuestionSet = {
  sections: [
    {
      id: 'sat-rw-and-math-samples',
      heading: 'Three worked Digital SAT sample questions',
      introMd:
        'One discrete Reading and Writing item and two Math items representing Bluebook’s question mix. Four options on multiple choice (or exact student-produced value on grid-in Math), no calculator in Reading and Writing, Desmos available throughout Math, and zero penalty for guessing.',
      questions: [
        {
          id: 'sat-hub-sample-words-in-context',
          title: 'Choosing the most precise word from context',
          topic: 'Reading and Writing: Craft and Structure (Words in Context)',
          stimulusMd:
            'Architectural historians once assumed that thirteenth-century brick vaults in northern Germany followed a single Baltic blueprint. Recent laser scans of mortar joints in Lübeck and Wismar tell a subtler story: local masons repeatedly adjusted rib curvature mid-span whenever timber centring settled unevenly, suggesting that structural stability owed as much to _______ on-site problem-solving as to any inherited manual.',
          stemMd:
            'Which choice completes the text with the most logical and precise word or phrase?',
          options: [
            { id: 'A', text: 'improvised', note: '' },
            { id: 'B', text: 'ceremonial', note: 'Ceremonial refers to formal ritual display, whereas adjusting rib curvature when timber settles describes practical structural adaptation.' },
            { id: 'C', text: 'redundant', note: 'Redundant means unnecessary or duplicated, which contradicts the passage’s claim that these adjustments were vital for stability.' },
            { id: 'D', text: 'predetermined', note: 'Predetermined means fixed in advance, the exact opposite of adjusting mid-span in response to uneven settling.' },
          ],
          answer: 'A',
          workingMd: `The contrast after the colon sets up two opposing explanations: following a "single Baltic blueprint" or "inherited manual" versus adjusting rib curvature **mid-span whenever timber centring settled unevenly**.

To fit that contrast, the blank must mean spontaneous or adapted on the spot:

- **A ("improvised")**: directly captures adjusting mid-span in response to unexpected settling rather than relying on a fixed manual.
- **B ("ceremonial")**, **C ("redundant")** and **D ("predetermined")** miss or reverse the practical on-the-spot adaptation described.`,
          lesson: 'On SAT Words in Context items, read past the colon or transition word first: the sentence almost always paraphrases the exact meaning needed in the blank.',
        },
        {
          id: 'sat-hub-sample-linear-balance',
          title: 'Finding when a linear system has infinitely many solutions',
          topic: 'Math: Algebra (systems of two linear equations)',
          stemMd:
            'In the $xy$-plane, the system below consists of two linear equations where $k$ and $m$ are constants:\n\n$$6x - 9y = 15$$\n$$kx + 6y = m$$\n\nIf the system has infinitely many solutions, what is the value of $k + m$?',
          options: [
            { id: 'A', text: '$-14$', note: '' },
            { id: 'B', text: '$-6$', note: 'Corresponds to keeping $k = -4$ correctly while flipping the sign of $m$ to $-2$ instead of $-10$ (using subtraction rather than scaling $15$ by $-2/3$).' },
            { id: 'C', text: '$4$', note: 'Adds $+4$ instead of $-4$ for $k$ and mixes the coefficient signs when matching $+6y$ to $-9y$.' },
            { id: 'D', text: '$14$', note: 'Has the right magnitude but flips both signs: multiplying $6x - 9y = 15$ by $-2/3$ yields negative $k$ and negative $m$.' },
          ],
          answer: 'A',
          workingMd: `Two linear equations in $x$ and $y$ have infinitely many solutions when they represent the **same line**, meaning one equation is a constant multiple $c$ of the other.

Compare the coefficients of $y$:

$$-9c = 6 \\implies c = -\\frac{6}{9} = -\\frac{2}{3}$$

Multiply the entire first equation $6x - 9y = 15$ by $c = -\\frac{2}{3}$:

$$k = 6 \\left(-\\frac{2}{3}\\right) = -4, \\qquad m = 15 \\left(-\\frac{2}{3}\\right) = -10$$

Therefore $k + m = -4 + (-10) = -14$.`,
          lesson: 'For infinitely many solutions in $ax + by = d$, match the known coefficient pair first to find the exact scale factor, then apply that same factor (sign included) to every term.',
        },
        {
          id: 'sat-hub-sample-parabola-minimum',
          title: 'Reading a quadratic minimum from factored roots',
          topic: 'Math: Advanced Math (quadratic functions and vertex form)',
          stemMd:
            'The quadratic function $g$ is defined by $g(x) = 2(x + 3)(x - 5)$. What is the minimum value of $g(x)$?',
          options: [
            { id: 'A', text: '$-32$', note: '' },
            { id: 'B', text: '$-30$', note: 'Evaluates $g(0) = 2(3)(-5) = -30$, the $y$-intercept, rather than the minimum at the axis of symmetry $x = 1$.' },
            { id: 'C', text: '$-16$', note: 'Finds $(1 + 3)(1 - 5) = -16$ accurately, then forgets to multiply by the leading coefficient $2$.' },
            { id: 'D', text: '$1$', note: 'Gives the $x$-coordinate where the minimum occurs ($x = 1$), not the minimum value $g(1)$.' },
          ],
          answer: 'A',
          workingMd: `Because the leading coefficient $2$ is positive, the parabola opens upward and attains its minimum at the vertex.

1. Find the $x$-coordinate of the vertex as the midpoint of the roots $x = -3$ and $x = 5$:
   $$h = \\frac{-3 + 5}{2} = 1$$
2. Substitute $x = 1$ into $g(x)$:
   $$g(1) = 2(1 + 3)(1 - 5) = 2(4)(-4) = -32$$

Notice also that the stem asks for the **minimum value of $g(x)$**, which is the $y$-value ($-32$), not the $x$-coordinate ($1$).`,
          lesson: 'When a quadratic is already factored as $a(x - r_1)(x - r_2)$, average the roots directly to get $h = (r_1 + r_2)/2$ instead of expanding into standard form.',
        },
      ],
    },
  ],
  afterMd: `## About these examples

Written and checked by the UniExamer education and assessment team specifically for this page. They are original teaching items — never real College Board questions — and stay outside our scored practice bank so working through them spoils no timed session.`,
};

export const digitalSat: HubContent = {
  headline: 'Digital SAT preparation: Bluebook format, adaptive scoring, worked samples and practice',
  metaTitle: 'Digital SAT Prep: Format, Scoring, Samples & Practice',
  metaDescription:
    'Prepare for the Digital SAT: 98-question Bluebook adaptive format, 400–1600 IRT scoring, worked Reading & Writing and Math samples, and full simulations.',
  leadMd: `**The Digital SAT is College Board’s two-stage adaptive university entrance exam administered inside the Bluebook app: 98 questions in 2 hours and 14 minutes (134 minutes of testing time) plus one 10-minute break.** Every test has two sections split into two separately timed modules: **Reading and Writing** (2 modules × 27 questions in 32 minutes = 54 questions in 64 minutes, four-option multiple choice with discrete 25–150 word passages and no calculator) and **Math** (2 modules × 22 questions in 35 minutes = 44 questions in 70 minutes, ~75% multiple choice and ~25% student-produced response, with the embedded **Desmos** graphing calculator and reference sheet on every item).

In each section, performance on Module 1 routes you to a higher- or lower-difficulty Module 2, and each module includes **2 unscored pretest questions** (25 operational + 2 pretest per RW module; 20 operational + 2 pretest per Math module). Scores run from **400 to 1600** (**200–800** per section) using Item Response Theory (IRT) with **no penalty for wrong answers**, so never leave any question blank. Start a [timed module, full 98-question simulation or diagnostic](/practice/digital-sat) right away.`,
  status: {
    heading: 'Current Bluebook test rules: what is verified and how our simulation matches them',
    checkedOn: '2026-09-18',
    bodyMd: `**Published by College Board**

- **Four separately timed modules with a 10-minute intermission:** Reading and Writing Module 1 (27 questions / 32 min), Reading and Writing Module 2 (27 / 32), 10-minute break, Math Module 1 (22 / 35), Math Module 2 (22 / 35) ([SAT structure](${STRUCTURE_PAGE})).
- **Free navigation within a module, strict lock between modules:** you can skip, flag and revisit any question inside the active module, but once a module is submitted you cannot return ([Bluebook test directions](${DIRECTIONS_PDF})).
- **Desmos calculator throughout Math:** calculators are barred on Reading and Writing and allowed on every Math item ([calculator policy](${CALCULATOR_PAGE})).
- **No guessing penalty & 2 pretest items per module:** scores reflect IRT ability estimates across operational items; omitted and wrong answers score the same ([how SAT scores are calculated](${HOW_SCORES_CALCULATED})).

**What UniExamer states transparently**

- College Board does not publish its numeric Module 1 routing cutoffs or raw-to-400–1600 IRT conversion tables, so our full simulation uses our own 60% routing threshold and reports raw accuracy, domain accuracy and per-item pacing rather than an invented scaled SAT score.`,
  },
  routes: {
    heading: 'Where the Digital SAT applies: US colleges and European English-taught degrees',
    bodyMd: `- **United States & global English-taught undergraduate admissions:** widely used for US bachelor’s applications, honours colleges and merit scholarships alongside GPA and essays.
- **Italian private universities (such as Bocconi):** Bocconi University accepts the SAT alongside its own selection test; compare test formats on our [Bocconi Online Test hub](/exams/bocconi-online-test).
- **European public engineering and technical degrees:** some European engineering schools accept SAT scores (for example, Politecnico di Torino listed the SAT as an alternative track for 2026/27 engineering admission on our [Politecnico di Torino hub](/exams/politecnico-di-torino-til)), whereas public Italian English-taught science, engineering and economics programmes centrally use the [CISIA CEnT-S](/exams/cisia-cent-s).`,
  },
  samples: {
    id: 'digital-sat-samples',
    heading: 'Worked Digital SAT sample questions',
    introMd:
      'Solve each item first, then open the full derivation and distractor notes to see why wrong answers trap hurried readers.',
    set: digitalSatHubSamples,
  },
  studyPlan: {
    id: 'study-plan',
    heading: 'Six-week Digital SAT preparation plan',
    bodyMd: `Because the Digital SAT never penalises wrong answers and mixes short discrete passages with high-algebra Math, pairing targeted domain sets with timed single modules builds accuracy before full endurance.

1. **Week 1: Baseline diagnostic & error log.** Take our [16-question Digital SAT diagnostic](/practice/digital-sat) across all eight content domains to pinpoint whether speed or foundational gaps cost more points.
2. **Weeks 2–3: Reading and Writing precision.** Practise untimed drills across [Craft and Structure](/practice/digital-sat?domain=craft-and-structure), [Information and Ideas](/practice/digital-sat?domain=information-and-ideas), [Standard English Conventions](/practice/digital-sat?domain=standard-english-conventions) and [Expression of Ideas](/practice/digital-sat?domain=expression-of-ideas), training yourself to identify clause boundaries and transition roles before checking choices.
3. **Weeks 4–5: Algebra, Advanced Math & grid-in accuracy.** Drill [Algebra](/practice/digital-sat?domain=algebra), [Advanced Math](/practice/digital-sat?domain=advanced-math), [Problem-Solving and Data Analysis](/practice/digital-sat?domain=problem-solving-and-data-analysis) and [Geometry and Trigonometry](/practice/digital-sat?domain=geometry-and-trigonometry), practising both algebraic setup and quick graphical verification.
4. **Week 6: Timed 27- and 22-question modules + full 134-minute dress rehearsals.** Move to single timed modules in [Digital SAT practice](/practice/digital-sat) and wrap up with two full 98-question adaptive simulations to lock in pacing, break discipline and guessing on flagged items before test day.`,
  },
  updatedOn: '2026-12-02',
  sources: [
    { label: 'SAT test structure: two sections, module timing and 10-minute break', url: STRUCTURE_PAGE, publisher: 'College Board' },
    { label: 'Bluebook test directions: module counts, module lock and student-produced responses', url: DIRECTIONS_PDF, publisher: 'College Board' },
    { label: 'Assessment Framework for the Digital SAT Suite', url: FRAMEWORK_PDF, publisher: 'College Board' },
    { label: 'Digital SAT test specifications overview', url: SPEC_OVERVIEW_PDF, publisher: 'College Board' },
    { label: 'How SAT scores are calculated', url: HOW_SCORES_CALCULATED, publisher: 'College Board' },
    { label: 'What to expect on SAT test day', url: WHAT_TO_EXPECT, publisher: 'College Board' },
    { label: 'SAT Math calculator policy and embedded Desmos', url: CALCULATOR_PAGE, publisher: 'College Board' },
    { label: 'Bluebook student testing tools', url: BLUEBOOK_TOOLS, publisher: 'College Board' },
  ],
};
