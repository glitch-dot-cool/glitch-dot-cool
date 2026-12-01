import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "styled-components";

import { getAuthorBySlug } from "@/lib/cms";
import { lightTheme } from "@/styles/theme";

import { ProfileView } from "./ProfileView";

vi.mock("next/navigation", () => ({
  usePathname: () => "/zorg/posts",
  useRouter: () => ({ push: vi.fn() }),
}));

describe("ProfileView", () => {
  it("renders fixture author profile with posts tab content", async () => {
    const author = await getAuthorBySlug("zorg", {});
    expect(author).not.toBeNull();

    render(
      <ThemeProvider theme={lightTheme}>
        <ProfileView author={author!} path="/zorg/posts" />
      </ThemeProvider>,
    );

    expect(screen.getByRole("heading", { name: "zorg" })).toBeInTheDocument();
    expect(screen.getByText("Noise Floor Notes")).toBeInTheDocument();
  });
});
