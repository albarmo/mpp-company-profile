import { z } from "zod";

export const contactSchema = z.object({
  email: z.string().email("COMM LINK INVALID"),
  identity: z.enum(["CORPORATE", "INDIVIDUAL"], {
    error: "ENTITY TYPE REQUIRED",
  }),
  message: z.string().min(10, "DATA INSUFFICIENT"),
  name: z.string().min(2, "IDENTIFIER INVALID"),
  phone: z.string().min(8, "VOICE LINK INVALID"),
  service: z.string().min(1, "SERVICE VECTOR REQUIRED"),
});
