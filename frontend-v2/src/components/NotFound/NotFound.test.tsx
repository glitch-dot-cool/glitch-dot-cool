import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ThemeProvider } from "styled-components";

import { lightTheme } from "@/styles/theme";

import { NotFound } from "./NotFound";

vi.mock("next/navigation", () => ({
  usePathname: () => "/missing",
}));

vi.mock("@/hooks/useDeviceHeight", () => ({
  useDeviceHeight: () => 800,
}));

describe("NotFound", () => {
  it("renders the glitch 404 copy and go-back control", () => {
    render(
      <ThemeProvider theme={lightTheme}>
        <NotFound />
      </ThemeProvider>,
    );

    expect(
      screen.getByRole("heading", {
        name: /Sorry - this page doesn't exist/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/but what does it mean to exist, anyway/i),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Go Back" }),
    ).toBeInTheDocument();
  });

  it("calls history.back when Go Back is clicked", async () => {
    const user = userEvent.setup();
    const back = vi.fn();
    vi.stubGlobal("history", { back });

    render(
      <ThemeProvider theme={lightTheme}>
        <NotFound />
      </ThemeProvider>,
    );

    await user.click(screen.getByRole("button", { name: "Go Back" }));
    expect(back).toHaveBeenCalledOnce();

    vi.unstubAllGlobals();
  });
});
