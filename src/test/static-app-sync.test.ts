import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("static app", () => {
  it("public/rice.html is identical to docs/index.html", () => {
    expect(readFileSync("public/rice.html", "utf8")).toBe(readFileSync("docs/index.html", "utf8"));
  });
});
