import { z } from "zod";

// Create Event Validation
export const createEventSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Title must be at least 3 characters"),

  description: z
    .string()
    .trim()
    .min(10, "Description must be at least 10 characters"),

  imageUrl: z
    .string()
    .url("Please provide a valid image URL"),

  publicId: z
    .string()
    .trim()
    .min(1, "Public ID is required"),
});

// Update Event Validation
export const updateEventSchema = z
  .object({
    title: z
      .string()
      .trim()
      .min(3, "Title must be at least 3 characters")
      .optional(),

    description: z
      .string()
      .trim()
      .min(10, "Description must be at least 10 characters")
      .optional(),
  })
  .refine(
    (data) => Object.keys(data).length > 0,
    "At least one field is required"
  );