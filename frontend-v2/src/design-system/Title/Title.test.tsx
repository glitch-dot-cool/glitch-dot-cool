import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import styled from "styled-components";

import { Title } from "./Title";

describe("Title", () => {
  it("renders required children as an h1", () => {
    render(<Title>members</Title>);

    expect(
      screen.getByRole("heading", { level: 1, name: "members" }),
    ).toBeInTheDocument();
  });

  it("forwards className for styled(Title) consumers", () => {
    const ProjectsTitle = styled(Title)`
      letter-spacing: 2px;
    `;
    render(<ProjectsTitle>projects</ProjectsTitle>);

    const heading = screen.getByRole("heading", {
      level: 1,
      name: "projects",
    });
    expect(heading.className.length).toBeGreaterThan(0);
  });
});
