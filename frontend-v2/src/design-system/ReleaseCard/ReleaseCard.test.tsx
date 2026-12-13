import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "styled-components";

import { POST_TYPE } from "@/lib/postType";
import { lightTheme } from "@/styles/theme";

import { ReleaseCard, type ReleaseCardPost } from "./ReleaseCard";

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
}));

const post: ReleaseCardPost = {
  title: "Glitch Pack Vol 1",
  authors: [
    {
      id: "author-zorg",
      author_name: "zorg",
      avatar: {
        src: "https://example.com/zorg.jpg",
        alt: "zorg",
      },
    },
  ],
  thumbnail: {
    src: "https://example.com/release.jpg",
    alt: "Glitch Pack Vol 1",
  },
};

describe("ReleaseCard", () => {
  it("links to the slugified release URL and shows title plus authors", () => {
    const { container } = render(
      <ThemeProvider theme={lightTheme}>
        <ReleaseCard post={post} type={POST_TYPE.release} zoom={false} />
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
    expect(container.querySelector('a[href="/zorg"]')).toBeInTheDocument();
    expect(container.querySelector("a a")).not.toBeInTheDocument();
  });

  it("marks the cover as LCP when preload is set", () => {
    const { container } = render(
      <ThemeProvider theme={lightTheme}>
        <ReleaseCard post={post} type={POST_TYPE.release} preload />
      </ThemeProvider>,
    );

    const img = container.querySelector("img");
    expect(img).toHaveAttribute("loading", "eager");
    expect(img).toHaveAttribute("fetchpriority", "high");
  });

  it("uses micro avatars when there are more than two authors", () => {
    const multiAuthorPost: ReleaseCardPost = {
      ...post,
      authors: [
        { id: "1", author_name: "zorg" },
        { id: "2", author_name: "borg" },
        { id: "3", author_name: "blorg" },
      ],
    };

    render(
      <ThemeProvider theme={lightTheme}>
        <ReleaseCard post={multiAuthorPost} type={POST_TYPE.release} />
      </ThemeProvider>,
    );

    expect(screen.getByText("zorg")).toBeInTheDocument();
    expect(screen.getByText("borg")).toBeInTheDocument();
    expect(screen.getByText("blorg")).toBeInTheDocument();
    expect(screen.getAllByRole("link")).toHaveLength(4);
  });
});
