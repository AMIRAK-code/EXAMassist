import { md, type CourseSlide } from '../../../types';

export const slidesPart3: CourseSlide[] = [
  {
    page: 21,
    slug: 'cents-slide-21-triangle-similarity-circles',
    unitSlug: 'mathematics',
    lessonSlug: 'plane-solid-cartesian-geometry-and-trigonometry',
    title: 'Triangle Similarity, Special Right Triangles & Circles',
    subtitle: 'Mastering proportion scaling, 30°-60°-90° ratios, and circle chord-tangent theorems for quick exam scoring.',
    bodyMd: md`
#### Core Geometry Theorems & Ratios
- **Similarity (AA/SAS):** Corresponding angles equal; sides proportional: $\frac{a'}{a} = \frac{b'}{b} = \frac{c'}{c} = k$. Areas scale by $k^2$.
- **Special Right Triangles:**
  - $45^\circ\text{-}45^\circ\text{-}90^\circ$: leg ratio $1 : 1 : \sqrt{2}$.
  - $30^\circ\text{-}60^\circ\text{-}90^\circ$: opposite $30^\circ$ is $1$, opposite $60^\circ$ is $\sqrt{3}$, hypotenuse is $2$.
- **Circle Theorems:**
  - **Inscribed Angle:** $\angle$ at circumference is half the central angle subtending the same arc.
  - **Tangent-Secant Power:** If a tangent segment $t$ and secant with external piece $a$ and total length $b$ meet outside a circle, $t^2 = a \cdot b$.
  - **Intersecting Chords:** If chords $AB$ and $CD$ intersect at $P$, then $AP \cdot PB = CP \cdot PD$.
    `,
    keyBoxMd: md`
**Exam Shortcut:** For any circle with radius $R$ and chord length $c$ at distance $d$ from the center, the Pythagorean relation always holds: $d^2 + \left(\frac{c}{2}\right)^2 = R^2$. Never compute complex trigonometry when a right triangle is embedded.
    `,
    notesMd: md`
CISIA tests similarity and circle chord theorems to bypass tedious angle chasing. Candidates often fail by mixing up area scaling ($k^2$) with linear scaling ($k$). Always check if the question asks for perimeter or area. Worked check: if a triangle's linear dimensions triple ($k=3$), its area increases by a factor of $9$.
    `
  },
  {
    page: 22,
    slug: 'cents-slide-22-solid-geometry-cartesian-lines-circles',
    unitSlug: 'mathematics',
    lessonSlug: 'plane-solid-cartesian-geometry-and-trigonometry',
    title: 'Solid Geometry, Lines & Cartesian Circles',
    subtitle: 'Computing volumes, surface areas, and manipulating general conic equations for lines and circles in the plane.',
    bodyMd: md`
#### Solid Mensuration & Analytic Geometry
- **Cylinders, Cones & Spheres:**
  - Cylinder: Volume $\pi r^2 h$, Lateral Area $2\pi r h$.
  - Cone: Volume $\frac{1}{3}\pi r^2 h$, Slender height $l = \sqrt{r^2 + h^2}$, Lateral Area $\pi r l$.
  - Sphere: Volume $\frac{4}{3}\pi r^3$, Surface Area $4\pi r^2$.
- **Cartesian Lines:**
  - Slope $m = \frac{y_2 - y_1}{x_2 - x_1} = -\frac{A}{B}$ for $Ax + By + C = 0$.
  - Parallel lines have equal $m$; perpendicular lines satisfy $m_1 m_2 = -1$.
- **Cartesian Circles:**
  - Standard form: $(x - h)^2 + (y - k)^2 = R^2$.
  - General form: $x^2 + y^2 + ax + by + c = 0$. Center is $\left(-\frac{a}{2}, -\frac{b}{2}\right)$ and radius is $R = \sqrt{\left(\frac{a}{2}\right)^2 + \left(\frac{b}{2}\right)^2 - c^2}$.
    `,
    keyBoxMd: md`
**Exam Trap:** For a general circle equation $x^2 + y^2 + ax + by + c = 0$ to represent a valid real circle with positive radius, the discriminant term must be strictly positive: $\left(\frac{a}{2}\right)^2 + \left(\frac{b}{2}\right)^2 - c > 0$. If it equals zero, it's a single point; if negative, no real locus exists.
    `,
    notesMd: md`
CEnT-S loves testing circle center and radius formulas directly via completing the square or direct formula application. Memorize $h = -a/2$ and $k = -b/2$. Worked check: for $x^2 + y^2 - 4x + 6y - 3 = 0$, center is $(2, -3)$ and radius $R = \sqrt{2^2 + (-3)^2 - (-3)} = \sqrt{4 + 9 + 3} = 4$.
    `
  },
  {
    page: 23,
    slug: 'cents-slide-23-trigonometry-unit-circle-laws',
    unitSlug: 'mathematics',
    lessonSlug: 'plane-solid-cartesian-geometry-and-trigonometry',
    title: 'Unit-Circle Trigonometry, Identities & Laws',
    subtitle: 'Mastering exact values, fundamental Pythagorean identities, and the Laws of Sines and Cosines for any triangle.',
    bodyMd: md`
#### Trigonometric Fundamentals & Triangle Laws
- **Exact Special Angles:**
  - $\sin(0)=0$, $\sin(\pi/6)=1/2$, $\sin(\pi/4)=\sqrt{2}/2$, $\sin(\pi/3)=\sqrt{3}/2$, $\sin(\pi/2)=1$.
  - $\cos$ values follow the reverse sequence from $1$ to $0$. $\tan(\theta) = \frac{\sin(\theta)}{\cos(\theta)}$.
- **Fundamental Identities:**
  - $\sin^2(\theta) + \cos^2(\theta) = 1$.
  - Dividing by $\cos^2(\theta)$ yields $1 + \tan^2(\theta) = \sec^2(\theta)$.
- **Laws of Sines & Cosines:**
  - Law of Sines: $\frac{a}{\sin(A)} = \frac{b}{\sin(B)} = \frac{c}{\sin(C)} = 2R$ ($R =$ circumradius).
  - Law of Cosines: $c^2 = a^2 + b^2 - 2ab \cos(C)$.
    `,
    keyBoxMd: md`
**Exam Shortcut:** When solving non-right triangles in CEnT-S, use the Law of Cosines when two sides and the included angle (SAS) or three sides (SSS) are known. Use the Law of Sines when an angle-side pair is known alongside another side or angle (AAS/ASA).
    `,
    notesMd: md`
CISIA examiners frequently use special angle values in geometric word problems. Memorize the sine and cosine values in surd form rather than decimals. Worked check: if $a=3$, $b=4$, and $\angle C = 60^\circ$, then $c^2 = 3^2 + 4^2 - 2(3)(4)\cos(60^\circ) = 25 - 24(0.5) = 13$, so $c = \sqrt{13}$.
    `
  },
  {
    page: 24,
    slug: 'cents-slide-24-functions-domains-inverses',
    unitSlug: 'mathematics',
    lessonSlug: 'functions-domains-inverses-and-transformations',
    title: 'Natural Domains, Injectivity & Inverse Functions',
    subtitle: md`Determining function domains, checking injectivity via horizontal lines, and constructing inverse functions $f^{-1}(x)$.`,
    bodyMd: md`
#### Function Analysis & Inversion Checklist
- **Natural Domain Restrictions:**
  - Denominators: Expression $\neq 0$.
  - Even roots (square roots): Radicand $\ge 0$.
  - Logarithms: Argument $> 0$.
  - Inverse trig: $\arcsin(x)$ and $\arccos(x)$ require $-1 \le x \le 1$.
- **Injectivity (One-to-One):**
  - A function is injective if $f(x_1) = f(x_2) \implies x_1 = x_2$. Graphically, every horizontal line intersects the curve at **at most one** point.
- **Inverse Functions $f^{-1}(x)$:**
  - Only bijective (injective and surjective) functions on their domain/codomain are invertible.
  - To find $f^{-1}$, swap $x$ and $y$ in $y = f(x)$ and solve explicitly for $y$. Note that the domain of $f^{-1}$ equals the range of $f$.
    `,
    keyBoxMd: md`
**Exam Trap:** When finding the domain of a composite function like $f(g(x))$, remember that $x$ must satisfy **both** the inner function's domain ($x \in \mathcal{D}_g$) **and** the outer function's requirement ($g(x) \in \mathcal{D}_f$). Missing the second condition is a primary distractor trap.
    `,
    notesMd: md`
CEnT-S questions regularly present rational expressions inside square roots under logarithms to test domain intersection. Worked check: for $f(x) = \ln\left(\frac{x-1}{x+2}\right)$, we require $\frac{x-1}{x+2} > 0$, yielding $\mathcal{D} = (-\infty, -2) \cup (1, +\infty)$.
    `
  },
  {
    page: 25,
    slug: 'cents-slide-25-symmetries-transformations',
    unitSlug: 'mathematics',
    lessonSlug: 'functions-domains-inverses-and-transformations',
    title: 'Symmetries & Graph Transformations',
    subtitle: 'Identifying even and odd functions and applying rigid and non-rigid transformations to base function graphs.',
    bodyMd: md`
#### Symmetries & Graphical Manipulations
- **Function Symmetries:**
  - **Even Function:** $f(-x) = f(x)$. Symmetric about the vertical $y$-axis (e.g., $x^2, \cos(x)$).
  - **Odd Function:** $f(-x) = -f(x)$. Symmetric about the origin $(0,0)$ (e.g., $x^3, \sin(x)$).
- **Rigid Transformations of $y = f(x)$:**
  - Horizontal shift: $f(x - h)$ moves right by $h$.
  - Vertical shift: $f(x) + k$ moves up by $k$.
  - Reflections: $-f(x)$ reflects across the $x$-axis; $f(-x)$ reflects across the $y$-axis.
- **Absolute Value Transformations:**
  - $|f(x)|$: Reflects all negative parts of the graph above the $x$-axis.
  - $f(|x|)$: Removes the left side ($x < 0$) and replaces it with the mirror image of the right side ($x \ge 0$).
    `,
    keyBoxMd: md`
**Exam Shortcut:** When testing whether a function is even or odd, always evaluate $f(-x)$ first. If all terms have even exponents (with constants treated as $x^0$), it's even; if all terms have odd exponents, it's odd. Mixed exponents mean neither!
    `,
    notesMd: md`
CISIA tests graph transformations by asking for the equation of a shifted parabola or exponential curve. Always trace a distinct landmark point, such as the vertex $(h,k)$ or $y$-intercept, to verify shifts. Worked check: shifting $y = x^2$ right by $2$ and up by $3$ yields $y = (x-2)^2 + 3$.
    `
  },
  {
    page: 26,
    slug: 'cents-slide-26-logarithms-laws-bases',
    unitSlug: 'mathematics',
    lessonSlug: 'exponentials-and-logarithms',
    title: 'Logarithm Laws, Change of Base & Order Bounds',
    subtitle: 'Applying product, quotient, and power rules, converting bases, and estimating mental magnitude bounds.',
    bodyMd: md`
#### Logarithmic Laws & Computational Shortcuts
- **Core Algebraic Properties (for $a, b, x > 0, a \neq 1$):**
  - Product rule: $\log_a(x \cdot y) = \log_a(x) + \log_a(y)$.
  - Quotient rule: $\log_a\left(\frac{x}{y}\right) = \log_a(x) - \log_a(y)$.
  - Power rule: $\log_a(x^k) = k \cdot \log_a(x)$.
- **Change of Base Formula:**
  - $\log_b(x) = \frac{\log_a(x)}{\log_a(b)}$. In particular, $\log_b(a) = \frac{1}{\log_a(b)}$.
- **Special Values:**
  - $\log_a(1) = 0$, $\log_a(a) = 1$, $a^{\log_a(x)} = x$.
- **Mental Order Bounds:**
  - Knowing $\log_{10}(2) \approx 0.301$ and $\log_{10}(3) \approx 0.477$ allows rapid estimation of decimal magnitudes without tables.
    `,
    keyBoxMd: md`
**Exam Trap:** A classic CEnT-S error is writing $\log_a(x + y) = \log_a(x) + \log_a(y)$. **False!** There is no algebraic expansion for the logarithm of a sum. Addition inside the log does not split into addition outside.
    `,
    notesMd: md`
CEnT-S questions test logarithmic simplification in multiple-choice expressions where wrong answers split sums or misplace exponents. Worked check: evaluate $\log_2(32) + \log_3(81) - \log_5(125) = 5 + 4 - 3 = 6$.
    `
  },
  {
    page: 27,
    slug: 'cents-slide-27-exponential-logarithmic-equations',
    unitSlug: 'mathematics',
    lessonSlug: 'exponentials-and-logarithms',
    title: 'Exponential & Logarithmic Equations & Inequality Traps',
    subtitle: md`Solving exponential/logarithmic equations and mastering the $0 < a < 1$ inequality sign-flip trap.`,
    bodyMd: md`
#### Solving Exponential & Logarithmic Relations
- **Exponential Equations:**
  - Express both sides with the same base: $a^{f(x)} = a^{g(x)} \implies f(x) = g(x)$.
  - When bases differ, apply logarithms to both sides: $a^x = b \implies x = \log_a(b) = \frac{\ln(b)}{\ln(a)}$.
- **Logarithmic Equations:**
  - Condense logarithms to a single term: $\log_a(f(x)) = c \implies f(x) = a^c$.
  - **Crucial Step:** Always check candidate solutions against the original domain requirements (arguments must be $> 0$). Extraneous roots frequently appear from squaring or combining logs.
- **Exponential Inequalities:**
  - If $a > 1$, $a^{f(x)} < a^{g(x)} \implies f(x) < g(x)$ (direction preserved).
  - If $0 < a < 1$, $a^{f(x)} < a^{g(x)} \implies f(x) > g(x)$ (**sign flips!**).
    `,
    keyBoxMd: md`
**Exam Trap:** When solving $\log_a(x) + \log_a(x-3) = 1$, combining gives $\log_a(x(x-3)) = 1 \implies x^2 - 3x - a = 0$. Always discard any root that makes $x \le 0$ or $x-3 \le 0$ in the original uncombined logs!
    `,
    notesMd: md`
CISIA exam writers place extraneous roots as distractor option A in logarithmic equations. Always substitute candidate roots back into the original logarithmic arguments. Worked check: for $\log_2(x) + \log_2(x-2) = 3$, $x(x-2) = 8 \implies x^2 - 2x - 8 = 0 \implies (x-4)(x+2)=0$. Root $-2$ is rejected because $\log_2(-2)$ is undefined; only $x = 4$ is valid.
    `
  },
  {
    page: 28,
    slug: 'cents-slide-28-combinatorics-permutations-combinations',
    unitSlug: 'mathematics',
    lessonSlug: 'combinatorics-and-probability',
    title: 'Permutations, Combinations & Anagrams with Repetitions',
    subtitle: 'Distinguishing permutations, arrangements, combinations, and calculating anagrams with repeated characters.',
    bodyMd: md`
#### Enumeration Principles & Formulas
- **Fundamental Counting Principle:** If task 1 can be done in $n_1$ ways and task 2 in $n_2$ ways, sequential completion takes $n_1 \cdot n_2$ ways.
- **Permutations (Order matters, all items used):**
  - $P_n = n!$
- **Arrangements (Order matters, $k$ items chosen from $n$):**
  - $A_{n,k} = \frac{n!}{(n-k)!}$
- **Combinations (Order does NOT matter, $k$ items chosen from $n$):**
  - $C_{n,k} = \binom{n}{k} = \frac{n!}{k!(n-k)!}$. Note symmetry: $\binom{n}{k} = \binom{n}{n-k}$.
- **Anagrams with Repeated Letters:**
  - For a word of length $n$ where letter $A$ repeats $a$ times, $B$ repeats $b$ times, etc.:
    $\text{Total} = \frac{n!}{a! \, b! \, \dots}$.
    `,
    keyBoxMd: md`
**Exam Shortcut:** Ask one question to decide between arrangements and combinations: *"If I swap two chosen items, does it form a new unique outcome?"* If **yes**, use arrangements ($A_{n,k}$); if **no** (the committee or group is identical), use combinations ($\binom{n}{k}$).
    `,
    notesMd: md`
CEnT-S tests combinations in committee selection and anagrams with repeated letters (like MISSISSIPPI). Worked check: number of anagrams of MATHS is $5! = 120$; for STATS ($5$ letters with $2$ S's and $2$ T's), it is $\frac{5!}{2! \cdot 2!} = \frac{120}{4} = 30$.
    `
  },
  {
    page: 29,
    slug: 'cents-slide-29-probability-unions-conditional',
    unitSlug: 'mathematics',
    lessonSlug: 'combinatorics-and-probability',
    title: 'Probability Unions, Complements & Conditional Rules',
    subtitle: 'Computing general additions, complement rules for "at least one", and conditional probability structures.',
    bodyMd: md`
#### Probability Foundations & Rules
- **General Addition Rule:**
  - $P(A \cup B) = P(A) + P(B) - P(A \cap B)$. If mutually exclusive, $P(A \cap B) = 0$.
- **Complement Rule ("At Least One"):**
  - $P(\text{at least one success}) = 1 - P(\text{zero successes})$. This shortcut saves minutes in exam calculations.
- **Multiplication & Independence:**
  - General: $P(A \cap B) = P(A) \cdot P(B | A)$.
  - If independent: $P(A \cap B) = P(A) \cdot P(B)$.
- **Conditional Probability:**
  - $P(A | B) = \frac{P(A \cap B)}{P(B)}$, provided $P(B) > 0$.
    `,
    keyBoxMd: md`
**Exam Shortcut:** Whenever you see *"Calculate the probability that at least one...*" in a CEnT-S question, immediately switch to the complement rule: compute $1 - P(\text{none})$. Calculating the probability of failure and subtracting from $1$ is always faster than summing multiple positive outcome branches.
    `,
    notesMd: md`
CISIA examiners design "at least one" problems specifically to trap students who try to sum individual success branches. Worked check: rolling a fair die $3$ times, probability of getting at least one $6$: $P(\text{none}) = \left(\frac{5}{6}\right)^3 = \frac{125}{216}$, so $P(\text{at least one}) = 1 - \frac{125}{216} = \frac{91}{216}$.
    `
  },
  {
    page: 30,
    slug: 'cents-slide-30-descriptive-statistics-variance',
    unitSlug: 'mathematics',
    lessonSlug: 'descriptive-statistics-means-and-spread',
    title: 'Weighted Means, Medians, Variance & Linear Scaling',
    subtitle: 'Calculating weighted averages, frequency medians, variance formulas, and the effects of linear data transformations.',
    bodyMd: md`
#### Statistical Measures & Transformations
- **Weighted Mean:**
  - $\bar{x}_w = \frac{\sum w_i x_i}{\sum w_i}$. Essential for GPA and mixed-group average problems.
- **Median for Frequency Tables:**
  - The value corresponding to the cumulative frequency reaching or first exceeding $\frac{N+1}{2}$ (for odd $N$) or average of the two middle positions (for even $N$).
- **Variance ($\sigma^2$) & Standard Deviation ($\sigma$):**
  - $\sigma^2 = \frac{\sum (x_i - \bar{x})^2}{N} = \left(\frac{\sum x_i^2}{N}\right) - (\bar{x})^2$. Standard deviation is $\sigma = \sqrt{\sigma^2}$.
- **Linear Scaling Rules (Data transformed as $y_i = a x_i + b$):**
  - New mean: $\bar{y} = a\bar{x} + b$.
  - New variance: $s_y^2 = a^2 s_x^2$.
  - New standard deviation: $s_y = |a| s_x$. (Adding $b$ shifts location but does not affect spread).
    `,
    keyBoxMd: md`
**Exam Trap:** A common CEnT-S trap states: *"Every data point in a dataset is multiplied by $3$ and then increased by $5$. What happens to the standard deviation?"* Students incorrectly multiply the SD by $3$ and add $5$. Remember: shifting by $+5$ has **zero effect** on spread; standard deviation is only scaled by $|3| = 3$.
    `,
    notesMd: md`
CISIA tests linear transformation rules on variance and standard deviation to separate students who memorize formulas from those who understand dispersion. Worked check: if original variance is $4$ and data is transformed to $y_i = -2x_i + 7$, new variance is $(-2)^2 \cdot 4 = 16$, and new standard deviation is $|-2| \cdot 2 = 4$.
    `
  }
];
