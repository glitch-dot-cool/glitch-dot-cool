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
    id: 1,
    title: "Neon Grid",
    item: {
      localFile: {
        childImageSharp: {
          fluid: { src: "https://example.com/neon.jpg" },
        },
      },
    },
  },
  {
    id: 2,
    title: "Static Bloom",
    item: {
      localFile: {
        childImageSharp: {
          fluid: { src: "https://example.com/static.jpg" },
        },
      },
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

  it("renders nothing when gallery is empty", () => {
    renderGallery({ gallery: [] });

    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });
});
