import { z } from "zod";

export const createUserSchema = z.object({
  email: z.email("Please provide a valid email address."),

  password: z
    .string()
    .min(8, "Password must be at least 8 characters long.")
    .max(100),

  firstName: z
    .string()
    .trim()
    .min(2, "First name must contain at least 2 characters.")
    .max(50),

  lastName: z
    .string()
    .trim()
    .min(1, "Last name is required.")
    .max(50),
});

export type CreateUserInput = z.infer<typeof createUserSchema>;