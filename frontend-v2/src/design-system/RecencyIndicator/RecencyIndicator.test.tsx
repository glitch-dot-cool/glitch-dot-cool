import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ThemeProvider } from "styled-components";

import { lightTheme } from "@/styles/theme";

import { RecencyIndicator } from "./RecencyIndicator";

describe("RecencyIndicator", () => {
  it("shows the last-posted tooltip on hover", async () => {
    const user = userEvent.setup();
    const lastPosted = new Date("2020-01-02T00:00:00.000Z");
    const { container } = render(
      <ThemeProvider theme={lightTheme}>
        <RecencyIndicator recency="green" lastPosted={lastPosted} />
      </ThemeProvider>,
    );

    const icon = container.firstElementChild as HTMLElement;
    await user.hover(icon);

    expect(
      screen.getByText(`last posted on: ${lastPosted.toUTCString()}`),
    ).toBeVisible();
  });
});
