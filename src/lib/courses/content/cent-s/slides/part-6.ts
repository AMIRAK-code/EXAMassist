import { md, type CourseSlide } from '../../../types';

export const slidesPart6: CourseSlide[] = [
  {
    page: 51,
    slug: 'cents-slide-51-phase-transitions-gas-laws',
    unitSlug: 'chemistry',
    lessonSlug: 'matter-gas-laws-atoms-and-periodic-trends',
    title: 'Phase Transitions, Ponderal Laws & Ideal Gas Law',
    subtitle: 'Quantitative treatment of states of matter, classical chemical combination laws, and state equations for ideal gases.',
    bodyMd: md`#### Fundamental Laws of Chemical Combination
    - **Lavoisier's Law**: Conservation of mass in closed chemical systems: $\sum m_{\text{reactants}} = \sum m_{\text{products}}$.
    - **Proust's Law (Definite Proportions)**: A chemical compound always contains exactly the same proportion of elements by mass regardless of origin.
    - **Dalton's Law (Multiple Proportions)**: When two elements form multiple compounds, masses of one element combining with a fixed mass of another are in ratios of small integers.

    #### Ideal Gas Equation & Phase Behaviour
    - **Ideal Gas Law**: $PV = nRT$, where $R = 0.0821 \text{ L}\cdot\text{atm}/(\text{mol}\cdot\text{K})$ or $8.314 \text{ J}/(\text{mol}\cdot\text{K})$.
    - **Combined Gas Law**: $\frac{P_1V_1}{T_1} = \frac{P_2V_2}{T_2}$ (Temperature strictly in Kelvin).
    - **Phase Transitions**: Endothermic ($\Delta H > 0$: melting, vaporization, sublimation) vs Exothermic ($\Delta H < 0$: freezing, condensation, deposition).

    | Gas Law Parameter | Constant Variable | Mathematical Relationship |
    | :--- | :--- | :--- |
    | Boyle's Law | Temperature ($T$) | $P_1V_1 = P_2V_2$ (Inverse) |
    | Charles's Law | Pressure ($P$) | $\frac{V_1}{T_1} = \frac{V_2}{T_2}$ (Direct) |
    | Gay-Lussac's Law | Volume ($V$) | $\frac{P_1}{T_1} = \frac{P_2}{T_2}$ (Direct) |`,
    keyBoxMd: md`Always convert Celsius temperatures to Kelvin ($T(\text{K}) = T(^\circ\text{C}) + 273.15$) before applying any gas law or ideal gas calculation to avoid fatal scaling errors.`,
    notesMd: md`CISIA test items frequently present gas cylinder problems where volume or temperature changes abruptly. In 2 minutes without a calculator, set up proportional fractions: if absolute temperature doubles at constant pressure, volume must double. Check units carefully ($\text{mL}$ to $\text{L}$, $\text{mmHg}$ to $\text{atm}$).`
  },
  {
    page: 52,
    slug: 'cents-slide-52-isotopes-quantum-numbers-configurations',
    unitSlug: 'chemistry',
    lessonSlug: 'matter-gas-laws-atoms-and-periodic-trends',
    title: 'Isotopes, Quantum Numbers & Electron Configurations',
    subtitle: 'Atomic structure, nucleides, wave mechanics quantum numbers, and building-up principles for atomic orbitals.',
    bodyMd: md`#### Atomic Species & Isotopes
    - **Atomic Number ($Z$)**: Number of protons, defining element identity.
    - **Mass Number ($A$)**: Sum of protons and neutrons ($A = Z + N$).
    - **Isotopes**: Atoms of the same element ($Z$ identical) with differing neutron counts ($N$), leading to distinct atomic masses.

    #### Quantum Numbers $(n, l, m_l, m_s)$
    - **Principal ($n \ge 1$)**: Shell size and energy level.
    - **Angular Momentum ($0 \le l \le n-1$)**: Subshell shape ($l = 0, 1, 2, 3 \implies s, p, d, f$).
    - **Magnetic ($-l \le m_l \le +l$)**: Orbital spatial orientation.
    - **Spin ($m_s = \pm \frac{1}{2}$)**: Electron intrinsic angular momentum.

    | Filling Principle | Rule Definition | Consequence |
    | :--- | :--- | :--- |
    | Aufbau Principle | Orbitals fill in order of increasing energy ($n + l$ rule) | Lowest energy electronic state achieved first |
    | Pauli Exclusion Principle | No two electrons in an atom can share identical four quantum numbers | Maximum 2 electrons per orbital with opposite spins |
    | Hund's Rule | Degenerate orbitals maximize unpaired parallel spins | Minimizes electronic repulsion in subshells |`,
    keyBoxMd: md`The maximum electron capacity for any principal energy level $n$ is strictly given by $2n^2$, while any single subshell with angular momentum $l$ holds at most $2(2l + 1)$ electrons.`,
    notesMd: md`CISIA questions often test exceptions to Aufbau filling in transition metals (e.g., Cr and Cu due to half-filled and fully-filled $d$-subshell stability). Verify total electron counts by summing superscript electrons in configuration strings.`
  },
  {
    page: 53,
    slug: 'cents-slide-53-periodic-trends',
    unitSlug: 'chemistry',
    lessonSlug: 'matter-gas-laws-atoms-and-periodic-trends',
    title: 'Periodic Table Trends: Radius, Ionisation & Electronegativity',
    subtitle: 'Periodic law variations across groups and periods driven by effective nuclear charge and shielding effects.',
    bodyMd: md`#### Atomic and Ionic Radii
    - **Across a Period (Left to Right)**: Decreases because nuclear charge ($Z_{\text{eff}}$) increases while shielding remains constant, pulling valence shells inward.
    - **Down a Group (Top to Bottom)**: Increases due to the addition of principal quantum shells ($n$).
    - **Ionic Radius Rule**: Cations are smaller than their parent atoms (loss of shell / reduced repulsion); anions are larger (increased electron-electron repulsion).

    #### Energetic and Electronic Properties
    - **First Ionisation Energy ($IE_1$)**: Energy required to remove one mole of electrons from gaseous atoms. Increases across periods, decreases down groups.
    - **Electronegativity (Pauling Scale)**: Measure of an atom's ability to attract shared bonding electrons. Fluorine is maximum ($4.0$), Francium minimum ($\approx 0.7$).

    | Periodic Property | Trend Across Period (Left $\to$ Right) | Trend Down Group (Top $\to$ Bottom) |
    | :--- | :--- | :--- |
    | Atomic Radius | Decreases | Increases |
    | First Ionisation Energy | Increases | Decreases |
    | Electronegativity | Increases | Decreases |
    | Metallic Character | Decreases | Increases |`,
    keyBoxMd: md`Watch out for anomalies in ionisation energy trends between Group 2 and 13 (e.g., Be to B) and Group 15 and 16 (e.g., N to O) caused by the stability of filled and half-filled subshells.`,
    notesMd: md`To solve comparison questions in 2 minutes, anchor to Fluorine (top right, highest electronegativity) and Francium (bottom left, lowest electronegativity / largest radius). Remember that noble gases generally deviate in electronegativity scales.`
  },
  {
    page: 54,
    slug: 'cents-slide-54-bonding-vsepr-hybridisation',
    unitSlug: 'chemistry',
    lessonSlug: 'chemical-bonding-geometry-and-stoichiometry',
    title: 'Chemical Bonding, VSEPR Shapes & Orbital Hybridisation',
    subtitle: 'Ionic, covalent, and coordinate bonds, molecular geometries, and valence bond hybridisation states.',
    bodyMd: md`#### Types of Chemical Bonding
    - **Ionic Bonding**: Electrostatic attraction between full cations and anions ($\Delta\text{EN} > 1.7$).
    - **Covalent Bonding**: Electron pair sharing between nonmetals ($\Delta\text{EN} < 1.7$). Polar vs nonpolar.
    - **Coordinate (Dative) Covalent**: Both bonding electrons originate from a single donor atom (e.g., $\text{H}_3\text{O}^+$).

    #### VSEPR Theory & Molecular Geometry
    - Valence Shell Electron Pair Repulsion theory minimises spatial repulsion between electron domains.
    - **Linear ($sp$)**: $180^\circ$ ($\text{BeCl}_2$).
    - **Trigonal Planar ($sp^2$)**: $120^\circ$ ($\text{BF}_3$).
    - **Tetrahedral ($sp^3$)**: $109.5^\circ$ ($\text{CH}_4$); Pyramidal ($\text{NH}_3$, $\approx 107^\circ$); Bent ($\text{H}_2\text{O}$, $\approx 104.5^\circ$).

    | Steric Number | Electron Pair Geometry | Ideal Bond Angle | Hybridisation |
    | :--- | :--- | :--- | :--- |
    | 2 | Linear | $180^\circ$ | $sp$ |
    | 3 | Trigonal Planar | $120^\circ$ | $sp^2$ |
    | 4 | Tetrahedral | $109.5^\circ$ | $sp^3$ |
    | 5 | Trigonal Bipyramidal | $90^\circ, 120^\circ$ | $sp^3d$ |`,
    keyBoxMd: md`Lone pairs exert greater repulsive force than bonding pairs, compressing the bond angle between bonded atoms (e.g., water's $104.5^\circ$ angle compared to methane's $109.5^\circ$).`,
    notesMd: md`On the CISIA test, count total steric number (sigma bonds plus lone pairs on the central atom) instantly to determine hybridisation: 2 = $sp$, 3 = $sp^2$, 4 = $sp^3$. Do not count pi bonds in the steric number.`
  },
  {
    page: 55,
    slug: 'cents-slide-55-polarity-intermolecular-forces',
    unitSlug: 'chemistry',
    lessonSlug: 'chemical-bonding-geometry-and-stoichiometry',
    title: 'Molecular Polarity & Intermolecular Forces',
    subtitle: 'Vector addition of bond dipoles and secondary interactions dictating physical boiling and melting points.',
    bodyMd: md`#### Molecular Polarity
    - A molecule is polar if individual bond dipole moments do not cancel out symmetrically in three-dimensional space.
    - **Symmetric nonpolar examples**: $\text{CO}_2$ (linear), $\text{CCl}_4$ (tetrahedral).
    - **Asymmetric polar examples**: $\text{H}_2\text{O}$ (bent), $\text{NH}_3$ (trigonal pyramidal).

    #### Intermolecular Forces (IMF) Hierarchy
    - **Hydrogen Bonding**: Strongest dipole-dipole interaction where $\text{H}$ is covalently bonded to highly electronegative $\text{F}, \text{O}, \text{N}$.
    - **Dipole-Dipole Forces**: Electrostatic attraction between permanent polar molecules.
    - **London Dispersion Forces**: Temporary instantaneous dipoles occurring in all molecules; dominant in large nonpolar species.

    | Force Type | Relative Strength | Key Occurrence Condition |
    | :--- | :--- | :--- |
    | Ion-Dipole | Very Strong | Ionic compounds dissolved in polar solvents |
    | Hydrogen Bonding | Strong | $\text{H}$ bound directly to $\text{F}$, $\text{O}$, or $\text{N}$ |
    | Dipole-Dipole | Moderate | Between polar molecules with net dipole |
    | London Dispersion | Weak (scales with mass) | Present in all molecules; sole force in nonpolar species |`,
    keyBoxMd: md`Boiling point directly correlates with total intermolecular force strength. Compounds capable of hydrogen bonding exhibit anomalously high boiling points relative to molecular weight.`,
    notesMd: md`When comparing boiling points of similar molecular weight hydrides ($\text{HF}, \text{H}_2\text{O}, \text{NH}_3$ vs $\text{H}_2\text{S}, \text{PH}_3$), hydrogen bonding explains why water and hydrogen fluoride boil much higher than heavier congeners.`
  },
  {
    page: 56,
    slug: 'cents-slide-56-stoichiometry-limiting-reagents',
    unitSlug: 'chemistry',
    lessonSlug: 'chemical-bonding-geometry-and-stoichiometry',
    title: 'Moles, Empirical Formulas, Reaction Balancing & Yield',
    subtitle: 'Quantitative stoichiometry, mole calculations, limiting reactants, and percentage yield computations.',
    bodyMd: md`#### Fundamental Stoichiometric Relations
    - **Mole Concept**: One mole contains Avogadro's number of entities ($N_A = 6.022 \times 10^{23} \text{ mol}^{-1}$).
    - **Molar Mass ($M$)**: Mass per mole of substance ($\text{g/mol}$).
    - **Empirical Formula**: Simplest whole-number atomic ratio; **Molecular Formula**: $(\text{Empirical Formula})_n$.

    #### Reaction Balancing & Limiting Reagents
    - Balance equations by conserving atomic species on both sides.
    - **Limiting Reagent ($\text{LR}$)**: The reactant that is completely consumed first, limiting the maximum theoretical product mass.
    - **Percentage Yield**: $\text{Yield (\%)} = \left(\frac{\text{Actual Yield}}{\text{Theoretical Yield}}\right) \times 100\%$.

    | Calculation Step | Procedure / Formula | Purpose |
    | :--- | :--- | :--- |
    | 1. Mass to Moles | $n = \frac{m}{M}$ | Convert experimental grams to reacting moles |
    | 2. Identify LR | Compare $\frac{n_{\text{initial}}}{\ stoichiometric coeff}$ | Find reactant with lowest stoichiometric ratio |
    | 3. Product Mass | $m_{\text{prod}} = n_{\text{LR}} \times \text{Stoich Ratio} \times M_{\text{prod}}$ | Calculate theoretical maximum yield |`,
    keyBoxMd: md`Always balance the chemical equation before performing any mole ratio calculations. Using an unbalanced stoichiometry guarantees a failed calculation on the exam.`,
    notesMd: md`In 2 minutes without a calculator, estimate molar masses using whole atomic weights ($\text{C}=12, \text{O}=16, \text{H}=1, \text{N}=14$). Check if reactant mole ratios match coefficients directly to spot the limiting reagent instantly.`
  },
  {
    page: 57,
    slug: 'cents-slide-57-thermodynamics-equilibrium',
    unitSlug: 'chemistry',
    lessonSlug: 'thermodynamics-kinetics-equilibrium-and-solutions',
    title: 'Enthalpy, Gibbs Free Energy, Kinetics & Equilibrium',
    subtitle: 'Thermochemical spontaneity, reaction rates, activation energy, and Le Chatelier dynamic equilibrium shifts.',
    bodyMd: md`#### Chemical Thermodynamics
    - **Enthalpy ($\Delta H$)**: Heat absorbed ($\Delta H > 0$, endothermic) or released ($\Delta H < 0$, exothermic) at constant pressure.
    - **Gibbs Free Energy ($\Delta G$)**: Criterion for spontaneity at constant $T$ and $P$:
      $\Delta G = \Delta H - T\Delta S$
      - Spontaneous if $\Delta G < 0$; Nonspontaneous if $\Delta G > 0$; Equilibrium if $\Delta G = 0$.

    #### Kinetics and Equilibrium
    - **Activation Energy ($E_a$)**: Energy barrier lowered exclusively by catalysts without altering equilibrium position.
    - **Equilibrium Constant ($K_{eq}$)**: For $aA + bB \rightleftharpoons cC + dD$:
      $K_{eq} = \frac{[C]^c[D]^d}{[A]^a[B]^b}$

    | Stress Applied to Equilibrium | Direction of Shift | Reason |
    | :--- | :--- | :--- |
    | Increase Reactant Concentration | Toward Products | Consumes excess added species |
    | Increase Temperature (Endothermic) | Toward Products | Absorbs added thermal energy heat |
    | Increase Pressure (Decrease Volume) | Toward Fewer Moles of Gas | Relieves applied pressure constraint |`,
    keyBoxMd: md`A negative enthalpy ($\Delta H < 0$) combined with a positive entropy change ($\Delta S > 0$) guarantees spontaneity ($\Delta G < 0$) at all absolute temperatures $T$.`,
    notesMd: md`CISIA exam questions frequently test Le Chatelier's principle by altering pressure or temperature. Remember: catalysts change reaction rate and lower $E_a$, but they never change the numerical value of $K_{eq}$.`
  },
  {
    page: 58,
    slug: 'cents-slide-58-solutions-colligative-properties',
    unitSlug: 'chemistry',
    lessonSlug: 'thermodynamics-kinetics-equilibrium-and-solutions',
    title: 'Nomenclature, Molarity, Dilutions & Colligative Properties',
    subtitle: 'Inorganic naming conventions, solution concentration metrics, dilution math, and van \'t Hoff properties.',
    bodyMd: md`#### Solution Concentration & Dilution
    - **Molarity ($M$)**: Moles of solute per liter of solution ($M = \frac{n}{V_{\text{soln}}(\text{L})}$).
    - **Dilution Equation**: $M_1V_1 = M_2V_2$ (Moles of solute remain constant during dilution).
    - **Mass Percentage**: $\left(\frac{m_{\text{solute}}}{m_{\text{total soln}}}\right) \times 100\%$.

    #### Colligative Properties (van 't Hoff Factor $i$)
    - Properties depending on the number of dissolved solute particles, not their chemical identity.
    - **Boiling Point Elevation**: $\Delta T_b = i \cdot K_b \cdot m$
    - **Freezing Point Depression**: $\Delta T_f = i \cdot K_f \cdot m$
    - **Osmotic Pressure**: $\Pi = iMRT$

    | Solution Parameter | Definition / Formula | Key Application |
    | :--- | :--- | :--- |
    | Molarity ($M$) | $\text{Moles solute} / \text{Liters solution}$ | Standard stoichiometric solution calculations |
    | Dilution | $M_1V_1 = M_2V_2$ | Preparing dilute working standards from stock |
    | van 't Hoff Factor ($i$) | Number of dissociated ions per formula unit | Essential for ionic solute colligative math |`,
    keyBoxMd: md`Be rigorous with the van 't Hoff factor $i$: non-electrolytes like glucose have $i = 1$, sodium chloride ($\text{NaCl}$) has $i = 2$, and calcium chloride ($\text{CaCl}_2$) has $i = 3$.`,
    notesMd: md`For rapid dilution problems on the test, if volume triples ($3\times$), concentration must drop to one-third ($\frac{1}{3}$). Keep track of unit conversions between $\text{mL}$ and $\text{L}$ instantly.`
  },
  {
    page: 59,
    slug: 'cents-slide-59-acids-bases-buffers',
    unitSlug: 'chemistry',
    lessonSlug: 'acids-bases-ph-buffers-and-redox',
    title: 'Acids, Bases, pH Scale, Salt Hydrolysis & Buffers',
    subtitle: 'Brønsted-Lowry/Lewis theories, logarithmic pH calculations, hydrolysis rules, and buffer capacity.',
    bodyMd: md`#### Acid-Base Definitions & pH Scale
    - **Brønsted-Lowry**: Acids are proton ($\text{H}^+$) donors; bases are proton acceptors.
    - **Lewis**: Acids are electron pair acceptors; bases are electron pair donors.
    - **pH Calculation**: $\text{pH} = -\log[\text{H}^+]$; $\text{pOH} = -\log[\text{OH}^-]$; $\text{pH} + \text{pOH} = 14$ at $25^\circ\text{C}$.

    #### Buffers and Salt Hydrolysis
    - **Buffer Systems**: Composed of a weak conjugate acid-base pair resisting pH changes upon small additions of strong acid or base.
    - **Henderson-Hasselbalch Equation**:
      $\text{pH} = \text{p}K_a + \log\left(\frac{[\text{A}^-]}{[\text{HA}]}\right)$

    | Salt Type | Parent Acid & Base | Solution pH at $25^\circ\text{C}$ |
    | :--- | :--- | :--- |
    | Strong Acid + Strong Base (e.g., $\text{NaCl}$) | Neutral anion & cation | $\text{pH} = 7$ (Neutral) |
    | Strong Acid + Weak Base (e.g., $\text{NH}_4\text{Cl}$) | Acidic conjugate cation | $\text{pH} < 7$ (Acidic hydrolysis) |
    | Weak Acid + Strong Base (e.g., $\text{CH}_3\text{COONa}$) | Basic conjugate anion | $\text{pH} > 7$ (Basic hydrolysis) |`,
    keyBoxMd: md`A buffer exhibits maximum buffering capacity and resistance to pH shifts when the concentrations of the weak acid and its conjugate base are equal ($[\text{HA}] = [\text{A}^-]$), making $\text{pH} = \text{p}K_a$.`,
    notesMd: md`For quick CISIA calculations without a calculator, remember that $[\text{H}^+] = 1 \times 10^{-5} \text{ M}$ corresponds exactly to $\text{pH} = 5$. When strong acid is added to water, determine moles and divide by total volume first.`
  },
  {
    page: 60,
    slug: 'cents-slide-60-redox-galvanic-electrolytic',
    unitSlug: 'chemistry',
    lessonSlug: 'acids-bases-ph-buffers-and-redox',
    title: 'Oxidation Numbers, Redox Balancing & Electrochemical Cells',
    subtitle: 'Electron transfer bookkeeping, half-reaction balancing, and thermodynamic cell potentials (Galvanic vs Electrolytic).',
    bodyMd: md`#### Oxidation Number Rules
    - Free elements have oxidation state $0$. Hydrogen is usually $+1$; Oxygen is usually $-2$ (except peroxides where it is $-1$).
    - Sum of oxidation states in neutral compounds equals $0$; in polyatomic ions equals the net ionic charge.

    #### Electrochemical Cell Architecture
    - **Galvanic (Voltaic) Cell**: Spontaneous chemical reaction ($\Delta G < 0$, $E^\circ_{\text{cell}} > 0$) generating electrical energy. Oxidation occurs at the anode (negative electrode); reduction at the cathode (positive electrode).
    - **Electrolytic Cell**: Non-spontaneous reaction ($\Delta G > 0$, $E^\circ_{\text{cell}} < 0$) driven by an external DC power source.

    | Electrochemical Feature | Galvanic Cell | Electrolytic Cell |
    | :--- | :--- | :--- |
    | Spontaneity ($\Delta G$) | Spontaneous ($\Delta G < 0$) | Non-spontaneous ($\Delta G > 0$) |
    | Standard Cell Potential ($E^\circ_{\text{cell}}$) | Positive ($> 0$) | Negative ($< 0$) |
    | Anode Polarity | Negative ($-$) | Positive ($+$) |
    | Cathode Polarity | Positive ($+$) | Negative ($-$) |`,
    keyBoxMd: md`Oxidation is always the loss of electrons (increase in oxidation number), whereas reduction is always the gain of electrons (decrease in oxidation number). Remember the mnemonic **LEO says GER** or **OIL RIG**.`,
    notesMd: md`On the CEnT-S exam, cell potential $E^\circ_{\text{cell}} = E^\circ_{\text{cathode}} - E^\circ_{\text{anode}}$. If you obtain a positive value, the galvanic process is spontaneous as written.`
  }
];
