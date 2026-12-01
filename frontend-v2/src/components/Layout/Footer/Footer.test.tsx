import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, render, screen } from "@testing-library/react";
import { ThemeProvider } from "styled-components";

import { lightTheme } from "@/styles/theme";

import { Footer } from "./Footer";

vi.mock("next/navigation", () => ({
  usePathname: () => "/about",
}));

function renderFooter() {
  return render(
    <ThemeProvider theme={lightTheme}>
      <Footer />
    </ThemeProvider>,
  );
}

describe("Footer", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-06-15T12:00:00Z"));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("renders primary nav destinations", () => {
    renderFooter();

    expect(screen.getByRole("link", { name: "about" })).toHaveAttribute(
      "href",
      "/about",
    );
    expect(screen.getByRole("link", { name: "projects" })).toHaveAttribute(
      "href",
      "/projects",
    );
    expect(screen.getByRole("link", { name: "releases" })).toHaveAttribute(
      "href",
      "/releases",
    );
    expect(screen.getByRole("link", { name: "members" })).toHaveAttribute(
      "href",
      "/members",
    );
    expect(screen.getByRole("link", { name: "contact" })).toHaveAttribute(
      "href",
      "/contact",
    );
  });

  it("applies activeStyle on the current path", () => {
    renderFooter();

    expect(screen.getByRole("link", { name: "about" })).toHaveStyle({
      textDecoration: "line-through",
    });
  });

  it("renders social FooterLinks and the current-year copyright", () => {
    renderFooter();

    expect(
      screen.getByRole("link", {
        name: (_, element) =>
          element.getAttribute("href") ===
          "https://glitchdotcool.bandcamp.com/",
      }),
    ).toBeInTheDocument();

    act(() => {
      vi.runAllTimers();
    });

    expect(screen.getByText("© 2026 glitch.cool")).toBeInTheDocument();
  });
});
