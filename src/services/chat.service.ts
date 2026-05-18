import { api } from "./api";

export const sendChat = (payload: any) =>
  api.post("/api/chat", payload);