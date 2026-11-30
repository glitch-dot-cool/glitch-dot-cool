import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { AppThemeProvider } from "@/lib/AppThemeProvider";

import { Layout } from "./Layout";

vi.mock("next/navigation", () => ({
  usePathname: () => "/projects",
}));

function renderLayout(props: { page?: string; children?: React.ReactNode } = {}) {
  return render(
    <AppThemeProvider>
      <Layout page={props.page}>{props.children ?? <p>zorg content</p>}</Layout>
    </AppThemeProvider>,
  );
}

describe("Layout", () => {
  it("renders children inside main", () => {
    renderLayout({ children: <p>borg page body</p> });

    expect(screen.getByText("borg page body")).toBeInTheDocument();
    expect(screen.getByRole("main")).toContainElement(
      screen.getByText("borg page body"),
    );
  });

  it("renders header nav and footer", () => {
    renderLayout();

    const header = screen.getByRole("banner");
    expect(header).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
    expect(
      header.querySelector('a[href="/projects"]'),
    ).toHaveTextContent("projects");
  });

  it("uses home max-width when page is home", () => {
    const { container } = renderLayout({ page: "home" });
    const background = container.firstElementChild as HTMLElement;
    const wrapper = background.firstElementChild as HTMLElement;

    expect(wrapper).toHaveStyle({
      maxWidth: "calc(2160px - (20vw))",
    });
  });

  it("uses default max-width when page is omitted", () => {
    const { container } = renderLayout();
    const background = container.firstElementChild as HTMLElement;
    const wrapper = background.firstElementChild as HTMLElement;

    expect(wrapper).toHaveStyle({
      maxWidth: "calc(2160px - (50vw))",
    });
  });

  it("opens the drawer when the hamburger is clicked", async () => {
    const user = userEvent.setup();
    const { container } = renderLayout();

    const controlsEl = container.querySelector(
      "header > div:last-child",
    ) as HTMLElement;
    const hamburgerRoot = controlsEl.lastElementChild as HTMLElement;

    expect(hamburgerRoot).toHaveStyle({ position: "relative" });

    await user.click(hamburgerRoot);

    expect(hamburgerRoot).toHaveStyle({ position: "fixed", right: "20px" });
  });

  it("closes the drawer when the backdrop is clicked", async () => {
    const user = userEvent.setup();
    const { container } = renderLayout();

    const controlsEl = container.querySelector(
      "header > div:last-child",
    ) as HTMLElement;
    const hamburgerRoot = controlsEl.lastElementChild as HTMLElement;

    await user.click(hamburgerRoot);
    expect(hamburgerRoot).toHaveStyle({ position: "fixed" });

    const backdrop = Array.from(container.querySelectorAll("div")).find(
      (el) => getComputedStyle(el).position === "fixed" && el !== hamburgerRoot,
    ) as HTMLElement;

    await user.click(backdrop);

    expect(hamburgerRoot).toHaveStyle({ position: "relative" });
  });
});
