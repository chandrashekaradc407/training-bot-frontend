export type QuestionType =
  | "SINGLE_SELECT"
  | "MULTI_SELECT"
  | "SLIDER"
  | "LIKE_DISLIKE"
  | "EMOJI"
  | "TEXT"
  | "RATING"
  | "BOOLEAN";

export interface QuizOption {
  id: number;
  optionLabel: string;
  correct: boolean;
}

export interface QuizQuestion {
  id: number;
  question: string;
  questionType: QuestionType;
  marks: number;
  weightage: number;
  correctAnswer: string;
  options: QuizOption[];
}

export interface Quiz {
  id: number;
  title: string;
  description: string;
  language: string;
  totalMarks: number;
  passingMarks: number;
  adaptive: boolean;
  createdDate: string;
  questions: QuizQuestion[];
}

export interface QuizAttempt {
  id: number;
  totalScore: number;
  obtainedScore: number;
  passed: boolean;
  startedAt: string;
  completedAt?: string;
  quiz: Quiz;
  quizTitle: string;
}

export interface QuizAnswerRequest {
  attemptId: number;
  questionId: number;
  answer: string;
}

export interface QuizResult {
  attemptId: number;
  totalScore: number;
  obtainedScore: number;
  passed: boolean;
}