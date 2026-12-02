import type { SampleQuestionSet } from '@/lib/content/guides';
import type { HubContent } from '../hub-content';

const STRUCTURE_URL = 'https://www.ets.org/gre/test-takers/general-test/prepare/test-structure.html';
const CONTENT_URL = 'https://www.ets.org/gre/test-takers/general-test/prepare/content.html';
const AW_URL = 'https://www.ets.org/gre/test-takers/general-test/prepare/content/analytical-writing.html';
const VERBAL_URL = 'https://www.ets.org/gre/test-takers/general-test/prepare/content/verbal-reasoning.html';
const QUANT_URL = 'https://www.ets.org/gre/test-takers/general-test/prepare/content/quantitative-reasoning.html';
const SCORES_URL = 'https://www.ets.org/gre/test-takers/general-test/scores/understand-scores.html';
const BULLETIN_PDF = 'https://www.ets.org/content/dam/ets-india/pdfs/gre/gre-info-bulletin.pdf';

const greHubSamples: SampleQuestionSet = {
  sections: [
    {
      id: 'gre-verbal-and-quant-samples',
      heading: 'Trois questions d\'exemple corrigées en Verbal et Quantitatif au GRE',
      introMd:
        'Chaque exemple corrigé correspond à une leçon de notre [cours gratuit sur le GRE General Test](/courses/gre) pour vous permettre de vous entraîner immédiatement sur la méthode si un distracteur vous piège.',
      questions: [
        {
          id: 'gre-hub-sample-text-completion',
          title: 'Utiliser des indices de contraste pour compléter une phrase',
          topic: 'Raisonnement verbal : Complétion de texte',
          stemMd:
            'Bien que les archivistes municipaux s\'attendaient à ce que les registres portuaires du XIXe siècle soient irrémédiablement _______ après un siècle passé dans des caves humides aux voûtes sombres, les reliures en papier chiffon avaient remarquablement bien résisté aux moisissures et préservé presque chaque colonne de chiffres.',
          options: [
            { id: 'A', text: 'illisible', note: '' },
            { id: 'B', text: 'non vérifié', note: 'Savoir si les chiffres ont fait l\'objet d\'un audit indépendant ne découle pas d\'un stockage en sous-sol humide ; le contraste repose sur la lisibilité physique.' },
            { id: 'C', text: 'lucratif', note: 'La valeur financière n\'est ni menacée par des caves humides ni mise en contraste avec la résistance aux moisissures et la préservation des chiffres.' },
            { id: 'D', text: 'exhaustif', note: 'Exhaustif signifie complet dans sa portée ; les archivistes craignaient que l\'humidité ne nuise à la lisibilité et non qu\'elle ne réduise la couverture.' },
            { id: 'E', text: 'méthodique', note: 'Méthodique loue une tenue de registres ordonnée, ce qui entre en collision avec « irrémédiablement » et le contraste établi par « Bien que ».' },
          ],
          answer: 'A',
          workingMd: `Observez d'abord le pivot structurel **Bien que** et la proposition après la virgule : les reliures en papier chiffon *"avaient remarquablement bien résisté aux moisissures et préservé presque chaque colonne de chiffres."*

Puisque **Bien que** introduit un contraste marqué entre l'attente et la réalité, les archivistes devaient s'attendre à ce que les caves humides rendent les registres illisibles :

- **A ("illisible")** correspond directement à cette attente : ruiné par la moisissure et impossible à lire.
- **B ("non vérifié")**, **C ("lucratif")**, **D ("exhaustif")** et **E ("méthodique")** contredisent soit « irrémédiablement », soit ignorent le contraste avec la préservation physique.`,
          lesson: 'Prédisez votre propre mot simple à partir de l\'indice et du mot pivot (« bien que », « pourtant », « néanmoins ») avant de lire les cinq choix de réponse.',
        },
        {
          id: 'gre-hub-sample-reading-structure',
          title: 'Identifier le rôle d\'un mécanisme secondaire dans un argument',
          topic: 'Raisonnement verbal : Compréhension de texte',
          stimulusMd:
            'Les études sur les îlots de chaleur urbains se sont longtemps concentrées sur les revêtements d\'asphalte sombre comme principale raison pour laquelle les centres-villes restent plusieurs degrés plus chauds que les pâturages ruraux après le coucher du soleil. De récentes enquêtes d\'imagerie thermique menées dans douze villes européennes de taille moyenne viennent complexifier ce constat. Si les surfaces sombres absorbent effectivement plus de rayonnement solaire l\'après-midi, les canyons urbains étroits construits en pierre et en brique retiennent principalement la chaleur parce que les murs environnants bloquent le rayonnement infrarouge sortant vers le ciel ouvert. Peindre les toits en blanc pâle peut modestement abaisser les températures de surface en milieu de journée, mais cela modifie à peine la chaleur nocturne là où les façades hautes piègent les émissions d\'ondes longues.',
          stemMd:
            'Dans le passage, l\'auteur mentionne **le fait de peindre les toits en blanc pâle** principalement afin de',
          options: [
            { id: 'A', text: 'illustrer pourquoi les interventions ciblant uniquement l\'absorption solaire ont un effet limité sur la chaleur nocturne urbaine', note: '' },
            { id: 'B', text: 'proposer une politique économique que les villes devraient adopter immédiatement en même temps que l\'élargissement des canyons urbains', note: 'L\'auteur qualifie les mesures de toits clairs de modestes de jour et largement inefficaces la nuit, sans jamais préconiser l\'adoption d\'une politique.' },
            { id: 'C', text: 'réconcilier des mesures d\'imagerie thermique contradictoires enregistrées avant et après le coucher du soleil', note: 'L\'imagerie thermique a établi le mécanisme plutôt que de produire des données contradictoires nécessitant une réconciliation.' },
            { id: 'D', text: 'argumenter que les revêtements d\'asphalte contribuent davantage au réchauffement diurne que les façades en brique', note: 'La phrase compare les toits clairs aux canyons urbains étroits, et non l\'asphalte à la brique de jour.' },
            { id: 'E', text: 'rejeter les enquêtes d\'imagerie thermique européennes comme étant inapplicables aux villes dotées d\'avenues plus larges', note: 'Rien ne suggère de rejeter les enquêtes européennes ; elles fournissent les preuves étayant la principale affirmation de l\'auteur.' },
          ],
          answer: 'A',
          workingMd: `Lisez la dernière phrase en relation avec celle qui la précède :

1. Les phrases 2 à 3 introduisent une **complication** : la chaleur nocturne provient principalement de canyons urbains étroits bloquant le rayonnement infrarouge sortant, et non uniquement de surfaces sombres absorbant la lumière du soleil.
2. La phrase 4 teste cette distinction sur un remède familier (**repeindre les toits en blanc pâle**) : comme la peinture claire réduit l'absorption diurne sans ouvrir la vue sur le ciel, elle *"modifie à peine la chaleur nocturne"*.

L'option **A** énonce cette fonction structurelle exacte avec précision ; toutes les autres options attribuent une recommandation ou un désaccord absents du passage.`,
          lesson: 'Pour les questions du type « principalement afin de », retracez la manière dont le détail cité se connecte à l\'affirmation précédente de l\'auteur plutôt que d\'évaluer le détail de manière isolée.',
        },
        {
          id: 'gre-hub-sample-successive-percent',
          title: 'Inverser une augmentation en pourcentage pour retrouver le prix d\'origine',
          topic: 'Raisonnement quantitatif : Arithmétique (pourcentages et variations successives)',
          stemMd:
            'Une librairie indépendante a augmenté le prix d\'un atlas relié de $25\\%$ en janvier, puis a réduit le prix de janvier de $20\\%$ lors d\'une vente de déstockage au printemps. Si le prix soldé est de €48, quel était le prix d\'origine de l\'atlas avant janvier ?',
          options: [
            { id: 'A', text: '€42', note: 'Suppose que les deux pourcentages produisent d\'une manière ou d\'une autre une augmentation nette positive de $+14\\%$ au lieu de vérifier le produit $1.25 \\times 0.80 = 1.00$.' },
            { id: 'B', text: '€45', note: 'Soustrait $5\\%$ de €48 au lieu de remarquer qu\'une hausse de $25\\%$ suivie d\'une baisse de $20\\%$ annule exactement pour revenir à $100\\%$ de la valeur de départ.' },
            { id: 'C', text: '€48', note: '' },
            { id: 'D', text: '€50', note: 'Traite $+25\\%$ et $-20\\%$ comme s\'ils s\'appliquaient à la même base (donnant $+5\\%$), puis ajuste €48 de manière inexacte.' },
            { id: 'E', text: '€54', note: 'Inverse mal le multiplicateur de déstockage au lieu de multiplier les deux facteurs de variation $1.25$ et $0.80$.' },
          ],
          answer: 'C',
          workingMd: `Traduisez chaque variation en pourcentage par un **multiplicateur décimal** sur le prix de départ $P$ :

- Une augmentation de $25\\%$ multiplie par $1 + 0.25 = 1.25 = \\frac{5}{4}$.
- Une diminution de $20\\%$ sur le nouveau prix multiplie par $1 - 0.20 = 0.80 = \\frac{4}{5}$.

Multipliez les deux facteurs ensemble :

$$P_{\\text{sale}} = P \\times \\frac{5}{4} \\times \\frac{4}{5} = P$$

Les deux modifications s'annulent exactement, donc $P = €48$ (48 euros).`,
          lesson: 'N\'ajoutez ou ne soustrayez jamais de variations de pourcentages brutes sur des bases différentes : écrivez immédiatement $P \\times (1 + r_1)(1 + r_2)$ sous forme de fractions ou de décimaux.',
        },
      ],
    },
  ],
  afterMd: `## À propos de ces exemples

Rédigés et vérifiés par l’équipe pédagogique et d’évaluation d’UniExamer pour ce centre. Aucun d'entre eux n'est une question de l'ETS et aucun n'apparaît dans nos séries d'entraînement chronométrées au GRE.`,
};

export const greFr: HubContent = {
  headline: 'Préparation au GRE General Test : format court, cours gratuit, exercices corrigés et entraînements',
  metaTitle: 'Préparation GRE : Cours, Format & Entraînement',
  metaDescription:
    'Préparez le GRE General Test (1h58) : format Verbal, Quantitatif et Rédaction analytique, notation 130-170, cours gratuit, exercices et entraînements.',
  leadMd: `**L'actuel GRE General Test (administré par ETS) dure 1 heure et 58 minutes (118 minutes) réparties sur cinq sections chronométrées, sans pause planifiée ni section de recherche non notée.** L'examen commence toujours par une épreuve de **Rédaction analytique** (« Analyser un problème ») de 30 minutes notée de **0 à 6** par paliers d'un demi-point, suivie de deux sections de **Raisonnement verbal** (12 questions en 18 minutes, puis 15 questions en 23 minutes ; notées de **130 à 170**) et de deux sections de **Raisonnement quantitatif** (12 questions en 21 minutes, puis 15 questions en 26 minutes ; notées de **130 à 170**, avec une calculatrice de base à l'écran).

Les sections Verbal et Quantitatif sont **adaptatives au niveau de la section** : vos performances sur la première section déterminent la difficulté de la seconde, et **il n'y a pas de pénalité pour les mauvaises réponses**, ne laissez donc jamais une question sans réponse. Étudiez étape par étape avec notre [cours gratuit sur le GRE General Test](/courses/gre) (couvrant le Verbal, le Quantitatif et l'essai d'analyse de problème) et développez votre rythme avec nos [séries chronométrées de Verbal, Quantitatif et de diagnostic](/fr/practice/gre).`,
  status: {
    heading: 'Règles du GRE court : ce qu\'établit l\'ETS et pourquoi nos entraînements s\'effectuent section par section',
    checkedOn: '2026-09-18',
    bodyMd: `**Confirmé par rapport aux spécifications de test de l'ETS**

- **Durée totale et sections (118 minutes) :** Rédaction analytique (1 tâche Issue / 30 min), Verbal 1 (12 questions / 18 min), Verbal 2 (15 / 23), Quantitatif 1 (12 / 21), Quantitatif 2 (15 / 26) ([Structure du test GRE](${STRUCTURE_URL})).
- **Navigation intra-section et absence de pénalité pour mauvaise réponse :** circulez librement en arrière et en avant, marquez des questions avec Mark/Review et modifiez vos réponses au sein de la section active ; les notes récompensent les bonnes réponses sans déduction pour les erreurs ([Stratégies GRE](https://www.ets.org/gre/test-takers/general-test/prepare/strategies-tips.html), [Comprendre vos scores GRE](${SCORES_URL})).
- **Calculatrice de base à l'écran en Quantitatif uniquement :** prend en charge les parenthèses, la racine carrée, les touches de mémoire et un affichage à huit chiffres avec transfert d'affichage pour les entrées numériques à case unique ([Aperçu du raisonnement quantitatif](${QUANT_URL})).

**Pourquoi nous proposons des sections chronométrées et un diagnostic plutôt qu'un blanc complet à cinq sections**

- La Rédaction analytique ne peut pas être notée automatiquement de manière fiable sur une échelle de 0 à 6, et l'ETS ne publie pas de garanties sur l'ordre des sections ni de tables de conversion adaptatives brut-vers-130–170. Plutôt que de deviner des règles non publiées, UniExamer propose des sections chronométrées complètes en Verbal (12 / 15) et Quantitatif (12 / 15) ainsi que notre diagnostic transversal.`,
  },
  routes: {
    heading: 'Choisir le bon test d\'études supérieures : GRE, GMAT Focus Edition ou test Bocconi Master',
    bodyMd: `- **Programmes de master, doctorat et double diplôme dans le monde entier :** le GRE General Test est accepté dans les facultés de sciences, technologie, ingénierie et mathématiques (STEM), d'économie, de sciences sociales, de sciences humaines et de politiques publiques, ainsi que par la grande majorité des programmes de MBA et de masters spécialisés en finance et management.
- **Écoles de commerce exigeant une alternative orientée affaires :** comparez la structure et la pondération des données par rapport à l'édition [GMAT Focus Edition](/exams/gmat).
- **Programmes de MSc de Bocconi :** Bocconi accepte les scores du GRE ou du GMAT pour de nombreuses filières d'études supérieures en plus de son propre test de sélection ; comparez les types de questions et le minutage sur notre [centre de tests d'études supérieures Bocconi](/exams/bocconi-master).`,
  },
  samples: {
    id: 'gre-samples',
    heading: 'Trois questions d\'exemple corrigées en Verbal et Quantitatif au GRE',
    introMd:
      'Résolvez les trois questions avant de consulter la correction détaillée. Chaque exemple renvoie directement à sa leçon au sein de notre cours gratuit sur le GRE.',
    set: greHubSamples,
  },
  studyPlan: {
    id: 'study-plan',
    heading: 'Plan d\'études de huit semaines pour le GRE General Test',
    bodyMd: `Une routine GRE efficace associe des leçons conceptuelles à l'exécution de sections chronométrées afin que ni les nuances de vocabulaire ni les pièges quantitatifs ne fassent perdre des minutes le jour de l'examen.

1. **Semaines 1–2 : Diagnostic + Fondations quantitatives.** Passez notre diagnostic transversal dans [l'entraînement GRE](/fr/practice/gre), puis travaillez les unités d'arithmétique et d'algèbre dans le [cours gratuit sur le GRE](/courses/gre) et entraînez-vous sur [l'arithmétique](/fr/practice/gre?domain=quant-arithmetic) et [l'algèbre](/fr/practice/gre?domain=quant-algebra), en accordant une attention particulière à la stratégie de comparaison quantitative.
2. **Semaines 3–4 : Complétion de texte, Équivalence de phrases et Géométrie/Données.** Terminez les unités verbales du [cours GRE](/courses/gre), pratiquez la prédiction de mots-clés dans [Complétion de texte](/fr/practice/gre?domain=verbal-text-completion) et [Équivalence de phrases](/fr/practice/gre?domain=verbal-sentence-equivalence), et travaillez [la géométrie](/fr/practice/gre?domain=quant-geometry) et [l'analyse de données](/fr/practice/gre?domain=quant-data-analysis).
3. **Semaines 5–6 : Compréhension de lecture et structure de l'essai d'analyse de problème.** Exercez-vous sur les questions de rôle d'argument et d'inférence en [Compréhension de lecture](/fr/practice/gre?domain=verbal-reading-comprehension) parallèlement à des plans de 30 minutes pour [Analyser un problème](/fr/practice/gre?domain=aw-analyze-an-issue) en utilisant notre unité de rédaction analytique.
4. **Semaines 7–8 : Sections chronométrées de 12 et 15 questions.** Exécutez les modèles complets chronométrés de Verbal (18 min / 23 min) et de Quantitatif (21 min / 26 min) dans [l'entraînement GRE](/fr/practice/gre), en pratiquant un tri rapide en deux passages et en veillant à ne laisser aucune case vide avant que l'horloge n'affiche zéro.`,
  },
  updatedOn: '2026-12-02',
  translationNote: {
    title: 'Traduction en attente de relecture',
    bodyMd: 'Cette page a été rédigée en français par l’équipe pédagogique et d’évaluation d’UniExamer à partir de la version anglaise. Si vous relevez une erreur de langue ou de contenu, [écrivez-nous](/fr/about/support). En cas de doute, les sources officielles de l’organisme organisateur font foi.',
  },
  sources: [
    { label: 'Structure et minutage du GRE General Test', url: STRUCTURE_URL, publisher: 'ETS' },
    { label: 'Aperçu du contenu du GRE General Test', url: CONTENT_URL, publisher: 'ETS' },
    { label: 'Mesure de rédaction analytique du GRE', url: AW_URL, publisher: 'ETS' },
    { label: 'Mesure de raisonnement verbal du GRE', url: VERBAL_URL, publisher: 'ETS' },
    { label: 'Mesure de raisonnement quantitatif du GRE', url: QUANT_URL, publisher: 'ETS' },
    { label: 'Comprendre vos scores au GRE General Test', url: SCORES_URL, publisher: 'ETS' },
    { label: 'Stratégies et conseils pour le GRE General Test', url: 'https://www.ets.org/gre/test-takers/general-test/prepare/strategies-tips.html', publisher: 'ETS' },
    { label: 'Bulletin d\'information du GRE (PDF)', url: BULLETIN_PDF, publisher: 'ETS' },
  ],
};
