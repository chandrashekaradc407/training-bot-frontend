import { api } from "./api";

export const getLeaderboard = async () => {
  const res = await api.get("/api/leaderboard");
  return res.data.data;
};