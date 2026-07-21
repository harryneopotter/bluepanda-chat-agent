import { describe, expect, it } from "vitest";
import { parseTenantId } from "../src/index.js";

describe("tenant config foundation", () => {
  it("accepts lowercase tenant IDs", () => {
    expect(parseTenantId("bluepanda")).toBe("bluepanda");
  });

  it("rejects unsafe tenant IDs", () => {
    expect(() => parseTenantId("Blue Panda")).toThrow();
  });
});
