import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

export const variables = () =>
  createEnv({
    server: {
      NODE_ENV: z.enum(["development", "test", "production"]),
      
      DATABASE_URL: z.string().min(1),
    },
    client: {
      NEXT_PUBLIC_VISUAL_CROSSING_KEY: z.string().min(1),
      NEXT_PUBLIC_PRIVY_APP_ID: z.string().min(1),
    },
    runtimeEnv: {
      NODE_ENV: process.env.NODE_ENV,

      DATABASE_URL: process.env.DATABASE_URL,

      NEXT_PUBLIC_VISUAL_CROSSING_KEY: process.env.NEXT_PUBLIC_VISUAL_CROSSING_KEY,
      NEXT_PUBLIC_PRIVY_APP_ID: process.env.NEXT_PUBLIC_PRIVY_APP_ID,
    },
  });
