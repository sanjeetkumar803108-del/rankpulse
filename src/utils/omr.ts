import { Question } from '../types';

/**
 * Returns true only for objective questions that use A/B/C/D OMR bubbles.
 * Excludes Numerical and Subjective questions (and any question without options).
 */
export function isOmrQuestion(q: Question): boolean {
  return (
    q.format !== 'Numerical' &&
    q.format !== 'Subjective' &&
    Array.isArray(q.options) &&
    q.options.length > 0
  );
}
