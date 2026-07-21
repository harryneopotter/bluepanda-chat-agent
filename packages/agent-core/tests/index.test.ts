import { describe, expect, it } from "vitest";
import { validateProviderMapping } from "../src/index.js";

describe("provider mapping foundation", () => {
  it("accepts a complete mapping", () => {
    expect(validateProviderMapping({ provider: "mock", model: "fixture" })).toEqual({
      provider: "mock",
      model: "fixture"
    });
  });

  it("rejects incomplete mappings", () => {
    expect(() => validateProviderMapping({ provider: "", model: "fixture" })).toThrow(
      "Provider mappings require a provider and model."
    );
  });
});
