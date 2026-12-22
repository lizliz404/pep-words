export interface Word {
  id: string;
  word: string;
  phonetic: string;
  pos: string;
  meaning: string;
  letter: string;
  unitId?: string;
  exampleEn?: string;
  exampleCn?: string;
}

export type DatasetKey =
  | "middle-school"
  | "primary-school"
  | "pep-3-1"
  | "pep-3-2";

export type RouteKey =
  | "middle-school"
  | "primary-school"
  | "pep-3-1"
  | "pep-3-2"
  | "docs/middle-school"
  | "docs/primary-school"
  | "custom";

export type Locale = "zh" | "en";

export interface QuizQuestion {
  wordId: string;
  word: string;
  correctAnswer: string;
  options: string[];
  userAnswer?: string;
  isCorrect?: boolean;
}

export interface QuizResult {
  totalQuestions: number;
  correctAnswers: number;
  accuracy: number;
  questions: QuizQuestion[];
}
