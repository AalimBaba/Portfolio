import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().email(),
  message: z.string().trim().min(10).max(2000),
});

export type ContactPayload = z.infer<typeof contactSchema>;
