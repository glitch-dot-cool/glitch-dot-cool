import { describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { ThemeProvider } from "styled-components";

import type { ImageAsset } from "@/lib/cms";
import { lightTheme } from "@/styles/theme";

import { About, aboutTiltTransform, tiltFromPointer, type AboutProps } from "./About";

const images: AboutProps["images"] = [
  {
    src: "https://example.com/zorg-about-1.jpg",
    alt: "about 1",
  },
  {
    src: "https://example.com/borg-about-2.jpg",
    alt: "about 2",
  },
  {
    src: "https://example.com/zorg-about-3.jpg",
    alt: "about 3",
  },
  {
    src: "https://example.com/borg-about-4.jpg",
    alt: "about 4",
  },
];

function renderAbout(props: { images?: AboutProps["images"] } = {}) {
  return render(
    <ThemeProvider theme={lightTheme}>
      <About images={props.images ?? images} />
    </ThemeProvider>,
  );
}

function mockSectionRect(element: HTMLElement) {
  vi.spyOn(element, "getBoundingClientRect").mockReturnValue({
    left: 100,
    top: 100,
    width: 400,
    height: 200,
    right: 500,
    bottom: 300,
    x: 100,
    y: 100,
    toJSON() {
      return {};
    },
  });
}

describe("tiltFromPointer", () => {
  const rect = { left: 100, top: 100, width: 400, height: 200 };

  it("is centered at zero and reaches the corners", () => {
    expect(tiltFromPointer(300, 200, rect)).toEqual({ x: 0, y: 0 });
    expect(tiltFromPointer(100, 100, rect)).toEqual({ x: -1, y: -1 });
    expect(tiltFromPointer(500, 300, rect)).toEqual({ x: 1, y: 1 });
  });
});

describe("aboutTiltTransform", () => {
  it("is flat at rest and tips the hovered corner backward", () => {
    expect(aboutTiltTransform({ x: 0, y: 0 })).toBe(
      "perspective(900px) rotateX(0deg) rotateY(0deg)",
    );
    expect(aboutTiltTransform({ x: -1, y: -1 })).toBe(
      "perspective(900px) rotateX(14deg) rotateY(-14deg)",
    );
  });
});

describe("About", () => {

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

  it("renders the required four images as img elements", () => {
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
    expect(imgs[0]).toHaveAttribute("fetchpriority", "high");
    expect(imgs[1]).toHaveAttribute("fetchpriority", "high");
    expect(imgs[2]).not.toHaveAttribute("fetchpriority");
    expect(imgs[3]).not.toHaveAttribute("fetchpriority");
  });

  it("starts with zero rotation", () => {
    const { container } = renderAbout();
    const wrapper = container.querySelector("[lang='en']") as HTMLElement;

    expect(wrapper).toHaveStyle({
      transform: "perspective(900px) rotateX(0deg) rotateY(0deg)",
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

  it("tilts from the pointer position inside the about section", () => {
    const { container } = renderAbout();
    const wrapper = container.querySelector("[lang='en']") as HTMLElement;
    const hitArea = wrapper.parentElement as HTMLElement;
    mockSectionRect(hitArea);

    act(() => {
      fireEvent.pointerMove(hitArea, { clientX: 100, clientY: 100 });
    });

    expect(wrapper).toHaveStyle({
      transform: "perspective(900px) rotateX(14deg) rotateY(-14deg)",
    });

    act(() => {
      fireEvent.pointerMove(hitArea, { clientX: 300, clientY: 200 });
    });

    expect(wrapper).toHaveStyle({
      transform: "perspective(900px) rotateX(0deg) rotateY(0deg)",
    });
  });

  it("returns to zero rotation when the pointer leaves the about section", () => {
    const { container } = renderAbout();
    const wrapper = container.querySelector("[lang='en']") as HTMLElement;
    const hitArea = wrapper.parentElement as HTMLElement;
    mockSectionRect(hitArea);

    act(() => {
      fireEvent.pointerMove(hitArea, { clientX: 100, clientY: 100 });
    });
    act(() => {
      fireEvent.pointerLeave(hitArea);
    });

    expect(wrapper).toHaveStyle({
      transform: "perspective(900px) rotateX(0deg) rotateY(0deg)",
    });
  });

  it("keeps the current tilt when the section renders again", () => {
    const { container, rerender } = renderAbout();
    const wrapper = container.querySelector("[lang='en']") as HTMLElement;
    const hitArea = wrapper.parentElement as HTMLElement;
    mockSectionRect(hitArea);

    act(() => {
      fireEvent.pointerMove(hitArea, { clientX: 100, clientY: 100 });
    });

    rerender(
      <ThemeProvider theme={lightTheme}>
        <About images={images} />
      </ThemeProvider>,
    );

    expect(wrapper).toHaveStyle({
      transform: "perspective(900px) rotateX(14deg) rotateY(-14deg)",
    });
  });

  it("ignores pointer movement outside the about section", () => {
    const { container } = renderAbout();
    const wrapper = container.querySelector("[lang='en']") as HTMLElement;

    act(() => {
      fireEvent.pointerMove(window, { clientX: 10, clientY: 10 });
    });

    expect(wrapper).toHaveStyle({
      transform: "perspective(900px) rotateX(0deg) rotateY(0deg)",
    });
  });

  it("requires src on each of the four ImageAsset images", () => {
    const requiredImages: readonly [
      ImageAsset,
      ImageAsset,
      ImageAsset,
      ImageAsset,
    ] = images;

    expect(requiredImages).toHaveLength(4);
    for (const image of requiredImages) {
      expect(image.src).toBeTruthy();
      expect(image.alt).toBeTruthy();
    }
  });
});
