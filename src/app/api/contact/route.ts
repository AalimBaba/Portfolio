import { NextRequest } from "next/server";
import { contactSchema } from "@/lib/contact";

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const parsed = contactSchema.safeParse(body);

  if (!parsed.success) {
    return Response.json(
      { error: "Please provide a valid name, email, and message." },
      { status: 400 },
    );
  }

  if (!process.env.CONTACT_EMAIL_TO || !process.env.CONTACT_EMAIL_FROM) {
    return Response.json(
      {
        status: "unavailable",
        message:
          "Email delivery is not configured in this deployment. Please contact Aalim directly at aalimbaba07@gmail.com.",
      },
      { status: 503 },
    );
  }

  return Response.json({
    status: "accepted",
    message: "Message validated and accepted for delivery pipeline.",
  });
}
