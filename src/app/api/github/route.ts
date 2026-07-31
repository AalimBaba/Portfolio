import { NextResponse } from "next/server";

const repoNames = [
  "Portfolio",
  "GlassWall-AI",
  "Image-Based-Household-Wealth-Estimation",
  "Land-Usage-Monitoring-Tool",
  "Language-Exchange-AI",
  "Tower-Of-Hanoi",
];

export async function GET() {
  try {
    const token = process.env.GITHUB_TOKEN;
    const responses = await Promise.all(
      repoNames.map(async (name) => {
        const response = await fetch(`https://api.github.com/repos/AalimBaba/${name}`, {
          headers: {
            Accept: "application/vnd.github+json",
            ...(token ? { Authorization: "Bearer " + token } : {}),
          },
          next: { revalidate: 3600 },
        });

        if (!response.ok) {
          return null;
        }

        const repo = (await response.json()) as {
          name: string;
          html_url: string;
          description: string | null;
          language: string | null;
          updated_at: string;
        };

        return {
          name: repo.name,
          url: repo.html_url,
          description: repo.description ?? "Description unavailable",
          language: repo.language ?? "Unavailable",
          updatedAt: repo.updated_at,
        };
      }),
    );

    return NextResponse.json({
      repositories: responses.filter(Boolean),
      degraded: false,
    });
  } catch {
    return NextResponse.json(
      {
        repositories: [],
        degraded: true,
        message: "GitHub evidence is temporarily unavailable.",
      },
      { status: 200 },
    );
  }
}
