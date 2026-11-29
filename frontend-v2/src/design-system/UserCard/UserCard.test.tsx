import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "styled-components";

import { lightTheme } from "@/styles/theme";

import { UserCard } from "./UserCard";

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
}));

const user = {
  author_name: "Alex",
  avatar: [
    {
      localFile: {
        childImageSharp: {
          fluid: { src: "https://example.com/alex.jpg" },
        },
      },
    },
  ],
};

describe("UserCard", () => {
  it("links to the slugified author profile", () => {
    render(
      <ThemeProvider theme={lightTheme}>
        <UserCard user={user} size="small" />
      </ThemeProvider>,
    );

    expect(screen.getByRole("link", { name: /Alex/i })).toHaveAttribute(
      "href",
      "/alex",
    );
  });

  it("renders a micro card with tooltip name", () => {
    render(
      <ThemeProvider theme={lightTheme}>
        <UserCard user={user} size="micro" index={0} />
      </ThemeProvider>,
    );

    expect(screen.getByText("Alex")).toBeInTheDocument();
    expect(screen.getByRole("link")).toHaveAttribute("href", "/alex");
  });
});
