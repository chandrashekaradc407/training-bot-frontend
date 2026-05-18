import axios from "axios";
import { useAuthStore } from "@/store/auth.store";

export const api = axios.create({
  baseURL: "http://localhost:8888",
});

api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;

  if (token) {
    if (!config.headers) {
      config.headers = {} as any;
    }

    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});