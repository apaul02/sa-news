
import { defineConfig } from 'drizzle-kit';
import 'dotenv/config';

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL environment variable is not set');
}

export default defineConfig({
  schema: './lib/db/schema.ts', // Path to your schema file
  out: './lib/db/migrations',             // Directory to output migrations
  dialect: "postgresql",                 // Database driver
  dbCredentials: {
    url: process.env.DATABASE_URL, // Use the DATABASE_URL from .env
  },
  verbose: true,
  strict: true,
});