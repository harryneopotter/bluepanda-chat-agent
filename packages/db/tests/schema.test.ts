import { describe, expect, it } from "vitest";
import { bootstrapChecks } from "../src/schema.js";

describe("database schema foundation", () => {
  it("defines the bootstrap checks table", () => {
    expect(bootstrapChecks.label.name).toBe("label");
  });
});
