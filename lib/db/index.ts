// src/db/index.ts

import { drizzle } from 'drizzle-orm/neon-http';
import { neon } from '@neondatabase/serverless';
import * as schema from './schema'; // Import all exports from schema.ts

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL environment variable is not set');
}

// Create the connection client
const sql = neon(process.env.DATABASE_URL);

// Create the Drizzle instance
export const db = drizzle(sql, { schema });