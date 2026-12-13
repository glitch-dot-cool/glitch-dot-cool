import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "styled-components";

import { POST_TYPE } from "@/lib/postType";
import { lightTheme } from "@/styles/theme";

import { PostCard, type PostCardPost, type PostCardProps } from "./PostCard";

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

function makePost(overrides: Partial<PostCardPost> = {}): PostCardPost {
  return {
    title: "Hello World",
    type: POST_TYPE.blog,
    authors: [author],
    thumbnail: {
      src: "https://example.com/thumb.jpg",
      alt: "Hello World",
    },
    ...overrides,
  };
}

function renderPostCard(props: Partial<PostCardProps> = {}) {
  const { post = makePost(), ...rest } = props;
  return render(
    <ThemeProvider theme={lightTheme}>
      <PostCard post={post} {...rest} />
    </ThemeProvider>,
  );
}

describe("PostCard", () => {
  it("links to the blog URL derived from author and title", () => {
    renderPostCard();

    expect(
      screen.getByRole("link", { name: /Hello World/i }),
    ).toHaveAttribute("href", "/zorg/hello-world");
    expect(screen.getByRole("heading", { name: "Hello World" })).toBeInTheDocument();
    expect(screen.getByText("by")).toBeInTheDocument();
  });

  it("links to project and release paths from post.type", () => {
    const { rerender } = render(
      <ThemeProvider theme={lightTheme}>
        <PostCard
          post={makePost({ type: POST_TYPE.project, title: "My Project" })}
        />
      </ThemeProvider>,
    );

    expect(screen.getByRole("link", { name: /My Project/i })).toHaveAttribute(
      "href",
      "/projects/my-project",
    );

    rerender(
      <ThemeProvider theme={lightTheme}>
        <PostCard
          post={makePost({ type: POST_TYPE.release, title: "v1 Drop" })}
        />
      </ThemeProvider>,
    );

    expect(screen.getByRole("link", { name: /v1 Drop/i })).toHaveAttribute(
      "href",
      "/releases/v1-drop",
    );
  });

  it("links to community paths", () => {
    renderPostCard({
      post: makePost({ type: POST_TYPE.community, title: "Meetup Notes" }),
    });

    expect(
      screen.getByRole("link", { name: /Meetup Notes/i }),
    ).toHaveAttribute("href", "/community/meetup-notes");
  });

  it("renders author UserCards", () => {
    renderPostCard();

    const authorLink = screen
      .getAllByRole("link")
      .find((link) => link.getAttribute("href") === "/zorg");

    expect(authorLink).toBeDefined();
    expect(screen.getByRole("heading", { level: 2, name: "zorg" })).toBeInTheDocument();
  });

  it("keeps the card link and the author links as siblings, not nested", () => {
    const { container } = renderPostCard();

    expect(screen.getAllByRole("link")).toHaveLength(2);
    expect(container.querySelector("a a")).not.toBeInTheDocument();
  });

  it("uses micro avatars when more than two authors", () => {
    renderPostCard({
      post: makePost({
        authors: [
          author,
          { author_name: "borg" },
          { author_name: "blorg" },
        ],
      }),
    });

    expect(screen.getByText("borg")).toBeInTheDocument();
    expect(screen.getByText("blorg")).toBeInTheDocument();
  });

  it("marks the cover as LCP when preload is set", () => {
    const { container } = renderPostCard({ preload: true });
    const img = container.querySelector("img");
    expect(img).toHaveAttribute("loading", "eager");
    expect(img).toHaveAttribute("fetchpriority", "high");
  });

  it("accepts projects-page props (type, padding, zoom, shrink)", () => {
    const { container } = renderPostCard({
      post: makePost({ type: POST_TYPE.project, title: "Grid Item" }),
      type: POST_TYPE.project,
      padding: "0",
      zoom: false,
      shrink: false,
    });

    expect(screen.getByRole("link", { name: /Grid Item/i })).toHaveAttribute(
      "href",
      "/projects/grid-item",
    );
    expect(container.querySelector("h2")).toHaveTextContent("Grid Item");
  });
});
