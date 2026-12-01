import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "styled-components";

import { POST_TYPE } from "@/lib/postType";
import { lightTheme } from "@/styles/theme";

import { ProfileNav, type ProfileNavPost } from "./ProfileNav";

vi.mock("next/navigation", () => ({
  usePathname: () => "/zorg/posts",
}));

const postsWithRelease: ProfileNavPost[] = [
  { type: POST_TYPE.blog },
  { type: POST_TYPE.release },
];

const postsWithoutRelease: ProfileNavPost[] = [
  { type: POST_TYPE.blog },
  { type: POST_TYPE.project },
];

function renderNav({
  name = "zorg",
  gallery = [{ id: "gallery-1" }],
  posts = postsWithRelease,
}: {
  name?: string;
  gallery?: unknown[];
  posts?: ProfileNavPost[];
} = {}) {
  return render(
    <ThemeProvider theme={lightTheme}>
      <ProfileNav name={name} gallery={gallery} posts={posts} />
    </ThemeProvider>,
  );
}

describe("ProfileNav", () => {
  it("renders all and posts links from required name", () => {
    renderNav({ name: "zorg" });

    expect(screen.getByRole("link", { name: "all" })).toHaveAttribute(
      "href",
      "/zorg",
    );
    expect(screen.getByRole("link", { name: "posts" })).toHaveAttribute(
      "href",
      "/zorg/posts",
    );
  });

  it("shows releases when posts include a release type", () => {
    renderNav({ posts: postsWithRelease });

    expect(screen.getByRole("link", { name: "releases" })).toHaveAttribute(
      "href",
      "/zorg/releases",
    );
  });

  it("hides releases when no release posts exist", () => {
    renderNav({ posts: postsWithoutRelease });

    expect(
      screen.queryByRole("link", { name: "releases" }),
    ).not.toBeInTheDocument();
  });

  it("shows gallery when gallery has items", () => {
    renderNav({ gallery: [{ id: "gallery-1" }] });

    expect(screen.getByRole("link", { name: "gallery" })).toHaveAttribute(
      "href",
      "/zorg/gallery",
    );
  });

  it("hides gallery when gallery is empty", () => {
    renderNav({ gallery: [] });

    expect(
      screen.queryByRole("link", { name: "gallery" }),
    ).not.toBeInTheDocument();
  });

  it("applies activeStyle on the matching path", () => {
    renderNav();

    expect(screen.getByRole("link", { name: "posts" })).toHaveStyle({
      textDecoration: "line-through",
    });
  });
});
