import { profile, projects, type Evidence } from "@/lib/profile";

export type EvidenceChunk = {
  id: string;
  section: "project" | "skill" | "education" | "certification" | "capability";
  title: string;
  content: string;
  evidence: Evidence[];
};

export const portfolioChunks: EvidenceChunk[] = [
  ...projects.map((project) => ({
    id: project.id,
    section: "project" as const,
    title: project.name,
    content: [
      project.problem,
      project.approach,
      project.architecture,
      project.challenge,
      project.result,
      project.technologies.join(" "),
    ].join(" "),
    evidence: project.evidence,
  })),
  ...profile.skills.map((skill) => ({
    id: `skill-${skill.category.toLowerCase().replaceAll(" ", "-")}`,
    section: "skill" as const,
    title: skill.category,
    content: skill.items.join(" "),
    evidence: skill.evidence,
  })),
  ...profile.education.map((edu) => ({
    id: `education-${edu.institution.toLowerCase().replaceAll(" ", "-")}`,
    section: "education" as const,
    title: edu.institution,
    content: `${edu.program} ${edu.grade} ${edu.period}`,
    evidence: edu.evidence,
  })),
  ...profile.certifications.map((cert) => ({
    id: `cert-${cert.name.toLowerCase().replaceAll(" ", "-")}`,
    section: "certification" as const,
    title: cert.name,
    content: `${cert.provider} ${cert.date} ${cert.status}`,
    evidence: [
      {
        source: "resume" as const,
        reference: "cv.pdf",
        note: "Certification listed on resume; direct credential URL unavailable",
      },
    ],
  })),
  ...profile.capabilities.map((cap) => ({
    id: `cap-${cap.area.toLowerCase().replaceAll(" ", "-")}`,
    section: "capability" as const,
    title: cap.area,
    content: `${cap.area} ${cap.level}`,
    evidence: cap.evidence,
  })),
];

const tokenize = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean);

export const lexicalSearch = (query: string, limit = 5) => {
  const queryTokens = new Set(tokenize(query));

  return portfolioChunks
    .map((chunk) => {
      const chunkTokens = tokenize(`${chunk.title} ${chunk.content}`);
      const score = chunkTokens.reduce(
        (acc, token) => (queryTokens.has(token) ? acc + 1 : acc),
        0,
      );
      return { chunk, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
};

export const getCitations = (chunks: EvidenceChunk[]) => {
  const unique = new Map<string, string>();

  chunks.forEach((chunk) => {
    chunk.evidence.forEach((item) => {
      const key = `${item.source}:${item.reference}`;
      if (!unique.has(key)) {
        unique.set(key, `${item.source.toUpperCase()}: ${item.reference}`);
      }
    });
  });

  return Array.from(unique.values());
};
