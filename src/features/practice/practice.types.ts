export type LessonNote = {
  id: string;
  noteName: string;
  prompt: string;
};

export type PracticeNote = LessonNote & {
  startTimeMs: number;
  durationMs: number;
  color: string;
};

export type PracticeFeedback = 'listening' | 'success';
