import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";

import Audio from "./Audio";

describe("Audio", () => {
  it("renders an audio element with controls and no download", () => {
    const { container } = render(
      <Audio src="https://example.com/track.mp3" />,
    );
    const audio = container.querySelector("audio");

    expect(audio).toBeInTheDocument();
    expect(audio).toHaveAttribute("controls");
    expect(audio).toHaveAttribute("controlsList", "nodownload");
  });

  it("sets the source src and audio/mp3 type", () => {
    const src = "https://example.com/track.mp3";
    const { container } = render(<Audio src={src} />);
    const source = container.querySelector("source");

    expect(source).toBeInTheDocument();
    expect(source).toHaveAttribute("src", src);
    expect(source).toHaveAttribute("type", "audio/mp3");
  });
});
