import { md, type CourseSlideDeck } from '../../../types';
import { slidesPart1 } from './part-1';
import { slidesPart2 } from './part-2';
import { slidesPart3 } from './part-3';
import { slidesPart4 } from './part-4';
import { slidesPart5 } from './part-5';
import { slidesPart6 } from './part-6';
import { slidesPart7 } from './part-7';

export const centSSlideDeck: CourseSlideDeck = {
  title: 'CISIA CEnT-S 70-page course slide deck',
  metaTitle: 'CISIA CEnT-S 70-Page Revision Slide Deck (2026/27)',
  description:
    'Free 70-page CISIA CEnT-S course slide deck covering all 6 sections: formulas, tables, worked rules, exam traps and printable PDF revision notes.',
  introMd: md`
This **70-page course slide deck** pairs directly with the 29 interactive lessons of our [free CISIA CEnT-S course](/courses/cent-s). Every slide condenses one high-yield rule, formula matrix or decision framework from CISIA’s October 2026 CEnT-S syllabus, alongside a core exam check and test-day pacing notes for working without a calculator. Step through the deck interactively using the arrow keys, jump to any section, open the paired interactive lesson for worked step-by-step practice, or select **Print / Save 70-page PDF** for offline revision.
`,
  updatedOn: '2026-12-01',
  slides: [
    ...slidesPart1,
    ...slidesPart2,
    ...slidesPart3,
    ...slidesPart4,
    ...slidesPart5,
    ...slidesPart6,
    ...slidesPart7,
  ],
};
