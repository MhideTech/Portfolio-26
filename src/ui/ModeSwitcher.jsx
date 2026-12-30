import useMode from "../hooks/useMode";
import { LuMoon, LuSun } from "react-icons/lu";

function ModeSwitcher() {
  const [theme, setTheme] = useMode();

  const toggleDarkMode = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <button
      type="button"
      onClick={toggleDarkMode}
      className="btn btn--quiet btn--icon"
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      title={theme === "dark" ? "Light mode" : "Dark mode"}
    >
      {theme === "dark" ? (
        <LuSun aria-hidden="true" size={18} />
      ) : (
        <LuMoon aria-hidden="true" size={18} />
      )}
    </button>
  );
}

export default ModeSwitcher;
