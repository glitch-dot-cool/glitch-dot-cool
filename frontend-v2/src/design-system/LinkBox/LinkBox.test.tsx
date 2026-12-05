import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "styled-components";

import { Link } from "@/design-system/Link/Link";
import { lightTheme } from "@/styles/theme";

import { LinkBox, LinkOverlay } from "./LinkBox";

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
}));

function renderBox() {
  return render(
    <ThemeProvider theme={lightTheme}>
      <LinkBox>
        <LinkOverlay to="/posts/hello" label="Hello" />
        <h2>Hello</h2>
        <Link to="/zorg">zorg</Link>
      </LinkBox>
    </ThemeProvider>,
  );
}

describe("LinkBox", () => {
  it("links the box through an overlay named by its label", () => {
    renderBox();

    const overlay = screen.getByRole("link", { name: "Hello" });
    expect(overlay).toHaveAttribute("href", "/posts/hello");
    expect(overlay).toBeEmptyDOMElement();
  });

  it("keeps links inside the box out of the overlay link", () => {
    const { container } = renderBox();

    expect(screen.getByRole("link", { name: "zorg" })).toHaveAttribute(
      "href",
      "/zorg",
    );
    expect(container.querySelector("a a")).not.toBeInTheDocument();
  });

  it("lets clicks fall through the content to the overlay, except on links", () => {
    renderBox();

    const overlay = screen.getByRole("link", { name: "Hello" });
    const box = overlay.parentElement!;
    expect(getComputedStyle(box).pointerEvents).toBe("none");
    expect(getComputedStyle(overlay).pointerEvents).toBe("auto");
    expect(
      getComputedStyle(screen.getByRole("link", { name: "zorg" })).pointerEvents,
    ).toBe("auto");
  });
});
