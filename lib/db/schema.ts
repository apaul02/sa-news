// src/db/schema.ts

import { pgTable, serial, text, timestamp, varchar } from 'drizzle-orm/pg-core';


export const news = pgTable('news', {
  id: text('id').primaryKey(),
  title: text('title').notNull(),
  description: text('description'),
  content: text('content'),
  url: text('url').notNull(),
  image: text('image'),
  publishedAt: text('published_at').notNull(),
  sourceId: text('source_id').notNull(),
  sourceName: text('source_name').notNull(),
  sourceUrl: text('source_url').notNull(),
})

