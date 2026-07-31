import { NextRequest } from "next/server";
import { z } from "zod";
import { answerPortfolioQuestion } from "@/lib/agent";
import { checkRateLimit } from "@/lib/rate-limit";

const inputSchema = z.object({
  message: z.string().trim().min(2).max(2000),
});

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "anonymous";
  const limit = checkRateLimit(ip);

  if (!limit.allowed) {
    return Response.json(
      { error: "Too many requests. Please retry in a minute." },
      { status: 429 },
    );
  }

  const json = await request.json().catch(() => null);
  const parsed = inputSchema.safeParse(json);

  if (!parsed.success) {
    return Response.json({ error: "Invalid input payload." }, { status: 400 });
  }

  const response = await answerPortfolioQuestion(parsed.data.message);

  const stream = new ReadableStream({
    async start(controller) {
      const encode = (data: unknown) =>
        new TextEncoder().encode(`${JSON.stringify(data)}\n`);

      controller.enqueue(encode({ type: "events", data: response.events }));
      const chunks = response.answer.match(/.{1,80}(\s|$)/g) ?? [response.answer];
      for (const chunk of chunks) {
        if (request.signal.aborted) {
          controller.close();
          return;
        }
        controller.enqueue(encode({ type: "chunk", data: chunk }));
        await new Promise((resolve) => setTimeout(resolve, 25));
      }
      controller.enqueue(
        encode({
          type: "done",
          data: {
            citations: response.citations,
            mode: response.mode,
          },
        }),
      );
      controller.close();
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "application/x-ndjson; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}
