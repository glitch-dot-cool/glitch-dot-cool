import type { ReactElement } from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ThemeProvider } from "styled-components";

import { lightTheme } from "@/styles/theme";

import { Button } from "./Button";

function renderButton(ui: ReactElement) {
  return render(<ThemeProvider theme={lightTheme}>{ui}</ThemeProvider>);
}

describe("Button", () => {
  it("renders an internal Next.js link when to is provided", () => {
    renderButton(<Button to="/members">members</Button>);

    const link = screen.getByRole("link", { name: "members" });
    expect(link).toHaveAttribute("href", "/members");
  });

  it("renders an external anchor when href is provided", () => {
    renderButton(<Button href="https://discord.gg/SrbjHEk">discord</Button>);

    const link = screen.getByRole("link", { name: "discord" });
    expect(link).toHaveAttribute("href", "https://discord.gg/SrbjHEk");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noreferrer noopener");
  });

  it("renders a button and calls onClick when neither to nor href is set", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    renderButton(<Button onClick={onClick}>click me</Button>);

    await user.click(screen.getByRole("button", { name: "click me" }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
