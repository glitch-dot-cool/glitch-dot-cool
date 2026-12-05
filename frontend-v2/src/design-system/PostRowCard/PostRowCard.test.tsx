import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "styled-components";

import { POST_TYPE } from "@/lib/postType";
import { lightTheme } from "@/styles/theme";

import { PostRowCard, type PostRowCardPost } from "./PostRowCard";

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
}));

const author = {
  author_name: "zorg",
  avatar: {
    src: "https://example.com/zorg.jpg",
    alt: "zorg",
  },
};

const blogPost: PostRowCardPost = {
  title: "Hello World",
  type: POST_TYPE.blog,
  authors: [author],
};

const blogPostWithThumbnail: PostRowCardPost = {
  ...blogPost,
  thumbnail: {
    src: "https://example.com/thumb.jpg",
    alt: "Hello World",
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
    ).toHaveAttribute("href", "/zorg/hello-world");
    expect(screen.getByRole("heading", { name: "Hello World" })).toBeInTheDocument();
  });

  it("keeps the card link and the author links as siblings, not nested", () => {
    const { container } = renderCard(blogPost);

    expect(screen.getAllByRole("link")).toHaveLength(2);
    expect(container.querySelector('a[href="/zorg"]')).toBeInTheDocument();
    expect(container.querySelector("a a")).not.toBeInTheDocument();
  });

  it("renders a thumbnail image when src is present", () => {
    const { container } = renderCard(blogPostWithThumbnail);

    const img = container.querySelector('img[src="https://example.com/thumb.jpg"]');
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute("alt", "Hello World");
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
        { author_name: "borg" },
        { author_name: "blorg" },
      ],
    });

    expect(screen.getByText("zorg")).toBeInTheDocument();
    expect(screen.getByText("borg")).toBeInTheDocument();
    expect(screen.getByText("blorg")).toBeInTheDocument();
  });

  it("builds project, release, and community URLs", () => {
    const { rerender } = renderCard({
      title: "Neon",
      type: POST_TYPE.project,
      authors: [author],
    });
    expect(screen.getByRole("link", { name: /Neon/i })).toHaveAttribute(
      "href",
      "/projects/neon",
    );

    rerender(
      <ThemeProvider theme={lightTheme}>
        <PostRowCard
          post={{
            title: "Pack",
            type: POST_TYPE.release,
            authors: [author],
          }}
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
          post={{
            title: "Hang",
            type: POST_TYPE.community,
            authors: [author],
          }}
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
