import { LessonNote } from './practice.types';

export function getCurrentLessonNote(
  lesson: LessonNote[],
  currentIndex: number,
): LessonNote | undefined {
  return lesson[currentIndex];
}

export function getProgressLabel(currentIndex: number, totalNotes: number): string {
  const currentStep = Math.min(currentIndex + 1, totalNotes);
  return `${currentStep} of ${totalNotes}`;
}

export function isLessonComplete(currentIndex: number, totalNotes: number): boolean {
  return currentIndex >= totalNotes;
}
