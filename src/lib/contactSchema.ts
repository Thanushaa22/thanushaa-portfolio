import { z } from "zod";

export const INTENT_OPTIONS = [
  "Full-time job opportunity",
  "Freelance project",
  "AI or software collaboration",
  "Internship or contract opportunity",
  "General enquiry",
] as const;

export const AREA_OPTIONS = [
  "Software Engineering",
  "Full-Stack Development",
  "AI and Machine Learning",
  "Generative AI",
  "Data Analytics",
  "Other",
] as const;

export const contactSchema = z.object({
  intent: z.enum(INTENT_OPTIONS, {
    message: "Please select what brings you here.",
  }),
  area: z.enum(AREA_OPTIONS, {
    message: "Please select an area of interest.",
  }),
  opportunityDetails: z
    .string()
    .trim()
    .min(15, "Please share at least 15 characters about the role or project.")
    .max(2500, "Details must be under 2500 characters."),
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(120, "Name is too long."),
  company: z
    .string()
    .trim()
    .max(120, "Company name is too long.")
    .optional()
    .default(""),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .max(40, "Phone number is too long.")
    .optional()
    .default(""),
  // Honeypot spam trap (must stay empty)
  website: z.string().max(0).optional().default(""),
  startedAt: z.number().optional(),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
