import { md, type CourseSlide } from '../../../types';

export const slidesPart7: CourseSlide[] = [
  {
    page: 61,
    slug: 'cents-slide-61-hydrocarbons-isomerism-and-functional-groups',
    unitSlug: 'chemistry',
    lessonSlug: 'organic-functional-groups-and-applied-chemistry',
    title: 'Hydrocarbons, Isomerism & Key Organic Functional Groups',
    subtitle: 'Mastering alkane/alkene/alkyne nomenclature, structural/geometric/optical isomerism, and priority functional groups.',
    bodyMd: md`
#### Organic Backbone & Homologous Series
- **Alkanes ($C_n H_{2n+2}$)**: Saturated hydrocarbons with tetrahedral $sp^3$ carbons ($109.5^\circ$ bond angles). React via free-radical substitution.
- **Alkenes ($C_n H_{2n}$)** & **Alkynes ($C_n H_{2n-2}$)**: Unsaturated systems with $sp^2$ (trigonal planar, $120^\circ$) and $sp$ (linear, $180^\circ$) hybridization. Undergo electrophilic addition.
- **Aromatic Rings**: Benzene ($C_6 H_6$) exhibits delocalized $\pi$-systems conferring exceptional resonance stability and undergoing electrophilic aromatic substitution.

#### Isomerism Classification
| Isomer Type | Structural Basis | Key CEnT-S Distinction |
| :--- | :--- | :--- |
| **Constitutional (Structural)** | Different atom connectivity | Chain, position, and functional group isomers |
| **Geometric (Cis-Trans / $E-Z$)** | Restricted rotation (double bond/ring) | $cis$ (same side) vs $trans$ (opposite sides); $E$ (entgegen) / $Z$ (zusammen) via CIP priority rules |
| **Optical (Enantiomers)** | Chiral center ($sp^3$ with 4 distinct groups) | Non-superimposable mirror images; rotate plane-polarized light |

#### Major Functional Groups (IUPAC Priority Order)
1. **Carboxylic Acids ($-COOH$)**: Highest priority; suffix *-oic acid*, prefix *carboxy-*.
2. **Esters ($-COO-$)**: Suffix *-oate*, alkyl prefix *alkoxycarbonyl-*.
3. **Aldehydes ($-CHO$)**: Suffix *-al*, prefix *formyl-*.
4. **Ketones ($>C=O$)**: Suffix *-one*, prefix *oxo-*.
5. **Alcohols ($-OH$)**: Suffix *-ol*, prefix *hydroxy-*.
6. **Amines ($-NH_2$)**: Suffix *-amine*, prefix *amino-*.
    `,
    keyBoxMd: md`
**CEnT-S Exam Trap**: A chiral center requires four **completely distinct** groups attached to an $sp^3$ carbon. Symmetric rings or two identical alkyl substituents destroy chirality instantly! Cis-trans isomerism requires two different groups on *both* ends of the double bond.
    `,
    notesMd: md`
CISIA tests nomenclature and isomer counting rapidly. For a pentane isomer question, remember there are 3 constitutional isomers (n-pentane, isopentane, neopentane). Optical activity requires at least one asymmetric carbon without an internal plane of symmetry (meso compounds are optically inactive despite chiral centers).
    `
  },
  {
    page: 62,
    slug: 'cents-slide-62-organic-reactions-polymers-and-lab-safety',
    unitSlug: 'chemistry',
    lessonSlug: 'organic-functional-groups-and-applied-chemistry',
    title: 'Organic Reaction Patterns, Polymers & Lab Safety',
    subtitle: 'Core reaction pathways (oxidation, esterification, addition/condensation polymers), environmental chemistry & GHS pictograms.',
    bodyMd: md`
#### Key Organic Transformations
- **Alcohol Oxidation**: Primary alcohols oxidize to aldehydes then carboxylic acids ($KMnO_4$ or $K_2Cr_2O_7$). Secondary alcohols oxidize exclusively to **ketones**. Tertiary alcohols resist oxidation.
- **Esterification (Fischer)**: Carboxylic acid $+$ Alcohol $\rightleftharpoons$ Ester $+$ Water, catalyzed by concentrated $H_2SO_4$ (reversible condensation).
- **Saponification**: Base-catalyzed hydrolysis of triglycerides using $NaOH$ or $KOH$ to yield glycerol and soap (carboxylate salts).

#### Polymerization Mechanisms
| Polymer Type | Reaction Type | Monomer Requirement | Common Examples |
| :--- | :--- | :--- | :--- |
| **Addition Polymers** | Chain growth via $\pi$-bond opening | Unsaturated alkenes | Polyethylene (PE), PVC, Polystyrene (PS) |
| **Condensation Polymers** | Step growth with small molecule loss ($H_2O, HCl$) | Bifunctional monomers ($COOH + OH$ or $NH_2$) | Polyesters (PET), Polyamides (Nylon 6,6), Proteins |

#### Environmental Chemistry & GHS Lab Safety
- **Greenhouse Effect**: $CO_2$, $CH_4$, and $H_2O$ vapor absorb outgoing infrared radiation, trapping thermal energy.
- **Ozone Depletion**: Chlorofluorocarbons (CFCs) release chlorine radicals ($Cl^\bullet$) that catalytically destroy stratospheric ozone ($O_3 \to O_2$).
- **GHS Lab Safety**: Flame pictogram = flammable; skull & crossbones = acute toxicity; exclamation mark = irritant/skin sensitizer; corrosive = severe eye/skin damage.
    `,
    keyBoxMd: md`
**Core Reaction Rule**: Condensation polymers require monomers with **two active functional groups per molecule** (e.g., a diacid and a diol), whereas addition polymers require a carbon-carbon double bond ($\pi$-bond).
    `,
    notesMd: md`
In 2 minutes, CISIA frequently asks whether a given reaction is substitution, elimination, or addition. Look at the starting and ending bonds: breaking a $\pi$-bond to form two $\sigma$-bonds is always **addition**. Replacing an $-OH$ with $-Cl$ is **substitution**.
    `
  },
  {
    page: 63,
    slug: 'cents-slide-63-si-units-dimensional-analysis-and-vectors',
    unitSlug: 'physics',
    lessonSlug: 'physical-quantities-vectors-and-kinematics',
    title: 'SI Units, Dimensional Analysis & Vector Operations',
    subtitle: 'Mastering base units, dimensional homogeneity checks, scientific prefixes, and 2D/3D vector dot and cross products.',
    bodyMd: md`
#### SI Base Units & Dimensional Analysis
- **Seven Base Units**: Meter ($m$), Kilogram ($kg$), Second ($s$), Ampere ($A$), Kelvin ($K$), Mole ($mol$), Candela ($cd$).
- **Dimensional Homogeneity**: Every valid physical equation must balance dimensionally. For example, kinetic energy $E_k = \frac{1}{2}mv^2$ has dimensions $[M][L]^2[T]^{-2}$.
- **Prefixes**: Mega ($10^6$), Kilo ($10^3$), Centi ($10^{-2}$), Milli ($10^{-3}$), Micro ($10^{-6}$), Nano ($10^{-9}$).

#### Vector Algebra
- **Components**: $\vec{A} = A_x\hat{i} + A_y\hat{j} + A_z\hat{k}$, with magnitude $|\vec{A}| = \sqrt{A_x^2 + A_y^2 + A_z^2}$.
- **Dot Product (Scalar)**: $\vec{A} \cdot \vec{B} = A_x B_x + A_y B_y + A_z B_z = |\vec{A}||\vec{B}|\cos\theta$. Yields zero for orthogonal vectors ($\theta = 90^\circ$).
- **Cross Product (Vector)**: $\vec{A} \times \vec{B} = |\vec{A}||\vec{B}|\sin\theta\,\hat{n}$. Computed via determinant:
$$ \vec{A} \times \vec{B} = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ A_x & A_y & A_z \\ B_x & B_y & B_z \end{vmatrix} $$
    `,
    keyBoxMd: md`
**CEnT-S Exam Trap**: The dot product yields a **scalar** (positive, negative, or zero), whereas the cross product yields a **vector** perpendicular to both input vectors. Never confuse $\cos\theta$ (dot) with $\sin\theta$ (cross)!
    `,
    notesMd: md`
CISIA tests dimensional analysis to eliminate bogus multiple-choice options instantly. If an option lacks the correct unit dimensions for torque ($[M][L]^2[T]^{-2}$, identical to energy), cross it out immediately without solving the full calculus.
    `
  },
  {
    page: 64,
    slug: 'cents-slide-64-linear-kinematics-free-fall-and-projectiles',
    unitSlug: 'physics',
    lessonSlug: 'physical-quantities-vectors-and-kinematics',
    title: 'Linear Kinematics, Free Fall & Projectile Motion',
    subtitle: 'Kinematic equations of motion, graphical interpretation of slopes/areas, and independent 2D projectile components.',
    bodyMd: md`
#### Kinematic Equations (Constant Acceleration $a$)
1. $v = v_0 + a t$
2. $\Delta x = v_0 t + \frac{1}{2}a t^2$
3. $v^2 = v_0^2 + 2a \Delta x$
4. $\Delta x = \frac{v_0 + v}{2} t$

#### Graphical Calculus in Physics
- **Position vs. Time ($x-t$)**: Slope = **Velocity** ($v = dx/dt$).
- **Velocity vs. Time ($v-t$)**: Slope = **Acceleration** ($a = dv/dt$); Area under curve = **Displacement** ($\Delta x$).
- **Acceleration vs. Time ($a-t$)**: Area under curve = **Change in Velocity** ($\Delta v$).

#### Projectile Motion (Neglecting Air Resistance)
- **Horizontal ($x$)**: Zero acceleration ($a_x = 0$), constant velocity $v_x = v_0 \cos\theta$. Range $R = \frac{v_0^2 \sin(2\theta)}{g}$.
- **Vertical ($y$)**: Constant downward gravitational acceleration ($a_y = -g$), free fall equations apply independently. Max height $H = \frac{v_0^2 \sin^2\theta}{2g}$.
    `,
    keyBoxMd: md`
**Projectile Rule**: Horizontal and vertical motions are completely independent! Time of flight $t_{flight}$ is determined entirely by the vertical motion component ($v_{0y} = v_0 \sin\theta$).
    `,
    notesMd: md`
For a projectile launched from ground level and landing at the same elevation, time to reach maximum height is exactly half the total flight time: $t_{up} = \frac{v_0 \sin\theta}{g}$. Max range occurs at $\theta = 45^\circ$ on flat ground.
    `
  },
  {
    page: 65,
    slug: 'cents-slide-65-circular-motion-and-relative-velocity',
    unitSlug: 'physics',
    lessonSlug: 'physical-quantities-vectors-and-kinematics',
    title: 'Uniform Circular Motion & Galilean Relative Velocity',
    subtitle: 'Centripetal acceleration, angular velocity kinematics, and frame transformations in 1D and 2D.',
    bodyMd: md`
#### Uniform Circular Motion (UCM)
- **Kinematics**: Period $T = \frac{2\pi r}{v} = \frac{2\pi}{\omega}$, where angular velocity $\omega = \frac{d\theta}{dt}$ is measured in $rad/s$. Linear speed $v = \omega r$.
- **Centripetal Acceleration**: Directed radially inward toward the center of curvature:
$$ a_c = \frac{v^2}{r} = \omega^2 r $$
- **Centripetal Force**: $F_c = m a_c = \frac{mv^2}{r}$ (supplied by tension, gravity, normal force, or static friction).

#### Galilean Relative Velocity
- **Transformation**: Velocity of object $A$ relative to frame $B$ ($\vec{v}_{AB}$):
$$ \vec{v}_{AC} = \vec{v}_{AB} + \vec{v}_{BC} $$
- **River / Wind Crossings**: Transverse velocity components cancel current drift; resultant transit time depends strictly on the cross-stream speed component.
    `,
    keyBoxMd: md`
**CEnT-S Exam Trap**: Centripetal acceleration $a_c$ changes the **direction** of velocity, not its magnitude! In *uniform* circular motion, tangential acceleration $a_t = \frac{dv}{dt} = 0$.
    `,
    notesMd: md`
When CISIA asks for tension in a vertical loop at the top vs. bottom, remember: at the top, $T_{top} + mg = \frac{mv^2}{r} \implies T_{top} = \frac{mv^2}{r} - mg$. At the bottom, $T_{bottom} - mg = \frac{mv^2}{r} \implies T_{bottom} = \frac{mv^2}{r} + mg$.
    `
  },
  {
    page: 66,
    slug: 'cents-slide-66-newtons-laws-friction-and-momentum',
    unitSlug: 'physics',
    lessonSlug: 'dynamics-work-energy-and-fluids',
    title: 'Newton\'s Laws, Friction, Hooke\'s Law & Momentum',
    subtitle: 'Force balances on inclined planes, static/kinetic friction coefficients, elastic springs, and conservation of momentum.',
    bodyMd: md`
#### Newton's Laws & Force Resolutions
- **Newton I & II**: $\sum \vec{F} = m\vec{a}$. For an object on an inclined plane at angle $\theta$:
  - Parallel component: $F_{\parallel} = mg\sin\theta$ (drives motion down the slope).
  - Perpendicular component: $F_{\perp} = mg\cos\theta$ (balances normal force $N$).
- **Friction**: Static friction $f_s \le \mu_s N$; Kinetic friction $f_k = \mu_k N$ (independent of sliding speed and contact area).

#### Elasticity & Momentum
- **Hooke's Law**: Spring force $F_s = -kx$, potential energy $U_s = \frac{1}{2}kx^2$.
- **Linear Momentum**: $\vec{p} = m\vec{v}$. Impulse $J = \Delta \vec{p} = \int F \, dt = F_{avg} \Delta t$.
- **Conservation of Momentum**: In isolated systems ($\sum F_{ext} = 0$), total momentum is conserved:
  - Perfectly inelastic collisions: objects stick together ($m_1v_1 + m_2v_2 = (m_1+m_2)v_f$). Kinetic energy is **not** conserved.
  - Elastic collisions: both momentum and kinetic energy are conserved.
    `,
    keyBoxMd: md`
**CEnT-S Exam Trap**: Maximum static friction is $f_{s,max} = \mu_s N$, *not* a constant value! Static friction adjusts automatically from zero up to $\mu_s N$ to prevent slipping.
    `,
    notesMd: md`
For a block sliding down an incline with friction, acceleration is $a = g(\sin\theta - \mu_k\cos\theta)$. If the block is on the verge of slipping, $\tan\theta = \mu_s$. Memorize this shortcut to solve friction angle questions in under 30 seconds!
    `
  },
  {
    page: 67,
    slug: 'cents-slide-67-work-power-and-energy-conservation',
    unitSlug: 'physics',
    lessonSlug: 'dynamics-work-energy-and-fluids',
    title: 'Work, Power, Work-Energy Theorem & Energy Conservation',
    subtitle: 'Calculating work via line integrals/dot products, instantaneous power, and mechanical energy conservation in conservative fields.',
    bodyMd: md`
#### Work and Power
- **Work ($W$)**: $W = \vec{F} \cdot \vec{d} = F d \cos\theta$. Units: Joules ($J$).
- **Work-Energy Theorem**: Net work done on an object equals its change in kinetic energy:
$$ W_{net} = \Delta K = K_f - K_i = \frac{1}{2}mv_f^2 - \frac{1}{2}mv_i^2 $$
- **Power ($P$)**: Rate of doing work: $P = \frac{dW}{dt} = \vec{F} \cdot \vec{v}$. Units: Watts ($W$).

#### Conservation of Mechanical Energy
- **Conservative Forces** (gravity, electrostatic, spring): Work is path-independent; total mechanical energy $E = K + U$ is strictly conserved ($\Delta E = 0$).
- **Non-Conservative Forces** (friction, air drag): $W_{nc} = \Delta E = (K_f + U_f) - (K_i + U_i)$. Mechanical energy decreases as thermal energy is dissipated.
    `,
    keyBoxMd: md`
**CEnT-S Exam Trap**: Normal force and centripetal force do **zero work** ($W = 0$) because the force vector is always perpendicular ($\theta = 90^\circ$, $\cos 90^\circ = 0$) to the instantaneous displacement vector!
    `,
    notesMd: md`
When solving roller-coaster or pendulum conservation problems, bypass kinematics entirely by setting $mgh_i + \frac{1}{2}mv_i^2 = mgh_f + \frac{1}{2}mv_f^2$. This solves height-velocity relations instantly without calculating accelerations.
    `,
  },
  {
    page: 68,
    slug: 'cents-slide-68-hydrostatics-and-fluid-dynamics',
    unitSlug: 'physics',
    lessonSlug: 'dynamics-work-energy-and-fluids',
    title: 'Hydrostatics & Fluid Dynamics: Stevin, Pascal, Archimedes & Bernoulli',
    subtitle: 'Pressure variation with depth, hydraulic presses, buoyant force, equation of continuity, and Bernoulli\'s energy conservation law.',
    bodyMd: md`
#### Hydrostatics (Fluids at Rest)
- **Stevin's Law**: Absolute pressure at depth $h$ in fluid of density $\rho$:
$$ P = P_0 + \rho g h $$
- **Pascal's Principle**: Pressure applied to an enclosed incompressible fluid is transmitted undiminished: $\frac{F_1}{A_1} = \frac{F_2}{A_2}$ (hydraulic force multiplication).
- **Archimedes' Principle**: Buoyant force equals the weight of displaced fluid:
$$ F_b = \rho_{fluid} V_{submerged} g $$
  - Floating object condition: $\frac{\rho_{object}}{\rho_{fluid}} = \frac{V_{submerged}}{V_{total}}$.

#### Fluid Dynamics (Ideal Fluids)
- **Equation of Continuity**: Conservation of mass for incompressible flow ($A_1 v_1 = A_2 v_2$, where $Av = \text{volume flow rate}$).
- **Bernoulli's Equation**: Conservation of mechanical energy per unit volume along a streamline:
$$ P_1 + \frac{1}{2}\rho v_1^2 + \rho g y_1 = P_2 + \frac{1}{2}\rho v_2^2 + \rho g y_2 $$
    `,
    keyBoxMd: md`
**CEnT-S Exam Trap**: In Bernoulli's equation, where fluid velocity is **highest** ($v$ large), static pressure ($P$) is **lowest**! High speed creates low pressure (Venturi effect).
    `,
    notesMd: md`
For a submerged or floating object, remember that the apparent weight in fluid is $W_{app} = W_{actual} - F_b$. If an object floats with 80% of its volume submerged, its density is exactly 80% (0.8) of the fluid density.
    `,
  },
  {
    page: 69,
    slug: 'cents-slide-69-calorimetry-thermodynamics-and-carnot',
    unitSlug: 'physics',
    lessonSlug: 'thermodynamics-dc-circuits-and-waves',
    title: 'Calorimetry, Ideal Gases, First/Second Laws & Carnot Efficiency',
    subtitle: md`Heat transfer, specific heat, $p-V$ thermodynamic cycles, First Law ($\Delta U = Q - W$), and maximum Carnot engine efficiency.`,
    bodyMd: md`
#### Calorimetry & Ideal Gas Processes
- **Heat Transfer**: $Q = mc\Delta T$ (sensible heat) and $Q = mL$ (latent heat during phase change).
- **Ideal Gas Law**: $pV = nRT = N k_B T$. Internal energy of a monatomic ideal gas: $U = \frac{3}{2}nRT$.
- **Thermodynamic Processes**:
  - **Isothermal** ($\Delta T = 0$): $\Delta U = 0 \implies Q = W = nRT \ln(V_f/V_i)$.
  - **Adiabatic** ($Q = 0$): $\Delta U = -W \implies pV^\gamma = \text{constant}$.
  - **Isobaric** ($\Delta p = 0$): $W = p\Delta V$.
  - **Isochoric** ($\Delta V = 0$): $W = 0 \implies \Delta U = Q$.

#### First & Second Laws of Thermodynamics
- **First Law**: $\Delta U = Q - W$ (Sign convention: $Q$ positive when heat enters system; $W$ positive when system does work on surroundings).
- **Second Law & Carnot Efficiency**: Heat cannot spontaneously flow from cold to hot. Maximum theoretical efficiency between absolute temperatures $T_H$ and $T_C$ (in Kelvin!):
$$ \eta_{max} = 1 - \frac{T_C}{T_H} $$
    `,
    keyBoxMd: md`
**CEnT-S Exam Trap**: Temperatures in the Carnot efficiency formula **must** be absolute Kelvin ($K = ^\circ C + 273.15$). Plugging in Celsius temperatures yields catastrophically wrong answers!
    `,
    notesMd: md`
CISIA loves cyclic $p-V$ diagrams. The net work done per cycle equals the **area enclosed** by the cycle loop in the $p-V$ plane. Clockwise cycles do positive work; counterclockwise cycles absorb net work.
    `,
  },
  {
    page: 70,
    slug: 'cents-slide-70-electrostatics-dc-circuits-and-optics',
    unitSlug: 'physics',
    lessonSlug: 'thermodynamics-dc-circuits-and-waves',
    title: 'Electrostatics, DC Circuits, Lorentz Force & Wave Optics',
    subtitle: 'Coulomb\'s law, electric potential, Ohm\'s law, Joule heating, magnetic force, wave speed relation, and Snell\'s law of refraction.',
    bodyMd: md`
#### Electrostatics & DC Circuits
- **Coulomb's Law**: $F = k \frac{|q_1 q_2|}{r^2}$, with electric field $E = \frac{F}{q_0}$ and potential $V = k \frac{q}{r}$.
- **Ohm's Law & Power**: $V = IR$, Electrical power $P = IV = I^2R = \frac{V^2}{R}$.
- **Resistors**: Series ($R_{eq} = R_1 + R_2$), Parallel ($\frac{1}{R_{eq}} = \frac{1}{R_1} + \frac{1}{R_2}$).
- **Magnetic Lorentz Force**: $\vec{F} = q(\vec{E} + \vec{v} \times \vec{B})$. Magnitude for perpendicular charge: $F = qvB\sin\theta$.

#### Waves & Geometrical Optics
- **Wave Equation**: $v = \lambda f = \frac{\lambda}{T}$. Angular frequency $\omega = 2\pi f$, wave number $k = \frac{2\pi}{\lambda}$.
- **Snell's Law of Refraction**:
$$ n_1 \sin\theta_1 = n_2 \sin\theta_2 $$
  where refractive index $n = \frac{c}{v}$. Total internal reflection occurs when $\theta_1 > \theta_c$ (where $\sin\theta_c = \frac{n_2}{n_1}$).
    `,
    keyBoxMd: md`
**CEnT-S Exam Trap**: When light passes from a rarer medium ($n_1$ low) to a denser medium ($n_2$ high), its speed $v$ and wavelength $\lambda$ **decrease**, but its frequency $f$ **remains constant**!
    `,
    notesMd: md`
In resistor combination circuits, remember that equivalent resistance in parallel is always **smaller** than the smallest individual resistor in the branch. Use product-over-sum for two parallel resistors: $R_{eq} = \frac{R_1 R_2}{R_1 + R_2}$.
    `,
  }
];
