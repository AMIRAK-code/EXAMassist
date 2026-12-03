import { md, type CourseSlide } from '../../../types';

export const slidesPart1: CourseSlide[] = [
  {
    page: 1,
    slug: 'cents-slide-01-architecture',
    unitSlug: 'getting-started',
    lessonSlug: 'format-sections-and-normalised-score',
    title: 'CEnT-S 2026/27 Architecture and Section Breakdown',
    subtitle: 'Master the 6-section, 65-question format in 140 minutes that replaces English TOLC-I, TOLC-E, and TOLC-F for Italian admissions.',
    bodyMd: md`
#### CEnT-S Structural Overview
The CISIA CEnT-S exam is structured into six distinct sections administered across 140 total minutes. Unlike legacy TOLC exams, CEnT-S introduces standardized national benchmarking.

| Section | Questions | Time Limit | Focus & Scope |
| :--- | :---: | :---: | :--- |
| **1. Reading and comprehension** | 10 | 30 min | CEFR B2 texts, inference, cohesion, vocabulary |
| **2. Mathematics** | 15 | 30 min | Algebra, functions, geometry, trig, probability, statistics |
| **3. Reasoning on texts and data** | 15 | 30 min | Logic, sets, tables, charts, algebraic modelling |
| **4. Biology** | 10 | 20 min | Biomolecules, cells, genetics, plants & physiology |
| **5. Chemistry** | 10 | 20 min | Matter, bonding, stoichiometry, equilibria, pH & organic |
| **6. Physics** | 5 | 10 min | Kinematics, dynamics, fluids, thermo, DC circuits & waves |

#### Exam Logistics & Transition
- **Digital Delivery**: Conducted either in person at authorized university computer labs (CEnT@UNI) or remotely via secure proctoring (CEnT@HOME).
- **Replacement Scope**: Fully replaces former individual English TOLC variants (TOLC-I, TOLC-E, TOLC-F) for participating Italian universities.
- **Pacing Rule**: Each section is strictly timed with independent locks; no time can be carried over between sections.
    `,
    keyBoxMd: md`
#### Core Rule
Total exam duration is exactly 140 minutes for 65 questions. Time management per section is non-negotiable since uncompleted sections lock automatically.
    `,
    notesMd: md`
#### Lecturer Study Notes
CISIA tests time-pressure adaptation right from the opening section. Candidates frequently linger too long on dense Reading passages, leaving themselves rushed once the 30-minute Mathematics clock begins. Practice strict section pacing where Reasoning on texts and data averages at most 2 minutes per question.
    `
  },
  {
    page: 2,
    slug: 'cents-slide-02-scoring',
    unitSlug: 'getting-started',
    lessonSlug: 'format-sections-and-normalised-score',
    title: 'Raw Scoring vs Macro-Period Normalised Scores',
    subtitle: 'Understand how raw tally points convert into CISIA adjusted macro-period scores accounting for test item difficulty coefficients.',
    bodyMd: md`
#### Raw Scoring Mechanics
Each question carries a specific point weight based on correctness and penalty rules:
- **Correct Answer**: +1.00 point
- **Unanswered Question**: 0.00 points (no penalty)
- **Incorrect Answer**: -0.25 point penalty

#### Normalisation Formula
CISIA applies a macro-period adjustment coefficient to ensure cross-session equity:

$$\text{Score} = N - \sum_{i=1}^{k} c_i$$

where $N$ represents the raw aggregate score and $c_i$ denotes the ease coefficient of session difficulty assigned by CISIA psychometric models.

| Response Type | Points Awarded | Strategic Action |
| :--- | :---: | :--- |
| Correct | +1.00 | Target for high confidence |
| Omitted | 0.00 | Optimal when probability of guessing < 20% |
| Incorrect | -0.25 | Avoid blind guessing across 5 options |
    `,
    keyBoxMd: md`
#### Decision Rule
Never guess blindly on 5-option multiple choice items because the expected value of a random guess with a -0.25 penalty is negative.
    `,
    notesMd: md`
#### Lecturer Study Notes
In 2-minute diagnostic checks, candidates must calculate raw thresholds quickly. For example, answering 40 correct, 10 incorrect, and 15 omitted yields $40(1) + 10(-0.25) + 15(0) = 40 - 2.5 = 37.5$ raw score before normalization.
    `
  },
  {
    page: 3,
    slug: 'cents-slide-03-macro-periods',
    unitSlug: 'getting-started',
    lessonSlug: 'format-sections-and-normalised-score',
    title: 'Macro-Periods, Booking Rules, and University Bandi',
    subtitle: 'Navigate the 5 annual testing windows, €55 registration fees, and how 19+ universities weight sections in official degree bandi.',
    bodyMd: md`
#### Annual Macro-Periods (Nov-Sep)
CISIA partitions the academic admissions calendar into five distinct testing windows:
1. **Window 1 (Nov-Jan)**: Early attempts for winter rolling admissions.
2. **Window 2 (Feb-Mar)**: Primary sitting for spring engineering cohorts.
3. **Window 3 (Apr-May)**: Mid-year standard window.
4. **Window 4 (Jun-Jul)**: High-volume summer window.
5. **Window 5 (Aug-Sep)**: Final clearance window before autumn term.

#### University Bandi Requirements
- **Fee Structure**: Standard booking fee is €55 per session payable directly via the CISIA portal.
- **Section Weighting**: Individual university *bandi* (call for applications) apply custom weighting multipliers to Mathematics, Physics, and Logic sections.
    `,
    keyBoxMd: md`
#### Exam Trap
Assuming all universities weight sections equally. Always check the specific university *bando* to see if Mathematics or Logic receives a 2.0x multiplier.
    `,
    notesMd: md`
#### Lecturer Study Notes
Candidates can sit CEnT-S multiple times across macro-periods, retaining their highest normalized score for university ranking submissions. Budgeting €55 per attempt requires strategic preparation rather than trial-and-error sittings.
    `
  },
  {
    page: 4,
    slug: 'cents-slide-04-expected-value',
    unitSlug: 'getting-started',
    lessonSlug: 'penalty-pacing-and-section-locks',
    title: 'Expected-Value Mathematics of Option Elimination',
    subtitle: 'Calculate exact mathematical expected values when eliminating 1, 2, or 3 distractor choices on 5-option CISIA items.',
    bodyMd: md`
#### Expected Value Formula
The expected value $EV$ of guessing when $k$ incorrect options remain out of 5 total choices is expressed as:

$$EV = P(\text{correct}) \times (+1) + P(\text{incorrect}) \times (-0.25)$$

#### Elimination Scenarios
- **Blind Guess (0 eliminated)**: 
  
$$EV = \frac{1}{5}(1) + \frac{4}{5}(-0.25) = 0.20 - 0.20 = 0.00$$

- **1 Distractor Eliminated (4 remain)**: 
  
$$EV = \frac{1}{4}(1) + \frac{3}{4}(-0.25) = 0.25 - 0.1875 = +0.0625$$

- **2 Distractors Eliminated (3 remain)**: 
  
$$EV = \frac{1}{3}(1) + \frac{2}{3}(-0.25) = 0.333 - 0.167 = +0.167$$

- **3 Distractors Eliminated (2 remain)**: 
  
$$EV = \frac{1}{2}(1) + \frac{1}{2}(-0.25) = 0.50 - 0.125 = +0.375$$
    `,
    keyBoxMd: md`
#### Core Rule
Never guess blindly ($EV = 0$). Only guess when you can eliminate at least one distractor to push expected value into positive territory.
    `,
    notesMd: md`
#### Lecturer Study Notes
CISIA designs distractors to tempt blind guessing. In timed drills, teach students that eliminating even a single obviously absurd option turns a zero-EV gamble into a statistically profitable +0.0625 expected gain.
    `
  },
  {
    page: 5,
    slug: 'cents-slide-05-clock-discipline',
    unitSlug: 'getting-started',
    lessonSlug: 'penalty-pacing-and-section-locks',
    title: 'Section-Lock Clock Discipline & Two-Pass Pacing',
    subtitle: 'Implement robust time-allocation strategies to conquer rigid section locks without relying on calculators.',
    bodyMd: md`
#### Two-Pass Execution Framework
To prevent time depletion on complex mathematical items, apply a strict two-pass methodology:

| Pass Phase | Target Action | Time Allocation |
| :--- | :--- | :--- |
| **Pass 1: Triage** | Solve all fast, direct recall and simple computation items | First 60% of section time |
| **Pass 2: Resolution** | Tackle flagged multi-step logic and algebraic problems | Remaining 40% of section time |

#### Mental Arithmetic Constraints
- **No Calculator Policy**: All arithmetic, fraction reduction, and percentage calculations must be executed by hand.
- **Approximation Drills**: Practice rounding numbers to 2 significant figures to estimate ratios and square roots instantly.
    `,
    keyBoxMd: md`
#### Decision Rule
If a question takes longer than 90 seconds on Pass 1, bubble an estimate, flag it, and move forward immediately to protect section score yield.
    `,
    notesMd: md`
#### Lecturer Study Notes
Candidates fail to finish Mathematics not due to lack of knowledge, but due to spending 4 minutes on a single algebraic simplification. Enforce strict 90-second cutoffs during mock simulations.
    `
  },
  {
    page: 6,
    slug: 'cents-slide-06-proctoring-rules',
    unitSlug: 'getting-started',
    lessonSlug: 'penalty-pacing-and-section-locks',
    title: 'CEnT@UNI vs CEnT@HOME Webex Proctoring Protocols',
    subtitle: 'Master technical setup requirements, 45-degree mobile camera angles, and strict disqualification triggers.',
    bodyMd: md`
#### Proctoring Environment Comparison
- **CEnT@UNI (On-Site)**: Administered in secure university computer laboratories with locked workstation configurations and physical invigilators.
- **CEnT@HOME (Remote Webex)**: Requires rigorous remote monitoring via Webex with dual-device camera setups.

#### Setup Requirements & Disqualifiers
- **Camera Angle**: Secondary mobile device must be positioned at a 45-degree angle behind the candidate, displaying both hands, workspace, and computer screen.
- **Scratch Paper**: Only blank sheets approved by proctors may be used; must be shown to the camera before and after testing.
- **Disqualifying Infractions**: Looking away from the screen for extended periods, wearing headphones, or having unauthorized notes triggers instant exam annulment.
    `,
    keyBoxMd: md`
#### Core Rule
Any breach of the 45-degree camera framing or detection of secondary browser windows results in immediate disqualification without appeal.
    `,
    notesMd: md`
#### Lecturer Study Notes
Technical disqualifications account for a notable percentage of failed remote sittings. Candidates must rehearse their exact physical desk setup, lighting, and phone charger placement 48 hours prior to exam day.
    `
  },
  {
    page: 7,
    slug: 'cents-slide-07-reading-blueprint',
    unitSlug: 'reading-and-comprehension',
    lessonSlug: 'explicit-claims-and-abstraction',
    title: 'Reading & Comprehension Blueprint (CEFR B2)',
    subtitle: 'Conquer the 10-question, 30-minute reading module by mastering journalistic essays and literary excerpts.',
    bodyMd: md`
#### Module Structural Parameters
- **Time Window**: 30 minutes for 10 passage-based questions.
- **Text Genres**: Academic essays, journalistic opinion pieces, cultural critiques, and 20th-century literary prose.
- **Question Distribution**: Mix of explicit detail retrieval, implicit authorial intent, structural function, and vocabulary-in-context.

#### Strategic Passage Approach
1. **First Pass (3 min)**: Skim headings, introductory paragraphs, and concluding sentences to capture macro-thesis.
2. **Second Pass (2 min)**: Read questions before diving deep into specific text lines.
3. **Execution (25 min)**: Match question prompts to text paragraphs using locator keywords.
    `,
    keyBoxMd: md`
#### Decision Rule
Never read the entire dense passage word-for-word on the first pass; read with active intent guided by question stems.
    `,
    notesMd: md`
#### Lecturer Study Notes
CISIA reading items evaluate synthesis under severe time pressure (3 minutes per question including reading time). Train students to identify transitional markers (*however*, *consequently*, *conversely*) as structural signposts.
    `
  },
  {
    page: 8,
    slug: 'cents-slide-08-thesis-vs-illustration',
    unitSlug: 'reading-and-comprehension',
    lessonSlug: 'explicit-claims-and-abstraction',
    title: 'Mapping Main Thesis vs Supporting Illustration',
    subtitle: 'Distinguish core argumentative claims from anecdotal examples and spot scope-creep distractors.',
    bodyMd: md`
#### Argumentative Anatomy
Recognizing how authors structure arguments prevents falling for common distractor traps:

| Structural Element | Function in Text | Distractor Trap |
| :--- | :--- | :--- |
| **Main Thesis** | Core overarching claim defended by author | Treating a minor supporting premise as the main conclusion |
| **Supporting Illustration** | Anecdote, historical data, or case study | Generalizing a specific example into a universal law |
| **Counterargument** | Concession to opposing viewpoint | Misinterpreting the author\'s quotation of a critic as agreement |

#### Scope-Creep Detection
Distractors frequently introduce extreme extrapolations that are plausible in real life but entirely unsupported by the text.
    `,
    keyBoxMd: md`
#### Exam Trap
Choosing an answer option that states a true factual fact about the world that was never explicitly argued or implied by the passage author.
    `,
    notesMd: md`
#### Lecturer Study Notes
When reviewing practice tests, ask students to underline the exact sentence in the passage that justifies their choice. If no sentence anchors the option, it is a distractor regardless of how logical it sounds.
    `
  },
  {
    page: 9,
    slug: 'cents-slide-09-quantifier-audit',
    unitSlug: 'reading-and-comprehension',
    lessonSlug: 'explicit-claims-and-abstraction',
    title: 'Quantifier Audit in Reading Options',
    subtitle: 'Examine absolute modifiers (always, exclusively, primarily) versus nuanced text qualifiers (often, some, tends to).',
    bodyMd: md`
#### The Power of Modifiers
CISIA test designers frequently insert absolute quantifiers into incorrect options to invalidate them.

| Modifier Class | Examples | Evaluative Treatment |
| :--- | :--- | :--- |
| **Absolute Modifiers** | *always*, *never*, *all*, *none*, *exclusively* | Highly suspicious; requires explicit universal proof in text |
| **Conditional Modifiers** | *generally*, *often*, *frequently*, *tends to* | Moderate likelihood; aligns with academic nuance |
| **Restrictive Modifiers** | *primarily*, *mostly*, *largely* | Check relative proportions described in passage |

#### Verification Rule
If a passage states "many scientific studies suggest," an option claiming "all scientists agree" is definitively false.
    `,
    keyBoxMd: md`
#### Core Rule
Treat absolute words (*always*, *never*, *all*) in reading options as red flags unless the source passage uses identical absolute terms.
    `,
    notesMd: md`
#### Lecturer Study Notes
Academic writing in CISIA passages is intentionally nuanced. Authors rarely make sweeping absolute claims. Spotting an unsupported absolute in an option allows instant elimination in under 10 seconds.
    `
  },
  {
    page: 10,
    slug: 'cents-slide-10-textual-inference',
    unitSlug: 'reading-and-comprehension',
    lessonSlug: 'inference-and-implicit-meaning',
    title: 'Necessary Textual Inference vs Plausible Speculation',
    subtitle: 'Differentiate between logically inescapable textual deductions and attractive real-world speculations.',
    bodyMd: md`
#### Inference Mechanics
An inference is a logical conclusion derived strictly from premises established in the text without external assumptions.

$$\text{Text Premise } (A) \implies \text{Inference } (B)$$

#### Comparison Matrix: Valid vs Invalid Inferences

| Dimension | Necessary Textual Inference | Plausible Real-World Speculation |
| :--- | :--- | :--- |
| **Derivation** | Derived exclusively from stated text facts | Requires outside general knowledge or personal belief |
| **Certainty** | Logically inescapable given the passage | Probable in reality, but textually unprovable |
| **CISIA Status** | Correct Option | Distractor Trap |

#### Worked Example
If a text notes that "industrial carbon output peaked in 2018 and declined steadily thereafter due to stricter municipal ordinances," a valid inference is that municipal ordinances impacted carbon output. A plausible speculation—such as "renewable energy subsidies caused this"—is incorrect because subsidies are never mentioned.
    `,
    keyBoxMd: md`
#### Decision Rule
The correct inference must be 100% supported by the text alone. If you need external knowledge to justify an option, it is a distractor.
    `,
    notesMd: md`
#### Lecturer Study Notes
This is the single most effective skill tested in the Reading comprehension subsection. Train candidates to ask: "Does the text force this conclusion, or does it merely permit it as one of many guesses?"
    `
  }
];
