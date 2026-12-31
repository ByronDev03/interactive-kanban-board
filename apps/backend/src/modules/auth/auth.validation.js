import { z } from 'zod';

// Register validation
export const registerSchema = z
  .object({
    username: z
      .string()
      .trim()
      .min(3, 'Username must contain at least 3 characters')
      .max(50, 'Username cannot exceed 50 characters'),

    email: z
      .string()
      .trim()
      .toLowerCase()
      .pipe(z.email('Invalid email address').max(150)),

    password: z
      .string()
      .min(8, 'Password must contain at least 8 characters')
      .max(72, 'Password cannot exceed 72 characters'),

    confirmPassword: z
      .string()
      .min(1, 'Password confirmation is required'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

// Login validation
export const loginSchema = z.object({
  identifier: z
    .string()
    .trim()
    .min(1, 'Username or email is required')
    .max(150),

  password: z
    .string()
    .min(1, 'Password is required'),
});