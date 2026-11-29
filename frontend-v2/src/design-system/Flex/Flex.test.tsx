import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { Flex } from "./Flex";

describe("Flex", () => {
  it("renders children in a flex container", () => {
    const { container } = render(
      <Flex>
        <span>one</span>
        <span>two</span>
      </Flex>,
    );

    expect(container.firstElementChild).toHaveStyle({ display: "flex" });
    expect(screen.getByText("one")).toBeInTheDocument();
    expect(screen.getByText("two")).toBeInTheDocument();
  });
});
