import { describe, expect, it } from "vitest";

import { deriveDescriptionFromMarkdown } from "./deriveDescriptionFromMarkdown";

describe("deriveDescriptionFromMarkdown", () => {
  it("keeps link labels and underscores inside words", () => {
    const markdown =
      "Our good friends at [Bifloral Records](https://bifloral.example) have released a curated compilation of remixes of Mycorrhizal Network, last year's collaborative EP between amaranth_todd and Natmou, drawing from a network of artists and collaborators including glitch.cool staff and members of our wider community.";

    const description = deriveDescriptionFromMarkdown(markdown);

    expect(description).not.toContain("$1");
    expect(description).toContain("Bifloral Records");
    expect(description).toContain("amaranth_todd");
    expect(description.endsWith("…")).toBe(true);
    expect(description.length).toBeLessThanOrEqual(160);
  });

  it("drops emphasis markers without eating hyphens in words", () => {
    expect(
      deriveDescriptionFromMarkdown("A **bold** and _italic_ well-known name."),
    ).toBe("A bold and italic well-known name.");
  });
});
