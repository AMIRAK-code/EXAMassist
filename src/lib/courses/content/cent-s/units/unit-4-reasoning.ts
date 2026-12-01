import { md, type Unit } from '../../../types';

export const reasoningUnit: Unit = {
  slug: 'reasoning-on-texts-and-data',
  title: 'Reasoning on texts and data',
  summary: 'Fifteen questions in 30 minutes testing formal deductive logic, multi-variable tables and charts, and quantitative problem modelling without a calculator.',
  lessons: [
    {
      slug: 'propositional-logic-quantifiers-and-sets',
      title: 'Conditionals, contrapositives, quantifiers and sets',
      summary: 'Master formal deductive logic, conditional propositions, contrapositive equivalence, universal/existential quantifiers, and Venn set intersections for CEnT-S.',
      minutes: 20,
      objectives: [
        'Translate natural language arguments into formal conditional statements and identify logical equivalence.',
        'Apply contraposition rules to negate and invert conditional propositions without logical fallacy.',
        'Evaluate universal and existential quantifiers alongside Venn diagram set intersections.'
      ],
      teachMd: md`
### Formal Deductive Logic and Conditionals

The CEnT-S reasoning section frequently tests deductive logic. A conditional proposition of the form $P \implies Q$ states that $P$ is a sufficient condition for $Q$, and $Q$ is a necessary condition for $P$. In logical analysis, the statement $P \implies Q$ is strictly equivalent to its contrapositive $\neg Q \implies \neg P$. Test candidates frequently fall into the inverse fallacy (assuming $\neg P \implies \neg Q$) or the converse fallacy (assuming $Q \implies P$).

| Proposition Type | Symbolic Form | Logical Relationship | Equivalent / Truth Status |
| :--- | :--- | :--- | :--- |
| **Conditional** | $P \implies Q$ | If $P$, then $Q$ | Original statement |
| **Contrapositive** | $\neg Q \implies \neg P$ | If not $Q$, then not $P$ | **Logically equivalent** to $P \implies Q$ |
| **Converse** | $Q \implies P$ | If $Q$, then $P$ | Not logically equivalent (fallacy) |
| **Inverse** | $\neg P \implies \neg Q$ | If not $P$, then not $Q$ | Not logically equivalent (fallacy) |

### Quantifiers and Set Relationships

Quantified statements determine subset inclusions and exclusions. Universal quantifiers ("all $A$ are $B$") mean that set $A$ is entirely contained within set $B$ ($A \subseteq B$). Existential quantifiers ("some $A$ are $B$") mean that the intersection of $A$ and $B$ is non-empty ($A \cap B \neq \emptyset$). 

To negate a universal quantifier, one uses an existential quantifier: the negation of "All engineers are analytical" is "At least one engineer is not analytical" ($\exists x \in \text{Engineers},\ \neg\text{Analytical}(x)$).

### Solving Without Calculator

CEnT-S reasoning questions require precise reading rather than numerical computation. When evaluating multi-condition logic puzzles, construct a grid or truth table on your scratch paper. Eliminate options that violate any single necessary condition before testing sufficiency.
      `,
      examples: [
        {
          id: 'example-contrapositive-logic',
          title: 'Identifying Logical Equivalences',
          problemMd: md`
Which of the following statements is logically equivalent to: *"If a student passes the entrance exam, then they attended the preparation course"*?
          `,
          steps: [
            md`Define proposition $P$ as "A student passes the entrance exam" and $Q$ as "They attended the preparation course". The statement is $P \implies Q$.`,
            md`Recall that the contrapositive of $P \implies Q$ is $\neg Q \implies \neg P$.`,
            md`Translate $\neg Q \implies \neg P$ into natural language: "If a student did not attend the preparation course, then they did not pass the entrance exam".`,
            'Confirm that converse and inverse formulations do not preserve logical equivalence.'
          ],
          answerMd: md`
The correct equivalent statement is the contrapositive: *"If a student did not attend the preparation course, then they did not pass the entrance exam"*. Common errors involve confusing the contrapositive with the inverse or converse.
          `
        },
        {
          id: 'example-quantifier-negation',
          title: 'Negating Quantified Statements',
          problemMd: md`
What is the exact logical negation of the statement: *"All prime numbers greater than 2 are odd"*?
          `,
          steps: [
            md`Identify the quantifier and condition in the universal statement: $\forall x \in \text{Primes}\ (>2),\ \text{isOdd}(x)$.`,
            md`Apply negation rules for universal quantifiers: $\neg(\forall x, P(x)) \equiv \exists x, \neg P(x)$.`,
            md`Formulate the existential negation: "There exists at least one prime number greater than 2 that is not odd".`,
            md`Verify that stating "No prime numbers are odd" or "All prime numbers are even" overshoots the negation scope.`
          ],
          answerMd: md`
The negation is *"There exists a prime number greater than 2 that is not odd"*. The common error is changing the universal statement into another universal statement rather than an existential negation.
          `
        }
      ],
      traps: [
        {
          title: 'Confusing Necessity with Sufficiency',
          md: md`
A common trap in CEnT-S logic questions is reversing necessary and sufficient conditions. If $A$ is required for $B$, $B$ implies $A$ ($B \implies A$), not the reverse. Always identify directional arrows carefully before selecting answers.
          `
        },
        {
          title: 'Over-negating Quantifiers',
          md: md`
When asked to negate $\text{"All X are Y"}$, candidates often select $\text{"No X are Y"}$. The correct negation is weaker: $\text{"At least one X is not Y"}$. Do not jump from universal affirmation to universal denial.
          `
        }
      ],
      check: [
        {
          id: 'check-logic-1',
          title: 'Valid Deductive Inference',
          topic: 'Propositional Logic',
          stemMd: md`
Consider the true premises: "Whenever the laboratory is locked, security alarms are activated" and "Security alarms are not activated". What valid deductive conclusion follows?
          `,
          options: [
            { id: 'A', text: 'The laboratory is locked.', note: 'This commits the inverse fallacy by negating the antecedent and expecting the consequent to be negated.' },
            { id: 'B', text: 'The laboratory is not locked.', note: '' },
            { id: 'C', text: 'Security alarms were activated previously.', note: 'Introduces temporal assumptions not supported by the static premise.' },
            { id: 'D', text: 'The laboratory might be locked.', note: 'Logic yields a definitive deductive certainty, not mere possibility.' },
            { id: 'E', text: 'Security alarms are malfunctioning.', note: 'Assumes external equipment failure beyond the given premise scope.' }
          ],
          answer: 'B',
          workingMd: md`
Let $L$ be "Laboratory is locked" and $A$ be "Security alarms are activated". The premise states $L \implies A$. The second premise states $\neg A$. By modus tollens, $\neg A \implies \neg L$. Therefore, the laboratory is not locked.
          `,
          lesson: md`Modus tollens states that if $P \implies Q$ and $\neg Q$ are true, then $\neg P$ must be true.`
        },
        {
          id: 'check-logic-2',
          title: 'Set Intersection Analysis',
          topic: 'Set Theory',
          stemMd: md`
In a cohort of 120 university applicants, 70 passed Mathematics, 50 passed Physics, and 20 passed neither subject. How many applicants passed both subjects?
          `,
          options: [
            { id: 'A', text: '10', note: 'Results from incorrect inclusion-exclusion arithmetic or omitting the outside group.' },
            { id: 'B', text: '15', note: 'Underestimates the required overlap to account for the total cohort size.' },
            { id: 'C', text: '20', note: '' },
            { id: 'D', text: '25', note: 'Overlaps exceed the smaller set limit if calculated incorrectly.' },
            { id: 'E', text: '30', note: 'Fails to subtract the outside non-participants from the universe total.' }
          ],
          answer: 'C',
          workingMd: md`
Total applicants $N = 120$. Applicants passing at least one subject is $120 - 20 = 100$. By inclusion-exclusion principle: $|M \cup P| = |M| + |P| - |M \cap P|$. Thus $100 = 70 + 50 - |M \cap P| \implies 100 = 120 - |M \cap P| \implies |M \cap P| = 20$.
          `,
          lesson: 'The size of the union equals the sum of individual set sizes minus their intersection.'
        },
        {
          id: 'check-logic-3',
          title: 'Syllogism Validity',
          topic: 'Categorical Syllogisms',
          stemMd: md`
Given: "All chemists are scientists" and "Some researchers are chemists". Which statement is necessarily true?
          `,
          options: [
            { id: 'A', text: 'All researchers are scientists.', note: 'Assumes bidirectional universal inclusion where only unidirectional is given.' },
            { id: 'B', text: 'Some scientists are researchers.', note: '' },
            { id: 'C', text: 'No scientists are researchers.', note: 'Contradicts the premise that some researchers are chemists who are scientists.' },
            { id: 'D', text: 'All scientists are chemists.', note: 'Reverses the universal inclusion premise.' },
            { id: 'E', text: 'Some chemists are not researchers.', note: 'Cannot be deduced strictly from the existential premise given.' }
          ],
          answer: 'B',
          workingMd: md`
Let $C = \text{Chemists}$, $S = \text{Scientists}$, and $R = \text{Researchers}$. We have $C \subseteq S$ and $R \cap C \neq \emptyset$. Since some researchers belong to $C$, and all $C$ belong to $S$, those same researchers must also belong to $S$. Thus, some scientists are researchers ($S \cap R \neq \emptyset$).
          `,
          lesson: 'Existential intersection combined with universal inclusion guarantees non-empty overlap with the broader set.'
        }
      ],
      takeaways: [
        md`Conditional statements $P \implies Q$ are strictly equivalent to their contrapositive $\neg Q \implies \neg P$.`,
        md`Universal quantifiers are negated by existential statements: $\neg(\forall x, P(x)) \equiv \exists x, \neg P(x)$.`,
        'Set inclusion and Venn diagrams resolve overlapping conditions without algebraic formulas.',
        'Always verify deductive validity by testing contrapositives and avoiding inverse/converse fallacies.'
      ],
      flashcards: [
        {
          front: md`What is the contrapositive of $P \implies Q$?`,
          back: md`$\neg Q \implies \neg P$ (logically equivalent to the original).`
        },
        {
          front: md`How do you negate $\text{"All A are B"}$?`,
          back: md`$\text{"At least one A is not B"}$ ($\exists x \in A, \neg B(x)$).`
        },
        {
          front: md`What is Modus Tollens?`,
          back: md`From $P \implies Q$ and $\neg Q$, conclude $\neg P$.`
        },
        {
          front: md`What is the inclusion-exclusion formula for two sets?`,
          back: md`$|A \cup B| = |A| + |B| - |A \cap B|$.`
        },
        {
          front: md`Why is the converse $Q \implies P$ not equivalent to $P \implies Q$?`,
          back: md`Because $Q$ can be true independently of $P$ (insufficient condition).`
        }
      ],
      practice: {
        examKey: 'cent-s',
        domain: 'cents-reasoning-data',
        skill: 'cents-reas-logic-deduction'
      },
      review: {
        aiAssisted: true,
        independentCheckOn: '2026-12-01',
        expertReview: null
      }
    },
    {
      slug: 'tables-charts-and-multi-variable-data',
      title: 'Reading tables, charts, shares and percentage points',
      summary: 'Interpret multi-variable tables and charts, calculating percentage shares, ratios, growth rates and percentage-point gaps without calculators.',
      minutes: 20,
      objectives: [
        'Extract numerical data efficiently from multi-variable tables and graphical charts.',
        'Compute percentage shares, ratios, and relative growth rates using mental math approximations.',
        'Distinguish clearly between percentage changes and absolute percentage point differences.'
      ],
      teachMd: md`
### Multi-Variable Data Extraction

CEnT-S data reasoning questions present information in structured tables, bar charts, and pie charts. Candidates must parse large datasets rapidly under tight time constraints. Always inspect table headers, row labels, and footnotes regarding measurement units (e.g., thousands, percentages, ratios) before evaluating question stems.

| Region | Population (M) | R&D Budget (€B) | Share of Total Budget |
| :--- | :---: | :---: | :---: |
| North | 12 | 3.0 | 30% |
| Central | 15 | 4.5 | 45% |
| South | 13 | 2.5 | 25% |
| **Total** | **40** | **10.0** | **100%** |

### Percentage Shares and Percentage Points

A frequent point of confusion is the distinction between **percentage change** and **percentage points**. 
- If a metric increases from $20\%$ to $25\%$, the absolute difference is $25 - 20 = 5$ **percentage points**.
- The relative percentage increase is $\frac{25 - 20}{20} = \frac{5}{20} = 25\%$.

### Mental Math Strategies for CEnT-S Data

Because calculators are prohibited, approximate fractions using clean divisors:
- $12.5\% = \frac{1}{8}$
- $16.67\% = \frac{1}{6}$
- $20\% = \frac{1}{5}$
- $25\% = \frac{1}{4}$
- $33.33\% = \frac{1}{3}$
- $50\% = \frac{1}{2}$

When comparing ratios across rows, cross-multiply or simplify fractions to common denominators rather than performing long division.
      `,
      examples: [
        {
          id: 'example-percentage-points',
          title: 'Calculating Percentage Point vs Percentage Increase',
          problemMd: md`
In 2024, company export revenue accounted for $40\\%$ of total revenue. In 2025, export revenue rose to account for $50\\%$ of total revenue. What is the absolute percentage point increase and what is the relative percentage increase in export share?
          `,
          steps: [
            md`Calculate the absolute difference: $50\\% - 40\\% = 10$ percentage points.`,
            md`Calculate the relative percentage increase: $\frac{50 - 40}{40} = \frac{10}{40} = \frac{1}{4} = 25\\%$.`,
            'Verify that absolute points reflect direct difference while relative increase compares growth against the baseline.'
          ],
          answerMd: md`
The absolute increase is $10$ percentage points, and the relative increase is $25\\%$. A common error is stating that export share increased by $50\\%$ or $10\\%$ without distinguishing relative vs absolute bases.
          `
        },
        {
          id: 'example-table-ratio',
          title: 'Evaluating Per Capita Ratios from Data Tables',
          problemMd: md`
Using the regional table above (North: Pop 12M, R&D €3.0B; Central: Pop 15M, R&D €4.5B), which region has a higher R&D budget per capita, and what is the ratio?
          `,
          steps: [
            md`Compute North per capita R&D: $\frac{3.0 \text{ billion}}{12 \text{ million}} = \frac{3000}{12} = 250$ €/person.`,
            md`Compute Central per capita R&D: $\frac{4.5 \text{ billion}}{15 \text{ million}} = \frac{4500}{15} = 300$ €/person.`,
            md`Compare the values: Central has $300$ €/person versus North $250$ €/person. Central is higher.`
          ],
          answerMd: md`
Central has the higher R&D per capita at $300$ €/person compared to North's $250$ €/person. The common error is dividing population by budget instead of budget by population.
          `
        }
      ],
      traps: [
        {
          title: 'Confusing Percentage Points with Percentage Growth',
          md: md`
If a tax rate moves from $10\\%$ to $12\\%$, the increase is $2$ percentage points, but a $20\\%$ relative increase. CEnT-S distractors routinely mix these two concepts. Always check whether the question asks for absolute points or relative growth.
          `
        },
        {
          title: 'Ignoring Scale Units in Table Headers',
          md: md`
Tables often list values in millions, billions, or thousands. Failing to convert matching scales when computing ratios or differences leads to orders-of-magnitude errors.
          `
        }
      ],
      check: [
        {
          id: 'check-data-1',
          title: 'Interpreting Sector Growth Rates',
          topic: 'Data Tables',
          stemMd: md`
A company department's budget grew from €80,000 to €100,000. What is the percentage increase in the budget?
          `,
          options: [
            { id: 'A', text: '20%', note: 'Calculates the increase against the final value instead of the initial baseline (€100k).' },
            { id: 'B', text: '25%', note: '' },
            { id: 'C', text: '30%', note: 'Overestimates the proportional difference.' },
            { id: 'D', text: '20,000%', note: 'Confuses absolute currency units with percentage scale.' },
            { id: 'E', text: '80%', note: 'Uses the initial denominator incorrectly as numerator fraction.' }
          ],
          answer: 'B',
          workingMd: md`
Absolute increase is $100{,}000 - 80{,}000 = 20{,}000$. Percentage increase $= \frac{20{,}000}{80{,}000} = \frac{1}{4} = 25\%$.
          `,
          lesson: 'Percentage growth is always computed by dividing the absolute change by the initial baseline value.'
        },
        {
          id: 'check-data-2',
          title: 'Weighted Average Composition',
          topic: 'Weighted Averages',
          stemMd: md`
Class A has 30 students with an average score of 80. Class B has 20 students with an average score of 90. What is the combined average score across all 50 students?
          `,
          options: [
            { id: 'A', text: '84', note: '' },
            { id: 'B', text: '85', note: 'Simply averages 80 and 90 without weighting by student group sizes (30 vs 20).' },
            { id: 'C', text: '86', note: 'Weights Class B heavier than Class A incorrectly.' },
            { id: 'D', text: '82', note: 'Underweights the contribution of the higher-scoring smaller class.' },
            { id: 'E', text: '88', note: 'Assumes nearly all weight belongs to Class B.' }
          ],
          answer: 'A',
          workingMd: md`
Total points for Class A $= 30 \times 80 = 2400$. Total points for Class B $= 20 \times 90 = 1800$. Combined total points $= 2400 + 1800 = 4200$. Total students $= 30 + 20 = 50$. Combined average $= \frac{4200}{50} = 84$.
          `,
          lesson: 'Combined averages require total cumulative sum divided by total cohort count, never an unweighted average of averages.'
        },
        {
          id: 'check-data-3',
          title: 'Interpreting Bar Chart Differences',
          topic: 'Graphical Data',
          stemMd: md`
Product sales in Q1 were €450 thousand and in Q2 were €540 thousand. By what percentage did sales increase from Q1 to Q2?
          `,
          options: [
            { id: 'A', text: '15%', note: 'Underestimates the fractional growth relative to 450.' },
            { id: 'B', text: '18%', note: 'Approximates incorrectly based on final value denominator.' },
            { id: 'C', text: '20%', note: '' },
            { id: 'D', text: '25%', note: 'Overestimates the growth factor.' },
            { id: 'E', text: '90%', note: 'Confuses absolute difference (€90k) with percentage.' }
          ],
          answer: 'C',
          workingMd: md`
Increase $= 540 - 450 = 90$. Percentage increase $= \frac{90}{450} = \frac{1}{5} = 20\%$.
          `,
          lesson: 'A rise from 450 to 540 represents exactly a one-fifth (20%) increase.'
        }
      ],
      takeaways: [
        'Always verify table scales, units, and footnotes before extracting data values.',
        'Distinguish clearly between absolute percentage point changes and relative percentage growth rates.',
        'Approximate complex fractions using standard mental math benchmarks (1/4, 1/5, 1/3).',
        'Weighted averages require total aggregate sum divided by total population count.'
      ],
      flashcards: [
        {
          front: md`What is the difference between percentage points and percentage increase?`,
          back: md`Percentage points are direct arithmetic differences; percentage increase is relative to the base value.`
        },
        {
          front: md`How do you calculate percentage growth?`,
          back: md`$\frac{\text{New} - \text{Old}}{\text{Old}} \times 100\%$.`
        },
        {
          front: md`What fraction is $12.5\%$?`,
          back: md`$\frac{1}{8}$.`
        },
        {
          front: md`How do you find a combined weighted average?`,
          back: md`Divide the sum of all individual values (or group totals) by the total count of items.`
        },
        {
          front: md`What is the fraction for $33.33\%$?`,
          back: md`$\frac{1}{3}$.`
        }
      ],
      practice: {
        examKey: 'cent-s',
        domain: 'cents-reasoning-data',
        skill: 'cents-reas-data-tables-charts'
      },
      review: {
        aiAssisted: true,
        independentCheckOn: '2026-12-01',
        expertReview: null
      }
    },
    {
      slug: 'rates-proportions-and-algebraic-modelling',
      title: 'Work rates, mixtures and algebraic word modelling',
      summary: 'Master algebraic word problem translation, work rates, pipe filling rates, concentration mixtures, and speed-distance-time relations without calculators.',
      minutes: 25,
      objectives: [
        'Translate complex word problem narratives into clean linear and quadratic algebraic equations.',
        'Solve combined work rate and pipe filling problems using reciprocal rate summation.',
        'Model chemical and financial mixture concentrations using weighted average mass balance equations.'
      ],
      teachMd: md`
### Algebraic Word Problem Modelling

CEnT-S reasoning and mathematics overlap heavily in algebraic word problems. Success depends on defining clear variables and translating natural language descriptions into mathematical equations without errors.

### Combined Work Rates

When two agents work together (e.g., workers building a structure or pipes filling a reservoir), their individual rates of work add together. If Worker A completes a job in $a$ hours and Worker B in $b$ hours, their combined rate per hour is:

$$\text{Rate}_{\text{combined}} = \frac{1}{a} + \frac{1}{b} = \frac{a + b}{ab}$$

The total time required to complete the job together is the reciprocal of the combined rate:

$$T_{\text{total}} = \frac{ab}{a + b}$$

### Mixture and Concentration Problems

For mixtures involving solutions or alloys, use mass balance equations. If $V_1$ liters of concentration $C_1$ are mixed with $V_2$ liters of concentration $C_2$, the final concentration $C_{\text{final}}$ is:

$$C_{\text{final}} = \frac{V_1 C_1 + V_2 C_2}{V_1 + V_2}$$

### Solving Without Calculator

Avoid heavy decimal arithmetic by factoring numbers or using fractional forms. For instance, $37.5\\% = \frac{3}{8}$ and $62.5\\% = \frac{5}{8}$. When setting up quadratic equations from word problems, factor quadratics immediately rather than applying the quadratic formula when integer roots exist.
      `,
      examples: [
        {
          id: 'example-work-rate',
          title: 'Combined Work Rate Calculation',
          problemMd: md`
Pump A can drain a flooded cellar in $4$ hours alone. Pump B can drain the same cellar in $6$ hours alone. How many hours will it take both pumps operating simultaneously to drain the cellar?
          `,
          steps: [
            md`Determine individual hourly rates: Pump A drains $\frac{1}{4}$ per hour; Pump B drains $\frac{1}{6}$ per hour.`,
            md`Sum the rates: $\frac{1}{4} + \frac{1}{6} = \frac{3}{12} + \frac{2}{12} = \frac{5}{12}$ of the cellar per hour.`,
            md`Calculate the reciprocal total time: $T = \frac{12}{5} = 2.4$ hours (or 2 hours and 24 minutes).`
          ],
          answerMd: md`
It takes $2.4$ hours (or 2 hours 24 minutes). A common error is simply averaging the hours ($\frac{4+6}{2} = 5$ hours), which is logically invalid.
          `
        },
        {
          id: 'example-mixture-concentration',
          title: 'Chemical Solution Concentration Balance',
          problemMd: md`
How many liters of pure acid ($100\\%$) must be added to $20$ liters of a $20\\%$ acid solution to create a $40\\%$ acid solution?
          `,
          steps: [
            md`Let $x$ be the liters of pure acid added. The volume of pure acid added is $1.00x$.`,
            md`The initial acid volume in the $20$-liter solution is $20 \times 0.20 = 4$ liters.`,
            md`Set up the target concentration equation: $\frac{4 + x}{20 + x} = 0.40$.`,
            md`Solve algebraically: $4 + x = 0.40(20 + x) \implies 4 + x = 8 + 0.40x \implies 0.60x = 4 \implies x = \frac{4}{0.60} = \frac{20}{3} = 6.67$ liters.`
          ],
          answerMd: md`
$6.67$ liters (or $\frac{20}{3}$ liters) of pure acid must be added. The common error is weighting volumes incorrectly without accounting for total denominator changes.
          `
        }
      ],
      traps: [
        {
          title: 'Averaging Rates Instead of Summing Them',
          md: md`
When two workers complete a task in $a$ and $b$ hours, candidates often compute $\frac{a+b}{2}$. Rates do not average linearly; their reciprocals add. Always convert to unit rates per hour first.
          `
        },
        {
          title: 'Forgetting Denominator Changes in Mixtures',
          md: md`
When adding solute or solvent to a mixture, both the numerator (pure substance) and denominator (total volume) change. Failing to update the denominator $V_1 + V_2$ causes immediate calculation failure.
          `
        }
      ],
      check: [
        {
          id: 'check-rate-1',
          title: 'Combined Pipe Filling Time',
          topic: 'Work Rates',
          stemMd: md`
Pipe A fills a tank in 3 hours and Pipe B fills the same tank in 6 hours. If both pipes are open together, how many hours does it take to fill the tank?
          `,
          options: [
            { id: 'A', text: '2 hours', note: '' },
            { id: 'B', text: '2.5 hours', note: 'Results from incorrect fraction addition.' },
            { id: 'C', text: '4.5 hours', note: 'Averages the hours instead of using reciprocal work rates.' },
            { id: 'D', text: '9 hours', note: 'Adds the hours directly (3 + 6) instead of summing rates.' },
            { id: 'E', text: '1.5 hours', note: 'Underestimates time required by dividing incorrectly.' }
          ],
          answer: 'A',
          workingMd: md`
Rate A $= \frac{1}{3}$, Rate B $= \frac{1}{6}$. Combined rate $= \frac{1}{3} + \frac{1}{6} = \frac{2+1}{6} = \frac{3}{6} = \frac{1}{2}$ tank/hour. Total time $= \frac{1}{1/2} = 2$ hours.
          `,
          lesson: 'Reciprocal rates for 3 and 6 sum to 1/2, yielding exactly 2 hours total.'
        },
        {
          id: 'check-rate-2',
          title: 'Speed, Distance and Average Speed',
          topic: 'Kinematics Word Problems',
          stemMd: md`
A motorist drives 60 km at an average speed of 60 km/h and then another 60 km at an average speed of 30 km/h. What is the overall average speed for the entire 120 km journey?
          `,
          options: [
            { id: 'A', text: '40 km/h', note: '' },
            { id: 'B', text: '45 km/h', note: 'Averages the two speeds directly (60 + 30)/2 = 45 without accounting for time.' },
            { id: 'C', text: '50 km/h', note: 'Incorrect harmonic mean estimation.' },
            { id: 'D', text: '35 km/h', note: 'Underestimates average speed.' },
            { id: 'E', text: '48 km/h', note: 'Arithmetic error in total time division.' }
          ],
          answer: 'A',
          workingMd: md`
Time for first leg $= \frac{60\text{ km}}{60\text{ km/h}} = 1$ hour. Time for second leg $= \frac{60\text{ km}}{30\text{ km/h}} = 2$ hours. Total distance $= 60 + 60 = 120$ km. Total time $= 1 + 2 = 3$ hours. Average speed $= \frac{120\text{ km}}{3\text{ hours}} = 40$ km/h.
          `,
          lesson: 'Average speed is always total distance divided by total time, never the simple average of speeds.'
        },
        {
          id: 'check-rate-3',
          title: 'Percentage Mixture Dilution',
          topic: 'Algebraic Mixtures',
          stemMd: md`
How many liters of water must be added to 10 liters of a 30% saline solution to dilute it down to a 20% saline solution?
          `,
          options: [
            { id: 'A', text: '3 liters', note: 'Underestimates required dilution volume.' },
            { id: 'B', text: '5 liters', note: '' },
            { id: 'C', text: '6 liters', note: 'Overestimates water volume.' },
            { id: 'D', text: '10 liters', note: 'Doubles total volume without mass balance verification.' },
            { id: 'E', text: '2 liters', note: 'Insufficient dilution to reach 20%.' }
          ],
          answer: 'B',
          workingMd: md`
Pure salt amount $= 10 \times 0.30 = 3$ liters of salt equivalent. Let $w$ be water added. Total volume becomes $10 + w$. Concentration equation: $\frac{3}{10 + w} = 0.20 = \frac{1}{5}$. Cross-multiply: $15 = 10 + w \implies w = 5$ liters.
          `,
          lesson: 'Mass of the solute remains constant while the total solution volume increases in dilution problems.'
        }
      ],
      takeaways: [
        'Combined work rates are solved by summing individual unit rates (reciprocals) and inverting.',
        'Average speed is always total distance divided by total time, never the average of speeds.',
        'Mixture problems require strict mass balance equating solute mass before and after mixing.',
        'Translate word problems into linear equations by clearly defining unknown variables.'
      ],
      flashcards: [
        {
          front: md`What is the combined work time formula for rates $a$ and $b$?`,
          back: md`$\frac{ab}{a + b}$`
        },
        {
          front: md`How is average speed defined?`,
          back: md`$\frac{\text{Total Distance}}{\text{Total Time}}$`
        },
        {
          front: md`What remains constant when diluting a solution with pure water?`,
          back: md`The absolute mass/volume of the solute.`
        },
        {
          front: md`If Pipe A takes 2 hours and Pipe B takes 3 hours, what is their combined rate?`,
          back: md`$\frac{1}{2} + \frac{1}{3} = \frac{5}{6}$ of the tank per hour.`
        },
        {
          front: md`Why can speeds over equal distances not be averaged directly?`,
          back: md`Because more time is spent travelling at the slower speed, weighting the harmonic mean below the arithmetic mean.`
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
    }
  ]
};
