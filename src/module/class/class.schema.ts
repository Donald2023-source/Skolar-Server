import * as z from "zod";

export const ClassSchema = z.object({
  name: z.string().min(3, "Name is required"),
});

export type ClassInputType = z.infer<typeof ClassSchema>;
