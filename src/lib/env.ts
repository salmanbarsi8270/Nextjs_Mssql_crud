import { z } from "zod";

const envSchema = z.object({
  DB_USER: z.string().min(1),
  DB_PASSWORD: z.string().min(1),
  DB_SERVER: z.string().min(1),
  DB_DATABASE: z.string().min(1),
  DB_ENCRYPT: z.string().default("false"),
  DB_TRUST_CERT: z.string().default("true"),
});

export const env = envSchema.parse(process.env);
