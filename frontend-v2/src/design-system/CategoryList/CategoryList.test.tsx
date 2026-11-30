import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "styled-components";

import { lightTheme } from "@/styles/theme";

import { CategoryList, type CategoryListPost } from "./CategoryList";

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
}));

const posts: CategoryListPost[] = [
  {
    strapiId: 1,
    title: "First Post",
    type: "blog",
    authors: [{ author_name: "Alex" }],
  },
  {
    strapiId: 2,
    title: "Second Post",
    type: "community",
    authors: [{ author_name: "Bea" }],
  },
];

function renderList(listPosts: CategoryListPost[] = posts) {
  return render(
    <ThemeProvider theme={lightTheme}>
      <CategoryList posts={listPosts} />
    </ThemeProvider>,
  );
}

describe("CategoryList", () => {
  it("renders a ListItem for each post keyed by strapiId", () => {
    renderList();

    expect(
      screen.getByRole("heading", { name: "First Post" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Second Post" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /First Post/i }),
    ).toHaveAttribute("href", "/alex/first-post");
    expect(
      screen.getByRole("link", { name: /Second Post/i }),
    ).toHaveAttribute("href", "/community/second-post");
  });

  it("applies odd-row card background via list container styles", () => {
    const { container } = renderList();

    const oddCard = container.querySelector("a:nth-child(odd) > div");
    expect(oddCard).toBeTruthy();
    expect(getComputedStyle(oddCard!).backgroundColor).toBe(
      "rgb(217, 217, 217)",
    );
  });

  it("renders an empty scroll container when posts is empty", () => {
    const { container } = renderList([]);

    expect(screen.queryByRole("heading")).not.toBeInTheDocument();
    expect(container.firstChild).toBeTruthy();
  });
});
