import { z } from "zod";

export const addStudentSchema = z.object({
  firstName: z.string().min(2, "First name is required"),
  lastName: z.string().min(2, "Last name is required"),
  email: z.string().email("Invalid email address").optional(),
  entryClassId: z.number().int().positive(),
  gender: z.enum(["MALE", "FEMALE"], {
    error: "Gender must be either 'MALE' or 'FEMALE'",
  }),
});

export const addManyStudentsSchema = z.object({
  students: z
    .array(addStudentSchema)
    .min(1, "At least one student is required"),
});

export type AddStudentInputType = z.infer<typeof addStudentSchema>;
