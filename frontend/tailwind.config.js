/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 16px 50px -24px rgba(15, 23, 42, 0.35)",
        glow: "0 18px 60px -24px rgba(225, 29, 72, 0.45)",
      },
      colors: {
        ink: "#101114",
        berry: "#e11d48",
        clay: "#f97316",
        mint: "#10b981",
      },
    },
  },
  plugins: [],
};
