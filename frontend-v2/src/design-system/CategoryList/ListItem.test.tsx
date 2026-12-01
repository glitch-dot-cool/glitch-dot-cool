import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "styled-components";

import { POST_TYPE } from "@/lib/postType";
import { lightTheme } from "@/styles/theme";

import { ListItem } from "./ListItem";

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
}));

const post = {
  title: "Recent Note",
  type: POST_TYPE.blog,
  authors: [{ author_name: "zorg" }],
};

describe("ListItem", () => {
  it("renders a PostRowCard with category list sizing styles", () => {
    const { container } = render(
      <ThemeProvider theme={lightTheme}>
        <ListItem post={post} />
      </ThemeProvider>,
    );

    expect(
      screen.getByRole("heading", { name: "Recent Note" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Recent Note/i }),
    ).toHaveAttribute("href", "/zorg/recent-note");

    const card = container.querySelector("a > div");
    expect(card).toBeTruthy();
    expect(getComputedStyle(card!).padding).toBe("1.5rem");
  });
});
