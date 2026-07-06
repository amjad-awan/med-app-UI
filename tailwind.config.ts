import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#12213A",
        "ink-soft": "#3B4A63",
        paper: "#F6F4EF",
        "paper-raised": "#FFFFFF",
        line: "#DAD5C8",
        slate: "#5B6472",
        teal: {
          DEFAULT: "#0F7A6C",
          soft: "#E4F0EC",
          dark: "#0B5C51",
        },
        amber: {
          DEFAULT: "#C98A2C",
          soft: "#F6ECDA",
        },
        crimson: {
          DEFAULT: "#B23A3A",
          soft: "#F5E4E1",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        perforate:
          "repeating-linear-gradient(to bottom, transparent 0 6px, #DAD5C8 6px 8px)",
      },
      boxShadow: {
        ledger: "0 1px 0 0 #DAD5C8",
        card: "0 1px 2px rgba(18,33,58,0.06), 0 1px 1px rgba(18,33,58,0.04)",
      },
      borderRadius: {
        chip: "3px",
      },
    },
  },
  plugins: [],
};

export default config;
