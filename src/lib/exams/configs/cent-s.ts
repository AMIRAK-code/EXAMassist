import type { ExamConfig } from '@/lib/assessment/types';
import {
  CISIA_CENT_PAGE,
  CISIA_CENT_RULES_PDF,
  CISIA_CENT_S_STRUCTURE,
  CISIA_CENT_S_UNIVERSITIES,
} from '../official-links';
import { sectionedBlueprints, type SectionSpec } from '../sectioned-blueprints';
import { tolcSectionNavigation } from '../tolc-rules';

/**
 * CISIA CEnT-S (CISIA English Test - Sciences), 2026/27 cycle.
 *
 * Verified first-hand on 1 December 2026 against CISIA's published CEnT-S
 * structure and syllabus page (October 2026 Amendments, administration period
 * 1 November 2026 to 31 October 2027), CISIA's CEnT rules and official PDF
 * regulation (Rules-CEnT.pdf), and CISIA's participating-universities page.
 * Full research record: docs/research/cisia-cent-s.md.
 *
 * Distinctive behaviours encoded:
 *  - six consecutive, separately timed sections in English:
 *      1. Reading and comprehension: 10 questions in 30 minutes
 *      2. Mathematics: 15 questions in 30 minutes
 *      3. Reasoning on texts and data: 15 questions in 30 minutes
 *      4. Biology: 10 questions in 20 minutes
 *      5. Chemistry: 10 questions in 20 minutes
 *      6. Physics: 5 questions in 10 minutes
 *    totalling 65 questions in 140 minutes;
 *  - five options (A-E), one correct; raw scoring +1 / 0 / -0.25;
 *  - no calculator or external aids; no return to a closed section;
 *  - CISIA publishes a macro-period normalised score using cohort item ease
 *    coefficients, which cannot be computed outside a live CISIA cohort; we
 *    report the raw score out of 65 and per-section breakdowns.
 */

const navigation = tolcSectionNavigation(CISIA_CENT_RULES_PDF);

const SECTIONS: SectionSpec[] = [
  {
    key: 'reading-and-comprehension',
    name: 'Reading and comprehension',
    questions: 10,
    minutes: 30,
    domains: ['cents-reading'],
  },
  {
    key: 'mathematics',
    name: 'Mathematics',
    questions: 15,
    minutes: 30,
    domains: ['cents-mathematics'],
  },
  {
    key: 'reasoning-on-texts-and-data',
    name: 'Reasoning on texts and data',
    questions: 15,
    minutes: 30,
    domains: ['cents-reasoning-data'],
  },
  {
    key: 'biology',
    name: 'Biology',
    questions: 10,
    minutes: 20,
    domains: ['cents-biology'],
  },
  {
    key: 'chemistry',
    name: 'Chemistry',
    questions: 10,
    minutes: 20,
    domains: ['cents-chemistry'],
  },
  {
    key: 'physics',
    name: 'Physics',
    questions: 5,
    minutes: 10,
    domains: ['cents-physics'],
  },
];

const NO_CALCULATOR_NOTE =
  'No calculator or other aid. Rules-CEnT.pdf, Art. 4.1.4 and 4.2.4: candidates may not use calculators, textbooks, notes, smartwatches or web searches during the CEnT-S, except approved accommodations for candidates with disabilities or specific learning disorders. Only blank scratch paper and a pen are permitted.';

const skill = (slug: string, name: string, description: string) => ({ slug, name, description });

const section = (spec: SectionSpec, order: number, notes: string[]) => ({
  key: spec.key,
  name: spec.name,
  order,
  officialQuestionCount: String(spec.questions),
  officialTimeMinutes: spec.minutes,
  calculator: 'none' as const,
  calculatorNote: NO_CALCULATOR_NOTE,
  navigation,
  responseTypes: ['single_select' as const],
  notes,
});

export const centSConfig: ExamConfig = {
  examKey: 'cent-s',
  version: '2026.12',
  name: 'CISIA CEnT-S (Sciences)',
  shortName: 'CEnT-S',
  publisher: 'CISIA',
  versionLabel:
    'CISIA CEnT-S (CISIA English Test - Sciences) under the October 2026 Amendments for the 1 November 2026 - 31 October 2027 administration cycle, verified first-hand against CISIA’s structure and syllabus page and Rules-CEnT.pdf.',
  admissionsCycle: '1 November 2026 to 31 October 2027 (five macro-periods; at most one attempt per macro-period)',
  verifiedOn: '2026-12-01',
  audience: ['undergraduate'],
  summary:
    'The CEnT-S (CISIA English Test - Sciences) is CISIA’s unified English-language admission test for English-taught bachelor’s and single-cycle degrees in engineering, sciences, economics, pharmacy, biology, psychology and related areas at Italian public universities, replacing the former English TOLC-I, English TOLC-E and English TOLC-F. It has six consecutive, separately timed sections - Reading and comprehension 10 questions in 30 minutes, Mathematics 15 in 30, Reasoning on texts and data 15 in 30, Biology 10 in 20, Chemistry 10 in 20, and Physics 5 in 10 - 65 five-option questions in 140 minutes, with no calculator. Raw scoring awards 1 point for a correct answer, 0 for a blank and -0.25 for a wrong answer; at the end of each macro-period CISIA also publishes a normalised score adjusted for form difficulty, and each university weights the sections and sets its own threshold in its call for applications (bando). It is delivered at university computer rooms (CEnT@UNI) or remotely under Webex proctoring (CEnT@HOME), at most once per macro-period.',

  sources: [
    {
      label: 'CEnT-S structure and syllabus (October 2026 Amendments, 1 November 2026 - 31 October 2027)',
      url: CISIA_CENT_S_STRUCTURE,
      publisher: 'CISIA',
      verifiedOn: '2026-12-01',
    },
    {
      label: 'CEnT Rules (Rules-CEnT.pdf: answer format, raw and normalised scoring, conduct, macro-periods, attempts)',
      url: CISIA_CENT_RULES_PDF,
      publisher: 'CISIA',
      verifiedOn: '2026-12-01',
    },
    {
      label: 'All about CEnT (purpose, replaced English TOLC tests, CEnT@UNI and CEnT@HOME modes)',
      url: CISIA_CENT_PAGE,
      publisher: 'CISIA',
      verifiedOn: '2026-12-01',
    },
    {
      label: 'Universities accepting the CEnT-S',
      url: CISIA_CENT_S_UNIVERSITIES,
      publisher: 'CISIA',
      verifiedOn: '2026-12-01',
    },
  ],

  sections: [
    section(SECTIONS[0], 0, [
      'Reading and comprehension: 10 questions in 30 minutes (CISIA CEnT-S structure table).',
      'Upper-intermediate (CEFR B2) comprehension of non-fiction essays, literary prose (from the late nineteenth century onwards) and contemporary journalistic texts from the last ten years.',
    ]),
    section(SECTIONS[1], 1, [
      'Mathematics: 15 questions in 30 minutes (CISIA CEnT-S structure table).',
      'Covers the seven nuclei of CISIA’s October 2026 Mathematics syllabus: numbers, algebra, geometry, functions, exponentials and logarithms, combinatorics and probability, and basic statistics.',
    ]),
    section(SECTIONS[2], 2, [
      'Reasoning on texts and data: 15 questions in 30 minutes (CISIA CEnT-S structure table).',
      'Covers CISIA’s three syllabus nuclei: logic and deductive reasoning, interpretation and manipulation of tabular and graphical data, and problem solving in basic mathematical language.',
    ]),
    section(SECTIONS[3], 3, [
      'Biology: 10 questions in 20 minutes (CISIA CEnT-S structure table).',
      'Covers CISIA’s five Biology nuclei: biological molecules, cell biology, cell division and inheritance, plant biology and ecology, and animal anatomy and physiology.',
    ]),
    section(SECTIONS[4], 4, [
      'Chemistry: 10 questions in 20 minutes (CISIA CEnT-S structure table).',
      'Covers CISIA’s ten Chemistry nuclei: macroscopic properties and gas laws, bonding and molecular geometry, periodic trends, stoichiometry, thermodynamics/kinetics/equilibrium, compounds and solutions, acids and bases, redox, organic chemistry, and applied chemistry.',
    ]),
    section(SECTIONS[5], 5, [
      'Physics: 5 questions in 10 minutes (CISIA CEnT-S structure table).',
      'Covers CISIA’s five Physics nuclei: physical quantities and vectors, kinematics, dynamics and mechanical energy, fluid mechanics and thermodynamics, and electromagnetism and waves.',
    ]),
  ],

  domains: [
    {
      slug: 'cents-reading',
      name: 'Reading and comprehension',
      sectionKey: 'reading-and-comprehension',
      description: 'CEFR B2 reading comprehension across essayistic, literary and contemporary journalistic English passages.',
      officialShare: '10 of 65 questions',
      source: CISIA_CENT_S_STRUCTURE,
      skills: [
        skill(
          'cents-read-stated-detail',
          'Explicit meaning and abstraction',
          'Locating stated claims, abstracting main theses, and distinguishing what a passage asserts from plausible additions.',
        ),
        skill(
          'cents-read-inference-implied',
          'Implicit meaning and inference',
          'Identifying conclusions, unstated assumptions and stances strictly supported by a non-fiction, literary or journalistic passage.',
        ),
        skill(
          'cents-read-structure-relations',
          'Textual cohesion and rhetorical relations',
          'Tracking logical connectors, anaphoric reference, paragraph roles and argumentative shifts across a passage.',
        ),
        skill(
          'cents-read-vocabulary-register',
          'Vocabulary, nuance and register in context',
          'Interpreting word sense, figurative phrasing, tone and register from surrounding B2-level context.',
        ),
      ],
    },
    {
      slug: 'cents-mathematics',
      name: 'Mathematics',
      sectionKey: 'mathematics',
      description: 'The seven topic nuclei of CISIA’s CEnT-S Mathematics syllabus.',
      officialShare: '15 of 65 questions',
      source: CISIA_CENT_S_STRUCTURE,
      skills: [
        skill(
          'cents-math-numbers',
          'Numbers, powers, radicals and proportions',
          'Integers, rationals and reals, ordering, powers and roots, scientific notation, ratios and percentages.',
        ),
        skill(
          'cents-math-algebra',
          'Algebra, equations, inequalities and systems',
          'Polynomials, factorisation, algebraic fractions, linear and quadratic equations and inequalities, rational, irrational and modulus equations, and linear systems.',
        ),
        skill(
          'cents-math-geometry',
          'Euclidean, analytic geometry and trigonometry',
          'Triangles, polygons, circles, similarity, solid volumes and surface areas, Cartesian lines and circles, radians and trigonometric functions and identities.',
        ),
        skill(
          'cents-math-functions',
          'Functions, properties and graph transformations',
          'Domains, ranges, injectivity, composition, inverse functions, symmetries, monotonicity and graph translations, reflections and scalings.',
        ),
        skill(
          'cents-math-exponentials-logs',
          'Exponentials and logarithms',
          'Laws of exponents and logarithms, change of base, exponential and logarithmic graphs, equations and inequalities.',
        ),
        skill(
          'cents-math-combinatorics-prob',
          'Combinatorics and probability',
          'Permutations, arrangements and combinations; sample spaces, mutually exclusive and independent events, and conditional probability.',
        ),
        skill(
          'cents-math-statistics',
          'Descriptive statistics',
          'Frequency distributions, arithmetic and weighted means, median, mode, range, variance and standard deviation.',
        ),
      ],
    },
    {
      slug: 'cents-reasoning-data',
      name: 'Reasoning on texts and data',
      sectionKey: 'reasoning-on-texts-and-data',
      description: 'Formal deductive reasoning, tabular and chart interpretation, and quantitative problem modelling.',
      officialShare: '15 of 65 questions',
      source: CISIA_CENT_S_STRUCTURE,
      skills: [
        skill(
          'cents-reas-logic-deduction',
          'Logic, conditions, quantifiers and sets',
          'Logical connectives, necessary and sufficient conditions, contrapositives, universal and existential quantifiers, negations and set relationships.',
        ),
        skill(
          'cents-reas-data-tables-charts',
          'Tables, charts and quantitative data analysis',
          'Extracting, comparing and transforming rates, shares and trends across multi-column tables, bar charts, pie breakdowns and time series.',
        ),
        skill(
          'cents-reas-problem-modelling',
          'Problem solving and mathematical modelling',
          'Translating verbal constraints, work rates, mixtures, schedules and multi-step proportional changes into clean equations or inequalities.',
        ),
      ],
    },
    {
      slug: 'cents-biology',
      name: 'Biology',
      sectionKey: 'biology',
      description: 'The five topic nuclei of CISIA’s CEnT-S Biology syllabus.',
      officialShare: '10 of 65 questions',
      source: CISIA_CENT_S_STRUCTURE,
      skills: [
        skill(
          'cents-bio-molecules',
          'Biological molecules and enzymes',
          'Water and hydrogen bonding, carbohydrates, lipids, protein structure and enzyme catalysis, nucleic acids and ATP.',
        ),
        skill(
          'cents-bio-cells',
          'Cell structure, membranes and bioenergetics',
          'Prokaryotic and eukaryotic cells, animal and plant organelles, membrane transport, cellular respiration and photosynthesis.',
        ),
        skill(
          'cents-bio-division-genetics',
          'Cell division, molecular and Mendelian genetics',
          'Cell cycle, mitosis, meiosis, DNA replication, transcription and translation, Mendelian inheritance, sex linkage and mutations.',
        ),
        skill(
          'cents-bio-plants-ecology',
          'Plant biology, ecosystems and biogeochemical cycles',
          'Plant tissues and autotrophic nutrition, trophic webs, energy flow, population interactions, and carbon and nitrogen cycles.',
        ),
        skill(
          'cents-bio-anatomy-physiology',
          'Human and animal anatomy and physiology',
          'Human tissues, major organ systems (circulatory, respiratory, digestive, excretory, nervous, endocrine, immune, musculoskeletal, reproductive) and homeostasis.',
        ),
      ],
    },
    {
      slug: 'cents-chemistry',
      name: 'Chemistry',
      sectionKey: 'chemistry',
      description: 'The ten topic nuclei of CISIA’s CEnT-S Chemistry syllabus.',
      officialShare: '10 of 65 questions',
      source: CISIA_CENT_S_STRUCTURE,
      skills: [
        skill(
          'cents-chem-matter-laws',
          'States of matter, mixtures and gas laws',
          'Phase changes, mixtures, Lavoisier/Proust/Dalton ponderal laws, and the ideal gas equation and partial pressures.',
        ),
        skill(
          'cents-chem-bonding-structure',
          'Chemical bonding, VSEPR geometry and intermolecular forces',
          'Ionic, covalent and metallic bonds, Lewis structures, VSEPR shapes, hybridisation and hydrogen/dipole/dispersion forces.',
        ),
        skill(
          'cents-chem-periodic-atoms',
          'Atomic structure, electron configuration and periodic trends',
          'Isotopes, quantum numbers, orbitals, electron configurations, atomic radius, ionisation energy and electronegativity.',
        ),
        skill(
          'cents-chem-stoichiometry',
          'Moles, chemical equations and stoichiometry',
          'Molar mass, empirical and molecular formulas, balancing reactions, limiting reagents and percentage yield.',
        ),
        skill(
          'cents-chem-thermo-kinetics-eq',
          'Thermodynamics, kinetics and chemical equilibrium',
          'Enthalpy, entropy and Gibbs free energy, reaction rates and catalysts, equilibrium constants and Le Chatelier’s principle.',
        ),
        skill(
          'cents-chem-compounds-solutions',
          'Inorganic nomenclature, solutions and colligative properties',
          'IUPAC and traditional inorganic nomenclature, molarity, mass/volume concentration, dilutions, solubility and colligative effects.',
        ),
        skill(
          'cents-chem-acids-bases-redox',
          'Acids, bases, pH, buffers and redox reactions',
          'Arrhenius, Brønsted-Lowry and Lewis theories, pH/pOH calculations, salt hydrolysis, buffers, oxidation numbers and redox balancing.',
        ),
        skill(
          'cents-chem-organic-applied',
          'Organic functional groups and applied chemistry',
          'Hydrocarbons, isomerism, major organic functional groups, polymers, environmental chemistry and chemical hazard safety.',
        ),
      ],
    },
    {
      slug: 'cents-physics',
      name: 'Physics',
      sectionKey: 'physics',
      description: 'The five topic nuclei of CISIA’s CEnT-S Physics syllabus.',
      officialShare: '5 of 65 questions',
      source: CISIA_CENT_S_STRUCTURE,
      skills: [
        skill(
          'cents-phys-quantities-vectors',
          'Physical quantities, units and vectors',
          'SI base and derived units, dimensional checks, scientific notation, and 2D/3D vector components, dot products and cross products.',
        ),
        skill(
          'cents-phys-kinematics',
          'Point-particle kinematics',
          'Uniform and uniformly accelerated linear motion, free fall, projectile trajectories, uniform circular motion and relative velocity.',
        ),
        skill(
          'cents-phys-dynamics-energy',
          'Dynamics, work, momentum and mechanical energy',
          'Newton’s laws, friction, inclined planes, Hooke’s law, impulse and momentum, work, power and conservation of mechanical energy.',
        ),
        skill(
          'cents-phys-fluids-thermo',
          'Fluid mechanics and thermodynamics',
          'Pascal, Stevin and Archimedes laws, continuity and Bernoulli equations, calorimetry, ideal gases, and the first and second laws of thermodynamics.',
        ),
        skill(
          'cents-phys-electromagnetism-waves',
          'Electromagnetism, DC circuits, optics and waves',
          'Coulomb’s law, electric field and potential, Ohm’s law and resistor networks, Joule power, magnetic forces, wave speed, sound and Snell’s law.',
        ),
      ],
    },
  ],

  blueprints: sectionedBlueprints({
    examLabel: 'CEnT-S',
    sections: SECTIONS,
    diagnosticPerSection: 2,
    diagnosticSecondsPerItem: 180,
    responseTypes: ['single_select'],
    simulationFidelityNote:
      'Matches the CEnT-S structure CISIA publishes for 2026/27: six sections in order - Reading and comprehension 10 in 30 minutes, Mathematics 15 in 30, Reasoning on texts and data 15 in 30, Biology 10 in 20, Chemistry 10 in 20, Physics 5 in 10 - 65 five-option questions in 140 minutes, in English, +1 / 0 / -0.25 raw scoring, no calculator, and no return to a closed section. What differs: our questions are original, not from CISIA’s reserved bank, and their difficulty is editorial; CISIA does not state whether moving back within an open section is permitted, so we allow movement inside the open section; and we report raw scores only, because CISIA’s normalised score depends on live macro-period cohort ease coefficients.',
    timedFidelityNote: (s) =>
      `The published length and clock of the CEnT-S ${s.name} section, in English, with CISIA’s +1 / 0 / -0.25 raw scoring and no calculator. Our questions are original and their difficulty is editorial; moving back within the open section is allowed here, a detail CISIA does not specify.`,
    diagnosticFidelityNote:
      'A short 12-question skill check - two questions from each of the six CEnT-S sections - timed generously at 3 minutes per question with free navigation. It identifies weak sections before you study; it does not predict a CISIA raw or normalised score.',
    practiceFidelityNote:
      'A study tool, not a reproduction of test day: untimed, free navigation, and whatever CEnT-S section, topic and difficulty you choose.',
  }),

  choiceOptions: {
    count: 5,
    basis: 'published',
    note: 'CISIA Rules-CEnT.pdf, Art. 1.2.1: five answer options (A-E), only one correct, in English.',
  },
  scoring: {
    pointsCorrect: 1,
    pointsIncorrect: -0.25,
    pointsOmitted: 0,
    multiSelectGrading: 'all_or_nothing',
    officialScale: {
      label: 'CEnT-S raw (non-normalised) score out of 65',
      min: -16.25,
      max: 65,
      increment: 0.25,
      note: 'CISIA awards 1 point for each correct answer, 0 for each unanswered question and -0.25 for each wrong answer across 65 questions (Rules-CEnT.pdf, Art. 1.3). At the end of each macro-period CISIA also publishes a normalised score adjusted by form-specific item ease coefficients (Art. 1.4), which cannot be computed outside a live CISIA cohort.',
    },
    scaledEstimate: {
      enabled: false,
      reason:
        'CISIA’s normalised score adds a per-section correction factor computed from the empirical ease coefficients of the items administered across all candidates in that macro-period (Rules-CEnT.pdf, Art. 1.4). Because those cohort coefficients do not exist for practice items, no normalised score estimate is shown.',
    },
    rawProjection: {
      scoredItems: 65,
      reportFactor: 1,
      thresholds: [],
      noThresholdReason:
        'CISIA sets no national pass mark for the CEnT-S. Each university states in its call for applications (bando) which sections count, how they are weighted, whether it uses the raw or normalised score, and any minimum threshold or OFA requirement.',
      conditions: '65 five-option questions across six separately timed sections, 140 minutes total, in English, no calculator or other aids',
      caveats: [
        'This is the raw (+1 / 0 / -0.25) total out of 65, not CISIA’s macro-period normalised score.',
        'Many degree programmes weight only selected sections (for example Mathematics, Reasoning and Physics for engineering, or Biology and Chemistry for life sciences and pharmacy), so two candidates with the same 65-item raw total can rank differently under a university’s formula.',
      ],
    },
    notes: [
      'Official raw scoring, Rules-CEnT.pdf, Art. 1.3: +1 point for each correct answer, 0 for each unanswered question, -0.25 for each wrong answer.',
      'Every question has five options in English, only one correct (Art. 1.2.1). A pure blind guess across five options has expected value 0; eliminating at least one wrong option makes guessing mathematically advantageous.',
      'Official normalised score, Art. 1.4: at the end of each of the five macro-periods, CISIA adds to each section’s raw score a correction factor equal to (number of questions in the section minus the sum of the cohort ease coefficients of the items on that form).',
      'NO NATIONAL PASS MARK: each university defines section weights, minimum thresholds and OFA rules in its own admission call (bando).',
      'Attempt limit and fee: CEnT-S may be taken at most once per macro-period (five macro-periods between November and September), in CEnT@UNI or CEnT@HOME mode, with a €55 registration fee per booking.',
    ],
  },

  capabilities: {
    fullSimulation: {
      available: true,
      note:
        'All six section counts, section clocks, five-option format, English-only delivery, no-calculator rule and +1 / 0 / -0.25 raw scoring are verified first-hand against CISIA’s 2026/27 CEnT-S pages and Rules-CEnT.pdf. Labelled an approximation because our questions are original, CISIA does not state whether movement within an open section is permitted, and CISIA’s cohort-normalised score is not modelled.',
    },
    adaptiveRouting: {
      available: false,
      reason: 'The CEnT-S is fixed-section and non-adaptive; form differences are handled post-hoc through macro-period score normalisation (Rules-CEnT.pdf, Art. 1.4).',
    },
    scaledScoreEstimate: {
      available: false,
      reason: 'CISIA’s normalised score requires live macro-period item ease coefficients across the CISIA test-taking cohort, and universities apply programme-specific section weights.',
    },
  },

  unverified: [
    'Whether candidates may move freely back to earlier questions and change answers within the currently open section before its clock expires. CISIA states explicitly that a closed section cannot be reopened; our simulation allows movement inside the open section.',
    'Whether CISIA floors negative raw or normalised section scores at zero when reporting them.',
  ],
  contentLocales: ['en'],
};
