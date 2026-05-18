import { create } from "zustand";

type UIState = {
  theme: "light" | "dark";
  language: "ENGLISH" | "HINDI" | "KANNADA";
  setTheme: (t: "light" | "dark") => void;
  setLanguage: (l: any) => void;
};

export const useUIStore = create<UIState>((set) => ({
  theme: "light",
  language: "ENGLISH",

  setTheme: (theme) => set({ theme }),
  setLanguage: (language) => set({ language })
}));