import { md, type Unit } from '../../../types';

export const physicsUnit: Unit = {
  slug: 'physics',
  title: 'Physics',
  summary: 'Five high-yield questions in 10 minutes covering SI units and vectors, kinematics, Newtonian dynamics and energy, fluids and thermodynamics, and DC circuits, waves and optics.',
  lessons: [
    {
      slug: 'physical-quantities-vectors-and-kinematics',
      title: 'SI units, 3D vectors and point-particle kinematics',
      summary: 'Master base SI units, dimensional analysis, vector components in Cartesian coordinates, and constant-acceleration equations.',
      minutes: 18,
      objectives: [
        'Convert derived quantities into base SI units and check dimensional consistency.',
        'Add and subtract 3D vectors by component and compute scalar products.',
        'Apply one-dimensional kinematic equations without time when useful.'
      ],
      teachMd: md`
### Understand base SI units

Physics equations require consistent units. The seven base SI units are the metre ($\mathrm{m}$), kilogram ($\mathrm{kg}$), second ($\mathrm{s}$), ampere ($\mathrm{A}$), kelvin ($\mathrm{K}$), mole ($\mathrm{mol}$), and candela ($\mathrm{cd}$). Every derived unit breaks down into combinations of these base units. For instance, force is measured in newtons ($\mathrm{N}$), where $1\ {\rm N} = 1\ {\rm kg}\cdot{\rm m}/{\rm s}^2$. Work and energy are measured in joules ($\mathrm{J}$), where $1\ {\rm J} = 1\ {\rm N}\cdot{\rm m} = 1\ {\rm kg}\cdot{\rm m}^2/{\rm s}^2$. Power is measured in watts ($\mathrm{W}$), where $1\ {\rm W} = 1\ {\rm J}/{\rm s} = 1\ {\rm kg}\cdot{\rm m}^2/{\rm s}^3$.

When checking a formula on the CEnT-S, perform dimensional analysis before doing arithmetic. If an equation equates a velocity to an acceleration times time, check the units: $[{\rm m}/{\rm s}] = [{\rm m}/{\rm s}^2]\cdot[{\rm s}] = [{\rm m}/{\rm s}]$, which matches. If the dimensions do not match, the formula is definitively wrong.

| Quantity | Derived Unit | Base SI Combination |
| :--- | :--- | :--- |
| Force | Newton ($\text{N}$) | $\text{kg}\cdot\text{m}/\text{s}^2$ |
| Energy | Joule ($\text{J}$) | $\text{kg}\cdot\text{m}^2/\text{s}^2$ |
| Power | Watt ($\text{W}$) | $\text{kg}\cdot\text{m}^2/\text{s}^3$ |
| Pressure | Pascal ($\text{Pa}$) | $\text{kg}/(\text{m}\cdot\text{s}^2)$ |

### Add vectors in 3D cartesian components

A vector has magnitude and direction. In three-dimensional Cartesian coordinates, a vector $\vec{A}$ is written as $A_x\hat{i} + A_y\hat{j} + A_z\hat{k}$ or as an ordered triplet $(A_x, A_y, A_z)$. To add two vectors, add their corresponding components: $\vec{A} + \vec{B} = (A_x + B_x)\hat{i} + (A_y + B_y)\hat{j} + (A_z + B_z)\hat{k}$. The magnitude of a vector is given by $|\vec{A}| = \sqrt{A_x^2 + A_y^2 + A_z^2}$.

The scalar product (dot product) of two vectors is defined as $\vec{A}\cdot\vec{B} = A_x B_x + A_y B_y + A_z B_z = |\vec{A}||\vec{B}|\cos\theta$, where $\theta$ is the angle between them. If the dot product is zero, the vectors are perpendicular. If the dot product equals the product of their magnitudes, they point in the exact same direction.

### Point-particle kinematics in one dimension

Kinematics describes motion without examining its causes. For motion along a straight line with constant acceleration $a$, the fundamental equations are:
1. $v(t) = v_0 + a t$
2. $x(t) = x_0 + v_0 t + \frac{1}{2} a t^2$
3. $v^2 = v_0^2 + 2 a (x - x_0)$

When time is not given and not requested, use the third equation directly: $v^2 - v_0^2 = 2 a \Delta x$. For free fall near the Earth surface, set $a = -g \approx -9.8\ {\rm m}/{\rm s}^2$ taking upward as positive. At the peak of vertical projectile motion, the instantaneous velocity is zero, which gives $0 = v_0 - g t_{\rm peak}$ and therefore $t_{\rm peak} = v_0/g$.
      `,
      examples: [
        {
          id: 'example-si-dims',
          title: 'Dimensional analysis of pressure gradient',
          problemMd: md`A pressure change $\Delta P$ over a distance $L$ has units of $\text{Pa}/\text{m}$. Express this ratio in base SI units.`,
          steps: [
            md`Pressure is force per unit area, so $[\Delta P] = [\text{N}]/[\text{m}^2] = (\text{kg}\cdot\text{m}/\text{s}^2)/\text{m}^2 = \text{kg}/(\text{m}\cdot\text{s}^2)$.`,
            md`Dividing by distance $L$ with unit $\text{m}$ gives $[\Delta P / L] = \text{kg}/(\text{m}^2\cdot\text{s}^2)$.`
          ],
          answerMd: md`The base SI unit combination is $\text{kg}/(\text{m}^2\cdot\text{s}^2)$. Skipping step-by-step substitution of force units is the most frequent source of error.`
        },
        {
          id: 'example-kinematics-speed',
          title: 'Stopping distance under constant braking',
          problemMd: 'A car traveling at $20\ {\rm m}/{\rm s}$ decelerates uniformly at $4\ {\rm m}/{\rm s}^2$ to a complete stop. Find the braking distance.',
          steps: [
            md`Identify knowns: initial velocity $v_0 = 20$, final velocity $v = 0$, acceleration $a = -4$.`,
            md`Apply $v^2 = v_0^2 + 2 a \Delta x$: $0 = 20^2 + 2(-4)\Delta x$.`,
            md`Solve for $\Delta x$: $8\Delta x = 400$, giving $\Delta x = 50\ {\rm m}$.`
          ],
          answerMd: 'The braking distance is $50\ {\rm m}$. Forgetting the negative sign on acceleration leads to a negative distance or wrong sign.'
        }
      ],
      traps: [
        {
          title: 'Confusing base units with derived units',
          md: 'When a question asks for base SI units, never leave newtons or joules in the final answer; substitute their definition in terms of kg, m, and s.'
        },
        {
          title: 'Ignoring sign conventions in kinematics',
          md: 'Always establish an explicit coordinate axis. If upward is positive, gravity must be entered as $-g$, not $+g$, throughout your equations.'
        }
      ],
      check: [
        {
          id: 'check-units-power',
          title: 'Base units of power',
          topic: 'Physics',
          stemMd: 'Which of the following represents the correct base SI unit combination for mechanical power?',
          options: [
            { id: 'A', text: md`$\text{kg}\cdot\text{m}/\text{s}^2$`, note: 'This represents force in newtons.' },
            { id: 'B', text: md`$\text{kg}\cdot\text{m}^2/\text{s}^3$`, note: '' },
            { id: 'C', text: md`$\text{kg}\cdot\text{m}^2/\text{s}^2$`, note: 'This represents energy in joules.' },
            { id: 'D', text: md`$\text{kg}/(\text{m}\cdot\text{s}^2)$`, note: 'This represents pressure in pascals.' },
            { id: 'E', text: md`$\text{kg}\cdot\text{m}/\text{s}^3$`, note: 'This lacks the correct spatial dimension squared.' }
          ],
          answer: 'B',
          workingMd: md`Power is work per unit time: $P = W/t$. Energy has units $\text{kg}\cdot\text{m}^2/\text{s}^2$, so dividing by time gives $\text{kg}\cdot\text{m}^2/\text{s}^3$.`,
          lesson: md`Power is energy per unit time, yielding $\text{kg}\cdot\text{m}^2/\text{s}^3$.`
        },
        {
          id: 'check-vector-dot',
          title: 'Scalar product of orthogonal vectors',
          topic: 'Physics',
          stemMd: md`Given vectors $\vec{A} = 3\hat{i} + 4\hat{j}$ and $\vec{B} = 4\hat{i} - 3\hat{j}$, what is their scalar product $\vec{A}\cdot\vec{B}$?`,
          options: [
            { id: 'A', text: '$25$', note: 'This is the product of their individual magnitudes squared.' },
            { id: 'B', text: '$24$', note: 'This results from adding cross terms incorrectly.' },
            { id: 'C', text: '$0$', note: '' },
            { id: 'D', text: '$-7$', note: 'This subtracts components instead of multiplying.' },
            { id: 'E', text: '$12$', note: 'This multiplies only the x-components.' }
          ],
          answer: 'C',
          workingMd: md`Calculate component products: $(3)(4) + (4)(-3) = 12 - 12 = 0$. Since the dot product is zero, the vectors are orthogonal.`,
          lesson: 'Orthogonal vectors have a scalar product equal to zero.'
        },
        {
          id: 'check-free-fall',
          title: 'Maximum height of a projectile',
          topic: 'Physics',
          stemMd: md`A ball is thrown straight upward with an initial speed of $10\ {\rm m}/{\rm s}$. Taking $g = 10\ {\rm m}/{\rm s}^2$, what is its maximum height above the release point?`,
          options: [
            { id: 'A', text: '$10\ {\rm m}$', note: 'This confuses velocity with height.' },
            { id: 'B', text: '$2.5\ {\rm m}$', note: 'This divides by four instead of two.' },
            { id: 'C', text: '$20\ {\rm m}$', note: 'This multiplies by two incorrectly.' },
            { id: 'D', text: '$5\ {\rm m}$', note: '' },
            { id: 'E', text: '$1\ {\rm m}$', note: 'This assumes unit acceleration.' }
          ],
          answer: 'D',
          workingMd: md`Use $v^2 = v_0^2 - 2 g h$. At maximum height $v = 0$, so $0 = 10^2 - 2(10)h \implies 20h = 100 \implies h = 5\ {\rm m}$.`,
          lesson: md`Maximum height occurs when final velocity is zero: $h = v_0^2/(2g)$.`
        }
      ],
      takeaways: [
        'Derived units break down into base SI units through fundamental physical definitions.',
        'Vector addition is performed component-by-component in Cartesian coordinates.',
        md`The scalar product $\vec{A}\cdot\vec{B}$ vanishes for perpendicular vectors.`,
        md`Kinematic problems without time are solved efficiently using $v^2 - v_0^2 = 2 a \Delta x$.`
      ],
      flashcards: [
        {
          front: md`What are the base SI units for force ($\text{N}$)?`,
          back: md`$\text{kg}\cdot\text{m}/\text{s}^2$`
        },
        {
          front: md`How is the scalar product $\vec{A}\cdot\vec{B}$ computed in components?`,
          back: md`$A_x B_x + A_y B_y + A_z B_z$`
        },
        {
          front: md`Which kinematic equation relates velocity and position without time $t$?`,
          back: md`$v^2 = v_0^2 + 2 a \Delta x$`
        },
        {
          front: md`What is the base SI unit combination for energy ($\text{J}$)?`,
          back: md`$\text{kg}\cdot\text{m}^2/\text{s}^2$`
        },
        {
          front: md`What is the instantaneous velocity at the peak of a vertical throw?`,
          back: md`$0\ {\rm m}/\text{s}$`
        }
      ],
      practice: { examKey: 'cent-s', domain: 'cents-physics', skill: 'cents-phys-kinematics' },
      review: { aiAssisted: true, independentCheckOn: '2026-12-01', expertReview: null }
    },
    {
      slug: 'dynamics-work-energy-and-fluids',
      title: 'Newtonian dynamics, mechanical energy and fluid laws',
      summary: 'Apply Newton\'s laws of motion, conservation of mechanical energy, work-energy theorem, hydrostatic pressure, and Archimedes\' principle.',
      minutes: 18,
      objectives: [
        'Apply Newton\'s second law to blocks on inclined planes and connected systems.',
        'Calculate work done by constant forces and use conservation of mechanical energy.',
        'Determine hydrostatic pressure and buoyant force using fluid density.'
      ],
      teachMd: md`
### Newton's laws and friction

Newton's first law states that an object remains at rest or in uniform motion unless acted upon by a net external force. Newton's second law quantifies this: $\sum \vec{F} = m \vec{a}$. On an inclined plane making an angle $\theta$ with the horizontal, resolve the gravitational force $mg$ into components parallel and perpendicular to the incline: the parallel component is $mg\sin\theta$ down the slope, and the perpendicular component is $mg\cos\theta$ pressing into the surface.

Kinetic friction opposes sliding motion with magnitude $f_k = \mu_k N$, where $N$ is the normal force. On a flat horizontal surface with no vertical acceleration, $N = mg$, so $f_k = \mu_k mg$. On an inclined plane, the normal force balances the perpendicular component of gravity, so $N = mg\cos\theta$, yielding $f_k = \mu_k mg\cos\theta$.

| Surface Condition | Normal Force ($N$) | Friction Force ($f$) |
| :--- | :--- | :--- |
| Flat horizontal plane | $mg$ | $\mu mg$ |
| Incline at angle $\theta$ | $mg\cos\theta$ | $\mu mg\cos\theta$ |
| Vertical wall (horizontal push $F$) | $F$ | $\mu F$ |

### Work, kinetic energy and conservation

Work is defined as $W = F s \cos\theta$, where $\theta$ is the angle between the force and displacement vectors. The work-energy theorem states that the net work done on an object equals its change in kinetic energy: $W_{\text{net}} = \Delta K = \frac{1}{2} m v^2 - \frac{1}{2} m v_0^2$.

Mechanical energy is the sum of kinetic energy $K = \frac{1}{2} mv^2$ and potential energy $U$. For gravity near Earth, gravitational potential energy is $U_g = mgh$. When only conservative forces do work, total mechanical energy is conserved: $K_i + U_{gi} = K_f + U_{gf}$. This principle allows rapid calculation of speeds without solving differential equations of motion.

### Hydrostatics and buoyancy

Fluid statics centers on pressure and buoyancy. Pressure is force per unit area: $P = F/A$, measured in pascals ($1\ \mathrm{Pa} = 1\ \mathrm{N}/\mathrm{m}^2$). Absolute hydrostatic pressure at depth $h$ below the surface of an incompressible fluid of density $\rho$ is $P = P_0 + \rho g h$, where $P_0$ is atmospheric pressure.

Archimedes' principle states that any object wholly or partially immersed in a fluid is buoyed up by a force equal to the weight of the fluid displaced by the object: $F_b = \rho_{\text{fluid}} V_{\text{submerged}} g$. If an object floats freely, its weight $mg$ equals the buoyant force $F_b$, which gives $\rho_{\text{object}} V_{\text{total}} = \rho_{\text{fluid}} V_{\text{submerged}}$, establishing the fraction of volume submerged.
      `,
      examples: [
        {
          id: 'example-incline-accel',
          title: 'Acceleration down a friction-free incline',
          problemMd: md`A block slides down a frictionless plane inclined at $30^\circ$ to the horizontal. Using $g = 10\ {\rm m}/{\rm s}^2$, find its acceleration.`,
          steps: [
            md`The net force down the incline is $F_{\text{net}} = mg\sin\theta$.`,
            md`Apply Newton's second law $ma = mg\sin(30^\circ)$, so acceleration is $a = g\sin(30^\circ)$.`,
            md`Since $\sin(30^\circ) = 0.5$, $a = (10)(0.5) = 5\ {\rm m}/\text{s}^2$.`
          ],
          answerMd: md`The acceleration is $5\ {\rm m}/\text{s}^2$, independent of the block's mass. Forgetting to multiply by $\sin\theta$ is a common pitfall.`
        },
        {
          id: 'example-buoyancy-fraction',
          title: 'Submerged fraction of an ice block',
          problemMd: md`An ice block of density $0.90\ {\rm g}/\text{cm}^3$ floats in seawater of density $1.02\ {\rm g}/\text{cm}^3$. What fraction of its volume is submerged?`,
          steps: [
            md`Equate weight to buoyant force: $\rho_{\text{ice}} V_{\text{total}} g = \rho_{\text{water}} V_{\text{sub}} g$.`,
            md`Rearrange to find the submerged ratio: $V_{\text{sub}}/V_{\text{total}} = \rho_{\text{ice}}/\rho_{\text{water}} = 0.90 / 1.02$.`,
            md`Simplify the fraction: $90/102 = 45/51 \approx 0.882$.`
          ],
          answerMd: md`About $88\%$ of the ice block is submerged. Using densities in $\text{kg}/\text{m}^3$ yields the exact same ratio.`
        }
      ],
      traps: [
        {
          title: 'Confusing sine and cosine on inclined planes',
          md: md`Gravity pulls straight down. The component pulling down the incline uses $\sin\theta$, while the component pressing against the surface uses $\cos\theta$.`
        },
        {
          title: 'Using total volume instead of submerged volume in buoyancy',
          md: 'The buoyant force depends strictly on the volume of fluid displaced, which equals the submerged volume, not necessarily the total volume of the object.'
        }
      ],
      check: [
        {
          id: 'check-friction-block',
          title: 'Sliding block on a horizontal floor',
          topic: 'Physics',
          stemMd: md`A $2\ {\rm kg}$ block is pulled across a floor with a horizontal force of $12\ {\rm N}$. If the kinetic friction coefficient is $0.4$ and $g = 10\ {\rm m}/{\rm s}^2$, what is the acceleration of the block?`,
          options: [
            { id: 'A', text: md`$1\ {\rm m}/\text{s}^2$`, note: 'This underestimates the net force.' },
            { id: 'B', text: md`$2\ {\rm m}/\text{s}^2$`, note: '' },
            { id: 'C', text: md`$6\ {\rm m}/\text{s}^2$`, note: 'This ignores friction entirely.' },
            { id: 'D', text: md`$4\ {\rm m}/\text{s}^2$`, note: 'This uses half the friction force.' },
            { id: 'E', text: md`$0\ {\rm m}/\text{s}^2$`, note: 'This assumes the pull equals friction.' }
          ],
          answer: 'B',
          workingMd: md`Normal force $N = mg = (2)(10) = 20\ {\rm N}$. Friction $f_k = \mu N = (0.4)(20) = 8\ {\rm N}$. Net force $12 - 8 = 4\ {\rm N}$. Acceleration $a = 4/2 = 2\ {\rm m}/\text{s}^2$.`,
          lesson: md`Net force equals applied force minus kinetic friction: $F_{\text{net}} = F - \mu mg$.`
        },
        {
          id: 'check-conservation-energy',
          title: 'Free fall speed from height',
          topic: 'Physics',
          stemMd: md`An object is dropped from rest at a height of $5\ {\rm m}$. Using $g = 10\ {\rm m}/{\rm s}^2$ and ignoring air resistance, what is its speed just before hitting the ground?`,
          options: [
            { id: 'A', text: md`$5\ {\rm m}/\text{s}$`, note: 'This confuses height with speed.' },
            { id: 'B', text: md`$50\ {\rm m}/\text{s}$`, note: 'This squares the height incorrectly.' },
            { id: 'C', text: md`$10\ {\rm m}/\text{s}$`, note: '' },
            { id: 'D', text: md`$20\ {\rm m}/\text{s}$`, note: 'This doubles the velocity calculation.' },
            { id: 'E', text: md`$100\ {\rm m}/\text{s}$`, note: 'This multiplies gravity by height without square root.' }
          ],
          answer: 'C',
          workingMd: md`By conservation of mechanical energy: $mgh = \frac{1}{2}mv^2 \implies v = \sqrt{2gh} = \sqrt{2(10)(5)} = \sqrt{100} = 10\ {\rm m}/\text{s}$.`,
          lesson: md`Conservation of energy gives $v = \sqrt{2gh}$ for objects dropped from rest.`
        },
        {
          id: 'check-hydrostatic-pressure',
          title: 'Pressure at lake depth',
          topic: 'Physics',
          stemMd: md`What is the gauge pressure (pressure due to water alone) at a depth of $10\ {\rm m}$ in fresh water of density $1000\ {\rm kg}/\text{m}^3$ with $g = 10\ {\rm m}/{\rm s}^2$?`,
          options: [
            { id: 'A', text: '$100\ {\rm Pa}$', note: 'This underestimates the pressure gradient.' },
            { id: 'B', text: '$1000\ {\rm Pa}$', note: 'This omits depth and gravity factors.' },
            { id: 'C', text: '$10\ {\rm kPa}$', note: 'This misses a factor of ten.' },
            { id: 'D', text: '$100\ {\rm kPa}$', note: '' },
            { id: 'E', text: '$101.3\ {\rm kPa}$', note: 'This includes atmospheric pressure when gauge pressure was requested.' }
          ],
          answer: 'D',
          workingMd: md`Gauge pressure is $P_{\text{gauge}} = \rho g h = (1000)(10)(10) = 100,000\ {\rm Pa} = 100\ {\rm kPa}$.`,
          lesson: md`Hydrostatic gauge pressure is given by $\rho g h$.`
        }
      ],
      takeaways: [
        md`Newton's second law relates net force to mass and acceleration: $\sum F = ma$.`,
        md`On an inclined plane, gravity resolves into $mg\sin\theta$ parallel and $mg\cos\theta$ perpendicular.`,
        'Conservation of mechanical energy equates initial potential energy to final kinetic energy.',
        'Archimedes\' principle equates buoyant force to the weight of displaced fluid.'
      ],
      flashcards: [
        {
          front: md`What is the formula for kinetic friction magnitude?`,
          back: md`$f_k = \mu_k N$`
        },
        {
          front: md`How does gravitational potential energy scale with height?`,
          back: md`$U_g = mgh$`
        },
        {
          front: md`What is the expression for hydrostatic pressure at depth $h$?`,
          back: md`$P = P_0 + \rho gh$`
        },
        {
          front: md`What does Archimedes' principle state for buoyant force?`,
          back: md`$F_b = \rho_{\text{fluid}} V_{\text{sub}} g$`
        },
        {
          front: md`What is the work-energy theorem statement?`,
          back: md`$W_{\text{net}} = \Delta K$`
        }
      ],
      practice: { examKey: 'cent-s', domain: 'cents-physics', skill: 'cents-phys-dynamics-energy' },
      review: { aiAssisted: true, independentCheckOn: '2026-12-01', expertReview: null }
    },
    {
      slug: 'thermodynamics-dc-circuits-and-waves',
      title: 'Ideal-gas thermodynamics, DC circuits, optics and waves',
      summary: 'Analyze ideal gas states, resistor networks with Ohm\'s law, electrical power, wave properties, and geometric optics refraction.',
      minutes: 18,
      objectives: [
        'Apply the ideal gas law to relate pressure, volume, temperature, and moles.',
        'Calculate equivalent resistance for series and parallel resistor combinations.',
        'Use Snell\'s law of refraction to find angles across optical boundaries.'
      ],
      teachMd: md`
### Ideal gas laws and thermodynamics

An ideal gas consists of point particles with elastic collisions and no intermolecular forces. The equation of state is $PV = nRT$, where $P$ is absolute pressure, $V$ is volume, $n$ is number of moles, $R$ is the universal gas constant, and $T$ is absolute temperature in kelvins ($T(\text{K}) = T(^\circ\text{C}) + 273.15$). For a fixed mass of gas undergoing state changes, combine variables into $P_1V_1/T_1 = P_2V_2/T_2$.

The first law of thermodynamics is the principle of conservation of energy applied to thermodynamic systems: $\Delta U = Q - W$, where $\Delta U$ is the change in internal energy, $Q$ is heat added to the system, and $W$ is work done *by* the system on its surroundings. For an ideal monatomic gas, internal energy depends solely on temperature: $U = \frac{3}{2} nRT$.

| Thermodynamic Process | Constant Variable | Key Feature |
| :--- | :--- | :--- |
| Isothermal | Temperature ($T$) | $\Delta U = 0$, so $Q = W$ |
| Isobaric | Pressure ($P$) | $W = P \Delta V$ |
| Isochoric (Isovolumetric) | Volume ($V$) | $W = 0$, so $\Delta U = Q$ |
| Adiabatic | Heat ($Q = 0$) | $\Delta U = -W$ |

### DC circuits, Ohm's law and power

Electric current $I$ is charge flow per unit time, measured in amperes ($1\ {\rm A} = 1\ {\rm C}/\text{s}$). Ohm's law states that $V = IR$ for ohmic resistors. For resistors connected in series, the equivalent resistance is the sum: $R_{\text{eq}} = R_1 + R_2 + \dots$. For resistors in parallel, the reciprocal of the equivalent resistance is the sum of reciprocals: $1/R_{\text{eq}} = 1/R_1 + 1/R_2 + \dots$.

Electrical power dissipated by a resistor is given by $P = VI$. Substituting Ohm's law yields alternative expressions: $P = I^2R$ and $P = V^2/R$. Energy consumed over a time interval $\Delta t$ is $E = P \Delta t$.

### Waves and geometric optics

A wave transports energy without transporting matter. The wave relation connecting speed $v$, frequency $f$, and wavelength $\lambda$ is $v = f\lambda$. For light and electromagnetic waves in vacuum, speed is $c \approx 3 \times 10^8\ {\rm m}/\text{s}$.

Geometric optics treats light as rays. Reflection obeys the law that the angle of incidence equals the angle of reflection, both measured relative to the surface normal. Refraction across an interface between two media of refractive indices $n_1$ and $n_2$ is governed by Snell's law: $n_1\sin\theta_1 = n_2\sin\theta_2$. When light enters a medium with a higher refractive index ($n_2 > n_1$), the ray bends towards the normal.
      `,
      examples: [
        {
          id: 'example-gas-state',
          title: 'Ideal gas state compression',
          problemMd: 'A fixed mass of ideal gas at $300\ {\rm K}$ occupies $2\ {\rm L}$ at $1\ {\rm atm}$. If it is compressed to $1\ {\rm L}$ and its temperature rises to $600\ {\rm K}$, find the new pressure.',
          steps: [
            md`Use the combined gas law: $\frac{P_1 V_1}{T_1} = \frac{P_2 V_2}{T_2}$.`,
            md`Substitute known values: $\frac{(1)(2)}{300} = \frac{P_2(1)}{600}$.`,
            md`Solve for $P_2$: $P_2 = \frac{2 \times 600}{300 \times 1} = 4\ {\rm atm}$.`
          ],
          answerMd: 'The new pressure is $4\ {\rm atm}$. Forgetting to use absolute temperatures in kelvins is the most common pitfall.'
        },
        {
          id: 'example-parallel-resistors',
          title: 'Equivalent resistance of two branches',
          problemMd: 'Find the equivalent resistance of a $3\ \Omega$ resistor and a $6\ \Omega$ resistor connected in parallel.',
          steps: [
            md`Apply the parallel formula: $\frac{1}{R_{\text{eq}}} = \frac{1}{R_1} + \frac{1}{R_2} = \frac{1}{3} + \frac{1}{6}$.`,
            md`Find a common denominator: $\frac{1}{3} = \frac{2}{6}$, so $\frac{1}{R_{\text{eq}}} = \frac{2}{6} + \frac{1}{6} = \frac{3}{6} = \frac{1}{2}$.`,
            md`Invert to obtain $R_{\text{eq}} = 2\ \Omega$.`
          ],
          answerMd: 'The equivalent resistance is $2\ \Omega$. The equivalent resistance of parallel resistors is always smaller than the smallest individual branch.'
        }
      ],
      traps: [
        {
          title: 'Using Celsius instead of Kelvin in gas laws',
          md: 'Temperatures in $PV = nRT$ and gas law ratios must always be absolute temperatures measured in kelvins. Using Celsius yields completely incorrect pressure and volume ratios.'
        },
        {
          title: 'Confusing series and parallel resistor formulas',
          md: 'Series resistors add directly ($R_1 + R_2$), whereas parallel resistors add reciprocally ($1/R_1 + 1/R_2$). Mixing them up invalidates circuit analysis.'
        }
      ],
      check: [
        {
          id: 'check-gas-isobaric',
          title: 'Isobaric expansion of an ideal gas',
          topic: 'Physics',
          stemMd: md`An ideal gas at $27\ ^\circ\text{C}$ occupies $4\ {\rm L}$. If it is heated at constant pressure until its volume doubles to $8\ {\rm L}$, what is its new temperature in Celsius?`,
          options: [
            { id: 'A', text: md`$54\ ^\circ\text{C}$`, note: 'This doubles the Celsius temperature instead of Kelvin.' },
            { id: 'B', text: md`$327\ ^\circ\text{C}$`, note: '' },
            { id: 'C', text: md`$600\ ^\circ\text{C}$`, note: 'This forgets to convert back from Kelvin to Celsius.' },
            { id: 'D', text: md`$27\ ^\circ\text{C}$`, note: 'This assumes temperature remains constant.' },
            { id: 'E', text: md`$300\ ^\circ\text{C}$`, note: 'This mistakes the initial Kelvin temperature for the final Celsius value.' }
          ],
          answer: 'B',
          workingMd: md`Convert initial temperature to Kelvin: $T_1 = 27 + 273 = 300\ {\rm K}$. Since pressure is constant, $V_1/T_1 = V_2/T_2 \implies 4/300 = 8/T_2 \implies T_2 = 600\ {\rm K}$. Convert back to Celsius: $600 - 273 = 327\ ^\circ\text{C}$.`,
          lesson: 'Gas laws require Kelvin temperatures: doubling volume at constant pressure doubles the absolute temperature.'
        },
        {
          id: 'check-circuit-power',
          title: 'Power dissipation in a resistor',
          topic: 'Physics',
          stemMd: md`A $12\ {\rm V}$ battery is connected across a $4\ \Omega$ resistor. What is the thermal power dissipated by the resistor?`,
          options: [
            { id: 'A', text: '$3\ {\rm W}$', note: 'This divides voltage by resistance instead of multiplying.' },
            { id: 'B', text: '$12\ {\rm W}$', note: 'This multiplies voltage by resistance incorrectly.' },
            { id: 'C', text: '$36\ {\rm W}$', note: '' },
            { id: 'D', text: '$48\ {\rm W}$', note: 'This multiplies voltage by resistance squared.' },
            { id: 'E', text: '$144\ {\rm W}$', note: 'This squares the voltage but forgets to divide by resistance.' }
          ],
          answer: 'C',
          workingMd: md`Use $P = V^2/R = 12^2 / 4 = 144 / 4 = 36\ {\rm W}$. Alternatively, current $I = 12/4 = 3\ {\rm A}$, giving $P = I^2R = (3^2)(4) = 36\ {\rm W}$.`,
          lesson: md`Electrical power can be computed as $V^2/R$ or $I^2R$, yielding $36\ {\rm W}$.`
        },
        {
          id: 'check-snells-law',
          title: 'Snell\'s law refraction angle',
          topic: 'Physics',
          stemMd: md`A light ray in air ($n_1 = 1$) strikes a transparent medium at an angle of incidence where $\sin\theta_1 = 0.8$. If the refracted angle has $\sin\theta_2 = 0.5$, what is the refractive index $n_2$ of the medium?`,
          options: [
            { id: 'A', text: '$0.4$', note: 'This multiplies the sines instead of dividing.' },
            { id: 'B', text: '$1.25$', note: 'This uses $0.5 / 0.4$ or misestimates the ratio of $0.8$ to $0.5$.' },
            { id: 'C', text: '$1.6$', note: '' },
            { id: 'D', text: '$0.625$', note: 'This inverts the numerator and denominator ($0.5 / 0.8$).' },
            { id: 'E', text: '$2.0$', note: 'This assumes incorrect angle scaling.' }
          ],
          answer: 'C',
          workingMd: md`Apply Snell's law $n_1\sin\theta_1 = n_2\sin\theta_2$: $(1)(0.8) = n_2(0.5) \implies n_2 = \frac{0.8}{0.5} = \frac{8}{5} = 1.6$.`,
          lesson: md`Snell's law gives $n_2 = n_1\sin\theta_1 / \sin\theta_2 = 1(0.8)/0.5 = 1.6$.`
        }
      ],
      takeaways: [
        md`The ideal gas law relates pressure, volume, and absolute temperature in kelvins: $PV = nRT$.`,
        'Series resistors add directly, while parallel resistors add reciprocally.',
        md`Electrical power is expressed as $P = VI = I^2R = V^2/R$.`,
        md`Snell's law $n_1\sin\theta_1 = n_2\sin\theta_2$ governs refraction across optical interfaces.`
      ],
      flashcards: [
        {
          front: md`What is the ideal gas law equation of state?`,
          back: md`$PV = nRT$`
        },
        {
          front: md`How do equivalent resistances combine in parallel?`,
          back: md`$1/R_{\text{eq}} = 1/R_1 + 1/R_2$`
        },
        {
          front: md`What are the three common formulas for electrical power?`,
          back: md`$VI$, $I^2R$, and $V^2/R$`
        },
        {
          front: md`What formula connects wave speed, frequency, and wavelength?`,
          back: md`$v = f\lambda$`
        },
        {
          front: md`State Snell's law of refraction.`,
          back: md`$n_1\sin\theta_1 = n_2\sin\theta_2$`
        }
      ],
      practice: { examKey: 'cent-s', domain: 'cents-physics', skill: 'cents-phys-electromagnetism-waves' },
      review: { aiAssisted: true, independentCheckOn: '2026-12-01', expertReview: null }
    }
  ]
};
