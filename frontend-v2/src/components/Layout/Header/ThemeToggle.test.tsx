import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { AppThemeProvider } from "@/lib/AppThemeProvider";

import { ThemeToggle } from "./ThemeToggle";

function renderThemeToggle() {
  return render(
    <AppThemeProvider>
      <ThemeToggle />
    </AppThemeProvider>,
  );
}

describe("ThemeToggle", () => {
  it("shows the moon icon in light mode", () => {
    const { container } = renderThemeToggle();

    expect(container.querySelector('[data-icon="moon"]')).toBeInTheDocument();
    expect(
      container.querySelector('[data-icon="sun"]'),
    ).not.toBeInTheDocument();
  });

  it("toggles to the sun icon when clicked", async () => {
    const user = userEvent.setup();
    const { container } = renderThemeToggle();
    const toggle = container.firstElementChild as HTMLElement;

    await user.click(toggle);

    expect(container.querySelector('[data-icon="sun"]')).toBeInTheDocument();
    expect(
      container.querySelector('[data-icon="moon"]'),
    ).not.toBeInTheDocument();
  });

  it("toggles back to moon on a second click", async () => {
    const user = userEvent.setup();
    const { container } = renderThemeToggle();
    const toggle = container.firstElementChild as HTMLElement;

    await user.click(toggle);
    await user.click(toggle);

    expect(container.querySelector('[data-icon="moon"]')).toBeInTheDocument();
  });
});
