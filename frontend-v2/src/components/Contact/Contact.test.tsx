import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "styled-components";

import { lightTheme } from "@/styles/theme";

import { Contact } from "./Contact";

vi.mock("next/navigation", () => ({
  usePathname: () => "/contact",
}));

describe("Contact", () => {
  it("renders the Formspree contact form fields", () => {
    const { container } = render(
      <ThemeProvider theme={lightTheme}>
        <Contact />
      </ThemeProvider>,
    );

    const form = container.querySelector("form");
    expect(form).toHaveAttribute(
      "action",
      "https://formspree.io/f/mdoplzwq",
    );
    expect(form).toHaveAttribute("method", "POST");
    expect(screen.getByLabelText("name")).toBeRequired();
    expect(screen.getByLabelText("email")).toBeRequired();
    expect(screen.getByLabelText("message")).toBeRequired();
    expect(
      screen.getByRole("button", { name: "Send Message" }),
    ).toBeInTheDocument();
  });

  it("renders the hard-coded Birmingham address", () => {
    render(
      <ThemeProvider theme={lightTheme}>
        <Contact />
      </ThemeProvider>,
    );

    expect(screen.getByText("glitch.cool")).toBeInTheDocument();
    expect(screen.getByText(/12 Dudley Street/)).toBeInTheDocument();
    expect(screen.getByText("Birmingham")).toBeInTheDocument();
    expect(screen.getByText("B54EA")).toBeInTheDocument();
    expect(screen.getByText("United Kingdom")).toBeInTheDocument();
  });
});
