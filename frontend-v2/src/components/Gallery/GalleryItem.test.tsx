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
  item: {
    localFile: {
      childImageSharp: {
        fluid: {
          src: "https://example.com/neon.jpg",
          srcSet: "https://example.com/neon.jpg 1x",
        },
      },
    },
  },
};

function renderItem(props: { img?: GalleryItemData; author?: string } = {}) {
  return render(
    <ThemeProvider theme={lightTheme}>
      <GalleryItem img={props.img ?? img} author={props.author ?? "Zorgo"} />
    </ThemeProvider>,
  );
}

describe("GalleryItem", () => {
  it("links to the slugified author gallery detail path", () => {
    renderItem({ author: "Zorgo", img });

    expect(screen.getByRole("link", { name: "Neon Grid" })).toHaveAttribute(
      "href",
      "/zorgo/gallery/neon-grid",
    );
  });

  it("renders the required fluid image with title alt", () => {
    const { container } = renderItem();

    const image = container.querySelector("img");
    expect(image).toHaveAttribute("src", "https://example.com/neon.jpg");
    expect(image).toHaveAttribute("alt", "Neon Grid");
  });
});
