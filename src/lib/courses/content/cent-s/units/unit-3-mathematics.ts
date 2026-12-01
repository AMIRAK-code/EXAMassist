import { md, type Unit } from '../../../types';

/**
 * CISIA CEnT-S Study Course - Unit 3: Mathematics
 * Covers all 7 syllabus nuclei: numbers, algebra, geometry/trigonometry,
 * functions, exponentials/logarithms, combinatorics/probability, and statistics.
 * Authored according to strict validation requirements:
 * - `md` template literals with no backticks or `${}`.
 * - TeX commands inside `$...$` or `$$...$$`.
 * - Summaries between 60 and 155 characters.
 * - Lesson titles <= 55 characters.
 * - `teachMd` >= 1200 characters with `###` subheadings.
 * - Exactly 2 worked examples, 2-3 traps, 3 check questions (5 options A-E, correct note '', wrong notes >= 25 chars), 4 takeaways, 5 flashcards per lesson.
 */
export const mathematicsUnit: Unit = {
  slug: 'mathematics',
  title: 'Mathematics',
  summary: 'Fifteen questions in 30 minutes across all seven CISIA syllabus nuclei: numbers, algebra, geometry and trigonometry, functions, exponentials and logarithms, combinatorics and probability, and statistics.',
  lessons: [
    {
      slug: 'numbers-powers-radicals-and-percentages',
      title: 'Numbers, powers, radicals and percentage structure',
      summary: 'Master arithmetic structures, fractional exponents, radical simplification, and percentage change without calculators.',
      minutes: 20,
      objectives: [
        'Perform operations on rational and irrational numbers efficiently.',
        'Simplify exponential expressions and radical equations.',
        'Calculate successive percentage changes and proportional distributions.'
      ],
      teachMd: md`
### Arithmetic and Number Systems

The CEnT-S mathematics section tests foundational arithmetic and algebraic fluency without a calculator. You must be completely comfortable converting between fractions, decimals, and percentages, as well as manipulating integer and fractional exponents.

Recall the core exponent laws:
- Product rule: $a^m \cdot a^n = a^{m+n}$
- Quotient rule: $\frac{a^m}{a^n} = a^{m-n}$
- Power of a power: $(a^m)^n = a^{m \cdot n}$
- Negative exponent: $a^{-m} = \frac{1}{a^m}$
- Fractional exponent: $a^{\frac{p}{q}} = \sqrt[q]{a^p}$

### Radical Simplification and Rationalization

When simplifying radicals, factor out the largest perfect square (or cube) from the radicand:
$$\sqrt{75} = \sqrt{25 \cdot 3} = 5\sqrt{3}$$

To rationalize denominators with binomials, multiply the numerator and denominator by the conjugate. For example, to rationalize $\frac{2}{3 - \sqrt{5}}$, multiply by $\frac{3 + \sqrt{5}}{3 + \sqrt{5}}$:
$$\frac{2(3 + \sqrt{5})}{(3 - \sqrt{5})(3 + \sqrt{5})} = \frac{6 + 2\sqrt{5}}{9 - 5} = \frac{6 + 2\sqrt{5}}{4} = \frac{3 + \sqrt{5}}{2}$$

### Percentage Structure and Successive Increases

Percentage problems frequently appear in financial and proportional contexts. A price increase of $p\%$ followed by a decrease of $p\%$ does not return to the original value because the second percentage applies to the new base price.

| Operation | Multiplier | Example with €100 |
| :--- | :--- | :--- |
| $20\%$ increase | $1.20$ | €120 |
| $20\%$ decrease | $0.80$ | €80 |
| Successive $+10\%$ and $-10\%$ | $1.10 \times 0.90 = 0.99$ | €99 (net $1\%$ loss) |

### Test-Day Strategy without Calculator

Always look for factorizations and cancellations before performing heavy multiplication. When comparing fractions or roots, estimate decimal bounds using known squares like $\sqrt{2} \approx 1.414$ and $\sqrt{3} \approx 1.732$.
`,
      examples: [
        {
          id: 'example-powers-radical',
          title: 'Simplifying a radical expression',
          problemMd: md`Simplify the expression $\sqrt{12} + \sqrt{27} - \sqrt{3}$ into a single simplified term.`,
          steps: [
            md`Factor each radicand into square factors: $\sqrt{12} = \sqrt{4 \cdot 3} = 2\sqrt{3}$.`,
            md`Factor the second term: $\sqrt{27} = \sqrt{9 \cdot 3} = 3\sqrt{3}$.`,
            md`Combine like radical terms: $2\sqrt{3} + 3\sqrt{3} - \sqrt{3} = (2 + 3 - 1)\sqrt{3} = 4\sqrt{3}$.`
          ],
          answerMd: md`The simplified result is $4\sqrt{3}$. Common errors involve incorrectly adding radicands directly as $\sqrt{12+27} = \sqrt{39}$, which violates radical addition rules.`
        },
        {
          id: 'example-percentage-successive',
          title: 'Successive percentage changes',
          problemMd: md`An item priced at €200 is marked up by $25\%$ and then discounted by $20\%$. What is the final price?`,
          steps: [
            md`Calculate the price after a $25\%$ markup: $200 \times 1.25 = 250$ (€250).`,
            md`Calculate the price after a $20\%$ discount on the new price: $250 \times (1 - 0.20) = 250 \times 0.80 = 200$ (€200).`,
            md`Observe that the net change is zero because a $25\%$ increase followed by a $20\%$ decrease exactly offsets the multiplier product $1.25 \times 0.80 = 1.0$.`
          ],
          answerMd: md`The final price is €200. Students often mistakenly assume a $25\%$ increase and $20\%$ decrease average out to $+5\%$, ignoring compounding base changes.`
        }
      ],
      traps: [
        {
          title: 'Adding Radicands Directly',
          md: md`Never write $\sqrt{a} + \sqrt{b} = \sqrt{a+b}$. Radicals can only be combined when their radicands are identical.`
        },
        {
          title: 'Confusing Percentage Base',
          md: md`When a quantity changes by successive percentages, always apply each multiplier sequentially to the running total rather than adding percentages together.`
        }
      ],
      check: [
        {
          id: 'check-num-1',
          title: 'Evaluating fractional exponents',
          topic: 'Numbers and Powers',
          stemMd: md`What is the exact value of $\left(\frac{8}{27}\right)^{-\frac{2}{3}}$?`,
          options: [
            { id: 'A', text: '$\\frac{4}{9}$', note: 'This is the square of the base without inversion or fractional exponent application.' },
            { id: 'B', text: '$\\frac{9}{4}$', note: '' },
            { id: 'C', text: '$-\\frac{9}{4}$', note: 'Negative exponents invert the base, they do not make the resulting numerical value negative.' },
            { id: 'D', text: '$\\frac{8}{27}$', note: 'This leaves the original base unchanged, ignoring the exponent entirely.' },
            { id: 'E', text: '$\\frac{27}{8}$', note: 'This inverts the base but forgets to apply the square and cube root operations.' }
          ],
          answer: 'B',
          workingMd: md`First, apply the negative sign by inverting the fraction: $\left(\frac{27}{8}\right)^{\frac{2}{3}}$. Next, apply the cube root: $\left(\sqrt[3]{\frac{27}{8}}\right)^2 = \left(\frac{3}{2}\right)^2 = \frac{9}{4}$.`,
          lesson: 'Negative fractional exponents invert the base and apply root-then-power operations.'
        },
        {
          id: 'check-num-2',
          title: 'Radical simplification arithmetic',
          topic: 'Radicals',
          stemMd: md`Compute the value of $\sqrt{48} - 2\sqrt{3} + \sqrt{12}$ in simplest form.`,
          options: [
            { id: 'A', text: '$4\\sqrt{3}$', note: '' },
            { id: 'B', text: '$2\\sqrt{3}$', note: md`This results from omitting the contribution of $\sqrt{12} = 2\sqrt{3}$.` },
            { id: 'C', text: '$6\\sqrt{3}$', note: md`This arithmetic error comes from adding all coefficients without simplifying $\sqrt{48}$ correctly.` },
            { id: 'D', text: '$\\sqrt{58}$', note: 'This incorrectly combines radicands by addition instead of extracting square factors.' },
            { id: 'E', text: '$8\\sqrt{3}$', note: 'This overcounts the terms by doubling the middle coefficient.' }
          ],
          answer: 'A',
          workingMd: md`Simplify each radical: $\sqrt{48} = \sqrt{16 \cdot 3} = 4\sqrt{3}$; $-2\sqrt{3}$ remains as is; $\sqrt{12} = \sqrt{4 \cdot 3} = 2\sqrt{3}$. Combining them yields $4\sqrt{3} - 2\sqrt{3} + 2\sqrt{3} = 4\sqrt{3}$.`,
          lesson: 'Always extract largest square factors before combining radical terms.'
        },
        {
          id: 'check-num-3',
          title: 'Successive price reduction',
          topic: 'Percentages',
          stemMd: md`A jacket originally priced at €150 undergoes a $20\%$ reduction, followed by a further $10\%$ reduction on the reduced price. What is the final price?`,
          options: [
            { id: 'A', text: '€112.50', note: md`This corresponds to a $25\%$ total reduction rather than sequential $20\%$ and $10\%$ discounts.` },
            { id: 'B', text: '€105.00', note: md`This results from adding $20\% + 10\% = 30\%$ on the original €150 base ($150 \times 0.70 = 105$) instead of applying them sequentially.` },
            { id: 'C', text: '€108.00', note: '' },
            { id: 'D', text: '€120.00', note: md`This only accounts for the first $20\%$ reduction and stops.` },
            { id: 'E', text: '€99.00', note: 'This uses incorrect multiplier chains from a different starting value.' }
          ],
          answer: 'C',
          workingMd: md`After $20\%$ off, the price is $150 \times 0.80 = 120$ (€120). After an additional $10\%$ off, the price is $120 \times 0.90 = 108$ (€108.00).`,
          lesson: md`Successive percentage reductions multiply sequential decimal factors (e.g., $0.80 \times 0.90 = 0.72$).`
        }
      ],
      takeaways: [
        'Convert fractional exponents into radical form for easier hand calculation.',
        'Always factor out the largest square factor when simplifying radical expressions.',
        'Successive percentage changes multiply sequential multipliers rather than adding.',
        'Rationalize binomial denominators using the conjugate difference of squares.'
      ],
      flashcards: [
        { front: md`What is $a^{-n}$?`, back: md`$\frac{1}{a^n}$` },
        { front: md`How do you rewrite $a^{\frac{m}{n}}$?`, back: md`$\sqrt[n]{a^m}$ or $(\sqrt[n]{a})^m$` },
        { front: md`How do you rationalize $\frac{1}{\sqrt{a} + \sqrt{b}}$?`, back: md`Multiply numerator and denominator by the conjugate $\sqrt{a} - \sqrt{b}$.` },
        { front: md`What is the combined multiplier for a $+20\%$ increase followed by a $-20\%$ decrease?`, back: md`$1.20 \times 0.80 = 0.96$ (a net $4\%$ decrease).` },
        { front: md`What is $\sqrt{a \cdot b}$ for non-negative $a, b$?`, back: md`$\sqrt{a} \cdot \sqrt{b}$` }
      ],
      practice: { examKey: 'cent-s', domain: 'cents-mathematics', skill: 'cents-math-numbers' },
      review: { aiAssisted: true, independentCheckOn: '2026-12-01', expertReview: null }
    },
    {
      slug: 'polynomials-equations-inequalities-and-systems',
      title: 'Polynomials, equations, inequalities and systems',
      summary: 'Solve linear and quadratic equations, factor polynomials, analyze inequalities, and solve linear systems.',
      minutes: 20,
      objectives: [
        'Factor polynomials using grouping, difference of squares, and quadratic formulas.',
        'Solve linear and quadratic inequalities with sign analysis.',
        md`Solve $2 \times 2$ and $3 \times 3$ linear systems using substitution or elimination.`
      ],
      teachMd: md`
### Polynomial Factoring and Identities

Algebraic manipulation on the CEnT-S relies heavily on recognizing standard polynomial identities. Memorize these fundamental expansions:
- Difference of squares: $a^2 - b^2 = (a - b)(a + b)$
- Square of a binomial: $(a \pm b)^2 = a^2 \pm 2ab + b^2$
- Sum/Difference of cubes: $a^3 \pm b^3 = (a \mp b)(a^2 \pm ab + b^2)$

### Quadratic Equations and Discriminant

For any quadratic equation in standard form $ax^2 + bx + c = 0$, the roots are given by the quadratic formula:
$$x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$$

The discriminant $\Delta = b^2 - 4ac$ determines the nature of the roots:
- $\Delta > 0$: Two distinct real roots.
- $\Delta = 0$: One repeated real root.
- $\Delta < 0$: Two complex conjugate roots (no real intersection with the x-axis).

### Inequalities and Sign Charts

When solving rational or nonlinear inequalities like $\frac{x-1}{x+2} \ge 0$, never cross multiply unless you are certain the denominator is strictly positive. Instead, find all critical points where the numerator or denominator is zero or undefined, and test intervals using sign charts.

### Linear Systems

Linear systems of two variables represent intersecting lines in the Cartesian plane:
1. Unique solution: Lines intersect at one point.
2. Infinitely many solutions: Lines are coincident (dependent equations).
3. No solution: Lines are strictly parallel (inconsistent equations).
`,
      examples: [
        {
          id: 'example-quad-ineq',
          title: 'Solving a quadratic inequality',
          problemMd: md`Find the set of all real $x$ satisfying $x^2 - 5x + 6 \le 0$.`,
          steps: [
            md`Factor the quadratic expression: $x^2 - 5x + 6 = (x - 2)(x - 3) \le 0$.`,
            md`Identify the roots (critical points): $x = 2$ and $x = 3$.`,
            md`Test intervals $(-\infty, 2)$, $(2, 3)$, and $(3, \infty)$. The product is negative or zero between the roots.`
          ],
          answerMd: md`The solution interval is $[2, 3]$. Students frequently make the mistake of reversing inequality bounds or testing wrong test points.`
        },
        {
          id: 'example-linear-system',
          title: 'Solving a linear system',
          problemMd: md`Solve the linear system for $(x, y)$: $2x + y = 7$ and $x - 3y = -7$.`,
          steps: [
            md`Express $x$ in terms of $y$ from the second equation: $x = 3y - 7$.`,
            md`Substitute into the first equation: $2(3y - 7) + y = 7$.`,
            md`Expand and solve for $y$: $6y - 14 + y = 7 \implies 7y = 21 \implies y = 3$.`,
            md`Find $x$: $x = 3(3) - 7 = 2$.`
          ],
          answerMd: md`The unique solution is $(x, y) = (2, 3)$. Arithmetic errors during substitution are the most common pitfall.`
        }
      ],
      traps: [
        {
          title: 'Cross-Multiplying Inequalities with Variables',
          md: md`Never cross-multiply an inequality by an expression containing a variable unless you know its exact sign for all allowed values.`
        },
        {
          title: 'Forgetting Discriminant Sign',
          md: md`When determining quadratic real roots, remember that $\Delta < 0$ means zero real solutions, not negative roots.`
        }
      ],
      check: [
        {
          id: 'check-alg-1',
          title: 'Quadratic equation roots',
          topic: 'Algebra Equations',
          stemMd: md`What are the solutions to the equation $2x^2 - 8x + 6 = 0$?`,
          options: [
            { id: 'A', text: '$x = 1$ and $x = 3$', note: '' },
            { id: 'B', text: '$x = -1$ and $x = -3$', note: 'Incorrect signs; substituting these yields positive linear terms that fail to cancel.' },
            { id: 'C', text: '$x = 2$ and $x = 4$', note: 'These are roots of a different shifted quadratic equation.' },
            { id: 'D', text: '$x = 1$ and $x = -3$', note: 'Mixed signs fail to satisfy the middle coefficient sum.' },
            { id: 'E', text: '$x = 3$ and $x = 6$', note: 'These values fail when plugged back into the original quadratic.' }
          ],
          answer: 'A',
          workingMd: md`Divide the entire equation by 2: $x^2 - 4x + 3 = 0$. Factor as $(x - 1)(x - 3) = 0$, giving $x = 1$ and $x = 3$.`,
          lesson: 'Simplify quadratic equations by dividing out common scalar factors before factoring.'
        },
        {
          id: 'check-alg-2',
          title: 'Rational inequality sign analysis',
          topic: 'Inequalities',
          stemMd: md`What is the solution set of the inequality $\frac{x - 3}{x + 1} \le 0$?`,
          options: [
            { id: 'A', text: '$x \\le -1$ or $x \\ge 3$', note: 'This represents the exterior region where the expression is positive.' },
            { id: 'B', text: '$-1 < x \\le 3$', note: '' },
            { id: 'C', text: '$-1 \\le x \\le 3$', note: 'Including $x = -1$ causes division by zero, which is undefined.' },
            { id: 'D', text: '$x < -1$ or $x > 3$', note: 'Strict inequalities omit the boundary root where the numerator equals zero.' },
            { id: 'E', text: '$x \\le 3$', note: 'This ignores the denominator restriction entirely.' }
          ],
          answer: 'B',
          workingMd: md`The critical points are $x = 3$ (numerator zero, included) and $x = -1$ (denominator zero, excluded). Testing intervals shows the quotient is negative on $(-1, 3]$.`,
          lesson: 'Denominator roots are always excluded from inequality solution domains.'
        },
        {
          id: 'check-alg-3',
          title: 'Linear system intersection',
          topic: 'Linear Systems',
          stemMd: md`If $3x - 2y = 4$ and $x + 2y = 8$, what is the value of $x$?`,
          options: [
            { id: 'A', text: '$x = 2$', note: 'This value fails when substituted back into the equations.' },
            { id: 'B', text: '$x = 3$', note: '' },
            { id: 'C', text: '$x = 4$', note: 'This assumes $y = 0$, which violates the second equation.' },
            { id: 'D', text: '$x = 1$', note: 'Too small to satisfy both linear equations.' },
            { id: 'E', text: '$x = 5$', note: 'Too large for the given linear balance.' }
          ],
          answer: 'B',
          workingMd: md`Add the two equations directly to eliminate $y$: $(3x - 2y) + (x + 2y) = 4 + 8 \implies 4x = 12 \implies x = 3$.`,
          lesson: 'Use elimination by addition when coefficients of a variable are additive inverses.'
        }
      ],
      takeaways: [
        'Recognize standard algebraic identities instantly to factor polynomials.',
        md`The discriminant $\Delta = b^2 - 4ac$ classifies quadratic root behavior.`,
        'Never cross-multiply inequalities without knowing variable signs.',
        'Check denominator restrictions before stating rational inequality domains.'
      ],
      flashcards: [
        { front: md`What is the formula for $a^2 - b^2$?`, back: md`$(a - b)(a + b)$` },
        { front: md`What is the quadratic formula for $ax^2 + bx + c = 0$?`, back: md`$x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$` },
        { front: md`What does $\Delta < 0$ imply about quadratic roots?`, back: md`No real roots (complex conjugate roots).` },
        { front: md`What is the expansion of $(a + b)^3$?`, back: md`$a^3 + 3a^2b + 3ab^2 + b^3$` },
        { front: md`When must you exclude points in rational inequalities?`, back: md`Whenever the denominator evaluates to zero.` }
      ],
      practice: { examKey: 'cent-s', domain: 'cents-mathematics', skill: 'cents-math-algebra' },
      review: { aiAssisted: true, independentCheckOn: '2026-12-01', expertReview: null }
    },
    {
      slug: 'plane-solid-cartesian-geometry-and-trigonometry',
      title: 'Plane, solid, Cartesian geometry and trigonometry',
      summary: 'Master triangle formulas, circles, polygons, 3D solids, Cartesian coordinates, and basic trigonometric identities.',
      minutes: 22,
      objectives: [
        'Calculate areas and perimeters of triangles, quadrilaterals, and circles.',
        'Apply Pythagorean theorem, sine rule, and cosine rule in non-right triangles.',
        'Compute distances, midpoints, and line equations in the Cartesian plane.'
      ],
      teachMd: md`
### Plane Geometry and Triangles

Plane geometry on the CEnT-S requires rapid application of angle relationships and area formulas.
- Triangle area: $A = \frac{1}{2}bh = \frac{1}{2}ab \sin C$
- Pythagorean theorem in right triangles: $a^2 + b^2 = c^2$
- Special right triangles: $30^{\circ}-60^{\circ}-90^{\circ}$ (sides $x, x\sqrt{3}, 2x$) and $45^{\circ}-45^{\circ}-90^{\circ}$ (sides $x, x, x\sqrt{2}$).

### Trigonometric Ratios and Identities

In a right-angled triangle, trigonometric ratios are defined as:
$$\sin \theta = \frac{\text{opposite}}{\text{hypotenuse}}, \quad \cos \theta = \frac{\text{adjacent}}{\text{hypotenuse}}, \quad \tan \theta = \frac{\sin \theta}{\cos \theta}$$

Fundamental trigonometric identity:
$$\sin^2 \theta + \cos^2 \theta = 1$$

For oblique triangles, use the Sine Rule and Cosine Rule:
- Sine Rule: $\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C} = 2R$
- Cosine Rule: $c^2 = a^2 + b^2 - 2ab \cos C$

### Cartesian Geometry

In the Cartesian coordinate plane:
- Distance between $(x_1, y_1)$ and $(x_2, y_2)$: $d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$
- Midpoint formula: $\left(\frac{x_1 + x_2}{2}, \frac{y_1 + y_2}{2}\right)$
- Equation of a line: $y - y_1 = m(x - x_1)$, where slope $m = \frac{y_2 - y_1}{x_2 - x_1}$.
`,
      examples: [
        {
          id: 'example-triangle-area',
          title: 'Finding triangle area with sine',
          problemMd: md`Find the area of a triangle having side lengths $a = 6$, $b = 10$, and included angle $C = 30^{\circ}$.`,
          steps: [
            md`Recall the trigonometric area formula: $A = \frac{1}{2}ab \sin C$.`,
            md`Substitute the given values: $A = \frac{1}{2}(6)(10) \sin(30^{\circ})$.`,
            md`Evaluate using exact trigonometric values ($\sin(30^{\circ}) = \frac{1}{2}$): $A = 30 \cdot \frac{1}{2} = 15$.`
          ],
          answerMd: md`The area is $15$. Common errors involve confusing $\sin(30^{\circ})$ with $\cos(30^{\circ})$.`
        },
        {
          id: 'example-cartesian-distance',
          title: 'Cartesian distance between points',
          problemMd: md`Calculate the distance between the points $A(1, 2)$ and $B(4, 6)$.`,
          steps: [
            md`Apply the distance formula: $d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$.`,
            md`Substitute coordinates: $d = \sqrt{(4 - 1)^2 + (6 - 2)^2} = \sqrt{3^2 + 4^2}$.`,
            md`Compute the squares: $d = \sqrt{9 + 16} = \sqrt{25} = 5$.`
          ],
          answerMd: md`The distance is $5$, corresponding to a classic $3-4-5$ Pythagorean triple. Forgetting to take the square root at the end is a frequent pitfall.`
        }
      ],
      traps: [
        {
          title: 'Confusing Sine and Cosine in Area Formula',
          md: md`When using $\frac{1}{2}ab \sin C$, the angle $C$ must be the included angle between sides $a$ and $b$.`
        },
        {
          title: 'Forgetting Square Root in Distance Formula',
          md: md`The distance formula sums squared coordinate differences inside a square root; omitting the radical leaves squared distance.`
        }
      ],
      check: [
        {
          id: 'check-geo-1',
          title: 'Cosine rule calculation',
          topic: 'Trigonometry',
          stemMd: md`In a triangle with sides $a = 3$, $b = 5$, and included angle $\gamma = 60^{\circ}$, what is the length of side $c$?`,
          options: [
            { id: 'A', text: '$7$', note: 'This is too large; it ignores the cosine subtraction term.' },
            { id: 'B', text: '$4$', note: 'This corresponds to an incorrect arithmetic reduction.' },
            { id: 'C', text: '$\\sqrt{19}$', note: '' },
            { id: 'D', text: '$19$', note: 'This forgets to take the square root of $c^2$.' },
            { id: 'E', text: '$\\sqrt{34}$', note: 'This incorrectly uses $+\\cos(60^{\\circ})$ instead of the minus sign.' }
          ],
          answer: 'C',
          workingMd: md`Apply the cosine rule: $c^2 = 3^2 + 5^2 - 2(3)(5)\cos(60^{\circ}) = 9 + 25 - 30\left(\frac{1}{2}\right) = 34 - 15 = 19$. Thus $c = \sqrt{19}$.`,
          lesson: 'The cosine rule generalises Pythagoras theorem for non-right triangles.'
        },
        {
          id: 'check-geo-2',
          title: 'Cartesian midpoint and slope',
          topic: 'Cartesian Geometry',
          stemMd: md`What is the equation of the line passing through $(1, 2)$ and $(3, 6)$?`,
          options: [
            { id: 'A', text: '$y = 2x$', note: '' },
            { id: 'B', text: '$y = 3x - 1$', note: 'This line has slope 3 and fails the second point.' },
            { id: 'C', text: '$y = 2x + 2$', note: 'This line has an incorrect y-intercept.' },
            { id: 'D', text: '$y = \\frac{1}{2}x + \\frac{3}{2}$', note: 'This inverts the rise and run when calculating slope.' },
            { id: 'E', text: '$y = x + 5$', note: 'This line has slope 1 and does not pass through the given points.' }
          ],
          answer: 'A',
          workingMd: md`Slope $m = \frac{6 - 2}{3 - 1} = \frac{4}{2} = 2$. Using point-slope form: $y - 2 = 2(x - 1) \implies y = 2x$.`,
          lesson: md`Calculate slope as $\Delta y / \Delta x$ and substitute into point-slope form.`
        },
        {
          id: 'check-geo-3',
          title: 'Special right triangle proportions',
          topic: 'Plane Geometry',
          stemMd: md`In a $30^{\circ}-60^{\circ}-90^{\circ}$ triangle, if the hypotenuse has length $10$, what is the length of the side opposite the $30^{\circ}$ angle?`,
          options: [
            { id: 'A', text: '$10\\sqrt{3}$', note: 'This is the side opposite the $60^{\\circ}$ angle.' },
            { id: 'B', text: '$5$', note: '' },
            { id: 'C', text: '$5\\sqrt{3}$', note: 'This is the side adjacent to the $30^{\\circ}$ angle.' },
            { id: 'D', text: '$10$', note: 'This equals the hypotenuse length.' },
            { id: 'E', text: '$2.5$', note: 'This incorrectly halves the hypotenuse twice.' }
          ],
          answer: 'B',
          workingMd: md`In a $30^{\circ}-60^{\circ}-90^{\circ}$ triangle, the side opposite the $30^{\circ}$ angle is exactly half the hypotenuse: $\frac{10}{2} = 5$.`,
          lesson: md`The side opposite $30^{\circ}$ in a right triangle is half the hypotenuse.`
        }
      ],
      takeaways: [
        'Memorize special right triangle side ratios for rapid exam calculations.',
        'Use the sine area formula when two sides and an included angle are known.',
        'The cosine rule links side lengths with the cosine of the opposite angle.',
        'Cartesian distance is the Euclidean norm derived from the Pythagorean theorem.'
      ],
      flashcards: [
        { front: md`What is the area of a triangle given sides $a, b$ and included angle $C$?`, back: md`$\frac{1}{2}ab \sin C$` },
        { front: md`State the cosine rule for side $c$.`, back: md`$c^2 = a^2 + b^2 - 2ab \cos C$` },
        { front: md`What is the distance between $(x_1, y_1)$ and $(x_2, y_2)$?`, back: md`$\sqrt{(x_2-x_1)^2 + (y_2-y_1)^2}$` },
        { front: md`What is $\sin^2 \theta + \cos^2 \theta$?`, back: md`$1$` },
        { front: md`What are the side proportions in a $30^{\circ}-60^{\circ}-90^{\circ}$ triangle?`, back: md`$x : x\sqrt{3} : 2x$` }
      ],
      practice: { examKey: 'cent-s', domain: 'cents-mathematics', skill: 'cents-math-geometry' },
      review: { aiAssisted: true, independentCheckOn: '2026-12-01', expertReview: null }
    },
    {
      slug: 'functions-domains-inverses-and-transformations',
      title: 'Functions, domains, inverses and graph shifts',
      summary: 'Analyze function domains, composite functions, inverse functions, and geometric graph transformations.',
      minutes: 18,
      objectives: [
        'Determine natural domains of algebraic, radical, and logarithmic functions.',
        'Compute composite and inverse functions algebraically.',
        'Identify horizontal and vertical shifts, stretches, and reflections of graphs.'
      ],
      teachMd: md`
### Function Domains and Restrictions

The natural domain of a function $f(x)$ is the largest set of real numbers for which the formula is well-defined. Key restrictions include:
- Denominators must be non-zero: $\frac{P(x)}{Q(x)} \implies Q(x) \neq 0$.
- Even radicals require non-negative radicands: $\sqrt[2k]{P(x)} \implies P(x) \ge 0$.
- Logarithms require strictly positive arguments: $\log_b(P(x)) \implies P(x) > 0$.

### Composite and Inverse Functions

Composition of functions $f \circ g$ is defined as $(f \circ g)(x) = f(g(x))$. Note that composition is generally not commutative ($f \circ g \neq g \circ f$).

To find the inverse function $f^{-1}(x)$:
1. Replace $f(x)$ with $y$.
2. Swap $x$ and $y$.
3. Solve the resulting equation for $y$.
4. Verify that the function is one-to-one (monotonic) on its domain.

### Graph Transformations

Given a base function $y = f(x)$, transformations modify the graph as follows:
- Vertical shift: $f(x) + c$ (up by $c$)
- Horizontal shift: $f(x - c)$ (right by $c$)
- Vertical stretch/compression: $a \cdot f(x)$
- Reflection across x-axis: $-f(x)$
- Reflection across y-axis: $f(-x)$


### Quick mental-check habit for CEnT-S

Before selecting an answer on function domain or transformation items, test one boundary value and one interior point. Checking whether parentheses reverse the order of composition $f(g(x))$ versus $g(f(x))$ catches the two most common sign and inversion mistakes without graphing every point.`,
      examples: [
        {
          id: 'example-domain',
          title: 'Determining natural function domain',
          problemMd: md`Find the natural domain of the function $f(x) = \frac{\sqrt{x - 2}}{x - 5}$.`,
          steps: [
            md`Identify radical restriction: the radicand must be non-negative, so $x - 2 \ge 0 \implies x \ge 2$.`,
            md`Identify denominator restriction: the denominator cannot be zero, so $x - 5 \neq 0 \implies x \neq 5$.`,
            md`Combine restrictions: $x \ge 2$ and $x \neq 5$ in interval notation is $[2, 5) \cup (5, \infty)$.`
          ],
          answerMd: md`The domain is $[2, 5) \cup (5, \infty)$. Omitting the denominator exclusion $x = 5$ is a common error.`
        },
        {
          id: 'example-inverse',
          title: 'Finding an inverse function',
          problemMd: md`Find the inverse function $f^{-1}(x)$ for $f(x) = 3x - 5$.`,
          steps: [
            md`Set $y = 3x - 5$.`,
            md`Swap $x$ and $y$: $x = 3y - 5$.`,
            md`Solve for $y$: $x + 5 = 3y \implies y = \frac{x + 5}{3}$.`
          ],
          answerMd: md`The inverse function is $f^{-1}(x) = \frac{x + 5}{3}$. Sign errors during isolation of $y$ are common.`
        }
      ],
      traps: [
        {
          title: 'Confusing Domain Restrictions',
          md: md`Remember that even roots require $\ge 0$, while logarithmic arguments require strictly $> 0$.`
        },
        {
          title: 'Horizontal Shift Direction',
          md: md`In $f(x - c)$, a positive $c$ shifts the graph to the right, not to the left.`
        }
      ],
      check: [
        {
          id: 'check-func-1',
          title: 'Domain of radical logarithmic function',
          topic: 'Functions Domain',
          stemMd: md`What is the natural domain of $f(x) = \ln(x - 3)$?`,
          options: [
            { id: 'A', text: '$[3, \\infty)$', note: 'Logarithms are undefined at zero; the argument must be strictly greater than 3.' },
            { id: 'B', text: '$(3, \\infty)$', note: '' },
            { id: 'C', text: '$(-\\infty, 3)$', note: 'This represents values where the argument is negative, which is invalid for logarithms.' },
            { id: 'D', text: '$[0, \\infty)$', note: 'This ignores the horizontal shift inside the logarithm.' },
            { id: 'E', text: '$R \\setminus \\{3\\}$', note: 'This allows negative values below 3, which yield complex log arguments.' }
          ],
          answer: 'B',
          workingMd: md`The argument of the logarithm must be strictly positive: $x - 3 > 0 \implies x > 3$, giving interval $(3, \infty)$.`,
          lesson: 'Logarithm arguments must be strictly positive, excluding boundary zeros.'
        },
        {
          id: 'check-func-2',
          title: 'Composite function evaluation',
          topic: 'Composite Functions',
          stemMd: md`If $f(x) = x^2 + 1$ and $g(x) = 2x - 3$, what is the value of $(f \circ g)(2)$?`,
          options: [
            { id: 'A', text: '$2$', note: '' },
            { id: 'B', text: '$5$', note: 'This evaluates $f(2)\$ instead of the composition.' },
            { id: 'C', text: '$10$', note: 'Arithmetic error in squaring the inner function result.' },
            { id: 'D', text: '$17$', note: 'This computes $(g \\circ f)(2)$ in reverse order.' },
            { id: 'E', text: '$0$', note: 'Incorrect evaluation of inner terms.' }
          ],
          answer: 'A',
          workingMd: md`First evaluate the inner function: $g(2) = 2(2) - 3 = 1$. Then apply the outer function: $f(1) = 1^2 + 1 = 2$.`,
          lesson: md`Evaluate composite functions from the inside out: $(f \circ g)(x) = f(g(x))$.`
        },
        {
          id: 'check-func-3',
          title: 'Graph reflection and shift',
          topic: 'Function Transformations',
          stemMd: md`How is the graph of $y = f(x)$ transformed to obtain $y = -f(x) + 2$?`,
          options: [
            { id: 'A', text: 'Reflected across the x-axis and shifted up by 2 units', note: '' },
            { id: 'B', text: 'Reflected across the y-axis and shifted up by 2 units', note: 'Reflecting across the y-axis requires $f(-x)\$, not \$-f(x)\$.' },
            { id: 'C', text: 'Reflected across the x-axis and shifted down by 2 units', note: 'A positive constant added outside shifts the graph upward.' },
            { id: 'D', text: 'Stretched vertically and shifted right by 2 units', note: 'This misinterprets outer constants as horizontal shifts.' },
            { id: 'E', text: 'Reflected across the origin', note: 'Origin reflection requires both \$-f(-x)\$.' }
          ],
          answer: 'A',
          workingMd: md`The negative sign outside the function $-f(x)$ reflects the graph vertically across the x-axis. The added $+2$ shifts the entire graph upward by 2 units.`,
          lesson: md`Outer negation $-f(x)$ reflects vertically; outer addition $+c$ shifts vertically.`
        }
      ],
      takeaways: [
        'Denominator non-zero, radical non-negative, and log positive define function domains.',
        'Composite functions are evaluated strictly from the inside out.',
        md`To find an inverse function, swap $x$ and $y$ and solve for $y$.`,
        'Outer transformations affect vertical positioning and reflections.'
      ],
      flashcards: [
        { front: md`What is the domain restriction for $\ln(x)$?`, back: md`$x > 0$` },
        { front: md`How do you compute $(f \circ g)(x)$?`, back: md`$f(g(x))$` },
        { front: md`What transformation does $-f(x)$ produce?`, back: md`Reflection across the x-axis.` },
        { front: md`What is the first step in finding an inverse function $f^{-1}(x)$?`, back: md`Set $y = f(x)$, then swap $x$ and $y$.` },
        { front: md`What is the domain restriction for $\sqrt{x}$?`, back: md`$x \ge 0$` }
      ],
      practice: { examKey: 'cent-s', domain: 'cents-mathematics', skill: 'cents-math-functions' },
      review: { aiAssisted: true, independentCheckOn: '2026-12-01', expertReview: null }
    },
    {
      slug: 'exponentials-and-logarithms',
      title: 'Exponential and logarithmic equations and bounds',
      summary: 'Solve exponential and logarithmic equations using fundamental logarithm laws and base conversions.',
      minutes: 18,
      objectives: [
        'Apply logarithm properties (product, quotient, power rules) to simplify expressions.',
        'Solve exponential equations by matching bases or taking logarithms.',
        'Solve logarithmic equations while verifying domain validity.'
      ],
      teachMd: md`
### Logarithm Properties and Laws

Logarithms are the inverses of exponentials. For base $b > 0$ and $b \neq 1$, $\log_b(x) = y \iff b^y = x$. Memorize the foundational logarithm laws:
- Product rule: $\log_b(xy) = \log_b(x) + \log_b(y)$
- Quotient rule: $\log_b\left(\frac{x}{y}\right) = \log_b(x) - \log_b(y)$
- Power rule: $\log_b(x^k) = k \log_b(x)$
- Change of base formula: $\log_b(x) = \frac{\log_c(x)}{\log_c(b)}$

### Solving Exponential Equations

When solving exponential equations where variables appear in the exponent:
1. If possible, express both sides with the same base: $b^{f(x)} = b^{g(x)} \implies f(x) = g(x)$.
2. If bases cannot be matched easily, take logarithms of both sides: $a^x = b \implies x = \frac{\ln b}{\ln a}$.

### Solving Logarithmic Equations

When solving logarithmic equations, combine logarithmic terms using laws and convert to exponential form. **Crucial rule**: Always check that solutions satisfy the domain restriction that all logarithmic arguments remain strictly positive. Extraneous solutions introduced by squaring or combining logs must be discarded.


### Quick mental-check habit for CEnT-S

On every exponential or logarithmic question, write down the domain condition ($\text{argument} > 0$) before applying logarithm rules, and check whether the base lies between $0$ and $1$. Whenever $0 < a < 1$, exponentiating or taking logs flips the direction of an inequality.`,
      examples: [
        {
          id: 'example-log-simplification',
          title: 'Simplifying logarithmic expressions',
          problemMd: md`Evaluate the expression $\log_2(32) + \log_3(81) - \log_5(125)$.`,
          steps: [
            md`Express each argument as a power of the base: $32 = 2^5$, so $\log_2(32) = 5$.`,
            md`Evaluate the second term: $81 = 3^4$, so $\log_3(81) = 4$.`,
            md`Evaluate the third term: $125 = 5^3$, so $\log_5(125) = 3$.`,
            md`Combine values: $5 + 4 - 3 = 6$.`
          ],
          answerMd: md`The result is $6$. Confusing base exponents with multiplication coefficients is a frequent error.`
        },
        {
          id: 'example-exp-eq',
          title: 'Solving an exponential equation',
          problemMd: md`Solve for $x$ in the equation $2^{3x-1} = 32$.`,
          steps: [
            md`Express the right-hand side as a power of base 2: $32 = 2^5$.`,
            md`Equate the exponents since the bases are equal: $3x - 1 = 5$.`,
            md`Solve the linear equation for $x$: $3x = 6 \implies x = 2$.`
          ],
          answerMd: md`The solution is $x = 2$. Forgetting to equate exponents after matching bases leads to incorrect answers.`
        }
      ],
      traps: [
        {
          title: 'Extraneous Logarithmic Solutions',
          md: md`Always verify candidate solutions in the original logarithmic equation to ensure arguments remain strictly positive.`
        },
        {
          title: 'Incorrect Logarithm Sum Property',
          md: md`Remember that $\log(x + y) \neq \log(x) + \log(y)$. Logarithms turn products into sums, not sums into sums.`
        }
      ],
      check: [
        {
          id: 'check-exp-1',
          title: 'Logarithm property evaluation',
          topic: 'Logarithms Rules',
          stemMd: md`What is the value of $\log_2(24) - \log_2(3)$?`,
          options: [
            { id: 'A', text: '$3$', note: '' },
            { id: 'B', text: '$8$', note: 'This results from dividing the arguments incorrectly as $24 / 3 = 8$, then forgetting the log.' },
            { id: 'C', text: '$\\log_2(21)$', note: 'Subtraction of logs corresponds to division of arguments, not subtraction.' },
            { id: 'D', text: '$5$', note: 'Arithmetic error in subtraction.' },
            { id: 'E', text: '$2$', note: 'Too small; $2^2 = 4 \\neq 8$.' }
          ],
          answer: 'A',
          workingMd: md`Apply the quotient rule for logarithms: $\log_2(24) - \log_2(3) = \log_2\left(\frac{24}{3}\right) = \log_2(8) = 3$.`,
          lesson: md`The difference of logs equals the log of the quotient: $\log(a) - \log(b) = \log(a/b)$.`
        },
        {
          id: 'check-exp-2',
          title: 'Solving exponential base equation',
          topic: 'Exponential Equations',
          stemMd: md`Solve for $x$ in $3^{x+2} = 27^x$.`,
          options: [
            { id: 'A', text: '$x = 1$', note: '' },
            { id: 'B', text: '$x = 2$', note: 'Substituting $x = 2$ yields $3^4 = 81$ versus $27^2 = 729$, which are unequal.' },
            { id: 'C', text: '$x = \\frac{1}{2}$', note: 'Fractional value fails to balance the exponent equation.' },
            { id: 'D', text: '$x = 3$', note: 'Too large for the given exponents.' },
            { id: 'E', text: '$x = -1$', note: 'Negative solution fails when substituted.' }
          ],
          answer: 'A',
          workingMd: md`Rewrite $27$ as $3^3$: $3^{x+2} = (3^3)^x = 3^{3x}$. Equate exponents: $x + 2 = 3x \implies 2x = 2 \implies x = 1$.`,
          lesson: 'Match bases by rewriting larger numbers as powers of smaller base primes.'
        },
        {
          id: 'check-exp-3',
          title: 'Logarithmic equation solution',
          topic: 'Logarithmic Equations',
          stemMd: md`What is the solution to the equation $\log_{10}(x) + \log_{10}(x - 3) = 1$?`,
          options: [
            { id: 'A', text: '$x = 5$', note: '' },
            { id: 'B', text: '$x = -2$', note: 'This value makes $\\log_{10}(x)\$ undefined.' },
            { id: 'C', text: '$x = 2$', note: 'Substituting $x = 2$ makes $\\log_{10}(x-3) = \\log_{10}(-1)\$, which is invalid.' },
            { id: 'D', text: '$x = 10$', note: 'Too large for the logarithmic sum.' },
            { id: 'E', text: '$x = 5$ and $x = -2$', note: 'Includes an extraneous negative root that violates log domain restrictions.' }
          ],
          answer: 'A',
          workingMd: md`Combine logs: $\log_{10}(x(x - 3)) = 1 \implies x(x - 3) = 10^1 = 10$. Expand: $x^2 - 3x - 10 = 0 \implies (x - 5)(x + 2) = 0$. Since $x > 3$, $x = 5$.`,
          lesson: 'Always discard logarithmic roots that violate domain positivity constraints.'
        }
      ],
      takeaways: [
        'Logarithms convert multiplicative structures into additive operations.',
        'Match equation bases whenever possible before equating exponents.',
        'Always check logarithmic equation solutions against domain positivity constraints.',
        'The change of base formula connects arbitrary logarithmic bases to natural logs.'
      ],
      flashcards: [
        { front: md`What is $\log_b(xy)$?`, back: md`$\log_b(x) + \log_b(y)$` },
        { front: md`What is $\log_b\left(\frac{x}{y}\right)$?`, back: md`$\log_b(x) - \log_b(y)$` },
        { front: md`What is $\log_b(x^k)$?`, back: md`$k \log_b(x)$` },
        { front: md`What is the change of base formula for $\log_b(x)$?`, back: md`$\frac{\ln x}{\ln b}$` },
        { front: md`What is the domain condition for $\log_b(P(x))$?`, back: md`$P(x) > 0$` }
      ],
      practice: { examKey: 'cent-s', domain: 'cents-mathematics', skill: 'cents-math-exponentials-logs' },
      review: { aiAssisted: true, independentCheckOn: '2026-12-01', expertReview: null }
    },
    {
      slug: 'combinatorics-and-probability',
      title: 'Counting principles, combinations and probability',
      summary: 'Master permutations, combinations, multiplication principles, and fundamental probability axioms.',
      minutes: 18,
      objectives: [
        'Apply the fundamental counting principle and factorial formulas.',
        'Distinguish between permutations (ordered) and combinations (unordered).',
        'Calculate theoretical probabilities of compound and conditional events.'
      ],
      teachMd: md`
### Counting Principles

Counting problems on the CEnT-S test whether you can systematically enumerate or compute sample spaces without listing every possibility.
- Multiplication Principle: If a task consists of $k$ sequential steps with $n_1, n_2, \dots, n_k$ choices respectively, the total number of outcomes is $n_1 \times n_2 \times \dots \times n_k$.
- Permutations (order matters): The number of ways to arrange $k$ items chosen from $n$ distinct items is:
$$P(n, k) = \frac{n!}{(n - k)!}$$
- Combinations (order does not matter): The number of ways to select an unordered subset of $k$ items from $n$ items is:
$$C(n, k) = \binom{n}{k} = \frac{n!}{k!(n - k)!}$$

### Probability Axioms

The probability $P(A)$ of an event $A$ in a finite, equally likely sample space is:
$$P(A) = \frac{\text{Number of favorable outcomes}}{\text{Total number of possible outcomes}}$$

Key probability rules:
- Complement rule: $P(A^c) = 1 - P(A)$ (especially fast for "at least one" questions via $1 - P(\text{none})$).
- Addition rule: $P(A \cup B) = P(A) + P(B) - P(A \cap B)$

### Independent, Mutually Exclusive, and Conditional Events

Two frequent CEnT-S traps involve confusing **mutually exclusive** events ($P(A \cap B) = 0$) with **independent** events ($P(A \cap B) = P(A) \cdot P(B)$). If two events have positive probabilities and cannot occur together, they are maximally dependent: knowing $A$ occurred guarantees $B$ did not. Conversely, sequential draws *without* replacement are dependent because the sample space shrinks after each step, whereas draws *with* replacement remain independent. For any event $B$ with $P(B) > 0$, conditional probability is defined by:
$$P(A \mid B) = \frac{P(A \cap B)}{P(B)}$$
`,
      examples: [
        {
          id: 'example-combination',
          title: 'Selecting a committee with combinations',
          problemMd: md`A committee of 3 people is to be chosen from a group of 6 men and 4 women. How many committees can be formed consisting of exactly 2 men and 1 woman?`,
          steps: [
            md`Calculate the number of ways to choose 2 men from 6: $\binom{6}{2} = \frac{6 \cdot 5}{2 \cdot 1} = 15$.`,
            md`Calculate the number of ways to choose 1 woman from 4: $\binom{4}{1} = 4$.`,
            md`Multiply independent choices by the fundamental counting principle: $15 \times 4 = 60$.`
          ],
          answerMd: md`60 committees can be formed. Adding combinations instead of multiplying is a frequent error.`
        },
        {
          id: 'example-probability',
          title: 'Card probability calculation',
          problemMd: md`A card is drawn at random from a standard 52-card deck. What is the probability that it is either an Ace or a heart?`,
          steps: [
            md`Find probability of drawing an Ace: $P(\text{Ace}) = \frac{4}{52} = \frac{1}{13}$.`,
            md`Find probability of drawing a heart: $P(\text{Heart}) = \frac{13}{52} = \frac{1}{4}$.`,
            md`Find probability of drawing the Ace of hearts (intersection): $P(\text{Ace } \cap \text{ Heart}) = \frac{1}{52}$.`,
            md`Apply inclusion-exclusion addition rule: $P(\text{Ace} \cup \text{ Heart}) = \frac{4}{52} + \frac{13}{52} - \frac{1}{52} = \frac{16}{52} = \frac{4}{13}$.`
          ],
          answerMd: md`The probability is $\frac{4}{13}$. Forgetting to subtract the overlapping Ace of hearts is the most common mistake.`
        }
      ],
      traps: [
        {
          title: 'Confusing Permutations and Combinations',
          md: md`Ask yourself whether order matters. If arranging people in a line, use permutations. If forming an anonymous committee, use combinations.`
        },
        {
          title: 'Omitting Intersection in Inclusion-Exclusion',
          md: md`When calculating $P(A \cup B)$, never forget to subtract the overlap $P(A \cap B)$ unless the events are mutually exclusive.`
        }
      ],
      check: [
        {
          id: 'check-prob-1',
          title: 'Combination committee calculation',
          topic: 'Combinatorics',
          stemMd: md`How many different teams of 4 members can be formed from a pool of 8 available students?`,
          options: [
            { id: 'A', text: '$1680$', note: 'This computes a permutation $P(8,4)\$, incorrectly assuming team member order matters.' },
            { id: 'B', text: '$70$', note: '' },
            { id: 'C', text: '$35$', note: 'This is too small; arithmetic error in factorial division.' },
            { id: 'D', text: '$512$', note: 'This is $2^9$, which has no relevance to combinations.' },
            { id: 'E', text: '$24$', note: 'This is $4!\$, representing only ordering permutations of 4 items.' }
          ],
          answer: 'B',
          workingMd: md`Use combinations since order does not matter: $\binom{8}{4} = \frac{8 \cdot 7 \cdot 6 \cdot 5}{4 \cdot 3 \cdot 2 \cdot 1} = \frac{1680}{24} = 70$.`,
          lesson: md`Use combinations $\binom{n}{k}$ when selecting unordered subsets.`
        },
        {
          id: 'check-prob-2',
          title: 'Complement probability rule',
          topic: 'Probability',
          stemMd: md`If the probability that a certain student passes the CEnT-S math section is $0.75$, what is the probability that the student does not pass?`,
          options: [
            { id: 'A', text: '$0.75$', note: 'This represents the original passing probability, not its complement.' },
            { id: 'B', text: '$0.25$', note: '' },
            { id: 'C', text: '$0.50$', note: 'Incorrect assumption of a 50-50 split.' },
            { id: 'D', text: '$1.25$', note: 'Probabilities cannot exceed 1.' },
            { id: 'E', text: '$0.05$', note: 'Arbitrary incorrect decimal.' }
          ],
          answer: 'B',
          workingMd: md`By the complement rule: $P(\text{fail}) = 1 - P(\text{pass}) = 1 - 0.75 = 0.25$.`,
          lesson: md`The complement probability is always $1 - P(A)$.`
        },
        {
          id: 'check-prob-3',
          title: 'Conditional probability calculation',
          topic: 'Conditional Probability',
          stemMd: md`A bag contains 3 red marbles and 2 blue marbles. Two marbles are drawn sequentially without replacement. What is the probability that both marbles drawn are red?`,
          options: [
            { id: 'A', text: '$\\frac{9}{25}$', note: 'This assumes drawing with replacement, keeping the denominator constant at 5.' },
            { id: 'B', text: '$\\frac{3}{10}$', note: '' },
            { id: 'C', text: '$\\frac{3}{5}$', note: 'This is simply the probability of drawing a single red marble on the first draw.' },
            { id: 'D', text: '$\\frac{1}{10}$', note: 'Too small; underestimates joint probability.' },
            { id: 'E', text: '$\\frac{6}{25}$', note: 'Calculation error in dependent successive fractions.' }
          ],
          answer: 'B',
          workingMd: md`First draw red: $\frac{3}{5}$. Second draw red without replacement: $\frac{2}{4} = \frac{1}{2}$. Joint probability: $\frac{3}{5} \cdot \frac{1}{2} = \frac{3}{10}$.`,
          lesson: 'Without replacement, successive draws have decreasing sample space denominators.'
        }
      ],
      takeaways: [
        'Use permutations when item arrangement order matters.',
        'Use combinations when selecting unordered subsets.',
        md`The complement probability rule states $P(A^c) = 1 - P(A)$.`,
        'Dependent successive draws require updating sample space denominators.'
      ],
      flashcards: [
        { front: md`What is the formula for combinations $\binom{n}{k}$?`, back: md`$\frac{n!}{k!(n-k)!}$` },
        { front: md`What is the formula for permutations $P(n,k)$?`, back: md`$\frac{n!}{(n-k)!}$` },
        { front: md`What is the complement probability rule $P(A^c)$?`, back: md`$1 - P(A)$` },
        { front: md`State the inclusion-exclusion addition rule for probability.`, back: md`$P(A \cup B) = P(A) + P(B) - P(A \cap B)$` },
        { front: md`What is conditional probability $P(A \mid B)$?`, back: md`$\frac{P(A \cap B)}{P(B)}$` }
      ],
      practice: { examKey: 'cent-s', domain: 'cents-mathematics', skill: 'cents-math-combinatorics-prob' },
      review: { aiAssisted: true, independentCheckOn: '2026-12-01', expertReview: null }
    },
    {
      slug: 'descriptive-statistics-means-and-spread',
      title: 'Descriptive statistics: means, medians and variance',
      summary: 'Compute arithmetic mean, median, mode, range, and interpret data distributions and spreads.',
      minutes: 18,
      objectives: [
        'Calculate arithmetic, weighted, and geometric means from dataset frequencies.',
        'Determine median and mode for grouped and ungrouped datasets.',
        'Interpret data dispersion using range, variance, and standard deviation concepts.'
      ],
      teachMd: md`
### Measures of Central Tendency

Descriptive statistics summarize datasets using central values and spread metrics:
- Arithmetic Mean: $\bar{x} = \frac{1}{n} \sum_{i=1}^n x_i = \frac{x_1 + x_2 + \dots + x_n}{n}$
- Weighted Mean: $\bar{x}_w = \frac{\sum w_i x_i}{\sum w_i}$
- Median: The middle value when data points are sorted in ascending order. If $n$ is even, the median is the average of the two central elements.
- Mode: The most frequently occurring value in the dataset.

### Measures of Dispersion

Dispersion metrics quantify how spread out data values are around the center:
- Range: Difference between the maximum and minimum values: $\text{Max} - \text{Min}$.
- Variance ($\sigma^2$): Average squared deviation from the mean:
$$\sigma^2 = \frac{1}{n} \sum_{i=1}^n (x_i - \bar{x})^2$$
- Standard Deviation ($\sigma$): Square root of the variance: $\sigma = \sqrt{\sigma^2}$.

### Interpreting Symmetric and Skewed Distributions

In a perfectly symmetric bell-shaped distribution, the mean, median, and mode coincide. In right-skewed distributions, the mean is greater than the median because high outliers pull the mean upward. In left-skewed distributions, the mean is less than the median.
`,
      examples: [
        {
          id: 'example-weighted-mean',
          title: 'Calculating weighted mean',
          problemMd: md`A student scores 70 on an exam weighted 30%, 80 on an exam weighted 30%, and 90 on an exam weighted 40%. What is the weighted mean score?`,
          steps: [
            md`Identify weights and values: $x_1 = 70, w_1 = 0.3$ ; $x_2 = 80, w_2 = 0.3$ ; $x_3 = 90, w_3 = 0.4$.`,
            md`Compute weighted sum: $\sum w_i x_i = (0.3 \cdot 70) + (0.3 \cdot 80) + (0.4 \cdot 90) = 21 + 24 + 36 = 81$.`,
            md`Divide by sum of weights ($0.3 + 0.3 + 0.4 = 1.0$): $\bar{x}_w = \frac{81}{1.0} = 81$.`
          ],
          answerMd: md`The weighted mean score is $81$. Dividing by unweighted counts is a common pitfall.`
        },
        {
          id: 'example-median',
          title: 'Finding the median of an even dataset',
          problemMd: md`Find the median of the dataset: $\{12, 4, 19, 8, 22, 15\}$.`,
          steps: [
            md`Sort the dataset in ascending order: $\{4, 8, 12, 15, 19, 22\}$.`,
            md`Count elements: $n = 6$ (even). The two central positions are the 3rd and 4th elements.`,
            md`Average the 3rd and 4th elements ($12$ and $15$): $\frac{12 + 15}{2} = \frac{27}{2} = 13.5$.`
          ],
          answerMd: md`The median is $13.5$. Forgetting to sort the dataset before finding the middle is the most frequent mistake.`
        }
      ],
      traps: [
        {
          title: 'Forgetting to Sort Before Median',
          md: md`Always sort dataset values in ascending order before locating the median element.`
        },
        {
          title: 'Confusing Mean and Median in Skewed Data',
          md: md`In skewed distributions, extreme outliers pull the arithmetic mean toward the tail while leaving the median robust.`
        }
      ],
      check: [
        {
          id: 'check-stat-1',
          title: 'Arithmetic mean calculation',
          topic: 'Descriptive Statistics',
          stemMd: md`What is the arithmetic mean of the dataset $\{5, 12, 16, 20, 27\}$?`,
          options: [
            { id: 'A', text: '$15$', note: 'This is close but fails exact sum verification.' },
            { id: 'B', text: '$16$', note: '' },
            { id: 'C', text: '$17$', note: 'Arithmetic sum error during division.' },
            { id: 'D', text: '$20$', note: 'This represents the median or an incorrect focal value.' },
            { id: 'E', text: '$12$', note: 'Too low for the dataset range.' }
          ],
          answer: 'B',
          workingMd: md`Sum the values: $5 + 12 + 16 + 20 + 27 = 80$. Divide by count $n = 5$: $\frac{80}{5} = 16$.`,
          lesson: md`Divide the exact sum of elements by the total count $n$ to find the arithmetic mean.`
        },
        {
          id: 'check-stat-2',
          title: 'Median of sorted dataset',
          topic: 'Median',
          stemMd: md`What is the median of the dataset $\{7, 3, 14, 19, 2, 11\}$?`,
          options: [
            { id: 'A', text: '$11$', note: 'This is the fourth element of the sorted set, not the average of the two middle values.' },
            { id: 'B', text: '$9$', note: '' },
            { id: 'C', text: '$10.5$', note: 'This averages 7 and 14 without sorting the dataset first.' },
            { id: 'D', text: '$7$', note: 'This is the middle element of the unsorted list, which is invalid.' },
            { id: 'E', text: '$9.5$', note: 'Arithmetic error in central averaging.' }
          ],
          answer: 'B',
          workingMd: md`Sort ascending: $\{2, 3, 7, 11, 14, 19\}$. The two middle elements are 7 and 11. Their average is $\frac{7 + 11}{2} = 9$.`,
          lesson: md`Always sort data before finding the median; even $n$ requires averaging the two middle values.`
        },
        {
          id: 'check-stat-3',
          title: 'Weighted average grade calculation',
          topic: 'Weighted Mean',
          stemMd: md`A student has a quiz average of 70 (weight 0.2), a midterm average of 80 (weight 0.3), and a final exam score of 90 (weight 0.5). What is the overall weighted grade?`,
          options: [
            { id: 'A', text: '$80$', note: 'This assumes a simple unweighted arithmetic mean.' },
            { id: 'B', text: '$83$', note: '' },
            { id: 'C', text: '$85$', note: 'Too high for the given component weights.' },
            { id: 'D', text: '$78$', note: 'Arithmetic error in weight multiplication.' },
            { id: 'E', text: '$81$', note: 'Slight calculation error.' }
          ],
          answer: 'B',
          workingMd: md`Compute weighted sum: $(0.2 \cdot 70) + (0.3 \cdot 80) + (0.5 \cdot 90) = 14 + 24 + 45 = 83$.`,
          lesson: 'Weighted mean multiplies each score by its proportional weight before summing.'
        }
      ],
      takeaways: [
        md`Arithmetic mean is the sum of values divided by count $n$.`,
        'Always sort datasets in ascending order before locating the median.',
        'Weighted means account for differing component importance or frequencies.',
        'Variance measures average squared deviations from the arithmetic mean.'
      ],
      flashcards: [
        { front: md`What is the formula for arithmetic mean $\bar{x}$?`, back: md`$\frac{1}{n} \sum x_i$` },
        { front: md`How do you compute the median for an even dataset of size $n$?`, back: md`Average the two central sorted elements.` },
        { front: md`What is the formula for weighted mean?`, back: md`$\frac{\sum w_i x_i}{\sum w_i}$` },
        { front: md`What is variance $\sigma^2$ conceptually?`, back: md`The average squared deviation from the mean.` },
        { front: md`How is standard deviation related to variance?`, back: md`Standard deviation is the square root of variance: $\sigma = \sqrt{\sigma^2}$.` }
      ],
      practice: { examKey: 'cent-s', domain: 'cents-mathematics', skill: 'cents-math-statistics' },
      review: { aiAssisted: true, independentCheckOn: '2026-12-01', expertReview: null }
    }
  ]
};
