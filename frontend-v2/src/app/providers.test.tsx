import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";

import { AppProviders } from "./providers";

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
  useServerInsertedHTML: (cb: () => unknown) => {
    cb();
  },
}));

describe("AppProviders", () => {
  it("wraps children in the Layout shell (header, main, footer)", () => {
    render(
      <AppProviders>
        <p>shell child</p>
      </AppProviders>,
    );

    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("main")).toContainElement(
      screen.getByText("shell child"),
    );
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  });

  it("forwards page=home to Layout for wider max-width", () => {
    const { container } = render(
      <AppProviders page="home">
        <span>home</span>
      </AppProviders>,
    );

    const background = container.firstElementChild as HTMLElement;
    const wrapper = background.firstElementChild as HTMLElement;
    expect(wrapper).toHaveStyle({
      maxWidth: "calc(2160px - (20vw))",
    });
  });
});
