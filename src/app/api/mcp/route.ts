import { NextRequest } from "next/server";
import { z } from "zod";
import { profile, projects } from "@/lib/profile";

const requestSchema = z.object({
  tool: z.enum(["listProjects", "listSkills", "getContactInformation"]),
  input: z.record(z.string(), z.unknown()).optional(),
});

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const parsed = requestSchema.safeParse(body);

  if (!parsed.success) {
    return Response.json({ error: "Invalid MCP request" }, { status: 400 });
  }

  const { tool } = parsed.data;

  if (tool === "listProjects") {
    return Response.json({
      tool,
      data: projects.map((project) => ({
        name: project.name,
        problem: project.problem,
        repository: project.repository,
      })),
    });
  }

  if (tool === "listSkills") {
    return Response.json({
      tool,
      data: profile.skills,
    });
  }

  return Response.json({
    tool,
    data: {
      email: profile.email,
      github: "https://github.com/AalimBaba",
      linkedin: "https://www.linkedin.com/in/aalimbaba-/",
      leetcode: "https://leetcode.com/u/AalimBaba/",
    },
  });
}
