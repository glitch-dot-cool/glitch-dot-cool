import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "styled-components";

import { getPostByPathSlug } from "@/lib/cms";
import { lightTheme } from "@/styles/theme";

import { PostArticle } from "./PostArticle";

vi.mock("next/navigation", () => ({
  usePathname: () => "/zorg/noise-floor-notes",
  useRouter: () => ({ push: vi.fn() }),
}));

describe("PostArticle", () => {
  it("renders fixture blog post title, body, and tags", async () => {
    const post = await getPostByPathSlug("noise-floor-notes", {});
    expect(post).not.toBeNull();

    render(
      <ThemeProvider theme={lightTheme}>
        <PostArticle post={post!} />
      </ThemeProvider>,
    );

    expect(
      screen.getByRole("heading", { name: "Noise Floor Notes" }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Fixture blog body/)).toBeInTheDocument();
    expect(screen.getByText("glitch")).toBeInTheDocument();
  });

  it("renders release links from fixtures", async () => {
    const post = await getPostByPathSlug("broken-clock-ep", {});
    expect(post).not.toBeNull();

    render(
      <ThemeProvider theme={lightTheme}>
        <PostArticle post={post!} />
      </ThemeProvider>,
    );

    expect(screen.getByRole("link", { name: "bandcamp" })).toHaveAttribute(
      "href",
      "https://example.com/broken-clock",
    );
  });
});
