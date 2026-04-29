import { z } from "zod";

export const registerSchema = z
  .object({
    name: z.string().trim().min(2, "Full name is required."),
    email: z.string().trim().toLowerCase().email("Valid email is required."),
    password: z.string().min(8, "Password must be at least 8 characters."),
    confirmPassword: z.string().min(8, "Confirm password is required."),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

export const adminCreateUserSchema = z.object({
  name: z.string().trim().min(2, "Full name is required."),
  email: z.string().trim().toLowerCase().email("Valid email is required."),
  password: z.string().min(8, "Password must be at least 8 characters."),
  role: z.enum(["TEACHER", "STUDENT"]),
  courseAccess: z.string().trim().optional(),
  assignedCourses: z.string().trim().optional(),
});
