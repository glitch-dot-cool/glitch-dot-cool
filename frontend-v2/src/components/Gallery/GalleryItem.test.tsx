import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "styled-components";

import { lightTheme } from "@/styles/theme";

import { GalleryItem, type GalleryItemData } from "./GalleryItem";

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
}));

const img: GalleryItemData = {
  title: "Neon Grid",
  image: {
    src: "https://example.com/neon.jpg",
    alt: "Neon Grid",
  },
};

function renderItem(props: { img?: GalleryItemData; author?: string } = {}) {
  return render(
    <ThemeProvider theme={lightTheme}>
      <GalleryItem img={props.img ?? img} author={props.author ?? "zorg"} />
    </ThemeProvider>,
  );
}

describe("GalleryItem", () => {
  it("links to the slugified author gallery detail path", () => {
    renderItem({ author: "zorg", img });

    expect(screen.getByRole("link", { name: "Neon Grid" })).toHaveAttribute(
      "href",
      "/zorg/gallery/neon-grid",
    );
  });

  it("renders the required image with title alt", () => {
    const { container } = renderItem();

    const image = container.querySelector("img");
    expect(image).toHaveAttribute("src", "https://example.com/neon.jpg");
    expect(image).toHaveAttribute("alt", "Neon Grid");
  });

  it("omits intrinsic width/height so CSS aspect-ratio can keep thumbs square", () => {
    const { container } = renderItem({
      img: {
        ...img,
        image: {
          ...img.image,
          width: 3510,
          height: 7020,
        },
      },
    });

    const image = container.querySelector("img");
    expect(image).not.toHaveAttribute("width");
    expect(image).not.toHaveAttribute("height");
  });
});
