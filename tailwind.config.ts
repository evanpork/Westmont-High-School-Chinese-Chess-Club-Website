import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#241A14",
        surface: "#FFFDF7",
        paper: "#F8F1E7",
        lacquer: "#B92626",
        oxblood: "#8F1D1D",
        gold: "#B8893A",
        muted: "#6F6258",
        jade: "#385F50"
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sc: ["var(--font-sc)", "serif"]
      },
      boxShadow: {
        editorial: "0 24px 70px rgba(36,26,20,.14)",
        glow: "0 20px 60px rgba(185,38,38,.18)"
      }
    }
  },
  plugins: []
};

export default config;
