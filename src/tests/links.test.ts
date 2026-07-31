import { describe, expect, it } from "vitest";
import { linkRegistry, isPlaceholderLink } from "@/lib/links";
import { projects } from "@/lib/profile";

describe("navigation and external links", () => {
  it("does not contain placeholders", () => {
    Object.values(linkRegistry).forEach((link) => {
      expect(isPlaceholderLink(link.href)).toBe(false);
    });
  });

  it("has valid repository URLs for projects", () => {
    projects.forEach((project) => {
      expect(project.repository).toMatch(/^https:\/\/github\.com\/AalimBaba\/[A-Za-z0-9_.-]+$/);
    });
  });
});
