import { describe, expect, it } from "vitest";
import { ReadSessionContextInputSchema } from "../src/tools/read-session-context.js";

describe("ReadSessionContext session ID validation", () => {
  it.each(["sess_abc123", "session_0123456789abcdef0123456789abcdef"])(
    "accepts the supported session ID format %s",
    (sessionId) => {
      expect(
        ReadSessionContextInputSchema.safeParse({
          sessionId,
          query: "Find the relevant decisions",
          strategy: "relevant",
        }).success,
      ).toBe(true);
    },
  );

  it.each(["task_abc123", "sess_", "session_", "current-extra"])(
    "rejects malformed or unsupported session ID %s",
    (sessionId) => {
      expect(
        ReadSessionContextInputSchema.safeParse({
          sessionId,
          query: "Find the relevant decisions",
          strategy: "relevant",
        }).success,
      ).toBe(false);
    },
  );

  it("continues to allow current only for topic strategy", () => {
    expect(
      ReadSessionContextInputSchema.safeParse({
        sessionId: "current",
        query: "Find archived discussion",
        strategy: "topic",
      }).success,
    ).toBe(true);
    expect(
      ReadSessionContextInputSchema.safeParse({
        sessionId: "current",
        query: "Find archived discussion",
        strategy: "relevant",
      }).success,
    ).toBe(false);
  });
});
