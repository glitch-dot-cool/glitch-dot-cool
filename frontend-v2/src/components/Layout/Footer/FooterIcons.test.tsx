import type { ReactElement } from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "styled-components";

import { lightTheme } from "@/styles/theme";

import { FooterLinks, LinkIcons } from "./FooterIcons";

const socialHrefs = [
  "https://glitchdotcool.bandcamp.com/",
  "https://soundcloud.com/glitch-dot-cool",
  "https://www.facebook.com/glitchdotcool/",
  "https://www.instagram.com/glitch.cool/",
  "https://discord.gg/SrbjHEk",
  "https://www.patreon.com/cw/glitchdotcool",
];

function renderWithTheme(ui: ReactElement) {
  return render(<ThemeProvider theme={lightTheme}>{ui}</ThemeProvider>);
}

describe("LinkIcons", () => {
  it("renders six social links with external targets", () => {
    renderWithTheme(<LinkIcons />);

    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(6);
    expect(links.map((link) => link.getAttribute("href"))).toEqual(socialHrefs);
    for (const link of links) {
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
    }
  });

  it("forwards an optional className onto the icons container", () => {
    const { container } = renderWithTheme(
      <LinkIcons className="drawer-icons" />,
    );

    expect(container.firstElementChild).toHaveClass("drawer-icons");
  });
});

describe("FooterLinks", () => {
  it("renders the same social links for the footer", () => {
    renderWithTheme(<FooterLinks />);

    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(6);
    expect(links.map((link) => link.getAttribute("href"))).toEqual(socialHrefs);
  });
});
