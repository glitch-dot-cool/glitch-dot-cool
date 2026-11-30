import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ThemeProvider } from "styled-components";

import { lightTheme } from "@/styles/theme";

import { TransportChevron } from "./TransportChevron";

describe("TransportChevron", () => {
  it("renders a PREV chevron and invokes onClick", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();

    render(
      <ThemeProvider theme={lightTheme}>
        <TransportChevron type="PREV" onClick={onClick} />
      </ThemeProvider>,
    );

    const icon = screen.getByRole("img", { hidden: true });
    expect(icon).toHaveAttribute("data-icon", "chevron-left");

    await user.click(icon);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("renders a NEXT chevron and invokes onClick", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();

    render(
      <ThemeProvider theme={lightTheme}>
        <TransportChevron type="NEXT" onClick={onClick} />
      </ThemeProvider>,
    );

    const icon = screen.getByRole("img", { hidden: true });
    expect(icon).toHaveAttribute("data-icon", "chevron-right");

    await user.click(icon);
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
