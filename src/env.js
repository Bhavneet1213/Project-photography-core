import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

export const env = createEnv({
  server: {
    AUTH_SECRET:
      process.env.NODE_ENV === "production"
        ? z.string()
        : z.string().default("dev_secret_key"), // fallback in dev
    DATABASE_URL:
      process.env.NODE_ENV === "production"
        ? z.string().url()
        : z.string().url().default("postgresql://user:password@localhost:5432/photography_core"),
    NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  },

  client: {
    // Example client variable
    // NEXT_PUBLIC_API_URL: z.string().default("http://localhost:3000"),
  },

  runtimeEnv: {
    AUTH_SECRET: process.env.AUTH_SECRET ?? "dev_secret_key",
    DATABASE_URL: process.env.DATABASE_URL ?? "postgresql://user:password@localhost:5432/photography_core",
    NODE_ENV: process.env.NODE_ENV ?? "development",
  },

  skipValidation: !!process.env.SKIP_ENV_VALIDATION,
  emptyStringAsUndefined: true,
});
