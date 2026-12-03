import { z } from "zod";

export const userCredentialsSchema = z.object({
  name: z.string().trim().min(1, "Name is required"),
  email: z.string().trim().email("Please enter a valid email address"),
  password: z.string().min(4, "Password must be at least 4 characters"),
});

export const loginSchema = userCredentialsSchema.pick({
  email: true,
  password: true,
});

export const activationRequestSchema = z.object({
  activation_token: z.string().min(1, "Activation token is required"),
});

export const activationPayloadSchema = userCredentialsSchema.extend({
  avatar: z.string().optional(),
});

export type UserPayload = z.infer<typeof activationPayloadSchema>;
