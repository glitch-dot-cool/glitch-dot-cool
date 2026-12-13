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

  it("marks the image as LCP when preload is set", () => {
    const { container } = render(
      <ThemeProvider theme={lightTheme}>
        <GalleryItem img={img} author="zorg" preload />
      </ThemeProvider>,
    );

    expect(container.querySelector("img")).toHaveAttribute(
      "fetchpriority",
      "high",
    );
  });

  it("renders the required image with title alt", () => {
    const { container } = renderItem();

    const image = container.querySelector("img");
    expect(image).toHaveAttribute("src", "https://example.com/neon.jpg");
    expect(image).toHaveAttribute("alt", "Neon Grid");
  });

  it("keeps a square frame and does not stamp intrinsic width/height onto the img", () => {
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

    const frame = container.querySelector("a > div");
    const image = container.querySelector("img");
    expect(frame).toBeTruthy();
    expect(getComputedStyle(frame!).aspectRatio.replace(/\s/g, "")).toBe("1/1");
    expect(image).not.toHaveAttribute("width");
    expect(image).not.toHaveAttribute("height");
  });
});
