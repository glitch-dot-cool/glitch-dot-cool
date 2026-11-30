import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { AppThemeProvider } from "@/lib/AppThemeProvider";

import { Header } from "./Header";

vi.mock("next/navigation", () => ({
  usePathname: () => "/projects",
}));

function renderHeader(
  props: {
    toggleDrawer?: () => void;
    visible?: boolean;
    page?: string;
  } = {},
) {
  return render(
    <AppThemeProvider>
      <Header
        toggleDrawer={props.toggleDrawer ?? vi.fn()}
        visible={props.visible ?? false}
        page={props.page}
      />
    </AppThemeProvider>,
  );
}

describe("Header", () => {
  it("renders Nav destinations and theme toggle", () => {
    const { container } = renderHeader();

    expect(screen.getByRole("link", { name: "projects" })).toHaveAttribute(
      "href",
      "/projects",
    );
    expect(container.querySelector('[data-icon="moon"]')).toBeInTheDocument();
  });

  it("forwards required drawer props to Hamburger", async () => {
    const user = userEvent.setup();
    const toggleDrawer = vi.fn();
    const { container } = renderHeader({
      toggleDrawer,
      visible: false,
    });

    const controlsEl = container.querySelector("header > div:last-child") as HTMLElement;
    const hamburgerRoot = controlsEl.lastElementChild as HTMLElement;

    expect(hamburgerRoot).toHaveStyle({ position: "relative" });

    await user.click(hamburgerRoot);
    expect(toggleDrawer).toHaveBeenCalledTimes(1);
  });

  it("fixes Hamburger when the drawer is visible", () => {
    const { container } = renderHeader({ visible: true });
    const controlsEl = container.querySelector("header > div:last-child") as HTMLElement;
    const hamburgerRoot = controlsEl.lastElementChild as HTMLElement;

    expect(hamburgerRoot).toHaveStyle({ position: "fixed", right: "20px" });
  });

  it("applies home max-width when page is home", () => {
    const { container } = renderHeader({ page: "home" });
    const header = container.querySelector("header") as HTMLElement;

    expect(header).toHaveStyle({
      maxWidth: "calc(2160px - (50vw + 12rem))",
    });
  });
});
