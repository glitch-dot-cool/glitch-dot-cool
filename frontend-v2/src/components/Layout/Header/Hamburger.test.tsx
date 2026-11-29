import { describe, expect, it, vi } from "vitest";
import { render } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ThemeProvider } from "styled-components";

import { lightTheme } from "@/styles/theme";

import { Hamburger } from "./Hamburger";

function renderHamburger(
  props: { toggleDrawer: () => void; visible: boolean },
) {
  return render(
    <ThemeProvider theme={lightTheme}>
      <Hamburger {...props} />
    </ThemeProvider>,
  );
}

describe("Hamburger", () => {
  it("renders a clickable container", () => {
    const { container } = renderHamburger({
      toggleDrawer: vi.fn(),
      visible: false,
    });
    const root = container.firstElementChild as HTMLElement;

    expect(root).toBeInTheDocument();
    expect(root).toHaveStyle({ cursor: "pointer", width: "3rem" });
  });

  it("uses relative positioning when closed", () => {
    const { container } = renderHamburger({
      toggleDrawer: vi.fn(),
      visible: false,
    });
    const root = container.firstElementChild as HTMLElement;

    expect(root).toHaveStyle({ position: "relative", right: "0" });
  });

  it("uses fixed positioning when open", () => {
    const { container } = renderHamburger({
      toggleDrawer: vi.fn(),
      visible: true,
    });
    const root = container.firstElementChild as HTMLElement;

    expect(root).toHaveStyle({ position: "fixed", right: "20px" });
  });

  it("calls toggleDrawer when clicked", async () => {
    const user = userEvent.setup();
    const toggleDrawer = vi.fn();
    const { container } = renderHamburger({ toggleDrawer, visible: false });
    const root = container.firstElementChild as HTMLElement;

    await user.click(root);

    expect(toggleDrawer).toHaveBeenCalledTimes(1);
  });
});
