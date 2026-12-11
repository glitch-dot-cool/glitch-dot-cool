import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "styled-components";

import { defaultLocalStrapiUrl } from "@/lib/cms";
import { lightTheme } from "@/styles/theme";

import { MarkdownHTML, resolveMediaUrl } from "./MarkdownHTML";

function renderMarkdown(source: string) {
  return render(
    <ThemeProvider theme={lightTheme}>
      <MarkdownHTML source={source} />
    </ThemeProvider>,
  );
}

describe("resolveMediaUrl", () => {
  it("prefixes CMS uploads with the local Strapi host by default", () => {
    expect(resolveMediaUrl("/uploads/pic.jpg")).toBe(
      `${defaultLocalStrapiUrl()}/uploads/pic.jpg`,
    );
  });

  it("passes through absolute URLs", () => {
    expect(resolveMediaUrl("https://cdn.example.com/pic.jpg")).toBe(
      "https://cdn.example.com/pic.jpg",
    );
  });
});

describe("MarkdownHTML", () => {
  it("renders markdown text from the required source prop", () => {
    renderMarkdown("Hello **world**");

    expect(screen.getByText("world")).toBeInTheDocument();
  });

  it("opens links in a new tab", () => {
    renderMarkdown("[docs](https://example.com)");

    const link = screen.getByRole("link", { name: "docs" });
    expect(link).toHaveAttribute("href", "https://example.com");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("renders fenced code through CodeBlock", () => {
    const { container } = renderMarkdown(
      "```javascript\nconst x = 1;\n```",
    );

    expect(
      container.querySelector("code.language-javascript"),
    ).toBeInTheDocument();
    expect(container.querySelector("code")).toHaveTextContent("const x = 1;");
  });

  it("renders raw iframes without fallback children", () => {
    const { container } = renderMarkdown(
      '<iframe src="https://bandcamp.com/EmbeddedPlayer/album=1" title="player"><a href="https://example.com">fallback</a></iframe>',
    );

    const iframe = container.querySelector("iframe");
    expect(iframe).toBeTruthy();
    expect(iframe).toHaveAttribute(
      "src",
      "https://bandcamp.com/EmbeddedPlayer/album=1",
    );
    expect(iframe?.textContent).toBe("");
    expect(iframe?.querySelector("a")).toBeNull();
  });

  it("renders images through Media with resolved src", () => {
    renderMarkdown("![alt text](/uploads/photo.jpg)");

    const img = screen.getByRole("img", { name: "alt text" });
    expect(img).toHaveAttribute(
      "src",
      `${defaultLocalStrapiUrl()}/uploads/photo.jpg`,
    );
  });
});
