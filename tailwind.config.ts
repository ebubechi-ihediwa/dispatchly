import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#151515",
        charcoal: "#1a1a1a",
        panel: "#1f1f1f",
        accent: "#ff5b1f",
        steel: "#8a93a1",
      },
      maxWidth: {
        "7xl": "80rem",
      },
      keyframes: {
        "dash-move": {
          "0%": { strokeDashoffset: "0" },
          "100%": { strokeDashoffset: "-40" },
        },
        "dot-travel": {
          "0%": { offsetDistance: "0%" },
          "100%": { offsetDistance: "100%" },
        },
      },
      animation: {
        "dash-move": "dash-move 1.2s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
