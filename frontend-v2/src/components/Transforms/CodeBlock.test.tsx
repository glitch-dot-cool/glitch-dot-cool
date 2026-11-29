import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "styled-components";

import { darkTheme, lightTheme } from "@/styles/theme";

import { CodeBlock } from "./CodeBlock";

describe("CodeBlock", () => {
  it("renders highlighted code with line numbers under the light theme", () => {
    const { container } = render(
      <ThemeProvider theme={lightTheme}>
        <CodeBlock language="javascript" value={"const x = 1;\nconst y = 2;"} />
      </ThemeProvider>,
    );

    const code = container.querySelector("code.language-javascript");
    expect(code).toBeInTheDocument();
    expect(code).toHaveTextContent("const x = 1;");
    expect(code).toHaveTextContent("const y = 2;");
    expect(
      container.querySelectorAll(".react-syntax-highlighter-line-number"),
    ).toHaveLength(2);
  });

  it("renders under the dark theme without requiring language", () => {
    render(
      <ThemeProvider theme={darkTheme}>
        <CodeBlock value="hello world" />
      </ThemeProvider>,
    );

    expect(screen.getByText("hello world")).toBeInTheDocument();
  });
});
