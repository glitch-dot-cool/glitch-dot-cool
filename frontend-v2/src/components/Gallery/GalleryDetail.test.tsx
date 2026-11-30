import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ThemeProvider } from "styled-components";

import { lightTheme } from "@/styles/theme";

import { GalleryDetail } from "./GalleryDetail";

const push = vi.fn();

vi.mock("next/navigation", () => ({
  usePathname: () => "/zorg/gallery/neon-grid",
  useRouter: () => ({ push }),
}));

const defaultProps = {
  author: "zorg",
  title: "Neon Grid",
  description: "A grid of neon artifacts.",
  prev: { title: "Static Bloom" },
  next: { title: "Borg Signal" },
};

function renderDetail(props: Partial<typeof defaultProps> = {}) {
  return render(
    <ThemeProvider theme={lightTheme}>
      <GalleryDetail {...defaultProps} {...props} />
    </ThemeProvider>,
  );
}

describe("GalleryDetail", () => {
  it("renders required title and description", () => {
    renderDetail();

    expect(
      screen.getByRole("heading", { name: "Neon Grid" }),
    ).toBeInTheDocument();
    expect(screen.getByText("A grid of neon artifacts.")).toBeInTheDocument();
  });

  it("links prev, next, and back from author neighbors", () => {
    renderDetail({ author: "borg" });

    expect(screen.getByRole("link", { name: "prev" })).toHaveAttribute(
      "href",
      "/borg/gallery/static-bloom",
    );
    expect(screen.getByRole("link", { name: "next" })).toHaveAttribute(
      "href",
      "/borg/gallery/borg-signal",
    );
    expect(screen.getByRole("link", { name: "back" })).toHaveAttribute(
      "href",
      "/borg/gallery",
    );
  });

  it("navigates with arrow keys", async () => {
    const user = userEvent.setup();
    renderDetail({ author: "zorg" });

    await user.keyboard("{ArrowLeft}");
    expect(push).toHaveBeenCalledWith("/zorg/gallery/static-bloom");

    await user.keyboard("{ArrowRight}");
    expect(push).toHaveBeenCalledWith("/zorg/gallery/borg-signal");
  });
});
