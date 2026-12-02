import type { SampleQuestionSet } from '@/lib/content/guides';
import type { HubContent } from '../hub-content';

const DIRECTIONS_PDF = 'https://satsuite.collegeboard.org/media/pdf/english-sat-test-directions-bb.pdf';
const FRAMEWORK_PDF = 'https://satsuite.collegeboard.org/media/pdf/assessment-framework-for-digital-sat-suite.pdf';
const SPEC_OVERVIEW_PDF = 'https://satsuite.collegeboard.org/media/pdf/digital-sat-test-spec-overview.pdf';
const WHAT_TO_EXPECT = 'https://satsuite.collegeboard.org/sat/what-to-bring-do/what-to-expect';
const STRUCTURE_PAGE = 'https://satsuite.collegeboard.org/sat/whats-on-the-test/structure';
const CALCULATOR_PAGE = 'https://satsuite.collegeboard.org/sat/whats-on-the-test/math/calculator-use';
const HOW_SCORES_CALCULATED = 'https://satsuite.collegeboard.org/scores/what-scores-mean/how-scores-calculated';
const BLUEBOOK_TOOLS = 'https://bluebook.collegeboard.org/students/tools';

const digitalSatHubSamples: SampleQuestionSet = {
  sections: [
    {
      id: 'sat-rw-and-math-samples',
      heading: 'Trois exemples de questions corrigées du SAT Digital',
      introMd:
        'Une question discrète de lecture et écriture et deux questions de mathématiques représentant le mélange de questions de Bluebook. Quatre options en choix multiple (ou valeur exacte produite par l’étudiant en mathématiques à réponse construite), pas de calculatrice en lecture et écriture, Desmos disponible tout au long des mathématiques et aucune pénalité en cas de devinette.',
      questions: [
        {
          id: 'sat-hub-sample-words-in-context',
          title: 'Choisir le mot le plus précis selon le contexte',
          topic: 'Lecture et écriture : Métier et structure (Mots en contexte)',
          stimulusMd:
            'Les historiens de l’architecture ont longtemps supposé que les voûtes en brique du XIIIe siècle dans le nord de l’Allemagne suivaient un plan unique balte. Des balayages laser récents de joints de mortier à Lübeck et Wismar racontent une histoire plus subtile : les maçons locaux ont ajusté à plusieurs reprises la courbure des nervures à mi-portée chaque fois que le cintre en bois s’affaissait de manière inégale, suggérant que la stabilité structurelle devait autant à la résolution de problèmes _______ sur site qu’à tout manuel hérité.',
          stemMd:
            'Quel choix complète le texte avec le mot ou l’expression le plus logique et précis ?',
          options: [
            { id: 'A', text: 'improvisés', note: '' },
            { id: 'B', text: 'cérémoniels', note: 'Cérémoniels fait référence à un affichage rituel formel, alors qu’ajuster la courbure des nervures lorsque le bois s’affaisse décrit une adaptation structurelle pratique.' },
            { id: 'C', text: 'redondants', note: 'Redondant signifie inutile ou dupliqué, ce qui contredit l’affirmation du passage selon laquelle ces ajustements étaient essentiels à la stabilité.' },
            { id: 'D', text: 'prédéterminés', note: 'Prédéterminé signifie fixé à l’avance, l’exact opposé d’un ajustement à mi-portée en réponse à un affaissement inégal.' },
          ],
          answer: 'A',
          workingMd: `Le contraste après le deux-points établit deux explications opposées : suivre un « plan unique balte » ou un « manuel hérité » par rapport à l’ajustement de la courbure des nervures **à mi-portée chaque fois que le cintre en bois s’affaissait de manière inégale**.

Pour correspondre à ce contraste, le vide doit signifier spontané ou adapté sur le moment :

- **A (« improvisés »)** : saisit directement l’ajustement à mi-portée en réponse à un affaissement inattendu plutôt que de s’appuyer sur un manuel fixe.
- **B (« cérémoniels »)**, **C (« redondants »)** et **D (« prédéterminés »)** manquent ou inversent l’adaptation pratique sur le moment décrite.`,
          lesson: 'Pour les questions de mots en contexte au SAT, lisez d’abord après le deux-points ou le mot de transition : la phrase paraphrase presque toujours le sens exact requis dans le vide.',
        },
        {
          id: 'sat-hub-sample-linear-balance',
          title: 'Trouver quand un système linéaire a une infinité de solutions',
          topic: 'Mathématiques : Algèbre (systèmes de deux équations linéaires)',
          stemMd:
            'Dans le plan $xy$, le système ci-dessous est composé de deux équations linéaires où $k$ et $m$ sont des constantes :\n\n$$6x - 9y = 15$$\n$$kx + 6y = m$$\n\nSi le système a une infinité de solutions, quelle est la valeur de $k + m$ ?',
          options: [
            { id: 'A', text: '$-14$', note: '' },
            { id: 'B', text: '$-6$', note: 'Correspond à conserver correctement $k = -4$ tout en inversant le signe de $m$ à $-2$ au lieu de $-10$ (en utilisant la soustraction plutôt que de multiplier $15$ par $-2/3$).' },
            { id: 'C', text: '$4$', note: 'Ajoute $+4$ au lieu de $-4$ pour $k$ et mélange les signes des coefficients lors de l’association de $+6y$ à $-9y$.' },
            { id: 'D', text: '$14$', note: 'A la bonne magnitude mais inverse les deux signes : multiplier $6x - 9y = 15$ par $-2/3$ donne un $k$ négatif et un $m$ négatif.' },
          ],
          answer: 'A',
          workingMd: `Deux équations linéaires en $x$ et $y$ ont une infinité de solutions lorsqu’elles représentent la **même droite**, ce qui signifie qu’une équation est un multiple constant $c$ de l’autre.

Comparez les coefficients de $y$ :

$$-9c = 6 \\implies c = -\\frac{6}{9} = -\\frac{2}{3}$$

Multipliez toute la première équation $6x - 9y = 15$ par $c = -\\frac{2}{3}$ :

$$k = 6 \\left(-\\frac{2}{3}\\right) = -4, \\qquad m = 15 \\left(-\\frac{2}{3}\\right) = -10$$

Par conséquent, $k + m = -4 + (-10) = -14$.`,
          lesson: 'Pour une infinité de solutions dans $ax + by = d$, associez d’abord la paire de coefficients connue pour trouver le facteur d’échelle exact, puis appliquez ce même facteur (signe inclus) à chaque terme.',
        },
        {
          id: 'sat-hub-sample-parabola-minimum',
          title: 'Lire le minimum d’une parabole à partir de ses racines factorisées',
          topic: 'Mathématiques : Mathématiques avancées (fonctions quadratiques et forme canonique)',
          stemMd:
            'La fonction quadratique $g$ est définie par $g(x) = 2(x + 3)(x - 5)$. Quelle est la valeur minimale de $g(x)$ ?',
          options: [
            { id: 'A', text: '$-32$', note: '' },
            { id: 'B', text: '$-30$', note: 'Évalue $g(0) = 2(3)(-5) = -30$, l’ordonnée à l’origine, plutôt que le minimum à l’axe de symétrie $x = 1$.' },
            { id: 'C', text: '$-16$', note: 'Trouve $(1 + 3)(1 - 5) = -16$ avec précision, puis oublie de multiplier par le coefficient directeur $2$.' },
            { id: 'D', text: '$1$', note: 'Donne la coordonnée $x$ où se produit le minimum ($x = 1$), et non la valeur minimale $g(1)$.' },
          ],
          answer: 'A',
          workingMd: `Puisque le coefficient directeur $2$ est positif, la parabole est ouverte vers le haut et atteint son minimum au sommet.

1. Trouvez la coordonnée $x$ du sommet comme le milieu des racines $x = -3$ et $x = 5$ :
   $$h = \\frac{-3 + 5}{2} = 1$$
2. Substituez $x = 1$ dans $g(x)$ :
   $$g(1) = 2(1 + 3)(1 - 5) = 2(4)(-4) = -32$$

Remarquez également que l’énoncé demande la **valeur minimale de $g(x)$**, qui est la valeur en $y$ ($-32$), et non la coordonnée $x$ ($1$).`,
          lesson: 'Lorsqu’une fonction quadratique est déjà factorisée sous la forme $a(x - r_1)(x - r_2)$, faites la moyenne des racines directement pour obtenir $h = (r_1 + r_2)/2$ au lieu de développer sous forme standard.',
        },
      ],
    },
  ],
  afterMd: `## À propos de ces exemples

Rédigés et vérifiés par l’équipe pédagogique et d’évaluation d’UniExamer spécifiquement pour cette page. Ce sont des exercices pédagogiques originaux — jamais de vraies questions du College Board — qui restent en dehors de notre banque d’entraînement notée afin de ne gâcher aucune session chronométrée.`,
};

export const digitalSatFr: HubContent = {
  headline: 'Préparation au SAT Digital : format Bluebook, score adaptatif, exemples corrigés et entraînement',
  metaTitle: 'SAT Digital : Format, Score, Exemples & Pratique',
  metaDescription:
    'Préparez le SAT Digital : format adaptatif Bluebook (98 questions), score IRT (400–1600), exemples corrigés (Lecture & Math) et simulations complètes.',
  leadMd: `**Le SAT Digital est l’examen d’entrée à l’université adaptatif en deux étapes du College Board administré dans l’application Bluebook : 98 questions en 2 heures et 14 minutes (134 minutes de temps de test) plus une pause de 10 minutes.** Chaque test comporte deux sections divisées en deux modules chronométrés séparément : **Lecture et écriture** (2 modules × 27 questions en 32 minutes = 54 questions en 64 minutes, choix multiple à quatre options avec des passages discrets de 25 à 150 mots et sans calculatrice) et **Mathématiques** (2 modules × 22 questions en 35 minutes = 44 questions en 70 minutes, ~75 % de choix multiples et ~25 % de réponses produites par l’étudiant, avec la calculatrice graphique **Desmos** intégrée et une feuille de formules à chaque question).

Dans chaque section, la performance au Module 1 vous oriente vers un Module 2 de difficulté supérieure ou inférieure, et chaque module comprend **2 questions préliminaires non notées** (25 opérationnelles + 2 préliminaires par module de lecture/écriture ; 20 opérationnelles + 2 préliminaires par module de mathématiques). Les scores vont de **400 à 1600** (**200–800** par section) en utilisant la théorie de la réponse à l’item (IRT) **sans pénalité pour les mauvaises réponses**, donc ne laissez jamais de question sans réponse. Lancez immédiatement un [module chronométré, simulation complète de 98 questions ou diagnostic](/fr/practice/digital-sat).`,
  translationNote: {
    title: 'Traduction en attente de relecture',
    bodyMd: 'Cette page a été rédigée en français par l’équipe pédagogique et d’évaluation d’UniExamer à partir de la version anglaise. Si vous relevez une erreur de langue ou de contenu, [écrivez-nous](/fr/about/support). En cas de doute, les sources officielles de l’organisme organisateur font foi.',
  },
  status: {
    heading: 'Règles actuelles du test Bluebook : ce qui est vérifié et comment notre simulation y correspond',
    checkedOn: '2026-09-18',
    bodyMd: `**Publié par le College Board**

- **Quatre modules chronométrés séparément avec un entracte de 10 minutes :** Module 1 de lecture et écriture (27 questions / 32 min), Module 2 de lecture et écriture (27 / 32), pause de 10 minutes, Module 1 de mathématiques (22 / 35), Module 2 de mathématiques (22 / 35) ([structure du SAT](${STRUCTURE_PAGE})).
- **Navigation libre dans un module, verrouillage strict entre les modules :** vous pouvez sauter, marquer et revisiter n’importe quelle question dans le module actif, mais une fois qu’un module est soumis, vous ne pouvez pas y revenir ([consignes de test Bluebook](${DIRECTIONS_PDF})).
- **Calculatrice Desmos tout au long des mathématiques :** les calculatrices sont interdites en lecture et écriture et autorisées pour chaque question de mathématiques ([politique concernant la calculatrice](${CALCULATOR_PAGE})).
- **Pas de pénalité de devinette et 2 questions préliminaires par module :** les scores reflètent les estimations de capacité IRT sur les éléments opérationnels ; les réponses omises et erronées rapportent le même score ([comment les scores SAT sont calculés](${HOW_SCORES_CALCULATED})).

**Ce qu’UniExamer déclare en toute transparence**

- Le College Board ne publie pas ses seuils numériques de routage du Module 1 ni ses tables de conversion brute vers l’IRT 400–1600, de sorte que notre simulation complète utilise notre propre seuil de routage de 60 % et rapporte la précision brute, la précision par domaine et le rythme par question plutôt qu’un score SAT converti inventé.`,
  },
  routes: {
    heading: 'Où le SAT Digital s’applique : universités américaines et diplômes européens dispensés en anglais',
    bodyMd: `- **Admissions de premier cycle aux États-Unis et mondiales en anglais :** largement utilisé pour les candidatures de licence aux États-Unis, les collèges d’honneur et les bourses au mérite parallèlement à la moyenne générale et aux essais.
- **Universités privées italiennes (telles que Bocconi) :** l’Université Bocconi accepte le SAT aux côtés de son propre test de sélection ; comparez les formats de test sur notre [hub du test en ligne Bocconi](/fr/exams/bocconi-online-test).
- **Diplômes publics européens d’ingénierie et techniques :** certaines écoles d’ingénieurs européennes acceptent les scores SAT (par exemple, le Politecnico di Torino a indiqué le SAT comme voie alternative pour l’admission en ingénierie 2026/27 sur notre [hub Politecnico di Torino](/exams/politecnico-di-torino-til)), tandis que les programmes publics italiens de sciences, d’ingénierie et d’économie dispensés en anglais utilisent centralement le [CISIA CEnT-S](/fr/exams/cisia-cent-s).`,
  },
  samples: {
    id: 'digital-sat-samples',
    heading: 'Exemples de questions corrigées du SAT Digital',
    introMd:
      'Résolvez d’abord chaque question, puis ouvrez la démonstration complète et les notes sur les distracteurs pour comprendre pourquoi les mauvaises réponses piègent les lecteurs pressés.',
    set: digitalSatHubSamples,
  },
  studyPlan: {
    id: 'study-plan',
    heading: 'Plan de préparation au SAT Digital en six semaines',
    bodyMd: `Étant donné que le SAT Digital ne pénalise jamais les mauvaises réponses et mélange de courts passages discrets avec des mathématiques à forte composante algébrique, associer des séries de domaines ciblés à des modules uniques chronométrés renforce la précision avant l’endurance complète.

1. **Semaine 1 : Diagnostic de référence et journal des erreurs.** Passez notre [diagnostic SAT Digital de 16 questions](/fr/practice/digital-sat) dans les huit domaines de contenu pour identifier si la vitesse ou les lacunes fondamentales coûtent le plus de points.
2. **Semaines 2–3 : Précision en lecture et écriture.** Entraînez-vous avec des exercices non chronométrés sur [Métier et structure](/fr/practice/digital-sat?domain=craft-and-structure), [Information et idées](/fr/practice/digital-sat?domain=information-and-ideas), [Conventions de l’anglais standard](/fr/practice/digital-sat?domain=standard-english-conventions) et [Expression des idées](/fr/practice/digital-sat?domain=expression-of-ideas), en vous entraînant à identifier les limites des propositions et les rôles de transition avant de vérifier les choix.
3. **Semaines 4–5 : Algèbre, mathématiques avancées et précision des réponses numériques.** Exercez [Algèbre](/fr/practice/digital-sat?domain=algebra), [Mathématiques avancées](/fr/practice/digital-sat?domain=advanced-math), [Résolution de problèmes et analyse de données](/fr/practice/digital-sat?domain=problem-solving-and-data-analysis) et [Géométrie et trigonométrie](/fr/practice/digital-sat?domain=geometry-and-trigonometry), en pratiquant à la fois la mise en place algébrique et la vérification graphique rapide.
4. **Semaine 6 : Modules chronométrés de 27 et 22 questions + répétitions générales complètes de 134 minutes.** Passez à des modules chronométrés uniques dans [l’entraînement SAT Digital](/fr/practice/digital-sat) et terminez par deux simulations adaptatives complètes de 98 questions pour ancrer le rythme, la discipline des pauses et la devinette sur les questions marquées avant le jour du test.`,
  },
  updatedOn: '2026-12-02',
  sources: [
    { label: 'Structure du test SAT : deux sections, minutage des modules et pause de 10 minutes', url: STRUCTURE_PAGE, publisher: 'College Board' },
    { label: 'Consignes de test Bluebook : nombre de modules, verrouillage des modules et réponses produites par l’étudiant', url: DIRECTIONS_PDF, publisher: 'College Board' },
    { label: 'Cadre d’évaluation de la suite SAT Digital', url: FRAMEWORK_PDF, publisher: 'College Board' },
    { label: 'Aperçu des spécifications du test SAT Digital', url: SPEC_OVERVIEW_PDF, publisher: 'College Board' },
    { label: 'Comment les scores SAT sont calculés', url: HOW_SCORES_CALCULATED, publisher: 'College Board' },
    { label: 'À quoi s’attendre le jour du test SAT', url: WHAT_TO_EXPECT, publisher: 'College Board' },
    { label: 'Politique concernant la calculatrice de mathématiques SAT et Desmos intégré', url: CALCULATOR_PAGE, publisher: 'College Board' },
    { label: 'Outils de test pour les étudiants Bluebook', url: BLUEBOOK_TOOLS, publisher: 'College Board' },
  ],
};
