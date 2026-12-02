import {
  CISIA_CENT_PAGE,
  CISIA_CENT_RULES_PDF,
  CISIA_CENT_S_STRUCTURE,
  CISIA_CENT_S_UNIVERSITIES,
} from '@/lib/exams/official-links';
import { md, type Course, type CourseSource } from '../../types';
import { centSCourseIt } from './it';
import { centSSlideDeck } from './slides';
import { gettingStartedUnit } from './units/unit-1-getting-started';
import { readingUnit } from './units/unit-2-reading';
import { mathematicsUnit } from './units/unit-3-mathematics';
import { reasoningUnit } from './units/unit-4-reasoning';
import { biologyUnit } from './units/unit-5-biology';
import { chemistryUnit } from './units/unit-6-chemistry';
import { physicsUnit } from './units/unit-7-physics';

export const CENT_S_COURSE_SOURCES: CourseSource[] = [
  {
    label: 'CEnT-S structure and syllabus (October 2026 Amendments, cycle 1 November 2026 – 31 October 2027)',
    publisher: 'CISIA',
    url: CISIA_CENT_S_STRUCTURE,
  },
  {
    label: 'CEnT Rules (Rules-CEnT.pdf: answer format, +1 / 0 / −0.25 raw scoring, macro-period normalisation, conduct)',
    publisher: 'CISIA',
    url: CISIA_CENT_RULES_PDF,
  },
  {
    label: 'All about CEnT (purpose, replaced English TOLC tests, CEnT@UNI and CEnT@HOME modes)',
    publisher: 'CISIA',
    url: CISIA_CENT_PAGE,
  },
  {
    label: 'Universities accepting the CEnT-S',
    publisher: 'CISIA',
    url: CISIA_CENT_S_UNIVERSITIES,
  },
];

export const centSCourse: Course = {
  slug: 'cent-s',
  title: 'CISIA CEnT-S preparation course',
  shortTitle: 'CEnT-S course',
  metaTitle: 'Free CISIA CEnT-S Course: Math, Logic, Sciences & Slides',
  description:
    'Free interactive CISIA CEnT-S course + 70-page slide deck: 29 lessons covering Reading, Mathematics, Reasoning on data, Biology, Chemistry and Physics.',
  examKeys: ['cent-s'],
  hubSlug: 'cisia-cent-s',
  examPublisher: 'CISIA',
  lang: 'en',
  interactive: true,
  introMd: md`
The **CEnT-S** (*CISIA English Test – Sciences*) is CISIA’s unified English-language entrance test for English-taught bachelor’s and single-cycle degrees in engineering, sciences, economics, pharmacy, biology, psychology and agriculture at Italian public universities, replacing the former English TOLC-I, English TOLC-E and English TOLC-F. Under CISIA’s 2026/27 specification (1 November 2026 to 31 October 2027), the test comprises **65 five-option questions across six separately timed sections in 140 minutes**: Reading and comprehension (10 in 30 min), Mathematics (15 in 30 min), Reasoning on texts and data (15 in 30 min), Biology (10 in 20 min), Chemistry (10 in 20 min) and Physics (5 in 10 min). Raw scoring awards **+1** for a correct answer, **0** for a blank and **−0.25** for a wrong answer, with no calculator permitted; at the end of each macro-period CISIA publishes a cohort-normalised score, and each university weights the sections in its own *bando*.

This course teaches every nucleus of CISIA’s published syllabus across **7 units and 29 interactive lessons**, paired directly with our [70-page CEnT-S course slide deck](/courses/cent-s/slides) and [CISIA CEnT-S exam guide](/exams/cisia-cent-s). Try each worked example before revealing the next step, test yourself on the five-option checks with instant feedback on every distractor, review the flip-card deck, and jump straight into timed or untimed topic practice from our 500+ question CEnT-S bank. All lessons, slides, examples and questions are original and written for UniExamer.
`,
  publishedOn: '2026-12-01',
  updatedOn: '2026-12-01',
  sources: CENT_S_COURSE_SOURCES,
  units: [
    gettingStartedUnit,
    readingUnit,
    mathematicsUnit,
    reasoningUnit,
    biologyUnit,
    chemistryUnit,
    physicsUnit,
  ],
  mindMap: {
    centre: 'CEnT-S',
    centreNote: '65 questions · 140 minutes',
    branchNotes: {
      'getting-started': 'Scoring, normalisation & clocks',
      'reading-and-comprehension': '10 questions · 30 min',
      mathematics: '15 questions · 30 min',
      'reasoning-on-texts-and-data': '15 questions · 30 min',
      biology: '10 questions · 20 min',
      chemistry: '10 questions · 20 min',
      physics: '5 questions · 10 min',
    },
  },
  slideDeck: centSSlideDeck,
  translations: { it: centSCourseIt },
};
