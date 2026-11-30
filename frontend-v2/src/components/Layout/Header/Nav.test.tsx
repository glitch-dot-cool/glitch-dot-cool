import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "styled-components";

import { lightTheme } from "@/styles/theme";

import { Nav } from "./Nav";

vi.mock("next/navigation", () => ({
  usePathname: () => "/projects",
}));

function renderNav() {
  return render(
    <ThemeProvider theme={lightTheme}>
      <Nav />
    </ThemeProvider>,
  );
}

describe("Nav", () => {
  it("renders SiteTitle home link and primary nav destinations", () => {
    renderNav();

    expect(screen.getByRole("link", { name: /glitch\[dot\]cool/i })).toHaveAttribute(
      "href",
      "/",
    );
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
    renderNav();

    expect(screen.getByRole("link", { name: "projects" })).toHaveStyle({
      textDecoration: "line-through",
    });
  });
});
