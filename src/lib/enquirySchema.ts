import { z } from "zod";

export const enquirySchema = z.object({
  customerName: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(120, "Name must be under 120 characters."),
  companyName: z
    .string()
    .trim()
    .max(150, "Company name must be under 150 characters.")
    .optional()
    .default(""),
  phoneNumber: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number.")
    .max(25, "Phone number looks too long.")
    .regex(/^[+\d\s\-()]+$/, "Please use digits and standard phone formatting only."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160, "Email address looks too long."),
  productInterested: z
    .string()
    .trim()
    .min(2, "Please select a product category or item."),
  requiredQuantity: z
    .string()
    .trim()
    .max(80, "Please keep quantity under 80 characters.")
    .optional()
    .default(""),
  message: z
    .string()
    .trim()
    .min(10, "Please share a brief message (at least 10 characters).")
    .max(2000, "Message must be under 2000 characters."),
  /** Hidden honeypot field to quietly block automated spam submissions */
  website: z.string().max(0).optional().default(""),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;

export interface EnquiryResponse {
  ok: boolean;
  referenceId?: string;
  message: string;
  emailDispatched?: boolean;
  savedLocally?: boolean;
  fieldErrors?: Partial<Record<keyof EnquiryInput, string>>;
}
