import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "styled-components";

import { lightTheme } from "@/styles/theme";

import { Gallery, type GalleryEntry } from "./Gallery";

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
}));

const gallery: GalleryEntry[] = [
  {
    id: "gallery-1",
    title: "Neon Grid",
    image: {
      src: "https://example.com/neon.jpg",
      alt: "Neon Grid",
    },
  },
  {
    id: "gallery-2",
    title: "Static Bloom",
    image: {
      src: "https://example.com/static.jpg",
      alt: "Static Bloom",
    },
  },
];

function renderGallery(
  props: { gallery?: GalleryEntry[]; author?: string } = {},
) {
  return render(
    <ThemeProvider theme={lightTheme}>
      <Gallery
        gallery={props.gallery ?? gallery}
        author={props.author ?? "zorg"}
      />
    </ThemeProvider>,
  );
}

describe("Gallery", () => {
  it("renders a GalleryItem link for each required gallery entry", () => {
    renderGallery({ author: "zorg" });

    expect(screen.getByRole("link", { name: "Neon Grid" })).toHaveAttribute(
      "href",
      "/zorg/gallery/neon-grid",
    );
    expect(screen.getByRole("link", { name: "Static Bloom" })).toHaveAttribute(
      "href",
      "/zorg/gallery/static-bloom",
    );
  });

  it("marks the first row of tiles as LCP", () => {
    const { container } = renderGallery({
      gallery: [
        ...gallery,
        {
          id: "gallery-3",
          title: "Third",
          image: { src: "https://example.com/third.jpg", alt: "Third" },
        },
        {
          id: "gallery-4",
          title: "Fourth",
          image: { src: "https://example.com/fourth.jpg", alt: "Fourth" },
        },
      ],
    });
    const imgs = container.querySelectorAll("img");
    expect(imgs[0]).toHaveAttribute("fetchpriority", "high");
    expect(imgs[1]).toHaveAttribute("fetchpriority", "high");
    expect(imgs[2]).toHaveAttribute("fetchpriority", "high");
    expect(imgs[3]).not.toHaveAttribute("fetchpriority");
  });

  it("renders nothing when gallery is empty", () => {
    renderGallery({ gallery: [] });

    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });
});
