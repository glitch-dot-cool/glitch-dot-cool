"use client";

import { ThemeProvider } from "styled-components";

import { lightTheme } from "@/styles/theme";

export function AppThemeProvider({ children }: { children: React.ReactNode }) {
  return <ThemeProvider theme={lightTheme}>{children}</ThemeProvider>;
}
