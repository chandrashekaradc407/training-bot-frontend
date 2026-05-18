import { api } from "./api";

export const getRecommendations = async (userId: number) => {
  const res = await api.get(`/api/recommendations/${userId}`);
  return res.data.data;
};