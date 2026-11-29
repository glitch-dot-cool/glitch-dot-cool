import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ThemeProvider } from "styled-components";

import { lightTheme } from "@/styles/theme";

import { Filter } from "./Filter";

vi.mock("next/navigation", () => ({
  usePathname: () => "/posts",
}));

function renderFilter(
  props: Partial<{ setFilterTerm: (term: string) => void; path: string }> = {},
) {
  const setFilterTerm = props.setFilterTerm ?? vi.fn();
  const path = props.path ?? "/tags";

  return {
    setFilterTerm,
    ...render(
      <ThemeProvider theme={lightTheme}>
        <Filter setFilterTerm={setFilterTerm} path={path} />
      </ThemeProvider>,
    ),
  };
}

describe("Filter", () => {
  it("calls setFilterTerm when the input changes", async () => {
    const user = userEvent.setup();
    const { setFilterTerm } = renderFilter();

    await user.type(screen.getByLabelText(/filter/i), "glitch");

    expect(setFilterTerm).toHaveBeenCalledWith("g");
    expect(setFilterTerm).toHaveBeenLastCalledWith("glitch");
  });

  it("links to the required path with a view-all label", () => {
    renderFilter({ path: "/tags" });

    expect(
      screen.getByRole("link", { name: /view all tags/i }),
    ).toHaveAttribute("href", "/tags");
  });
});
