import { z } from 'zod';

export const registerSchema = z.object({
  body: z.object({
    email: z.string().email('Invalid email format').optional(),
    phone: z.string().optional(),
    password: z.string().min(6, 'Password must be at least 6 characters long'),
    firstName: z.string().optional(),
    lastName: z.string().optional()
  }).refine(data => data.email || data.phone, {
    message: "Either email or phone must be provided",
    path: ["email"]
  })
});

export const loginSchema = z.object({
  body: z.object({
    email: z.string().email().optional(),
    phone: z.string().optional(),
    password: z.string()
  }).refine(data => data.email || data.phone, {
    message: "Either email or phone must be provided",
    path: ["email"]
  })
});
