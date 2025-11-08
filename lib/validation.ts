import { z } from "zod";

export const signUpSchema = z.object({
  email: z.string().email("Invalid email address"),
  name: z.string().min(2, "Name must be at least 2 characters"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export const profileSchema = z.object({
  bio: z.string().optional(),
  city: z.string().min(1, "City is required"),
  state: z.string().min(2, "State is required"),
  gender: z.enum(["male", "female", "other"], {
    required_error: "Gender is required",
  }),
  role: z.enum(["student", "alumni"], {
    required_error: "Role is required",
  }),
  maxGuests: z.number().int().min(1).max(10).default(1),
  isAvailable: z.boolean().default(true),
});

export const stayRequestSchema = z.object({
  hostId: z.string().min(1, "Host ID is required"),
  message: z.string().min(10, "Message must be at least 10 characters"),
  numberOfGuests: z.number().int().min(1).max(10).default(1),
  requestedDates: z.string().optional(),
});

export const messageSchema = z.object({
  requestId: z.string().min(1, "Request ID is required"),
  content: z.string().min(1, "Message cannot be empty"),
});

