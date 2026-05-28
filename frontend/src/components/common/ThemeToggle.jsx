import { useEffect } from "react";
import { useThemeStore } from "../../store/themeStore";
import { FiMoon, FiSun } from "../../utils/icons";
import Button from "./Button";

export default function ThemeToggle() {
  const { theme, toggleTheme, applyTheme } = useThemeStore();

  useEffect(() => {
    applyTheme();
  }, [applyTheme]);

  return (
    <Button variant="ghost" className="h-10 w-10 p-0" onClick={toggleTheme} aria-label="Toggle theme">
      {theme === "dark" ? <FiSun /> : <FiMoon />}
    </Button>
  );
}
