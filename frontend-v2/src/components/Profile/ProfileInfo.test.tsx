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
        name={props.name ?? "Alex G"}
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
    renderInfo({ name: "Alex G" });

    expect(screen.getByRole("heading", { name: "Alex G" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "" })).toHaveAttribute(
      "href",
      "/alex-g/posts",
    );
  });

  it("renders avatar image when provided", () => {
    const { container } = renderInfo({
      avatar: { src: "https://example.com/alex.jpg" },
    });

    expect(container.querySelector("img")).toHaveAttribute(
      "src",
      "https://example.com/alex.jpg",
    );
  });

  it("renders contact fields and external links", () => {
    renderInfo({
      location: "Brooklyn, NY",
      email: "alex@example.com",
      links,
    });

    expect(screen.getByText("Brooklyn, NY")).toBeInTheDocument();
    expect(screen.getByText("alex@example.com")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /bandcamp/i })).toHaveAttribute(
      "href",
      "https://bandcamp.com/artist",
    );
  });
});
