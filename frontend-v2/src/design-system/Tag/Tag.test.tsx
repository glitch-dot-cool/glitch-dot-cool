import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "styled-components";

import { lightTheme } from "@/styles/theme";

import { Tag } from "./Tag";

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
}));

describe("Tag", () => {
  it("links to the slugified tag path from required children", () => {
    render(
      <ThemeProvider theme={lightTheme}>
        <Tag>Glitch Hop</Tag>
      </ThemeProvider>,
    );

    expect(screen.getByRole("link", { name: "Glitch Hop" })).toHaveAttribute(
      "href",
      "/tags/glitch-hop",
    );
  });
});
