import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "styled-components";

import { getAuthorBySlug } from "@/lib/cms";
import { lightTheme } from "@/styles/theme";
import { slugify } from "@/utils/slugify";

import { GalleryDetailView } from "./GalleryDetailView";

vi.mock("next/navigation", () => ({
  usePathname: () => "/zorg/gallery/static-bloom",
  useRouter: () => ({ push: vi.fn() }),
}));

describe("GalleryDetailView", () => {
  it("renders profile + gallery neighbors for fixture item", async () => {
    const author = await getAuthorBySlug("zorg", {});
    expect(author).not.toBeNull();
    const item = author!.gallery[0]!;
    const next = author!.gallery[1]!;

    render(
      <ThemeProvider theme={lightTheme}>
        <GalleryDetailView
          author={author!}
          item={item}
          prev={{ title: next.title }}
          next={{ title: next.title }}
        />
      </ThemeProvider>,
    );

    expect(screen.getByRole("heading", { name: "zorg" })).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Static Bloom" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "next" })).toHaveAttribute(
      "href",
      `/zorg/gallery/${slugify(next.title)}`,
    );
    const hero = screen.getByAltText("Static Bloom");
    expect(hero).toHaveAttribute("src", "/fixtures/gallery/static-bloom.jpg");
    expect(hero).toHaveAttribute("fetchpriority", "high");
  });
});
