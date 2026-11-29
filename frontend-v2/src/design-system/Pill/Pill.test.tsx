import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "styled-components";

import { lightTheme } from "@/styles/theme";

import { Pill } from "./Pill";

describe("Pill", () => {
  it("renders the required type label", () => {
    render(
      <ThemeProvider theme={lightTheme}>
        <Pill type="blog" />
      </ThemeProvider>,
    );

    expect(screen.getByText("blog")).toBeInTheDocument();
  });

  it.each(["project", "blog", "release"] as const)(
    "accepts type %s",
    (type) => {
      render(
        <ThemeProvider theme={lightTheme}>
          <Pill type={type} />
        </ThemeProvider>,
      );

      expect(screen.getByText(type)).toBeInTheDocument();
    },
  );
});
