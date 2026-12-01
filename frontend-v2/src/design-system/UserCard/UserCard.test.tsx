import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "styled-components";

import { lightTheme } from "@/styles/theme";

import { UserCard } from "./UserCard";

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
}));

const user = {
  author_name: "zorg",
  avatar: {
    src: "https://example.com/zorg.jpg",
    alt: "zorg",
  },
};

describe("UserCard", () => {
  it("links to the slugified author profile", () => {
    render(
      <ThemeProvider theme={lightTheme}>
        <UserCard user={user} size="small" />
      </ThemeProvider>,
    );

    expect(screen.getByRole("link", { name: /zorg/i })).toHaveAttribute(
      "href",
      "/zorg",
    );
  });

  it("renders a micro card with tooltip name", () => {
    render(
      <ThemeProvider theme={lightTheme}>
        <UserCard user={user} size="micro" index={0} />
      </ThemeProvider>,
    );

    expect(screen.getByText("zorg")).toBeInTheDocument();
    expect(screen.getByRole("link")).toHaveAttribute("href", "/zorg");
  });
});
