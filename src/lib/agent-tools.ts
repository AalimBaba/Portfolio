import { z } from "zod";
import { linkRegistry } from "@/lib/links";
import { profile, projects } from "@/lib/profile";
import { lexicalSearch } from "@/lib/retrieval";

export const searchPortfolioEvidenceInput = z.object({
  query: z.string().min(2),
  limit: z.number().int().min(1).max(10).default(5),
});

export const getProjectDetailsInput = z.object({
  projectName: z.string().min(2),
});

export const compareProjectsInput = z.object({
  projectNames: z.array(z.string().min(2)).min(2).max(4),
});

export const getSkillEvidenceInput = z.object({
  skillQuery: z.string().min(2),
});

export const generateInterviewQuestionsInput = z.object({
  role: z.string().min(2),
  count: z.number().int().min(3).max(10).default(5),
});

export const searchPortfolioEvidence = (input: z.input<typeof searchPortfolioEvidenceInput>) => {
  const parsed = searchPortfolioEvidenceInput.parse(input);
  return lexicalSearch(parsed.query, parsed.limit).map((row) => ({
    id: row.chunk.id,
    title: row.chunk.title,
    section: row.chunk.section,
    excerpt: row.chunk.content.slice(0, 220),
    evidence: row.chunk.evidence,
  }));
};

export const getProjectDetails = (input: z.input<typeof getProjectDetailsInput>) => {
  const parsed = getProjectDetailsInput.parse(input);
  return projects.find((project) =>
    project.name.toLowerCase().includes(parsed.projectName.toLowerCase()),
  );
};

export const compareProjects = (input: z.input<typeof compareProjectsInput>) => {
  const parsed = compareProjectsInput.parse(input);
  const selected = projects.filter((project) =>
    parsed.projectNames.some((name) =>
      project.name.toLowerCase().includes(name.toLowerCase()),
    ),
  );

  return selected.map((project) => ({
    name: project.name,
    problem: project.problem,
    approach: project.approach,
    technologies: project.technologies,
    evidence: project.evidence,
  }));
};

export const getSkillEvidence = (input: z.input<typeof getSkillEvidenceInput>) => {
  const parsed = getSkillEvidenceInput.parse(input);

  return profile.skills
    .filter(
      (skill) =>
        skill.category.toLowerCase().includes(parsed.skillQuery.toLowerCase()) ||
        skill.items.some((item) =>
          item.toLowerCase().includes(parsed.skillQuery.toLowerCase()),
        ),
    )
    .map((skill) => ({
      category: skill.category,
      items: skill.items,
      evidence: skill.evidence,
    }));
};

export const getContactInformation = () => ({
  email: linkRegistry.email.href,
  github: linkRegistry.github.href,
  linkedin: linkRegistry.linkedin.href,
  leetcode: linkRegistry.leetcode.href,
});

export const generateInterviewQuestions = (
  input: z.input<typeof generateInterviewQuestionsInput>,
) => {
  const parsed = generateInterviewQuestionsInput.parse(input);
  const prompts = [
    "How would you design a retrieval layer that avoids hallucinated claims in an agentic portfolio assistant?",
    "Explain tradeoffs between deterministic lexical retrieval and embedding-based retrieval in low-cost deployments.",
    "How would you validate and rate-limit a public AI assistant API route?",
    "Walk through how you would compare applied AI projects for a security-sensitive product role.",
    "How would you structure tool schemas to keep tool calling safe and predictable?",
    "How would you test unsupported-question behavior in an evidence-grounded assistant?",
    "How do you communicate unavailable information to recruiters without reducing confidence?",
  ];

  return {
    role: parsed.role,
    questions: prompts.slice(0, parsed.count),
    evidence: [
      {
        source: "portfolio",
        reference: "src/lib/agent-tools.ts",
        note: "Questions generated from implemented portfolio agent scope",
      },
    ],
  };
};
