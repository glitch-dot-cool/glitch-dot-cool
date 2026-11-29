import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "styled-components";

import { lightTheme } from "@/styles/theme";

import { PostHeader } from "./PostHeader";

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
}));

const authors = [
  {
    id: 1,
    author_name: "Borg",
    avatar: [
      {
        localFile: {
          childImageSharp: {
            fluid: { src: "https://example.com/image.jpg" },
          },
        },
      },
    ],
  },
  {
    id: 2,
    author_name: "Blorg",
    avatar: null,
  },
];

describe("PostHeader", () => {
  it("renders required title and lowercased publish date", () => {
    render(
      <ThemeProvider theme={lightTheme}>
        <PostHeader title="Hello Post" publishDate="January 1, 2020" />
      </ThemeProvider>,
    );

    expect(
      screen.getByRole("heading", { level: 1, name: "Hello Post" }),
    ).toBeInTheDocument();
    expect(screen.getByText("january 1, 2020")).toBeInTheDocument();
  });

  it("renders author cards when authors are provided", () => {
    render(
      <ThemeProvider theme={lightTheme}>
        <PostHeader
          title="Hello Post"
          publishDate="January 1, 2020"
          authors={authors}
        />
      </ThemeProvider>,
    );

    expect(screen.getByText("by")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Borg/i })).toHaveAttribute(
      "href",
      "/borg",
    );
    expect(screen.getByRole("link", { name: /Blorg/i })).toHaveAttribute(
      "href",
      "/blorg",
    );
  });

  it("omits the authors row when authors are missing", () => {
    render(
      <ThemeProvider theme={lightTheme}>
        <PostHeader title="Solo" publishDate="May 5, 2021" authors={[]} />
      </ThemeProvider>,
    );

    expect(screen.queryByText("by")).not.toBeInTheDocument();
  });
});
