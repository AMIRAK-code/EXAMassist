import type { SampleQuestionSet } from '@/lib/content/guides';
import type { HubContent } from './hub-content';
import {
  CISIA_CALENDAR,
  CISIA_CENT_PAGE,
  CISIA_CENT_RULES,
  CISIA_CENT_RULES_PDF,
  CISIA_CENT_S_STRUCTURE,
  CISIA_CENT_S_UNIVERSITIES,
} from './official-links';

/**
 * Primary CISIA CEnT-S hub (/exams/cisia-cent-s).
 *
 * Every exam fact is verified first-hand on 1 December 2026 against CISIA's
 * CEnT-S structure & syllabus page (October 2026 Amendments, cycle 1 November
 * 2026 - 31 October 2027), CISIA's CEnT rules and official PDF regulation
 * (Rules-CEnT.pdf), and CISIA's participating-universities list
 * (docs/research/cisia-cent-s.md).
 */

const centSHubSamples: SampleQuestionSet = {
  sections: [
    {
      id: 'cent-s-hub-samples',
      heading: 'Three quick CEnT-S worked examples',
      introMd:
        'One original question each from Mathematics, Reasoning on texts and data, and Chemistry — five options, one correct, no calculator, scored +1 / 0 / −0.25. Six more worked examples (one from every section of the test) live on our [CEnT-S sample questions guide](/guides/cent-s-sample-questions).',
      questions: [
        {
          id: 'cents-hub-sample-logarithm-domain',
          title: 'Solving a logarithmic equation without extraneous roots',
          topic: 'Mathematics: exponentials and logarithms',
          stemMd: 'How many real solutions does the equation $\\log_3(x + 2) + \\log_3(x - 4) = 3$ have?',
          options: [
            { id: 'A', text: '$0$', note: 'A real root greater than $4$ exists ($x = 7$), so the equation is not inconsistent.' },
            { id: 'B', text: '$1$', note: '' },
            { id: 'C', text: '$2$', note: 'Counts both roots of $(x + 2)(x - 4) = 27$ ($x = 7$ and $x = -5$), forgetting that $\\log_3(x - 4)$ requires $x > 4$.' },
            { id: 'D', text: '$3$', note: 'Confuses the right-hand side $3$ with the number of solutions; a quadratic equation has at most two roots.' },
            { id: 'E', text: 'Infinitely many', note: 'The equation is an algebraic identity only at isolated roots, not across an interval.' },
          ],
          answer: 'B',
          workingMd: `First write the domain condition: both arguments must be positive, so $x + 2 > 0$ and $x - 4 > 0$, which together require $x > 4$.

On $x > 4$, combine the logarithms using $\\log_3 A + \\log_3 B = \\log_3(AB)$:

$$\\log_3\\big[(x + 2)(x - 4)\\big] = 3 \\implies (x + 2)(x - 4) = 3^3 = 27$$

Expand and factorise:

$$x^2 - 2x - 8 = 27 \\implies x^2 - 2x - 35 = 0 \\implies (x - 7)(x + 5) = 0$$

Of the two algebraic roots $x = 7$ and $x = -5$, only $x = 7$ satisfies $x > 4$ (check: $\\log_3 9 + \\log_3 3 = 2 + 1 = 3$). Therefore there is **1** real solution.`,
          lesson: 'Write the domain inequality before merging logarithms: merging $\\log(A) + \\log(B)$ into $\\log(AB)$ widens the domain wherever $A$ and $B$ are both negative.',
        },
        {
          id: 'cents-hub-sample-table-rate',
          title: 'Comparing percentages against raw totals in a table',
          topic: 'Reasoning on texts and data: interpretation of data',
          stimulusMd: `| Campus | Applicants | Admitted | Enrolled |
| --- | ---: | ---: | ---: |
| North | 800 | 200 | 150 |
| Central | 500 | 150 | 120 |
| Harbour | 400 | 160 | 104 |`,
          stemMd:
            'The table shows applications, admission offers and actual enrolments at three campuses in one intake. Every enrolled student held an admission offer. Which campus had the highest **yield rate** (enrolled students as a percentage of admitted students)?',
          options: [
            { id: 'A', text: 'North, at 75%', note: 'North’s yield is $150 / 200 = 75\\%$, which is lower than Central’s $120 / 150 = 80\\%$. North only has the largest raw count of enrolled students.' },
            { id: 'B', text: 'Central, at 80%', note: '' },
            { id: 'C', text: 'Harbour, at 65%', note: 'Harbour has the highest admission rate ($160 / 400 = 40\\%$), not the highest yield rate ($104 / 160 = 65\\%$).' },
            { id: 'D', text: 'Central, at 24%', note: '$120 / 500 = 24\\%$ divides enrolled students by total applicants instead of by admitted students.' },
            { id: 'E', text: 'North and Central tied at 75%', note: 'Central’s ratio is $120 / 150 = 4 / 5 = 80\\%$, not $75\\%$.' },
          ],
          answer: 'B',
          workingMd: `The stem defines yield rate as **enrolled $\\div$ admitted**:

- **North:** $\\frac{150}{200} = \\frac{3}{4} = 75\\%$
- **Central:** $\\frac{120}{150} = \\frac{4}{5} = 80\\%$
- **Harbour:** $\\frac{104}{160} = \\frac{13}{20} = 65\\%$

Central has the highest yield rate, at **80%**.`,
          lesson: 'Circle the exact denominator named in the stem before dividing: table distractors almost always pair the right campus with the wrong denominator or the highest raw count.',
        },
        {
          id: 'cents-hub-sample-dilution-ph',
          title: 'Diluting a strong monoprotic acid',
          topic: 'Chemistry: solutions, acids, bases and pH',
          stemMd:
            'At $25\\,^\\circ\\mathrm{C}$, $10\\,\\mathrm{mL}$ of an aqueous $\\mathrm{HCl}$ solution with $\\mathrm{pH} = 2$ is diluted with pure water to a final volume of $1.0\\,\\mathrm{L}$. What is the $\\mathrm{pH}$ of the resulting solution?',
          options: [
            { id: 'A', text: '$3$', note: 'A $\\mathrm{pH}$ increase of $1$ unit corresponds to a $10$-fold dilution ($10\\,\\mathrm{mL}$ to $100\\,\\mathrm{mL}$), not a $100$-fold dilution to $1.0\\,\\mathrm{L}$.' },
            { id: 'B', text: '$4$', note: '' },
            { id: 'C', text: '$5$', note: 'Corresponds to a $1000$-fold dilution ($[\\mathrm{H^+}] = 10^{-5}\\,\\mathrm{M}$), which would require diluting $10\\,\\mathrm{mL}$ to $10\\,\\mathrm{L}$.' },
            { id: 'D', text: '$6$', note: 'Adds $4$ units instead of $2$; $1.0\\,\\mathrm{L} = 1000\\,\\mathrm{mL}$ is $100 \\times 10\\,\\mathrm{mL}$, not $10{,}000 \\times 10\\,\\mathrm{mL}$.' },
            { id: 'E', text: '$0.02$', note: 'Divides the $\\mathrm{pH}$ number itself by $100$; dilution scales molar concentration $[\\mathrm{H^+}]$, whereas $\\mathrm{pH} = -\\log_{10}[\\mathrm{H^+}]$ shifts additively.' },
          ],
          answer: 'B',
          workingMd: `$\\mathrm{HCl}$ is a strong monoprotic acid, so at $\\mathrm{pH} = 2$ we have $[\\mathrm{H^+}]_1 = 10^{-2}\\,\\mathrm{M}$.

Convert both volumes to the same unit: $V_1 = 10\\,\\mathrm{mL}$ and $V_2 = 1.0\\,\\mathrm{L} = 1000\\,\\mathrm{mL}$. The dilution factor is $\\frac{1000}{10} = 100$:

$$[\\mathrm{H^+}]_2 = \\frac{10^{-2}\\,\\mathrm{M}}{100} = 10^{-4}\\,\\mathrm{M}$$

Because $10^{-4}\\,\\mathrm{M}$ is still two orders of magnitude above water’s autoionisation ($10^{-7}\\,\\mathrm{M}$), $\\mathrm{pH} = -\\log_{10}(10^{-4}) = 4$.`,
          lesson: 'Each $10$-fold dilution of a strong acid raises its $\\mathrm{pH}$ by $1$ unit (provided the final concentration stays well above $10^{-7}\\,\\mathrm{M}$). Convert millilitres and litres before counting powers of ten.',
        },
      ],
    },
  ],
  afterMd: `## About these examples

Written and reviewed by the UniExamer education and assessment team for this guide, and published on 1 December 2026. They are original teaching items — never real CISIA questions — and are excluded from the live question bank so reading them spoils no timed session. For one worked sample from all six CEnT-S sections, open [CEnT-S sample questions with worked answers](/guides/cent-s-sample-questions).`,
};

export const centS: HubContent = {
  headline: 'CISIA CEnT-S preparation: 2026/27 format, free course, 70-page slide deck & 500+ questions',
  metaTitle: 'CISIA CEnT-S Prep: Free Course, 70 Slides & Practice Test',
  metaDescription:
    'CISIA CEnT-S exam preparation (2026/27): free interactive course, 70-page slide deck, 500+ reviewed questions, 65-question mock simulation and syllabus.',
  leadMd: `**The CEnT-S (*CISIA English Test – Sciences*) is CISIA’s unified English-language entrance exam for English-taught bachelor’s and single-cycle degrees at Italian public universities.** Introduced in November 2025 to replace the former English TOLC-I, English TOLC-E and English TOLC-F, the 2026/27 CEnT-S consists of **65 five-option questions across six separately timed sections in 140 minutes**: Reading and comprehension (10 in 30 min), Mathematics (15 in 30 min), Reasoning on texts and data (15 in 30 min), Biology (10 in 20 min), Chemistry (10 in 20 min) and Physics (5 in 10 min), with **no calculator** allowed.

Raw scoring awards **+1** for a correct answer, **0** for an unanswered question and **−0.25** for a wrong answer; at the end of each macro-period CISIA also publishes a **normalised score** adjusted for test-form difficulty, and each university weights the sections that match its degree programme. Start right away with our [free interactive CEnT-S course](/courses/cent-s), step through the paired [70-page CEnT-S course slide deck](/courses/cent-s/slides), read [worked sample questions for all six sections](/guides/cent-s-sample-questions), or take the free 12-question diagnostic.`,
  status: {
    heading: '2026/27 CEnT-S cycle: macro-periods, modes and rules confirmed by CISIA',
    checkedOn: '2026-12-01',
    bodyMd: `**Confirmed first-hand on CISIA’s CEnT-S pages and official regulation**

- **Administration cycle:** **1 November 2026 to 31 October 2027** under CISIA’s October 2026 Amendments ([structure and syllabus](${CISIA_CENT_S_STRUCTURE})).
- **Five macro-periods and normalised score publication dates** ([CEnT Rules PDF](${CISIA_CENT_RULES_PDF}), Art. 1.4 and 2):
  1. **November – December – January** → normalised score published by **29 January**
  2. **February – March** → normalised score published by **31 March**
  3. **April – May** → normalised score published by **31 May**
  4. **June – July** → normalised score published by **30 July**
  5. **August – September** → normalised score published by **17 September**
- **One attempt per macro-period & €55 fee:** you may sit the CEnT-S **at most once per macro-period**, across any university and delivery mode, for a non-refundable **€55** booking fee ([CEnT rules](${CISIA_CENT_RULES})).
- **Two delivery formats:** **CEnT@UNI** in university computer rooms, and **CEnT@HOME** remotely via a Webex virtual room using a laptop plus a mobile device camera placed behind you at roughly $45^\\circ$ showing your desk, hands, screen edge and closed room door. Always check your university’s admission call (*bando*): some institutions — including **Politecnico di Torino** from 2027/28 — accept **CEnT@UNI (in person) only**.
- **Raw vs normalised score:** at the end of your test you immediately see your raw counts per section; CISIA then adds a macro-period correction factor $(N_{\\text{section}} - \\sum \\text{item ease coefficients})$ per section at the close of the macro-period ([how CEnT-S normalisation works](/guides/cent-s-normalised-score-and-macro-periods)).`,
  },
  routes: {
    heading: 'Which universities and programmes use the CEnT-S (and when you need TOLC or IMAT instead)',
    bodyMd: `CISIA’s [participating universities page](${CISIA_CENT_S_UNIVERSITIES}) (verified 1 December 2026) lists **19 Italian public universities** using the CEnT-S for 2026/27 admissions — **Politecnico di Milano, Sapienza University of Rome, University of Padua, University of Milan (La Statale), Milano-Bicocca, Pisa, Trento, Florence, Pavia, Free University of Bozen-Bolzano, Campania Luigi Vanvitelli, Brescia, Messina, Perugia, Trieste, Udine, Chieti-Pescara, Cassino and Teramo** — with **Politecnico di Torino** joining from the **2027/28** international intake ([PoliTo transition guide](/exams/politecnico-di-torino-til)).

- **English-taught Engineering, Computer Science, Sciences, Economics, Pharmacy, Biology & Psychology:** check the programme’s *bando* for whether it requires the **CEnT-S**, which sections it weights (many engineering and economics tracks weight Mathematics and Reasoning heavily and zero-weight Biology/Chemistry, whereas pharmacy and life-science tracks weight Biology and Chemistry), and whether **CEnT@HOME** is accepted alongside **CEnT@UNI**.
- **English-taught Medicine, Dentistry & Veterinary Medicine at public universities:** these degrees do **not** use the CEnT-S; they admit via the national **IMAT** (60 questions in 100 minutes, +1.5 / 0 / −0.4). Prepare on our [IMAT hub](/exams/imat) and [free IMAT course](/courses/imat).
- **Italian-taught bachelor’s degrees:** Italian-language programmes continue to use CISIA’s Italian **TOLC-I, TOLC-E and TOLC-F** tests. Prepare on our [CISIA TOLC hub](/exams/cisia-tolc).`,
  },
  samples: {
    id: 'samples',
    heading: 'Worked CEnT-S sample questions',
    introMd:
      'Try each five-option question without a calculator before opening the step-by-step derivation and distractor breakdown.',
    set: centSHubSamples,
  },
  studyPlan: {
    id: 'study-plan',
    heading: 'How to prepare for the CEnT-S: an eight-week plan',
    bodyMd: `**Step zero: read your target university’s *bando* before you study.** Mathematics (15 questions) and Reasoning on texts and data (15 questions) together account for **30 of the 65 questions (46%)**, and Reading and comprehension adds **10 more (62% across those three sections)**. Confirm how your degree weights Biology (10), Chemistry (10) and Physics (5) so your study hours match your ranking formula. No practice score can predict CISIA’s cohort-normalised score.

1. **Weeks 1–2: Core quantitative & reasoning foundations (untimed).** Complete Units 1, 3 and 4 of our [free interactive CEnT-S course](/courses/cent-s), reviewing Slides 1–40 of the [70-page CEnT-S slide deck](/courses/cent-s/slides), and drill untimed topic sets in [Mathematics](/practice/cent-s?domain=cents-mathematics) and [Reasoning on texts and data](/practice/cent-s?domain=cents-reasoning-data) with pen and paper only.
2. **Weeks 3–4: Reading comprehension & the three sciences.** Work through Units 2, 5, 6 and 7 of the [CEnT-S course](/courses/cent-s) (Slides 41–70 of the [slide deck](/courses/cent-s/slides)), then practise [Reading and comprehension](/practice/cent-s?domain=cents-reading), [Biology](/practice/cent-s?domain=cents-biology), [Chemistry](/practice/cent-s?domain=cents-chemistry) and [Physics](/practice/cent-s?domain=cents-physics), prioritising the sciences your *bando* weights most.
3. **Weeks 5–6: Individual timed sections (strict section clocks).** Sit single timed sections (` +
      '30 min for Reading, Math and Reasoning; 20 min for Biology and Chemistry; 10 min for Physics' +
      `). Because unused minutes never carry over to the next section, practise a two-pass rhythm inside each section: bank clean 90-second items first, flag multi-step calculations for the remaining minutes, and answer whenever you eliminate at least one option ([guessing & normalisation guide](/guides/cent-s-normalised-score-and-macro-periods)).
4. **Weeks 7–8: Full 65-question, 140-minute simulations & mistake review.** Sit two or three full CEnT-S simulations in a single 140-minute sitting under real desk rules (blank paper + pen, zero calculator), revisit every missed question in your mistake notebook, and use the [70-page CEnT-S slide deck](/courses/cent-s/slides) as your final 48-hour formula and trap checklist. Remember: you get **one attempt per macro-period**, so book your target macro-period early on [CISIA’s calendar](${CISIA_CALENDAR}).`,
  },
  updatedOn: '2026-12-01',
  sources: [
    { label: 'CEnT-S structure and syllabus (October 2026 Amendments, 2026/27 cycle)', url: CISIA_CENT_S_STRUCTURE, publisher: 'CISIA' },
    { label: 'CEnT Rules — official regulation PDF (scoring, normalisation, macro-periods, conduct)', url: CISIA_CENT_RULES_PDF, publisher: 'CISIA' },
    { label: 'CEnT rules (attempts per macro-period, €55 fee and booking rules)', url: CISIA_CENT_RULES, publisher: 'CISIA' },
    { label: 'All about CEnT (purpose, replaced English TOLCs, CEnT@UNI and CEnT@HOME)', url: CISIA_CENT_PAGE, publisher: 'CISIA' },
    { label: 'Universities accepting the CEnT-S', url: CISIA_CENT_S_UNIVERSITIES, publisher: 'CISIA' },
    { label: 'CISIA CEnT and TOLC test calendar', url: CISIA_CALENDAR, publisher: 'CISIA' },
  ],
};
