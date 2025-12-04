import dotenv from "dotenv";
import { z } from "zod";

dotenv.config();

const envSchema = z.object({
  DATABASE_URL: z.string().min(1, { message: "DATABASE_URL must be set" }),
  SHOPIFY_SECRET: z.string().min(1, { message: "SHOPIFY_SECRET must be set" }),
  PORT: z.coerce.number().int().positive().default(3000),
});

const parsedEnv = envSchema.parse(process.env);

export const Config = {
  database_url: parsedEnv.DATABASE_URL,
  port: parsedEnv.PORT,
  shopify_secret: parsedEnv.SHOPIFY_SECRET,
} as const;

export type TConfig = typeof Config;
