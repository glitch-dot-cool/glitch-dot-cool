import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "styled-components";

import { lightTheme } from "@/styles/theme";

import { Drawer } from "./Drawer";

vi.mock("next/navigation", () => ({
  usePathname: () => "/projects",
}));

function renderDrawer(visible: boolean) {
  return render(
    <ThemeProvider theme={lightTheme}>
      <Drawer visible={visible} />
    </ThemeProvider>,
  );
}

describe("Drawer", () => {
  it("renders required nav destinations when open", () => {
    const { container } = renderDrawer(true);
    const root = container.firstElementChild as HTMLElement;

    expect(root).toHaveStyle({ transform: "translateX(0)" });
    expect(screen.getByRole("link", { name: "home" })).toHaveAttribute(
      "href",
      "/",
    );
    expect(screen.getByRole("link", { name: "about" })).toHaveAttribute(
      "href",
      "/about",
    );
    expect(screen.getByRole("link", { name: "projects" })).toHaveAttribute(
      "href",
      "/projects",
    );
    expect(screen.getByRole("link", { name: "releases" })).toHaveAttribute(
      "href",
      "/releases",
    );
    expect(screen.getByRole("link", { name: "members" })).toHaveAttribute(
      "href",
      "/members",
    );
    expect(screen.getByRole("link", { name: "contact" })).toHaveAttribute(
      "href",
      "/contact",
    );
  });

  it("slides off-screen when visible is false", () => {
    const { container } = renderDrawer(false);
    const root = container.firstElementChild as HTMLElement;

    expect(root).toHaveStyle({ transform: "translateX(110%)" });
  });

  it("applies activeStyle on the current path", () => {
    renderDrawer(true);

    expect(screen.getByRole("link", { name: "projects" })).toHaveStyle({
      textDecoration: "line-through",
    });
  });

  it("renders social LinkIcons", () => {
    renderDrawer(true);

    expect(
      screen.getByRole("link", {
        name: (_, element) =>
          element.getAttribute("href") ===
          "https://glitchdotcool.bandcamp.com/",
      }),
    ).toBeInTheDocument();
  });
});
