import { create } from "zustand";
import type { QuizAttempt as QuizAttemptType } from "@/types/quiz";

type QuizAttempt = QuizAttemptType;

type QuizState = {
  attemptId: number | null;

  currentAttempt: QuizAttempt | null;

  answers: Record<number, any>;

  setAnswer: (qId: number, ans: any) => void;

  setAttempt: (attempt: QuizAttempt) => void;

  resetQuiz: () => void;
};

export const useQuizStore = create<QuizState>((set) => ({
  attemptId: null,

  currentAttempt: null,

  answers: {},

  setAnswer: (qId, ans) =>
    set((state) => ({
      answers: {
        ...state.answers,
        [qId]: ans,
      },
    })),

  setAttempt: (attempt) =>
    set({
      currentAttempt: attempt,
      attemptId: attempt.id,
    }),

  resetQuiz: () =>
    set({
      attemptId: null,
      currentAttempt: null,
      answers: {},
    }),
}));