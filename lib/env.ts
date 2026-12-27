import 'dotenv/config';
import { createEnv } from '@t3-oss/env-nextjs';
import { z } from 'zod';

export const env = createEnv({
  server: {
    DATABASE_URL: z.string().url('DATABASE_URL not found!'),
    NODE_ENV: z.enum(['development', 'production']).default('development'),
    LLM_API_KEY: z.string('LLM_API_KEY not found!'),
    NEXTAUTH_SECRET: z.string('NEXTAUTH_SECRET not found!'),
    GOOGLE_CLIENT_ID: z.string('GOOGLE_CLIENT_ID not found!'),
    GOOGLE_CLIENT_SECRET: z.string('GOOGLE_CLIENT_SECRET not found!'),
  },

  client: {
    NEXT_PUBLIC_API_URL: z.string().url('Invalid NEXT_PUBLIC_API_URL'),
  },

  runtimeEnv: {
    DATABASE_URL: process.env.DATABASE_URL,
    NODE_ENV: process.env.NODE_ENV,
    LLM_API_KEY: process.env.LLM_API_KEY,
    NEXTAUTH_SECRET: process.env.NEXTAUTH_SECRET,
    GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID,
    GOOGLE_CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET,

    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
  },
});
