import { md, type Unit } from '../../../types';

export const chemistryUnit: Unit = {
  slug: 'chemistry',
  title: 'Chemistry',
  summary: 'Ten questions in 20 minutes spanning all ten CISIA Chemistry nuclei: gas laws, bonding, periodic trends, stoichiometry, equilibrium, solutions, pH, redox and organic chemistry.',
  lessons: [
    {
      slug: 'matter-gas-laws-atoms-and-periodic-trends',
      title: 'Matter, ideal gases, orbitals and periodic trends',
      summary: 'Explore states of matter, ideal gas law equations, quantum numbers, atomic orbitals and periodic property trends.',
      minutes: 20,
      objectives: [
        'Apply ideal gas laws to pressure, volume, temperature and molar mass calculations.',
        'Describe quantum numbers, electron configurations and orbital shapes.',
        'Analyze periodic trends including electronegativity, ionization energy and atomic radius.'
      ],
      practice: { examKey: 'cent-s', domain: 'cents-chemistry', skill: 'cents-chem-matter-laws' },
      teachMd: md`
### States of Matter and Gas Laws

Chemistry begins with the particulate nature of matter. Gases are characterized by high compressibility, low density, and rapid diffusion. The ideal gas law combines Boyle's, Charles's, and Avogadro's laws into the universal equation:
$$PV = nRT$$

Where $P$ is pressure in atmospheres (atm), $V$ is volume in liters (L), $n$ is moles, $R = 0.08206\text{ L}\cdot\text{atm}/(\text{mol}\cdot\text{K})$, and $T$ is absolute temperature in Kelvin ($K = ^\circ\text{C} + 273.15$).

For a fixed amount of gas under changing conditions, use the combined gas law:
$$\frac{P_1 V_1}{T_1} = \frac{P_2 V_2}{T_2}$$

Dalton's Law of Partial Pressures states that the total pressure of a gas mixture equals the sum of the partial pressures of each constituent gas:
$$P_{\text{total}} = P_A + P_B + P_C + \dots$$

### Quantum Numbers and Atomic Structure

Electrons in multi-electron atoms occupy discrete energy levels described by four quantum numbers:
- Principal quantum number ($n = 1, 2, 3, \dots$): Determines shell size and primary energy level.
- Azimuthal quantum number ($l = 0$ to $n-1$): Determines subshell type ($s, p, d, f$).
- Magnetic quantum number ($m_l = -l$ to $+l$): Specifies individual orbital orientation in space.
- Spin quantum number ($m_s = +\frac{1}{2}$ or $-\frac{1}{2}$): Describes intrinsic electron spin.

The Pauli Exclusion Principle dictates that no two electrons in the same atom can possess identical sets of all four quantum numbers. Hund's Rule states that degenerate orbitals are each singly occupied with parallel spins before any orbital is doubly occupied.

### Periodic Trends and Atomic Properties

Periodic properties vary systematically across the periodic table due to effective nuclear charge ($Z_{\text{eff}}$) and atomic shielding:
- Atomic Radius: Decreases across a period (left to right) due to increasing $Z_{\text{eff}}$, and increases down a group due to additional principal energy shells.
- Ionization Energy ($IE$): The energy required to remove an electron from a gaseous atom. Increases across a period and decreases down a group.
- Electron Affinity ($EA$): The energy change when a gaseous atom gains an electron. Becomes more exothermic (negative) across a period.
- Electronegativity: The measure of an atom's ability to attract shared electrons in a chemical bond. Fluorine is the most electronegative element.
      `,
      examples: [
        {
          id: 'example-ideal-gas-law',
          title: 'Calculating Molar Mass via Ideal Gas Law',
          problemMd: md`A volatile liquid weighing $0.450\text{ g}$ is vaporized completely in a $250\text{ mL}$ flask at $100^\circ\text{C}$ and $750\text{ torr}$. What is the molar mass of the vapor?`,
          steps: [
            md`Convert variables to standard units: $P = \frac{750}{760}\text{ atm} = 0.9868\text{ atm}$, $V = 0.250\text{ L}$, $T = 100 + 273.15 = 373.15\text{ K}$.`,
            md`Calculate moles $n$ using $PV = nRT$: $n = \frac{PV}{RT} = \frac{0.9868 \times 0.250}{0.08206 \times 373.15} = 0.00805\text{ mol}$.`,
            md`Compute molar mass $\mathcal{M} = \frac{m}{n}$: $\mathcal{M} = \frac{0.450\text{ g}}{0.00805\text{ mol}} = 55.9\text{ g/mol}$.`
          ],
          answerMd: md`The molar mass of the gas is $55.9\text{ g/mol}$. Always ensure temperature is in Kelvin and pressure matches the gas constant units before computing.`
        },
        {
          id: 'example-periodic-trends',
          title: 'Comparing Ionization Energies',
          problemMd: md`Arrange the following atoms in order of increasing first ionization energy: $\text{Na}$, $\text{Mg}$, $\text{Al}$, $\text{P}$.`,
          steps: [
            md`Locate all four elements in Period 3 of the periodic table: $\text{Na}$ (group 1), $\text{Mg}$ (group 2), $\text{Al}$ (group 13), $\text{P}$ (group 15).`,
            'Recall general periodic trend: first ionization energy increases across a period from left to right as nuclear charge increases.',
            md`Account for orbital anomalies: $\text{Mg}$ ($3s^2$) has a higher ionization energy than $\text{Al}$ ($3s^2 3p^1$) because removing a paired $s$-electron requires breaking a stable full subshell.`,
            md`Establish final sequence: $\text{Na} <\text{Al} <\text{Mg} <\text{P}$.`
          ],
          answerMd: md`The correct increasing order is $\text{Na} <\text{Al} <\text{Mg} <\text{P}$. Subshell stability anomalies like $\text{Mg}$ vs $\text{Al}$ are frequently tested on CEnT-S.`
        }
      ],
      traps: [
        {
          title: 'Forgetting Kelvin Conversion',
          md: md`Using Celsius temperatures directly in gas law equations $PV = nRT$ is a fatal error. Always add $273.15$ to convert to Kelvin.`
        },
        {
          title: 'Ignoring Subshell Stability Anomalies',
          md: md`Do not assume ionization energy increases monotonically across every single period step. Group 2 to 13 and Group 15 to 16 drops occur due to pairing and $p$-orbital splitting.`
        }
      ],
      check: [
        {
          id: 'check-gas-1',
          title: 'Ideal gas volume at STP',
          topic: 'Gas Laws',
          stemMd: md`What is the volume occupied by $2.00\text{ moles}$ of an ideal gas at STP ($0^\circ\text{C}$ and $1\text{ atm}$)?`,
          options: [
            { id: 'A', text: '$22.4\\text{ L}$', note: 'This represents the molar volume of $1\\text{ mole}$ of gas at STP, not $2\\text{ moles}$ which requires multiplying by two.' },
            { id: 'B', text: '$44.8\\text{ L}$', note: '' },
            { id: 'C', text: '$11.2\\text{ L}$', note: 'This would be the volume for $0.5\\text{ moles}$ of gas, incorrectly dividing instead of multiplying by the mole quantity.' },
            { id: 'D', text: '$2.00\\text{ L}$', note: 'This ignores standard molar volume entirely and equates moles directly to liters without applying Avogadro\'s law.' },
            { id: 'E', text: '$67.2\\text{ L}$', note: 'This corresponds to $3\\text{ moles}$ of gas at STP rather than the specified $2\\text{ moles}$ quantity.' }
          ],
          answer: 'B',
          workingMd: md`At standard temperature and pressure (STP), one mole of any ideal gas occupies $22.4\text{ L}$. For $2.00\text{ moles}$, multiply $2.00 \times 22.4\text{ L} = 44.8\text{ L}$.`,
          lesson: md`One mole of ideal gas occupies $22.4\text{ L}$ at STP; scale proportionally for multi-mole quantities.`
        },
        {
          id: 'check-gas-2',
          title: 'Atomic radius periodic trend',
          topic: 'Periodic Trends',
          stemMd: md`Which of the following atoms has the largest atomic radius?`,
          options: [
            { id: 'A', text: '$\\text{F}$', note: 'Fluorine sits at the top right of the periodic table where atomic radius is minimized due to high effective nuclear charge.' },
            { id: 'B', text: '$\\text{C}$', note: 'Carbon is in Period 2 and Group 14, possessing significantly smaller radius than Period 3 or Period 4 elements.' },
            { id: 'C', text: '$\\text{Si}$', note: 'Silicon is in Period 3, larger than Period 2 elements but smaller than heavier congeners located further down Group 14.' },
            { id: 'D', text: '$\\text{Ge}$', note: '' },
            { id: 'E', text: '$\\text{N}$', note: 'Nitrogen is a Period 2 p-element with small atomic radius compared to heavier group 14 and group 15 elements.' }
          ],
          answer: 'D',
          workingMd: md`Atomic radius increases down a group due to additional principal energy shells and decreases across a period. Germanium ($\text{Ge}$) is located in Period 4 of Group 14, making it larger than $\text{F}$, $\text{C}$, $\text{N}$, and $\text{Si}$.`,
          lesson: 'Atomic radius increases down a group and decreases across a period from left to right.'
        },
        {
          id: 'check-gas-3',
          title: 'Electron capacity of principal shell',
          topic: 'Quantum Numbers',
          stemMd: md`What is the maximum number of electrons that can occupy the principal shell $n = 3$?`,
          options: [
            { id: 'A', text: '$8$', note: 'Eight electrons corresponds to the valence octet for $n=2$ or specific subshell counts, but not the total capacity of $n=3$.' },
            { id: 'B', text: '$18$', note: '' },
            { id: 'C', text: '$32$', note: 'Thirty-two electrons is the maximum capacity for the fourth principal shell ($n=4$), calculated via $2n^2$.' },
            { id: 'D', text: '$6$', note: 'Six electrons is the maximum capacity of a single $p$-subshell ($l=1$), not the entire principal energy shell.' },
            { id: 'E', text: '$10$', note: 'Ten electrons is the maximum capacity of a $d$-subshell ($l=2$), overlooking the $3s$ and $3p$ subshells in $n=3$.' }
          ],
          answer: 'B',
          workingMd: md`The maximum electron capacity of any principal quantum shell $n$ is given by $2n^2$. For $n = 3$, capacity equals $2(3)^2 = 2(9) = 18$ electrons ($3s^2 3p^6 3d^{10}$).`,
          lesson: md`Principal shell electron capacity follows $2n^2$, accommodating $2, 8, 18, 32$ electrons for $n = 1, 2, 3, 4$.`
        }
      ],
      takeaways: [
        md`The ideal gas law $PV = nRT$ requires pressure in atm, volume in liters, and absolute temperature in Kelvin.`,
        md`Dalton's law relates total pressure to the sum of individual gas partial pressures in a rigid container.`,
        md`Four quantum numbers ($n, l, m_l, m_s$) uniquely specify electron orbital states within atomic wavefunctions.`,
        'Periodic trends like atomic radius and ionization energy reflect effective nuclear charge and shell shielding.'
      ],
      flashcards: [
        { front: 'What is the ideal gas law equation?', back: '$PV = nRT$' },
        { front: 'What is the value and units of the ideal gas constant $R$?', back: '$R = 0.08206\\text{ L}\\cdot\\text{atm}/(\\text{mol}\\cdot\\text{K})$' },
        { front: 'What does the principal quantum number $n$ determine?', back: 'The primary energy level or shell size.' },
        { front: 'How does atomic radius change across a period from left to right?', back: 'It decreases due to increasing effective nuclear charge $Z_{\\text{eff}}$.' },
        { front: 'What is the Pauli Exclusion Principle?', back: 'No two electrons in an atom can have the exact same set of all four quantum numbers.' }
      ],
      review: { aiAssisted: true, independentCheckOn: '2026-12-01', expertReview: null }
    },
    {
      slug: 'chemical-bonding-geometry-and-stoichiometry',
      title: 'Bonding, VSEPR geometry, moles and limiting reagents',
      summary: 'Master ionic and covalent bonding, Lewis structures, VSEPR molecular shapes, mole calculations and limiting reactant stoichiometry.',
      minutes: 20,
      objectives: [
        'Draw Lewis structures and predict molecular geometries using VSEPR theory.',
        'Determine hybridization states and bond polarities in molecules.',
        'Perform stoichiometric mole conversions and calculate limiting reagents and percent yields.'
      ],
      practice: { examKey: 'cent-s', domain: 'cents-chemistry', skill: 'cents-chem-bonding-structure' },
      teachMd: md`
### Chemical Bonding and Lewis Structures

Chemical bonding arises from atoms achieving stable valence electron configurations (typically octets). 
- Ionic Bonding: Electrostatic attraction between oppositely charged ions formed by complete electron transfer from metal to nonmetal.
- Covalent Bonding: Sharing of electron pairs between nonmetal atoms, characterized by sigma ($\sigma$) and pi ($\pi$) bonds. Single bonds contain one $\sigma$ bond; double bonds contain one $\sigma$ and one $\pi$ bond; triple bonds contain one $\sigma$ and two $\pi$ bonds.

To draw Lewis structures:
1. Count total valence electrons for all atoms.
2. Connect atoms with single bonds (bonding pairs).
3. Distribute remaining electrons as lone pairs to satisfy octets (or duets for hydrogen).
4. Form multiple bonds if central atoms lack octets.

### VSEPR Theory and Molecular Geometry

Valence Shell Electron Pair Repulsion (VSEPR) theory predicts 3D molecular geometry by minimizing electrostatic repulsion between electron domains (bonding pairs and lone pairs) around a central atom:
- Linear ($2$ domains, $180^\circ$, e.g., $\text{CO}_2$ or $\text{BeCl}_2$).
- Trigonal Planar ($3$ domains, $120^\circ$, e.g., $\text{BF}_3$).
- Tetrahedral ($4$ domains, $109.5^\circ$, e.g., $\text{CH}_4$).
- Trigonal Pyramidal ($3$ bonding, $1$ lone pair, $\sim107^\circ$, e.g., $\text{NH}_3$).
- Bent ($2$ bonding, $2$ lone pairs, $\sim104.5^\circ$, e.g., $\text{H}_2\text{O}$).
- Trigonal Bipyramidal ($5$ domains, $90^\circ$ and $120^\circ$, e.g., $\text{PCl}_5$).
- Octahedral ($6$ domains, $90^\circ$, e.g., $\text{SF}_6$).

Hybridization corresponds directly to steric number: $2 \to sp$, $3 \to sp^2$, $4 \to sp^3$, $5 \to sp^3d$, $6 \to sp^3d^2$.

### Stoichiometry and Limiting Reagents

Stoichiometry governs quantitative mass and mole relationships in balanced chemical reactions. Avogadro's number ($N_A = 6.022 \times 10^{23}\text{ particles/mol}$) bridges microscopic atoms to macroscopic moles.

When reactants are not mixed in exact stoichiometric ratios:
1. Convert all reactant masses to moles.
2. Divide moles by stoichiometric coefficients to find relative availability.
3. The reactant yielding the fewest moles of product is the **limiting reagent**, dictating theoretical yield.
4. Percent yield is calculated as:
$$\text{Percent Yield} = \left(\frac{\text{Actual Yield}}{\text{Theoretical Yield}}\right) \times 100\%$$
      `,
      examples: [
        {
          id: 'example-vsepr-shape',
          title: md`Predicting Molecular Geometry of $\text{SO}_2$`,
          problemMd: md`Determine the electron-domain geometry, molecular shape, and hybridization of the sulfur atom in sulfur dioxide ($\text{SO}_2$).`,
          steps: [
            md`Count valence electrons: $\text{S}$ has $6$ and each $\text{O}$ has $6$, totaling $6 + 2(6) = 18$ valence electrons.`,
            md`Draw Lewis structure: Central $\text{S}$ bonded to two $\text{O}$ atoms with a double bond and a single bond, leaving $1$ lone pair on $\text{S}$ ($3$ electron domains total).`,
            md`Determine geometry: Electron-domain geometry is trigonal planar ($120^\circ$), but the molecular shape is **bent** due to the lone pair repulsion.`,
            md`Identify hybridization: Steric number of $3$ corresponds to $sp^2$ hybridization.`
          ],
          answerMd: md`$\text{SO}_2$ has a bent molecular shape with $sp^2$ hybridization and a bond angle slightly less than $120^\circ$.`
        },
        {
          id: 'example-limiting-reagent',
          title: 'Calculating Limiting Reagent and Mass Product',
          problemMd: md`If $10.0\text{ g}$ of $\text{Na}$ reacts with $10.0\text{ g}$ of $\text{Cl}_2$ to form sodium chloride according to $2\text{Na} + \text{Cl}_2 \to 2\text{NaCl}$, what is the theoretical mass of $\text{NaCl}$ produced? (Molar masses: $\text{Na} = 23.0$, $\text{Cl} = 35.45\text{ g/mol}$).`,
          steps: [
            md`Calculate moles of reactants: $n_{\text{Na}} = \frac{10.0}{23.0} = 0.4348\text{ mol}$, $n_{\text{Cl}_2} = \frac{10.0}{70.90} = 0.1410\text{ mol}$.`,
            md`Determine reactant requirement ratios: $2\text{ mol Na}$ require $1\text{ mol Cl}_2$. Thus $0.4348\text{ mol Na}$ require $\frac{0.4348}{2} = 0.2174\text{ mol Cl}_2$, but only $0.1410\text{ mol Cl}_2$ is available.`,
            md`Identify limiting reagent: $\text{Cl}_2$ is the limiting reagent.`,
            md`Calculate product mass: $0.1410\text{ mol Cl}_2 \times \frac{2\text{ mol NaCl}}{1\text{ mol Cl}_2} \times 58.44\text{ g/mol} = 16.48\text{ g}$.`
          ],
          answerMd: md`The theoretical mass of $\text{NaCl}$ produced is $16.48\text{ g}$. Chlorine gas is fully consumed first.`
        }
      ],
      traps: [
        {
          title: 'Confusing Electron-Domain Geometry with Molecular Shape',
          md: md`Electron-domain geometry includes all lone pairs and bonds, whereas molecular shape describes only the relative positions of bonded atoms. For example, $\text{H}_2\text{O}$ has tetrahedral electron geometry but bent molecular shape.`
        },
        {
          title: 'Stoichiometry Using Grams Instead of Moles',
          md: md`Never compare stoichiometric reactant masses directly without converting to moles first. Coefficients in balanced equations represent molar ratios, not mass ratios.`
        }
      ],
      check: [
        {
          id: 'check-bond-1',
          title: 'Carbon dioxide molecular geometry',
          topic: 'VSEPR Theory',
          stemMd: md`What is the molecular geometry and ideal bond angle of carbon dioxide ($\text{CO}_2$)?`,
          options: [
            { id: 'A', text: 'Linear, $180^\circ$', note: '' },
            { id: 'B', text: 'Bent, $104.5^\circ$', note: 'Bent geometry occurs when central atoms have lone pairs, whereas carbon dioxide has two double bonds and zero lone pairs on carbon.' },
            { id: 'C', text: 'Trigonal planar, $120^\circ$', note: 'Trigonal planar geometry requires three electron domains around the central atom, whereas $\\text{CO}_2$ has only two.' },
            { id: 'D', text: 'Tetrahedral, $109.5^\circ$', note: 'Tetrahedral geometry requires four electron domains, such as in methane ($\\text{CH}_4$).' },
            { id: 'E', text: 'Trigonal pyramidal, $107^\circ$', note: 'Trigonal pyramidal geometry describes molecules like ammonia with three bonds and one lone pair.' }
          ],
          answer: 'A',
          workingMd: md`Carbon dioxide features two double bonds around the central carbon atom and zero lone pairs, giving a steric number of $2$ and a linear geometry with a $180^\circ$ bond angle.`,
          lesson: md`Molecules with two electron domains and zero lone pairs are linear with $180^\circ$ bond angles.`
        },
        {
          id: 'check-bond-2',
          title: 'Methane carbon hybridization',
          topic: 'Hybridization',
          stemMd: md`What is the hybridization of the central carbon atom in methane ($\text{CH}_4$)?`,
          options: [
            { id: 'A', text: '$sp$', note: '$sp$ hybridization corresponds to linear molecules with two electron domains, not four.' },
            { id: 'B', text: '$sp^2$', note: '$sp^2$ hybridization corresponds to trigonal planar molecules with three electron domains.' },
            { id: 'C', text: '$sp^3$', note: '' },
            { id: 'D', text: '$sp^3d$', note: '$sp^3d$ hybridization describes trigonal bipyramidal electron geometry with five domains.' },
            { id: 'E', text: '$p^3$', note: 'Pure p-orbital configurations do not describe central atom covalent hybridization in organic alkanes.' }
          ],
          answer: 'C',
          workingMd: md`Methane has four equivalent single covalent bonds arranged tetrahedrally around carbon, corresponding to a steric number of $4$ and $sp^3$ orbital hybridization.`,
          lesson: md`Tetrahedral carbon atoms with four single bonds exhibit $sp^3$ hybridization.`
        },
        {
          id: 'check-bond-3',
          title: 'Acetylene sigma and pi bonds',
          topic: 'Covalent Bonding',
          stemMd: md`How many sigma ($\sigma$) and pi ($\pi$) bonds are present in a molecule of acetylene ($\text{C}_2\text{H}_2$)?`,
          options: [
            { id: 'A', text: '$3\\text{ }\sigma\\text{ and } 2\\text{ }\pi$', note: '' },
            { id: 'B', text: '$3\\text{ }\sigma\\text{ and } 3\\text{ }\pi$', note: 'Total bond count does not match acetylene\'s molecular formula and valence electron bonding rules.' },
            { id: 'C', text: '$5\\text{ }\sigma\\text{ and } 0\\text{ }\pi$', note: 'Acetylene features a triple carbon-carbon bond which inherently contains pi bonds rather than zero pi bonds.' },
            { id: 'D', text: '$2\\text{ }\sigma\\text{ and } 3\\text{ }\pi$', note: 'This inverts the correct number of sigma and pi bonds for the triple bond framework.' },
            { id: 'E', text: '$4\\text{ }\sigma\\text{ and } 1\\text{ }\pi$', note: 'This miscounts the single and multiple bond distribution in the acetylene molecular structure.' }
          ],
          answer: 'A',
          workingMd: md`Acetylene ($\text{H-C}\equiv\text{C-H}$) contains two carbon-hydrogen single $\sigma$ bonds and one carbon-carbon triple bond consisting of one $\sigma$ bond and two $\pi$ bonds, totaling $3\text{ }\sigma$ and $2\text{ }\pi$ bonds.`,
          lesson: md`Single bonds contain $1\text{ }\sigma$, double bonds contain $1\text{ }\sigma$ and $1\text{ }\pi$, and triple bonds contain $1\text{ }\sigma$ and $2\text{ }\pi$ bonds.`
        }
      ],
      takeaways: [
        'Ionic bonds involve electrostatic attraction between ions; covalent bonds involve shared electron pairs.',
        'VSEPR theory predicts 3D molecular shapes by minimizing repulsion between central atom electron domains.',
        md`Steric numbers dictate hybridization: $2 \to sp$, $3 \to sp^2$, $4 \to sp^3$.`,
        'Stoichiometric calculations require mole conversions and identification of the limiting reagent to find theoretical yields.'
      ],
      flashcards: [
        { front: 'What is the molecular geometry of a molecule with $4$ bonding pairs and $0$ lone pairs?', back: 'Tetrahedral ($109.5^\circ$)' },
        { front: 'What is the hybridization of a carbon atom with a triple bond?', back: '$sp$ hybridization' },
        { front: 'What is Avogadro\'s number?', back: '$6.022 \\times 10^{23}\\text{ particles/mol}$' },
        { front: 'How do you identify the limiting reagent?', back: 'Divide the moles of each reactant by its stoichiometric coefficient; the lowest value limits the reaction.' },
        { front: 'What is a sigma ($\sigma$) bond?', back: 'A covalent bond formed by end-to-end orbital overlap along the internuclear axis.' }
      ],
      review: { aiAssisted: true, independentCheckOn: '2026-12-01', expertReview: null }
    },
    {
      slug: 'thermodynamics-kinetics-equilibrium-and-solutions',
      title: 'Enthalpy, kinetics, equilibrium and molarity',
      summary: md`Master thermochemistry, enthalpy changes, reaction rates, Le Chatelier's principle, equilibrium constants and solution molarity.`,
      minutes: 20,
      objectives: [
        md`Calculate reaction enthalpy changes using standard heats of formation and Hess's Law.`,
        'Analyze reaction rates, activation energy and factors influencing chemical kinetics.',
        md`Write equilibrium constant expressions ($K_c, K_p$) and apply Le Chatelier's principle.`
      ],
      practice: { examKey: 'cent-s', domain: 'cents-chemistry', skill: 'cents-chem-thermo-kinetics-eq' },
      teachMd: md`
### Thermochemistry and Enthalpy

Thermochemistry studies energy changes accompanying chemical reactions and physical transformations. 
- Enthalpy ($\Delta H$): Heat absorbed or released by a system at constant pressure.
- Exothermic reactions release heat ($\Delta H < 0$), resulting in a temperature increase of the surroundings.
- Endothermic reactions absorb heat ($\Delta H > 0$), causing the surroundings to cool.

Hess's Law states that if a reaction is expressed as the sum of two or more steps, the overall enthalpy change is the sum of the enthalpy changes of the individual steps:
$$\Delta H_{\text{rxn}} = \sum \Delta H_f^\circ(\text{products}) - \sum \Delta H_f^\circ(\text{reactants})$$

### Chemical Kinetics and Activation Energy

Chemical kinetics investigates reaction rates and reaction mechanisms. The rate of a reaction depends on reactant concentration, temperature, surface area, and catalysts.
- Collision Theory requires reactant particles to collide with sufficient energy (activation energy, $E_a$) and proper spatial orientation.
- Catalysts lower the activation energy barrier without being consumed, increasing reaction rates for both forward and reverse processes.
- The Arrhenius equation relates rate constants to temperature:
$$k = A e^{-E_a / RT}$$

### Chemical Equilibrium and Le Chatelier's Principle

Many chemical reactions are reversible, proceeding in both directions until dynamic equilibrium is reached, where the rate of the forward reaction equals the rate of the reverse reaction.

For a general equilibrium reaction:
$$aA + bB \rightleftharpoons cC + dD$$

The thermodynamic equilibrium constant expression ($K_c$) is:
$$K_c = \frac{[C]^c [D]^d}{[A]^a [B]^b}$$

*(Note: pure solids and liquids are omitted from equilibrium expressions).*
- $K_c \gg 1$: Products are heavily favored at equilibrium.
- $K_c \ll 1$: Reactants are heavily favored at equilibrium.

Le Chatelier's Principle states that if a stress (change in concentration, pressure, volume, or temperature) is applied to a system at equilibrium, the system shifts in a direction that relieves the stress.
- Temperature changes alter $K$: Endothermic reactions treat heat as a reactant; exothermic reactions treat heat as a product.

### Solution Concentrations and Molarity

Solutions are homogeneous mixtures. Molarity ($M$) is the most common concentration unit in stoichiometry:
$$M = \frac{\text{moles of solute } (n)}{\text{volume of solution in liters } (V)}$$

Dilution calculations utilize the conservation of moles:
$$M_1 V_1 = M_2 V_2$$
      `,
      examples: [
        {
          id: 'example-hess-law',
          title: 'Calculating Enthalpy via Hess Law',
          problemMd: md`Calculate the standard enthalpy change for the combustion of methane: $\text{CH}_4(g) + 2\text{O}_2(g) \to \text{CO}_2(g) + 2\text{H}_2\text{O}(l)$, given standard heats of formation: $\Delta H_f^\circ(\text{CH}_4) = -74.8\text{ kJ/mol}$, $\Delta H_f^\circ(\text{CO}_2) = -393.5\text{ kJ/mol}$, and $\Delta H_f^\circ(\text{H}_2\text{O}(l)) = -285.8\text{ kJ/mol}$.`,
          steps: [
            md`Recall formula: $\Delta H_{\text{rxn}}^\circ = \sum \Delta H_f^\circ(\text{products}) - \sum \Delta H_f^\circ(\text{reactants})$.`,
            md`Sum products enthalpy: $(1 \times -393.5) + (2 \times -285.8) = -393.5 - 571.6 = -965.1\text{ kJ}$.`,
            md`Sum reactants enthalpy: $(1 \times -74.8) + (2 \times 0) = -74.8\text{ kJ}$.`,
            md`Subtract reactants from products: $\Delta H_{\text{rxn}}^\circ = -965.1 - (-74.8) = -890.3\text{ kJ/mol}$.`
          ],
          answerMd: md`The standard enthalpy of combustion is $-890.3\text{ kJ/mol}$, confirming an exothermic process.`
        },
        {
          id: 'example-equilibrium-shift',
          title: 'Applying Le Chatelier Principle',
          problemMd: md`Consider the exothermic equilibrium reaction: $\text{N}_2(g) + 3\text{H}_2(g) \rightleftharpoons 2\text{NH}_3(g)$ ($\Delta H = -92\text{ kJ}$). Predict the shift in equilibrium if: (a) temperature is increased, (b) pressure is increased by volume compression.`,
          steps: [
            'Analyze temperature change: Since the forward reaction is exothermic, heat is released (product). Increasing temperature adds heat, shifting the equilibrium to the **left** (toward reactants).',
            md`Analyze pressure change: Increasing pressure by reducing volume favors the side with fewer moles of gas. Reactants have $1 + 3 = 4\text{ moles}$, while products have $2\text{ moles}$.`,
            'Determine pressure shift: The equilibrium shifts to the **right** (toward products) to decrease total gas moles.'
          ],
          answerMd: md`Increasing temperature shifts equilibrium left, whereas increasing pressure shifts equilibrium right toward ammonia.`
        }
      ],
      traps: [
        {
          title: md`Including Pure Solids and Liquids in $K_c$`,
          md: md`Never include pure solids ($s$) or pure liquids ($l$) in equilibrium constant expressions because their effective concentrations remain constant throughout the reaction.`
        },
        {
          title: 'Confusing Exothermic and Endothermic Heat Sign in Equilibrium',
          md: md`Treating heat as a product in exothermic reactions and as a reactant in endothermic reactions is vital for predicting temperature shifts correctly using Le Chatelier\'s principle.`
        }
      ],
      check: [
        {
          id: 'check-thermo-1',
          title: 'Solution molarity calculation',
          topic: 'Solutions',
          stemMd: md`What is the molarity of a solution prepared by dissolving $0.500\text{ moles}$ of $\text{NaCl}$ in water to make $250\text{ mL}$ of solution?`,
          options: [
            { id: 'A', text: '$0.500\\text{ M}$', note: 'This ignores the solution volume conversion; $0.5\\text{ mol}$ in $0.25\\text{ L}$ yields a higher molarity.' },
            { id: 'B', text: '$2.00\\text{ M}$', note: '' },
            { id: 'C', text: '$0.125\\text{ M}$', note: 'This multiplies moles by volume instead of dividing moles by liters.' },
            { id: 'D', text: '$4.00\\text{ M}$', note: 'This incorrectly inverts the volume division ratio.' },
            { id: 'E', text: '$1.00\\text{ M}$', note: 'This would be correct for $0.250\\text{ moles}$ in $250\\text{ mL}$, but $0.500\\text{ moles}$ are present.' }
          ],
          answer: 'B',
          workingMd: md`Molarity equals moles of solute divided by volume in liters: $M = \frac{0.500\text{ mol}}{0.250\text{ L}} = 2.00\text{ M}$.`,
          lesson: md`Molarity $M = n / V(\text{L})$; always convert milliliters to liters before computing.`
        },
        {
          id: 'check-thermo-2',
          title: 'Endothermic equilibrium constant temperature response',
          topic: 'Chemical Equilibrium',
          stemMd: md`For the endothermic gas-phase reaction $\text{A}(g) + \text{B}(g) \rightleftharpoons \text{C}(g)$, what happens to the value of the equilibrium constant $K_c$ when temperature is increased?`,
          options: [
            { id: 'A', text: '$K_c$ increases', note: '' },
            { id: 'B', text: '$K_c$ decreases', note: 'A decrease in $K_c$ occurs with temperature increases in exothermic reactions, whereas this reaction is endothermic.' },
            { id: 'C', text: '$K_c$ remains completely unchanged', note: 'Only temperature changes alter the numerical value of equilibrium constants; catalysts and concentration changes do not alter $K$.' },
            { id: 'D', text: '$K_c$ drops to zero', note: 'Equilibrium constants do not drop to zero unless a reactant is entirely absent or exhausted.' },
            { id: 'E', text: '$K_c$ becomes negative', note: 'Equilibrium constants are thermodynamic ratios and are strictly positive numbers.' }
          ],
          answer: 'A',
          workingMd: md`For endothermic reactions ($\Delta H > 0$), heat is absorbed as a reactant. Increasing temperature drives equilibrium toward products, increasing the numerical value of $K_c$.`,
          lesson: md`Raising temperature increases $K$ for endothermic reactions and decreases $K$ for exothermic reactions.`
        },
        {
          id: 'check-thermo-3',
          title: 'Catalyst effect on equilibrium',
          topic: 'Chemical Kinetics',
          stemMd: md`Which of the following describes the effect of a catalyst on chemical equilibrium?`,
          options: [
            { id: 'A', text: 'It shifts equilibrium position toward products.', note: 'Catalysts speed up both forward and reverse reaction rates equally, leaving the equilibrium position and $K$ entirely unaffected.' },
            { id: 'B', text: 'It increases the equilibrium constant $K_c$.', note: 'Catalysts do not alter equilibrium constant values; they only reduce activation energy barriers.' },
            { id: 'C', text: 'It speeds up attainment of equilibrium without changing position.', note: '' },
            { id: 'D', text: 'It shifts equilibrium position toward reactants.', note: 'Catalysts do not favor either reactants or products; they accelerate both directions identically.' },
            { id: 'E', text: 'It consumes the limiting reagent more rapidly.', note: 'Catalysts are not consumed during chemical reactions.' }
          ],
          answer: 'C',
          workingMd: md`Catalysts accelerate both the forward and reverse reaction rates equally by lowering activation energy. Consequently, equilibrium is reached faster without altering the equilibrium position or $K$.`,
          lesson: 'Catalysts reduce activation energy and accelerate rate of attainment without shifting equilibrium position.'
        }
      ],
      takeaways: [
        md`Enthalpy change ($\Delta H$) measures heat transferred at constant pressure; exothermic is negative, endothermic is positive.`,
        md`Hess's law enables calculation of reaction enthalpy by summing individual thermochemical step equations.`,
        md`Equilibrium constant $K_c$ expresses the ratio of product to reactant concentrations at dynamic equilibrium.`,
        md`Le Chatelier's principle predicts qualitative shifts in equilibrium when stress is applied to a system.`
      ],
      flashcards: [
        { front: 'What is the equilibrium constant expression $K_c$ for $aA + bB \\rightleftharpoons cC + dD$?', back: '$K_c = \\frac{[C]^c [D]^d}{[A]^a [B]^b}$' },
        { front: 'How does a catalyst affect activation energy?', back: 'It lowers the activation energy barrier for both forward and reverse reactions.' },
        { front: 'What is the molarity formula?', back: '$M = \\frac{\\text{moles of solute}}{\\text{volume in liters}}$' },
        { front: 'What happens to an exothermic equilibrium when temperature is increased?', back: 'The equilibrium shifts to the left (toward reactants).' },
        { front: 'Are pure solids and liquids included in equilibrium constant expressions?', back: 'No, their activities are treated as constant and omitted.' }
      ],
      review: { aiAssisted: true, independentCheckOn: '2026-12-01', expertReview: null }
    },
    {
      slug: 'acids-bases-ph-buffers-and-redox',
      title: 'Acids, bases, pH, buffers and redox balancing',
      summary: 'Master Arrhenius, Brønsted-Lowry and Lewis acid-base definitions, pH calculations, buffer systems, and oxidation-reduction balancing.',
      minutes: 20,
      objectives: [
        md`Calculate pH, pOH, $[\text{H}^+]$, and $[\text{OH}^-]$ for strong and weak acids and bases.`,
        'Analyze buffer solutions and Henderson-Hasselbalch equation applications.',
        'Assign oxidation numbers and balance oxidation-reduction equations.'
      ],
      practice: { examKey: 'cent-s', domain: 'cents-chemistry', skill: 'cents-chem-acids-bases-redox' },
      teachMd: md`
### Acid-Base Theories and pH Scale

Acid-base chemistry is fundamental to CEnT-S science sections. Three primary theories define acids and bases:
- Arrhenius Theory: Acids produce $\text{H}^+$ ions in water; bases produce $\text{OH}^-$ ions.
- Brønsted-Lowry Theory: Acids are proton ($\text{H}^+$) donors; bases are proton acceptors. Every acid forms a conjugate base by losing a proton.
- Lewis Theory: Acids are electron-pair acceptors; bases are electron-pair donors.

The self-ionization of water produces hydronium and hydroxide ions, with ion-product constant $K_w$ at $25^\circ\text{C}$:
$$K_w = [\text{H}^+][\text{OH}^-] = 1.0 \times 10^{-14}$$

pH and pOH logarithmic definitions:
$$\text{pH} = -\log[\text{H}^+], \quad \text{pOH} = -\log[\text{OH}^-], \quad \text{pH} + \text{pOH} = 14.00$$

### Buffer Solutions and Henderson-Hasselbalch Equation

A buffer solution resists drastic changes in pH upon addition of small amounts of strong acid or strong base. Buffers consist of a weak acid and its salt (conjugate base) or a weak base and its salt.

The Henderson-Hasselbalch equation calculates buffer pH:
$$\text{pH} = \text{p}K_a + \log\left(\frac{[\text{conjugate base}]}{[\text{weak acid}]}\right)$$

When $[\text{conjugate base}] = [\text{weak acid}]$, the pH equals the $\text{p}K_a$ of the weak acid.

### Oxidation-Reduction (Redox) Reactions

Redox reactions involve the transfer of electrons between species.
- Oxidation: Loss of electrons, increase in oxidation number.
- Reduction: Gain of electrons, decrease in oxidation number.
- Oxidizing Agent: The species that gets reduced (causes oxidation).
- Reducing Agent: The species that gets oxidized (causes reduction).

Rules for assigning oxidation numbers:
1. Free elements in elemental form have an oxidation number of $0$ (e.g., $\text{O}_2$, $\text{Na}$).
2. Monatomic ions equal their ionic charge (e.g., $\text{Cl}^- = -1$, $\text{Mg}^{2+} = +2$).
3. Hydrogen is $+1$ when bonded to nonmetals and $-1$ when bonded to metals (hydrides).
4. Oxygen is almost always $-2$ (except in peroxides where it is $-1$).
5. The sum of oxidation numbers in a neutral compound is $0$; in a polyatomic ion, it equals the ion charge.
      `,
      examples: [
        {
          id: 'example-ph-calc',
          title: 'Calculating pH of Strong Acid Solution',
          problemMd: md`Calculate the pH of a $0.0050\text{ M}$ solution of sulfuric acid ($\text{H}_2\text{SO}_4$), assuming complete dissociation of the first proton and substantial dissociation of the second.`,
          steps: [
            md`Identify acid strength: $\text{H}_2\text{SO}_4$ is a strong diprotic acid. Assuming complete dissociation of both protons for dilute solutions, $[\text{H}^+] = 2 \times c = 2 \times 0.0050\text{ M} = 0.010\text{ M}$.`,
            md`Substitute into pH formula: $\text{pH} = -\log[\text{H}^+]$.`,
            md`Compute logarithm: $\text{pH} = -\log(0.010) = -\log(10^{-2}) = 2.00$.`
          ],
          answerMd: md`The pH of the solution is $2.00$.`
        },
        {
          id: 'example-redox-oxidation-numbers',
          title: 'Assigning Oxidation Numbers in Dichromate',
          problemMd: md`Determine the oxidation number of chromium in the dichromate ion ($\text{Cr}_2\text{O}_7^{2-}$).`,
          steps: [
            md`Apply known oxidation rules: Oxygen is assigned $-2$ in almost all polyatomic ions.`,
            md`Set up algebraic sum equation for the polyatomic ion: $2(\text{Oxidation number of Cr}) + 7(-2) = -2$.`,
            md`Solve for Cr: $2(\text{Cr}) - 14 = -2 \implies 2(\text{Cr}) = +12 \implies \text{Cr} = +6$.`
          ],
          answerMd: md`The oxidation number of chromium in $\text{Cr}_2\text{O}_7^{2-}$ is $+6$.`
        }
      ],
      traps: [
        {
          title: 'Forgetting Diprotic Acid Proton Multipliers',
          md: md`When calculating $[\text{H}^+]$ for diprotic acids like $\text{H}_2\text{SO}_4$, remember that each mole of acid releases two moles of hydrogen ions in initial dissociation.`
        },
        {
          title: 'Confusing Oxidizing and Reducing Agents',
          md: md`The oxidizing agent is the chemical species that gets reduced (gains electrons), whereas the reducing agent is the species that gets oxidized (loses electrons).`
        }
      ],
      check: [
        {
          id: 'check-acid-1',
          title: 'Strong base solution pH calculation',
          topic: 'pH Scale',
          stemMd: md`What is the pH of a $0.010\text{ M}$ solution of $\text{NaOH}$ at $25^\circ\text{C}$?`,
          options: [
            { id: 'A', text: '$2.00$', note: 'A pH of 2.00 describes a strong acidic solution, whereas sodium hydroxide is a strong base.' },
            { id: 'B', text: '$12.00$', note: '' },
            { id: 'C', text: '$14.00$', note: 'A pH of 14.00 corresponds to a $1.0\\text{ M}$ strong base solution, not $0.010\\text{ M}$.' },
            { id: 'D', text: '$7.00$', note: 'A pH of 7.00 represents neutral water.' },
            { id: 'E', text: '$10.00$', note: 'This calculation mistakes pOH for pH or miscalculates the negative logarithm.' }
          ],
          answer: 'B',
          workingMd: md`For $0.010\text{ M}$ $\text{NaOH}$, $[\text{OH}^-] = 10^{-2}\text{ M}$, so $\text{pOH} = 2.00$. Since $\text{pH} + \text{pOH} = 14.00$, $\text{pH} = 14.00 - 2.00 = 12.00$.`,
          lesson: md`For strong bases, compute pOH from hydroxide concentration and subtract from $14.00$ to find pH.`
        },
        {
          id: 'check-acid-2',
          title: 'Conjugate base identification',
          topic: 'Brønsted-Lowry Acids',
          stemMd: md`What is the conjugate base of the dihydrogen phosphate ion ($\text{H}_2\text{PO}_4^-$)?`,
          options: [
            { id: 'A', text: '$\\text{H}_3\\text{PO}_4$', note: 'This represents phosphoric acid, which is the conjugate acid formed by gaining a proton.' },
            { id: 'B', text: '$\\text{HPO}_4^{2-}$', note: '' },
            { id: 'C', text: '$\\text{PO}_4^{3-}$', note: 'Phosphate ion requires losing two protons from dihydrogen phosphate, representing a stepwise difference of two.' },
            { id: 'D', text: '$\\text{H}_3\\text{O}^+$', note: 'Hydronium is not a conjugate base of phosphate species.' },
            { id: 'E', text: '$\\text{OH}^-$', note: 'Hydroxide is a strong base, not the specific conjugate base of dihydrogen phosphate.' }
          ],
          answer: 'B',
          workingMd: md`A conjugate base is formed by removing a single proton ($\text{H}^+$) from a Brønsted-Lowry acid. Removing $\text{H}^+$ from $\text{H}_2\text{PO}_4^-$ yields $\text{HPO}_4^{2-}$.`,
          lesson: md`Conjugate bases differ by the loss of one $\text{H}^+$ ion and a decrease of $1$ in net charge.`
        },
        {
          id: 'check-acid-3',
          title: 'Identifying reducing agent in redox',
          topic: 'Redox Reactions',
          stemMd: md`In the reaction $\text{Zn} + 2\text{HCl} \to \text{ZnCl}_2 + \text{H}_2$, which species acts as the reducing agent?`,
          options: [
            { id: 'A', text: '$\\text{Zn}$', note: '' },
            { id: 'B', text: '$\\text{HCl}$', note: 'Hydrochloric acid provides hydrogen ions that get reduced to elemental hydrogen gas.' },
            { id: 'C', text: '$\\text{Zn}^{2+}$', note: 'Zinc ion is the oxidation product, not the reactant reducing agent.' },
            { id: 'D', text: '$\\text{Cl}^-$', note: 'Chloride is a spectator ion whose oxidation number remains unchanged at $-1$ throughout.' },
            { id: 'E', text: '$\\text{H}_2$', note: 'Hydrogen gas is a product of the reduction step, not the reactant reducing agent.' }
          ],
          answer: 'A',
          workingMd: md`Zinc metal starts with an oxidation number of $0$ and is oxidized to $\text{Zn}^{2+}$ ($+2$), losing two electrons. Because zinc donates electrons and causes reduction, it is the reducing agent.`,
          lesson: 'The reducing agent undergoes oxidation by losing electrons during a redox reaction.'
        }
      ],
      takeaways: [
        'Brønsted-Lowry acids donate protons while bases accept protons, forming conjugate acid-base pairs.',
        md`pH is defined as $-\log[\text{H}^+]$, with $[\text{H}^+][\text{OH}^-] = 10^{-14}$ at $25^\circ\text{C}$.`,
        'Buffer solutions resist pH changes using weak acid-conjugate base or weak base-conjugate acid mixtures.',
        'Redox reactions involve electron transfer; oxidation is loss of electrons, reduction is gain of electrons.'
      ],
      flashcards: [
        { front: 'What is the ion-product constant of water $K_w$ at $25^\circ\\text{C}$?', back: '$1.0 \\times 10^{-14}$' },
        { front: 'What is the formula for pH?', back: '$\\text{pH} = -\\log[\\text{H}^+]$' },
        { front: 'What does a buffer solution do?', back: 'Resists changes in pH when small amounts of strong acid or base are added.' },
        { front: 'What is oxidation in terms of electrons?', back: 'The loss of electrons (increase in oxidation number).' },
        { front: 'What is the oxidation number of oxygen in most compounds?', back: '$-2$' }
      ],
      review: { aiAssisted: true, independentCheckOn: '2026-12-01', expertReview: null }
    },
    {
      slug: 'organic-functional-groups-and-applied-chemistry',
      title: 'Hydrocarbons, functional groups and applied chemistry',
      summary: 'Explore organic nomenclature, functional groups, isomerism, reaction types, and applied stoichiometry in industrial chemistry.',
      minutes: 20,
      objectives: [
        'Identify major organic functional groups, IUPAC nomenclature rules and isomerism types.',
        'Recognize fundamental organic reactions including substitution, addition and elimination.',
        'Apply chemical principles to environmental chemistry and industrial processes.'
      ],
      practice: { examKey: 'cent-s', domain: 'cents-chemistry', skill: 'cents-chem-organic-applied' },
      teachMd: md`
### Organic Chemistry and Functional Groups

Organic chemistry centers on carbon compounds and their functional groups. Hydrocarbons are classified into aliphatic (alkanes, alkenes, alkynes) and aromatic systems (benzene derivatives).
- Alkanes ($\text{C}_n\text{H}_{2n+2}$): Saturated hydrocarbons featuring single $C-C$ bonds and tetrahedral $sp^3$ carbons.
- Alkenes ($\text{C}_n\text{H}_{2n}$): Unsaturated hydrocarbons containing at least one carbon-carbon double bond ($C=C$, $sp^2$).
- Alkynes ($\text{C}_n\text{H}_{2n-2}$): Unsaturated hydrocarbons containing at least one carbon-carbon triple bond ($C\equiv C$, $sp$).

Key oxygen- and nitrogen-containing functional groups:
- Alcohols: Contain the hydroxyl group ($-OH$), suffix *-ol*.
- Ethers: Contain an oxygen atom bonded to two alkyl groups ($R-O-R'$).
- Aldehydes and Ketones: Contain the carbonyl group ($C=O$), terminal for aldehydes (*-al*) and internal for ketones (*-one*).
- Carboxylic Acids: Contain the carboxyl group ($-COOH$), weak acids with suffix *-oic acid*.
- Amines: Organic derivatives of ammonia ($R-NH_2$, $R_2NH$, $R_3N$).

### Isomerism and Reaction Types

Isomers share identical molecular formulas but differ in structure or spatial arrangement:
- Constitutional Isomers: Differ in connectivity of atoms.
- Stereoisomers: Same atom connectivity, differing in spatial orientation (e.g., cis-trans geometric isomers across double bonds or chiral enantiomers).

Fundamental organic reactions:
- Substitution: Replacement of an atom or group by another (common in alkanes and aromatic rings).
- Addition: Addition of atoms across a multiple bond (characteristic of alkenes and alkynes).
- Elimination: Removal of atoms to form a multiple bond (e.g., dehydration of alcohols to alkenes).

### Environmental and Applied Chemistry

Applied chemistry topics on CEnT-S include atmospheric chemistry, acid rain, greenhouse gases, and green chemistry principles. Carbon dioxide, methane, and water vapor act as greenhouse gases by absorbing infrared radiation. Acid rain results from sulfur dioxide ($\text{SO}_2$) and nitrogen oxides ($\text{NO}_x$) reacting with atmospheric moisture to form sulfuric and nitric acids.
      `,
      examples: [
        {
          id: 'example-functional-group',
          title: 'Identifying Functional Groups',
          problemMd: md`Identify the functional groups present in acetylsalicylic acid (aspirin), which features a benzene ring substituted with an ester group ($\text{-OCOCH}_3$) and a carboxylic acid group ($\text{-COOH}$).`,
          steps: [
            'Analyze structure: Aspirin contains an aromatic benzene ring core.',
            md`Identify substituent 1: The $-\text{COOH}$ group is a **carboxylic acid**.`,
            md`Identify substituent 2: The $-\text{OCOCH}_3$ group attached to the ring oxygen is an **ester**.`,
            'Summarize functional groups: Aromatic ring, carboxylic acid, and ester.'
          ],
          answerMd: md`Aspirin contains aromatic ring, carboxylic acid, and ester functional groups.`
        },
        {
          id: 'example-alkene-addition',
          title: 'Predicting Alkene Halogenation',
          problemMd: md`Predict the major organic product formed when ethene ($\text{C}_2\text{H}_4$) reacts with bromine gas ($\text{Br}_2$) in an addition reaction.`,
          steps: [
            md`Identify reactant unsaturation: Ethene contains a carbon-carbon double bond ($C=C$).`,
            'Determine reaction type: Halogens undergo electrophilic addition across alkene double bonds.',
            'Break pi bond and attach bromine atoms: Each carbon atom of the double bond accepts one bromine atom.',
            md`Name product: 1,2-dibromoethane ($\text{CH}_2\text{Br}-\text{CH}_2\text{Br}$).`
          ],
          answerMd: md`The product is 1,2-dibromoethane, formed via electrophilic addition across the double bond.`
        }
      ],
      traps: [
        {
          title: 'Confusing Alcohols with Ethers',
          md: md`Alcohols feature an $-\text{OH}$ hydroxyl group capable of hydrogen bonding, whereas ethers feature an oxygen atom linked between two carbon chains ($R-\text{O}-R'$), lacking hydroxyl protons.`
        },
        {
          title: 'Assuming Alkanes Undergo Addition Reactions',
          md: md`Saturated alkanes undergo free-radical substitution reactions rather than addition reactions, because they lack pi bonds available for electrophilic attack.`
        }
      ],
      check: [
        {
          id: 'check-org-1',
          title: 'Alkane general molecular formula',
          topic: 'Hydrocarbons',
          stemMd: md`What is the general molecular formula for non-cyclic, saturated alkanes?`,
          options: [
            { id: 'A', text: '$\\text{C}_n\\text{H}_{2n}$', note: '$\\text{C}_n\\text{H}_{2n}$ represents non-cyclic alkenes with one double bond or cycloalkanes.' },
            { id: 'B', text: '$\\text{C}_n\\text{H}_{2n+2}$', note: '' },
            { id: 'C', text: '$\\text{C}_n\\text{H}_{2n-2}$', note: '$\\text{C}_n\\text{H}_{2n-2}$ represents alkynes with triple bonds or alkadienes.' },
            { id: 'D', text: '$\\text{C}_n\\text{H}_{n}$', note: 'This formula corresponds to empirical units like benzene ($\\text{CH}$) rather than saturated alkanes.' },
            { id: 'E', text: '$\\text{C}_n\\text{H}_{2n+n}$', note: 'This is an incorrect algebraic formula not used in hydrocarbon classification.' }
          ],
          answer: 'B',
          workingMd: md`Saturated acyclic alkanes contain the maximum possible number of hydrogen atoms per carbon atom, adhering to the general molecular formula $\text{C}_n\text{H}_{2n+2}$.`,
          lesson: md`Acyclic saturated alkanes follow the general formula $\text{C}_n\text{H}_{2n+2}$.`
        },
        {
          id: 'check-org-2',
          title: 'Carboxylic acid functional group',
          topic: 'Functional Groups',
          stemMd: md`Which functional group characterizes carboxylic acids?`,
          options: [
            { id: 'A', text: '$-\\text{OH}$', note: 'The hydroxyl group characterizes alcohols, not carboxylic acids.' },
            { id: 'B', text: '$-\\text{CHO}$', note: 'This represents an aldehyde functional group.' },
            { id: 'C', text: '$-\\text{COOH}$', note: '' },
            { id: 'D', text: '$-\\text{O}-$', note: 'An oxygen atom linked between carbon chains characterizes ethers.' },
            { id: 'E', text: '$-\\text{NH}_2$', note: 'An amino group characterizes organic amines.' }
          ],
          answer: 'C',
          workingMd: md`Carboxylic acids are characterized by the carboxyl functional group ($\text{-COOH}$), which combines a carbonyl group ($C=O$) and a hydroxyl group ($-\text{OH}$) on the same carbon atom.`,
          lesson: md`The carboxyl group ($\text{-COOH}$) defines carboxylic acids and confers weak acidic properties.`
        },
        {
          id: 'check-org-3',
          title: 'Alkene characteristic reaction type',
          topic: 'Organic Reactions',
          stemMd: md`What type of chemical reaction is characteristic of alkenes due to their carbon-carbon double bond?`,
          options: [
            { id: 'A', text: 'Electrophilic addition', note: '' },
            { id: 'B', text: 'Free-radical substitution', note: 'Free-radical substitution is characteristic of saturated alkanes under UV irradiation.' },
            { id: 'C', text: 'Esterification condensation', note: 'Esterification occurs between carboxylic acids and alcohols, not as the primary characteristic reaction of simple alkenes.' },
            { id: 'D', text: 'Hydrolysis cleavage', note: 'Hydrolysis cleaves bonds using water, such as in esters or amides, rather than alkene addition.' },
            { id: 'E', text: 'Saponification cleavage', note: 'Saponification refers to alkaline hydrolysis of fats and triglycerides.' }
          ],
          answer: 'A',
          workingMd: md`Alkenes possess a reactive pi ($\pi$) bond in their $C=C$ double bond, making them susceptible to attack by electrophiles in electrophilic addition reactions.`,
          lesson: 'Alkenes undergo characteristic electrophilic addition reactions across their double bonds.'
        }
      ],
      takeaways: [
        'Hydrocarbons are classified into saturated alkanes and unsaturated alkenes and alkynes.',
        'Functional groups determine organic chemical reactivity, including alcohols, carbonyls, carboxylic acids, and amines.',
        'Isomers share molecular formulas but differ in connectivity (constitutional) or 3D arrangement (stereoisomers).',
        md`Applied chemistry topics include atmospheric greenhouse gases and acid rain precursors like $\text{SO}_2$.`
      ],
      flashcards: [
        { front: 'What is the functional group of a carboxylic acid?', back: '$-\\text{COOH}$' },
        { front: 'What is the general formula for non-cyclic alkanes?', back: '$\\text{C}_n\\text{H}_{2n+2}$' },
        { front: 'What type of reaction is typical for alkenes?', back: 'Addition reactions across the $C=C$ double bond' },
        { front: 'What is the difference between an alcohol and an ether?', back: 'Alcohols have hydroxyl groups while ethers link oxygen between alkyl chains.' },
        { front: 'What causes acid rain?', back: 'Emissions of $\\text{SO}_2$ and $\\text{NO}_x$ reacting with atmospheric moisture to form acids.' }
      ],
      review: { aiAssisted: true, independentCheckOn: '2026-12-01', expertReview: null }
    }
  ]
};
