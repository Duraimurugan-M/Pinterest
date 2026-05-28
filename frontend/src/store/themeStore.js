import { create } from "zustand";

const getInitialTheme = () => localStorage.getItem("theme") || "light";

export const useThemeStore = create((set, get) => ({
  theme: getInitialTheme(),
  applyTheme: () => {
    const theme = get().theme;
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
  },
  toggleTheme: () => {
    set((state) => ({ theme: state.theme === "dark" ? "light" : "dark" }));
    get().applyTheme();
  },
}));
