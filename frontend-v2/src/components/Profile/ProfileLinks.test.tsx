import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "styled-components";

import { lightTheme } from "@/styles/theme";

import { ProfileLinks, type ProfileLink } from "./ProfileLinks";

const links: ProfileLink[] = [
  { id: 1, title: "Bandcamp", url: "https://bandcamp.com/artist" },
  { id: 2, title: "SoundCloud", url: "https://soundcloud.com/artist" },
];

function renderLinks(items: ProfileLink[] = links) {
  return render(
    <ThemeProvider theme={lightTheme}>
      <ProfileLinks links={items} />
    </ThemeProvider>,
  );
}

describe("ProfileLinks", () => {
  it("renders required links as external anchors with lowercased titles", () => {
    renderLinks();

    const bandcamp = screen.getByRole("link", { name: /bandcamp/i });
    expect(bandcamp).toHaveAttribute("href", "https://bandcamp.com/artist");
    expect(bandcamp).toHaveAttribute("target", "_blank");
    expect(bandcamp).toHaveAttribute("rel", "noopener noreferrer");
    expect(bandcamp).toHaveTextContent("bandcamp");

    expect(
      screen.getByRole("link", { name: /soundcloud/i }),
    ).toHaveAttribute("href", "https://soundcloud.com/artist");
  });

  it("renders nothing when links is an empty array", () => {
    const { container } = renderLinks([]);

    expect(screen.queryByRole("link")).not.toBeInTheDocument();
    expect(container.querySelectorAll("a")).toHaveLength(0);
  });
});
