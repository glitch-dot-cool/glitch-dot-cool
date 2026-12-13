import { createElement } from "react";
import { afterEach, vi } from "vitest";
import { cleanup } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";

afterEach(() => {
  cleanup();
});

vi.mock("next/image", () => ({
  default: ({
    src,
    alt,
    fill: _fill,
    sizes: _sizes,
    preload,
    quality: _quality,
    placeholder: _placeholder,
    blurDataURL: _blur,
    loader: _loader,
    ...imgProps
  }: {
    src: string;
    alt: string;
    fill?: boolean;
    preload?: boolean;
    [key: string]: unknown;
  }) =>
    createElement("img", {
      src,
      alt,
      ...(preload ? { loading: "eager", fetchPriority: "high" } : {}),
      ...imgProps,
    }),
}));
