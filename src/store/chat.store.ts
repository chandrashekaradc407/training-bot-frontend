import { create } from "zustand";

type Message = {
  role: "user" | "assistant";
  content: string;
};

type ChatState = {
  messages: Message[];
  sessionId: string;
  streamingMessage: Message | null;
  addMessage: (m: Message) => void;
  clear: () => void;
  setStreamingMessage: (msg: Message | null) => void;
};

export const useChatStore = create<ChatState>((set) => ({
  messages: [],
  sessionId: "session-1",
  streamingMessage: null,

  addMessage: (m) =>
    set((state) => ({
      messages: [...state.messages, m]
    })),

  clear: () => set({ messages: [] }),

  setStreamingMessage: (msg) =>
    set({ streamingMessage: msg })
}));