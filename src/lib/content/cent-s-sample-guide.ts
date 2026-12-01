import type { Guide } from './guides';
import {
  CISIA_CALENDAR,
  CISIA_CENT_PAGE,
  CISIA_CENT_RULES,
  CISIA_CENT_RULES_PDF,
  CISIA_CENT_S_STRUCTURE,
  CISIA_CENT_S_UNIVERSITIES,
} from '@/lib/exams/official-links';

/**
 * CISIA CEnT-S worked sample questions guide (/guides/cent-s-sample-questions):
 * six original five-option questions (one from every CEnT-S section), kept
 * outside the question bank and outside hub-content-cent-s.ts so reading them
 * spoils no practice session.
 */
export const centSSampleGuide: Guide = {
  slug: 'cent-s-sample-questions',
  metaTitle: 'CEnT-S Sample Questions with Worked Answers (2026/27)',
  title: 'CISIA CEnT-S sample questions: one per section, with worked answers',
  answer:
    'The CISIA CEnT-S (CISIA English Test – Sciences) has 65 five-option questions across six separately timed sections in 140 minutes: Reading and comprehension (10 in 30 min), Mathematics (15 in 30 min), Reasoning on texts and data (15 in 30 min), Biology (10 in 20 min), Chemistry (10 in 20 min) and Physics (5 in 10 min). Scoring is +1 for a right answer, 0 for a blank and −0.25 for a wrong answer, with no calculator. Below are six original worked sample questions — one from each section — with full derivations and why each distractor fails.',
  description:
    'Six original CISIA CEnT-S sample questions — one from Reading, Math, Reasoning, Biology, Chemistry and Physics — with worked answers and 2026/27 rules.',
  examKeys: ['cent-s'],
  hubSlug: 'cisia-cent-s',
  publishedOn: '2026-12-01',
  updatedOn: '2026-12-01',
  readingMinutes: 12,
  sources: [
    { label: 'CEnT-S structure and syllabus (October 2026 Amendments)', url: CISIA_CENT_S_STRUCTURE, publisher: 'CISIA' },
    { label: 'CEnT Rules — official regulation PDF (scoring, normalisation, macro-periods)', url: CISIA_CENT_RULES_PDF, publisher: 'CISIA' },
    { label: 'All about CEnT (replaced English TOLCs, CEnT@UNI and CEnT@HOME)', url: CISIA_CENT_PAGE, publisher: 'CISIA' },
    { label: 'Universities accepting the CEnT-S', url: CISIA_CENT_S_UNIVERSITIES, publisher: 'CISIA' },
  ],
  bodyMd: `## Structure of the 2026/27 CISIA CEnT-S

Under CISIA’s October 2026 Amendments for the **1 November 2026 – 31 October 2027** cycle ([CEnT-S structure page](${CISIA_CENT_S_STRUCTURE})), the test consists of **65 five-option questions** in English divided into six consecutive, separately timed sections totalling **140 minutes**:

- **Reading and comprehension:** 10 questions in 30 minutes
- **Mathematics:** 15 questions in 30 minutes
- **Reasoning on texts and data:** 15 questions in 30 minutes
- **Biology:** 10 questions in 20 minutes
- **Chemistry:** 10 questions in 20 minutes
- **Physics:** 5 questions in 10 minutes

Once a section clock ends — or if you move forward early — that section closes permanently, unused minutes are forfeited, and **no calculator** is permitted ([Rules-CEnT.pdf](${CISIA_CENT_RULES_PDF}), Art. 4.1.4).

## Full CEnT-S study suite on UniExamer

- Read the complete university list, macro-period dates and eight-week study plan on our [CISIA CEnT-S preparation hub](/exams/cisia-cent-s).
- Work through 29 interactive syllabus lessons in our [free CEnT-S course](/courses/cent-s).
- Review the condensed [70-page CEnT-S course slide deck](/courses/cent-s/slides) online or save it as a 70-page PDF.
- Practise 500+ independently checked CEnT-S questions by section or in full 65-question simulations from [CEnT-S practice](/practice/cent-s).`,
  samples: {
    sections: [
      {
        id: 'reading-and-comprehension',
        heading: '1. Reading and comprehension (10 questions · 30 minutes)',
        introMd:
          'Expect upper-intermediate (CEFR B2) passages drawn from essays, late-19th-century onwards literary prose, and recent journalism. Focus on what the text strictly supports.',
        questions: [
          {
            id: 'cents-guide-sample-reading',
            title: 'Distinguishing a qualified claim from overstatement',
            topic: 'Reading and comprehension: implicit meaning and scope',
            stimulusMd:
              'When coastal cities widen shipping channels to admit deeper container vessels, tidal amplitude upstream often increases because friction against the riverbed falls. Yet dredging is rarely the sole driver of higher high-tide peaks: regional sea-level rise elevates the baseline, while storm-surge barriers built near river mouths can reflect incoming waves back into outer harbours. Engineers evaluating flood risk therefore model channel depth alongside bathymetry and coastal structures rather than attributing flood trends to dredging alone.',
            stemMd: 'Which conclusion is most strongly supported by the passage?',
            options: [
              { id: 'A', text: 'Deepening a harbour channel never increases upstream tidal amplitude unless a storm-surge barrier is also built.', note: 'Contradicts the first sentence, which states that channel widening and deepening often increases upstream tidal amplitude by lowering bed friction.' },
              { id: 'B', text: 'Channel dredging can raise upstream high-tide peaks, though other physical factors can amplify flooding at the same time.', note: '' },
              { id: 'C', text: 'Regional sea-level rise accounts for a greater share of urban coastal flooding than either dredging or wave reflection.', note: 'The passage notes that all three mechanisms contribute without ranking sea-level rise quantitatively above the others.' },
              { id: 'D', text: 'Storm-surge barriers prevent high-tide peaks from rising inside outer harbours.', note: 'Reverses the text: storm-surge barriers can reflect incoming waves back into outer harbours, increasing risk there.' },
              { id: 'E', text: 'Coastal engineers can reliably forecast flood trends from historical dredging records alone.', note: 'Directly opposes the final sentence, which states engineers model channel depth alongside bathymetry and structures rather than dredging alone.' },
            ],
            answer: 'B',
            workingMd:
              'Sentence 1 states that widening/deepening channels often raises upstream tidal amplitude, while sentences 2–3 add that sea-level rise and reflected waves from storm-surge barriers act alongside dredging, so engineers model all factors together. The statement that channel dredging can raise upstream peaks while other physical factors act concurrently matches the passage without adding unstated rankings or absolutes.',
            lesson: 'On B2 inference items, prefer qualified claims ("can", "alongside", "rarely the sole driver") over options introducing absolutes ("never") or unstated rankings ("a greater share").',
          },
        ],
      },
      {
        id: 'mathematics',
        heading: '2. Mathematics (15 questions · 30 minutes)',
        introMd: 'Mathematics carries 15 questions at 2 minutes per question with no calculator — clean algebra and geometric insight beat brute calculation.',
        questions: [
          {
            id: 'cents-guide-sample-math',
            title: 'Finding a tangent circle without expanding everything',
            topic: 'Mathematics: analytic geometry',
            stemMd:
              'A circle with centre $C(4, 3)$ touches the straight line $3x + 4y - 4 = 0$ at a single point of tangency. What is the radius of this circle?',
            options: [
              { id: 'A', text: '$2$', note: 'Results from dropping the $-4$ constant in the numerator or dividing by $5^2 = 25$ incorrectly after misreading the line equation.' },
              { id: 'B', text: '$4$', note: '' },
              { id: 'C', text: '$5$', note: '$5 = \\sqrt{3^2 + 4^2}$ is the denominator of the distance formula (and the distance from the origin to the centre), not the circle’s radius.' },
              { id: 'D', text: '$20$', note: 'Forgets to divide $|3(4) + 4(3) - 4| = 20$ by $\\sqrt{3^2 + 4^2} = 5$.' },
              { id: 'E', text: '$\\tfrac{28}{5}$', note: 'Adds $+4$ instead of subtracting $-4$ when substituting $(4, 3)$ into $3x + 4y - 4$.' },
            ],
            answer: 'B',
            workingMd: `A circle tangent to a line has radius equal to the perpendicular distance from its centre $(x_0, y_0) = (4, 3)$ to the line $ax + by + c = 0$:

$$r = \\frac{|ax_0 + by_0 + c|}{\\sqrt{a^2 + b^2}} = \\frac{|3(4) + 4(3) - 4|}{\\sqrt{3^2 + 4^2}} = \\frac{|12 + 12 - 4|}{\\sqrt{9 + 16}} = \\frac{20}{5} = 4$$`,
            lesson: 'Tangent-circle distance problems almost always use a Pythagorean triple like $3$–$4$–$5$ so the denominator simplifies cleanly without a calculator.',
          },
        ],
      },
      {
        id: 'reasoning-on-texts-and-data',
        heading: '3. Reasoning on texts and data (15 questions · 30 minutes)',
        introMd: 'Combines formal deduction (conditionals, quantifiers, sets), table/chart manipulation and algebraic word modelling.',
        questions: [
          {
            id: 'cents-guide-sample-reasoning',
            title: 'Negating a universal implication cleanly',
            topic: 'Reasoning on texts and data: logic and quantifiers',
            stemMd:
              'A research archive states: "Every dataset deposited before May includes a calibration log, and at least one dataset is public." Which statement is the exact logical negation of this claim?',
            options: [
              { id: 'A', text: 'No dataset deposited before May includes a calibration log, and no dataset is public.', note: 'Strengthens "not every" into "none", which is a contrary rather than the logical negation of a universal quantifier.' },
              { id: 'B', text: 'Some dataset deposited before May does not include a calibration log, or no dataset is public.', note: '' },
              { id: 'C', text: 'Some dataset deposited before May does not include a calibration log, and no dataset is public.', note: 'Applies De Morgan’s law to each clause individually while leaving "and" unchanged instead of turning "and" into "or".' },
              { id: 'D', text: 'Every dataset deposited after May omits a calibration log, or at least one dataset is private.', note: 'Changes the subject set to datasets deposited after May and misnegates "at least one dataset is public".' },
              { id: 'E', text: 'If a dataset is public, it was deposited before May without a calibration log.', note: 'Introduces a conditional link between being public and the deposit date that never appeared in the original claim.' },
            ],
            answer: 'B',
            workingMd: `Let $P$ be "every dataset deposited before May includes a calibration log" and $Q$ be "at least one dataset is public". The archive asserts $P \\land Q$.

By De Morgan’s law, $\\neg(P \\land Q) \\equiv (\\neg P) \\lor (\\neg Q)$:
- $\\neg P$: **some dataset deposited before May does not include a calibration log**
- $\\neg Q$: **no dataset is public**

Joining them with **or** gives: "Some dataset deposited before May does not include a calibration log, or no dataset is public."`,
            lesson: 'When negating a conjunction $P \\land Q$, remember two simultaneous flips: "and" becomes "or", and "every $X$ has $Y$" becomes "some $X$ lacks $Y$".',
          },
        ],
      },
      {
        id: 'biology',
        heading: '4. Biology (10 questions · 20 minutes)',
        introMd: 'Covers biological molecules, cells, division & genetics, plants & ecology, and human physiology.',
        questions: [
          {
            id: 'cents-guide-sample-biology',
            title: 'Tracking chromosome and chromatid counts across the cell cycle',
            topic: 'Biology: cell cycle and mitosis',
            stemMd:
              'A diploid somatic cell of a species has $2n = 14$ chromosomes in the $G_1$ phase of interphase. How many chromosomes and how many sister chromatids does this cell contain at metaphase of mitosis?',
            options: [
              { id: 'A', text: '$14$ chromosomes and $14$ chromatids', note: 'Ignores DNA replication during S phase, which doubles each chromosome into two sister chromatids before mitosis.' },
              { id: 'B', text: '$28$ chromosomes and $28$ chromatids', note: 'Mistakenly counts each sister chromatid as an independent chromosome before anaphase centromere separation.' },
              { id: 'C', text: '$14$ chromosomes and $28$ chromatids', note: '' },
              { id: 'D', text: '$7$ chromosomes and $14$ chromatids', note: 'Halves the diploid number ($n = 7$), which describes metaphase II of meiosis in a daughter cell rather than mitosis.' },
              { id: 'E', text: '$28$ chromosomes and $56$ chromatids', note: 'Doubles the DNA content twice (both after S phase and again at metaphase).' },
            ],
            answer: 'C',
            workingMd:
              'In $G_1$, the cell has $2n = 14$ chromosomes, each consisting of $1$ DNA molecule ($1$ chromatid). During S phase, every chromosome is replicated, so by $G_2$ and mitotic metaphase there are still **$14$ chromosomes** (counted by centromeres), each made of $2$ sister chromatids — making **$28$ chromatids** in total. Chromosome number doubles to $28$ only transiently at anaphase once sister chromatids separate.',
            lesson: 'Count chromosomes by **centromeres** and chromatids by **DNA strands**. Replication changes chromatid count ($14 \\to 28$) without changing chromosome count until anaphase.',
          },
        ],
      },
      {
        id: 'chemistry',
        heading: '5. Chemistry (10 questions · 20 minutes)',
        introMd: 'Spans all ten CISIA Chemistry nuclei from gas laws and stoichiometry to equilibrium, acids/bases, redox and organic chemistry.',
        questions: [
          {
            id: 'cents-guide-sample-chemistry',
            title: 'Limiting reagent and gas yield',
            topic: 'Chemistry: chemical reactions and stoichiometry',
            stemMd:
              'Hydrogen reacts with nitrogen according to $\\mathrm{N_2(g)} + 3\\,\\mathrm{H_2(g)} \\rightarrow 2\\,\\mathrm{NH_3(g)}$. If $4.0\\,\\mathrm{mol}$ of $\\mathrm{N_2}$ and $9.0\\,\\mathrm{mol}$ of $\\mathrm{H_2}$ react completely, what is the maximum amount of $\\mathrm{NH_3}$ formed and which reactant remains in excess?',
            options: [
              { id: 'A', text: '$6.0\\,\\mathrm{mol}$ $\\mathrm{NH_3}$; $1.0\\,\\mathrm{mol}$ $\\mathrm{N_2}$ remains', note: '' },
              { id: 'B', text: '$8.0\\,\\mathrm{mol}$ $\\mathrm{NH_3}$; $0\\,\\mathrm{mol}$ excess', note: 'Treats $\\mathrm{N_2}$ as limiting ($4.0 \\times 2 = 8.0\\,\\mathrm{mol}$), which would require $12.0\\,\\mathrm{mol}$ of $\\mathrm{H_2}$ instead of the $9.0\\,\\mathrm{mol}$ available.' },
              { id: 'C', text: '$6.0\\,\\mathrm{mol}$ $\\mathrm{NH_3}$; $3.0\\,\\mathrm{mol}$ $\\mathrm{N_2}$ remains', note: 'Subtracts $9.0$ from $4.0$ incorrectly or confuses the $1:3$ $\\mathrm{N_2}:\\mathrm{H_2}$ stoichiometry.' },
              { id: 'D', text: '$9.0\\,\\mathrm{mol}$ $\\mathrm{NH_3}$; $1.0\\,\\mathrm{mol}$ $\\mathrm{H_2}$ remains', note: 'Assumes $1:1$ stoichiometry between $\\mathrm{H_2}$ and $\\mathrm{NH_3}$ rather than $3:2$.' },
              { id: 'E', text: '$4.5\\,\\mathrm{mol}$ $\\mathrm{NH_3}$; $2.5\\,\\mathrm{mol}$ $\\mathrm{N_2}$ remains', note: 'Halves $\\mathrm{H_2}$ moles instead of multiplying by the stoichiometric ratio $\\frac{2}{3}$.' },
            ],
            answer: 'A',
            workingMd: `Divide each starting molar amount by its stoichiometric coefficient:
- $\\mathrm{N_2}$: $4.0 / 1 = 4.0$
- $\\mathrm{H_2}$: $9.0 / 3 = 3.0$ (smaller, so $\\mathrm{H_2}$ is the limiting reagent)

Using the $3\\,\\mathrm{mol}\\,\\mathrm{H_2}$ : $2\\,\\mathrm{mol}\\,\\mathrm{NH_3}$ ratio, product formed is $9.0 \\times \\frac{2}{3} = 6.0\\,\\mathrm{mol}$ of $\\mathrm{NH_3}$. Consumed $\\mathrm{N_2}$ is $9.0 / 3 = 3.0\\,\\mathrm{mol}$, leaving $4.0 - 3.0 = 1.0\\,\\mathrm{mol}$ of $\\mathrm{N_2}$ in excess.`,
            lesson: 'Divide moles by stoichiometric coefficients first: the smaller quotient immediately names both the limiting reagent and the reaction extent $\\xi$.',
          },
        ],
      },
      {
        id: 'physics',
        heading: '6. Physics (5 questions · 10 minutes)',
        introMd: 'Five concise questions in 10 minutes across vectors, kinematics, dynamics/energy, fluids/thermodynamics and electromagnetism/waves.',
        questions: [
          {
            id: 'cents-guide-sample-physics',
            title: 'Applying energy conservation on a frictionless ramp',
            topic: 'Physics: mechanics and energy conservation',
            stemMd:
              'A small $2.0\\,\\mathrm{kg}$ block starts from rest at a vertical height of $5.0\\,\\mathrm{m}$ above the floor and slides down a smooth, frictionless curved track. Taking $g = 10\\,\\mathrm{m\\,s^{-2}}$, what is its speed at the bottom of the track?',
            options: [
              { id: 'A', text: '$5.0\\,\\mathrm{m\\,s^{-1}}$', note: 'Drops the factor of $2$ in $v = \\sqrt{2gh}$ (or solves $\\frac{1}{2}v^2 = gh / 2$ mistakenly) and then takes a wrong square root.' },
              { id: 'B', text: '$10\\,\\mathrm{m\\,s^{-1}}$', note: '' },
              { id: 'C', text: '$20\\,\\mathrm{m\\,s^{-1}}$', note: 'Forgets the square root or multiplies by mass $2.0\\,\\mathrm{kg}$ ($2\\sqrt{2gh}$).' },
              { id: 'D', text: '$50\\,\\mathrm{m\\,s^{-1}}$', note: 'Computes $v = gh = 10 \\times 5.0$ without multiplying by $2$ or taking the square root.' },
              { id: 'E', text: '$100\\,\\mathrm{m\\,s^{-1}}$', note: 'Computes $v^2 = 2gh = 100\\,\\mathrm{m^2\\,s^{-2}}$ and forgets the final square root.' },
            ],
            answer: 'B',
            workingMd: `With no friction, mechanical energy is conserved:

$$mgh = \\frac{1}{2}mv^2 \\implies v = \\sqrt{2gh} = \\sqrt{2 \\times 10 \\times 5.0} = \\sqrt{100} = 10\\,\\mathrm{m\\,s^{-1}}$$

Notice that mass $m = 2.0\\,\\mathrm{kg}$ cancels out cleanly.`,
            lesson: 'Because $\\frac{1}{2}mv^2 = mgh$ cancels $m$, any mass stated in a frictionless slide problem is extra data unless energy in joules is requested.',
          },
        ],
      },
    ],
    afterMd: `## About these sample questions

Written and checked by the UniExamer education and assessment team on 1 December 2026 specifically for this guide. They are original practice items, not CISIA test questions, and do not appear in UniExamer’s timed practice or 65-question CEnT-S simulation bank.`,
  },
};

export const centSNormalisedScoreGuide: Guide = {
  slug: 'cent-s-normalised-score-and-macro-periods',
  metaTitle: 'CEnT-S Normalised Score, Macro-Periods & Guessing Rules',
  title: 'How the CISIA CEnT-S normalised score, macro-periods and negative marking work (2026/27)',
  answer:
    'In the 2026/27 CISIA CEnT-S, raw scoring awards +1 for a right answer, 0 for a blank and −0.25 for a wrong answer across 65 five-option questions (maximum raw total 65). At the close of each of the five macro-periods, CISIA adds a section-level normalisation correction equal to the section question count minus the sum of cohort item ease coefficients on that test form. You may sit the CEnT-S at most once per macro-period (€55 fee), and guessing yields a positive expected score whenever you eliminate at least one option.',
  description:
    'Complete 2026/27 CISIA CEnT-S scoring guide: +1 / 0 / −0.25 raw score, macro-period normalised formula, 5 test windows, CEnT@UNI vs CEnT@HOME and guessing maths.',
  examKeys: ['cent-s'],
  hubSlug: 'cisia-cent-s',
  publishedOn: '2026-12-01',
  updatedOn: '2026-12-01',
  readingMinutes: 7,
  sources: [
    { label: 'CEnT Rules — official regulation PDF (Arts. 1.3, 1.4, 2, 3, 4)', url: CISIA_CENT_RULES_PDF, publisher: 'CISIA' },
    { label: 'CEnT Rules overview page', url: CISIA_CENT_RULES, publisher: 'CISIA' },
    { label: 'CEnT-S structure and syllabus (October 2026 Amendments)', url: CISIA_CENT_S_STRUCTURE, publisher: 'CISIA' },
    { label: 'CISIA test calendar', url: CISIA_CALENDAR, publisher: 'CISIA' },
  ],
  bodyMd: `## 1. Raw score vs CISIA normalised score

According to CISIA’s official regulation ([Rules-CEnT.pdf](${CISIA_CENT_RULES_PDF}), Art. 1.3), every CEnT-S question has **five options**, with **only one correct answer**, scored as:

- **+1 point** for each correct response
- **0 points** for each unanswered question
- **−0.25 points** for each incorrect response

At the end of your sitting, your screen immediately displays the number of correct, wrong and omitted questions per section — your **raw score** out of 65. Because different candidates receive different randomised forms drawn from CISIA’s item bank, CISIA computes an official **normalised score** at the end of each macro-period ([Rules-CEnT.pdf](${CISIA_CENT_RULES_PDF}), Art. 1.4):

1. Across all candidates who sat during that macro-period, CISIA calculates the empirical **ease coefficient** of every administered item.
2. For each section of a candidate’s form, CISIA calculates a correction factor equal to:
   $$\\text{Correction}_{\\text{section}} = N_{\\text{section}} - \\sum_{i \\in \\text{section}} \\text{ease}_i$$
   and adds that correction to the candidate’s raw section score.

Because those cohort ease coefficients depend on live candidate performance across the full macro-period, no practice platform — UniExamer included — can compute your official normalised score in advance. Use our [65-question CEnT-S mock simulation](/practice/cent-s) to benchmark raw accuracy and pacing per section.

## 2. The five macro-periods (1 November 2026 – 31 October 2027)

You may take the CEnT-S **at most once per macro-period** regardless of university or mode ([Rules-CEnT.pdf](${CISIA_CENT_RULES_PDF}), Art. 2), for a **€55** registration fee per booking:

| Macro-period | Test window | Normalised score published by |
| --- | --- | --- |
| 1 | November – December – January | 29 January |
| 2 | February – March | 31 March |
| 3 | April – May | 31 May |
| 4 | June – July | 30 July |
| 5 | August – September | 17 September |

## 3. When to guess under +1 / 0 / −0.25

Because each item has five choices, the expected value $E$ of a guess after eliminating $k$ clearly wrong choices ($5 - k$ choices left) is:

$$E(k) = \\frac{1}{5 - k}(+1) + \\frac{4 - k}{5 - k}(-0.25)$$

- **Blind guess ($k = 0$):** $E = \\frac{1}{5}(1) - \\frac{4}{5}(0.25) = 0$.
- **Eliminate 1 choice ($k = 1$):** $E = \\frac{1}{4}(1) - \\frac{3}{4}(0.25) = +0.0625$ points.
- **Eliminate 2 choices ($k = 2$):** $E = \\frac{1}{3}(1) - \\frac{2}{3}(0.25) = +0.167$ points.
- **Eliminate 3 choices ($k = 3$):** $E = \\frac{1}{2}(1) - \\frac{1}{2}(0.25) = +0.375$ points.

Leave a question blank only when all five options look equally plausible; answer whenever you can genuinely rule out at least one option.

## 4. CEnT@UNI vs CEnT@HOME rules

- **CEnT@UNI:** Sat in person in university IT rooms using university terminals.
- **CEnT@HOME:** Sat remotely inside CISIA’s **Webex** virtual room using your computer plus a mobile device camera positioned behind you at roughly $45^\\circ$ showing the desk, hands, computer screen and closed room door.
- **No calculator or aids:** Only blank scratch paper and a pen are permitted in either mode ([Rules-CEnT.pdf](${CISIA_CENT_RULES_PDF}), Art. 4.1.4 & 4.2.4). Check your programme’s *bando* first: some institutions (such as **Politecnico di Torino** from 2027/28) accept **CEnT@UNI** only.

## Next steps

- Study the complete syllabus interactively in our [free CEnT-S course](/courses/cent-s) and paired [70-page CEnT-S slide deck](/courses/cent-s/slides).
- Work through six worked examples across all sections in [CEnT-S sample questions](/guides/cent-s-sample-questions).
- Read university-by-university rules on our [CISIA CEnT-S exam hub](/exams/cisia-cent-s).`,
};
