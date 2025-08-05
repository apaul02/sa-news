import { news } from "./db/schema";

export interface GNewsType {
  id: string;
  title: string;
  description: string;
  content: string;
  url: string;
  image: string;
  publishedAt: string;
  source: {
    id: string;
    name: string;
    url: string;
  };
}

export type DrizzleNews = typeof news.$inferSelect;

