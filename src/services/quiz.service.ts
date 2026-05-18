import { api } from "./api";
import type { QuizAttempt } from "@/types/quiz";

export const startQuiz = async (quizId: number): Promise<QuizAttempt> => {
  const res = await api.post("/api/quiz/start", { quizId });
  return res.data.data;
};

export const submitAnswer = async (data: any) => {
  const res = await api.post("/api/quiz/answer", data);
  return res.data.data;
};

export const getResult = async (id: number) => {
  const res = await api.get(`/api/quiz/result/${id}`);
  return res.data.data;
};
