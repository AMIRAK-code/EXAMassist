import { md, type Unit } from '../../../types';

export const biologyUnit: Unit = {
  slug: 'biology',
  title: 'Biology',
  summary: 'Ten questions in 20 minutes across biological molecules, cell structure and bioenergetics, division and inheritance, plant biology and ecology, and human physiology.',
  lessons: [
    {
      slug: 'biological-molecules-water-and-enzymes',
      title: 'Biological molecules, water properties and enzymes',
      summary: 'Master macromolecule structures, water hydrogen bonding properties, and enzyme kinetics without calculators.',
      minutes: 18,
      objectives: [
        'Identify monomer units and glycosidic, peptide, and phosphodiester linkages in biomolecules.',
        'Explain water thermal capacity, cohesion, and solvent characteristics via hydrogen bonding.',
        'Analyze enzyme catalysis, activation energy lowering, and competitive versus non-competitive inhibition.'
      ],
      teachMd: md`
### Structure and function of biological macromolecules

Living systems are constructed from four major classes of biological macromolecules: carbohydrates, lipids, proteins, and nucleic acids. Each class is built from specific monomer subunits joined by condensation (dehydration synthesis) reactions that release water molecules, and they are broken down by hydrolysis reactions that consume water.

Carbohydrates serve as energy sources and structural supports. Monosaccharides such as glucose ($\text{C}_6\text{H}_{12}\text{O}_6$) polymerize via glycosidic bonds ($\alpha\text{-1,4}$ and $\alpha\text{-1,6}$ in glycogen and starch; $\beta\text{-1,4}$ in cellulose). Lipids are hydrophobic molecules lacking true repeating polymers; triglycerides consist of glycerol esterified to three fatty acids, phospholipids form bilayers with polar phosphate heads and non-polar tails, and steroids feature four fused carbon rings.

Proteins are polymers of amino acids linked by peptide bonds between the amino nitrogen and carboxyl carbon. Each amino acid possesses a central alpha carbon bonded to an amino group ($\text{-NH}_2$), a carboxyl group ($\text{-COOH}$), a hydrogen atom, and a variable side chain ($\text{R}$ group). Nucleic acids (DNA and RNA) consist of nucleotide monomers containing a pentose sugar, a phosphate group, and a nitrogenous base (adenine, thymine, cytosine, guanine, uracil), linked by phosphodiester bonds forming a $5'\text{ to }3'$ backbone.

| Macromolecule | Primary Monomer | Characteristic Linkage | Principal Biological Role |
| :--- | :--- | :--- | :--- |
| Carbohydrate | Monosaccharide | Glycosidic bond | Energy storage and cell wall structure |
| Lipid | Fatty acid & Glycerol | Ester bond | Membrane integrity and long-term energy |
| Protein | Amino acid | Peptide bond | Catalysis, transport, and structural support |
| Nucleic Acid | Nucleotide | Phosphodiester bond | Genetic information storage and transmission |

### Unique physicochemical properties of water

Water ($\text{H}_2\text{O}$) is the biological medium of life, exhibiting exceptional properties due to its molecular polarity and extensive hydrogen bonding network. Oxygen is significantly more electronegative than hydrogen, pulling shared electrons closer and creating a permanent dipole with a partial negative charge on oxygen and partial positive charges on hydrogens.

Each water molecule can form up to four hydrogen bonds with neighboring molecules. This high degree of hydrogen bonding imparts:
1. High specific heat capacity: Water absorbs large amounts of thermal energy with minimal temperature change, stabilizing cellular and global environments.
2. High latent heat of vaporization: Sweating and transpiration provide efficient cooling as hydrogen bonds break during phase change.
3. Cohesion and adhesion: Water molecules cohere via hydrogen bonds (creating surface tension) and adhere to hydrophilic surfaces (enabling capillary action in xylem).
4. Universal solvent action: Polar and ionic solutes dissolve readily as water hydration shells surround and separate ions.

### Enzyme catalysis and inhibition mechanisms

Enzymes are biological catalysts (predominantly globular proteins, occasionally catalytic RNA ribozymes) that accelerate chemical reactions without being consumed. They function by lowering the activation energy ($E_a$) barrier of a reaction, thereby increasing reaction rates by orders of magnitude under physiological temperature and pH.

The substrate binds to the enzyme active site through non-covalent interactions, forming an enzyme-substrate complex. The induced fit model describes how the enzyme undergoes a conformational change upon substrate binding to optimize transition-state stabilization. Enzyme activity is regulated by environmental factors (temperature and pH extremes denature proteins by disrupting tertiary structure) and by specific inhibitors:
- Competitive inhibitors resemble the substrate and reversibly bind the active site, increasing the apparent $K_m$ while leaving $V_{\max}$ unchanged.
- Non-competitive (allosteric) inhibitors bind an alternate site, inducing a conformational change that reduces $V_{\max}$ without altering substrate $K_m$.
      `,
      examples: [
        {
          id: 'example-enzyme-inhibition',
          title: 'Identifying competitive versus non-competitive inhibition',
          problemMd: md`An enzymatic assay is conducted with and without an inhibitor. In the presence of inhibitor X, the maximum reaction velocity ($V_{\max}$) remains constant while the Michaelis constant ($K_m$) increases. What type of inhibitor is X, and how does it interact with the enzyme?`,
          steps: [
            md`Analyze the kinetic parameters: $V_{\max}$ unchanged indicates that high substrate concentrations can outcompete the inhibitor.`,
            md`Observe that $K_m$ increases, meaning a higher substrate concentration is required to reach half-maximal velocity.`,
            'Conclude that inhibitor X is a competitive inhibitor that binds directly to the active site.',
            'Select the correct mechanism: reversible active-site occupation that can be overcome by adding excess substrate.'
          ],
          answerMd: md`Inhibitor X is a competitive inhibitor. The unchanged $V_{\max}$ proves it does not destroy catalytic turnover, and the elevated $K_m$ confirms active-site competition. A common error is confusing it with non-competitive inhibition, which depresses $V_{\max}$ because allosteric binders cannot be outcompeted by excess substrate.`
        },
        {
          id: 'example-water-bonds',
          title: 'Calculating hydrogen bonding capacity in water clusters',
          problemMd: md`Consider a cluster of 5 water molecules interacting in liquid phase. Assuming ideal tetrahedral coordination geometry where each molecule can participate in hydrogen bonding as both donor and acceptor, what is the maximum total number of distinct intermolecular hydrogen bonds formed within this closed cluster?`,
          steps: [
            'Each water molecule possesses two hydrogen atoms (potential donors) and two lone pairs on oxygen (potential acceptors).',
            'An intermolecular hydrogen bond requires one donor and one acceptor between two distinct molecules.',
            md`For $n$ molecules, evaluate the maximum pairwise interactions without double-counting, respecting valence limits.`,
            'Calculate total possible directed bonds or apply coordination models to verify that each water molecule averages up to 4 hydrogen bonds.'
          ],
          answerMd: md`Water molecules form a dynamic network where each molecule averages up to 4 hydrogen bonds. A common error is counting covalent bonds or assuming only one bond per molecule, ignoring the dual donor-acceptor capability of water.`
        }
      ],
      traps: [
        {
          title: md`Confusing $\alpha$ and $\beta$ glycosidic linkages`,
          md: md`Students frequently confuse starch ($\alpha\text{-1,4}$ linkages digestible by humans) with cellulose ($\beta\text{-1,4}$ linkages indigestible by humans). Remember that $\beta$-linkages require specific cellulase enzymes possessed by symbionts, not mammalian amylases.`
        },
        {
          title: 'Misinterpreting non-competitive inhibition on graphs',
          md: md`Do not assume all inhibitors lower $V_{\max}$. Competitive inhibitors shift the Lineweaver-Burk x-intercept ($-\frac{1}{K_m}$) closer to the origin while keeping the y-intercept ($\frac{1}{V_{\max}}$) fixed.`
        }
      ],
      check: [
        {
          id: 'check-bio-1',
          title: 'Macromolecule bond identification',
          topic: 'Biological Molecules',
          stemMd: md`Which chemical bond holds successive amino acids together in the primary structure of a polypeptide chain?`,
          options: [
            { id: 'A', text: 'Phosphodiester bond', note: 'Phosphodiester bonds link nucleotide monomers in DNA and RNA backbones, not amino acids.' },
            { id: 'B', text: 'Glycosidic bond', note: 'Glycosidic bonds covalently link monosaccharide units in carbohydrates such as disaccharides and polysaccharides.' },
            { id: 'C', text: 'Peptide bond', note: '' },
            { id: 'D', text: 'Ester bond', note: 'Ester bonds join fatty acids to glycerol backbones in triglycerides and phospholipids.' },
            { id: 'E', text: 'Hydrogen bond', note: 'Hydrogen bonds stabilize secondary and tertiary protein structures (alpha helices and beta sheets) rather than primary peptide linkages.' }
          ],
          answer: 'C',
          workingMd: md`Amino acids polymerize through condensation reactions where the $\alpha$-carboxyl group of one amino acid reacts with the $\alpha$-amino group of the next, releasing water and forming a covalent amide bond known as a peptide bond ($\text{-CO-NH-}$).`,
          lesson: 'Peptide bonds link amino acids in proteins, whereas phosphodiester bonds link nucleotides and glycosidic bonds link sugars.'
        },
        {
          id: 'check-bio-2',
          title: 'Enzyme kinetics parameter shift',
          topic: 'Enzymes',
          stemMd: md`What kinetic effect does a pure competitive inhibitor exert on an enzyme-catalyzed reaction?`,
          options: [
            { id: 'A', text: 'Decreases Vmax and increases Km', note: 'Decreasing Vmax combined with increasing Km describes mixed or non-competitive inhibition, not pure competitive inhibition.' },
            { id: 'B', text: 'Increases Km while leaving Vmax unchanged', note: '' },
            { id: 'C', text: 'Decreases both Vmax and Km', note: 'Pure competitive inhibition does not decrease Vmax; maximum velocity remains reachable at high substrate concentrations.' },
            { id: 'D', text: 'Decreases Vmax while leaving Km unchanged', note: 'Decreasing Vmax with an unchanged Km describes pure non-competitive inhibition.' },
            { id: 'E', text: 'Increases both Vmax and Km', note: 'Competitive inhibition increases the apparent Km because more substrate is required to reach half-maximal velocity, but Vmax remains constant.' }
          ],
          answer: 'B',
          workingMd: md`A competitive inhibitor reversibly binds the active site. Because it can be outcompeted by high substrate concentrations, $V_{\max}$ is unaffected. However, a higher substrate concentration is required to achieve $0.5 V_{\max}$, meaning $K_m$ increases ($K_{m,\text{app}} > K_m$).`,
          lesson: 'Competitive inhibitors increase Km without altering Vmax because excess substrate overcomes active site blockade.'
        },
        {
          id: 'check-bio-3',
          title: 'Water thermal properties',
          topic: 'Water',
          stemMd: md`Which property of water is primarily responsible for its ability to moderate environmental temperatures and stabilize cellular contents?`,
          options: [
            { id: 'A', text: 'High specific heat capacity resulting from extensive hydrogen bonding', note: '' },
            { id: 'B', text: 'Low molecular weight allowing rapid vapor diffusion', note: 'Low molecular weight alone does not explain thermal stabilization; hydrogen bonding is the critical driver.' },
            { id: 'C', text: 'Non-polar covalent bonding structure', note: 'Water is famously polar, not non-polar; its polarity drives its solvent and hydrogen-bonding characteristics.' },
            { id: 'D', text: 'High compressibility under atmospheric pressure', note: 'Water is virtually incompressible, which is distinct from its thermal heat capacity.' },
            { id: 'E', text: 'Low boiling point relative to molecular hydrides', note: md`Water has an unusually high boiling point ($100\ ^\circ\text{C}$) compared to similar hydrides like $\text{H}_2\text{S}$ due to hydrogen bonding.` }
          ],
          answer: 'A',
          workingMd: md`Water has a high specific heat capacity ($\approx 4.184\ \text{J}/(\text{g}\cdot^\circ\text{C})$) because a substantial fraction of thermal energy input must first break intermolecular hydrogen bonds before increasing kinetic motion and temperature.`,
          lesson: 'Extensive hydrogen bonding gives water an exceptionally high specific heat capacity, stabilizing temperatures.'
        }
      ],
      takeaways: [
        'Macromolecules form via condensation and break via hydrolysis.',
        'Water hydrogen bonding creates high specific heat, cohesion, and solvent power.',
        'Enzymes lower activation energy; competitive inhibitors raise apparent Km.',
        'Protein structure spans primary peptide chains to quaternary subunit assemblies.'
      ],
      flashcards: [
        {
          front: md`What is the difference between $\alpha\text{-1,4}$ and $\beta\text{-1,4}$ glycosidic linkages?`,
          back: md`$\alpha\text{-1,4}$ linkages (in starch/glycogen) form helical structures digestible by humans; $\beta\text{-1,4}$ linkages (in cellulose) form rigid fibers requiring specialized microbial enzymes to digest.`
        },
        {
          front: md`How do competitive and non-competitive inhibitors affect $V_{\max}$ and $K_m$?`,
          back: md`Competitive inhibitors increase $K_m$ and leave $V_{\max}$ unchanged. Non-competitive inhibitors decrease $V_{\max}$ and leave $K_m$ unchanged.`
        },
        {
          front: md`What chemical bond joins nucleotides in a nucleic acid strand?`,
          back: md`Phosphodiester bonds joining the $3'\text{-carbon}$ of one pentose sugar to the $5'\text{-carbon}$ of the next via a phosphate group.`
        },
        {
          front: md`Why does water possess an unusually high boiling point for its molecular weight?`,
          back: md`Extensive intermolecular hydrogen bonding requires significant thermal energy input to separate molecules into the gas phase.`
        },
        {
          front: md`What is the role of an enzyme in a biochemical reaction?`,
          back: md`It accelerates the reaction rate by lowering the activation energy barrier without altering the overall Gibbs free energy change ($\Delta G$).`
        }
      ],
      practice: { examKey: 'cent-s', domain: 'cents-biology', skill: 'cents-bio-molecules' },
      review: { aiAssisted: true, independentCheckOn: '2026-12-01', expertReview: null }
    },
    {
      slug: 'cell-structure-membranes-and-bioenergetics',
      title: 'Cells, membrane transport, respiration and plastids',
      summary: 'Explore prokaryotic and eukaryotic organelles, fluid mosaic membrane transport, cellular respiration, and photosynthesis.',
      minutes: 18,
      objectives: [
        'Compare prokaryotic and eukaryotic cell organization and membrane-bound organelle functions.',
        'Distinguish passive diffusion, facilitated diffusion, and active transport across biological membranes.',
        'Trace energy flow through glycolysis, the Krebs cycle, oxidative phosphorylation, and photosynthesis.'
      ],
      teachMd: md`
### Prokaryotic and eukaryotic cell architecture

All living cells are classified into prokaryotes (Bacteria and Archaea) and eukaryotes (Protists, Fungi, Plants, and Animals). Prokaryotic cells lack a true membrane-bound nucleus; their circular DNA resides unbound in a nucleoid region, and they lack membrane-bound organelles such as mitochondria, endoplasmic reticulum, or Golgi apparatus. Their ribosomes are smaller ($70\text{S}$).

Eukaryotic cells feature a membrane-enclosed nucleus containing linear chromosomes organized with histone proteins, an extensive endomembrane system, and energy-transducing organelles. Key eukaryotic structures include:
- Nucleus: Repository of genetic material and site of transcription and ribosomal subunit assembly.
- Endoplasmic Reticulum (ER): Rough ER studded with ribosomes synthesizes membrane and secretory proteins; smooth ER synthesizes lipids and detoxifies xenobiotics.
- Golgi Apparatus: Modifies, sorts, and packages proteins received from the rough ER into vesicles for targeted transport.
- Mitochondria: Sites of aerobic cellular respiration and ATP generation via the citric acid cycle and oxidative phosphorylation.
- Chloroplasts: Sites of photosynthesis in plants and algae, containing thylakoid membranes and stroma.

| Organelle / Feature | Prokaryotes | Eukaryotes |
| :--- | :--- | :--- |
| Nucleus | Absent (Nucleoid region) | Present (Double membrane) |
| Ribosomes | $70\text{S}$ ($30\text{S} + 50\text{S}$) | $80\text{S}$ ($40\text{S} + 60\text{S}$) in cytosol |
| Mitochondria | Absent | Present |
| Cell Division | Binary fission | Mitosis and meiosis |

### Membrane transport and fluid mosaic model

Biological membranes are structured as fluid lipid bilayers embedded with peripheral and integral proteins, described by the fluid mosaic model. The hydrophobic interior restricts the passage of polar molecules and ions, necessitating specialized transport mechanisms.

Transport processes are divided into passive and active categories:
1. Simple diffusion: Small uncharged molecules ($\text{O}_2$, $\text{CO}_2$) and hydrophobic solutes move directly down their electrochemical gradient without energy expenditure.
2. Facilitated diffusion: Polar molecules and ions cross down their gradient via specific transmembrane channel proteins or carrier proteins without ATP consumption.
3. Active transport: Solutes move against their electrochemical gradient using energy derived directly from ATP hydrolysis (primary active transport, e.g., $\text{Na}^+/\text{K}^+\text{-ATPase}$) or indirectly via coupled cotransport (secondary active transport using symporters or antiporters).
4. Bulk transport: Endocytosis (phagocytosis and pinocytosis) and exocytosis transport large macromolecules or particles via vesicle fusion.

### Cellular respiration and bioenergetics

Cellular respiration extracts energy from glucose to synthesize ATP through four coupled metabolic stages:
1. Glycolysis: Occurs in the cytoplasm anaerobically. One glucose molecule ($\text{C}_6$) is split into two pyruvate molecules ($\text{C}_3$), yielding a net gain of $2\ \text{ATP}$ and $2\ \text{NADH}$.
2. Pyruvate Oxidation: Pyruvate is transported into the mitochondrial matrix, converted to acetyl-CoA, releasing $\text{CO}_2$ and generating $1\ \text{NADH}$ per pyruvate.
3. Citric Acid Cycle (Krebs Cycle): Acetyl-CoA enters the mitochondrial matrix, producing $\text{CO}_2$, $3\ \text{NADH}$, $1\ \text{FADH}_2$, and $1\ \text{ATP}$ (or GTP) per turn.
4. Oxidative Phosphorylation: $\text{NADH}$ and $\text{FADH}_2$ donate high-energy electrons to the mitochondrial electron transport chain (ETC) on the inner membrane. Proton pumping creates an electrochemical gradient across the membrane. Protons flow back through ATP synthase (chemiosmosis), driving the phosphorylation of ADP to ATP, yielding approximately $32\text{-}38\ \text{ATP}$ per glucose overall.

In the absence of oxygen, cells resort to fermentation (lactic acid fermentation in animals, ethanol fermentation in yeast) to regenerate $\text{NAD}^+$ from $\text{NADH}$ to keep glycolysis running.

### Photosynthesis in chloroplasts

Photosynthesis converts light energy into chemical energy in two sequential stages within chloroplasts:
- Light-dependent reactions (thylakoid membrane): Chlorophyll pigments absorb photons, exciting electrons that flow through Photosystem II and Photosystem I. Water is photolytically split, releasing oxygen ($\text{O}_2$), protons, and electrons. The light reactions produce $\text{ATP}$ and $\text{NADPH}$.
- Light-independent reactions / Calvin Cycle (stroma): $\text{CO}_2$ is fixed by rubisco onto ribulose bisphosphate (RuBP), and $\text{ATP}$ and $\text{NADPH}$ are consumed to synthesize glyceraldehyde-3-phosphate (G3P), which is subsequently converted into glucose and other carbohydrates.
      `,
      examples: [
        {
          id: 'example-active-transport',
          title: 'Distinguishing active transport from facilitated diffusion',
          problemMd: md`A glucose molecule enters a mucosal intestinal cell against its concentration gradient by co-transport alongside sodium ions ($\text{Na}^+$). What specific type of transport mechanism is operating for glucose, and where is the direct energy expended?`,
          steps: [
            'Observe that glucose moves against its concentration gradient, which precludes simple or facilitated diffusion.',
            md`Note that glucose transport is coupled to the favorable inward electrochemical gradient of $\text{Na}^+$, identifying secondary active transport (symport).`,
            md`Recognize that primary active transport ($\text{Na}^+/\text{K}^+\text{-ATPase}$) elsewhere on the cell membrane establishes and maintains the $\text{Na}^+$ gradient by consuming ATP.`,
            'Conclude that glucose entry is secondary active transport driven indirectly by ATP.'
          ],
          answerMd: md`This is secondary active transport (symport). The direct energy comes from the sodium gradient established by primary active transport (ATP hydrolysis). A common error is assuming any protein-mediated transport is passive facilitated diffusion.`
        },
        {
          id: 'example-respiration-yield',
          title: 'Tracing electron carriers in aerobic respiration',
          problemMd: md`Starting from one molecule of glucose that undergoes complete aerobic respiration through glycolysis, pyruvate oxidation, and the citric acid cycle, how many total molecules of $\text{NADH}$ are produced before entering oxidative phosphorylation?`,
          steps: [
            md`Glycolysis produces $2\ \text{NADH}$ in the cytoplasm per glucose.`,
            md`Pyruvate oxidation of two pyruvate molecules yields $2\ \text{NADH}$ in the mitochondrial matrix.`,
            md`The citric acid cycle turns twice per glucose molecule (once per acetyl-CoA), producing $3\ \text{NADH}$ per turn, totaling $6\ \text{NADH}$.`,
            md`Sum the individual contributions: $2 + 2 + 6 = 10\ \text{NADH}$ total.`
          ],
          answerMd: md`Total $\text{NADH}$ produced is 10 ($2$ from glycolysis, $2$ from pyruvate oxidation, $6$ from the Krebs cycle). A common error is forgetting that each glucose yields two pyruvate molecules, doubling the pyruvate and Krebs cycle yields.`
        }
      ],
      traps: [
        {
          title: 'Misidentifying where glycolysis takes place',
          md: md`Glycolysis occurs exclusively in the cytoplasm, not inside the mitochondria. Only pyruvate oxidation, the Krebs cycle, and oxidative phosphorylation take place within mitochondrial compartments.`
        },
        {
          title: 'Assuming oxygen is a reactant in the Calvin cycle',
          md: md`Oxygen is produced during the light-dependent reactions when water is split. The Calvin cycle consumes carbon dioxide ($\text{CO}_2$), $\text{ATP}$, and $\text{NADPH}$, and oxygen inhibits rubisco efficiency via photorespiration.`
        }
      ],
      check: [
        {
          id: 'check-cell-1',
          title: 'Prokaryotic versus eukaryotic traits',
          topic: 'Cell Structure',
          stemMd: md`Which of the following cellular structures is present in prokaryotic cells?`,
          options: [
            { id: 'A', text: 'Mitochondria', note: 'Mitochondria are membrane-bound organelles found exclusively in eukaryotic cells.' },
            { id: 'B', text: 'Nucleolus', note: 'The nucleolus is a dense subcompartment inside the eukaryotic nucleus responsible for ribosome assembly.' },
            { id: 'C', text: '70S Ribosomes', note: '' },
            { id: 'D', text: 'Endoplasmic reticulum', note: 'The endoplasmic reticulum is an extensive endomembrane system unique to eukaryotes.' },
            { id: 'E', text: 'Linear chromosomes bound to histones', note: 'Prokaryotes possess a single circular chromosome lacking histone proteins.' }
          ],
          answer: 'C',
          workingMd: md`Prokaryotic cells lack membrane-bound organelles (nucleus, mitochondria, ER, Golgi) and linear chromosomes with histones. However, they must synthesize proteins and therefore possess $70\text{S}$ ribosomes ($30\text{S}$ and $50\text{S}$ subunits).`,
          lesson: 'Prokaryotes lack membrane-bound organelles and histones, but contain 70S ribosomes and circular DNA.'
        },
        {
          id: 'check-cell-2',
          title: 'Membrane transport categorization',
          topic: 'Membrane Transport',
          stemMd: md`Which transport mechanism moves molecules down their concentration gradient using specific transmembrane carrier proteins without consuming ATP?`,
          options: [
            { id: 'A', text: 'Primary active transport', note: 'Primary active transport moves solutes against their gradient and directly hydrolyzes ATP.' },
            { id: 'B', text: 'Facilitated diffusion', note: '' },
            { id: 'C', text: 'Pinocytosis', note: 'Pinocytosis is a form of bulk endocytosis that consumes ATP to engulf fluid droplets into vesicles.' },
            { id: 'D', text: 'Simple diffusion', note: 'Simple diffusion occurs directly across the lipid bilayer without the assistance of carrier proteins.' },
            { id: 'E', text: 'Secondary active transport', note: 'Secondary active transport moves solutes against their gradient using pre-established electrochemical gradients.' }
          ],
          answer: 'B',
          workingMd: md`Facilitated diffusion is a passive transport process where hydrophilic or polar molecules cross the membrane down their electrochemical gradient via transmembrane channel or carrier proteins, requiring zero metabolic energy (ATP).`,
          lesson: 'Facilitated diffusion is passive transport down a gradient utilizing carrier or channel proteins.'
        },
        {
          id: 'check-cell-3',
          title: 'Cellular respiration ATP yield source',
          topic: 'Bioenergetics',
          stemMd: md`During aerobic respiration, where is the vast majority of ATP synthesized?`,
          options: [
            { id: 'A', text: 'Glycolysis in the cytosol', note: 'Glycolysis yields a net gain of only 2 ATP molecules.' },
            { id: 'B', text: 'Pyruvate oxidation in the matrix', note: 'Pyruvate oxidation produces zero direct ATP molecules, only NADH and acetyl-CoA.' },
            { id: 'C', text: 'Oxidative phosphorylation via ATP synthase', note: '' },
            { id: 'D', text: 'The Calvin cycle in the stroma', note: 'The Calvin cycle occurs in chloroplasts during photosynthesis, not cellular respiration.' },
            { id: 'E', text: 'Direct substrate-level phosphorylation in the Krebs cycle', note: 'The Krebs cycle produces only 2 ATP/GTP per glucose via substrate-level phosphorylation.' }
          ],
          answer: 'C',
          workingMd: md`Oxidative phosphorylation, driven by electron transport chain proton pumping and chemiosmosis through ATP synthase on the inner mitochondrial membrane, generates approximately $26\text{-}34$ of the $32\text{-}38$ total ATP produced per glucose.`,
          lesson: 'Oxidative phosphorylation via chemiosmosis accounts for the overwhelming majority of cellular ATP production.'
        }
      ],
      takeaways: [
        'Prokaryotes lack membrane-bound nuclei and organelles, unlike eukaryotes.',
        'Simple diffusion requires no protein or energy; active transport requires energy.',
        'Glycolysis occurs in the cytoplasm, whereas Krebs and oxidative phosphorylation occur in mitochondria.',
        'Photosynthesis couples light-dependent thylakoid reactions with stroma Calvin cycle carbon fixation.'
      ],
      flashcards: [
        {
          front: md`What is the difference between primary and secondary active transport?`,
          back: md`Primary active transport directly hydrolyzes ATP to move solutes against a gradient; secondary active transport uses a pre-existing electrochemical gradient established by primary transport.`
        },
        {
          front: md`Where do glycolysis and the Krebs cycle take place in a eukaryotic cell?`,
          back: md`Glycolysis occurs in the cytoplasm; the Krebs cycle occurs in the mitochondrial matrix.`
        },
        {
          front: md`What is the function of rubisco in photosynthesis?`,
          back: md`It catalyzes the carbon fixation step of the Calvin cycle, attaching $\text{CO}_2$ to ribulose bisphosphate (RuBP).`
        },
        {
          front: md`How do competitive and non-competitive transport differ?`,
          back: md`Transport proteins in facilitated diffusion move molecules passively down their gradient, whereas active transport pumps them against their gradient.`
        },
        {
          front: md`What is the net ATP yield from glycolysis of a single glucose molecule?`,
          back: md`A net of 2 ATP molecules (4 gross ATP produced minus 2 ATP consumed in the energy investment phase).`
        }
      ],
      practice: { examKey: 'cent-s', domain: 'cents-biology', skill: 'cents-bio-cells' },
      review: { aiAssisted: true, independentCheckOn: '2026-12-01', expertReview: null }
    },
    {
      slug: 'cell-division-dna-and-mendelian-inheritance',
      title: 'Mitosis, meiosis, gene expression and inheritance',
      summary: 'Master cell cycle checkpoints, mitosis versus meiosis, DNA replication, protein synthesis, and Mendelian genetics.',
      minutes: 18,
      objectives: [
        'Compare mitotic division for somatic growth with meiotic division for gamete formation and genetic diversity.',
        'Describe semi-conservative DNA replication, transcription, translation, and the genetic code.',
        'Solve monohybrid, dihybrid, and sex-linked Mendelian inheritance and pedigree probability problems.'
      ],
      teachMd: md`
### The cell cycle, mitosis, and meiosis

The eukaryotic cell cycle consists of interphase ($\text{G}_1$, $\text{S}$, $\text{G}_2$ phases) and the M phase (mitosis or meiosis). Interphase involves cell growth and DNA replication during the synthesis ($\text{S}$) phase. Checkpoints at $\text{G}_1$, $\text{G}_2$, and M monitor DNA integrity and spindle attachment.

Mitosis produces two genetically identical diploid ($2n$) somatic cells through four sequential stages:
1. Prophase: Chromatin condenses into sister chromatids; mitotic spindle fibers form.
2. Metaphase: Chromosomes align along the metaphase plate (equator).
3. Anaphase: Sister chromatids separate, pulled toward opposite poles by spindle fibers.
4. Telophase and Cytokinesis: Nuclear envelopes reform around daughter sets, and the cytoplasm divides.

Meiosis produces four genetically distinct haploid ($n$) gametes from a diploid germ cell, comprising two successive divisions ($\text{Meiosis I}$ and $\text{Meiosis II}$). Meiosis I is reductional: homologous chromosomes pair up during synapsis, undergo crossing over (recombination) at chiasmata, and separate during anaphase I. Meiosis II is equational, separating sister chromatids analogously to mitosis. Independent assortment during metaphase I and crossing over generate immense genetic variation.

| Feature / Attribute | Mitosis | Meiosis |
| :--- | :--- | :--- |
| Purpose | Growth, tissue repair, asexual reproduction | Gamete formation for sexual reproduction |
| Starting Cell | Diploid ($2n$) | Diploid ($2n$) |
| Daughter Cells | 2 identical diploid ($2n$) cells | 4 unique haploid ($n$) cells |
| Crossing Over | Absent | Present (prophase I) |

### Molecular genetics: DNA replication and gene expression

Genetic information is stored in double-stranded DNA arranged in antiparallel strands ($5'\text{ to }3'$ and $3'\text{ to }5'$). DNA replication is semi-conservative: DNA polymerase synthesizes a new complementary strand using each original strand as a template, adding deoxyribonucleotides in the $5'\text{ to }3'$ direction. The leading strand is synthesized continuously, while the lagging strand is synthesized discontinuously in short segments called Okazaki fragments.

The central dogma of molecular biology dictates the flow of genetic information: $\text{DNA} \rightarrow \text{RNA} \rightarrow \text{Protein}$.
- Transcription: RNA polymerase synthesizes a single-stranded messenger RNA (mRNA) copy from a DNA template strand in the nucleus.
- Translation: Ribosomes translate the mRNA transcript into a polypeptide chain using transfer RNA (tRNA) molecules that carry specific amino acids matching mRNA codons (triplets of nucleotides).

### Mendelian genetics and inheritance patterns

Gregor Mendel's principles govern inheritance of single-gene traits:
1. Law of Segregation: Alleles segregate during gamete formation so that each gamete carries only one allele for each gene.
2. Law of Independent Assortment: Genes for different traits assort independently of one another during gamete formation, provided they reside on different chromosomes or are widely separated on the same chromosome.

Genetic crosses are analyzed using Punnett squares and probability rules (the product rule for independent events and the sum rule for mutually exclusive events). Non-Mendelian inheritance includes incomplete dominance (intermediate heterozygote phenotype), codominance (both alleles expressed equally, e.g., $\text{AB}$ blood type), polygenic inheritance, and sex-linked traits (genes located on the X chromosome, showing criss-cross inheritance patterns).
      `,
      examples: [
        {
          id: 'example-dihybrid-cross',
          title: 'Calculating dihybrid cross offspring phenotypic ratios',
          problemMd: md`In pea plants, yellow seed color ($Y$) is dominant to green ($y$), and round seed shape ($R$) is dominant to wrinkled ($r$). If two plants heterozygous for both traits ($YyRr \times YyRr$) are crossed, what fraction of the offspring are expected to exhibit both dominant phenotypes (yellow and round)?`,
          steps: [
            md`Analyze the independent monohybrid crosses: for seed color, $Yy \times Yy$ yields $\frac{3}{4}$ yellow and $\frac{1}{4}$ green.`,
            md`For seed shape, $Rr \times Rr$ yields $\frac{3}{4}$ round and $\frac{1}{4}$ wrinkled.`,
            md`Apply the product rule for independent Mendelian traits: probability of both dominant phenotypes is $\frac{3}{4} \times \frac{3}{4}$.`,
            md`Compute the final fraction: $\frac{9}{16}$.`
          ],
          answerMd: md`The expected fraction is $\frac{9}{16}$ (corresponding to the classic $9:3:3:1$ dihybrid phenotypic ratio). A common error is adding probabilities instead of multiplying them for independent joint events.`
        },
        {
          id: 'example-sex-linked',
          title: 'Analyzing an X-linked recessive pedigree trait',
          problemMd: md`Red-green color blindness is an X-linked recessive trait. A color-blind male marries a homozygous normal-vision female. What is the probability that their son will be color-blind? What about their daughter?`,
          steps: [
            md`Assign genotypes: the father is $X^b Y$ and the mother is $X^B X^B$.`,
            md`Determine gametes produced by parents: father produces $X^b$ and $Y$; mother produces $X^B$.`,
            md`Cross sons: sons receive their single X chromosome from the mother ($X^B$) and Y from the father ($Y$), yielding $X^B Y$ (normal vision, $0\%$ color blind).`,
            md`Cross daughters: daughters receive $X^B$ from mother and $X^b$ from father, yielding $X^B X^b$ (carriers with normal vision, $0\%$ color blind).`
          ],
          answerMd: md`The probability of a color-blind son is $0\%$, and a color-blind daughter is $0\%$ (though daughters will be carriers). A common error is assuming sons inherit the X chromosome from their father rather than their mother.`
        }
      ],
      traps: [
        {
          title: 'Confusing haploid and diploid counts after meiosis',
          md: md`Meiosis I reduces the chromosome number from diploid ($2n$) to haploid ($n$). Remember that sister chromatids remain attached until anaphase II, so cells are haploid with duplicated chromosomes after meiosis I.`
        },
        {
          title: 'Misapplying independent assortment to linked genes',
          md: md`Genes located close together on the same chromosome (linked genes) do not assort independently unless homologous recombination (crossing over) separates them.`
        }
      ],
      check: [
        {
          id: 'check-gen-1',
          title: 'Mitosis vs meiosis outcome difference',
          topic: 'Cell Division',
          stemMd: md`Which of the following cellular events occurs during meiosis I but NOT during mitosis?`,
          options: [
            { id: 'A', text: 'Alignment of chromosomes at the metaphase plate', note: 'Both mitosis and meiosis align chromosomes along the metaphase plate during metaphase.' },
            { id: 'B', text: 'Condensation of chromatin into visible sister chromatids', note: 'Chromatin condensation occurs at the start of both mitotic and meiotic divisions.' },
            { id: 'C', text: 'Pairing of homologous chromosomes and crossing over', note: '' },
            { id: 'D', text: 'Separation of sister chromatids to opposite poles', note: 'Sister chromatids separate during mitotic anaphase and meiotic anaphase II.' },
            { id: 'E', text: 'Dissolution of the nuclear envelope', note: 'Nuclear envelope breakdown occurs in prophase of both mitosis and meiosis.' }
          ],
          answer: 'C',
          workingMd: md`During prophase I of meiosis, homologous chromosomes undergo synapsis (pairing up) and crossing over (exchange of genetic material between non-sister chromatids), an event that never occurs in mitosis.`,
          lesson: 'Homologous pairing and crossing over are exclusive hallmarks of meiotic prophase I.'
        },
        {
          id: 'check-gen-2',
          title: 'Central dogma information flow',
          topic: 'Molecular Genetics',
          stemMd: md`According to the central dogma of molecular biology, what is the sequence of information transfer in cells?`,
          options: [
            { id: 'A', text: 'Protein -> RNA -> DNA', note: 'Reverse transcription occurs in retroviruses, but the standard central dogma flows in the opposite direction.' },
            { id: 'B', text: 'RNA -> Protein -> DNA', note: 'Information does not flow from RNA back to DNA in standard cellular transcription.' },
            { id: 'C', text: 'DNA -> Protein -> RNA', note: 'Proteins are synthesized downstream of RNA via translation, not upstream of RNA.' },
            { id: 'D', text: 'DNA -> RNA -> Protein', note: '' },
            { id: 'E', text: 'RNA -> DNA -> Protein', note: 'DNA serves as the primary master template transcribed into RNA, not vice versa in standard transcription.' }
          ],
          answer: 'D',
          workingMd: md`The central dogma states that genetic information stored in DNA is transcribed into messenger RNA, which is subsequently translated into functional polypeptide chains (proteins).`,
          lesson: 'The central dogma outlines genetic information flow from DNA to RNA to protein.'
        },
        {
          id: 'check-gen-3',
          title: 'Monohybrid cross probability',
          topic: 'Mendelian Inheritance',
          stemMd: md`In a monohybrid cross between two heterozygous individuals for a dominant-recessive trait ($Aa \times Aa$), what is the expected phenotypic ratio in the offspring?`,
          options: [
            { id: 'A', text: '1 dominant : 1 recessive', note: md`A 1:1 ratio occurs in a testcross ($Aa \times aa$), not a heterozygous cross.` },
            { id: 'B', text: '3 dominant : 1 recessive', note: '' },
            { id: 'C', text: '9 dominant-dominant : 3 dominant-recessive : 3 recessive-dominant : 1 recessive-recessive', note: md`The 9:3:3:1 ratio describes a dihybrid cross ($YyRr \times YyRr$), not a monohybrid cross.` },
            { id: 'D', text: '1 dominant : 2 intermediate : 1 recessive', note: 'A 1:2:1 phenotypic ratio occurs in incomplete dominance.' },
            { id: 'E', text: 'All dominant', note: 'A cross between two heterozygotes yields 25% homozygous recessive offspring.' }
          ],
          answer: 'B',
          workingMd: md`A monohybrid cross $Aa \times Aa$ produces genotypes: $1\ AA$, $2\ Aa$, and $1\ aa$. Because $A$ is completely dominant, $AA$ and $Aa$ exhibit the dominant phenotype, yielding a $3:1$ phenotypic ratio.`,
          lesson: 'A heterozygous monohybrid cross yields a 3:1 phenotypic ratio and a 1:2:1 genotypic ratio.'
        }
      ],
      takeaways: [
        'Mitosis produces two identical diploid cells; meiosis produces four unique haploid cells.',
        'Crossing over during meiotic prophase I generates genetic recombination and diversity.',
        'DNA replication is semi-conservative, building strands in the 5 to 3 direction.',
        'Mendelian segregation and independent assortment govern monohybrid and dihybrid trait inheritance.'
      ],
      flashcards: [
        {
          front: md`What is the key difference between anaphase of mitosis and anaphase I of meiosis?`,
          back: md`Mitotic anaphase separates sister chromatids; anaphase I of meiosis separates intact homologous chromosome pairs.`
        },
        {
          front: md`What is semi-conservative DNA replication?`,
          back: md`Each newly synthesized DNA molecule consists of one original template strand and one newly synthesized complementary strand.`
        },
        {
          front: md`State Mendel's Law of Independent Assortment.`,
          back: md`Alleles of two or more different genes assort independently of one another during gamete formation, provided they are unlinked.`
        },
        {
          front: md`What is the phenotypic ratio expected from a dihybrid cross between two double heterozygotes ($YyRr \times YyRr$)?`,
          back: md`9 : 3 : 3 : 1 (both dominant : one dominant/one recessive : other dominant/other recessive : both recessive).`
        },
        {
          front: md`Why are X-linked recessive disorders more commonly expressed in human males?`,
          back: md`Males have only one X chromosome ($XY$), so a single recessive allele on that X chromosome is fully expressed without a masking normal allele.`
        }
      ],
      practice: { examKey: 'cent-s', domain: 'cents-biology', skill: 'cents-bio-division-genetics' },
      review: { aiAssisted: true, independentCheckOn: '2026-12-01', expertReview: null }
    },
    {
      slug: 'plant-biology-ecosystems-and-nutrient-cycles',
      title: 'Plant structure, trophic webs and nutrient cycles',
      summary: 'Examine vascular plant anatomy, transpiration, ecosystem trophic levels, energy pyramids, and biogeochemical cycles.',
      minutes: 18,
      objectives: [
        'Describe root, stem, and leaf anatomy, including xylem and phloem transport mechanisms.',
        'Analyze ecological trophic pyramids, energy transfer efficiency, and interspecific community interactions.',
        'Trace carbon, nitrogen, and water biogeochemical cycles and anthropogenic disruptions.'
      ],
      teachMd: md`
### Plant anatomy, tissues, and transport

Vascular plants (tracheophytes) possess specialized tissues organized into root and shoot systems adapted for terrestrial survival. Plant tissues are grouped into three main tissue systems:
1. Dermal tissue: Epidermis covered by a waxy cuticle that prevents desiccation, perforated by stomata regulated by guard cells for gas exchange.
2. Ground tissue: Parenchyma (metabolism and storage), collenchyma (flexible mechanical support), and sclerenchyma (rigid structural support with thick secondary cell walls).
3. Vascular tissue: Xylem transports water and dissolved mineral ions unidirectionally from roots to leaves using transpirational pull, cohesion, and root pressure. Phloem transports organic sugars bidirectionally from source to sink via pressure flow mechanisms.

| Vascular Tissue | Transported Substances | Direction of Flow | Driving Mechanism |
| :--- | :--- | :--- | :--- |
| Xylem | Water and mineral ions | Unidirectionally upward | Transpiration pull & root pressure |
| Phloem | Sugars and organic assimilates | Bidirectionally (source to sink) | Pressure flow (osmotic gradients) |

### Ecosystems, trophic webs, and energy flow

Ecology examines interactions between organisms and their physical environment. Within biological communities, organisms occupy specific trophic levels:
- Producers (Autotrophs): Photosynthetic plants and algae that capture solar energy to fix inorganic carbon into organic molecules.
- Primary Consumers (Herbivores): Animals that feed directly on producers.
- Secondary and Tertiary Consumers (Carnivores): Predators that feed on primary and secondary consumers.
- Decomposers (Detritivores): Fungi and bacteria that recycle organic waste and dead matter into inorganic nutrients.

Energy flow through ecosystems follows the laws of thermodynamics. Only about $10\%$ of energy is transferred from one trophic level to the next (the $10\%$ rule of ecological efficiency), while the remaining $90\%$ is lost primarily as metabolic heat and cellular respiration. This energy loss explains why food chains rarely exceed four or five trophic levels and why biomass pyramids are typically upright.

Interspecific interactions shape community structure: competition ($\text{-}/\text{-}$), predation and parasitism ($\text{+}/\text{-}$), mutualism ($\text{+}/\text{+}$, e.g., mycorrhizal fungi and plant roots), and commensalism ($\text{+}/0$).

### Biogeochemical cycles

Nutrients cycle through biotic and abiotic compartments of the biosphere in biogeochemical cycles:
- Carbon Cycle: Carbon circulates via photosynthesis, cellular respiration, combustion, and oceanic dissolution. $\text{CO}_2$ acts as a greenhouse gas regulating global temperatures.
- Nitrogen Cycle: Although nitrogen gas ($\text{N}_2$) makes up $78\%$ of the atmosphere, plants cannot use it directly. Nitrogen-fixing bacteria convert $\text{N}_2$ into ammonia ($\text{NH}_3$), nitrifying bacteria convert ammonia into nitrites and nitrates ($\text{NO}_3^-$) usable by plants, and denitrifying bacteria return $\text{N}_2$ to the atmosphere.
- Water Cycle: Driven by solar evaporation, transpiration, condensation, precipitation, and runoff.
      `,
      examples: [
        {
          id: 'example-trophic-efficiency',
          title: 'Calculating energy transfer across trophic levels',
          problemMd: md`An ecosystem producer level generates $10,000\ \text{kcal}$ of fixed chemical energy. Assuming a standard ecological transfer efficiency of $10\%$, how much energy is available to secondary consumers (carnivores)?`,
          steps: [
            md`Identify primary producers energy: $10,000\ \text{kcal}$.`,
            md`Calculate energy available to primary consumers (herbivores) at $10\%$ efficiency: $10,000 \times 0.10 = 1,000\ \text{kcal}$.`,
            md`Calculate energy available to secondary consumers (carnivores eating herbivores) at another $10\%$ efficiency step: $1,000 \times 0.10 = 100\ \text{kcal}$.`,
            md`Conclude that secondary consumers receive $100\ \text{kcal}$.`
          ],
          answerMd: md`The energy available to secondary consumers is $100\ \text{kcal}$. A common error is applying the $10\%$ efficiency directly from producers to secondary consumers in a single step rather than across two successive trophic jumps.`
        },
        {
          id: 'example-xylem-transport',
          title: 'Analyzing transpiration pull mechanisms',
          problemMd: md`What physical force is primarily responsible for pulling water columns up tall trees against gravity in xylem tissue?`,
          steps: [
            'Evaluate potential forces: root pressure alone cannot push water higher than a few meters.',
            'Examine leaf evaporation: water evaporating from mesophyll cell walls creates negative pressure (tension).',
            'Incorporate water properties: cohesion between water molecules via hydrogen bonds maintains an unbroken continuous water column.',
            'Conclude that transpirational pull (cohesion-tension theory) drives upward water transport.'
          ],
          answerMd: md`Transpirational pull based on the cohesion-tension theory drives water transport. A common error is assuming xylem acts like a mechanical pump pushing water from below.`
        }
      ],
      traps: [
        {
          title: 'Confusing xylem and phloem transport direction',
          md: md`Remember that xylem transport is strictly unidirectional (roots to leaves), whereas phloem transport is multidirectional, flowing from source tissues (leaves) to sink tissues (roots and fruits).`
        },
        {
          title: 'Misunderstanding nitrogen fixation actors',
          md: md`Plants cannot fix atmospheric nitrogen ($\text{N}_2$) directly; they rely entirely on symbiotic nitrogen-fixing bacteria residing in root nodules or free-living soil microbes.`
        }
      ],
      check: [
        {
          id: 'check-plant-1',
          title: 'Vascular tissue function distinction',
          topic: 'Plant Biology',
          stemMd: md`Which plant tissue is responsible for transporting water and dissolved mineral ions upward from roots to leaves?`,
          options: [
            { id: 'A', text: 'Phloem', note: 'Phloem transports organic sugars and photosynthetic assimilates bidirectionally.' },
            { id: 'B', text: 'Xylem', note: '' },
            { id: 'C', text: 'Cortex parenchyma', note: 'Cortex parenchyma provides ground tissue storage and metabolic functions, not long-distance vascular transport.' },
            { id: 'D', text: 'Collenchyma', note: 'Collenchyma provides flexible mechanical support to growing plant stems and leaves.' },
            { id: 'E', text: 'Meristematic cambium', note: 'Meristematic cambium is responsible for lateral secondary growth, not water transport.' }
          ],
          answer: 'B',
          workingMd: md`Xylem is the specialized vascular tissue in plants that conducts water and dissolved mineral nutrients unidirectionally from the root system to the aerial shoots and leaves, driven by transpirational pull.`,
          lesson: 'Xylem transports water upward from roots, while phloem transports sugars bidirectionally.'
        },
        {
          id: 'check-plant-2',
          title: 'Ecological energy pyramid rule',
          topic: 'Ecosystems',
          stemMd: md`Approximately what percentage of energy is typically transferred from one trophic level to the next higher trophic level in an ecosystem?`,
          options: [
            { id: 'A', text: '1%', note: '1% is closer to the net primary production efficiency from solar input, not trophic transfer.' },
            { id: 'B', text: '10%', note: '' },
            { id: 'C', text: '50%', note: '50% is far too high; respiration and metabolic heat loss consume roughly 90% of energy at each level.' },
            { id: 'D', text: '90%', note: '90% is the fraction of energy lost at each trophic transition, not the amount transferred.' },
            { id: 'E', text: '100%', note: '100% transfer violates the laws of thermodynamics due to unavoidable metabolic heat dissipation.' }
          ],
          answer: 'B',
          workingMd: md`Ecological efficiency dictates that roughly $10\%$ of the energy stored at one trophic level is converted into biomass at the next level, with $90\%$ lost as heat and metabolic work.`,
          lesson: 'The 10% rule of ecological efficiency governs energy transfer between successive trophic levels.'
        },
        {
          id: 'check-plant-3',
          title: 'Nitrogen cycle conversion',
          topic: 'Biogeochemical Cycles',
          stemMd: md`What biological process converts atmospheric nitrogen gas ($\text{N}_2$) into ammonia ($\text{NH}_3$) usable by living organisms?`,
          options: [
            { id: 'A', text: 'Denitrification', note: 'Denitrification converts soil nitrates back into atmospheric nitrogen gas, depleting soil available nitrogen.' },
            { id: 'B', text: 'Nitrification', note: 'Nitrification converts soil ammonia into nitrites and nitrates, not atmospheric N2 into ammonia.' },
            { id: 'C', text: 'Nitrogen fixation', note: '' },
            { id: 'D', text: 'Ammonification', note: 'Ammonification breaks down organic nitrogen waste from dead matter into ammonia, rather than fixing atmospheric N2.' },
            { id: 'E', text: 'Transpiration', note: 'Transpiration is the evaporative loss of water vapor from plant leaves.' }
          ],
          answer: 'C',
          workingMd: md`Nitrogen fixation is performed by specialized diazotrophic bacteria (such as Rhizobium in legume root nodules) that break the triple bond of atmospheric $\text{N}_2$ to produce ammonia ($\text{NH}_3$).`,
          lesson: 'Nitrogen fixation converts unreactive atmospheric N2 into ammonia via specialized microbial enzymes.'
        }
      ],
      takeaways: [
        'Xylem transports water upward; phloem transports sugars bidirectionally.',
        'Ecological energy transfer follows the 10% rule due to metabolic heat loss.',
        'Interspecific interactions include mutualism, competition, predation, and parasitism.',
        'Biogeochemical cycles circulate carbon, nitrogen, and water through biotic and abiotic reservoirs.'
      ],
      flashcards: [
        {
          front: md`What is the cohesion-tension theory in plant biology?`,
          back: md`The mechanism of water transport in xylem where evaporation from leaves creates tension that pulls continuous water columns upward via hydrogen bond cohesion.`
        },
        {
          front: md`Why are food chains generally limited to four or five trophic levels?`,
          back: md`The 10% ecological energy transfer efficiency means insufficient energy remains beyond a few levels to sustain higher-order predators.`
        },
        {
          front: md`What role do Rhizobium bacteria play in the nitrogen cycle?`,
          back: md`They fix atmospheric nitrogen gas into ammonia within the root nodules of leguminous plants.`
        },
        {
          front: md`What is the difference between parasitism and mutualism?`,
          back: md`Parasitism benefits one species while harming the other ($\text{+}/\text{-}$); mutualism benefits both interacting species ($\text{+}/\text{+}$).`
        },
        {
          front: md`What drives the movement of sugars in plant phloem?`,
          back: md`Osmotic pressure gradients generated by active loading of sugars at source tissues and unloading at sink tissues.`
        }
      ],
      practice: { examKey: 'cent-s', domain: 'cents-biology', skill: 'cents-bio-plants-ecology' },
      review: { aiAssisted: true, independentCheckOn: '2026-12-01', expertReview: null }
    },
    {
      slug: 'human-anatomy-organ-systems-and-homeostasis',
      title: 'Human tissues, organ systems and homeostasis',
      summary: 'Master human tissue types, cardiovascular, respiratory, nervous, endocrine, and excretory homeostatic systems.',
      minutes: 18,
      objectives: [
        'Identify the four primary human tissue types and their specialized functions.',
        'Trace blood flow through the human cardiovascular system and gas exchange in alveoli.',
        'Explain negative feedback homeostatic loops governing body temperature, glucose, and osmoregulation.'
      ],
      teachMd: md`
### Primary human tissues

The human body is organized into four fundamental tissue types:
1. Epithelial tissue: Sheets of tightly packed cells covering body surfaces and lining internal cavities, specialized for protection, secretion, and absorption.
2. Connective tissue: Cells embedded in an extracellular matrix (fibers and ground substance), including bone, cartilage, blood, adipose tissue, and loose/dense connective tissue.
3. Muscle tissue: Contractile cells containing actin and myosin filaments, categorized into skeletal (voluntary, striated), cardiac (involuntary, striated, intercalated discs), and smooth (involuntary, non-striated) muscle.
4. Nervous tissue: Neurons specialized for generating and conducting electrical action potentials, supported by glial cells.

| Tissue Type | Primary Function | Key Structural Examples |
| :--- | :--- | :--- |
| Epithelial | Protection, secretion, absorption | Skin epidermis, intestinal lining |
| Connective | Support, transport, energy storage | Bone, blood, tendons, adipose |
| Muscle | Body movement and internal propulsion | Skeletal, cardiac, and smooth muscle |
| Nervous | Signal transmission and processing | Brain, spinal cord, peripheral nerves |

### Cardiovascular and respiratory systems

The human cardiovascular system features a four-chambered heart driving a double circulatory loop (pulmonary and systemic circuits). Deoxygenated blood returns from the body via the venae cavae into the right atrium, passes through the tricuspid valve into the right ventricle, and is pumped through the pulmonary arteries to the lungs. Oxygenated blood returns via pulmonary veins into the left atrium, passes through the bicuspid (mitral) valve into the left ventricle, and is pumped out through the aorta to the systemic circulation.

Gas exchange occurs in the lungs across thin alveolar membranes by simple diffusion driven by partial pressure gradients of oxygen and carbon dioxide. Oxygen binds to hemoglobin in red blood cells, while carbon dioxide is transported primarily as bicarbonate ions ($\text{HCO}_3^-$) in blood plasma.

### Nervous and endocrine systems

Coordination and homeostasis are maintained by the nervous and endocrine systems:
- Nervous system: Central nervous system (brain and spinal cord) and peripheral nervous system. Action potentials propagate along axons via sodium-potassium ion fluxes, transmitting signals across chemical synapses via neurotransmitters.
- Endocrine system: Ductless glands secrete chemical hormones into the bloodstream to regulate target organs. Examples include insulin and glucagon from the pancreas regulating blood glucose, and ADH from the pituitary regulating water reabsorption in kidneys.

### Homeostasis and feedback mechanisms

Homeostasis is the maintenance of a stable internal physiological environment despite external fluctuations. It is regulated primarily by negative feedback loops, where a sensor detects a deviation from a set point, an integrator (control center) processes the signal, and an effector opposes the change to restore equilibrium. (Positive feedback loops, such as oxytocin release during childbirth, amplify changes rather than reversing them).
      `,
      examples: [
        {
          id: 'example-blood-flow',
          title: 'Tracing the path of blood through the human heart',
          problemMd: md`Trace the precise pathway of a red blood cell as it returns deoxygenated from the body's systemic veins, passes through the heart chambers and lungs, and re-enters systemic circulation via the aorta.`,
          steps: [
            'Deoxygenated blood enters the right atrium from the superior and inferior venae cavae.',
            'Blood passes through the tricuspid valve into the right ventricle, which pumps it through the pulmonary valve and pulmonary arteries to the lungs.',
            'In the lungs, blood releases carbon dioxide and absorbs oxygen, returning via pulmonary veins into the left atrium.',
            'Blood passes through the mitral (bicuspid) valve into the left ventricle, which pumps it through the aortic valve into the aorta for systemic distribution.'
          ],
          answerMd: md`The path is: Venae cavae -> Right atrium -> Tricuspid valve -> Right ventricle -> Pulmonary valve -> Pulmonary artery -> Lungs -> Pulmonary vein -> Left atrium -> Mitral valve -> Left ventricle -> Aorta. A common error is mixing up the tricuspid and bicuspid valves (tricuspid is on the right, bicuspid/mitral is on the left).`
        },
        {
          id: 'example-negative-feedback',
          title: 'Distinguishing negative from positive feedback loops',
          problemMd: md`When blood glucose levels rise following a meal, pancreatic beta cells release insulin, which stimulates target cells to take up glucose, thereby lowering blood glucose back to the set point. Is this a negative or positive feedback loop?`,
          steps: [
            'Identify the initial stimulus: elevated blood glucose.',
            'Identify the response: insulin release lowering blood glucose.',
            'Determine whether the response counteracts or reinforces the initial stimulus.',
            'Conclude that opposing the stimulus defines a negative feedback loop.'
          ],
          answerMd: md`This is a negative feedback loop because the response counteracts the original stimulus (returning glucose to baseline). A common error is assuming "negative" means harmful; in physiology, negative feedback is essential for stability.`
        }
      ],
      traps: [
        {
          title: 'Confusing pulmonary artery and vein oxygenation status',
          md: md`Do not assume all arteries carry oxygenated blood. The pulmonary arteries carry deoxygenated blood from the right ventricle to the lungs, whereas pulmonary veins carry oxygenated blood from the lungs to the left atrium.`
        },
        {
          title: 'Confusing insulin and glucagon functions',
          md: md`Insulin lowers blood glucose by promoting cellular uptake and glycogenesis; glucagon raises blood glucose by stimulating glycogenolysis and gluconeogenesis in the liver.`
        }
      ],
      check: [
        {
          id: 'check-anat-1',
          title: 'Primary tissue type identification',
          topic: 'Human Anatomy',
          stemMd: md`Which primary human tissue type covers body surfaces, lines internal hollow organs, and forms glands?`,
          options: [
            { id: 'A', text: 'Connective tissue', note: 'Connective tissue supports and binds other tissues, featuring an extensive extracellular matrix.' },
            { id: 'B', text: 'Muscle tissue', note: 'Muscle tissue is specialized for active contraction and movement.' },
            { id: 'C', text: 'Nervous tissue', note: 'Nervous tissue generates and transmits electrical signals throughout the body.' },
            { id: 'D', text: 'Epithelial tissue', note: '' },
            { id: 'E', text: 'Adipose tissue', note: 'Adipose tissue is a specialized subtype of connective tissue specialized for lipid storage.' }
          ],
          answer: 'D',
          workingMd: md`Epithelial tissue consists of tightly packed sheets of cells covering external body surfaces, lining internal cavities and organ lumens, and forming secretory glands.`,
          lesson: 'Epithelial tissue covers surfaces and lines organs, while connective tissue provides structural support.'
        },
        {
          id: 'check-anat-2',
          title: 'Heart chamber and valve sequence',
          topic: 'Cardiovascular System',
          stemMd: md`Through which heart valve does deoxygenated blood pass when flowing from the right atrium into the right ventricle?`,
          options: [
            { id: 'A', text: 'Aortic valve', note: 'The aortic valve separates the left ventricle from the aorta.' },
            { id: 'B', text: 'Mitral (bicuspid) valve', note: 'The mitral valve is located on the left side of the heart between the left atrium and left ventricle.' },
            { id: 'C', text: 'Tricuspid valve', note: '' },
            { id: 'D', text: 'Pulmonary valve', note: 'The pulmonary valve separates the right ventricle from the pulmonary trunk.' },
            { id: 'E', text: 'Atrionodal valve', note: 'Atrionodal valve is a distractor term not used in human cardiac anatomy.' }
          ],
          answer: 'C',
          workingMd: md`The right AV valve possesses three cusps and is termed the tricuspid valve, controlling blood flow from the right atrium into the right ventricle.`,
          lesson: 'The tricuspid valve guards the right atrioventricular opening, and the mitral/bicuspid guards the left.'
        },
        {
          id: 'check-anat-3',
          title: 'Homeostatic feedback loop type',
          topic: 'Homeostasis',
          stemMd: md`Which physiological mechanism is primarily responsible for maintaining stable internal body temperature and blood glucose levels?`,
          options: [
            { id: 'A', text: 'Negative feedback loops', note: '' },
            { id: 'B', text: 'Positive feedback loops', note: 'Positive feedback loops amplify changes away from set points, such as during blood clotting or childbirth.' },
            { id: 'C', text: 'Allosteric enzyme activation', note: 'Allosteric regulation occurs at the molecular enzyme level, not system-wide physiological homeostasis.' },
            { id: 'D', text: 'Competitive receptor inhibition', note: 'Competitive inhibition is a pharmacological mechanism, not a homeostatic regulatory loop.' },
            { id: 'E', text: 'Unidirectional entropy increase', note: 'Entropy increase is a thermodynamic law, not a physiological regulatory mechanism.' }
          ],
          answer: 'A',
          workingMd: md`Negative feedback loops counteract deviations from physiological set points, ensuring stability in temperature, blood pH, and glucose concentration.`,
          lesson: 'Negative feedback loops maintain physiological homeostasis by opposing deviations from set points.'
        }
      ],
      takeaways: [
        'The four primary tissues are epithelial, connective, muscle, and nervous.',
        'The heart drives double circulation: right side to lungs, left side to body.',
        'Gas exchange across alveoli relies on simple partial pressure diffusion.',
        'Negative feedback loops maintain physiological homeostasis across organ systems.'
      ],
      flashcards: [
        {
          front: md`What is the difference between the pulmonary artery and pulmonary vein?`,
          back: md`Pulmonary arteries carry deoxygenated blood from the heart to the lungs; pulmonary veins carry oxygenated blood from the lungs to the heart.`
        },
        {
          front: md`What characterizes a negative feedback homeostatic loop?`,
          back: md`The physiological response opposes and reverses the initial deviation from the target set point.`
        },
        {
          front: md`What are the four primary tissue types in human anatomy?`,
          back: md`Epithelial, connective, muscle, and nervous tissue.`
        },
        {
          front: md`How does insulin regulate blood glucose levels?`,
          back: md`Insulin stimulates target cells to take up glucose from the bloodstream and promotes glycogen synthesis in the liver.`
        },
        {
          front: md`What is the function of intercalated discs in cardiac muscle?`,
          back: md`They contain gap junctions that allow rapid electrical coupling and synchronized contraction of heart muscle cells.`
        }
      ],
      practice: { examKey: 'cent-s', domain: 'cents-biology', skill: 'cents-bio-anatomy-physiology' },
      review: { aiAssisted: true, independentCheckOn: '2026-12-01', expertReview: null }
    }
  ]
};
