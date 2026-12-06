import { z } from "zod";
import type { ProfileFormValues } from "../types/account.d";

export const profileSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email(),
  countryCode: z.string().min(1),
  phone: z.string().regex(/^\d{10,11}$/, "Invalid phone number"),
}) satisfies z.ZodType<ProfileFormValues>;