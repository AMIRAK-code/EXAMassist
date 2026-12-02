import {
  CISIA_CENT_PAGE_IT,
  CISIA_CENT_RULES_IT,
  CISIA_CENT_RULES_PDF,
  CISIA_CENT_S_STRUCTURE_IT,
  CISIA_CENT_S_UNIVERSITIES_IT,
} from '@/lib/exams/official-links';
import { md, type Course, type CourseSource } from '../../../types';
import { centSSlideDeckIt } from './slides';
import { gettingStartedUnitIt } from './units/unit-1-getting-started';
import { readingUnitIt } from './units/unit-2-reading';
import { mathematicsUnitIt } from './units/unit-3-mathematics';
import { reasoningUnitIt } from './units/unit-4-reasoning';
import { biologyUnitIt } from './units/unit-5-biology';
import { chemistryUnitIt } from './units/unit-6-chemistry';
import { physicsUnitIt } from './units/unit-7-physics';

export const CENT_S_COURSE_SOURCES_IT: CourseSource[] = [
  {
    label: 'Struttura della prova e sillabo CEnT-S (aggiornamenti ottobre 2026, ciclo 1° novembre 2026 – 31 ottobre 2027)',
    publisher: 'CISIA',
    url: CISIA_CENT_S_STRUCTURE_IT,
  },
  {
    label: 'Rules-CEnT.pdf (regolamento ufficiale CEnT: punteggio grezzo +1 / 0 / −0,25, normalizzazione per macro-periodo, svolgimento)',
    publisher: 'CISIA',
    url: CISIA_CENT_RULES_PDF,
  },
  {
    label: 'Regolamento CEnT (tentativi per macro-periodo, contributo e prenotazione)',
    publisher: 'CISIA',
    url: CISIA_CENT_RULES_IT,
  },
  {
    label: 'Tutto sul CEnT (finalità, sostituzione dei TOLC in inglese, modalità CEnT@UNI e CEnT@CASA)',
    publisher: 'CISIA',
    url: CISIA_CENT_PAGE_IT,
  },
  {
    label: 'Università aderenti al CEnT-S',
    publisher: 'CISIA',
    url: CISIA_CENT_S_UNIVERSITIES_IT,
  },
];

/**
 * Il corso CISIA CEnT-S in italiano: la versione italiana di ../index.ts, con gli
 * stessi slug, gli stessi minuti, gli stessi collegamenti all'esercitazione e
 * la presentazione collegata da 70 slide.
 */
export const centSCourseIt: Course = {
  slug: 'cent-s',
  title: 'Corso di preparazione al test CISIA CEnT-S',
  shortTitle: 'Corso CEnT-S',
  metaTitle: 'Corso CISIA CEnT-S in italiano: 29 lezioni e 70 slide',
  description:
    'Corso interattivo gratuito CISIA CEnT-S in italiano con 70 slide: 29 lezioni su lettura, matematica, ragionamento, biologia, chimica e fisica.',
  examKeys: ['cent-s'],
  hubSlug: 'cisia-cent-s',
  examPublisher: 'CISIA',
  lang: 'it',
  interactive: true,
  introMd: md`
Il **CEnT-S** (*CISIA English Test – Sciences*) è il test di ammissione unificato in lingua inglese del CISIA per i corsi di laurea triennale e a ciclo unico erogati in inglese in ingegneria, scienze, economia, farmacia, biologia, psicologia e agraria nelle università pubbliche italiane, introdotto al posto degli ex English TOLC-I, English TOLC-E ed English TOLC-F. Secondo le specifiche CISIA 2026/27 (1° novembre 2026 – 31 ottobre 2027), la prova prevede **65 domande a cinque opzioni suddivise in sei sezioni a tempo consecutivo in 140 minuti**: Lettura e comprensione (10 in 30 min), Matematica (15 in 30 min), Ragionamento su testi e dati (15 in 30 min), Biologia (10 in 20 min), Chimica (10 in 20 min) e Fisica (5 in 10 min). Il punteggio grezzo assegna **+1** per risposta esatta, **0** per omessa e **−0,25** per errata, senza calcolatrice; al termine di ciascun macro-periodo il CISIA pubblica il punteggio normalizzato e ogni ateneo applica i pesi indicati nel proprio bando.

Questo corso copre ogni nucleo del sillabo ufficiale in **7 unità e 29 lezioni interattive**, affiancato dalla [presentazione da 70 slide del corso CEnT-S](/it/courses/cent-s/slides) e dalla [guida all’esame CISIA CEnT-S](/it/exams/cisia-cent-s). Il test reale si svolge esclusivamente in lingua inglese: per questo le lezioni e le slide in italiano affiancano ai concetti italiani i termini inglesi che troverai il giorno della prova. Prova ogni esempio svolto prima di scoprire il passaggio successivo, verifica la tua risposta sui quesiti a cinque opzioni con spiegazione immediata di ciascun distrattore, ripassa con le flashcard e allenati sulla banca da oltre 500 quesiti. Tutte le lezioni, le slide, gli esempi e le domande sono originali e scritti per UniExamer.
`,
  publishedOn: '2026-12-01',
  updatedOn: '2026-12-01',
  sources: CENT_S_COURSE_SOURCES_IT,
  units: [
    gettingStartedUnitIt,
    readingUnitIt,
    mathematicsUnitIt,
    reasoningUnitIt,
    biologyUnitIt,
    chemistryUnitIt,
    physicsUnitIt,
  ],
  mindMap: {
    centre: 'CEnT-S',
    centreNote: '65 domande · 140 minuti',
    branchNotes: {
      'getting-started': 'Punteggio, normalizzazione e tempi',
      'reading-and-comprehension': '10 domande · 30 min',
      mathematics: '15 domande · 30 min',
      'reasoning-on-texts-and-data': '15 domande · 30 min',
      biology: '10 domande · 20 min',
      chemistry: '10 domande · 20 min',
      physics: '5 domande · 10 min',
    },
  },
  slideDeck: centSSlideDeckIt,
};
