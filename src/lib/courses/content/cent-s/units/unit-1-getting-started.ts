import { md, type Unit } from '../../../types';

export const gettingStartedUnit: Unit = {
  slug: 'getting-started',
  title: 'Format, normalisation and test-day strategy',
  summary: 'How the 65-question, 140-minute CISIA CEnT-S works in 2026/27: six separately timed sections, +1 / 0 / −0.25 raw scoring, macro-period normalisation, and CEnT@UNI vs CEnT@HOME rules.',
  lessons: [
    {
      slug: 'format-sections-and-normalised-score',
      title: 'The six CEnT-S sections and CISIA normalised scoring',
      summary: 'Master the 6 CEnT-S sections, question counts, timings, raw scoring rules, and macro-period normalisation formulas.',
      minutes: 20,
      objectives: [
        'Understand the structure and sequence of the six CEnT-S sections and their time allocations.',
        'Calculate raw scores using the +1, 0, and -0.25 scoring scheme for correct, omitted, and wrong answers.',
        'Apply macro-period normalisation adjustments based on cohort item ease coefficients across the academic year.'
      ],
      teachMd: md`
### Structure and Timing of the CEnT-S

The CISIA CEnT-S is the standardized admissions test for science and engineering degree courses, replacing legacy TOLC-I, TOLC-E, and TOLC-F formats. The exam is delivered digitally, either on university premises (CEnT@UNI) or remotely via web proctoring (CEnT@HOME). The test comprises exactly **65 questions** divided into **six separately timed sections** completed in a strict sequential order. 

| Section | Topic | Questions | Time Limit | Cumulative Time |
| :--- | :--- | :---: | :---: | :---: |
| **1** | Reading and Comprehension | 10 | 30 min | 30 min |
| **2** | Mathematics | 15 | 30 min | 60 min |
| **3** | Reasoning on texts and data | 15 | 30 min | 90 min |
| **4** | Biology | 10 | 20 min | 110 min |
| **5** | Chemistry | 10 | 20 min | 130 min |
| **6** | Physics | 5 | 10 min | 140 min |

### Raw Scoring Mechanics

Every question in the CEnT-S offers five multiple-choice options (A, B, C, D, E) with exactly one correct answer. The raw score ($S_{\text{raw}}$) is calculated per section and aggregated across the test according to the standard CISIA formula:

$S_{\text{raw}} = (+1 \times N_{\text{correct}}) + (0 \times N_{\text{omitted}}) + (-0.25 \times N_{\text{wrong}})$

- **Correct Answer**: Adds $+1.00$ point.
- **Omitted Answer**: Adds $0.00$ points (no penalty).
- **Incorrect Answer**: Deducts $-0.25$ points.

Across the entire 65-question exam, the maximum possible raw score is $+65.00$ and the absolute theoretical minimum raw score is $-16.25$.

### Macro-Period Normalisation

Because difficulty varies across different test sessions throughout the academic year, CISIA applies a macro-period normalisation to ensure fairness. The academic testing cycle is divided into five macro-periods:
1. **Nov -- Jan**
2. **Feb -- Mar**
3. **Apr -- May**
4. **Jun -- Jul**
5. **Aug -- Sep**

The normalised score for each section adjusts the raw score by subtracting the sum of item ease coefficients $c_i$ for the specific questions administered to the candidate during that session:

$S_{\text{norm}} = S_{\text{raw}} - \sum_{i \in \text{questions}} c_i$

Candidates are permitted **1 attempt per macro-period**. The registration fee is €55 per attempt. Universities establish individual weighting for each section within their official course regulations (*bando di concorso*).
      `,
      examples: [
        {
          id: 'example-raw-score-calc',
          title: 'Computing Section Raw Score with Penalties',
          problemMd: md`A student attempts the Mathematics section (15 questions). They answer 11 questions correctly, leave 2 questions omitted, and answer 2 questions incorrectly. Calculate their exact raw score for this section.`,
          steps: [
            md`Identify the number of correct answers $N_{\text{correct}} = 11$ and apply the $+1$ multiplier.`,
            md`Identify the number of omitted answers $N_{\text{omitted}} = 2$ and apply the $0$ multiplier.`,
            md`Identify the number of incorrect answers $N_{\text{wrong}} = 2$ and apply the $-0.25$ penalty multiplier.`,
            md`Sum all components to get $S_{\text{raw}} = (11 \times 1) + (2 \times 0) + (2 \times -0.25) = 11 - 0.5 = 10.5$.`
          ],
          answerMd: md`The raw score is $10.50$. A common error is forgetting to subtract $0.25$ for incorrect guesses, incorrectly assuming wrong answers award $0$ points like omissions.`
        },
        {
          id: 'example-macro-normalisation',
          title: 'Applying Cohort Ease Coefficients',
          problemMd: md`In a Chemistry section of 10 questions, a student achieves a raw score of $7.25$. The sum of the item ease coefficients $\sum c_i$ for their specific test form is $-1.25$. Calculate the final normalised section score.`,
          steps: [
            md`Recall the normalisation formula: $S_{\text{norm}} = S_{\text{raw}} - \sum c_i$.`,
            md`Substitute the raw score $S_{\text{raw}} = 7.25$ and $\sum c_i = -1.25$.`,
            md`Perform the subtraction: $7.25 - (-1.25) = 7.25 + 1.25 = 8.50$.`,
            md`Conclude that the normalised section score is $8.50$.`
          ],
          answerMd: md`The normalised score is $8.50$. A common mistake is adding the ease coefficient instead of subtracting it, or misinterpreting negative ease coefficients as positive penalties.`
        }
      ],
      traps: [
        {
          title: 'Assuming All Sections Carry Equal Weight',
          md: md`Never assume every university weights the CEnT-S sections equally. While the test format is standardised by CISIA, individual university faculties publish distinct *bandi* that apply multiplier weights (e.g., doubling Mathematics and Physics for engineering while weighting Biology and Chemistry more heavily for biomedical tracks).`
        },
        {
          title: 'Confusing Macro-Period Limits',
          md: md`Candidates often believe they can retake the test as frequently as weekly. In reality, CISIA strictly enforces a limit of **one attempt per macro-period**, meaning careful calendar planning across the November-to-September window is essential.`
        }
      ],
      check: [
        {
          id: 'check-total-questions-time',
          title: 'Total Test Duration and Question Count',
          topic: 'CEnT-S Format',
          stemMd: md`What is the exact total number of questions and duration of the CEnT-S exam?`,
          options: [
            { id: 'A', text: '60 questions in 120 minutes', note: 'This matches older TOLC formats but incorrect for the current CEnT-S structure.' },
            { id: 'B', text: '65 questions in 140 minutes', note: '' },
            { id: 'C', text: '70 questions in 150 minutes', note: 'Exceeds both the question count and time limit specified in official CEnT-S regulations.' },
            { id: 'D', text: '50 questions in 100 minutes', note: 'Underestimates the scope of the six CEnT-S sections.' },
            { id: 'E', text: '80 questions in 160 minutes', note: 'Significantly overestimates the length of the 65-question CEnT-S examination.' }
          ],
          answer: 'B',
          workingMd: md`Summing the sections: Reading (10q/30m) + Mathematics (15q/30m) + Reasoning (15q/30m) + Biology (10q/20m) + Chemistry (10q/20m) + Physics (5q/10m) yields exactly 65 questions and 140 minutes.`,
          lesson: 'The CEnT-S consists of 65 questions across 140 minutes divided into six strict sections.'
        },
        {
          id: 'check-raw-score-penalty',
          title: 'Incorrect Answer Deduction Value',
          topic: 'Scoring Rules',
          stemMd: md`What is the exact score deduction applied for an incorrect answer on the CEnT-S?`,
          options: [
            { id: 'A', text: '0.00 points (no penalty)', note: 'Incorrect. Unlike some exams, CEnT-S applies a negative penalty for wrong answers to discourage random guessing.' },
            { id: 'B', text: '0.50 points', note: 'Incorrect. The penalty is half of this value; 0.50 would be overly punitive.' },
            { id: 'C', text: '0.25 points deduction (-0.25)', note: '' },
            { id: 'D', text: '1.00 point deduction (-1.00)', note: 'Incorrect. A -1.00 penalty would mean wrong answers cancel out correct ones entirely, which is not the CEnT-S rule.' },
            { id: 'E', text: '0.10 points deduction (-0.10)', note: 'Incorrect. The standard CISIA penalty for CEnT-S is -0.25 per incorrect answer.' }
          ],
          answer: 'C',
          workingMd: md`The CISIA scoring formula awards $+1$ for correct, $0$ for omitted, and $-0.25$ for incorrect answers.`,
          lesson: md`Wrong answers incur a $-0.25$ point penalty.`
        },
        {
          id: 'check-macro-periods',
          title: 'Number of Academic Macro-Periods',
          topic: 'Test Scheduling',
          stemMd: md`Into how many macro-periods is the CEnT-S academic testing cycle divided?`,
          options: [
            { id: 'A', text: 'Three macro-periods', note: 'Incorrect. The academic testing year is divided into five distinct macro-periods, not three.' },
            { id: 'B', text: 'Four macro-periods', note: 'Incorrect. Four quarters do not match the CISIA bimonthly macro-period schedule.' },
            { id: 'C', text: 'Five macro-periods', note: '' },
            { id: 'D', text: 'Six macro-periods', note: 'Incorrect. While there are six test sections, there are five macro-periods across the year.' },
            { id: 'E', text: 'Twelve monthly periods', note: 'Incorrect. Testing windows are grouped into macro-periods, not individual monthly sessions.' }
          ],
          answer: 'C',
          workingMd: md`CISIA organises the academic year into 5 macro-periods: Nov-Jan, Feb-Mar, Apr-May, Jun-Jul, and Aug-Sep.`,
          lesson: 'The CEnT-S testing year is structured into 5 macro-periods with one attempt allowed per period.'
        }
      ],
      takeaways: [
        'The CEnT-S comprises 65 questions across 140 minutes in 6 strictly sequential sections.',
        'Raw scores use +1 for correct, 0 for omitted, and -0.25 for incorrect answers.',
        'Normalisation adjusts raw scores using cohort item ease coefficients across 5 macro-periods.',
        'University admissions evaluate scores using faculty-specific section weighting rules.'
      ],
      flashcards: [
        {
          front: md`What is the total number of questions and minutes in the CEnT-S?`,
          back: md`65 questions in 140 minutes across six separately timed sections.`
        },
        {
          front: md`What is the raw scoring formula for CEnT-S?`,
          back: md`$S_{\text{raw}} = (+1 \times N_{\text{correct}}) + (0 \times N_{\text{omitted}}) + (-0.25 \times N_{\text{wrong}})$`
        },
        {
          front: md`How many macro-periods exist in the CEnT-S testing calendar?`,
          back: md`Five macro-periods (Nov-Jan, Feb-Mar, Apr-May, Jun-Jul, Aug-Sep) with 1 attempt per period.`
        },
        {
          front: md`What is the registration fee per CEnT-S attempt?`,
          back: md`€55 per attempt.`
        },
        {
          front: md`How is normalised score derived from raw score?`,
          back: md`$S_{\text{norm}} = S_{\text{raw}} - \sum c_i$ using item ease coefficients.`
        }
      ],
      practice: {
        examKey: 'cent-s',
        domain: 'cents-reasoning-data',
        skill: 'cents-reas-problem-modelling'
      },
      review: {
        aiAssisted: true,
        independentCheckOn: '2026-12-01',
        expertReview: null
      }
    },
    {
      slug: 'penalty-pacing-and-section-locks',
      title: 'Elimination maths, section clocks and CEnT@HOME rules',
      summary: 'Master expected value guessing strategies, strict section locks, no-calculator pacing, and CEnT@HOME Webex proctoring rules.',
      minutes: 20,
      objectives: [
        'Calculate expected value under the +1 / 0 / -0.25 scoring scheme when eliminating multiple-choice options.',
        'Manage strict section clocks and navigate the irreversible section-lock mechanism without forfeiting time.',
        'Comply with CEnT@HOME Webex technical requirements, camera positioning, and room setup.'
      ],
      teachMd: md`
### Elimination Mathematics and Expected Value

Because incorrect answers incur a $-0.25$ penalty, blind guessing across 5 options yields an expected value of exactly $0$:

$$\text{EV} = \left(\frac{1}{5} \times 1\right) + \left(\frac{4}{5} \times (-0.25)\right) = +0.20 - 0.20 = 0.00$$

However, when you can logically eliminate incorrect options, guessing becomes mathematically advantageous. Let $k$ be the number of remaining plausible options after elimination:

| Eliminated Options | Remaining Options $k$ | Expected Value Calculation | Expected Value ($\text{EV}$) |
| :---: | :---: | :--- | :---: |
| **0** (Blind guess) | 5 | $\frac{1}{5}(1) + \frac{4}{5}(-0.25)$ | $0.00$ |
| **1** | 4 | $\frac{1}{4}(1) + \frac{3}{4}(-0.25)$ | $+0.0625$ |
| **2** | 3 | $\frac{1}{3}(1) + \frac{2}{3}(-0.25)$ | $+0.1667$ |
| **3** | 2 | $\frac{1}{2}(1) + \frac{1}{2}(-0.25)$ | $+0.3750$ |

Whenever you eliminate at least one wrong option, the expected value is strictly positive, making a calculated guess optimal.

### Strict Section Clocks and Section Locks

The CEnT-S platform enforces strict **section locks**. Once a section's timer expires, or if you manually submit the section early, **that section closes permanently**. 
- Unused time from a completed section **cannot be carried over** to subsequent sections.
- You can never return to a previous section to review or change answers once submitted.
- Time management requires pacing per question (e.g., exactly 2 minutes per Math question, 1 minute per Physics question).

### CEnT@HOME Proctoring and Room Setup

When taking the exam via CEnT@HOME, candidates must use Cisco Webex and adhere to rigid security protocols:
1. **Dual Camera Setup**: A primary laptop webcam facing the candidate and a secondary mobile device camera positioned at $45^\circ$ showing the desk, hands, screen edge, and room door.
2. **Environment**: A completely silent, private room with blank walls and no other people present.
3. **Materials**: Only blank scratch paper and pens are permitted. Calculators, smartwatches, textbooks, and earphones are strictly forbidden.
      `,
      examples: [
        {
          id: 'example-ev-calculation',
          title: 'Calculating Expected Value After Eliminating Two Options',
          problemMd: md`You are stuck on a CEnT-S question but successfully eliminate two clearly incorrect options, leaving three remaining choices. Calculate the expected value of guessing randomly among the remaining three options.`,
          steps: [
            md`Identify the number of remaining options $k = 3$. Probability of guessing correctly is $\frac{1}{3}$ and incorrectly is $\frac{2}{3}$.`,
            md`Set up the expected value formula: $\text{EV} = \left(\frac{1}{3} \times 1\right) + \left(\frac{2}{3} \times (-0.25)\right)$.`,
            md`Compute the terms: $\frac{1}{3} \approx +0.3333$ and $\frac{2}{3} \times -0.25 = \frac{-0.50}{3} \approx -0.1667$.`,
            md`Subtract: $0.3333 - 0.1667 = +0.1667$ points.`
          ],
          answerMd: md`The expected value is $+0.1667$ points per question. A common error is assuming guessing is always penalized; eliminating even two options turns guessing into a profitable positive EV strategy.`
        },
        {
          id: 'example-pacing-allocation',
          title: 'Pacing Allocation for Mathematics Section',
          problemMd: md`The Mathematics section contains 15 questions in 30 minutes. Calculate the average available time per question and determine how much buffer time remains if you spend 90 seconds on each of the first 14 questions.`,
          steps: [
            md`Calculate base time per question: $30 \text{ min} / 15 \text{ questions} = 2.0 \text{ minutes} = 120 \text{ seconds}$ per question.`,
            md`Calculate total time spent on 14 questions at 90 seconds each: $14 \times 90 = 1260 \text{ seconds} = 21 \text{ minutes}$.`,
            md`Determine remaining time for the 15th question: $30 \text{ minutes} - 21 \text{ minutes} = 9 \text{ minutes} = 540 \text{ seconds}$.`,
            md`Conclude that efficient pacing early yields a massive $9$-minute buffer for the final complex problem.`
          ],
          answerMd: md`You have $9$ minutes remaining for the final question. A common mistake is spending $4$ minutes on early algebraic manipulation, leaving insufficient time for later questions.`
        }
      ],
      traps: [
        {
          title: 'Leaving Questions Blank When Options Are Eliminated',
          md: md`Candidates often leave questions blank out of fear of the $-0.25$ penalty even after eliminating two or three options. As shown by expected value math, any elimination of $\ge 1$ option makes guessing statistically advantageous.`
        },
        {
          title: 'Attempting to Reopen Closed Sections',
          md: md`Test-takers frequently finish a section early and expect they can bank remaining time or jump back to fix an earlier doubt. The CEnT-S platform locks sections irreversibly upon submission or timer expiration.`
        }
      ],
      check: [
        {
          id: 'check-blind-guess-ev',
          title: 'Expected Value of Blind Guessing',
          topic: 'Elimination Strategy',
          stemMd: md`What is the mathematical expected value of a completely blind guess across 5 options with a +1 / 0 / -0.25 scoring system?`,
          options: [
            { id: 'A', text: '+0.20 points', note: 'Incorrect. This only accounts for the reward side without subtracting the penalty for the 4 wrong options.' },
            { id: 'B', text: '+0.0625 points', note: 'Incorrect. This value corresponds to eliminating 1 option, not a blind guess across all 5.' },
            { id: 'C', text: '0.00 points', note: '' },
            { id: 'D', text: '-0.25 points', note: 'Incorrect. This is the penalty for a single wrong answer, not the combined expected value.' },
            { id: 'E', text: '+0.10 points', note: 'Incorrect. The expected value of a blind guess across 5 options is exactly zero.' }
          ],
          answer: 'C',
          workingMd: md`$\text{EV} = (1/5)(1) + (4/5)(-0.25) = 0.20 - 0.20 = 0.00$.`,
          lesson: 'A blind guess across 5 options has an expected value of exactly zero.'
        },
        {
          id: 'check-section-lock-rule',
          title: 'Behavior of Completed Sections',
          topic: 'Section Management',
          stemMd: md`What happens to a test section once its time expires or you submit it early?`,
          options: [
            { id: 'A', text: 'It remains open until the entire 140-minute exam concludes.', note: 'Incorrect. Sections lock independently as their individual timers expire.' },
            { id: 'B', text: 'Unused time is automatically transferred to the Physics section.', note: 'Incorrect. Time does not carry over between sections under any circumstances.' },
            { id: 'C', text: 'It locks permanently and cannot be revisited or edited.', note: '' },
            { id: 'D', text: 'You can reopen it by paying an administrative reset fee.', note: 'Incorrect. Section locks are irreversible digital constraints.' },
            { id: 'E', text: 'You can review answers at the very end of the exam during a review phase.', note: 'Incorrect. There is no cumulative review phase at the end of the CEnT-S.' }
          ],
          answer: 'C',
          workingMd: md`The CEnT-S platform enforces strict section locks; once closed, a section is permanently inaccessible.`,
          lesson: 'Closed sections never reopen and unused time cannot be banked.'
        },
        {
          id: 'check-cent-home-camera',
          title: 'CEnT@HOME Secondary Camera Position',
          topic: 'Remote Proctoring',
          stemMd: md`What is the required position for the secondary mobile camera during a CEnT@HOME exam session via Webex?`,
          options: [
            { id: 'A', text: 'Positioned directly behind the monitor pointing at your face.', note: 'Incorrect. The primary webcam handles front-facing monitoring; the secondary camera has a different requirement.' },
            { id: 'B', text: 'Positioned at a 45 degree angle showing the desk, hands, screen edge, and door.', note: '' },
            { id: 'C', text: 'Placed face down on the floor underneath the desk.', note: 'Incorrect. The camera must actively view the workspace and candidate hands.' },
            { id: 'D', text: 'Mounted on the ceiling pointing straight down.', note: 'Incorrect. Ceiling mounting is neither required nor practical for standard home setups.' },
            { id: 'E', text: 'Carried in your hand to scan the room every 10 minutes.', note: 'Incorrect. The secondary camera must remain stationary at a 45 degree angle.' }
          ],
          answer: 'B',
          workingMd: md`CISIA remote proctoring rules mandate a secondary mobile camera at 45 degrees showing the workspace, hands, screen edge, and exit door.`,
          lesson: 'CEnT@HOME requires a dual-camera setup with a 45-degree side angle.'
        }
      ],
      takeaways: [
        'Eliminating even one incorrect option turns guessing into a positive expected value strategy.',
        'Strict section locks mean time cannot be carried over and completed sections never reopen.',
        'Pacing must be rigorously calibrated per section (e.g., 2 min per math question).',
        'CEnT@HOME requires Cisco Webex, a dual camera setup at 45 degrees, and blank scratch paper only.'
      ],
      flashcards: [
        {
          front: md`What is the expected value of a blind guess across 5 options?`,
          back: md`$0.00$ points $(1/5 \times 1 + 4/5 \times -0.25 = 0)$.`
        },
        {
          front: md`What is the expected value when you eliminate 2 out of 5 options?`,
          back: md`$+0.1667$ points $(1/3 \times 1 + 2/3 \times -0.25)$.`
        },
        {
          front: md`Can unused time from the Math section be used in Physics?`,
          back: md`No. Each section has a strict isolated timer and locks permanently upon completion.`
        },
        {
          front: md`What video platform is mandated for CEnT@HOME proctoring?`,
          back: md`Cisco Webex with dual camera monitoring.`
        },
        {
          front: md`What auxiliary writing aids are permitted during CEnT-S?`,
          back: md`Only blank scratch paper and pens provided or checked according to proctor guidelines.`
        }
      ],
      practice: {
        examKey: 'cent-s',
        domain: 'cents-mathematics',
        skill: 'cents-math-combinatorics-prob'
      },
      review: {
        aiAssisted: true,
        independentCheckOn: '2026-12-01',
        expertReview: null
      }
    }
  ]
};
