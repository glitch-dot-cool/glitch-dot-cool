"use client";

import type { ReactNode } from "react";

import { Layout } from "@/components/Layout";
import { AppThemeProvider } from "@/lib/AppThemeProvider";
import { StyledComponentsRegistry } from "@/lib/StyledComponentsRegistry";

export type AppProvidersProps = {
  children: ReactNode;
  page?: string;
};

export function AppProviders({ children, page }: AppProvidersProps) {
  return (
    <StyledComponentsRegistry>
      <AppThemeProvider>
        <Layout page={page}>{children}</Layout>
      </AppThemeProvider>
    </StyledComponentsRegistry>
  );
}
