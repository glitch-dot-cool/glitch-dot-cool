import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "styled-components";

import { lightTheme } from "@/styles/theme";

import { Form, FormInput, FormTextArea } from "./Form";

function renderForm() {
  return render(
    <ThemeProvider theme={lightTheme}>
      <Form
        title="contact"
        action="https://formspree.io/f/mdoplzwq"
        method="POST"
        submitText="Send Message"
      >
        <>
          <label htmlFor="name">name</label>
          <FormInput id="name" type="text" name="name" required />
        </>
        <>
          <label htmlFor="body">message</label>
          <FormTextArea id="body" name="body" rows={6} required />
        </>
      </Form>
    </ThemeProvider>,
  );
}

describe("Form", () => {
  it("renders title, fields, and submit control with required form attrs", () => {
    const { container } = renderForm();
    const form = container.querySelector("form");

    expect(form).toHaveAttribute("action", "https://formspree.io/f/mdoplzwq");
    expect(form).toHaveAttribute("method", "POST");
    expect(
      screen.getByRole("heading", { level: 1, name: "contact" }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText("name")).toBeInTheDocument();
    expect(screen.getByLabelText("message")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Send Message" }),
    ).toBeInTheDocument();
  });

  it("omits the title heading when title is not provided", () => {
    render(
      <ThemeProvider theme={lightTheme}>
        <Form
          action="https://example.com"
          method="POST"
          submitText="Go"
        >
          <FormInput name="x" />
        </Form>
      </ThemeProvider>,
    );

    expect(screen.queryByRole("heading")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Go" })).toBeInTheDocument();
  });
});
