import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { ThemeProvider } from "styled-components";

import { lightTheme } from "@/styles/theme";

import { Avatar } from "./Avatar";

describe("Avatar", () => {
  it("renders an img when image src is present", () => {
    const { container } = render(
      <ThemeProvider theme={lightTheme}>
        <Avatar
          image={{ src: "https://example.com/a.jpg", alt: "zorg" }}
          size="small"
        />
      </ThemeProvider>,
    );

    const img = container.querySelector("img");
    expect(img).toHaveAttribute("src", "https://example.com/a.jpg");
    expect(img).toHaveAttribute("alt", "zorg");
  });

  it("renders a placeholder when image is missing", () => {
    const { container } = render(
      <ThemeProvider theme={lightTheme}>
        <Avatar size="large" />
      </ThemeProvider>,
    );

    expect(container.querySelector("img")).not.toBeInTheDocument();
    expect(container.firstElementChild).toBeInTheDocument();
  });
});
