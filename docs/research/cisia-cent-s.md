# CISIA CEnT-S (CISIA English Test – Sciences)

Verified first-hand on **1 December 2026** (`2026-12-01`) against CISIA's published English pages and PDF rules (`HTTP 200`).

## Official Sources Read First-Hand

1. **Structure and syllabus (October 2026 Amendments — Administration period 1 November 2026 to 31 October 2027)**
   - URL: `https://www.cisiaonline.it/en/cent/cent-s/structure-and-syllabus`
   - Verified: `2026-12-01`
2. **All about CEnT (purpose, replaced tests, modes, normalised score)**
   - URL: `https://www.cisiaonline.it/en/cent/all-about-CEnT/all-about-CEnT`
   - Verified: `2026-12-01`
3. **CEnT Rules (web summary + official PDF regulation)**
   - Web URL: `https://www.cisiaonline.it/en/cent/all-about-CEnT/CEnT-rules`
   - PDF URL: `https://www.cisiaonline.it/sites/default/files/Regolamenti/Rules-CEnT.pdf`
   - Verified: `2026-12-01`
4. **Universities using CEnT-S**
   - URL: `https://www.cisiaonline.it/en/cent/cent-s/universities-cent-s`
   - Verified: `2026-12-01`

---

## 1. Purpose and Scope

- **Name**: **CEnT-S** (*CISIA English Test – Sciences*).
- **Publisher**: **CISIA** (*Consorzio Interuniversitario Sistemi Integrati per l'Accesso*).
- **Role**: Unified English-language admission and entry-assessment test for Bachelor's and single-cycle degree programmes taught in English across scientific, engineering, technological, economic, pharmaceutical, biological, psychological, and agricultural areas.
- **Replaced tests**: Replaced **English TOLC-I**, **English TOLC-E**, and **English TOLC-F** from November 2025.
- **Administration cycle**: **1 November 2026 to 31 October 2027** (*October 2026 Amendments*), organised into **five macro-periods**.

---

## 2. Test Structure, Sections, and Timing

CEnT-S consists of **65 multiple-choice questions** delivered across **6 consecutive, separately timed sections** totalling **140 minutes** (2 hours 20 minutes), all in **English**:

| Order | Section | Questions | Time (minutes) | Share of test |
| ---: | :--- | ---: | ---: | ---: |
| 1 | Reading and comprehension | 10 | 30 | 10 / 65 |
| 2 | Mathematics | 15 | 30 | 15 / 65 |
| 3 | Reasoning on texts and data | 15 | 30 | 15 / 65 |
| 4 | Biology | 10 | 20 | 10 / 65 |
| 5 | Chemistry | 10 | 20 | 10 / 65 |
| 6 | Physics | 5 | 10 | 5 / 65 |
| **Total** | **6 sections** | **65** | **140** | **65 / 65** |

### Section Timing and Navigation Rules (`Rules-CEnT.pdf`, Art. 4.1.4 & Structure page)
- Each section has a **predetermined, independent time limit**. Candidates may answer questions in a section only during the time allotted to it.
- Moving to the next section early **forfeits any remaining time** in the section just closed; unused minutes do **not** carry over.
- Once a section closes (either because time expires or the candidate advances), **returning to a closed section is not permitted**.
- **Unverified**: CISIA does not explicitly state whether candidates may move freely back and forth between questions *within* the currently open section before closing it. Following our TOLC policy (`src/lib/exams/tolc-rules.ts`), our simulation allows free navigation within the open section and records this in `unverified`.

### Answer Format and Aids (`Rules-CEnT.pdf`, Art. 1.2.1, Art. 4.1.4, Art. 4.2.4)
- **Five options (`A`–`E`) per question, exactly one correct**, in English only.
- **No calculator or external aids**: calculators, mobile phones (except as the CEnT@HOME Webex proctoring camera), smartwatches, textbooks, notes, and web browsing are prohibited. Only blank scratch paper and a pen are allowed (subject to approved disability/SLD accommodations).

---

## 3. Scoring and Normalisation (`Rules-CEnT.pdf`, Art. 1.3–1.4)

1. **Raw (non-normalised) score**:
   - **+1 point** for each correct answer
   - **0 points** for each unanswered question
   - **−0.25 points** for each wrong answer
   - Maximum raw score across all 65 questions: **65.00**; arithmetic minimum if all 65 are wrong: **−16.25**.
   - Expected value of a blind guess across 5 options: $\frac{1}{5}(1) + \frac{4}{5}(-0.25) = 0$. Eliminating at least one option yields a positive expected score ($+0.0625$ with 1 eliminated, $+0.167$ with 2 eliminated).
   - At the end of the test, the candidate immediately sees the number of correct, wrong, and unanswered responses per section (not yet normalised).
2. **Normalised official score**:
   - Published in the candidate's CISIA Student Area at the end of each macro-period (Art. 1.4).
   - Within each macro-period, CISIA computes an **ease coefficient** for every item administered across all test-takers in that macro-period. For each section of a candidate's form, CISIA calculates a **correction factor** equal to $(\text{number of questions in the section}) - (\text{sum of ease coefficients of the items in that form's section})$ and adds it to the candidate's raw section score.
   - Because the correction factor depends on empirical item statistics across the live CISIA cohort in a specific macro-period, a practice platform **cannot** compute or estimate a CISIA normalised score (`scaledEstimate.enabled = false`).
3. **University evaluation and pass marks**:
   - CISIA sets **no national pass mark**. Each university specifies in its admission call (*bando*) which sections it weights, what formula it applies to raw or normalised section scores, and any minimum threshold or OFA (*Obblighi Formativi Aggiuntivi*) rule.

---

## 4. Delivery Modes, Macro-Periods, Attempts, and Fee (`Rules-CEnT.pdf`, Art. 1.2, 2, 3, 4.2)

- **Two delivery formats**:
  - **CEnT@UNI**: Taken in person in university computer laboratories.
  - **CEnT@HOME** (also referred to on Italian pages as *CEnT@CASA*): Taken remotely from home in a proctored **Webex** virtual room, with the test running on a laptop/desktop and a mobile device camera placed behind the candidate at roughly a 45° angle framing the desk, hands, screen edge, and closed room door (no VPN/proxy permitted).
  - Each university chooses whether to accept CEnT@UNI only (for example, Politecnico di Torino's announced 2027/28 rule for international candidates) or both CEnT@UNI and CEnT@HOME.
- **Five macro-periods (2026/2027 cycle)** and **normalised result publication dates**:
  1. **November – December – January**: normalised score published by **29 January**
  2. **February – March**: normalised score published by **31 March**
  3. **April – May**: normalised score published by **31 May**
  4. **June – July**: normalised score published by **30 July**
  5. **August – September**: normalised score published by **17 September**
- **Attempt limit**: At most **one CEnT-S attempt per macro-period**, regardless of university or delivery mode (`@UNI` / `@HOME`).
- **Registration fee**: **€55** per booking (non-refundable; an unused credit from a justified absence may be rebooked under CISIA rules).

---

## 5. Official Syllabus Summary (October 2026 Amendments)

1. **Reading and comprehension (10 questions, 30 min)**
   - Upper-intermediate (**CEFR B2**) English comprehension across **three text types**: non-fiction essays and scientific/humanities prose (late 19th century onwards), literary prose (late 19th century onwards), and contemporary journalistic texts (published within the last 10 years).
   - Tested competencies: explicit detail and abstraction, formal and semantic cohesion/discourse relations, vocabulary and register in context, and implicit/inferred meaning.
2. **Mathematics (15 questions, 30 min — 7 nuclei)**
   - *Numbers*: integers, rationals, reals, ordering, powers, roots, percentages, scientific notation.
   - *Algebra*: polynomials, factorisation, algebraic fractions, linear and quadratic equations/inequalities, rational/irrational/absolute-value equations and inequalities, linear $2\times 2$ and $3\times 3$ systems.
   - *Geometry*: triangles, polygons, circles, Pythagoras, similarity, solid geometry (prisms, cylinders, pyramids, cones, spheres), Cartesian plane (distance, midpoint, lines, parallel/perpendicular conditions, circles), radians and trigonometric functions ($\sin, \cos, \tan$, fundamental identities, special angles).
   - *Functions*: domain, image, injectivity/surjectivity, composition, inverse, monotonicity, symmetries, elementary graphs and graph translations/reflections/scalings.
   - *Exponentials and logarithms*: laws of exponents and logarithms, graphs, exponential and logarithmic equations and inequalities.
   - *Combinatorics and probability*: permutations, arrangements, combinations, sample spaces, disjoint and independent events, conditional probability.
   - *Basic statistics*: frequency tables, arithmetic and weighted mean, median, mode, range, variance and standard deviation qualitatively/quantitatively.
3. **Reasoning on texts and data (15 questions, 30 min — 3 nuclei)**
   - *Logic and deductive reasoning*: logical connectives (`and`, `or`, `not`, `if…then`, `if and only if`), necessary and sufficient conditions, contrapositive, quantifiers (`all`, `some`, `none`), negation of quantified statements, set operations and Venn relationships.
   - *Interpretation and manipulation of data*: reading, cross-referencing, and transforming multi-variable tables, bar charts/histograms, pie charts, and line/scatter plots; identifying trends, anomalies, and supported vs unsupported conclusions.
   - *Problem solving and basic mathematical language*: rates, ratios, proportions, multi-step percentage changes, mixtures, work/time schedules, weighted averages, and translating verbal constraints into algebraic equations or inequalities.
4. **Biology (10 questions, 20 min — 5 nuclei)**
   - *Biological molecules*: water, hydrogen bonding, carbohydrates, lipids, proteins (structure, enzymes), nucleic acids (DNA, RNA, ATP).
   - *Cell biology*: cell theory, prokaryotic vs eukaryotic cells, animal vs plant organelles, plasma membrane structure and transport (diffusion, osmosis, active transport, endocytosis/exocytosis), cellular respiration and photosynthesis overview.
   - *Cell cycle, cell division and inheritance*: mitosis, meiosis, ploidy, DNA replication, transcription, genetic code and translation, Mendelian laws, dominance/codominance, sex-linked traits, mutations.
   - *Plant biology and ecology*: basic plant tissues/organs, autotrophic nutrition, ecosystems, trophic levels, energy flow, carbon and nitrogen cycles, population interactions.
   - *Animal anatomy and physiology*: human tissues and major organ systems (digestive, circulatory, respiratory, excretory, nervous, endocrine, immune, musculoskeletal, reproductive) and homeostasis.
5. **Chemistry (10 questions, 20 min — 10 nuclei)**
   - *Macroscopic properties of matter*: states, phase transitions, homogeneous/heterogeneous mixtures, separation methods, fundamental ponderal laws (Lavoisier, Proust, Dalton), ideal gas laws ($PV = nRT$, Boyle, Charles, Gay-Lussac, Avogadro, Dalton partial pressures).
   - *Microscopic properties and bonding*: atomic particles, isotopes, ionic/covalent/metallic bonds, electronegativity, Lewis structures, VSEPR molecular geometry, hybridisation ($sp, sp^2, sp^3$), intermolecular forces (hydrogen bonding, dipole, dispersion).
   - *Periodic system*: electron configurations, quantum numbers, Pauli/Aufbau/Hund, periodic trends (atomic radius, ionisation energy, electron affinity, electronegativity).
   - *Chemical reactions and stoichiometry*: moles, Avogadro constant, molar mass, empirical/molecular formulas, balancing equations, limiting reagent, theoretical and percentage yield.
   - *Thermodynamics, kinetics and equilibrium*: exothermic/endothermic ($\Delta H$), spontaneity ($\Delta G = \Delta H - T\Delta S$), activation energy and catalysts, reaction rate factors, equilibrium constant ($K_c, K_p$) and Le Chatelier's principle.
   - *Chemical compounds and solutions*: oxides, hydroxides, oxyacids, hydracids, salts, IUPAC and traditional nomenclature; concentration units (molarity $M$, molality, mass/volume $\%$, mole fraction), dilution ($M_1V_1 = M_2V_2$), solubility and colligative properties.
   - *Acids and bases*: Arrhenius, Brønsted–Lowry and Lewis theories, conjugate pairs, $K_w$, pH and pOH of strong/weak acids and bases, neutralisation, salt hydrolysis, buffer solutions.
   - *Oxidation and reduction*: oxidation numbers, oxidising and reducing agents, balancing redox reactions, galvanic vs electrolytic cells qualitatively.
   - *Organic chemistry*: carbon bonding, isomerism, hydrocarbons (alkanes, alkenes, alkynes, benzene), main functional groups (alcohols, ethers, aldehydes, ketones, carboxylic acids, esters, amines, amides) and basic reactions.
   - *Applied chemistry*: everyday/environmental chemistry (greenhouse effect, acid rain, polymers/materials) and chemical hazard symbols/laboratory safety.
6. **Physics (5 questions, 10 min — 5 nuclei)**
   - *Physical quantities and vectors*: base and derived SI units, dimensional analysis, prefixes, scientific notation, scalar vs vector quantities in 2D/3D, vector addition/subtraction, components, scalar (dot) and vector (cross) products.
   - *Point particle kinematics*: position, displacement, average/instantaneous velocity and acceleration, uniform rectilinear motion, uniformly accelerated motion and free fall, projectile motion, uniform circular motion (period, frequency, angular velocity, centripetal acceleration), Galilean relative velocity.
   - *Dynamics, work and energy*: Newton's three laws, weight, normal force, static/kinetic friction, Hooke's law, inclined planes, momentum and impulse, work of a constant force, power, kinetic energy theorem, conservative forces, gravitational and elastic potential energy, conservation of mechanical energy.
   - *Fluid mechanics and thermodynamics*: density, pressure, Pascal's principle, Stevin's hydrostatic law ($p = p_0 + \rho g h$), Archimedes' buoyancy, continuity equation ($A_1 v_1 = A_2 v_2$), Bernoulli's theorem; thermometry (Celsius/Kelvin), thermal expansion, heat capacity, latent heat, ideal gas transformations, first and second laws of thermodynamics, Carnot efficiency.
   - *Electromagnetism and waves*: electric charge, Coulomb's law, electric field and potential, capacitance, direct current, Ohm's laws ($V = IR$, $R = \rho L/A$), series/parallel resistors, Joule power ($P = VI = I^2R$), magnetic fields of currents/magnets, Lorentz force; mechanical and electromagnetic waves ($v = \lambda f$), sound, reflection/refraction (Snell's law) and electromagnetic spectrum.

---

## 6. Participating Universities Verified on CISIA's CEnT-S List (`2026-12-01`)

CISIA's `universities-cent-s` page lists **19 participating Italian public universities** for 2026/27:
1. Politecnico di Milano
2. Sapienza Università di Roma
3. Università degli Studi di Padova
4. Università degli Studi di Milano (La Statale)
5. Università degli Studi di Milano-Bicocca
6. Università di Pisa
7. Università di Trento
8. Università degli Studi di Firenze
9. Università di Pavia
10. Libera Università di Bolzano (unibz)
11. Università degli Studi della Campania "Luigi Vanvitelli"
12. Università degli Studi di Brescia
13. Università degli Studi di Messina
14. Università degli Studi di Perugia
15. Università degli Studi di Trieste
16. Università degli Studi di Udine
17. Università degli Studi "G. d'Annunzio" Chieti – Pescara
18. Università degli Studi di Cassino e del Lazio Meridionale
19. Università degli Studi di Teramo

In addition, **Politecnico di Torino** announced on its admission pages (verified separately in `docs/research/polito-til.md`) that from the **2027/28** intake it replaces its TIL tests with CISIA tests taken in person (`@UNI`), using **CEnT-S** for international candidates applying to English-taught programmes.
