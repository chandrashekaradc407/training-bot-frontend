import { api } from "./api";
import {
  QuizAttempt,
  QuizAnswerRequest,
  QuizResult,
} from "@/types/quiz";

export const startQuiz = async (
  quizId: number
): Promise<QuizAttempt> => {
  const response = await api.post("/quiz/start", {
    quizId,
  });

  return response.data.data;
};

export const submitAnswer = async (
  payload: QuizAnswerRequest
) => {
  const response = await api.post(
    "/quiz/answer",
    payload
  );

  return response.data.data;
};

export const fetchQuizResult = async (
  attemptId: number
): Promise<QuizResult> => {
  const response = await api.get(
    `/quiz/result/${attemptId}`
  );

  return response.data.data;
};