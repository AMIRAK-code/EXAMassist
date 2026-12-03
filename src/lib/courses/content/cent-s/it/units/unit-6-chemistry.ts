import type { Unit } from '../../../../types';
import { chemLessonsItA, chemUnitMetaIt } from './unit-6a';
import { chemLessonsItB } from './unit-6b';
import { chemLessonsItC } from './unit-6c';

export const chemistryUnitIt: Unit = {
  ...chemUnitMetaIt,
  lessons: [...chemLessonsItA, ...chemLessonsItB, ...chemLessonsItC],
};
