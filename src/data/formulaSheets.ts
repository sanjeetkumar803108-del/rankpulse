import { ExamTrack, Subject } from '../types';
import { BIOLOGY_FORMULA_SHEETS } from './formulaSheetsBiology';
import { CHEMISTRY_FORMULA_SHEETS } from './formulaSheetsChemistry';
import { MATHS_FORMULA_SHEETS } from './formulaSheetsMaths';
import { PHYSICS_FORMULA_SHEETS } from './formulaSheetsPhysics';

export interface FormulaItem {
  label: string;
  expr: string;
}

export interface FormulaSheet {
  id: string;
  chapterId: string;
  neetChapterId?: string;
  subject: Subject;
  classLevel: '11' | '12';
  chapterName: string;
  tracks: ExamTrack[];
  highYieldTag: string;
  formulas: FormulaItem[];
  examTraps: string[];
}

export const FORMULA_SHEETS: FormulaSheet[] = [
  ...PHYSICS_FORMULA_SHEETS,
  ...CHEMISTRY_FORMULA_SHEETS,
  ...MATHS_FORMULA_SHEETS,
  ...BIOLOGY_FORMULA_SHEETS,
];
