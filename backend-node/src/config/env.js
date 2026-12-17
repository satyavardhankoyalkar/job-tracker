import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
  MONGODB_URI: z
    .string()
    .regex(/^mongodb(?:\+srv)?:\/\/.+$/, "must be a MongoDB connection URI"),
  PORT: z.coerce.number().int().min(1).max(65535).default(3000),
  CLIENT_ORIGIN: z
    .string()
    .url()
    .refine((value) => new URL(value).origin === value, "must be an origin without a path")
    .default("http://localhost:5173"),
});

const result = envSchema.safeParse(process.env);

if (!result.success) {
  const issues = result.error.issues
    .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
    .join("; ");
  throw new Error(`Invalid backend environment configuration: ${issues}`);
}

export const config = {
  mongodbUri: result.data.MONGODB_URI,
  port: result.data.PORT,
  clientOrigin: result.data.CLIENT_ORIGIN,
};
