import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "styled-components";

import { lightTheme } from "@/styles/theme";

import { Link } from "./Link";

vi.mock("next/navigation", () => ({
  usePathname: () => "/about",
}));

describe("Link", () => {
  it("renders a required to href", () => {
    render(
      <ThemeProvider theme={lightTheme}>
        <Link to="/projects">projects</Link>
      </ThemeProvider>,
    );

    expect(screen.getByRole("link", { name: "projects" })).toHaveAttribute(
      "href",
      "/projects",
    );
  });

  it("applies activeStyle when the path matches", () => {
    render(
      <ThemeProvider theme={lightTheme}>
        <Link to="/about" activeStyle={{ textDecoration: "line-through" }}>
          about
        </Link>
      </ThemeProvider>,
    );

    expect(screen.getByRole("link", { name: "about" })).toHaveStyle({
      textDecoration: "line-through",
    });
  });
});
