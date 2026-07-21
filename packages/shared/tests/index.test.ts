import { describe, expect, it } from "vitest";
import { describePhase, workspaceName } from "../src/index.js";

describe("shared workspace metadata", () => {
  it("exposes the workspace name", () => {
    expect(workspaceName).toBe("bluepanda-chat-agent");
  });

  it("formats a phase status", () => {
    expect(describePhase("in_progress")).toBe("Phase status: in_progress");
  });
});
