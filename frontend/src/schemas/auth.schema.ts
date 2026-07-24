import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Enter a valid email'),

  password: z.string().min(8, 'Password must be minimum 8 characters'),
});

export type LoginFormData = z.infer<typeof loginSchema>;
