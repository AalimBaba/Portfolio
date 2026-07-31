import { describe, expect, it } from "vitest";
import {
  generateInterviewQuestions,
  getSkillEvidence,
  searchPortfolioEvidence,
  searchPortfolioEvidenceInput,
} from "@/lib/agent-tools";
import { answerPortfolioQuestion } from "@/lib/agent";
import { contactSchema } from "@/lib/contact";
import { getMotionDurations } from "@/lib/motion";

describe("tool schemas and retrieval", () => {
  it("validates tool payloads", () => {
    expect(() => searchPortfolioEvidenceInput.parse({ query: "fastapi", limit: 3 })).not.toThrow();
  });

  it("returns lexical retrieval results", () => {
    const results = searchPortfolioEvidence({ query: "FastAPI" });
    expect(results.length).toBeGreaterThan(0);
  });

  it("returns skill evidence", () => {
    const results = getSkillEvidence({ skillQuery: "Python" });
    expect(results.some((result) => result.items.includes("Python"))).toBe(true);
  });

  it("generates interview questions", () => {
    const generated = generateInterviewQuestions({ role: "AI Agent Developer", count: 5 });
    expect(generated.questions).toHaveLength(5);
  });
});

describe("fallback and unsupported behavior", () => {
  it("rejects unsupported questions with honest fallback", async () => {
    const result = await answerPortfolioQuestion("What is your GPA percentile at previous employer?");
    expect(result.answer.toLowerCase()).toContain("verified portfolio evidence");
  });

  it("validates contact payload", () => {
    expect(contactSchema.safeParse({ name: "Aalim", email: "invalid", message: "hello" }).success).toBe(false);
    expect(
      contactSchema.safeParse({
        name: "Aalim Baba",
        email: "aalimbaba07@gmail.com",
        message: "I would like to discuss an AI Agent Developer role.",
      }).success,
    ).toBe(true);
  });

  it("supports reduced motion settings", () => {
    expect(getMotionDurations(true).medium).toBe(0);
    expect(getMotionDurations(false).medium).toBeGreaterThan(0);
  });
});
