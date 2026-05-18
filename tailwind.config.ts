import type { Config } from "tailwindcss";

export default {
  darkMode: 'class',
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: "#4F46E5",
        dark: "#0B0F19"
      }
    }
  },
  plugins: []
} satisfies Config;