import { describe, expect, it } from "vitest";
import { buildApp } from "../src/app.js";

describe("server bootstrap", () => {
  it("responds to liveness checks", async () => {
    const app = buildApp();
    const response = await app.inject({ method: "GET", url: "/health/live" });

    expect(response.statusCode).toBe(200);
    expect(response.json()).toEqual({ status: "ok" });
  });
});
