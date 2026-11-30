import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "styled-components";

import { lightTheme } from "@/styles/theme";

import { PostRowCard, type PostRowCardPost } from "./PostRowCard";

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
}));

const author = {
  author_name: "Alex",
  avatar: [
    {
      localFile: {
        childImageSharp: {
          fluid: { src: "https://example.com/alex.jpg" },
        },
      },
    },
  ],
};

const blogPost: PostRowCardPost = {
  title: "Hello World",
  type: "blog",
  authors: [author],
};

const blogPostWithThumbnail: PostRowCardPost = {
  ...blogPost,
  thumbnail: {
    localFile: {
      childImageSharp: {
        fluid: {
          src: "https://example.com/thumb.jpg",
          srcSet: "https://example.com/thumb.jpg 1x",
          sizes: "80px",
        },
      },
    },
  },
};

function renderCard(post: PostRowCardPost, className?: string) {
  return render(
    <ThemeProvider theme={lightTheme}>
      <PostRowCard post={post} className={className} />
    </ThemeProvider>,
  );
}

describe("PostRowCard", () => {
  it("links to the blog URL from title and author", () => {
    renderCard(blogPost);

    expect(
      screen.getByRole("link", { name: /Hello World/i }),
    ).toHaveAttribute("href", "/alex/hello-world");
    expect(screen.getByRole("heading", { name: "Hello World" })).toBeInTheDocument();
  });

  it("renders a thumbnail image when fluid src is present", () => {
    const { container } = renderCard(blogPostWithThumbnail);

    const img = container.querySelector('img[src="https://example.com/thumb.jpg"]');
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute("srcset", "https://example.com/thumb.jpg 1x");
  });

  it("renders a placeholder when thumbnail is missing", () => {
    const { container } = renderCard(blogPost);

    expect(
      container.querySelector('img[src="https://example.com/thumb.jpg"]'),
    ).not.toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Hello World" })).toBeInTheDocument();
  });

  it("uses micro avatars when there are more than two authors", () => {
    renderCard({
      ...blogPost,
      authors: [
        author,
        { author_name: "Bea" },
        { author_name: "Cam" },
      ],
    });

    expect(screen.getByText("Alex")).toBeInTheDocument();
    expect(screen.getByText("Bea")).toBeInTheDocument();
    expect(screen.getByText("Cam")).toBeInTheDocument();
  });

  it("builds project, release, and community URLs", () => {
    const { rerender } = renderCard({
      title: "Neon",
      type: "project",
      authors: [author],
    });
    expect(screen.getByRole("link", { name: /Neon/i })).toHaveAttribute(
      "href",
      "/projects/neon",
    );

    rerender(
      <ThemeProvider theme={lightTheme}>
        <PostRowCard
          post={{ title: "Pack", type: "release", authors: [author] }}
        />
      </ThemeProvider>,
    );
    expect(screen.getByRole("link", { name: /Pack/i })).toHaveAttribute(
      "href",
      "/releases/pack",
    );

    rerender(
      <ThemeProvider theme={lightTheme}>
        <PostRowCard
          post={{ title: "Hang", type: "community", authors: [author] }}
        />
      </ThemeProvider>,
    );
    expect(screen.getByRole("link", { name: /Hang/i })).toHaveAttribute(
      "href",
      "/community/hang",
    );
  });

  it("forwards className for styled wrappers", () => {
    const { container } = renderCard(blogPost, "category-post");

    expect(container.querySelector(".category-post")).toBeInTheDocument();
  });
});
