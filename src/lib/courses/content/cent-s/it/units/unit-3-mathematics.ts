import type { Unit } from '../../../../types';
import { mathLessonsItA, mathUnitMetaIt } from './unit-3a';
import { mathLessonsItB } from './unit-3b';
import { mathLessonsItC } from './unit-3c';

export const mathematicsUnitIt: Unit = {
  ...mathUnitMetaIt,
  lessons: [...mathLessonsItA, ...mathLessonsItB, ...mathLessonsItC],
};
