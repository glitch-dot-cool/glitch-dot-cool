import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { CmsImage } from "./CmsImage";

describe("CmsImage", () => {
  it("renders a sized image with src and alt", () => {
    render(
      <CmsImage
        src="https://example.com/photo.jpg"
        alt="photo"
        width={800}
        height={600}
      />,
    );

    expect(screen.getByRole("img", { name: "photo" })).toHaveAttribute(
      "src",
      "https://example.com/photo.jpg",
    );
  });

  it("forwards preload to next/image", () => {
    render(
      <CmsImage
        src="https://example.com/photo.jpg"
        alt="hero"
        width={800}
        height={600}
        preload
      />,
    );

    const img = screen.getByRole("img", { name: "hero" });
    expect(img).toHaveAttribute("loading", "eager");
    expect(img).toHaveAttribute("fetchpriority", "high");
  });

  it("supports fill mode without width/height attributes", () => {
    const { container } = render(
      <div style={{ position: "relative", width: 100, height: 100 }}>
        <CmsImage src="https://example.com/photo.jpg" alt="fill" fill sizes="100px" />
      </div>,
    );

    const img = container.querySelector("img");
    expect(img).toHaveAttribute("alt", "fill");
    expect(img).not.toHaveAttribute("width");
    expect(img).not.toHaveAttribute("height");
  });
});
