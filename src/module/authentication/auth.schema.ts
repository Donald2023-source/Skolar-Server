import * as z from "zod";
export const OrganizationRegInput = z.object({
  name: z.string().min(1, "Organization name is required"),
  location: z.string().min(1, "Location is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(1, "Contact phone is required"),
  password: z.string().min(6, "Password must be at least 6 characters long"),
});

export const OrganizationLoginInput = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters long"),
});

export const TeacherRegInput = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(1, "Phone number is required"),

  staffId: z.string().min(1, "Staff ID is required"),
  password: z.string().min(6, "Password must be at least 6 characters long"),
});

export const TeacherLoginInput = z.object({
  staffId: z.string().min(1, "Staff ID is required"),
  password: z.string().min(6, "Password must be at least 6 characters long"),
});

export const StudentRegInput = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(1, "Phone number is required"),

  studentId: z.string().min(1, "Student ID is required"),
  password: z.string().min(6, "Password must be at least 6 characters long"),
});

export const StudentLoginInput = z.object({
  studentId: z.string().min(1, "Student ID is required"),
  password: z.string().min(6, "Password must be at least 6 characters long"),
});

export const ResetPasswordSchema = z.object({
  token: z.string().min(1, "Reset token is required"),

  newPassword: z
    .string()
    .min(8, "Password must be at least 8 characters"),
});

export type ResetPasswordInput = z.infer<typeof ResetPasswordSchema>;

export type OrganizationRegInputType = z.infer<typeof OrganizationRegInput>;
export type OrganizationLoginInputType = z.infer<typeof OrganizationLoginInput>;
export type TeacherRegInputType = z.infer<typeof TeacherRegInput>;
export type TeacherLoginInputType = z.infer<typeof TeacherLoginInput>;
export type StudentRegInputType = z.infer<typeof StudentRegInput>;
export type StudentLoginInputType = z.infer<typeof StudentLoginInput>;
