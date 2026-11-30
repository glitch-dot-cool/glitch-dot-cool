import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "styled-components";

import { lightTheme } from "@/styles/theme";

import { ProfileContact } from "./ProfileContact";

function renderContact(props: {
  location?: string;
  email?: string;
} = {}) {
  return render(
    <ThemeProvider theme={lightTheme}>
      <ProfileContact {...props} />
    </ThemeProvider>,
  );
}

describe("ProfileContact", () => {
  it("renders location and email when provided", () => {
    renderContact({ location: "Brooklyn, NY", email: "alex@example.com" });

    expect(screen.getByText("Brooklyn, NY")).toBeInTheDocument();
    expect(screen.getByText("alex@example.com")).toBeInTheDocument();
  });

  it("renders Font Awesome icons only when values are present", () => {
    const { container, rerender } = renderContact({
      location: "Berlin",
      email: "hi@glitch.cool",
    });

    expect(container.querySelectorAll("svg")).toHaveLength(2);

    rerender(
      <ThemeProvider theme={lightTheme}>
        <ProfileContact />
      </ThemeProvider>,
    );

    expect(container.querySelectorAll("svg")).toHaveLength(0);
  });

  it("omits missing fields without requiring props", () => {
    renderContact({ location: "Tokyo" });

    expect(screen.getByText("Tokyo")).toBeInTheDocument();
    expect(screen.queryByText(/@/)).not.toBeInTheDocument();
  });
});
