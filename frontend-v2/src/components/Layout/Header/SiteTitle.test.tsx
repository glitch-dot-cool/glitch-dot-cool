import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "styled-components";

import { lightTheme } from "@/styles/theme";

import { SiteTitle } from "./SiteTitle";

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
}));

function renderSiteTitle() {
  return render(
    <ThemeProvider theme={lightTheme}>
      <SiteTitle />
    </ThemeProvider>,
  );
}

describe("SiteTitle", () => {
  it("links home with the brand mark and title text", () => {
    const { container } = renderSiteTitle();

    const home = screen.getByRole("link");
    expect(home).toHaveAttribute("href", "/");
    expect(home).toHaveTextContent("glitch[dot]cool");

    const logo = container.querySelector("img");
    expect(logo).toHaveAttribute("src", "/logomark.svg");
  });

  it("renders the shifted duplicate title for the hover effect", () => {
    renderSiteTitle();

    expect(screen.getAllByText("glitch[dot]cool")).toHaveLength(2);
  });
});
