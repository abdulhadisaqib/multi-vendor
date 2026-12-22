import { z } from "zod";

export const shopCredentialsSchema = z.object({
  shopName: z.string().trim().min(1, "Shop name is required"),
  email: z.string().trim().email("Please enter a valid email address"),
  password: z.string().min(4, "Password must be at least 4 characters"),
  address: z.string().trim().min(1, "Address is required"),
  phoneNumber: z.coerce.number().positive("Please enter a valid phone number"),
  zipCode: z.string().trim().min(1, "Zip code is required"),
});

export const shopLoginSchema = shopCredentialsSchema.pick({
  email: true,
  password: true,
});

export const shopActivationRequestSchema = z.object({
  activation_token: z.string().min(1, "Activation token is required"),
});

export const shopActivationPayloadSchema = shopCredentialsSchema.extend({
  avatar: z.string().optional(),
});

export type ShopPayload = z.infer<typeof shopActivationPayloadSchema>;
