import type { SampleQuestionSet } from '@/lib/content/guides';
import type { HubContent } from './hub-content';

const STRUCTURE_URL = 'https://www.ets.org/gre/test-takers/general-test/prepare/test-structure.html';
const CONTENT_URL = 'https://www.ets.org/gre/test-takers/general-test/prepare/content.html';
const AW_URL = 'https://www.ets.org/gre/test-takers/general-test/prepare/content/analytical-writing.html';
const VERBAL_URL = 'https://www.ets.org/gre/test-takers/general-test/prepare/content/verbal-reasoning.html';
const QUANT_URL = 'https://www.ets.org/gre/test-takers/general-test/prepare/content/quantitative-reasoning.html';
const SCORES_URL = 'https://www.ets.org/gre/test-takers/general-test/scores/understand-scores.html';
const BULLETIN_PDF = 'https://www.ets.org/content/dam/ets-india/pdfs/gre/gre-info-bulletin.pdf';

/**
 * Primary GRE General Test hub (/exams/gre).
 *
 * Every exam fact reflects src/lib/exams/configs/gre.ts, verified against
 * ETS documentation on 2026-09-18.
 */

const greHubSamples: SampleQuestionSet = {
  sections: [
    {
      id: 'gre-verbal-and-quant-samples',
      heading: 'Three worked GRE Verbal and Quantitative sample questions',
      introMd:
        'Each worked example maps to a matching lesson in our free [GRE General Test course](/courses/gre) so you can immediately drill the method if a distractor catches you.',
      questions: [
        {
          id: 'gre-hub-sample-text-completion',
          title: 'Using contrast signals to complete a sentence',
          topic: 'Verbal Reasoning: Text Completion',
          stemMd:
            'Although municipal archivists expected the nineteenth-century harbour ledgers to be hopelessly _______ after a century in damp basement vaults, the rag-paper bindings had resisted mould remarkably well and preserved almost every column of figures.',
          options: [
            { id: 'A', text: 'illegible', note: '' },
            { id: 'B', text: 'unverified', note: 'Whether numbers were independently audited does not follow from damp basement storage; the contrast turns on physical legibility.' },
            { id: 'C', text: 'lucrative', note: 'Financial value is neither threatened by damp vaults nor contrasted with resisting mould and preserving figures.' },
            { id: 'D', text: 'exhaustive', note: 'Exhaustive means complete in scope; archivists worried dampness would damage readability, not reduce coverage.' },
            { id: 'E', text: 'methodical', note: 'Methodical praises orderly recordkeeping, colliding with "hopelessly" and the contrast set up by "Although".' },
          ],
          answer: 'A',
          workingMd: `Look first at the structural pivot **Although** and the clause after the comma: the rag-paper bindings *"resisted mould remarkably well and preserved almost every column of figures."*

Because **Although** introduces a sharp contrast between expectation and reality, archivists must have expected the damp vaults to leave the ledgers unreadable:

- **A ("illegible")** matches that expectation directly: ruined by mould and impossible to read.
- **B ("unverified")**, **C ("lucrative")**, **D ("exhaustive")** and **E ("methodical")** either contradict "hopelessly" or ignore the contrast with physical preservation.`,
          lesson: 'Predict your own plain word from the clue and pivot word ("although", "yet", "nevertheless") before reading the five answer choices.',
        },
        {
          id: 'gre-hub-sample-reading-structure',
          title: 'Identifying the role of a secondary mechanism in an argument',
          topic: 'Verbal Reasoning: Reading Comprehension',
          stimulusMd:
            'Urban heat-island studies long focused on dark asphalt pavements as the main reason city centres remain several degrees warmer than rural pastures after sunset. Recent thermal-imaging surveys across twelve mid-sized European cities complicate that account. While dark surfaces indeed absorb more afternoon solar radiation, narrow street canyons built of stone and brick retain heat primarily because surrounding walls block outgoing infrared radiation towards the open sky. Repainting roofs pale white can modestly lower midday surface temperatures, yet it barely alters night-time warmth where tall facades trap long-wave emissions.',
          stemMd:
            'In the passage, the author mentions **repainting roofs pale white** primarily in order to',
          options: [
            { id: 'A', text: 'illustrate why interventions targeting solar absorption alone have limited effect on night-time urban heat', note: '' },
            { id: 'B', text: 'propose a cost-effective policy cities should adopt immediately alongside widening street canyons', note: 'The author calls pale-roof measures only modest by day and largely ineffective at night, never advocating policy adoption.' },
            { id: 'C', text: 'reconcile conflicting thermal-imaging measurements recorded before and after sunset', note: 'Thermal imaging established the mechanism rather than producing conflicting data in need of reconciliation.' },
            { id: 'D', text: 'argue that asphalt pavements contribute more to daytime warming than brick facades do', note: 'The sentence compares pale roofs against narrow street canyons, not asphalt against brick by day.' },
            { id: 'E', text: 'dismiss European thermal-imaging surveys as inapplicable to cities with wider avenues', note: 'Nothing suggests rejecting the European surveys; they provide the evidence supporting the author’s main claim.' },
          ],
          answer: 'A',
          workingMd: `Read the final sentence in relation to the sentence right before it:

1. Sentence 2–3 introduce a **complication**: night-time warmth comes mainly from narrow street canyons blocking outgoing infrared radiation, not solely from dark surfaces absorbing sunlight.
2. Sentence 4 tests that distinction on a familiar remedy (**repainting roofs pale white**): because pale paint reduces daytime absorption without opening the sky view, it *"barely alters night-time warmth"*.

Option **A** states this exact structural function cleanly; every other option attributes a recommendation or disagreement absent from the passage.`,
          lesson: 'For "primarily in order to" questions, trace how the cited detail connects to the author’s preceding claim rather than evaluating the detail in isolation.',
        },
        {
          id: 'gre-hub-sample-successive-percent',
          title: 'Reversing a percentage increase back to the original price',
          topic: 'Quantitative Reasoning: Arithmetic (percents and successive changes)',
          stemMd:
            'An independent bookstore raised the price of a hardcover atlas by $25\\%$ in January, then reduced the January price by $20\\%$ during a spring clearance sale. If the sale price is €48, what was the original price of the atlas before January?',
          options: [
            { id: 'A', text: '€42', note: 'Assumes the two percentages somehow left a positive $+14\\%$ net increase instead of checking the product $1.25 \\times 0.80 = 1.00$.' },
            { id: 'B', text: '€45', note: 'Subtracts $5\\%$ of €48 instead of noticing that a $25\\%$ rise followed by a $20\\%$ cut cancels exactly back to $100\\%$ of the starting value.' },
            { id: 'C', text: '€48', note: '' },
            { id: 'D', text: '€50', note: 'Treats $+25\\%$ and $-20\\%$ as if they applied to the same base (yielding $+5\\%$), then adjusts €48 inaccurately.' },
            { id: 'E', text: '€54', note: 'Inverts the clearance multiplier poorly rather than multiplying the two change factors $1.25$ and $0.80$.' },
          ],
          answer: 'C',
          workingMd: `Translate each percentage change into a **decimal multiplier** on the starting price $P$:

- A $25\\%$ increase multiplies by $1 + 0.25 = 1.25 = \\frac{5}{4}$.
- A $20\\%$ decrease on the new price multiplies by $1 - 0.20 = 0.80 = \\frac{4}{5}$.

Multiply the two factors together:

$$P_{\\text{sale}} = P \\times \\frac{5}{4} \\times \\frac{4}{5} = P$$

The two changes undo each other exactly, so $P = €48$ (48 euros).`,
          lesson: 'Never add or subtract raw percent changes across different bases: write $P \\times (1 + r_1)(1 + r_2)$ as fractions or decimals immediately.',
        },
      ],
    },
  ],
  afterMd: `## About these examples

Written and checked by the UniExamer education and assessment team for this hub. None is an ETS item, and none appears in our timed GRE practice sets.`,
};

export const gre: HubContent = {
  headline: 'GRE General Test preparation: shorter format, free course, worked samples and practice',
  metaTitle: 'GRE General Test Prep: Free Course, Format & Practice',
  metaDescription:
    'Prepare for the 1h58m GRE General Test: Verbal, Quantitative and Analytical Writing format, 130–170 scoring, free course, worked samples and practice.',
  leadMd: `**The current shorter GRE General Test (administered by ETS) runs 1 hour and 58 minutes (118 minutes) across five timed sections with no scheduled break and no unscored research section.** The test always opens with one 30-minute **Analytical Writing** ("Analyze an Issue") essay scored **0–6** in half-point steps, followed by two **Verbal Reasoning** sections (12 questions in 18 minutes, then 15 questions in 23 minutes; scored **130–170**) and two **Quantitative Reasoning** sections (12 questions in 21 minutes, then 15 questions in 26 minutes; scored **130–170**, with a basic on-screen calculator).

Verbal and Quantitative are **section-level adaptive**: your performance on the first section of a measure sets the difficulty of its second section, and there is **no penalty for wrong answers**, so never leave a question blank. Study step by step with our [free GRE General Test course](/courses/gre) (covering Verbal, Quant and the Issue essay) and build pacing with [timed Verbal, Quant and diagnostic sets](/practice/gre).`,
  status: {
    heading: 'Shorter GRE rules: what ETS publishes and why our practice runs section by section',
    checkedOn: '2026-09-18',
    bodyMd: `**Confirmed against ETS test specifications**

- **Total length & sections (118 minutes):** Analytical Writing (1 Issue task / 30 min), Verbal 1 (12 questions / 18 min), Verbal 2 (15 / 23), Quantitative 1 (12 / 21), Quantitative 2 (15 / 26) ([GRE test structure](${STRUCTURE_URL})).
- **Intra-section navigation & no wrong-answer penalty:** move freely backward and forward, tag items with Mark/Review, and change answers within the active section; scores reward correct answers with zero subtraction for errors ([GRE strategies](https://www.ets.org/gre/test-takers/general-test/prepare/strategies-tips.html), [understanding GRE scores](${SCORES_URL})).
- **Basic on-screen calculator in Quant only:** supports parentheses, square root, memory keys and an eight-digit display with Transfer Display for single-box Numeric Entry ([Quantitative Reasoning overview](${QUANT_URL})).

**Why we offer timed sections and a diagnostic rather than a full five-section mock**

- Analytical Writing cannot be machine-scored faithfully into a 0–6 band, and ETS does not publish section ordering guarantees or raw-to-130–170 adaptive conversion tables. Rather than guess unpublished rules, UniExamer provides full-length timed Verbal (12 / 15) and Quant (12 / 15) sections plus our cross-section diagnostic.`,
  },
  routes: {
    heading: 'Choosing the right graduate test: GRE, GMAT Focus Edition or Bocconi Master test',
    bodyMd: `- **Master’s, PhD & dual-degree programmes worldwide:** the GRE General Test is accepted across STEM, economics, social sciences, humanities and public policy faculties, as well as the vast majority of MBA and specialised Master in Finance / Management programmes.
- **Business schools requiring a business-focused alternative:** compare structure and data-insights weighting against the [GMAT Focus Edition](/exams/gmat).
- **Bocconi MSc programmes:** Bocconi accepts GRE or GMAT scores for many graduate tracks alongside its own selection test; compare question types and timing on our [Bocconi graduate test hub](/exams/bocconi-master).`,
  },
  samples: {
    id: 'gre-samples',
    heading: 'Worked GRE Verbal and Quantitative sample questions',
    introMd:
      'Solve all three questions before expanding the working. Each sample links directly to its lesson inside our free GRE course.',
    set: greHubSamples,
  },
  studyPlan: {
    id: 'study-plan',
    heading: 'Eight-week GRE General Test study plan',
    bodyMd: `An effective GRE routine pairs conceptual lessons with timed section execution so neither vocabulary nuances nor Quant traps steal minutes on test day.

1. **Weeks 1–2: Diagnostic + Quantitative foundations.** Take our cross-section diagnostic in [GRE practice](/practice/gre), then work through Arithmetic and Algebra units in the [free GRE course](/courses/gre) and drill [Arithmetic](/practice/gre?domain=quant-arithmetic) and [Algebra](/practice/gre?domain=quant-algebra), paying special attention to Quantitative Comparison strategy.
2. **Weeks 3–4: Text Completion, Sentence Equivalence & Geometry/Data.** Complete the Verbal units of the [GRE course](/courses/gre), practise signal-word prediction in [Text Completion](/practice/gre?domain=verbal-text-completion) and [Sentence Equivalence](/practice/gre?domain=verbal-sentence-equivalence), and drill [Geometry](/practice/gre?domain=quant-geometry) and [Data Analysis](/practice/gre?domain=quant-data-analysis).
3. **Weeks 5–6: Reading Comprehension & Issue Essay structure.** Practise argument-role and inference questions in [Reading Comprehension](/practice/gre?domain=verbal-reading-comprehension) alongside 30-minute outlines for [Analyze an Issue](/practice/gre?domain=aw-analyze-an-issue) using our Analytical Writing unit.
4. **Weeks 7–8: Timed 12- and 15-question sections.** Run full timed Verbal (18 min / 23 min) and Quantitative (21 min / 26 min) blueprints in [GRE practice](/practice/gre), practising fast two-pass triage and ensuring zero blanks before every clock hits zero.`,
  },
  updatedOn: '2026-12-02',
  sources: [
    { label: 'GRE General Test structure and timing', url: STRUCTURE_URL, publisher: 'ETS' },
    { label: 'GRE General Test content overview', url: CONTENT_URL, publisher: 'ETS' },
    { label: 'GRE Analytical Writing measure', url: AW_URL, publisher: 'ETS' },
    { label: 'GRE Verbal Reasoning measure', url: VERBAL_URL, publisher: 'ETS' },
    { label: 'GRE Quantitative Reasoning measure', url: QUANT_URL, publisher: 'ETS' },
    { label: 'Understand your GRE General Test scores', url: SCORES_URL, publisher: 'ETS' },
    { label: 'GRE General Test strategies and tips', url: 'https://www.ets.org/gre/test-takers/general-test/prepare/strategies-tips.html', publisher: 'ETS' },
    { label: 'GRE Information Bulletin (PDF)', url: BULLETIN_PDF, publisher: 'ETS' },
  ],
};
