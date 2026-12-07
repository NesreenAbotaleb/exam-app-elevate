import { z } from "zod";
import { emailSchema } from "./profile.schema";

export const createChangeEmailSchema = (currentEmail: string) =>
  z.object({
    newEmail: emailSchema.refine(
      (v) => v.toLowerCase() !== currentEmail.toLowerCase(),
      "New email must be different from your current email",
    ),
  });

export type ChangeEmailValues = z.infer<
  ReturnType<typeof createChangeEmailSchema>
>;