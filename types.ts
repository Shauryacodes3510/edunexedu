
export enum Board {
  CBSE = 'CBSE',
  ICSE = 'ICSE'
}

export enum Subject {
  MATH = 'Mathematics',
  PHYSICS = 'Physics',
  CHEMISTRY = 'Chemistry',
  BIOLOGY = 'Biology'
}

export enum Proficiency {
  BEGINNER = 'Beginner',
  AVERAGE = 'Average',
  CONFIDENT = 'Confident'
}

export interface UserProgress {
  xp: number;
  streak: number;
  level: number;
  board: Board | null;
  weakSubjects: Subject[];
  proficiency: Proficiency | null;
  completedLessons: string[];
}

export enum StepType {
  STORY = 'STORY',
  EXPLANATION = 'EXPLANATION',
  PRACTICE = 'PRACTICE',
  QUIZ = 'QUIZ',
  CHALLENGE = 'CHALLENGE'
}

export interface LessonStep {
  id: string;
  type: StepType;
  title: string;
  content: string;
  visualUrl?: string;
  options?: string[];
  correctAnswer?: string | number | string[];
  hint?: string;
  timed?: boolean;
}

export interface Lesson {
  id: string;
  title: string;
  chapter: string;
  subject: Subject;
  steps: LessonStep[];
  xpReward: number;
}
