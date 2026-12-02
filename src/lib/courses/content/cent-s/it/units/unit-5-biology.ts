import type { Unit } from '../../../../types';
import { bioLessonsItA, bioUnitMetaIt } from './unit-5a';
import { bioLessonsItB } from './unit-5b';
import { bioLessonsItC } from './unit-5c';

export const biologyUnitIt: Unit = {
  ...bioUnitMetaIt,
  lessons: [...bioLessonsItA, ...bioLessonsItB, ...bioLessonsItC],
};
