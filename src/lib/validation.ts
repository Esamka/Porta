import { z } from "zod";

export const loginSchema = z
  .object({
    userName: z
      .string()
      .trim()
      .min(2, "Username must be at least 2 characters")
      .max(25, "Username must be less than 25 characters")
      .regex(
        /^[A-Za-z\u0600-\u06FF]+$/,
        "Only Arabic or English letters are allowed"
      ),

    password: z
      .string()
      .min(8, "Password must be at least 8 characters long")
      .max(64, "Password must be less than 64 characters")
      .refine((val) => /[A-Z]/.test(val), {
        message: "Password must contain an uppercase letter (A-Z)",
      })
      .refine((val) => /[a-z]/.test(val), {
        message: "Password must contain a lowercase letter (a-z)",
      })
      .refine((val) => /[0-9]/.test(val), {
        message: "Password must contain a number (0-9)",
      })
      .refine((val) => /[@$!%*?&]/.test(val), {
        message: "Password must contain a special character (@$!%*?&)",
      }),
  })
  .strict();

export type LoginFormData = z.infer<typeof loginSchema>;
