import { describe, expect, it } from "vitest";
import { render, waitFor } from "@testing-library/react";
import { ThemeProvider } from "styled-components";

import { lightTheme } from "@/styles/theme";

import { Head } from "./Head";

function renderHead(
  props: {
    title: string;
    description?: string;
    lang?: string;
    meta?: Array<{ name?: string; property?: string; content: string }>;
  },
) {
  return render(
    <ThemeProvider theme={lightTheme}>
      <Head {...props} />
    </ThemeProvider>,
  );
}

describe("Head", () => {
  it("sets the required title with the site template", async () => {
    renderHead({ title: "zorg" });

    await waitFor(() => {
      expect(document.title).toBe("zorg | glitch.cool");
    });
  });

  it("uses the provided description and default lang", async () => {
    renderHead({
      title: "borg",
      description: "borg transmits from the noise floor.",
    });

    await waitFor(() => {
      expect(
        document.head.querySelector('meta[name="description"]'),
      ).toHaveAttribute("content", "borg transmits from the noise floor.");
      expect(document.documentElement.lang).toBe("en");
    });
  });

  it("falls back to site description and applies extra meta tags", async () => {
    renderHead({
      title: "zorg",
      meta: [{ name: "zorg-tag", content: "borg-value" }],
    });

    await waitFor(() => {
      expect(
        document.head.querySelector('meta[name="description"]'),
      ).toHaveAttribute(
        "content",
        expect.stringContaining("collective of producers"),
      );
      expect(
        document.head.querySelector('meta[name="zorg-tag"]'),
      ).toHaveAttribute("content", "borg-value");
      expect(
        document.head.querySelector('meta[property="og:title"]'),
      ).toHaveAttribute("content", "zorg");
    });
  });
});
