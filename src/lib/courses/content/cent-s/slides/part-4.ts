import { md, type CourseSlide } from '../../../types';

export const slidesPart4: CourseSlide[] = [
  {
    page: 31,
    slug: 'cents-slide-31-propositional-connectives',
    unitSlug: 'reasoning-on-texts-and-data',
    lessonSlug: 'propositional-logic-quantifiers-and-sets',
    title: 'Propositional Connectives & Conditional Translation Rules',
    subtitle: 'Mastering truth tables, logical equivalence, and translating tricky verbal connectors like only if and unless.',
    bodyMd: md`#### Core Propositional Connectives
Boolean logic forms the bedrock of CEnT-S analytical reasoning. Understanding implication direction and negation distribution prevents costly translation errors.

#### Translation Rules for Verbal Quantifiers
- **A only if B**: Translates directly to $A \implies B$. The term $A$ is sufficient, while $B$ is necessary.
- **Unless**: Translates to negation of the condition, or $\neg A \implies B$, which is equivalent to $A \lor B$.
- **Whenever / If**: Establishes strict sufficiency: antecedent implies consequent without exception.

| Connective | Symbol | Truth Condition | Common Trap |
| :--- | :--- | :--- | :--- |
| Conjunction | $A \land B$ | True only if both components are true | Confusing with inclusive disjunction |
| Implication | $A \implies B$ | False only when $A$ is true and $B$ is false | Assuming converse $B \implies A$ holds |
| Biconditional | $A \iff B$ | True when both share identical truth value | Overlooking mutual exclusivity |`,
    keyBoxMd: md`The conditional statement $A \implies B$ is logically equivalent to its contrapositive $\neg B \implies \neg A$. Never confuse it with the inverse $\neg A \implies \neg B$.`,
    notesMd: md`CISIA exam items frequently scramble condition order in word problems. Always isolate the word *only if* and place the following clause on the right side of the implication arrow before evaluating validity.`
  },
  {
    page: 32,
    slug: 'cents-slide-32-necessary-sufficient-conditions',
    unitSlug: 'reasoning-on-texts-and-data',
    lessonSlug: 'propositional-logic-quantifiers-and-sets',
    title: 'Necessary vs Sufficient Conditions & Fallacies',
    subtitle: 'Distinguishing cause from requirement, validating contrapositives, and avoiding converse and inverse fallacies.',
    bodyMd: md`#### Anatomy of Conditional Claims
A sufficient condition guarantees an outcome, while a mandatory condition is required for the outcome to occur. Mixing these up is a primary exam trap.

#### Logical Validity Matrix
- **Modus Ponens**: Given $A \implies B$ and $A$, validly conclude $B$.
- **Modus Tollens**: Given $A \implies B$ and $\neg B$, validly conclude $\neg A$.
- **Converse Fallacy**: Given $A \implies B$ and $B$, falsely concluding $A$.
- **Inverse Fallacy**: Given $A \implies B$ and $\neg A$, falsely concluding $\neg B$.

| Argument Form | Symbolic Structure | Validity Status |
| :--- | :--- | :--- |
| Affirming Consequent | $(A \implies B) \land B \vdash A$ | Invalid (Fallacy) |
| Denying Antecedent | $(A \implies B) \land \neg A \vdash \neg B$ | Invalid (Fallacy) |
| Contraposition | $(A \implies B) \vdash (\neg B \implies \neg A)$ | Valid Transformation |`,
    keyBoxMd: md`To test if a condition is necessary, ask: "Can the result happen without this condition?" If the answer is no, the condition is strictly necessary.`,
    notesMd: md`Test writers construct complex multi-clause arguments where students accept affirming the consequent because the terms sound plausible together. Always write down formal implication arrows to check validity.`
  },
  {
    page: 33,
    slug: 'cents-slide-33-quantifiers-and-negation',
    unitSlug: 'reasoning-on-texts-and-data',
    lessonSlug: 'propositional-logic-quantifiers-and-sets',
    title: 'Quantifiers and Exact Logical Negation Rules',
    subtitle: 'Mastering universal and existential quantification, De Morgan laws for quantifiers, and scope management.',
    bodyMd: md`#### Universal & Existential Statements
Quantifiers specify domain scope. Universal quantifiers ($\forall$) assert properties for all elements, whereas existential quantifiers ($\exists$) assert existence of at least one.

#### Negation Transformation Rules
- **Negating Universal**: $\neg (\forall x, P(x)) \equiv \exists x, \neg P(x)$ ("Not all are" equals "at least one is not").
- **Negating Existential**: $\neg (\exists x, P(x)) \equiv \forall x, \neg P(x)$ ("None exist" equals "all are not").
- **Order Sensitivity**: $\forall x \exists y, R(x,y)$ is distinct from $\exists y \forall x, R(x,y)$.

| Initial Statement | Correct Logical Negation | Common Student Error |
| :--- | :--- | :--- |
| All swans are white | At least one swan is not white | Saying "No swans are white" |
| Some students passed | Every student failed | Saying "Some students failed" |
| No metal floats | At least one metal floats | Saying "All metals sink" |`,
    keyBoxMd: md`The negation of a universal claim is never another universal claim; it is always an existential assertion of the exact opposite property.`,
    notesMd: md`CISIA exam questions test quantifier scope in verbose verbal prompts. Break down sentences by replacing abstract nouns with simple mathematical sets before applying formal negation rules.`
  },
  {
    page: 34,
    slug: 'cents-slide-34-inclusion-exclusion',
    unitSlug: 'reasoning-on-texts-and-data',
    lessonSlug: 'propositional-logic-quantifiers-and-sets',
    title: 'Set Theory & Inclusion-Exclusion Principles',
    subtitle: 'Calculating cardinalities for two and three overlapping sets, complements, and intersection extrema.',
    bodyMd: md`#### Principle of Inclusion-Exclusion
When combining sets, summing individual cardinalities counts intersection elements twice. Inclusion-exclusion corrects this overlap precisely.

#### Two-Set and Three-Set Formulas
- **Two Sets**: $|A \cup B| = |A| + |B| - |A \cap B|$
- **Three Sets**: $|A \cup B \cup C| = |A| + |B| + |C| - |A \cap B| - |A \cap C| - |B \cap C| + |A \cap B \cap C|$
- **Min Intersection**: For two sets where $|A| + |B| > \text{Total}$, overlap minimum is $(|A| + |B|) - \text{Total}$.

| Parameter Set | Calculation Rule | Exam Application |
| :--- | :--- | :--- |
| Union Max | $\min(|A| + |B|, \text{Total})$ | Upper bound for combined groups |
| Intersection Min | $\max(0, |A| + |B| - \text{Total})$ | Finding guaranteed simultaneous members |
| Symmetric Difference | $|A \cup B| - |A \cap B|$ | Elements belonging to exactly one set |`,
    keyBoxMd: md`For three sets, remember to add back the triple intersection $|A \cap B \cap C|$ after subtracting all pairwise intersections.`,
    notesMd: md`Test questions often ask for the minimum number of students passing both physics and math. Use the formula $\max(0, \text{Passed}_P + \text{Passed}_M - \text{Total})$ for rapid 30-second solutions.`
  },
  {
    page: 35,
    slug: 'cents-slide-35-multi-column-table-audits',
    unitSlug: 'reasoning-on-texts-and-data',
    lessonSlug: 'tables-charts-and-multi-variable-data',
    title: 'Multi-Column Table Audits & Rate Calculations',
    subtitle: 'Navigating complex data tables, distinguishing absolute totals from relative rates, and spotting unit mismatches.',
    bodyMd: md`#### Structured Table Analysis
CEnT-S data interpretation sections test rapid cross-referencing between rows and columns. Avoid computing full table totals; compute only requested ratios.

#### Key Audit Procedures
- **Unit Verification**: Confirm whether figures are expressed in raw units, thousands, or percentage shares.
- **Denominator Isolation**: Ensure rate calculations divide by the correct category subtotal rather than overall grand total.
- **Weighted Averaging**: Remember that average rates cannot be averaged directly unless group weights are equal.

| Audit Dimension | Common Error | Correct Analytical Rule |
| :--- | :--- | :--- |
| Rate vs Absolute | Comparing raw numbers when group sizes differ | Compute per-capita or percentage ratios |
| Missing Data | Assuming blank cell equals zero | Check footnotes for withheld or pooled data |
| Cross-Row Sums | Summing percentage columns directly | Weight by base population before aggregating |`,
    keyBoxMd: md`When comparing ratios across table rows, cross-multiply fractions ($\frac{a}{b}$ versus $\frac{c}{d}$) to avoid slow decimal division under time pressure.`,
    notesMd: md`Examiners embed distractor columns containing intermediate sums. Ignore unneeded columns and focus strictly on the two variables required by the question prompt.`
  },
  {
    page: 36,
    slug: 'cents-slide-36-relative-percentage-change',
    unitSlug: 'reasoning-on-texts-and-data',
    lessonSlug: 'tables-charts-and-multi-variable-data',
    title: 'Relative Percentage Change vs Percentage-Point Difference',
    subtitle: md`Mastering index numbers ($Base = 100$), compounding percentage changes, and linguistic traps in data reports.`,
    bodyMd: md`#### Percentage Metrics Differentiation
Confusing percentage-point changes with relative percentage changes is a leading cause of lost points in quantitative reasoning.

#### Core Formulas & Index Numbers
- **Relative Change**: $\frac{\text{New} - \text{Old}}{\text{Old}} \times 100\%$
- **Percentage Points**: Absolute subtraction between two percentage figures ($15\% - 10\% = 5$ percentage points).
- **Index Numbers**: Setting reference year $t_0 = 100$, subsequent values computed as $\frac{V_t}{V_0} \times 100$.

| Metric Type | Mathematical Definition | Example Interpretation |
| :--- | :--- | :--- |
| Relative Growth | $\Delta\% = \frac{V_2 - V_1}{V_1}$ | From 50 to 60 is a $20\%$ increase |
| Point Difference | $\Delta_{pp} = P_2 - P_1$ | From $10\%$ to $15\%$ is $5$ points ($50\%$ relative) |
| Multiplicative Factor | $F = 1 + \frac{p}{100}$ | Successive increases multiply factors |`,
    keyBoxMd: md`An increase from $10\%$ to $20\%$ is a $100\%$ relative increase but only a $10$ percentage-point difference. Read questions carefully.`,
    notesMd: md`Test questions feature staged multi-year price tables. When a price increases by $20\%$ then decreases by $20\%$, the net change is $(1.20 \times 0.80 = 0.96)$, representing a $4\%$ net decrease, not zero.`
  },
  {
    page: 37,
    slug: 'cents-slide-37-reading-charts-rapidly',
    unitSlug: 'reasoning-on-texts-and-data',
    lessonSlug: 'tables-charts-and-multi-variable-data',
    title: 'Visual Data Extraction: Histograms & Stacked Bars',
    subtitle: 'Rapidly estimating values from graphical distributions, cumulative frequencies, and proportional pie segments.',
    bodyMd: md`#### Graphical Interpretation Strategies
Visual charts on CEnT-S are drawn to scale but require precise reading of axis intercepts, legend groupings, and cumulative totals.

#### Visual Audit Protocol
- **Axis Scaling**: Check if axes start at zero or are truncated to magnify visual differences.
- **Stacked Bar Segments**: To find segment value, subtract lower cumulative boundary from upper boundary rather than eyeballing height.
- **Pie Chart Shares**: Multiply percentage share by total population; never compare visual wedge areas directly if radii differ.

| Chart Type | Primary Analytical Risk | Mitigation Tactic |
| :--- | :--- | :--- |
| Truncated Bar Chart | Exaggerating relative differences | Read exact numerical labels above bars |
| Stacked Bar | Misinterpreting middle segment size | Always subtract cumulative baselines |
| Dual-Axis Line Chart | Confusing left and right axis scales | Trace gridlines carefully to correct axis |`,
    keyBoxMd: md`When reading stacked bar charts, always measure segment height from its immediate lower boundary baseline, never from the horizontal axis x=0.`,
    notesMd: md`CISIA exam designers place distractor options that match the unadjusted height of a stacked bar component. Always verify your subtraction against the axis scale.`
  },
  {
    page: 38,
    slug: 'cents-slide-38-combined-work-pipe-rates',
    unitSlug: 'reasoning-on-texts-and-data',
    lessonSlug: 'rates-proportions-and-algebraic-modelling',
    title: 'Combined Work Rates & Harmonic-Mean Travel Speeds',
    subtitle: 'Solving collaborative task rates, pipe drainage equations, and average speed traps without tedious algebra.',
    bodyMd: md`#### Rate Reciprocal Principle
When agents work together, their rates add: $R_{\text{total}} = R_1 + R_2$. For completion time, use reciprocals: $\frac{1}{T_{\text{total}}} = \frac{1}{T_1} + \frac{1}{T_2}$.

#### Core Algebraic Models
- **Two Workers**: $T_{\text{total}} = \frac{T_1 \times T_2}{T_1 + T_2}$
- **Round-Trip Speed**: Average speed for equal distances at speeds $v_1$ and $v_2$ is the harmonic mean: $v_{\text{avg}} = \frac{2v_1 v_2}{v_1 + v_2}$.
- **Overtake Equation**: Distance difference divided by relative speed $(v_1 - v_2)$.

| Problem Type | Standard Formula | Exam Shortcut |
| :--- | :--- | :--- |
| Collaborative Work | $\frac{1}{t_1} + \frac{1}{t_2} = \frac{1}{t}$ | Product over sum for two agents |
| Round-Trip Speed | $\frac{2d}{d/v_1 + d/v_2}$ | Harmonic mean (independent of distance $d$) |
| Pool Filling / Drain | $\frac{1}{T_{\text{in}}} - \frac{1}{T_{\text{out}}} = \frac{1}{T}$ | Subtract drainage rate from inflow rate |`,
    keyBoxMd: md`The average speed of a round trip depends only on the harmonic mean of the two speeds, regardless of the total distance traveled or time spent.`,
    notesMd: md`Students frequently average $60 \text{ km/h}$ and $40 \text{ km/h}$ to get $50$. The correct harmonic mean is $\frac{2(60)(40)}{60+40} = 48 \text{ km/h}$. Memorize this classic trap.`
  },
  {
    page: 39,
    slug: 'cents-slide-39-mixture-and-dilution',
    unitSlug: 'reasoning-on-texts-and-data',
    lessonSlug: 'rates-proportions-and-algebraic-modelling',
    title: 'Mixture, Dilution & Weighted-Average Alligation',
    subtitle: 'Mastering concentration balance equations and the cross-alligation visual shortcut for rapid alloy and solution problems.',
    bodyMd: md`#### Weighted Average Balance
Combining two solutions of concentrations $c_1$ and $c_2$ with masses $m_1$ and $m_2$ yields final concentration $C_{\text{mix}} = \frac{m_1 c_1 + m_2 c_2}{m_1 + m_2}$.

#### The Alligation Cross Shortcut
To find the mass ratio $m_1 : m_2$ required to achieve target concentration $C_{\text{target}}$:
- Place lower concentration $c_1$ top-left, higher $c_2$ bottom-left, target $C_{\text{target}}$ in center.
- Cross-subtract diagonally: top ratio is $|c_2 - C_{\text{target}}|$, bottom ratio is $|c_1 - C_{\text{target}}|$.

| Component | Concentration / Value | Alligation Weight |
| :--- | :--- | :--- |
| Solution A | $c_1$ ($<$ Target) | $c_2 - C_{\text{target}}$ |
| Target Mix | $C_{\text{target}}$ | Center reference |
| Solution B | $c_2$ ($>$ Target) | $C_{\text{target}} - c_1$ |`,
    keyBoxMd: md`The cross-alligation rule states that the ratio of masses is inversely proportional to the distances between individual concentrations and the target concentration.`,
    notesMd: md`CISIA quantitative items test alligation with acid dilutions or alloy blending. Setting up the cross-subtraction takes under 30 seconds and bypasses heavy simultaneous equations.`
  },
  {
    page: 40,
    slug: 'cents-slide-40-constraints-and-pigeonhole',
    unitSlug: 'reasoning-on-texts-and-data',
    lessonSlug: 'rates-proportions-and-algebraic-modelling',
    title: 'Verbal Constraints, Tariffs & Pigeonhole Bounds',
    subtitle: 'Translating complex scheduling constraints, tiered tariff structures, and worst-case combinatorial bounds rapidly.',
    bodyMd: md`#### Constraint Modelling & Tariffs
Verbal logic problems often disguise linear inequality systems or piecewise step functions (e.g., utility tariffs, parking fees).

#### Core Principle: Pigeonhole Principle
- **Basic Form**: If $n$ items are put into $k$ containers and $n > k$, at least one container contains more than one item.
- **Generalized Form**: If $n$ items are put into $k$ containers, at least one container contains at least $\lceil n/k \rceil$ items.
- **Tiered Tariffs**: Compute costs per block incrementally; never apply higher marginal rate retroactively to lower blocks unless stated.

| Logical Principle | Mathematical Rule | Exam Scenario |
| :--- | :--- | :--- |
| Pigeonhole Minimum | $\lfloor (n-1)/k \rfloor + 1$ | Guaranteed matching socks or test scores |
| Piecewise Tariff | $C = \sum \text{Rate}_i \times \Delta\text{Volume}_i$ | Tiered electricity or taxi billing |
| Linear Bounds | $A x + B y \le \text{MaxBudget}$ | Optimizing resource allocation under limits |`,
    keyBoxMd: md`When solving worst-case pigeonhole problems, always assume maximum possible maldistribution before the guaranteed overlap occurs.`,
    notesMd: md`Exam questions asking for the minimum number of draws to guarantee a pair of shoes rely entirely on the pigeonhole principle. Add one to the number of categories to secure certainty.`
  }
];
