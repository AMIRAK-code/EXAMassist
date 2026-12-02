import type { HubContent } from '../hub-content';
import {
  IMAT_REFORM_EXCLUSION,
  MUR_IMAT_ANNEXES_2026,
  MUR_IMAT_DECREE_2026,
  MUR_IMAT_PLACES_2026,
  MUR_IMAT_PLACES_UPDATE_2026,
  MUR_IMAT_SYLLABUS_2026,
  UNIVERSITALY,
} from '../official-links';

/**
 * The IMAT hub (French): the 2026/27 rules from D.M. 1005 of 6 August 2026
 * and its annexes, read first-hand on 3 November 2026 (docs/research/imat.md),
 * where the next cycle stands, which degrees use the test, and a plan that
 * links into practice. The worked samples live on /guides/imat-sample-questions,
 * which the hub lists among its guides, so they are not repeated here.
 *
 * Places are the ministry's Tabella B. The non-EU total after D.M. 1472 is our
 * own sum of the amended table, and the page says so.
 */

export const imatFr: HubContent = {
  headline: 'Préparation à l’IMAT : le concours d’entrée en médecine en anglais',
  metaTitle: 'Préparation IMAT : Format, Cours, Places & Pratique',
  leadMd: `**L’IMAT est le concours d’admission aux cursus de médecine et chirurgie, d’odontologie et de médecine vétérinaire dispensés en anglais dans les universités italiennes.** Il consiste en une épreuve écrite unique de 60 questions à cinq choix en 100 minutes, conçue en anglais par le Ministère de l’Université et de la Recherche (MUR) et gérée par CINECA : 4 questions de compréhension de textes et de culture générale, 5 de raisonnement logique et problèmes, 23 de biologie, 15 de chimie et 13 de physique et mathématiques. Une bonne réponse rapporte 1,5 point, une mauvaise −0,4 et une absence de réponse 0, sur un total de 90. Les candidats de l’UE, ainsi que les candidats hors UE résidant en Italie, doivent obtenir au moins 20 points pour être classés ; les places sont ensuite attribuées selon le classement national.

La réforme de 2025, qui a remplacé le concours d’entrée par un premier semestre ouvert, le *semestre filtro*, ne concerne que les cursus dispensés en italien. L’IMAT 2026/27 s’est tenu le 29 septembre 2026 ; les règles pour 2027/28 n’avaient pas encore été publiées lors de notre dernière vérification, le 3 novembre 2026.`,
  translationNote: {
    title: 'Traduction en attente de relecture',
    bodyMd: 'Cette page a été rédigée en français par l’équipe pédagogique et d’évaluation d’UniExamer à partir de la version anglaise. Si vous relevez une erreur de langue ou de contenu, [écrivez-nous](/fr/about/support). En cas de doute, les sources officielles de l’organisme organisateur font foi.',
  },
  status: {
    heading: 'Admission 2027/28 : ce qui est confirmé et ce qui ne l’est pas',
    checkedOn: '2026-11-03',
    bodyMd: `**Confirmé par le ministère**

- Les cursus dispensés en anglais sont exclus de la réforme de 2025 : le décret instaurant le *semestre filtro* précise que ses règles ne s’appliquent pas aux programmes enseignés en anglais ([D.Lgs. 71/2025, art. 8, en italien](${IMAT_REFORM_EXCLUSION})).
- Pour l’année 2026/27, l’admission s’est faite par l’IMAT conformément au [D.M. 1005 du 6 août 2026](${MUR_IMAT_DECREE_2026}), avec le même format, le même barème et le même [programme](${MUR_IMAT_SYLLABUS_2026}) qu’en 2025/26.
- Nouveauté 2026/27 : lors de l’inscription, chaque candidat choisissait Médecine et Chirurgie avec Odontologie, **ou** Médecine Vétérinaire, sans possibilité de modification après la clôture des inscriptions. Il y avait deux classements nationaux distincts, un pour chaque voie.
- Le test a eu lieu le 29 septembre 2026 à 13h30 (heure italienne), après une période d’inscription sur [Universitaly](${UNIVERSITALY}) du 26 août au 9 septembre.

**Non encore publié**

- Le décret pour 2027/28 : la date, la période d’inscription, les places et d’éventuels changements concernant le format, le barème ou le seuil de 20 points. Les décrets de 2025 et 2026 ont tous deux été signés début août, environ sept semaines avant l’épreuve.
- Les frais d’inscription, qui sont annoncés sur Universitaly à l’ouverture des inscriptions.`,
  },
  routes: {
    heading: 'Filières et universités qui recrutent via l’IMAT',
    bodyMd: `Un seul test sert pour les trois cursus, et l’épreuve est identique dans tous les centres d’examen. En 2026/27, le [tableau des places](${MUR_IMAT_PLACES_2026}) du ministère recensait :

- **Médecine et Chirurgie :** 28 intitulés, à Bari, Bologne, Cagliari, Campanie Vanvitelli (Naples), Catane, Cattolica (Rome et Bolzano), Florence, Humanitas (Pieve Emanuele, deux intitulés), Messine, Milan, Milan-Bicocca (Bergame), Naples Federico II, Neuromed (Pozzilli), Padoue (Padua MedTech et Venise), Parme (Plaisance), Pavie, Polytechnique des Marches (Ancône), Rome La Sapienza, Rome Tor Vergata (Rome et Tirana), Turin (Orbassano), UniCamillus (Rome), San Raffaele (Milan) et Campus Bio-Medico (Rome, deux programmes). Au total, 2 430 places pour les candidats de l’UE et les candidats hors UE résidant en Italie, et 1 362 pour les candidats hors UE résidant à l’étranger ; le [D.M. 1472 du 30 octobre 2026](${MUR_IMAT_PLACES_UPDATE_2026}) a ajouté 5 places à Florence, ce qui porte le total à 1 367 selon notre décompte.
- **Odontologie :** Rome La Sapienza et Sienne, 49 places plus 11 pour les candidats hors UE résidant à l’étranger.
- **Médecine Vétérinaire :** Bologne (Ozzano dell’Emilia) et Naples Federico II, 63 places plus 7.

Certains programmes étaient encore en cours d’accréditation, et leurs places en dépendaient. Les candidats hors UE résidant à l’étranger doivent obtenir un score supérieur à 0 plutôt que 20, et concourent uniquement pour les places de l’université dans laquelle ils se sont préinscrits. Chaque université publie son propre appel à candidatures (*bando*) avant le test ; lisez attentivement celui de votre programme.`,
  },
  detailsNote: {
    title: 'Voici les règles de l’année 2026/27',
    bodyMd: `Les détails ci-dessous proviennent du [D.M. 1005 du 6 août 2026](${MUR_IMAT_DECREE_2026}) et de [ses annexes](${MUR_IMAT_ANNEXES_2026}), pour l’épreuve qui s’est tenue le 29 septembre 2026. Tant que le décret 2027/28 n’est pas paru, ils constituent la meilleure référence pour la prochaine session, sans en être une garantie.`,
  },
  studyPlan: {
    id: 'study-plan',
    heading: 'Préparation à l’IMAT : un plan d’étude sur huit semaines',
    bodyMd: `**La biologie et la chimie représentent 38 des 60 questions**, c’est donc là que vous devez consacrer la majeure partie de vos heures. L’épreuve est en anglais : si vous avez étudié les sciences en français ou en italien, apprenez les termes anglais au fur et à mesure. Nos questions d’entraînement peuvent être affichées en italien pendant vos révisions, mais la simulation complète est toujours en anglais, comme le véritable examen. Aucun score d’entraînement, y compris le nôtre, ne peut prédire votre résultat à l’IMAT ni votre place au classement.

1. **Semaines 1 à 3 : biologie et chimie, sans limite de temps.** Travaillez le [programme](${MUR_IMAT_SYLLABUS_2026}) et notre [cours IMAT gratuit](/courses/imat) thème par thème, en vous exerçant en parallèle : [biologie](/fr/practice/imat?domain=imat-biology) et [chimie](/fr/practice/imat?domain=imat-chemistry). Notez pourquoi vous avez raté chaque question, et pas seulement que vous l’avez ratée.
2. **Semaines 4 à 5 : physique, mathématiques et raisonnement.** Entraînez-vous en [physique et mathématiques](/fr/practice/imat?domain=imat-physics-maths), en [raisonnement logique](/fr/practice/imat?domain=imat-logic) ainsi qu’en [lecture et culture générale](/fr/practice/imat?domain=imat-reading-knowledge). Faites tous vos calculs à la main : aucune calculatrice n’est autorisée.
3. **Semaines 6 à 7 : séries mixtes chronométrées.** Le rythme réel est de 100 minutes pour 60 questions, soit environ 1 minute 40 secondes par question. Fixez dès maintenant votre règle pour les réponses incertaines : répondre totalement au hasard parmi cinq options rapporte −0,02 point en moyenne, mais dès que vous pouvez écarter une option, un choix parmi les restantes vaut +0,075 point ; répondez donc dès que vous pouvez éliminer au moins une proposition.
4. **Semaine 8 : simulations complètes.** Deux simulations de 60 questions en 100 minutes, chacune d’une seule traite, à quelques jours d’intervalle, suivies de la même relecture approfondie. Nos [exemples corrigés de l’IMAT](/guides/imat-sample-questions) montrent à quoi ressemble une bonne analyse.

Si vous disposez de moins de temps, gardez le même ordre et raccourcissez chaque étape : les grandes matières d’abord, le chronomètre ensuite, et une simulation complète à la fin.`,
  },
  updatedOn: '2026-12-02',
  sources: [
    { label: 'D.M. 1005 du 6 août 2026 : IMAT 2026/27 (en italien)', url: MUR_IMAT_DECREE_2026, publisher: 'Ministero dell’Università e della Ricerca' },
    { label: 'D.M. 1005/2026, Allegati 1–3 : déroulement de l’épreuve, inscription et classements', url: MUR_IMAT_ANNEXES_2026, publisher: 'Ministero dell’Università e della Ricerca' },
    { label: 'D.M. 1005/2026, Allegato A : programme officiel', url: MUR_IMAT_SYLLABUS_2026, publisher: 'Ministero dell’Università e della Ricerca' },
    { label: 'D.M. 1005/2026, Tabella B : places disponibles', url: MUR_IMAT_PLACES_2026, publisher: 'Ministero dell’Università e della Ricerca' },
    { label: 'D.M. 1472 du 30 octobre 2026 : cinq places supplémentaires à Florence', url: MUR_IMAT_PLACES_UPDATE_2026, publisher: 'Ministero dell’Università e della Ricerca' },
    { label: 'D.Lgs. 71/2025, art. 8 : la réforme ne s’applique pas aux cursus en anglais', url: IMAT_REFORM_EXCLUSION, publisher: 'Normattiva' },
    { label: 'Universitaly : inscription, notes et classements', url: UNIVERSITALY, publisher: 'Ministero dell’Università e della Ricerca' },
  ],
};
