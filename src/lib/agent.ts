import { generateText } from "ai";
import { openai } from "@ai-sdk/openai";
import {
  compareProjects,
  generateInterviewQuestions,
  getContactInformation,
  getProjectDetails,
  getSkillEvidence,
  searchPortfolioEvidence,
} from "@/lib/agent-tools";
import { profile, projects } from "@/lib/profile";
import { getCitations } from "@/lib/retrieval";

export type WorkflowStage =
  | "user-intent"
  | "planner-router"
  | "evidence-retrieval"
  | "tool-selection"
  | "tool-execution"
  | "evidence-verification"
  | "response-generation";

export type WorkflowEvent = {
  stage: WorkflowStage;
  message: string;
};

export type AgentResponse = {
  answer: string;
  citations: string[];
  events: WorkflowEvent[];
  mode: "deterministic" | "llm";
};

const supportedTopics = [
  "projects",
  "skills",
  "education",
  "certification",
  "contact",
  "interview",
  "fit",
  "compare",
];

const intent = (question: string) => {
  const normalized = question.toLowerCase();
  if (normalized.includes("compare")) return "compare";
  if (normalized.includes("interview")) return "interview";
  if (normalized.includes("contact") || normalized.includes("email")) return "contact";
  if (normalized.includes("fit") || normalized.includes("why")) return "fit";
  if (normalized.includes("project")) return "projects";
  if (normalized.includes("skill") || normalized.includes("fastapi") || normalized.includes("python")) return "skills";
  if (normalized.includes("education")) return "education";
  if (normalized.includes("cert")) return "certification";
  return "unknown";
};

const deterministicAnswer = async (question: string): Promise<AgentResponse> => {
  const events: WorkflowEvent[] = [{ stage: "user-intent", message: "Question received" }];
  const detectedIntent = intent(question);
  events.push({ stage: "planner-router", message: `Intent routed: ${detectedIntent}` });

  if (detectedIntent === "unknown") {
    return {
      answer:
        "I can only answer from verified portfolio evidence (projects, skills, education, certifications, and contact). I don't have verified data for that request yet. Please contact Aalim directly for additional information.",
      citations: ["PORTFOLIO: Verified-scope policy"],
      events: [...events, { stage: "response-generation", message: "Returned unavailable-information response" }],
      mode: "deterministic",
    };
  }

  events.push({ stage: "evidence-retrieval", message: "Searching portfolio evidence" });
  const evidence = searchPortfolioEvidence({ query: question, limit: 5 });
  events.push({ stage: "tool-selection", message: "Selecting tool by intent" });

  let answer = "";

  if (detectedIntent === "projects") {
    events.push({ stage: "tool-execution", message: "Fetching project details" });
    answer = `Top relevant projects: ${projects
      .slice(0, 4)
      .map((project) => project.name)
      .join(", ")}. Ask me to compare specific projects for job-fit analysis.`;
  } else if (detectedIntent === "skills") {
    events.push({ stage: "tool-execution", message: "Comparing verified skills" });
    const skills = getSkillEvidence({ skillQuery: question });
    answer = skills.length
      ? `Verified skills matched: ${skills
          .map((skill) => `${skill.category} (${skill.items.join(", ")})`)
          .join("; ")}.`
      : "No direct skill evidence matched your query. Please contact Aalim for clarification.";
  } else if (detectedIntent === "education") {
    events.push({ stage: "tool-execution", message: "Reading education evidence" });
    const edu = profile.education[0];
    answer = `${edu.institution}: ${edu.program}, ${edu.grade}, ${edu.period}.`;
  } else if (detectedIntent === "certification") {
    events.push({ stage: "tool-execution", message: "Collecting certification evidence" });
    answer = `Verified certifications: ${profile.certifications
      .map((cert) => `${cert.name} (${cert.provider})`)
      .join("; ")}. Credential links are unavailable in current verified data.`;
  } else if (detectedIntent === "contact") {
    events.push({ stage: "tool-execution", message: "Providing contact information" });
    const contact = getContactInformation();
    answer = `Contact Aalim via email (${contact.email}), GitHub (${contact.github}), LinkedIn (${contact.linkedin}), or LeetCode (${contact.leetcode}).`;
  } else if (detectedIntent === "compare") {
    events.push({ stage: "tool-execution", message: "Comparing project evidence" });
    const compared = compareProjects({
      projectNames: ["GlassWall", "Portfolio", "Land Usage", "Household Wealth"],
    });
    answer =
      compared.length > 0
        ? compared
            .map(
              (item) =>
                `${item.name}: problem=${item.problem} | approach=${item.approach} | stack=${item.technologies.join(", ")}`,
            )
            .join("\n")
        : "No comparable projects were found in verified data.";
  } else if (detectedIntent === "interview") {
    events.push({ stage: "tool-execution", message: "Generating interview questions" });
    const generated = generateInterviewQuestions({ role: "AI Agent Developer", count: 5 });
    answer = `Interview questions for ${generated.role}:\n${generated.questions
      .map((q, index) => `${index + 1}. ${q}`)
      .join("\n")}`;
  } else if (detectedIntent === "fit") {
    events.push({ stage: "tool-execution", message: "Summarizing role fit" });
    const project = getProjectDetails({ projectName: "GlassWall" });
    answer = `Aalim's fit for AI Agent Developer is strongest in applied AI + product delivery: demonstrated AI projects (${projects
      .slice(0, 4)
      .map((item) => item.name)
      .join(", ")}), full-stack training, and evidence-grounded assistant implementation. ${project ? `Example: ${project.name} addresses ${project.problem}` : ""}`;
  }

  events.push({ stage: "evidence-verification", message: "Formatting cited response" });
  const citations = evidence.length
    ? getCitations(evidence.map((item) => ({
        id: item.id,
        section: item.section,
        title: item.title,
        content: item.excerpt,
        evidence: item.evidence,
      })))
    : ["PORTFOLIO: No direct lexical evidence match; fallback response used"];
  events.push({ stage: "response-generation", message: "Response complete" });

  return { answer, citations, events, mode: "deterministic" };
};

export const answerPortfolioQuestion = async (question: string): Promise<AgentResponse> => {
  const fallback = await deterministicAnswer(question);
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey || fallback.answer.length === 0 || !supportedTopics.includes(intent(question))) {
    return fallback;
  }

  try {
    const llm = await generateText({
      model: openai("gpt-4o-mini"),
      system:
        "You are a portfolio agent. Use only provided evidence. If evidence is missing, explicitly say unavailable and suggest contacting Aalim.",
      prompt: `Question: ${question}\n\nEvidence:\n${fallback.answer}\n\nCitations:\n${fallback.citations.join("\n")}`,
      temperature: 0.2,
    });

    return {
      ...fallback,
      answer: llm.text,
      mode: "llm",
    };
  } catch {
    return fallback;
  }
};
