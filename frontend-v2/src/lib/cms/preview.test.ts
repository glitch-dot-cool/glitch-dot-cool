import { describe, expect, it } from "vitest";

import { safePreviewPath, secretsMatch } from "./preview";

describe("safePreviewPath", () => {
  it("accepts in-app paths", () => {
    expect(safePreviewPath("/zorg/hello-world")).toBe("/zorg/hello-world");
    expect(safePreviewPath("/projects/signal-garden")).toBe(
      "/projects/signal-garden",
    );
  });

  it("rejects open redirects and empty values", () => {
    expect(safePreviewPath(null)).toBeNull();
    expect(safePreviewPath("https://evil.example/phish")).toBeNull();
    expect(safePreviewPath("//evil.example")).toBeNull();
    expect(safePreviewPath("/\\evil")).toBeNull();
    expect(safePreviewPath("posts")).toBeNull();
  });
});

describe("secretsMatch", () => {
  it("accepts an exact secret", () => {
    expect(secretsMatch("abc", "abc")).toBe(true);
  });

  it("rejects missing or different secrets", () => {
    expect(secretsMatch("abc", "abd")).toBe(false);
    expect(secretsMatch("ab", "abc")).toBe(false);
    expect(secretsMatch(null, "abc")).toBe(false);
    expect(secretsMatch("abc", undefined)).toBe(false);
  });
});
