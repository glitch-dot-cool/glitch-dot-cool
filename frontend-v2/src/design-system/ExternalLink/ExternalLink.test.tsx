import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "styled-components";

import { lightTheme } from "@/styles/theme";

import { ExternalLink } from "./ExternalLink";

describe("ExternalLink", () => {
  it("renders a required url as an external anchor", () => {
    render(
      <ThemeProvider theme={lightTheme}>
        <ExternalLink url="https://example.com">Example</ExternalLink>
      </ThemeProvider>,
    );

    const link = screen.getByRole("link", { name: "Example" });
    expect(link).toHaveAttribute("href", "https://example.com");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });
});
