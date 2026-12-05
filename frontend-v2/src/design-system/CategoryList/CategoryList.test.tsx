import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "styled-components";

import { POST_TYPE } from "@/lib/postType";
import { lightTheme } from "@/styles/theme";

import { CategoryList, type CategoryListPost } from "./CategoryList";

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
}));

const posts: CategoryListPost[] = [
  {
    id: "post-1",
    title: "First Post",
    type: POST_TYPE.blog,
    authors: [{ author_name: "zorg" }],
  },
  {
    id: "post-2",
    title: "Second Post",
    type: POST_TYPE.community,
    authors: [{ author_name: "borg" }],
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
  it("renders a ListItem for each post keyed by id", () => {
    renderList();

    expect(
      screen.getByRole("heading", { name: "First Post" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Second Post" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /First Post/i }),
    ).toHaveAttribute("href", "/zorg/first-post");
    expect(
      screen.getByRole("link", { name: /Second Post/i }),
    ).toHaveAttribute("href", "/community/second-post");
  });

  it("applies odd-row card background via list container styles", () => {
    renderList();

    const [oddCard, evenCard] = ["First Post", "Second Post"].map(
      (name) => screen.getByRole("link", { name }).parentElement!,
    );
    expect(getComputedStyle(oddCard).backgroundColor).toBe(
      "rgb(217, 217, 217)",
    );
    expect(getComputedStyle(evenCard).backgroundColor).not.toBe(
      "rgb(217, 217, 217)",
    );
  });

  it("renders an empty scroll container when posts is empty", () => {
    const { container } = renderList([]);

    expect(screen.queryByRole("heading")).not.toBeInTheDocument();
    expect(container.firstChild).toBeTruthy();
  });
});
