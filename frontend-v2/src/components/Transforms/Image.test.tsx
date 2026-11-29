import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { Image } from "./Image";

describe("Image", () => {
  it("renders an img with required src and alt", () => {
    render(<Image src="https://example.com/photo.jpg" alt="example photo" />);

    const img = screen.getByRole("img", { name: "example photo" });
    expect(img).toHaveAttribute("src", "https://example.com/photo.jpg");
    expect(img).toHaveAttribute("alt", "example photo");
  });

  it("centers the image in a flex wrapper", () => {
    const { container } = render(
      <Image src="https://example.com/photo.jpg" alt="example photo" />,
    );
    const wrapper = container.firstElementChild as HTMLElement;

    expect(wrapper).toHaveStyle({
      display: "flex",
      justifyContent: "center",
    });
  });

  it("applies max-width and vertical margin on the img", () => {
    const { container } = render(
      <Image src="https://example.com/photo.jpg" alt="example photo" />,
    );
    const img = container.querySelector("img");

    expect(img).toBeInTheDocument();
    expect(img).toHaveStyle({
      maxWidth: "100%",
      margin: "3rem 0",
    });
  });
});
