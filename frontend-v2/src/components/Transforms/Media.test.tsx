import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { Media } from "./Media";

describe("Media", () => {
  it("renders Audio for mp3 sources", () => {
    const src = "https://example.com/track.mp3";
    const { container } = render(<Media src={src} alt="track" />);

    expect(container.querySelector("audio")).toBeInTheDocument();
    expect(container.querySelector("source")).toHaveAttribute("src", src);
    expect(container.querySelector("source")).toHaveAttribute(
      "type",
      "audio/mp3",
    );
  });

  it("renders Video for mp4 sources", () => {
    const src = "https://example.com/clip.mp4";
    const { container } = render(<Media src={src} alt="clip" />);

    expect(container.querySelector("video")).toBeInTheDocument();
    expect(container.querySelector("source")).toHaveAttribute("src", src);
    expect(container.querySelector("source")).toHaveAttribute(
      "type",
      "video/mp4",
    );
  });

  it("renders Image for other sources", () => {
    render(<Media src="https://example.com/photo.jpg" alt="example photo" />);

    const img = screen.getByRole("img", { name: "example photo" });
    expect(img).toHaveAttribute("src", "https://example.com/photo.jpg");
    expect(img).toHaveAttribute("alt", "example photo");
  });
});
