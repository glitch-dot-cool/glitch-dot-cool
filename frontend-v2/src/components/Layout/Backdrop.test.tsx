import { describe, expect, it, vi } from "vitest";
import { render } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import Backdrop from "./Backdrop";

describe("Backdrop", () => {
  it("renders a fixed overlay", () => {
    const { container } = render(
      <Backdrop visible={false} closeDrawer={vi.fn()} />,
    );
    const backdrop = container.firstElementChild;

    expect(backdrop).toBeInTheDocument();
    expect(backdrop).toHaveStyle({ position: "fixed" });
  });

  it("is invisible and non-interactive when visible is false", () => {
    const { container } = render(
      <Backdrop visible={false} closeDrawer={vi.fn()} />,
    );
    const backdrop = container.firstElementChild as HTMLElement;

    expect(backdrop).toHaveStyle({ opacity: "0", pointerEvents: "none" });
  });

  it("is visible and interactive when visible is true", () => {
    const { container } = render(
      <Backdrop visible closeDrawer={vi.fn()} />,
    );
    const backdrop = container.firstElementChild as HTMLElement;

    expect(backdrop).toHaveStyle({ opacity: "0.7", pointerEvents: "all" });
  });

  it("calls closeDrawer when clicked", async () => {
    const user = userEvent.setup();
    const closeDrawer = vi.fn();

    const { container } = render(
      <Backdrop visible closeDrawer={closeDrawer} />,
    );
    const backdrop = container.firstElementChild as HTMLElement;

    await user.click(backdrop);

    expect(closeDrawer).toHaveBeenCalledTimes(1);
  });
});
