import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "styled-components";

import { POST_TYPE, POST_TYPE_VALUES } from "@/lib/postType";
import { lightTheme } from "@/styles/theme";

import { Pill } from "./Pill";

describe("Pill", () => {
  it("renders the required type label", () => {
    render(
      <ThemeProvider theme={lightTheme}>
        <Pill type={POST_TYPE.blog} />
      </ThemeProvider>,
    );

    expect(screen.getByText(POST_TYPE.blog)).toBeInTheDocument();
  });

  it.each(POST_TYPE_VALUES)("accepts type %s", (type) => {
    render(
      <ThemeProvider theme={lightTheme}>
        <Pill type={type} />
      </ThemeProvider>,
    );

    expect(screen.getByText(type)).toBeInTheDocument();
  });
});
