import * as z from "zod";

export const addTeacherSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Invalid email address"),
  gender: z.enum(["MALE", "FEMALE"], {
    error: "Gender must be either 'MALE' or 'FEMALE'",
  }),
});

export type AddTeacherInputType = z.infer<typeof addTeacherSchema>;
