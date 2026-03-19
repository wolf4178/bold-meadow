import React, { createContext, useState, useContext, ReactNode } from "react";

type Theme = "light" | "dark";

interface ThemeColors {
  background: string;
  text: string;
  header: string;
  card: string;
  border: string;
  primary: string;
}

interface ThemeContextType {
  theme: Theme;
  colors: ThemeColors;
  toggleTheme: () => void;
}

const lightColors: ThemeColors = {
  background: "#ffffff",
  text: "#333333",
  header: "#f5f5f5",
  card: "#ffffff",
  border: "#dddddd",
  primary: "#ff6b6b",
};

const darkColors: ThemeColors = {
  background: "#1a1a1a",
  text: "#ffffff",
  header: "#2d2d2d",
  card: "#2d2d2d",
  border: "#404040",
  primary: "#ff8787",
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [theme, setTheme] = useState<Theme>("light");

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const colors = theme === "light" ? lightColors : darkColors;

  return (
    <ThemeContext.Provider value={{ theme, colors, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};
