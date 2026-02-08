import type { DataForm } from '../../types';
import { FORMS_PART_1 } from './forms/part1';
import { FORMS_PART_2 } from './forms/part2';
import { FORMS_PART_3 } from './forms/part3';
import { FORMS_PART_4 } from './forms/part4';
import { FORMS_PART_5 } from './forms/part5';
import { FORMS_PART_6 } from './forms/part6';

export const dataForms: DataForm[] = [
  ...FORMS_PART_1,
  ...FORMS_PART_2,
  ...FORMS_PART_3,
  ...FORMS_PART_4,
  ...FORMS_PART_5,
  ...FORMS_PART_6,
];
