import { md, type CourseSlide } from '../../../types';

export const slidesPart2: CourseSlide[] = [
  {
    page: 11,
    slug: 'cents-slide-11-unstated-premises',
    unitSlug: 'reading-and-comprehension',
    lessonSlug: 'inference-and-implicit-meaning',
    title: 'Unstated Premises & Authorial Stance in B2 Prose',
    subtitle: 'Uncovering unwritten assumptions, rhetorical tone, and implicit logical links in complex academic texts.',
    bodyMd: md`#### Core Concepts of Implicit Argumentation
CISIA CEnT-S reading passages frequently test unstated assumptions (enthymemes) where the author omits a premise because it is presumed common knowledge among educated readers.

#### Analytical Strategy for Stance & Premise
- **Identify the Claim**: Locate the explicit thesis or central assertion in the paragraph.
- **Isolate Evidence**: Examine supporting data or examples provided by the author.
- **Bridge the Gap**: Determine what missing logical link connects the evidence to the conclusion.
- **Evaluate Tone**: Distinguish objective reporting from hedged approval, skepticism, or irony.

| Passage Cue Type | Authorial Stance Indicator | Logical Implication |
| :--- | :--- | :--- |
| Concessive clause (*While X...*) | Qualified agreement / caveat | Author acknowledges limit before reinforcing main thesis |
| Evaluative adjective (*remarkably*, *dubiously*) | Subjective appraisal | Signals hidden skepticism or endorsement |
| Omitted causal link | Enthymematic presupposition | Reader must supply general principle or causal law |`,
    keyBoxMd: md`When an argument fails to state its major premise explicitly, reconstruct the logical bridge by asking: "What universal rule must be true for this specific evidence to guarantee this specific conclusion?"`,
    notesMd: md`CISIA exam items test this by offering distractors that restate the text literally without capturing the required inference, versus distractors that extrapolate too far beyond the author's stated scope. Look for precise modal verbs (*should*, *might*, *tends to*) that calibrate the author's exact degree of commitment.`
  },
  {
    page: 12,
    slug: 'cents-slide-12-logical-connectors',
    unitSlug: 'reading-and-comprehension',
    lessonSlug: 'cohesion-connectors-and-argument-flow',
    title: 'Logical Connectors Matrix in Scientific & Literary Prose',
    subtitle: 'Mastering concession, contrast, cause, condition, and reformulation markers to predict argument direction.',
    bodyMd: md`#### Taxonomy of Discourse Markers
Logical connectors dictate how subsequent clauses modify preceding statements. Misinterpreting a contrast marker for a causal marker leads directly to incorrect answer choices on CEnT-S inference items.

#### Comprehensive Connector Categories
- **Concession / Adversative**: *although*, *nevertheless*, *notwithstanding*, *albeit*, *conversely*. Signals a hurdle or counter-argument that the author overcomes.
- **Causal / Instrumental**: *consequently*, *hence*, *thereby*, *inasmuch as*, *owing to*. Establishes direct mechanism or derivation.
- **Conditional / Hypothesizing**: *provided that*, *unless*, *supposing*, *lest*. Sets boundary conditions for a rule.
- **Reformulative / Expository**: *that is to say*, *namely*, *in other words*, *specifically*. Clarifies without altering logical weight.

| Connector | Functional Category | Exam Trap to Avoid |
| :--- | :--- | :--- |
| *Albeit* | Concession | Do not treat as causal (*because*); it means *although*. |
| *Consequently* | Result / Cause | Links prior action directly to ensuing outcome. |
| *Whereas* | Strict Contrast | Highlights direct polarity between two parallel subjects. |`,
    keyBoxMd: md`Always check whether a concessive marker like *despite* is being used to invalidate an opposing claim or to concede a minor point while retaining the core thesis.`,
    notesMd: md`Examiners insert sentences with deceptive connectors where the surface grammar suggests a cause-and-effect relationship, but the logical semantic relation is actually concessive or additive. Verify substitution tests in your head.`
  },
  {
    page: 13,
    slug: 'cents-slide-13-anaphoric-tracking',
    unitSlug: 'reading-and-comprehension',
    lessonSlug: 'cohesion-connectors-and-argument-flow',
    title: 'Anaphoric Tracking & Paragraph Structural Roles',
    subtitle: 'Resolving demonstrative pronouns, lexical reiteration, and structural signposts in dense discursive text.',
    bodyMd: md`#### Mechanics of Cohesive Reference
Anaphoric expressions (*this*, *such*, *the former*, *these phenomena*) look backward to previously mentioned entities. Cataphoric expressions look forward. Precise tracking prevents costly referent confusion in multi-paragraph passages.

#### Structural Roles in Paragraph Architecture
- **Topic Sentence**: Establishes the governing theme, usually placed at position 1 or 2.
- **Elaboration / Substantiation**: Provides data, case studies, or theoretical proofs.
- **Pivot / Turn**: Introduces a counter-trend or refinement using contrastive markers.
- **Synthesizing Concluding Clause**: Summarizes implications or opens forward-looking questions.

| Reference Device | Primary Linguistic Function | Common Exam Pitfall |
| :--- | :--- | :--- |
| *The former / The latter* | Binary disjunction tracking | Reversing order of items when sentences intervene. |
| *Such [Noun]* | Class-level generalization | Attaching it to a subset rather than the entire category. |
| *This trend* | Abstract process summary | Treating it as a physical object rather than a dynamic shift. |`,
    keyBoxMd: md`When a question asks what *this phenomenon* refers to, always inspect the immediate preceding sentence for the complex noun phrase that encapsulates the entire described process.`,
    notesMd: md`CISIA prompts test referential ambiguity by placing distractor nouns between the true antecedent and the pronoun. Read backward from the pronoun until you hit the exact governing head noun.`
  },
  {
    page: 14,
    slug: 'cents-slide-14-polysemy-in-context',
    unitSlug: 'reading-and-comprehension',
    lessonSlug: 'vocabulary-register-and-figurative-sense',
    title: 'Polysemy in Context: Secondary Academic Senses',
    subtitle: 'Navigating specialized disciplinary meanings of common English words in rigorous academic prose.',
    bodyMd: md`#### Semantic Shift in Academic Registers
Polysemy occurs when a single lexical item possesses multiple distinct meanings depending on context. In CEnT-S reading passages, everyday words frequently appear with rigorous technical or metaphorical extensions.

#### High-Frequency Academic Polysemes
- **Account**: Financial record vs. narrative description vs. explanatory rationale (i \to $\text{theory}$).
- **Faculty**: Teaching staff vs. innate mental or physical capability (i \to $\text{cognitive power}$).
- **Character**: Moral nature vs. graphic symbol / alphanumeric sign vs. biochemical property.
- **Subject**: Citizen under governance vs. academic discipline vs. experimental test participant.

| Common Word | Everyday Meaning | Secondary Academic / Technical Meaning |
| :--- | :--- | :--- |
| *Constitution* | Physical health / law | Structural composition or systemic makeup of a system. |
| *Yield* | Agricultural harvest | Financial return or quantitative output of a reaction. |
| *Novel* | Fictional book | Unprecedented, innovative, or newly introduced approach. |`,
    keyBoxMd: md`Never assume a familiar English word retains its colloquial domestic meaning when embedded in a scientific or philosophical passage; check surrounding collocational clues.`,
    notesMd: md`Test writers exploit student reliance on primary dictionary definitions. When a passage discusses a *novel method*, it refers to novelty in technique, not prose literature. Verify word sense against the sentence's predicate.`
  },
  {
    page: 15,
    slug: 'cents-slide-15-register-irony-modality',
    unitSlug: 'reading-and-comprehension',
    lessonSlug: 'vocabulary-register-and-figurative-sense',
    title: 'Register, Irony, Hedged Modality & Figurative Phrasing',
    subtitle: 'Decoding authorial tone, epistemic modality, and metaphorical framing in literary and press excerpts.',
    bodyMd: md`#### Epistemic Modality & Hedging
Scientific and journalistic prose relies on calibrated modality to signal certainty levels. Absolute assertions (*certainly*, *proves*) are rare compared to hedged claims (*tends to indicate*, *plausibly suggests*, *it is widely presumed*).

#### Stylistic Devices in Literary Passages
- **Irony / Antiphrasis**: Stating the literal opposite of intended meaning to critique social norms.
- **Metaphorical Extension**: Mapping concrete domains (architecture, fluid dynamics) onto abstract concepts (institutions, economic flow).
- **Litotes**: Understatement via double negative (*not insignificant* $\to$ substantial).

| Modality Marker | Epistemic Force | Typical Pragmatic Effect |
| :--- | :--- | :--- |
| *May well be* | Moderate probability | Cautious hypothesis awaiting empirical test |
| *Purports to show* | Skeptical distance | Author questions the validity of the claimed result |
| *Hardly negligible* | Significant / Substantial | Litotes emphasizing notable magnitude or impact |`,
    keyBoxMd: md`Pay extreme attention to reporting verbs (*alleges*, *demonstrates*, *speculates*, *maintains*); they reveal whether the author endorses or distances themselves from a cited opinion.`,
    notesMd: md`If a passage uses ironical phrasing, literal-minded answers that take the text at face value are incorrect. Look for evaluative consistency across the paragraph to confirm ironic intent.`
  },
  {
    page: 16,
    slug: 'cents-slide-16-number-sets-exponents-surds',
    unitSlug: 'mathematics',
    lessonSlug: 'numbers-powers-radicals-and-percentages',
    title: 'Number Sets, Exponent Laws, Surds & Radical Comparisons',
    subtitle: 'Simplifying algebraic radicals, rationalising denominators, and executing fast mental magnitude comparisons.',
    bodyMd: md`#### Algebraic Foundation & Exponent Rules
For any real numbers $a, b > 0$ and rational exponents $m, n$:
- Product rule: $a^m \cdot a^n = a^{m+n}$
- Quotient rule: $\frac{a^m}{a^n} = a^{m-n}$
- Power of a power: $(a^m)^n = a^{m \cdot n}$
- Fractional exponents: $a^{\frac{p}{q}} = \sqrt[q]{a^p}$

#### Surd Manipulation & Rationalisation
To rationalise denominators containing binomial surds, multiply numerator and denominator by the conjugate:
$$\frac{1}{\sqrt{a} + \sqrt{b}} = \frac{\sqrt{a} - \sqrt{b}}{(\sqrt{a} + \sqrt{b})(\sqrt{a} - \sqrt{b})} = \frac{\sqrt{a} - \sqrt{b}}{a - b}$$

| Expression Type | Simplification Rule / Identity | Example |
| :--- | :--- | :--- |
| Radical Product | $\sqrt{a} \cdot \sqrt{b} = \sqrt{a \cdot b}$ | $\sqrt{18} = \sqrt{9 \cdot 2} = 3\sqrt{2}$ |
| Radical Sum (Warning!) | $\sqrt{a + b} \neq \sqrt{a} + \sqrt{b}$ | $\sqrt{9 + 16} = 5 \neq 3 + 4 = 7$ |`,
    keyBoxMd: md`To compare two large radical expressions without a calculator (e.g., $\sqrt{7} + \sqrt{10}$ vs $\sqrt{5} + \sqrt{12}$), square both quantities or compare their squared magnitudes: $(a+b)^2 = a + b + 2\sqrt{ab}$.`,
    notesMd: md`CISIA mathematics tests frequently penalise students who distribute powers across sums ($(a+b)^2 \neq a^2 + b^2$) or incorrectly split radical sums. Memorise standard squares up to $20^2 = 400$.`
  },
  {
    page: 17,
    slug: 'cents-slide-17-scientific-notation-percentages',
    unitSlug: 'mathematics',
    lessonSlug: 'numbers-powers-radicals-and-percentages',
    title: 'Scientific Notation, Ratios & Compound Percentage Multipliers',
    subtitle: 'Rapid mental calculation of percentage changes, successive markups/markdowns, and ratio scaling.',
    bodyMd: md`#### Percentage Multiplier Method
Instead of computing absolute additions in multi-step percentage problems, use decimal growth multipliers:
- An increase of $p\%$ corresponds to multiplying by $1 + \frac{p}{100}$.
- A decrease of $p\%$ corresponds to multiplying by $1 - \frac{p}{100}$.
- Successive changes of $p\%$ and $q\%$ yield a combined multiplier of $(1 \pm \frac{p}{100})(1 \pm \frac{q}{100})$.

#### Scientific Notation Operations
- Multiplication: $(a \cdot 10^n) \cdot (b \cdot 10^m) = (a \cdot b) \cdot 10^{n+m}$
- Addition requires matching exponents: $a \cdot 10^n + b \cdot 10^n = (a + b) \cdot 10^n$

| Initial Value | Operation | Equivalent Multiplier Formula | Final Expression |
| :--- | :--- | :--- | :--- |
| $V_0$ | $+20\%$ then $-20\%$ | $V_0 \cdot 1.20 \cdot 0.80$ | $0.96 V_0$ ($4\%$ net loss) |
| $V_0$ | Successive doubleing | $V_0 \cdot 2^n$ | Exponential growth |`,
    keyBoxMd: md`A successive $+50\%$ increase followed by a $-50\%$ decrease does NOT return to the original value: $1.50 \cdot 0.50 = 0.75$ ($a 25\%$ net loss overall).`,
    notesMd: md`CISIA quantitative items rely on quick factorization and fraction conversion (e.g., $12.5\% = \frac{1}{8}$, $16.67\% = \frac{1}{6}$). Use fractions rather than decimals whenever possible to eliminate rounding errors.`
  },
  {
    page: 18,
    slug: 'cents-slide-18-polynomials-vieta',
    unitSlug: 'mathematics',
    lessonSlug: 'polynomials-equations-inequalities-and-systems',
    title: 'Polynomial Factorisation, Remainder Theorem & Vieta Formulas',
    subtitle: 'Deploying algebraic identities, polynomial division shortcuts, and root-sum/product relations.',
    bodyMd: md`#### Core Polynomial Identities
- Difference of squares: $a^2 - b^2 = (a-b)(a+b)$
- Cube sum/difference: $a^3 \pm b^3 = (a \pm b)(a^2 \mp ab + b^2)$
- Square of trinomial: $(a+b+c)^2 = a^2+b^2+c^2 + 2(ab+bc+ca)$

#### Remainder & Factor Theorems
The remainder of the division of polynomial $P(x)$ by $(x - c)$ is equal to $P(c)$. If $P(c) = 0$, then $(x - c)$ is an exact factor.

#### Vieta Formulas for Quadratic $ax^2 + bx + c = 0$
Roots $x_1, x_2$ satisfy:
- Sum of roots: $x_1 + x_2 = -\frac{b}{a}$
- Product of roots: $x_1 \cdot x_2 = \frac{c}{a}$

| Polynomial Form | Standard Factorisation / Expansion | Key Exam Application |
| :--- | :--- | :--- |
| Difference of Fourth Powers | $a^4 - b^4 = (a-b)(a+b)(a^2+b^2)$ | Rapid simplification of algebraic fractions |
| Quadratic Roots | $ax^2 + bx + c = a(x - x_1)(x - x_2)$ | Reconstructing equations given roots |`,
    keyBoxMd: md`When asked for the sum of the roots of a high-degree polynomial without solving it, apply Vieta's generalised relation: for $P(x) = a_n x^n + a_{n-1} x^{n-1} + \dots$, the sum of all roots is always $-\frac{a_{n-1}}{a_n}$.`,
    notesMd: md`CISIA questions frequently require factoring by grouping or recognizing hidden quadratic forms (substituting $u = x^2$) to avoid brute-force polynomial long division.`
  },
  {
    page: 19,
    slug: 'cents-slide-19-inequalities-sign-charts',
    unitSlug: 'mathematics',
    lessonSlug: 'polynomials-equations-inequalities-and-systems',
    title: 'Quadratic, Rational & Sign-Chart Inequalities',
    subtitle: 'Solving nonlinear inequalities via critical points, factor sign analysis, and denominator exclusions.',
    bodyMd: md`#### Systematic Sign-Chart Method
To solve inequalities of the form $\frac{P(x)}{Q(x)} \ge 0$:
1. **Factor completely**: Factor numerator and denominator into linear and irreducible quadratic terms.
2. **Find critical points**: Identify all zeros of $P(x)$ (included if non-strict) and $Q(x)$ (ALWAYS excluded due to division by zero).
3. **Test intervals**: Evaluate the sign of the product in each interval formed on the real number line, or use alternating root multiplicities.

#### Quadratic Inequality Rule
For $ax^2 + bx + c > 0$ with discriminant $\Delta > 0$ and roots $x_1 < x_2$:
- If $a > 0$, the solution for $>0$ is outside the roots: $x < x_1 \lor x > x_2$.
- If $a > 0$, the solution for $<0$ is between the roots: $x_1 < x < x_2$.

| Inequality Type | Standard Form | Solution Strategy |
| :--- | :--- | :--- |
| Rational Inequality | $\frac{x-2}{x+3} \le 0$ | Critical points at $x = 2$ (closed) and $x = -3$ (open). |
| Absolute Inequality | $|x - a| \le b$ | Equivalent compound double inequality: $-b \le x - a \le b$. |`,
    keyBoxMd: md`Never cross-multiply denominators in rational inequalities unless you guarantee the denominator is strictly positive for all real $x$; otherwise, multiply by the squared denominator $[Q(x)]^2 > 0$.`,
    notesMd: md`The most common CISIA trap is including domain boundary values where the denominator vanishes. Always state domain exclusions ($Q(x) \neq 0$) before performing any algebraic simplification.`
  },
  {
    page: 20,
    slug: 'cents-slide-20-irrational-equations-systems',
    unitSlug: 'mathematics',
    lessonSlug: 'polynomials-equations-inequalities-and-systems',
    title: 'Irrational Equations, Absolute Values & Linear Systems',
    subtitle: md`Handling radical domain traps, absolute value branch splitting, and $2\times 2$ linear system matrices.`,
    bodyMd: md`#### Irrational Equations $\sqrt{A(x)} = B(x)$
Squaring both sides can introduce extraneous solutions. Mandatory procedure:
1. Establish domain restriction: $A(x) \ge 0$ and $B(x) \ge 0$.
2. Square both sides: $A(x) = [B(x)]^2$.
3. Check candidate solutions against original domain constraints.

#### Absolute Value Equations & Systems
- Definition: $|f(x)| = c \iff f(x) = c \lor f(x) = -c$ (for $c \ge 0$).
- Cramer's Rule for $2 \times 2$ linear systems $\begin{cases} a_1 x + b_1 y = c_1 \\ a_2 x + b_2 y = c_2 \end{cases}$:
  Determinant $D = a_1 b_2 - a_2 b_1$. If $D \neq 0$, unique solution: $x = \frac{D_x}{D}$, $y = \frac{D_y}{D}$.

| System Type | Determinant Condition | Geometric Interpretation |
| :--- | :--- | :--- |
| Independent | $D \neq 0$ | Two intersecting lines (single unique solution) |
| Inconsistent | $D = 0, D_x \neq 0$ | Parallel distinct lines (zero solutions) |
| Dependent | $D = 0, D_x = 0$ | Coincident lines (infinitely many solutions) |`,
    keyBoxMd: md`When solving radical equations like $\sqrt{x+2} = x - 4$, any squared solution that yields a negative value for the right side ($x-4 < 0$) must be discarded immediately as extraneous.`,
    notesMd: md`CISIA tests algebraic system consistency via parameter values (e.g., find $k$ such that the system has infinite solutions). Set the determinant of coefficients to zero ($D = 0$) and check consistency of constant terms.`
  }
];
