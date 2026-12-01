import { md, type CourseSlide } from '../../../types';

export const slidesPart5: CourseSlide[] = [
  {
    page: 41,
    slug: 'cents-slide-41-water-carbs-lipids',
    unitSlug: 'biology',
    lessonSlug: 'biological-molecules-water-and-enzymes',
    title: 'Water, Carbohydrates, and Lipids in Cellular Systems',
    subtitle: 'Mastering molecular structures, glycosidic bonds, and condensation energetics for CISIA CEnT-S biology.',
    bodyMd: md`#### Molecular Architecture & Properties
- **Water Polarity**: Hydrogen bonding creates high specific heat, cohesion, and universal solvent properties.
- **Carbohydrates**: Monosaccharides polymerize via glycosidic bonds. $\alpha$-1,4 linkages form helical starch/glycogen; $\beta$-1,4 linkages form linear cellulose fibrils.
- **Lipids & Condensation**: Triglycerides combine 1 glycerol with 3 fatty acids via 3 condensation reactions, releasing 3 molecules of $H_2O$.

| Macromolecule | Primary Monomer | Key Bond Type | Biological Role |
| :--- | :--- | :--- | :--- |
| Carbohydrate | Monosaccharide | Glycosidic ($\alpha$ or $\beta$) | Energy storage & structure |
| Lipid | Fatty acid + Glycerol | Ester linkage | Membrane bilayers & storage |
| Protein | Amino acid | Peptide bond | Catalysis & signaling |
| Nucleic Acid | Nucleotide | Phosphodiester bond | Genetic information |`,
    keyBoxMd: md`**CISIA Exam Trap**: Cellulose cannot be digested by humans because our enzymes lack the specific catalytic machinery to hydrolyze $\beta$-1,4 glycosidic bonds (we only cleave $\alpha$-1,4 linkages in starch).`,
    notesMd: md`CISIA tests water properties and condensation stoichiometry directly without calculators. Count water molecules released: forming a polymer of $n$ monomers requires releasing $n-1$ molecules of water. For a triglyceride (1 glycerol + 3 fatty acids), exactly 3 condensation steps release 3 $H_2O$ molecules.`
  },
  {
    page: 42,
    slug: 'cents-slide-42-proteins-enzymes-dna-atp',
    unitSlug: 'biology',
    lessonSlug: 'biological-molecules-water-and-enzymes',
    title: 'Proteins, Enzyme Kinetics, DNA, and Cellular ATP',
    subtitle: 'Analyzing protein conformation levels, competitive vs non-competitive inhibition, and nucleic acid base-pairing rules.',
    bodyMd: md`#### Protein Folding & Enzyme Catalysis
- **Protein Structure**: Primary (peptide sequence), Secondary ($\alpha$-helix and $\beta$-sheet via hydrogen bonds), Tertiary (R-group disulfide bridges, hydrophobic interactions), Quaternary (multi-subunit assembly).
- **Enzyme Inhibition**: Competitive inhibitors bind active site (raising $K_m$, unchanged $V_{\mathrm{max}}$); non-competitive bind allosteric site (lowering $V_{\mathrm{max}}$, unchanged $K_m$).
- **Nucleic Acids & ATP**: Chargaff rule states $A = T$ and $G = C$ in double-stranded DNA. ATP stores chemical energy in high-energy phosphoanhydride bonds between phosphate groups.

| Inhibition Type | Binds To | Effect on $K_m$ | Effect on $V_{\mathrm{max}}$ |
| :--- | :--- | :--- | :--- |
| Competitive | Active Site | Increases | Unchanged |
| Non-Competitive | Allosteric Site | Unchanged | Decreases |`,
    keyBoxMd: md`**Core Formula & Rule**: Enzyme saturation kinetics follow $v = \frac{V_{\mathrm{max}}[S]}{K_m + [S]}$. A competitive inhibitor increases $K_m$, requiring higher substrate concentration to reach half-maximal velocity.`,
    notesMd: md`In 2 minutes without a calculator, CISIA tests Chargaff's rules: if a DNA sample contains $22\%$ adenine, it must contain $22\%$ thymine, leaving $56\%$ split equally between guanine ($28\%$) and cytosine ($28\%$). Remember that RNA substitutes uracil for thymine.`
  },
  {
    page: 43,
    slug: 'cents-slide-43-cells-organelles-transport',
    unitSlug: 'biology',
    lessonSlug: 'cell-structure-membranes-and-bioenergetics',
    title: 'Cellular Architecture, Organelles, and Membrane Transport',
    subtitle: 'Comparing prokaryotic and eukaryotic compartments, secretory pathway trafficking, and passive vs active transport mechanisms.',
    bodyMd: md`#### Eukaryotic Compartments & Transport
- **Organelle Specialization**: Nucleus (DNA storage/transcription), Rough ER (protein synthesis), Golgi apparatus (modification/sorting), Lysosome (acidic degradation), Mitochondria (ATP synthesis).
- **Secretory Pathway**: Protein flows from Rough ER $\to$ Transport Vesicle $\to$ Cis Golgi $\to$ Trans Golgi $\to$ Secretory Vesicle $\to$ Plasma Membrane.
- **Membrane Transport**: Simple diffusion (small uncharged molecules), facilitated diffusion (channels/carriers), active transport (primary $Na^+\text{-}K^+$ ATPase pump moving ions against gradients).

| Transport Mechanism | Energy Source ($\text{ATP}$) | Direction | Example |
| :--- | :--- | :--- | :--- |
| Simple Diffusion | None (Entropy) | Down Gradient | $O_2, CO_2$ |
| Facilitated Diffusion | None | Down Gradient | Glucose via GLUT |
| Primary Active Transport | Required ($\text{ATP}$) | Against Gradient | $Na^+\text{-}K^+$ Pump |`,
    keyBoxMd: md`**CISIA Exam Rule**: Active transport requires direct metabolic energy (ATP) to move solutes against their electrochemical gradient, whereas osmosis and facilitated diffusion are strictly passive.`,
    notesMd: md`CISIA frequently asks about animal cells placed in hypertonic versus hypotonic solutions. In a hypertonic medium, water rushes out and the cell crenates (shrivels); in a hypotonic medium, water rushes in and animal cells lyse (burst), while plant cells become turgid.`
  },
  {
    page: 44,
    slug: 'cents-slide-44-bioenergetics-glycolysis-krebs-photosynthesis',
    unitSlug: 'biology',
    lessonSlug: 'cell-structure-membranes-and-bioenergetics',
    title: 'Cellular Respiration, Fermentation, and Photosynthesis',
    subtitle: 'Tracing electron flow, ATP yields across glycolysis, Krebs cycle, oxidative phosphorylation, and light reactions.',
    bodyMd: md`#### Metabolic Pathways & Energy Yields
- **Glycolysis**: Occurs in cytoplasm; yields net $2\text{ ATP}$ and $2\text{ NADH}$ per glucose without requiring $O_2$.
- **Krebs Cycle & ETC**: Mitochondrial matrix and inner membrane; oxidative phosphorylation generates approximately $30\text{-}32\text{ ATP}$ per glucose via chemiosmosis.
- **Photosynthesis**: Light-dependent reactions produce $ATP$ and $NADPH$ in thylakoids; Calvin cycle fixes $CO_2$ in stroma using $RuBisCO$.

| Pathway | Primary Location | Key Inputs | Net Products |
| :--- | :--- | :--- | :--- |
| Glycolysis | Cytoplasm | Glucose, $NAD^+$ | $2\text{ ATP}, 2\text{ NADH}, 2\text{ Pyruvate}$ |
| Krebs Cycle | Mitochondrial Matrix | Acetyl-CoA, $NAD^+, FAD$ | $CO_2, NADH, FADH_2, ATP$ |
| Calvin Cycle | Chloroplast Stroma | $CO_2, ATP, NADPH$ | G3P (Glucose precursor) |`,
    keyBoxMd: md`**Chemiosmosis Rule**: Proton ($H^+$) translocation into the intermembrane space creates an electrochemical gradient. Protons flow back through ATP synthase to drive phosphorylation of ADP to ATP.`,
    notesMd: md`When evaluating aerobic respiration totals on CISIA, remember that prokaryotes yield slightly more ATP (around $32$) because they lack mitochondria and do not expend energy shuttling cytoplasmic NADH across mitochondrial membranes.`
  },
  {
    page: 45,
    slug: 'cents-slide-45-cell-division-dna-replication-expression',
    unitSlug: 'biology',
    lessonSlug: 'cell-division-dna-and-mendelian-inheritance',
    title: 'Cell Cycle, Meiosis, Replication, and Protein Synthesis',
    subtitle: 'Tracking ploidy and chromatid counts across mitosis and meiosis, alongside DNA transcription and translation mechanics.',
    bodyMd: md`#### Genetic Continuity & Central Dogma
- **Cell Cycle Dynamics**: Interphase ($G_1, S, G_2$) prepares for division. S-phase doubles DNA content (from $2c$ to $4c$ while ploidy remains $2n$).
- **Mitosis vs Meiosis**: Mitosis produces $2\text{ somatic diploid cells}(\text{identical}, 2n, 2c)$; Meiosis produces $4\text{ haploid gametes}(\text{recombinant}, n, c)$.
- **Central Dogma**: DNA is transcribed into mRNA in the nucleus by RNA polymerase; mRNA is translated into polypeptide chains at ribosomes using tRNA anticodons.

| Stage / Process | Chromosome Ploidy ($\text{n}$) | DNA Content ($\text{c}$) | Key Event |
| :--- | :--- | :--- | :--- |
| $G_1$ Phase | $2n$ | $2c$ | Normal cellular metabolism |
| $G_2$ Phase | $2n$ | $4c$ | Post-replication checkpoint |
| Post-Meiosis I | $n$ | $2c$ | Homologous chromosomes separate |
| Post-Meiosis II | $n$ | $c$ | Sister chromatids separate |`,
    keyBoxMd: md`**CISIA Exam Trap**: Meiosis I is reductional (separating homologous pairs, reducing ploidy from $2n$ to $n$), whereas Meiosis II is equational (separating sister chromatids, analogous to mitosis).`,
    notesMd: md`To solve ploidy questions in under 2 minutes, remember: ploidy ($n$) counts distinct chromosome sets, while $c$ counts total DNA mass/chromatids. After S phase and before Anaphase I, a human cell has $46$ chromosomes but $92$ chromatids ($2n, 4c$).`
  },
  {
    page: 46,
    slug: 'cents-slide-46-mendelian-genetics-pedigrees-mutations',
    unitSlug: 'biology',
    lessonSlug: 'cell-division-dna-and-mendelian-inheritance',
    title: 'Mendelian Inheritance, Codominance, Pedigrees, and Mutations',
    subtitle: 'Solving monohybrid/dihybrid crosses, ABO blood groups, X-linked inheritance patterns, and genomic mutation types.',
    bodyMd: md`#### Transmission Genetics & Mutation
- **Mendelian Ratios**: Monohybrid cross ($Aa \times Aa$) yields $3:1$ phenotypic and $1:2:1$ genotypic ratios. Dihybrid cross yields $9:3:3:1$.
- **ABO Blood Groups**: Alleles $I^A$ and $I^B$ are codominant; both are completely dominant over $i$. Type AB is $I^A I^B$, Type O is $ii$.
- **X-Linked Pedigrees**: Affected males pass trait to all daughters (carriers) but never sons. Females manifest X-linked recessive traits only if homozygous.

| Cross Type | Parental Genotypes | Offspring Phenotypic Ratio |
| :--- | :--- | :--- |
| Monohybrid | $Aa \times Aa$ | $3:1$ |
| Dihybrid | $AaBb \times AaBb$ | $9:3:3:1$ |
| Test Cross | $Aa \times aa$ | $1:1$ |
| Incomplete Dominance | $Rr \times Rr$ | $1:2:1$ (Intermediate phenotype) |`,
    keyBoxMd: md`**Pedigree Recognition Rule**: X-linked recessive traits skip generations and predominantly affect males. If an affected father has unaffected daughters, the trait cannot be X-linked recessive.`,
    notesMd: md`When calculating probability for independent Mendelian events, multiply individual probabilities ($\text{AND rule}$). For mutually exclusive outcomes, add them ($\text{OR rule}$). For instance, the probability of two heterozygous parents having two affected children for an autosomal recessive trait is $(\frac{1}{4}) \times (\frac{1}{4}) = \frac{1}{16}$.`
  },
  {
    page: 47,
    slug: 'cents-slide-47-plant-biology-vascular-tissues-transpiration',
    unitSlug: 'biology',
    lessonSlug: 'plant-biology-ecosystems-and-nutrient-cycles',
    title: 'Plant Vascular Tissues, Stomata, and Transpiration',
    subtitle: 'Examining xylem vs phloem transport mechanics, stomatal guard cell regulation, and autotrophic plant nutrition.',
    bodyMd: md`#### Plant Anatomy & Physiology
- **Vascular Tissues**: Xylem transports water and inorganic ions unidirectionally upward via transpiration pull and root pressure; Phloem transports organic sugars bidirectionally via pressure-flow.
- **Stomatal Regulation**: Potassium ions ($K^+$) pumped into guard cells lower water potential, water enters osmotically, cells swell, and the stroma pore opens.
- **Autotrophic Nutrition**: Plants convert light energy, $CO_2$, and $H_2O$ into glucose and $O_2$ through oxygenic photosynthesis.

| Tissue Type | Principal Transported Substance | Direction of Flow | Driving Force |
| :--- | :--- | :--- | :--- |
| Xylem | Water & Minerals | Unidirectional (Roots $\to$ Leaves) | Transpiration Pull / Cohesion |
| Phloem | Sucrose & Hormones | Bidirectional (Source $\to$ Sink) | Pressure-Flow Hypothesis |`,
    keyBoxMd: md`**CISIA Exam Trap**: Xylem is composed of dead, hollow lignified cells (tracheids and vessel elements) at functional maturity, whereas phloem consists of living sieve-tube elements supported by companion cells.`,
    notesMd: md`CISIA tests transpiration pull: water molecules form an unbroken hydrogen-bonded column from roots to leaves. When water evaporates from leaf mesophyll cells (transpiration), negative tension pulls water upward without requiring plant metabolic ATP.`
  },
  {
    page: 48,
    slug: 'cents-slide-48-ecosystems-trophic-pyramids-biogeochemical-cycles',
    unitSlug: 'biology',
    lessonSlug: 'plant-biology-ecosystems-and-nutrient-cycles',
    title: 'Ecosystems, Trophic Energy Pyramids, and Nutrient Cycles',
    subtitle: 'Analyzing the 10% ecological energy transfer law, population interactions, and carbon/nitrogen biogeochemical cycles.',
    bodyMd: md`#### Ecology & Biogeochemical Flow
- **Trophic Pyramids**: Only about $10\%$ of energy is transferred from one trophic level to the next due to metabolic heat loss, respiration, and unconsumed biomass.
- **Population Interactions**: Mutualism ($+/+$), Commensalism ($+/0$), Parasitism/Predation ($+/-$), Competition ($-/-$).
- **Nutrient Cycles**: Carbon cycles via photosynthesis and respiration; Nitrogen cycles via nitrogen-fixing bacteria ($N_2 \to NH_3$), nitrification, and denitrification.

| Ecological Interaction | Species 1 Effect | Species 2 Effect | Example |
| :--- | :--- | :--- | :--- |
| Mutualism | Positive ($+$) | Positive ($+$) | Mycorrhizal fungi & plant roots |
| Commensalism | Positive ($+$) | Neutral ($0$) | Barnacles on whales |
| Parasitism / Predation | Positive ($+$) | Negative ($-$) | Ticks on mammals |
| Competition | Negative ($-$) | Negative ($-$) | Lions and hyenas |`,
    keyBoxMd: md`**Ecological Rule**: Because energy pyramids lose $90\%$ of energy per trophic level, food chains are strictly limited in length (rarely exceeding 4 to 5 trophic levels).`,
    notesMd: md`For quantitative energy problems on CISIA: if primary producers contain $10,000\text{ kcal}$ of energy, primary consumers receive $1,000\text{ kcal}$, secondary consumers receive $100\text{ kcal}$, and tertiary consumers receive only $10\text{ kcal}$. Always multiply or divide by $0.10$ per trophic jump.`
  },
  {
    page: 49,
    slug: 'cents-slide-49-human-anatomy-circulatory-respiratory-nephron',
    unitSlug: 'biology',
    lessonSlug: 'human-anatomy-organ-systems-and-homeostasis',
    title: 'Human Circulatory, Respiratory, and Renal Excretory Systems',
    subtitle: 'Tracing blood flow through heart chambers, gas exchange dynamics, and nephron filtration/reabsorption mechanisms.',
    bodyMd: md`#### Human Physiology & Homeostasis
- **Cardiovascular Circuit**: Body $\to$ Vena Cava $\to$ Right Atrium $\to$ Right Ventricle $\to$ Pulmonary Artery $\to$ Lungs $\to$ Pulmonary Vein $\to$ Left Atrium $\to$ Left Ventricle $\to$ Aorta $\to$ Body.
- **Respiratory Gas Exchange**: $O_2$ diffuses down partial pressure gradients from alveoli into pulmonary capillaries; $CO_2$ diffuses in reverse.
- **Nephron Function**: Glomerular filtration separates plasma; proximal convoluted tubule reabsorbs glucose and amino acids; Loop of Henle establishes osmotic gradients; collecting duct adjusts water reabsorption via ADH.

| Organ System | Key Structure | Primary Physiological Function |
| :--- | :--- | :--- |
| Circulatory | Left Ventricle | Pumps oxygenated blood into systemic aorta |
| Respiratory | Alveoli | Site of passive gas exchange by diffusion |
| Renal | Loop of Henle | Generates medullary osmotic gradient for urine concentration |
| Digestive | Villi / Microvilli | Maximizes surface area for nutrient absorption |`,
    keyBoxMd: md`**CISIA Exam Trap**: Pulmonary arteries carry deoxygenated blood away from the heart to the lungs, while pulmonary veins carry oxygenated blood from the lungs back to the heart (reversing the usual artery/vein oxygen rule).`,
    notesMd: md`When CISIA asks about the nephron, remember that glucose is normally 100% reabsorbed in the proximal convoluted tubule via active cotransport. The presence of glucose in urine is a classic diagnostic indicator of diabetes mellitus.`
  },
  {
    page: 50,
    slug: 'cents-slide-50-nervous-endocrine-immune-muscle',
    unitSlug: 'biology',
    lessonSlug: 'human-anatomy-organ-systems-and-homeostasis',
    title: 'Nervous Action Potentials, Endocrine Feedback, and Immunity',
    subtitle: 'Mastering resting potentials, positive/negative endocrine feedback, adaptive immunity, and sliding filament muscle contraction.',
    bodyMd: md`#### Regulatory & Effector Systems
- **Action Potential**: Resting potential ($-70\text{ mV}$) $\to$ Depolarization ($Na^+$ influx) $\to$ Repolarization ($K^+$ efflux) $\to$ Hyperpolarization.
- **Endocrine Feedback**: Negative feedback maintains homeostasis (e.g., thyroid hormones inhibiting TSH); positive feedback amplifies responses (e.g., oxytocin during childbirth).
- **Immune & Muscular**: B-lymphocytes produce antibodies (humoral immunity); T-cells destroy infected cells (cell-mediated). Muscle contraction uses sliding actin-myosin filaments driven by $Ca^{2+}$ and $ATP$.

| System Mechanism | Key Component | Regulatory Role |
| :--- | :--- | :--- |
| Nervous Action | $Na^+\text{-}K^+$ Voltage Gates | Rapid electrical signal transmission |
| Endocrine Feedback | Hypothalamus / Pituitary | Hormonal homeostasis and metabolic control |
| Adaptive Immunity | B & T Lymphocytes | Pathogen-specific antigen recognition and defense |
| Muscle Contraction | Sarcomere ($Ca^{2+}, ATP$) | Myosin heads pulling actin filaments |`,
    keyBoxMd: md`**Sliding Filament Rule**: Muscle contraction shortens the sarcomere (H-zone and I-band shrink; A-band remains constant) as myosin heads bind actin, swivel via ATP hydrolysis, and slide filaments inward.`,
    notesMd: md`In 2 minutes without calculators, CISIA tests action potential ion movements: depolarization is caused by the rapid opening of voltage-gated sodium channels ($Na^+$ enters the cell), while repolarization is driven by the opening of voltage-gated potassium channels ($K^+$ exits).`
  }
];
