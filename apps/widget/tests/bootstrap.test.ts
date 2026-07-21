import { describe, expect, it } from "vitest";
import { widgetBootstrapLabel } from "../src/bootstrap.js";

describe("widget bootstrap", () => {
  it("exposes the bootstrap label", () => {
    expect(widgetBootstrapLabel).toBe("Blue Panda Chat Agent");
  });
});
