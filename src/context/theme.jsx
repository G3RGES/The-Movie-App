import { useState } from "react";
import { ThemeContext } from "./theme-context";

export const ThemeProvider = ({ children }) => {
  const [mode, setMode] = useState("light");

  const toggleThemeMode = () => {
    setMode((prevMode) => (prevMode === "light" ? "dark" : "light"));
  };

  // const setThemeMode = (newMode) => {
  //   setMode(newMode);
  // };

  const value = {
    mode,
    toggleThemeMode,
    // setThemeMode,
  };

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
};
