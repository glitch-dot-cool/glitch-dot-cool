import { describe, expect, it, vi, afterEach } from "vitest";
import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ThemeProvider } from "styled-components";

import { lightTheme } from "@/styles/theme";

import { Carousel } from "./Carousel";

function renderCarousel() {
  return render(
    <ThemeProvider theme={lightTheme}>
      <Carousel>
        <div>Slide A</div>
        <div>Slide B</div>
        <div>Slide C</div>
      </Carousel>
    </ThemeProvider>,
  );
}

function getIndicatorCircles(container: HTMLElement) {
  const row = Array.from(container.querySelectorAll("div")).find(
    (el) =>
      el.children.length === 3 &&
      Array.from(el.children).every(
        (child) => child.tagName === "DIV" && child.childElementCount === 0,
      ),
  );
  expect(row).toBeTruthy();
  return Array.from(row!.children) as HTMLElement[];
}

function activeIndex(circles: HTMLElement[]) {
  const classes = circles.map((el) => el.className);
  // Active circle gets a different generated class than the inactive ones.
  const counts = new Map<string, number>();
  for (const c of classes) {
    counts.set(c, (counts.get(c) ?? 0) + 1);
  }
  return classes.findIndex((c) => counts.get(c) === 1);
}

afterEach(() => {
  vi.useRealTimers();
});

describe("Carousel", () => {
  it("renders children, transport chevrons, and one indicator per slide", () => {
    const { container } = renderCarousel();

    expect(screen.getByText("Slide A")).toBeInTheDocument();
    expect(screen.getByText("Slide B")).toBeInTheDocument();
    expect(screen.getByText("Slide C")).toBeInTheDocument();

    const icons = screen.getAllByRole("img", { hidden: true });
    expect(
      icons.some((el) => el.getAttribute("data-icon") === "chevron-left"),
    ).toBe(true);
    expect(
      icons.some((el) => el.getAttribute("data-icon") === "chevron-right"),
    ).toBe(true);

    expect(getIndicatorCircles(container)).toHaveLength(3);
    expect(activeIndex(getIndicatorCircles(container))).toBe(0);
  });

  it("advances to the next slide when NEXT is clicked", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    const user = userEvent.setup({
      advanceTimers: vi.advanceTimersByTime,
    });
    const { container } = renderCarousel();

    const nextIcon = screen
      .getAllByRole("img", { hidden: true })
      .find((el) => el.getAttribute("data-icon") === "chevron-right");
    expect(nextIcon).toBeTruthy();

    await user.click(nextIcon!);
    await act(async () => {
      vi.advanceTimersByTime(50);
    });

    expect(activeIndex(getIndicatorCircles(container))).toBe(1);
  });

  it("wraps to the last slide when PREV is clicked from the start", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    const user = userEvent.setup({
      advanceTimers: vi.advanceTimersByTime,
    });
    const { container } = renderCarousel();

    const prevIcon = screen
      .getAllByRole("img", { hidden: true })
      .find((el) => el.getAttribute("data-icon") === "chevron-left");
    expect(prevIcon).toBeTruthy();

    await user.click(prevIcon!);
    await act(async () => {
      vi.advanceTimersByTime(50);
    });

    expect(activeIndex(getIndicatorCircles(container))).toBe(2);
  });
});
