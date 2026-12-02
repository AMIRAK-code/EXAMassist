import { md, type CourseSlideDeck } from '../../../../types';
import { slidesPart1It } from './part-1';
import { slidesPart2It } from './part-2';
import { slidesPart3It } from './part-3';
import { slidesPart4It } from './part-4';
import { slidesPart5It } from './part-5';
import { slidesPart6It } from './part-6';
import { slidesPart7It } from './part-7';

export const centSSlideDeckIt: CourseSlideDeck = {
  title: 'Presentazione da 70 slide del corso CISIA CEnT-S',
  metaTitle: '70 Slide CISIA CEnT-S: Formule e Schemi (2026/27)',
  description:
    'Presentazione gratuita da 70 slide per il CISIA CEnT-S 2026/27: formule, tabelle, regole svolte, errori tipici e PDF stampabile.',
  introMd: md`
Questa **presentazione da 70 slide** accompagna passo per passo le 29 lezioni interattive del [corso gratuito CISIA CEnT-S in italiano](/it/courses/cent-s). Ogni slide sintetizza una regola ad alta resa, una matrice di formule o uno schema decisionale del sillabo CISIA ottobre 2026, insieme a una verifica rapida e a note di gestione del tempo senza calcolatrice. Poiché il giorno dell’esame la prova CEnT-S è in inglese, le slide mantengono accanto ai termini italiani anche la terminologia chiave inglese. Scorri le slide con i tasti freccia, salta a qualsiasi sezione, apri la lezione interattiva collegata oppure seleziona **Stampa / Salva PDF** per il ripasso offline.
`,
  updatedOn: '2026-12-01',
  slides: [
    ...slidesPart1It,
    ...slidesPart2It,
    ...slidesPart3It,
    ...slidesPart4It,
    ...slidesPart5It,
    ...slidesPart6It,
    ...slidesPart7It,
  ],
};
