import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";

import { Video } from "./Video";

describe("Video", () => {
  it("renders a video element with controls and full width", () => {
    const { container } = render(
      <Video src="https://example.com/clip.mp4" />,
    );
    const video = container.querySelector("video");

    expect(video).toBeInTheDocument();
    expect(video).toHaveAttribute("controls");
    expect(video).toHaveAttribute("width", "100%");
    expect(video).toHaveAttribute("height", "auto");
  });

  it("sets the source src and video/mp4 type", () => {
    const src = "https://example.com/clip.mp4";
    const { container } = render(<Video src={src} />);
    const source = container.querySelector("source");

    expect(source).toBeInTheDocument();
    expect(source).toHaveAttribute("src", src);
    expect(source).toHaveAttribute("type", "video/mp4");
  });
});
