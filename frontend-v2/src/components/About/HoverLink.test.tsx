import type { ComponentProps, ReactNode } from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "styled-components";

import { lightTheme } from "@/styles/theme";

import { HoverLink } from "./HoverLink";

const coords = { x: 100, y: 50 };

function renderHoverLink(
  props: Omit<ComponentProps<typeof HoverLink>, "coords" | "children"> & {
    coords?: { x: number; y: number };
    children?: ReactNode;
  },
) {
  return render(
    <ThemeProvider theme={lightTheme}>
      <HoverLink coords={props.coords ?? coords} sectionID={props.sectionID}>
        {props.children ?? <p>about copy</p>}
      </HoverLink>
    </ThemeProvider>,
  );
}

describe("HoverLink", () => {
  it("applies translateZ from required coords", () => {
    const { container } = renderHoverLink({ sectionID: "home" });
    const root = container.firstElementChild as HTMLElement;

    expect(root).toHaveStyle({ transform: "translateZ(5px)" });
  });

  it("shows a members link for sectionID members", () => {
    renderHoverLink({ sectionID: "members" });

    expect(screen.getByRole("link", { name: "members" })).toHaveAttribute(
      "href",
      "/members",
    );
  });

  it("shows projects and releases links for publishing", () => {
    renderHoverLink({ sectionID: "publishing" });

    expect(screen.getByRole("link", { name: "projects" })).toHaveAttribute(
      "href",
      "/projects",
    );
    expect(screen.getByRole("link", { name: "releases" })).toHaveAttribute(
      "href",
      "/releases",
    );
  });

  it("shows an external discord link for discord", () => {
    renderHoverLink({ sectionID: "discord" });

    const link = screen.getByRole("link", { name: "discord" });
    expect(link).toHaveAttribute("href", "https://discord.gg/SrbjHEk");
    expect(link).toHaveAttribute("target", "_blank");
  });

  it("renders required children", () => {
    renderHoverLink({
      sectionID: "home",
      children: <p>we seek to promote</p>,
    });

    expect(screen.getByText("we seek to promote")).toBeInTheDocument();
  });
});
