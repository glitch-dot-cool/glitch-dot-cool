import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "styled-components";

import { lightTheme } from "@/styles/theme";

import { PostCard, type PostCardPost, type PostCardProps } from "./PostCard";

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

function makePost(overrides: Partial<PostCardPost> = {}): PostCardPost {
  return {
    title: "Hello World",
    type: "blog",
    authors: [author],
    thumbnail: {
      localFile: {
        childImageSharp: {
          fluid: { src: "https://example.com/thumb.jpg" },
        },
      },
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
    ).toHaveAttribute("href", "/alex/hello-world");
    expect(screen.getByRole("heading", { name: "Hello World" })).toBeInTheDocument();
    expect(screen.getByText("by")).toBeInTheDocument();
  });

  it("links to project and release paths from post.type", () => {
    const { rerender } = render(
      <ThemeProvider theme={lightTheme}>
        <PostCard post={makePost({ type: "project", title: "My Project" })} />
      </ThemeProvider>,
    );

    expect(screen.getByRole("link", { name: /My Project/i })).toHaveAttribute(
      "href",
      "/projects/my-project",
    );

    rerender(
      <ThemeProvider theme={lightTheme}>
        <PostCard post={makePost({ type: "release", title: "v1 Drop" })} />
      </ThemeProvider>,
    );

    expect(screen.getByRole("link", { name: /v1 Drop/i })).toHaveAttribute(
      "href",
      "/releases/v1-drop",
    );
  });

  it("links to community paths", () => {
    renderPostCard({
      post: makePost({ type: "community", title: "Meetup Notes" }),
    });

    expect(
      screen.getByRole("link", { name: /Meetup Notes/i }),
    ).toHaveAttribute("href", "/community/meetup-notes");
  });

  it("renders author UserCards", () => {
    renderPostCard();

    const authorLink = screen
      .getAllByRole("link")
      .find((link) => link.getAttribute("href") === "/alex");

    expect(authorLink).toBeDefined();
    expect(screen.getByRole("heading", { level: 2, name: "Alex" })).toBeInTheDocument();
  });

  it("uses micro avatars when more than two authors", () => {
    renderPostCard({
      post: makePost({
        authors: [
          author,
          { author_name: "Bea" },
          { author_name: "Cam" },
        ],
      }),
    });

    expect(screen.getByText("Bea")).toBeInTheDocument();
    expect(screen.getByText("Cam")).toBeInTheDocument();
  });

  it("accepts projects-page props (type, padding, zoom, shrink)", () => {
    const { container } = renderPostCard({
      post: makePost({ type: "project", title: "Grid Item" }),
      type: "project",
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
