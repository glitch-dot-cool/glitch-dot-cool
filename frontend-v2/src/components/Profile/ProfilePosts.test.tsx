import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "styled-components";

import type { GalleryEntry } from "@/components/Gallery/Gallery";
import { POST_TYPE } from "@/lib/postType";
import { lightTheme } from "@/styles/theme";

import { ProfilePosts, type ProfilePost } from "./ProfilePosts";

vi.mock("next/navigation", () => ({
  usePathname: () => "/zorg",
}));

const posts: ProfilePost[] = [
  {
    id: 1,
    title: "Neon Grid",
    type: POST_TYPE.blog,
    published_date: "January 01, 2024",
  },
  {
    id: 2,
    title: "Borg Signal",
    type: POST_TYPE.release,
    published_date: "February 02, 2024",
  },
  {
    id: 3,
    title: "Static Bloom",
    type: POST_TYPE.project,
    published_date: "March 03, 2024",
  },
];

const gallery: GalleryEntry[] = [
  {
    id: "gallery-noise",
    title: "Noise Floor",
    image: {
      src: "https://example.com/noise.jpg",
      alt: "Noise Floor",
    },
  },
];

function renderPosts(path: string) {
  return render(
    <ThemeProvider theme={lightTheme}>
      <ProfilePosts
        name="zorg"
        posts={posts}
        gallery={gallery}
        path={path}
      />
    </ThemeProvider>,
  );
}

describe("ProfilePosts", () => {
  it("lists all posts on the author root path", () => {
    renderPosts("/zorg");

    expect(screen.getByRole("link", { name: /Neon Grid/i })).toHaveAttribute(
      "href",
      "/zorg/neon-grid",
    );
    expect(screen.getByRole("link", { name: /Borg Signal/i })).toHaveAttribute(
      "href",
      "/releases/borg-signal",
    );
    expect(screen.getByRole("link", { name: /Static Bloom/i })).toHaveAttribute(
      "href",
      "/projects/static-bloom",
    );
  });

  it("filters out releases on the posts tab", () => {
    renderPosts("/zorg/posts");

    expect(screen.getByRole("link", { name: /Neon Grid/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Static Bloom/i })).toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: /Borg Signal/i }),
    ).not.toBeInTheDocument();
  });

  it("lists only releases on the releases tab", () => {
    renderPosts("/zorg/releases");

    expect(screen.getByRole("link", { name: /Borg Signal/i })).toHaveAttribute(
      "href",
      "/releases/borg-signal",
    );
    expect(
      screen.queryByRole("link", { name: /Neon Grid/i }),
    ).not.toBeInTheDocument();
  });

  it("renders gallery items on the gallery tab", () => {
    renderPosts("/zorg/gallery");

    expect(screen.getByRole("link", { name: "Noise Floor" })).toHaveAttribute(
      "href",
      "/zorg/gallery/noise-floor",
    );
  });
});
