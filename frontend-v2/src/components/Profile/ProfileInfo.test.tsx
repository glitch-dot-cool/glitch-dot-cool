import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "styled-components";

import { lightTheme } from "@/styles/theme";

import { ProfileInfo } from "./ProfileInfo";
import type { ProfileLink } from "./ProfileLinks";

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
}));

const links: ProfileLink[] = [
  { id: 1, title: "Bandcamp", url: "https://bandcamp.com/artist" },
];

function renderInfo(
  props: Partial<Parameters<typeof ProfileInfo>[0]> & { name?: string } = {},
) {
  return render(
    <ThemeProvider theme={lightTheme}>
      <ProfileInfo
        name={props.name ?? "zorg"}
        links={props.links ?? links}
        avatar={props.avatar}
        email={props.email}
        location={props.location}
      />
    </ThemeProvider>,
  );
}

describe("ProfileInfo", () => {
  it("renders required name and links to slugified posts path", () => {
    renderInfo({ name: "zorg" });

    expect(screen.getByRole("heading", { name: "zorg" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "" })).toHaveAttribute(
      "href",
      "/zorg/posts",
    );
  });

  it("renders avatar image when provided", () => {
    const { container } = renderInfo({
      avatar: { src: "https://example.com/zorg.jpg", alt: "zorg" },
    });

    expect(container.querySelector("img")).toHaveAttribute(
      "src",
      "https://example.com/zorg.jpg",
    );
  });

  it("renders contact fields and external links", () => {
    renderInfo({
      location: "Null Island",
      email: "zorg@example.com",
      links,
    });

    expect(screen.getByText("Null Island")).toBeInTheDocument();
    expect(screen.getByText("zorg@example.com")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /bandcamp/i })).toHaveAttribute(
      "href",
      "https://bandcamp.com/artist",
    );
  });
});
