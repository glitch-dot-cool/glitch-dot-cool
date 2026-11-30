import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "styled-components";

import { lightTheme } from "@/styles/theme";

import { ReleaseCard, type ReleaseCardPost } from "./ReleaseCard";

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
}));

const post: ReleaseCardPost = {
  title: "Glitch Pack Vol 1",
  authors: [
    {
      id: 1,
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
    },
  ],
  thumbnail: {
    localFile: {
      childImageSharp: {
        fluid: { src: "https://example.com/release.jpg" },
      },
    },
  },
};

describe("ReleaseCard", () => {
  it("links to the slugified release URL and shows title plus authors", () => {
    const { container } = render(
      <ThemeProvider theme={lightTheme}>
        <ReleaseCard post={post} type="release" zoom={false} />
      </ThemeProvider>,
    );

    const releaseLink = container.querySelector(
      'a[href="/releases/glitch-pack-vol-1"]',
    );
    expect(releaseLink).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: "Glitch Pack Vol 1" }),
    ).toBeInTheDocument();
    expect(screen.getByText("by")).toBeInTheDocument();
    expect(
      container.querySelector('a[href="/alex"]'),
    ).toBeInTheDocument();
  });

  it("uses micro avatars when there are more than two authors", () => {
    const multiAuthorPost: ReleaseCardPost = {
      ...post,
      authors: [
        { id: 1, author_name: "Alex" },
        { id: 2, author_name: "Sam" },
        { id: 3, author_name: "Riley" },
      ],
    };

    render(
      <ThemeProvider theme={lightTheme}>
        <ReleaseCard post={multiAuthorPost} type="release" />
      </ThemeProvider>,
    );

    expect(screen.getByText("Alex")).toBeInTheDocument();
    expect(screen.getByText("Sam")).toBeInTheDocument();
    expect(screen.getByText("Riley")).toBeInTheDocument();
    expect(screen.getAllByRole("link")).toHaveLength(4);
  });
});
