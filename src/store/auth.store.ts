import { create } from "zustand";
import { persist } from "zustand/middleware";

type AuthState = {
  token: string | null;
  refreshToken: string | null;
  setTokens: (t: string, r: string) => void;
  logout: () => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      refreshToken: null,

      setTokens: (token, refreshToken) =>
        set({ token, refreshToken }),

      logout: () => set({ token: null, refreshToken: null })
    }),
    {
      name: "auth-storage"
    }
  )
);