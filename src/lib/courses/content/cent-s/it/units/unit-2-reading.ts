import type { Unit } from '../../../../types';
import { readingLessonsItA, readingUnitMetaIt } from './unit-2a';
import { readingLessonsItB } from './unit-2b';

export const readingUnitIt: Unit = {
  ...readingUnitMetaIt,
  lessons: [...readingLessonsItA, ...readingLessonsItB],
};
