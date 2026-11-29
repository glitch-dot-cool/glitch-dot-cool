"use client";

import { createContext, useContext, useState } from "react";
import { ThemeProvider } from "styled-components";

import { darkTheme, lightTheme } from "@/styles/theme";

export type ThemeManagerValue = {
  isDark: boolean;
  toggleDark: () => void;
};

const ThemeManagerContext = createContext<ThemeManagerValue | null>(null);

export function useThemeManager(): ThemeManagerValue {
  const context = useContext(ThemeManagerContext);
  if (!context) {
    throw new Error("useThemeManager must be used within AppThemeProvider");
  }
  return context;
}

export function AppThemeProvider({ children }: { children: React.ReactNode }) {
  const [isDark, setIsDark] = useState(false);

  const toggleDark = () => {
    setIsDark((previous) => !previous);
  };

  return (
    <ThemeManagerContext.Provider value={{ isDark, toggleDark }}>
      <ThemeProvider theme={isDark ? darkTheme : lightTheme}>
        {children}
      </ThemeProvider>
    </ThemeManagerContext.Provider>
  );
}
