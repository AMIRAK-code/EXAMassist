import type { SampleQuestionSet } from '@/lib/content/guides';
import type { HubContent } from '../hub-content';
import {
  CISIA_CALENDAR,
  CISIA_CENT_PAGE,
  CISIA_CENT_RULES,
  CISIA_CENT_RULES_PDF,
  CISIA_CENT_S_STRUCTURE,
  CISIA_CENT_S_UNIVERSITIES,
} from '../official-links';

/**
 * Hub principal CISIA CEnT-S (/fr/exams/cisia-cent-s).
 *
 * Version française rédigée à partir du hub anglais vérifié le 1er décembre 2026.
 */

const centSHubSamples: SampleQuestionSet = {
  sections: [
    {
      id: 'cent-s-hub-samples',
      heading: 'Trois exemples corrigés rapides du CEnT-S',
      introMd:
        'Une question originale de Mathématiques, de Raisonnement sur des textes et données, et de Chimie — cinq options, une seule correcte, sans calculatrice, notée +1 / 0 / −0,25. Six autres exemples corrigés (un pour chaque section du test) sont disponibles dans notre [guide des questions types du CEnT-S](/guides/cent-s-sample-questions).',
      questions: [
        {
          id: 'cents-hub-sample-logarithm-domain',
          title: 'Résolution d’une équation logarithmique sans racines étrangères',
          topic: 'Mathématiques : exponentielles et logarithmes',
          stemMd: 'Combien de solutions réelles l’équation $\\log_3(x + 2) + \\log_3(x - 4) = 3$ possède-t-elle ?',
          options: [
            { id: 'A', text: '$0$', note: 'Il existe une racine réelle supérieure à $4$ ($x = 7$), l’équation n’est donc pas impossible.' },
            { id: 'B', text: '$1$', note: '' },
            { id: 'C', text: '$2$', note: 'Compte les deux racines de $(x + 2)(x - 4) = 27$ ($x = 7$ et $x = -5$), en oubliant que $\\log_3(x - 4)$ impose $x > 4$.' },
            { id: 'D', text: '$3$', note: 'Confond le second membre $3$ avec le nombre de solutions ; une équation du second degré admet au plus deux racines.' },
            { id: 'E', text: 'Une infinité', note: 'L’équation n’est une égalité vérifiée qu’en des racines isolées, et non sur tout un intervalle.' },
          ],
          answer: 'B',
          workingMd: `Écrivez d’abord la condition de domaine : les deux arguments doivent être strictement positifs, donc $x + 2 > 0$ et $x - 4 > 0$, ce qui impose conjointement $x > 4$.

Pour $x > 4$, regroupez les logarithmes à l’aide de $\\log_3 A + \\log_3 B = \\log_3(AB)$ :

$$\\log_3\\big[(x + 2)(x - 4)\\big] = 3 \\implies (x + 2)(x - 4) = 3^3 = 27$$

Développez et factorisez :

$$x^2 - 2x - 8 = 27 \\implies x^2 - 2x - 35 = 0 \\implies (x - 7)(x + 5) = 0$$

Parmi les deux racines algébriques $x = 7$ et $x = -5$, seule $x = 7$ vérifie $x > 4$ (vérification : $\\log_3 9 + \\log_3 3 = 2 + 1 = 3$). Il existe donc **1** solution réelle.`,
          lesson: 'Écrivez l’inéquation de domaine avant de fusionner les logarithmes : fusionner $\\log(A) + \\log(B)$ en $\\log(AB)$ élargit le domaine partout où $A$ et $B$ sont simultanément négatifs.',
        },
        {
          id: 'cents-hub-sample-table-rate',
          title: 'Comparaison de pourcentages et de totaux bruts dans un tableau',
          topic: 'Raisonnement sur des textes et données : interprétation de données',
          stimulusMd: `| Campus | Candidats | Admis | Inscrits |
| --- | ---: | ---: | ---: |
| Nord | 800 | 200 | 150 |
| Centre | 500 | 150 | 120 |
| Port | 400 | 160 | 104 |`,
          stemMd:
            'Le tableau présente les candidatures, les offres d’admission et les inscriptions effectives dans trois campus lors d’une session. Chaque étudiant inscrit disposait d’une offre d’admission. Quel campus a enregistré le **taux de rendement** (*yield rate*, soit les étudiants inscrits en pourcentage des étudiants admis) le plus élevé ?',
          options: [
            { id: 'A', text: 'Nord, à 75 %', note: 'Le rendement du Nord est de $150 / 200 = 75\\%$, ce qui est inférieur aux $80\\%$ du Centre. Le Nord a seulement le plus grand effectif brut d’inscrits.' },
            { id: 'B', text: 'Centre, à 80 %', note: '' },
            { id: 'C', text: 'Port, à 65 %', note: 'Port affiche le taux d’admission le plus élevé ($160 / 400 = 40\\%$), et non le taux de rendement le plus élevé ($104 / 160 = 65\\%$).' },
            { id: 'D', text: 'Centre, à 24 %', note: '$120 / 500 = 24\\%$ divise les étudiants inscrits par le total des candidats au lieu des étudiants admis.' },
            { id: 'E', text: 'Nord et Centre à égalité à 75 %', note: 'Le ratio du Centre vaut $120 / 150 = 4 / 5 = 80\\%$, et non $75\\%$.' },
          ],
          answer: 'B',
          workingMd: `L’énoncé définit le taux de rendement comme **inscrits $\\div$ admis** :

- **Nord :** $\\frac{150}{200} = \\frac{3}{4} = 75\\%$
- **Centre :** $\\frac{120}{150} = \\frac{4}{5} = 80\\%$
- **Port :** $\\frac{104}{160} = \\frac{13}{20} = 65\\%$

Le campus Centre présente le taux de rendement le plus élevé, à **80 %**.`,
          lesson: 'Entourez le dénominateur exact nommé dans l’énoncé avant de diviser : les distracteurs de tableaux associent presque toujours le bon campus au mauvais dénominateur ou au total brut le plus élevé.',
        },
        {
          id: 'cents-hub-sample-dilution-ph',
          title: 'Dilution d’un acide monoprotique fort',
          topic: 'Chimie : solutions, acides, bases et pH',
          stemMd:
            'À $25\\,^\\circ\\mathrm{C}$, $10\\,\\mathrm{mL}$ d’une solution aqueuse de $\\mathrm{HCl}$ de $\\mathrm{pH} = 2$ sont dilués avec de l’eau pure jusqu’à un volume final de $1,0\\,\\mathrm{L}$. Quel est le $\\mathrm{pH}$ de la solution obtenue ?',
          options: [
            { id: 'A', text: '$3$', note: 'Une augmentation de $\\mathrm{pH}$ de $1$ unité correspond à une dilution par $10$ ($10\\,\\mathrm{mL}$ à $100\\,\\mathrm{mL}$), et non à une dilution par $100$ jusqu’à $1,0\\,\\mathrm{L}$.' },
            { id: 'B', text: '$4$', note: '' },
            { id: 'C', text: '$5$', note: 'Correspond à une dilution par $1000$ ($[\\mathrm{H^+}] = 10^{-5}\\,\\mathrm{M}$), ce qui nécessiterait de diluer $10\\,\\mathrm{mL}$ jusqu’à $10\\,\\mathrm{L}$.' },
            { id: 'D', text: '$6$', note: 'Ajoute $4$ unités au lieu de $2$ ; $1,0\\,\\mathrm{L} = 1000\\,\\mathrm{mL}$ correspond à $100 \\times 10\\,\\mathrm{mL}$, et non à $10{,}000 \\times 10\\,\\mathrm{mL}$.' },
            { id: 'E', text: '$0.02$', note: 'Divise la valeur du $\\mathrm{pH}$ elle-même par $100$ ; la dilution réduit la concentration molaire $[\\mathrm{H^+}]$, tandis que le $\\mathrm{pH} = -\\log_{10}[\\mathrm{H^+}]$ varie de façon additive.' },
          ],
          answer: 'B',
          workingMd: `$\\mathrm{HCl}$ est un acide monoprotique fort ; à $\\mathrm{pH} = 2$, on a donc $[\\mathrm{H^+}]_1 = 10^{-2}\\,\\mathrm{M}$.

Convertissez les deux volumes dans la même unité : $V_1 = 10\\,\\mathrm{mL}$ et $V_2 = 1,0\\,\\mathrm{L} = 1000\\,\\mathrm{mL}$. Le facteur de dilution est $\\frac{1000}{10} = 100$ :

$$[\\mathrm{H^+}]_2 = \\frac{10^{-2}\\,\\mathrm{M}}{100} = 10^{-4}\\,\\mathrm{M}$$

Comme $10^{-4}\\,\\mathrm{M}$ reste deux ordres de grandeur au-dessus de l’autoprotolyse de l’eau ($10^{-7}\\,\\mathrm{M}$), $\\mathrm{pH} = -\\log_{10}(10^{-4}) = 4$.`,
          lesson: 'Chaque dilution par $10$ d’un acide fort augmente son $\\mathrm{pH}$ de $1$ unité (tant que la concentration finale demeure bien supérieure à $10^{-7}\\,\\mathrm{M}$). Convertissez millilitres et litres avant de compter les puissances de dix.',
        },
      ],
    },
  ],
  afterMd: `## À propos de ces exemples

Rédigés et relus par l’équipe pédagogique et d’évaluation d’UniExamer pour ce guide, et publiés le 1er décembre 2026. Ce sont des exercices originaux — jamais de vraies questions CISIA — et ils sont exclus de la banque de questions en direct afin que leur lecture ne gâche aucune session chronométrée. Pour découvrir un exemple corrigé de chacune des six sections du CEnT-S, consultez le [guide des questions types du CEnT-S avec corrections détaillées](/guides/cent-s-sample-questions).`,
};

export const centSFr: HubContent = {
  translationNote: {
    title: 'Traduction en attente de relecture',
    bodyMd: 'Cette page a été rédigée en français par l’équipe pédagogique et d’évaluation d’UniExamer à partir de la version anglaise. Si vous relevez une erreur de langue ou de contenu, [écrivez-nous](/fr/about/support). En cas de doute, les sources officielles de l’organisme organisateur font foi.',
  },
  headline: 'Préparation CISIA CEnT-S : format 2026/27, cours gratuit, 70 diapos & 500+ questions',
  metaTitle: 'Prépa CISIA CEnT-S : Cours, 70 Diapos & Test',
  metaDescription:
    'Préparation CISIA CEnT-S (2026/27) : cours interactif gratuit, 70 diapositives, questions corrigées, simulation de 65 questions et programme officiel.',
  leadMd: `**Le CEnT-S (*CISIA English Test – Sciences*) est le concours d’entrée unifié en anglais de CISIA pour les licences et cursus à cycle unique dispensés en anglais dans les universités publiques italiennes.** Introduit en novembre 2025 pour remplacer les anciens English TOLC-I, English TOLC-E et English TOLC-F, le CEnT-S 2026/27 comprend **65 questions à cinq options réparties en six sections chronométrées séparément en 140 minutes** : Compréhension de textes (10 en 30 min), Mathématiques (15 en 30 min), Raisonnement sur des textes et données (15 en 30 min), Biologie (10 en 20 min), Chimie (10 en 20 min) et Physique (5 en 10 min), avec **calculatrice interdite**.

Le barème brut attribue **+1** pour une bonne réponse, **0** pour une absence de réponse et **−0,25** pour une mauvaise réponse ; à la fin de chaque macro-période, CISIA publie également un **score normalisé** ajusté selon la difficulté de la version du test, et chaque université pondère les sections correspondant à sa formation. Commencez immédiatement avec notre [cours interactif gratuit du CEnT-S](/courses/cent-s), parcourez le [support de cours de 70 diapositives du CEnT-S](/courses/cent-s/slides), consultez les [exemples de questions corrigées pour les six sections](/guides/cent-s-sample-questions) ou passez le test diagnostique gratuit de 12 questions.`,
  status: {
    heading: 'Cycle CEnT-S 2026/27 : macro-périodes, modalités et règles confirmées par CISIA',
    checkedOn: '2026-12-01',
    bodyMd: `**Confirmé de première main sur les pages du CEnT-S de CISIA et dans le règlement officiel**

- **Cycle d’administration :** **du 1er novembre 2026 au 31 octobre 2027** selon les amendements d’octobre 2026 de CISIA ([structure et programme](${CISIA_CENT_S_STRUCTURE})).
- **Cinq macro-périodes et dates de publication des scores normalisés** ([PDF du règlement CEnT](${CISIA_CENT_RULES_PDF}), art. 1.4 et 2) :
  1. **Novembre – Décembre – Janvier** → score normalisé publié au plus tard le **29 janvier**
  2. **Février – Mars** → score normalisé publié au plus tard le **31 mars**
  3. **Avril – Mai** → score normalisé publié au plus tard le **31 mai**
  4. **Juin – Juillet** → score normalisé publié au plus tard le **30 juillet**
  5. **Août – Septembre** → score normalisé publié au plus tard le **17 septembre**
- **Une tentative par macro-période et frais de 55 € :** vous pouvez passer le CEnT-S **au maximum une fois par macro-période**, quelle que soit l’université ou la modalité de passation, moyennant des frais d’inscription non remboursables de **55 €** ([règles du CEnT](${CISIA_CENT_RULES})).
- **Deux modalités de passation :** **CEnT@UNI** dans les salles informatiques des universités, et **CEnT@HOME** à distance via une salle virtuelle Webex à l’aide d’un ordinateur portable et d’une caméra de téléphone mobile placée derrière vous à environ $45^\\circ$ montrant votre bureau, vos mains, le bord de l’écran et la porte fermée de la pièce. Vérifiez toujours l’avis d’admission (*bando*) de votre université : certains établissements — dont le **Politecnico di Torino** à partir de 2027/28 — n’acceptent que le **CEnT@UNI (en présentiel)**.
- **Score brut vs score normalisé :** à la fin de votre épreuve, vous voyez immédiatement vos résultats bruts par section ; CISIA ajoute ensuite un facteur de correction de macro-période $(N_{\\text{section}} - \\sum \\text{coefficients de facilité des items})$ par section à la clôture de la macro-période ([fonctionnement de la normalisation du CEnT-S](/guides/cent-s-normalised-score-and-macro-periods)).`,
  },
  routes: {
    heading: 'Quelles universités et filières utilisent le CEnT-S (et quand vous avez besoin du TOLC ou de l’IMAT)',
    bodyMd: `La [page des universités participantes](${CISIA_CENT_S_UNIVERSITIES}) de CISIA (vérifiée le 1er décembre 2026) répertorie **19 universités publiques italiennes** utilisant le CEnT-S pour les admissions 2026/27 — **Politecnico di Milano, Université Sapienza de Rome, Université de Padoue, Université de Milan (La Statale), Milano-Bicocca, Pise, Trente, Florence, Pavie, Université Libre de Bolzano, Campania Luigi Vanvitelli, Brescia, Messine, Pérouse, Trieste, Udine, Chieti-Pescara, Cassino et Teramo** — avec l’arrivée du **Politecnico di Torino** à partir de la rentrée internationale **2027/28** ([guide de transition PoliTo](/exams/politecnico-di-torino-til)).

- **Ingénierie, Informatique, Sciences, Économie, Pharmacie, Biologie et Psychologie en anglais :** consultez le *bando* du programme pour vérifier s’il exige le **CEnT-S**, quelles sections il pondère (de nombreux cursus d’ingénierie et d’économie accordent un poids élevé aux Mathématiques et au Raisonnement et un poids nul à la Biologie/Chimie, alors que la pharmacie et les sciences de la vie privilégient la Biologie et la Chimie), et si le **CEnT@HOME** est accepté en plus du **CEnT@UNI**.
- **Médecine, Odontologie et Médecine vétérinaire en anglais dans les universités publiques :** ces formations n’utilisent **pas** le CEnT-S ; elles recrutent via le concours national **IMAT** (60 questions en 100 minutes, +1,5 / 0 / −0,4). Préparez-vous sur notre [hub IMAT](/fr/exams/imat) et notre [cours IMAT gratuit](/courses/imat).
- **Licences dispensées en italien :** les formations en langue italienne continuent d’utiliser les tests italiens **TOLC-I, TOLC-E et TOLC-F** de CISIA. Préparez-vous sur notre [hub CISIA TOLC](/exams/cisia-tolc).`,
  },
  samples: {
    id: 'samples',
    heading: 'Exemples de questions corrigées du CEnT-S',
    introMd:
      'Essayez chaque question à cinq options sans calculatrice avant d’ouvrir le corrigé étape par étape et l’analyse des distracteurs.',
    set: centSHubSamples,
  },
  studyPlan: {
    id: 'study-plan',
    heading: 'Comment préparer le CEnT-S : un programme en huit semaines',
    bodyMd: `**Étape zéro : lisez le *bando* de votre université cible avant de commencer à réviser.** Les Mathématiques (15 questions) et le Raisonnement sur des textes et données (15 questions) totalisent **30 des 65 questions (46 %)**, et la Compréhension de textes en ajoute **10 autres (62 % sur ces trois sections)**. Vérifiez comment votre cursus pondère la Biologie (10), la Chimie (10) et la Physique (5) afin d’adapter vos heures d’étude au barème de classement. Aucun score d’entraînement ne peut prédire le score normalisé par cohorte de CISIA.

1. **Semaines 1–2 : Bases quantitatives et de raisonnement (sans chronomètre).** Complétez les unités 1, 3 et 4 de notre [cours interactif gratuit du CEnT-S](/courses/cent-s), révisez les diapositives 1 à 40 du [support de cours de 70 diapositives du CEnT-S](/courses/cent-s/slides), et entraînez-vous sur des séries non chronométrées en [Mathématiques](/fr/practice/cent-s?domain=cents-mathematics) et [Raisonnement sur des textes et données](/fr/practice/cent-s?domain=cents-reasoning-data) uniquement avec papier et stylo.
2. **Semaines 3–4 : Compréhension de textes et les trois sciences.** Travaillez les unités 2, 5, 6 et 7 du [cours du CEnT-S](/courses/cent-s) (diapositives 41 à 70 du [support de cours](/courses/cent-s/slides)), puis entraînez-vous en [Compréhension de textes](/fr/practice/cent-s?domain=cents-reading), [Biologie](/fr/practice/cent-s?domain=cents-biology), [Chimie](/fr/practice/cent-s?domain=cents-chemistry) et [Physique](/fr/practice/cent-s?domain=cents-physics), en donnant la priorité aux sciences les plus pondérées par votre *bando*.
3. **Semaines 5–6 : Sections chronométrées individuelles (chronomètres stricts par section).** Réalisez des sections isolées chronométrées (` +
      '30 min pour la Compréhension, les Mathématiques et le Raisonnement ; 20 min pour la Biologie et la Chimie ; 10 min pour la Physique' +
      `). Comme les minutes inutilisées ne sont jamais reportées sur la section suivante, adoptez un rythme en deux passes dans chaque section : validez d’abord les questions rapides en 90 secondes, marquez les calculs en plusieurs étapes pour les minutes restantes, et répondez dès que vous éliminez au moins une option ([guide stratégie de réponse et normalisation](/guides/cent-s-normalised-score-and-macro-periods)).
4. **Semaines 7–8 : Simulations complètes de 65 questions en 140 minutes et analyse des erreurs.** Passez deux ou trois simulations complètes du CEnT-S en une seule séance de 140 minutes dans les conditions réelles de table (feuille blanche + stylo, zéro calculatrice), reprenez chaque question ratée dans votre carnet d’erreurs, et utilisez le [support de cours de 70 diapositives du CEnT-S](/courses/cent-s/slides) comme dernière checklist des formules et pièges 48 heures avant le test. N’oubliez pas : vous n’avez droit qu’à **une tentative par macro-période**, réservez donc votre créneau tôt sur le [calendrier de CISIA](${CISIA_CALENDAR}).`,
  },
  updatedOn: '2026-12-02',
  sources: [
    { label: 'Structure et programme du CEnT-S (amendements d’octobre 2026, cycle 2026/27)', url: CISIA_CENT_S_STRUCTURE, publisher: 'CISIA' },
    { label: 'Règlement CEnT — PDF officiel (notation, normalisation, macro-périodes, déroulement)', url: CISIA_CENT_RULES_PDF, publisher: 'CISIA' },
    { label: 'Règles du CEnT (tentatives par macro-période, frais de 55 € et règles d’inscription)', url: CISIA_CENT_RULES, publisher: 'CISIA' },
    { label: 'Tout savoir sur le CEnT (objectif, anciens TOLC en anglais, CEnT@UNI et CEnT@HOME)', url: CISIA_CENT_PAGE, publisher: 'CISIA' },
    { label: 'Universités acceptant le CEnT-S', url: CISIA_CENT_S_UNIVERSITIES, publisher: 'CISIA' },
    { label: 'Calendrier des tests CEnT et TOLC de CISIA', url: CISIA_CALENDAR, publisher: 'CISIA' },
  ],
};
