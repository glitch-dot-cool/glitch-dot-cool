import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, render, screen } from "@testing-library/react";
import { ThemeProvider } from "styled-components";

import { lightTheme } from "@/styles/theme";

import { About, type AboutImage, type AboutProps } from "./About";

const images: AboutProps["images"] = [
  {
    fluid: {
      src: "https://example.com/zorg-about-1.jpg",
      srcSet: "https://example.com/zorg-about-1.jpg 1x",
    },
  },
  {
    fluid: {
      src: "https://example.com/borg-about-2.jpg",
      srcSet: "https://example.com/borg-about-2.jpg 1x",
    },
  },
  {
    fluid: {
      src: "https://example.com/zorg-about-3.jpg",
      srcSet: "https://example.com/zorg-about-3.jpg 1x",
    },
  },
  {
    fluid: {
      src: "https://example.com/borg-about-4.jpg",
      srcSet: "https://example.com/borg-about-4.jpg 1x",
    },
  },
];

function renderAbout(props: { images?: AboutProps["images"] } = {}) {
  return render(
    <ThemeProvider theme={lightTheme}>
      <About images={props.images ?? images} />
    </ThemeProvider>,
  );
}

describe("About", () => {
  beforeEach(() => {
    vi.stubGlobal("innerWidth", 1000);
    vi.stubGlobal("innerHeight", 1000);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("renders the four about copy blocks", () => {
    renderAbout();

    expect(screen.getByText(/glitch\[dot\]cool/)).toBeInTheDocument();
    expect(
      screen.getByText(/collectively operated publishing platform/),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/intersection of technology and the arts/),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/large discord server with an active community/),
    ).toBeInTheDocument();
  });

  it("renders the required four fluid images as img elements", () => {
    const { container } = renderAbout();

    const imgs = container.querySelectorAll("img");
    expect(imgs).toHaveLength(4);
    expect(imgs[0]).toHaveAttribute(
      "src",
      "https://example.com/zorg-about-1.jpg",
    );
    expect(imgs[1]).toHaveAttribute(
      "src",
      "https://example.com/borg-about-2.jpg",
    );
    expect(imgs[2]).toHaveAttribute(
      "src",
      "https://example.com/zorg-about-3.jpg",
    );
    expect(imgs[3]).toHaveAttribute(
      "src",
      "https://example.com/borg-about-4.jpg",
    );
  });

  it("seeds the wrapper 3d transform from the about-nav screen ratio", () => {
    const { container } = renderAbout();
    const wrapper = container.firstElementChild as HTMLElement;

    // 1000 * 0.547 = 547, 1000 * 0.074 = 74
    // rotate = 547 * -0.01 + 74 * -0.01 = -6.21
    expect(wrapper).toHaveStyle({
      transform: "rotate3d(547, 74, 1, -6.21deg)",
    });
  });

  it("exposes hover section links for members, publishing, home, and discord", () => {
    renderAbout();

    expect(screen.getByRole("link", { name: "members" })).toHaveAttribute(
      "href",
      "/members",
    );
    expect(screen.getByRole("link", { name: "projects" })).toHaveAttribute(
      "href",
      "/projects",
    );
    expect(screen.getByRole("link", { name: "releases" })).toHaveAttribute(
      "href",
      "/releases",
    );
    expect(screen.getByRole("link", { name: "home" })).toHaveAttribute(
      "href",
      "/",
    );
    expect(screen.getByRole("link", { name: "discord" })).toHaveAttribute(
      "href",
      "https://discord.gg/SrbjHEk",
    );
  });

  it("updates the wrapper transform on throttled mousemove", () => {
    vi.useFakeTimers();
    const { container } = renderAbout();
    const wrapper = container.firstElementChild as HTMLElement;

    act(() => {
      window.dispatchEvent(
        new MouseEvent("mousemove", { clientX: 200, clientY: 100 }),
      );
    });

    expect(wrapper).toHaveStyle({
      transform: "rotate3d(200, 100, 1, -3deg)",
    });

    vi.useRealTimers();
  });

  it("requires fluid.src on each of the four images", () => {
    const requiredImages: readonly [
      AboutImage,
      AboutImage,
      AboutImage,
      AboutImage,
    ] = images;

    expect(requiredImages).toHaveLength(4);
    for (const image of requiredImages) {
      expect(image.fluid.src).toBeTruthy();
    }
  });
});
