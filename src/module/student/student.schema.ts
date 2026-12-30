import { z } from "zod";

export const addStudentSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),

  email: z.string().email("Invalid email address").optional(),
  entryClassId: z.number().int().positive(),
  admissionYear: z.number().min(2, "Admission year is required"),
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
